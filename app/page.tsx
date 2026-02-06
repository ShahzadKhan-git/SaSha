"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import IntroLoader from "@/components/IntroLoader";
import HeroSection from "@/components/HeroSection";
import dynamic from "next/dynamic";

const SashaImageSlider = dynamic(() => import("@/components/SashaImageSlider"));
const LoveTimeline = dynamic(() => import("@/components/LoveTimeline"));
const ProposalSection = dynamic(() => import("@/components/ProposalSection"));
const FlowersForU = dynamic(() => import("@/components/FlowersForU"));
const FinalSurprise = dynamic(() => import("@/components/FinalSurprise"));
const RequestsQuiz = dynamic(() => import("@/components/RequestsQuiz"));
const CinematicProposal = dynamic(() => import("@/components/CinematicProposal"));

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [showSurprise, setShowSurprise] = useState(false);
  const [showFlowers, setShowFlowers] = useState(false);
  const [showRequests, setShowRequests] = useState(false);
  const [showProposal, setShowProposal] = useState(false);

  return (
    <main className="min-h-screen bg-sasha-black text-white relative flex flex-col items-center justify-center overflow-hidden">
      <AnimatePresence>
        {loading && <IntroLoader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div className="w-full">
          <HeroSection />
          <SashaImageSlider />
          <LoveTimeline />
          <ProposalSection
            onShowLetter={() => setShowSurprise(true)}
            onShowFlowers={() => setShowFlowers(true)}
            onShowRequests={() => setShowRequests(true)}
            onShowProposal={() => setShowProposal(true)}
          />
        </div>
      )}

      <AnimatePresence>
        {showSurprise && <FinalSurprise onReplay={() => setShowSurprise(false)} />}
        {showFlowers && <FlowersForU onClose={() => setShowFlowers(false)} />}
        {showRequests && <RequestsQuiz onClose={() => setShowRequests(false)} />}
        {showProposal && <CinematicProposal onClose={() => setShowProposal(false)} />}
      </AnimatePresence>
    </main>
  );
}
