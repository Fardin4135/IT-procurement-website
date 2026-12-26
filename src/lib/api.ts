const RECIPIENT_EMAIL = "sanaenterprises2026@gmail.com";
const ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

async function sendToEmail(formData: FormData, subject: string) {
  // FormSubmit configuration fields
  formData.append("_subject", subject);
  formData.append("_template", "table"); // Clean table layout in your inbox
  formData.append("_captcha", "false");  // Disable redirect captcha page

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      Accept: "application/json",
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Could not send your submission. Please try again.");
  }

  return response.json();
}

export async function submitQuote(formData: FormData) {
  const company = formData.get("companyName") || "Unknown company";
  const product = formData.get("productName") || "Quote request";
  return sendToEmail(formData, `New Quote Request: ${product} (${company})`);
}

export async function submitContact(formData: FormData) {
  const subject = formData.get("subject") || "General enquiry";
  return sendToEmail(formData, `Contact Form: ${subject}`);
}
