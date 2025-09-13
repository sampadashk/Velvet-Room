"use server";

import { suggestOptimalReservationTimes, SuggestOptimalReservationTimesInput } from "@/ai/flows/suggest-optimal-reservation-times";

export async function suggestReservationTimesAction(input: SuggestOptimalReservationTimesInput) {
  try {
    const result = await suggestOptimalReservationTimes(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to get suggestions. Please try again." };
  }
}
