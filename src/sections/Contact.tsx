import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Button } from "@/components/common/Button";
import { fadeUp } from "@/animations/fadeUp";
import {
  Mail, MapPin, Phone, Star,
  CheckCircle, AlertCircle, Loader,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

// ── EmailJS config from .env ─────────────────────────────────────────────────
const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID            as string;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID           as string;
const AUTO_REPLY  = import.meta.env.VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID as string;
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY             as string;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "sending" | "success" | "error";

// ── Types ────────────────────────────────────────────────────────────────────
interface FormFields {
  from_name:  string;
  from_email: string;
  subject:    string;
  message:    string;
}

// ── Component ────────────────────────────────────────────────────────────────
export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);

  // Controlled field state — guarantees values are always available
  const [fields, setFields] = useState<FormFields>({
    from_name:  "",
    from_email: "",
    subject:    "",
    message:    "",
  });

  const [emailTouched, setEmailTouched] = useState(false);
  const [status, setStatus]             = useState<Status>("idle");
  const [errorMsg, setErrorMsg]         = useState("");

  const emailValid = EMAIL_REGEX.test(fields.from_email);
  const emailError = emailTouched && !emailValid;
  const canSubmit  = emailValid && status !== "sending";

  // ── Field change handler ─────────────────────────────────────────────────
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
  };

  // ── Submit ───────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!emailValid) {
      setEmailTouched(true);
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    const timestamp = new Date().toLocaleString("en-PK", {
      timeZone:     "Asia/Karachi",
      dateStyle:    "medium",
      timeStyle:    "short",
    });

    // ── Params for YOUR inbox (contact template) ─────────────────────────
    // Must match template_yuixzwv variables: {{name}} {{email}} {{title}} {{time}} {{message}}
    const contactParams = {
      name:     fields.from_name  || "Not provided",
      email:    fields.from_email,
      title:    fields.subject    || "No subject",
      message:  fields.message,
      time:     timestamp,
      reply_to: fields.from_email,
    };

    // ── Params for SENDER inbox (auto-reply template) ────────────────────
    // Go to EmailJS dashboard → template_vceinjf → set "To Email" field to: {{email}}
    const autoReplyParams = {
      to_name:  fields.from_name  || "there",
      email:    fields.from_email,          // used as "To Email" → set {{email}} in dashboard
      name:     fields.from_name  || "there",
      title:    `Re: ${fields.subject || "Your message"}`,
      message:  fields.message,
      time:     timestamp,
      reply_to: "razahabibdeveloper@gmail.com",
    };

    console.group("[EmailJS] Sending emails");
    console.log("Contact params:",    contactParams);
    console.log("Auto-reply params:", autoReplyParams);
    console.groupEnd();

    try {
      // 1 — Always send to your inbox first
      const r1 = await emailjs.send(SERVICE_ID, TEMPLATE_ID, contactParams, PUBLIC_KEY);
      console.log("[EmailJS] Contact email OK:", r1.status, r1.text);

      // 2 — Try auto-reply, but don't fail the whole form if it errors
      try {
        const r2 = await emailjs.send(SERVICE_ID, AUTO_REPLY, autoReplyParams, PUBLIC_KEY);
        console.log("[EmailJS] Auto-reply OK:", r2.status, r2.text);
      } catch (autoErr) {
        // Auto-reply failed (likely dashboard "To Email" not set) — log and continue
        console.warn("[EmailJS] Auto-reply failed (non-critical):", autoErr);
      }

      setStatus("success");
      setFields({ from_name: "", from_email: "", subject: "", message: "" });
      setEmailTouched(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error("[EmailJS] Contact email error:", err);
      setErrorMsg(msg);
      setStatus("error");
    }
  };

  // ── Reset ────────────────────────────────────────────────────────────────
  const handleReset = () => {
    setStatus("idle");
    setErrorMsg("");
    setFields({ from_name: "", from_email: "", subject: "", message: "" });
    setEmailTouched(false);
  };

  // ── Shared input class ───────────────────────────────────────────────────
  const inputBase =
    "w-full bg-background border rounded-sm px-4 py-3.5 text-foreground " +
    "focus:outline-none focus:ring-1 transition-all font-mono text-sm " +
    "disabled:opacity-50 disabled:cursor-not-allowed";

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <Container id="contact">
      <SectionTitle title="Let's Talk" subtitle="Contact" />

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 mt-12">

        {/* ── Left — contact info ─────────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="lg:col-span-5"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            <span className="text-green-500 text-xs font-medium uppercase tracking-wider">
              Currently Available for Work
            </span>
          </div>

          <h3 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
            Have a project in mind?
          </h3>
          <p className="text-muted-foreground mb-12 text-lg">
            Available for freelance projects, collaborations, and full-time
            opportunities. Let's build something great together.
          </p>

          <div className="space-y-6 mb-12">
            {[
              {
                href:  "mailto:razahabibdeveloper@gmail.com",
                icon:  <Mail className="w-5 h-5" />,
                label: "Email",
                value: "razahabibdeveloper@gmail.com",
              },
              {
                href:   "https://www.linkedin.com/in/raza-habib-bb2190376",
                icon:   <FaLinkedin className="w-5 h-5" />,
                label:  "LinkedIn",
                value:  "linkedin.com/in/raza-habib-bb2190376",
                extern: true,
              },
              {
                href:   "https://github.com/razahabib65",
                icon:   <FaGithub className="w-5 h-5" />,
                label:  "GitHub",
                value:  "github.com/razahabib65",
                extern: true,
              },
              {
                href:   "https://www.fiverr.com/users/razahabib2",
                icon:   <Star className="w-5 h-5 text-green-500 group-hover:text-green-400" />,
                label:  "Fiverr",
                value:  "fiverr.com/users/razahabib2",
                extern: true,
              },
              {
                href:  "tel:+923128296539",
                icon:  <Phone className="w-5 h-5" />,
                label: "Phone",
                value: "+923128296539",
              },
            ].map(({ href, icon, label, value, extern }) => (
              <a
                key={label}
                href={href}
                {...(extern ? { target: "_blank", rel: "noreferrer" } : {})}
                className="flex items-center gap-4 text-foreground/80 hover:text-primary transition-colors group"
              >
                <div className="w-12 h-12 bg-card border border-border flex items-center justify-center rounded-sm group-hover:border-primary/50 transition-colors text-muted-foreground group-hover:text-primary">
                  {icon}
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-1">
                    {label}
                  </p>
                  <p className="font-mono text-sm">{value}</p>
                </div>
              </a>
            ))}

            <div className="flex items-center gap-4 text-foreground/80">
              <div className="w-12 h-12 bg-card border border-border flex items-center justify-center rounded-sm text-muted-foreground">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-1">
                  Location
                </p>
                <p className="font-mono text-sm">Pakistan</p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-foreground mb-4">
              What I can help with
            </p>
            <div className="flex flex-wrap gap-2">
              {["Freelance Projects", "React/Angular Apps", "Mobile Apps (Ionic)", "UI/UX Implementation"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="text-xs text-primary bg-primary/5 border border-primary/20 px-3 py-1.5 rounded-full"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
        </motion.div>

        {/* ── Right — form ────────────────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="lg:col-span-7 bg-card border border-border p-8 md:p-10 rounded-sm relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none" />

          {/* Success ───────────────────────────────────────────────────── */}
          {status === "success" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center text-center py-16 relative z-10"
            >
              <CheckCircle className="w-14 h-14 text-green-500 mb-5" />
              <h4 className="text-2xl font-bold text-foreground mb-3">
                Message Sent!
              </h4>
              <p className="text-muted-foreground mb-6 max-w-sm">
                Thanks for reaching out. I'll reply as soon as possible. A
                confirmation email has been sent to{" "}
                <span className="text-primary font-mono">{fields.from_email || "your inbox"}</span>.
              </p>
              <button
                onClick={handleReset}
                className="text-sm text-primary border border-primary/30 px-5 py-2 rounded-sm hover:bg-primary/10 transition-colors"
              >
                Send another message
              </button>
            </motion.div>
          )}

          {/* Error banner ──────────────────────────────────────────────── */}
          {status === "error" && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-3 p-4 mb-6 border border-red-500/30 bg-red-500/10 rounded-sm relative z-10"
            >
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-red-500">
                  Failed to send message
                </p>
                {errorMsg && (
                  <p className="text-xs text-muted-foreground mt-0.5 break-words">
                    {errorMsg}
                  </p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  Email me directly:{" "}
                  <a
                    href="mailto:razahabibdeveloper@gmail.com"
                    className="text-primary hover:underline"
                  >
                    razahabibdeveloper@gmail.com
                  </a>
                </p>
              </div>
              <button
                onClick={() => setStatus("idle")}
                className="text-muted-foreground hover:text-foreground text-xs shrink-0"
              >
                Dismiss
              </button>
            </motion.div>
          )}

          {/* Form ──────────────────────────────────────────────────────── */}
          {status !== "success" && (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 relative z-10"
            >
              <div className="grid md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label
                    htmlFor="from_name"
                    className="block text-sm font-medium text-foreground/80 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="from_name"
                    name="from_name"
                    value={fields.from_name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    disabled={status === "sending"}
                    className={`${inputBase} border-border focus:border-primary focus:ring-primary/50`}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="from_email"
                    className="block text-sm font-medium text-foreground/80 mb-2"
                  >
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="from_email"
                    name="from_email"
                    value={fields.from_email}
                    onChange={handleChange}
                    onBlur={() => setEmailTouched(true)}
                    placeholder="john@example.com"
                    required
                    disabled={status === "sending"}
                    className={`${inputBase} ${
                      emailError
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/50"
                        : emailTouched && emailValid
                        ? "border-green-500 focus:border-green-500 focus:ring-green-500/50"
                        : "border-border focus:border-primary focus:ring-primary/50"
                    }`}
                  />
                  {emailError && (
                    <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      Please enter a valid email address.
                    </p>
                  )}
                  {emailTouched && emailValid && (
                    <p className="mt-1.5 text-xs text-green-500 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 shrink-0" />
                      Looks good!
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-foreground/80 mb-2"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={fields.subject}
                  onChange={handleChange}
                  placeholder="Project Inquiry"
                  disabled={status === "sending"}
                  className={`${inputBase} border-border focus:border-primary focus:ring-primary/50`}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-foreground/80 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={fields.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Tell me about your project..."
                  required
                  disabled={status === "sending"}
                  className={`${inputBase} border-border focus:border-primary focus:ring-primary/50 resize-none`}
                />
              </div>

              {/* Submit */}
              <Button
                type="submit"
                variant="primary"
                className="w-full"
                disabled={!canSubmit}
              >
                {status === "sending" ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader className="w-4 h-4 animate-spin" />
                    Sending…
                  </span>
                ) : (
                  "Send Message"
                )}
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </Container>
  );
}
