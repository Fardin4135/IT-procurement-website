import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactValues } from "../../lib/validation";
import { submitContact } from "../../lib/api";
import { Button } from "../ui/Button";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(values: ContactValues) {
    setStatus("loading");
    const data = new FormData();
    Object.entries(values).forEach(([key, value]) => data.append(key, value || ""));
    try {
      await submitContact(data); setStatus("success"); setMessage("Your message has been sent."); reset();
    } catch (error) {
      setStatus("error"); setMessage(error instanceof Error ? error.message : "Message could not be sent.");
    }
  }

  return <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
    {status === "success" && <p className="form-success-inline">{message}</p>}
    {status === "error" && <p className="form-alert" role="alert">{message}</p>}
    <label className="form-field"><span>Your name</span><input {...register("name")} placeholder="Full name" />{errors.name && <small className="field-error">{errors.name.message}</small>}</label>
    <label className="form-field"><span>Business email</span><input type="email" {...register("email")} placeholder="name@company.com" />{errors.email && <small className="field-error">{errors.email.message}</small>}</label>
    <label className="form-field"><span>Company (optional)</span><input {...register("company")} placeholder="Organisation" /></label>
    <label className="form-field"><span>Subject</span><input {...register("subject")} placeholder="How can we help?" />{errors.subject && <small className="field-error">{errors.subject.message}</small>}</label>
    <label className="form-field"><span>Message</span><textarea rows={5} {...register("message")} placeholder="Tell us a little about what you need." />{errors.message && <small className="field-error">{errors.message.message}</small>}</label>
    <Button type="submit" disabled={status === "loading"}>{status === "loading" ? "Sending…" : "Send message"}</Button>
  </form>;
}
