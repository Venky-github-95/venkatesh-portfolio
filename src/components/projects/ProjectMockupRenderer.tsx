"use client";

import React from "react";
import type { FeaturedProjectDetail } from "@/data/portfolio";
import { ImageHealerMockup } from "@/components/projects/ImageHealerMockup";
import { ChatBotMockup } from "@/components/projects/ChatBotMockup";
import { PenTestMockup } from "@/components/projects/PenTestMockup";
import { TeleMedicineMockup } from "@/components/projects/TeleMedicineMockup";

export function ProjectMockupRenderer({
  projectId,
}: {
  projectId: FeaturedProjectDetail["id"];
}) {
  switch (projectId) {
    case "image-healer":
      return <ImageHealerMockup />;
    case "chatbot-ai":
      return <ChatBotMockup />;
    case "pentest-tools":
      return <PenTestMockup />;
    case "telemedicine":
      return <TeleMedicineMockup />;
    default:
      return null;
  }
}
