import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "react-router-dom";
import { ArrowLeft,  CheckCircle2, LoaderCircle } from "lucide-react";
import { quoteSchema, type QuoteValues } from "../../lib/validation";
import { submitQuote } from "../../lib/api";
import { Button } from "../ui/Button";

const categories = [
  "MacBook Air",
  "MacBook Pro",
  "MacBook Neo",
  "iMac",
  "Mac mini",
  "iPhone (18 Pro / Air / 17 / 17e / 16)",
  "iPad (Pro / Air / iPad / mini)",
  "Dell Laptop",
  "HP Laptop",
  "Lenovo Laptop",
  "Apple Accessories",
  "Laptop Service & Repair",
  "Corporate IT Hardware",
  "Other"
];

function detectCategory(product: string | null): string {
  if (!product) return "";
  const p = product.toLowerCase();
  if (p.includes("macbook air")) return "MacBook Air";
  if (p.includes("macbook pro")) return "MacBook Pro";
  if (p.includes("macbook neo")) return "MacBook Neo";
  if (p.includes("imac")) return "iMac";
  if (p.includes("mac mini")) return "Mac mini";
  if (p.includes("iphone")) return "iPhone (18 Pro / Air / 17 / 17e / 16)";
  if (p.includes("ipad")) return "iPad (Pro / Air / iPad / mini)";
  if (p.includes("dell")) return "Dell Laptop";
  if (p.includes("hp")) return "HP Laptop";
  if (p.includes("lenovo")) return "Lenovo Laptop";
  if (p.includes("airpods") || p.includes("magic") || p.includes("charger") || p.includes("magsafe") || p.includes("case") || p.includes("accessor")) return "Apple Accessories";
  if (p.includes("service") || p.includes("repair") || p.includes("maintenance")) return "Laptop Service & Repair";
  return "";
}

const steps = ["Customer information", "Procurement requirements", "Additional requirements", "Review & submit"];

