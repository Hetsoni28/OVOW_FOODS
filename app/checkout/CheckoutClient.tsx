"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { IconArrowLeft, IconShieldCheck } from "@/components/atoms/Icons";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { buildUpiUri } from "@/lib/upi";
import { generateOrderRef } from "@/lib/order";
import { buildCheckoutWhatsAppMessage } from "@/lib/whatsapp";
import { COMPANY_CONFIG } from "@/lib/config";
import { useOrderHistory } from "@/hooks/useOrderHistory";
import { saveOrderToStorage } from "@/lib/storage";
import { extractLocality } from "@/lib/locality";
import { CheckoutEmptyState } from "@/components/organisms/CheckoutEmptyState";
import { ProgressBar } from "@/components/organisms/ProgressBar";
import { CheckoutStepDetails } from "@/components/organisms/CheckoutStepDetails";
import { CheckoutStepPayment } from "@/components/organisms/CheckoutStepPayment";
import { CheckoutStepQR } from "@/components/organisms/CheckoutStepQR";
import { CheckoutStepSuccess } from "@/components/organisms/CheckoutStepSuccess";
import type { Details, Errors, PaymentMethod } from "@/lib/types";
import type { CartItem } from "@/types";

export function CheckoutClient() {
  const { items, total, clearCart } = useCart();
  const { addOrder } = useOrderHistory();
  const [mounted, setMounted] = useState(false);
  
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [details, setDetails] = useState<Details>({ 
    name: "", 
    mobile: "", 
    address: "", 
    instructions: "",
    scheduleType: "asap",
    deliveryMethod: "porter",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  
  const [orderId, setOrderId] = useState("");
  const [upiUri, setUpiUri] = useState("");
  const [finalCart, setFinalCart] = useState<{items: CartItem[], total: number, method: "upi" | "cod", utr?: string} | null>(null);

  useEffect(() => { setMounted(true); }, []);

  // Scroll to top on every step change — works perfectly without Lenis
  useEffect(() => {
    if (!mounted) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [step, mounted]);

  const validateDetails = () => {
    const e: Errors = {};
    if (!details.name.trim()) e.name = "Name required";
    if (!details.mobile.trim() || !/^\d{10}$/.test(details.mobile)) e.mobile = "10 digits required";
    if (!details.address.trim()) e.address = "Address required";
    if (details.scheduleType === "later") {
      if (!details.scheduleDate) e.scheduleDate = "Date required";
      if (!details.scheduleTime) e.scheduleTime = "Time required";
    }
    setErrors(e);
    // Send keyboard / screen-reader users straight to the first problem
    const firstInvalid = (["scheduleDate", "scheduleTime", "name", "mobile", "address"] as const).find((k) => e[k]);
    if (firstInvalid) requestAnimationFrame(() => document.getElementById(firstInvalid)?.focus());
    return Object.keys(e).length === 0;
  };

  const goToPayment = () => {
    if (!validateDetails()) return;
    if (items.length === 0 && step === 1) return;
    setOrderId(generateOrderRef());
    setStep(2);
  };

  const saveSnapshot = (method: "UPI" | "COD", confirmed: boolean, utr?: string) => {
    const orderSnapshot = {
      orderId,
      createdAt: new Date().toISOString(),
      customer: {
        name: details.name,
        phone: details.mobile,
      },
      delivery: {
        address: details.address,
        city: "Ahmedabad",
        state: "Gujarat",
        pincode: "XXXXXX",
        instructions: details.instructions,
        method: details.deliveryMethod === "porter" ? "PORTER" as const : "OVOW_FREE_DELIVERY" as const,
      },
      items: items.map(item => ({
        productId: item._id || item.slug,
        name: item.name,
        quantity: item.quantity,
        servingSize: item.servingSize,
        unitPrice: item.price,
        lineTotal: item.price * item.quantity
      })),
      pricing: {
        subtotal: total,
        deliveryFee: 0,
        discount: 0,
        tax: 0,
        grandTotal: total
      },
      payment: {
        method,
        amount: total,
        customerConfirmation: confirmed ? "CUSTOMER_MARKED_PAID" as const : "NOT_CONFIRMED" as const,
        ...(utr && { utr }),
        verification: "PENDING" as const,
      },
      orderStatus: "RECEIVED" as const
    };
    saveOrderToStorage(orderSnapshot);
  };

  // Fire anonymised order event to Sanity for the homepage live ticker
  // Runs in background — never blocks the checkout flow
  const fireOrderEvent = (method: "cod" | "upi") => {
    fetch("/api/order-event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orderId,
        area: extractLocality(details.address), // only the locality ever leaves the device
        itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
        paymentMethod: method,
      }),
    }).catch(() => {}); // silently ignore errors — non-critical
  };

  // Order history is only written once the order is actually placed (COD submit
  // or UPI "I've Paid"), so abandoned UPI checkouts never show up in /orders.
  const recordOrder = (method: "upi" | "cod") => {
    addOrder({ id: orderId, items: [...items], total, method });
  };

  const handleProcessOrder = (isCod: boolean) => {
    if (isCod) {
      recordOrder("cod");
      saveSnapshot("COD", false);
      setFinalCart({ items: [...items], total, method: "cod" });
      clearCart();
      fireOrderEvent("cod");
      setStep(4);
    } else {
      // Build the QR from the payment method chosen on this step, not step 1
      setUpiUri(buildUpiUri(total, orderId));
      setStep(3); // Go to QR code for UPI, wait for user to confirm payment
    }
  };

  const handleConfirmPayment = (utr: string) => {
    recordOrder("upi");
    saveSnapshot("UPI", true, utr);
    setFinalCart({ items: [...items], total, method: "upi", utr });
    clearCart();
    fireOrderEvent("upi");
    setStep(4);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#F9F6F0] pt-24 pb-32 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (items.length === 0 && step === 1) return <CheckoutEmptyState />;

  return (
    <div className="min-h-screen bg-[#F9F6F0] pt-[68px] pb-32 md:pt-24">
      {/* Phones: app-style checkout header (the site navbar is hidden here) */}
      <header className="md:hidden fixed inset-x-0 top-0 z-50 flex h-14 items-center gap-1 border-b border-primary/10 bg-[#F9F6F0]/95 px-1 backdrop-blur-md">
        {step === 1 ? (
          <Link href="/menu" aria-label="Back to menu" className="flex h-11 w-11 items-center justify-center text-[#0B2118]">
            <IconArrowLeft size={20} />
          </Link>
        ) : step < 4 ? (
          <button type="button" onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)} aria-label="Back to previous step" className="flex h-11 w-11 items-center justify-center text-[#0B2118]">
            <IconArrowLeft size={20} />
          </button>
        ) : (
          <Link href="/" aria-label="Go to home" className="flex h-11 w-11 items-center justify-center text-[#0B2118]">
            <IconArrowLeft size={20} />
          </Link>
        )}
        <p className="flex-1 font-serif text-lg text-[#0B2118]">{step === 4 ? "Order placed" : "Checkout"}</p>
        <span className="mr-3 flex items-center gap-1 text-[11px] font-semibold text-[#2E7D4F]">
          <IconShieldCheck size={14} /> Secure
        </span>
      </header>
      <div className="max-w-5xl mx-auto px-3 md:px-8">
        <ProgressBar step={step} />
        
        <AnimatePresence mode="wait">
          {step === 1 && (
            <CheckoutStepDetails
              key="step1"
              details={details}
              errors={errors}
              onChange={(k, v) => setDetails(prev => ({ ...prev, [k]: v }))}
              onScheduleReset={() => setDetails(prev => ({ ...prev, scheduleType: "asap", scheduleDate: "", scheduleTime: "" }))}
              onNext={goToPayment}
            />
          )}
          {step === 2 && (
            <CheckoutStepPayment
              key="step2"
              paymentMethod={paymentMethod}
              setPaymentMethod={setPaymentMethod}
              cart={items}
              cartTotal={total}
              handleSendWhatsApp={handleProcessOrder}
              onBack={() => setStep(1)}
            />
          )}
          {step === 3 && (
            <CheckoutStepQR
              key="step3"
              orderId={orderId}
              cartTotal={total}
              upiUri={upiUri}
              cart={items}
              onConfirmPayment={handleConfirmPayment}
              onBack={() => setStep(2)}
            />
          )}
          {step === 4 && (
            <CheckoutStepSuccess
              key="step4"
              orderId={orderId}
              cartTotal={finalCart?.total || 0}
              handleSendWhatsApp={() => {
                if (!finalCart) return;
                const msg = buildCheckoutWhatsAppMessage(finalCart.items, details, finalCart.total, orderId, finalCart.method, finalCart.utr);
                window.open(`https://wa.me/${COMPANY_CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
              }}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
