const API_URL = import.meta.env.VITE_API_URL || "";

export async function generateTripPlan({ destination, interests, budget }) {
  const response = await fetch(`${API_URL}/api/trip`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ destination, interests, budget }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Failed to generate trip plan.");
  }

  return response.json();
}
