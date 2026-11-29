"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerFast } from "@/lib/animations";
import { IconStar } from "@/components/atoms/Icons";
import Link from "next/link";
import { ReviewForm } from "@/components/organisms/ReviewForm";
import { GoogleReviewsSection } from "@/components/organisms/GoogleReviewsSection";
import { Button } from "@/components/atoms/Button";

type Review = {
  _id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
};

export function ReviewsClient({ reviews }: { reviews: Review[] }) {
  return (
    <>
      {/* Phones: header → reviews → form. Desktop: header + form on the left, reviews on the right.
          min-w-0 on every grid item stops the swipe row of Google reviews from stretching the column
          (and the whole page) to the width of all its cards. */}
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-x-20 lg:gap-y-10 md:mt-10">

        {/* Header */}
        <motion.div
          variants={staggerFast}
          initial="hidden"
          animate="visible"
          className="min-w-0 lg:col-span-5 lg:row-start-1"
        >
          <motion.h1 variants={fadeUp} className="font-serif text-[2.6rem] leading-[1.05] md:text-6xl md:leading-tight mb-4 md:mb-6">
            <span className="block font-sans text-[11px] md:text-xs uppercase tracking-widest text-[#2E7D4F] font-bold mb-3 md:mb-4">
              OVOW FOODS Customer Reviews · Real Food. Real Love.
            </span>
            What our guests say.
          </motion.h1>
          <motion.p variants={fadeUp} className="text-primary/70">
            Join hundreds of satisfied guests and discover the ultimate premium vegetarian dining experience at home.
          </motion.p>
        </motion.div>

        {/* Leave a review — after the reviews on phones, under the header on desktop */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="order-last min-w-0 rounded-2xl border border-primary/10 bg-white p-5 md:p-8 lg:order-none lg:col-span-5 lg:row-start-2 lg:sticky lg:top-28"
        >
          <ReviewForm />
        </motion.div>

        {/* Reviews */}
        <div className="min-w-0 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <GoogleReviewsSection variant="page" />
          {reviews.length > 0 && (
          <>
          <h2 className="mb-5 font-serif text-3xl text-[#0B2118]">From our website</h2>
          <motion.div
            variants={staggerFast}
            initial="hidden"
            animate="visible"
            className="grid sm:grid-cols-2 gap-4 md:gap-6"
          >
            {reviews.map((review) => (
              <motion.div
                key={review._id}
                variants={fadeUp}
                className="relative bg-white p-5 md:p-8 rounded-2xl border border-primary/10 shadow-sm hover:shadow-xl transition-all duration-500 group overflow-hidden flex flex-col justify-between"
              >
                {/* Decorative Quote Mark */}
                <div className="absolute -top-6 -right-2 text-primary/[0.03] font-serif text-[140px] leading-none group-hover:text-primary/[0.05] transition-colors duration-500 select-none">
                  "
                </div>
                
                <div className="relative z-10">
                  <div className="flex gap-1 mb-6 text-[#C9A24A]">
                    {[...Array(review.rating)].map((_, idx) => (
                      <IconStar key={idx} size={14} fill="currentColor" />
                    ))}
                    {[...Array(5 - review.rating)].map((_, idx) => (
                      <IconStar key={`empty-${idx}`} size={14} className="text-[#C9A24A]/30" />
                    ))}
                  </div>
                  <p className="font-serif text-lg md:text-2xl leading-relaxed mb-6 md:mb-8 text-primary/90">
                    "{review.comment}"
                  </p>
                </div>
                
                <div className="relative z-10 flex items-center justify-between border-t border-primary/10 pt-6 mt-auto">
                  <p className="font-bold text-xs uppercase tracking-widest text-primary">{review.name}</p>
                  <p className="text-[10px] uppercase tracking-widest text-primary/70 font-bold">{review.date}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
          </>
          )}
        </div>
      </div>


    </>
  );
}
