"use server";

import { validateAddress } from "@/ai/flows/address-validation";
import { summarizeRepresentative } from "@/ai/flows/representative-summary";
import type { Representative } from "@/types";
import { z } from "zod";

const addressSchema = z.string().min(10, "Please enter a more complete address.");

export async function validateAddressAction(address: string) {
  const validation = addressSchema.safeParse(address);
  if (!validation.success) {
    return { error: validation.error.flatten().formErrors[0], isValid: false };
  }
  
  try {
    const result = await validateAddress({ address });
    return { ...result, error: null };
  } catch (error) {
    console.error("AI address validation failed:", error);
    return {
      isValid: false,
      correctedAddress: null,
      error: "Could not validate address at this time.",
    };
  }
}

export async function getRepresentativeSummaryAction(rep: Representative) {
  try {
    const { summary } = await summarizeRepresentative({
      name: rep.name,
      position: rep.position,
      bio: rep.bio,
    });
    return { summary, error: null };
  } catch (error) {
    console.error("AI summary generation failed:", error);
    return {
      summary: null,
      error: "Could not generate summary.",
    };
  }
}
