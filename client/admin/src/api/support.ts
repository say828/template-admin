import { apiGet } from "@/api/client";

export interface SupportFaq {
  id: string;
  question: string;
  visibility: string;
}

export function fetchSupportFaqs(accessToken: string) {
  return apiGet<SupportFaq[]>("/support/faqs", { accessToken });
}
