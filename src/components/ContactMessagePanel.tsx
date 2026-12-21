import { useMemo, useState } from "react";
import { CheckCircle2, LoaderCircle, Mail, Send, TriangleAlert } from "lucide-react";
import { contactFormConfig } from "@/data/contact";

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof FormValues, string>>;
type SubmitState = "idle" | "submitting" | "success" | "error" | "fallback";

const INITIAL_FORM: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const messageChecklist = [
  "Include the topic, project, or question you want to discuss.",
  "Share relevant timelines, context, or repository links.",
  "Provide a working email address for a reply.",
];

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getGoogleFormsEndpoint(formId: string) {
  return `https://docs.google.com/forms/d/e/${formId}/formResponse`;
}

function buildMailto(values: FormValues) {
  const subject = encodeURIComponent(`Portfolio inquiry: ${values.subject || "New message"}`);
  const body = encodeURIComponent(
    [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Subject: ${values.subject || "Not provided"}`,
      "",
      values.message,
    ].join("\n"),
  );

  return `mailto:${contactFormConfig.recipientEmail}?subject=${subject}&body=${body}`;
}

function submitToGoogleForms(values: FormValues) {
  const { googleForms } = contactFormConfig;

  return new Promise<void>((resolve, reject) => {
    const iframeId = "contact-google-transport";
    let iframe = document.getElementById(iframeId) as HTMLIFrameElement | null;

    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.id = iframeId;
      iframe.name = iframeId;
      iframe.hidden = true;
      iframe.setAttribute("aria-hidden", "true");
      document.body.appendChild(iframe);
    }

    const form = document.createElement("form");
    form.action = getGoogleFormsEndpoint(googleForms.formId);
    form.method = "POST";
    form.target = iframeId;
    form.style.display = "none";

    const appendField = (name: string, value: string) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value;
      form.appendChild(input);
    };

    appendField(googleForms.fields.name, values.name.trim());
    appendField(googleForms.fields.email, values.email.trim());
    appendField(googleForms.fields.subject, values.subject.trim());
    appendField(googleForms.fields.message, values.message.trim());
    appendField("fvv", "1");
    appendField("pageHistory", googleForms.pageHistory);
    appendField("fbzx", googleForms.fbzx);
    appendField("submissionTimestamp", "-1");

    document.body.appendChild(form);

    let settled = false;

    const cleanup = () => {
      iframe?.removeEventListener("load", handleLoad);
      window.clearTimeout(timeoutId);
      form.remove();
    };

    const finish = (callback: () => void) => {
      if (settled) return;
      settled = true;
      cleanup();
      callback();
    };

    const handleLoad = () => finish(resolve);

    iframe.addEventListener("load", handleLoad, { once: true });

    const timeoutId = window.setTimeout(() => {
      finish(() => reject(new Error("google-forms-timeout")));
    }, 5000);

    form.submit();
  });
}

export default function ContactMessagePanel() {
  const [values, setValues] = useState<FormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [statusMessage, setStatusMessage] = useState(
    "Messages can be routed through Google Forms, with an email-draft fallback available when needed.",
  );

  const googleForms = contactFormConfig.googleForms;

  const googleFormsReady = useMemo(() => {
    return Boolean(
      googleForms.enabled &&
      googleForms.formId &&
      googleForms.fields.name &&
      googleForms.fields.email &&
      googleForms.fields.subject &&
      googleForms.fields.message,
    );
  }, [
    googleForms.enabled,
    googleForms.fields.email,
    googleForms.fields.message,
    googleForms.fields.name,
    googleForms.fields.subject,
    googleForms.formId,
  ]);

  const deliveryLabel = googleFormsReady ? "Google Forms connected" : "Email backup available";
  const deliveryCopy = googleFormsReady
    ? "Submissions are posted to Google Forms via a hidden iframe while you stay on this page. If confirmation times out after 5 seconds, a prefilled email draft opens as backup."
    : "If Google Forms is unavailable, the form opens a prefilled email draft in your default mail client.";

  const handleFieldChange =
    (field: keyof FormValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const nextValue = event.target.value;

      setValues((current) => ({
        ...current,
        [field]: nextValue,
      }));

      setErrors((current) => {
        if (!current[field]) return current;

        const nextErrors = { ...current };
        delete nextErrors[field];
        return nextErrors;
      });
    };

  const validate = () => {
    const nextErrors: FieldErrors = {};

    if (!values.name.trim()) nextErrors.name = "Please add your name.";
    if (!values.email.trim()) nextErrors.email = "Please add your email.";
    else if (!isValidEmail(values.email)) nextErrors.email = "Please enter a valid email address.";
    if (!values.message.trim()) nextErrors.message = "Please describe your message.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) {
      setSubmitState("error");
      setStatusMessage("A few details are still missing. Check the highlighted fields and try again.");
      return;
    }

    setSubmitState("submitting");
    setStatusMessage(
      googleFormsReady
        ? "Submitting your message through the connected contact channel..."
        : "Preparing a prefilled email draft so your message can still be sent.",
    );

    try {
      if (googleFormsReady) {
        await submitToGoogleForms(values);

        setSubmitState("success");
        setStatusMessage(
          "Your message has been submitted successfully. Thank you for reaching out. I typically respond within about one week.",
        );
        setValues(INITIAL_FORM);
        setErrors({});
        return;
      }

      window.location.href = buildMailto(values);
      setSubmitState("fallback");
      setStatusMessage(
        "A prefilled email draft has been opened as an alternative contact route. I typically respond within about one week.",
      );
    } catch {
      window.location.href = buildMailto(values);
      setSubmitState("fallback");
      setStatusMessage(
        "Google Forms did not confirm in time, so a prefilled email draft has been opened as backup. I typically respond within about one week.",
      );
    }
  };

  return (
    <div className="editorial-contact-composer">
      <aside className="editorial-contact-info" aria-label="Delivery details and guidance">
        <div className="editorial-contact-info__block">
          <p className="editorial-contact-info__label">Delivery</p>
          <p className="editorial-contact-info__heading">{deliveryLabel}</p>
          <p className="editorial-contact-info__copy">{deliveryCopy}</p>
        </div>

        <div className="editorial-contact-info__block">
          <p className="editorial-contact-info__label">Helpful Context</p>
          <ul className="editorial-contact-checklist">
            {messageChecklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </aside>

      <div className="editorial-contact-form-wrap">
        <form className="editorial-form" onSubmit={handleSubmit} noValidate>
          <div className="editorial-form__grid">
            <div className="editorial-field">
              <label htmlFor="contact-name" className="editorial-field__label">
                Name <span className="editorial-field__req" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                autoComplete="name"
                required
                className={`editorial-field__input ${
                  errors.name ? "editorial-field__input--error" : ""
                }`.trim()}
                placeholder="Your full name"
                value={values.name}
                onChange={handleFieldChange("name")}
                aria-invalid={errors.name ? "true" : "false"}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
              />
              {errors.name ? (
                <span id="contact-name-error" className="editorial-field__error" role="alert">
                  {errors.name}
                </span>
              ) : null}
            </div>

            <div className="editorial-field">
              <label htmlFor="contact-email" className="editorial-field__label">
                Email <span className="editorial-field__req" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                autoComplete="email"
                required
                className={`editorial-field__input ${
                  errors.email ? "editorial-field__input--error" : ""
                }`.trim()}
                placeholder="you@example.com"
                value={values.email}
                onChange={handleFieldChange("email")}
                aria-invalid={errors.email ? "true" : "false"}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
              />
              {errors.email ? (
                <span id="contact-email-error" className="editorial-field__error" role="alert">
                  {errors.email}
                </span>
              ) : null}
            </div>

            <div className="editorial-field editorial-field--wide">
              <label htmlFor="contact-subject" className="editorial-field__label">
                Subject <span className="editorial-field__opt">(optional)</span>
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                className="editorial-field__input"
                placeholder="Project discussion, collaboration, internship..."
                value={values.subject}
                onChange={handleFieldChange("subject")}
              />
            </div>

            <div className="editorial-field editorial-field--wide">
              <label htmlFor="contact-message" className="editorial-field__label">
                Message <span className="editorial-field__req" aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={6}
                className={`editorial-field__input editorial-field__textarea ${
                  errors.message ? "editorial-field__input--error" : ""
                }`.trim()}
                placeholder="Share details about your inquiry, project, or question..."
                value={values.message}
                onChange={handleFieldChange("message")}
                aria-invalid={errors.message ? "true" : "false"}
                aria-describedby={
                  errors.message ? "contact-message-error" : "contact-message-hint"
                }
              />
              {errors.message ? (
                <span id="contact-message-error" className="editorial-field__error" role="alert">
                  {errors.message}
                </span>
              ) : (
                <span id="contact-message-hint" className="editorial-field__hint">
                  Required fields are marked with *.
                </span>
              )}
            </div>
          </div>

          <div className="editorial-form__actions">
            <button
              type="submit"
              className="editorial-form__submit"
              disabled={submitState === "submitting"}
            >
              {submitState === "submitting" ? (
                <LoaderCircle size={16} className="contact-page__spin" aria-hidden="true" />
              ) : (
                <Send size={16} strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>{googleFormsReady ? "Send Message" : "Open Email Draft"}</span>
            </button>

            <p className="editorial-form__transport">
              {googleFormsReady
                ? "Static-site compatible · Google Forms transport"
                : "Prefilled email draft fallback"}
            </p>
          </div>

          <div
            className={`editorial-form__status editorial-form__status--${submitState}`}
            role="status"
            aria-live="polite"
          >
            {submitState === "success" ? <CheckCircle2 size={16} aria-hidden="true" /> : null}
            {submitState === "error" ? <TriangleAlert size={16} aria-hidden="true" /> : null}
            {submitState === "fallback" ? <Mail size={16} aria-hidden="true" /> : null}
            {submitState === "submitting" ? (
              <LoaderCircle size={16} className="contact-page__spin" aria-hidden="true" />
            ) : null}
            <span>{statusMessage}</span>
          </div>
        </form>
      </div>
    </div>
  );
}
