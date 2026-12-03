export type ContactMessage = Record<string, string>;

/**
 * Sends the contact form. Set `NEXT_PUBLIC_CONTACT_ENDPOINT` to any JSON form endpoint
 * (Formspree, Getform, your own API...) to deliver messages; without it the
 * submission is simulated, matching the reference site.
 */
export async function submitContactMessage(message: ContactMessage): Promise<void> {
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

  if (!endpoint) {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return;
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(message),
  });

  if (!response.ok) throw new Error(`Contact endpoint responded ${response.status}`);
}