export function QuoteForm() {
  const [params] = useSearchParams();
  const [step, setStep] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const defaults = useMemo(() => ({
    fullName: "", companyName: "", email: "", phone: "", location: "",
    category: detectCategory(params.get("product")),
    productName: params.get("product") || "", configuration: "", quantity: 1, budget: "",
    deliveryDate: "", gstin: "", requirements: "", deliveryLocation: ""
  }), [params]);
  const { register, handleSubmit, trigger, getValues, formState: { errors } } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema), defaultValues: defaults
  });

  const fieldsByStep: (keyof QuoteValues)[][] = [
    ["fullName", "companyName", "email", "phone", "location"],
    ["category", "productName", "configuration", "quantity", "budget", "deliveryDate"],
    ["gstin", "requirements", "deliveryLocation"],
    []
  ];

  async function nextStep() {
    const valid = await trigger(fieldsByStep[step]);
    if (valid) setStep(s => Math.min(s + 1, 3));
  }

  async function onSubmit(values: QuoteValues) {
    setStatus("loading"); setMessage("");
    const form = new FormData();
    Object.entries(values).forEach(([key, value]) => form.append(key, String(value ?? "")));
    if (file) form.append("attachment", file);
    try {
      await submitQuote(form);
      setStatus("success");
      setMessage("Your enquiry has been submitted. Our team will contact you using the details provided.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "We could not submit your enquiry. Please try again.");
    }
  }

  if (status === "success") return <div className="form-success"><CheckCircle2 size={42} /><h3>Thank you. Your enquiry is on its way.</h3><p>{message}</p><Button onClick={() => window.location.assign("/")}>Back to home</Button></div>;

  const values = getValues();
  return <form className="quote-form" onSubmit={handleSubmit(onSubmit)} noValidate>
    <div className="form-progress"><div className="form-progress-top"><span>STEP 0{step + 1} OF 04</span><span>{steps[step]}</span></div><div className="progress-track"><span style={{ width: `${((step + 1) / 4) * 100}%` }} /></div><div className="form-step-labels">{steps.map((label, i) => <span className={i <= step ? "active" : ""} key={label}>{label}</span>)}</div></div>
    {step === 0 && <div className="form-fields">
      <Field label="Full name" error={errors.fullName?.message}><input {...register("fullName")} placeholder="Your full name" /></Field>
      <Field label="Company name" error={errors.companyName?.message}><input {...register("companyName")} placeholder="Company or organisation" /></Field>
      <Field label="Business email" error={errors.email?.message}><input type="email" {...register("email")} placeholder="name@company.com" /></Field>
      <Field label="Phone number" error={errors.phone?.message}><input type="tel" {...register("phone")} placeholder="+91" /></Field>
      <Field label="Company location" error={errors.location?.message} wide><input {...register("location")} placeholder="City, state, country" /></Field>
    </div>}
    {step === 1 && <div className="form-fields">
      <Field label="Product category" error={errors.category?.message}><select {...register("category")}><option value="">Select a category</option>{categories.map(c => <option key={c}>{c}</option>)}</select></Field>
      <Field label="Product name" error={errors.productName?.message}><input {...register("productName")} placeholder="e.g. MacBook Pro 14-inch" /></Field>
      <Field label="Required configuration" error={errors.configuration?.message} wide><textarea {...register("configuration")} rows={3} placeholder="Processor, memory, storage, colour or preferred specification" /></Field>
      <Field label="Quantity" error={errors.quantity?.message}><input type="number" min="1" {...register("quantity")} /></Field>
      <Field label="Estimated budget"><input {...register("budget")} placeholder="e.g. ₹1,00,000 per device" /></Field>
      <Field label="Expected delivery date"><input type="date" {...register("deliveryDate")} /></Field>
    </div>}
    {step === 2 && <div className="form-fields">
      <Field label="GSTIN (optional)"><input {...register("gstin")} placeholder="GST identification number" /></Field>
      <Field label="Delivery location" error={errors.deliveryLocation?.message}><input {...register("deliveryLocation")} placeholder="Full delivery city / address" /></Field>
      <Field label="Additional requirements" wide><textarea {...register("requirements")} rows={5} placeholder="Tell us about deployment, invoicing, delivery or other requirements." /></Field>
      <Field label="Attach specifications (optional)" wide><input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg" onChange={e => setFile(e.target.files?.[0] || null)} /><small>{file ? file.name : "PDF, Office documents or images. Backend must validate and scan uploads."}</small></Field>
    </div>}
    {step === 3 && <div className="review-panel"><p className="eyebrow">PLEASE REVIEW</p><h3>Enquiry summary</h3><div className="review-grid">{Object.entries(values).map(([key, value]) => <div key={key}><span>{key.replace(/([A-Z])/g, " $1")}</span><strong>{String(value || "—")}</strong></div>)}<div><span>Attachment</span><strong>{file?.name || "None"}</strong></div></div><p className="review-note">By submitting, you agree that the team may contact you about this procurement request. Your backend should link this form to your published privacy policy.</p></div>}
    {status === "error" && <p className="form-alert" role="alert">{message}</p>}
    <div className="form-actions">
      {step > 0 ? <button type="button" className="back-button" onClick={() => setStep(s => s - 1)}><ArrowLeft size={16} /> Back</button> : <span />}
      {step < 3 ? <Button type="button" onClick={nextStep} arrow>Continue</Button> : <Button type="submit" disabled={status === "loading"}>{status === "loading" ? <><LoaderCircle className="spin" size={17} /> Submitting</> : "Submit enquiry"}</Button>}
    </div>
  </form>;
}

function Field({ label, error, wide, children }: { label: string; error?: string; wide?: boolean; children: React.ReactNode }) {
  return <label className={`form-field ${wide ? "field-wide" : ""}`}><span>{label}</span>{children}{error && <small className="field-error">{error}</small>}</label>;
}
