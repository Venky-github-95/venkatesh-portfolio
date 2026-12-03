"use client";

import React from "react";
import { CryptoTradingMockup } from "@/components/projects/CryptoTradingMockup";
import { GuardianXMockup } from "@/components/projects/GuardianXMockup";
import { ImageHealerMockup } from "@/components/projects/ImageHealerMockup";
import { FitnessHiveMockup } from "@/components/projects/FitnessHiveMockup";

export function ProjectMockupRenderer({ projectId }: { projectId: string }) {
  switch (projectId) {
    case "crypto-trading-platform":
      return <CryptoTradingMockup />;
    case "guardianx-mfa":
      return <GuardianXMockup />;
    case "image-healer":
      return <ImageHealerMockup />;
    case "fitness-hive":
      return <FitnessHiveMockup />;
    default:
      return null;
  }
}
