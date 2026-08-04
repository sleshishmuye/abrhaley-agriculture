"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"
import { translations } from "@/lib/i18n"
import type { Locale } from "@/lib/i18n"

/**
 * Form field values managed in React state.
 * Mirrors the existing contact form inputs: name, email, company, message.
 * Phone and subject are intentionally absent from the current UI — the API
 * accepts them as optional, and a default subject is applied server-side.
 */
interface ContactFormData {
  name: string
  email: string
  company: string
  message: string
}

/** Initial / reset state for the form. */
const initialFormData: ContactFormData = {
  name: "",
  email: "",
  company: "",
  message: "",
}

/**
 * ContactForm — a self-contained, client-side contact form.
 *
 * Props:
 *   - locale: Determines which language strings to render.
 *
 * Behaviour:
 *   - Validates required fields (name, email, message) on the client before submit.
 *   - Sends a POST request to /api/contact using fetch().
 *   - Shows a loading spinner on the submit button while the request is in flight.
 *   - Displays success / error toast notifications via sonner.
 *   - Resets all fields to empty on successful submission.
 */
export function ContactForm({ locale }: { locale: Locale }) {
  const t = translations[locale].contact

  const [formData, setFormData] = useState<ContactFormData>(initialFormData)
  const [isSubmitting, setIsSubmitting] = useState(false)

  /** Update a single field in formData. */
  const handleChange =
    (field: keyof ContactFormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }))
    }

  /**
   * Client-side validation.
   * Returns an error message string if validation fails, or null if valid.
   */
  const validate = (): string | null => {
    if (!formData.name.trim()) return "Please enter your name."
    if (!formData.email.trim()) return "Please enter your email."
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email.trim())) {
      return "Please enter a valid email address."
    }
    if (!formData.message.trim()) return "Please enter your message."
    return null
  }

  /**
   * Form submission handler.
   * 1. Validates the form.
   * 2. Sends a POST request to /api/contact.
   * 3. Shows toast notifications for success or failure.
   * 4. Resets the form on success.
   */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const error = validate()
    if (error) {
      toast.error(error)
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          message: formData.message,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        toast.error(data.error || "Failed to send message. Please try again.")
      } else {
        toast.success(t.submit)
        setFormData(initialFormData)
      }
    } catch {
      toast.error("A network error occurred. Please check your connection and try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      {/* Name & Email — side by side on larger screens */}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-foreground">
          {t.nameLabel}
          <input
            type="text"
            placeholder={t.nameLabel}
            value={formData.name}
            onChange={handleChange("name")}
            disabled={isSubmitting}
            className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </label>
        <label className="block text-sm font-medium text-foreground">
          {t.emailLabel}
          <input
            type="email"
            placeholder={t.emailLabel}
            value={formData.email}
            onChange={handleChange("email")}
            disabled={isSubmitting}
            className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </label>
      </div>

      {/* Company / Organization */}
      <label className="block text-sm font-medium text-foreground">
        {t.companyLabel}
        <input
          type="text"
          placeholder={t.companyLabel}
          value={formData.company}
          onChange={handleChange("company")}
          disabled={isSubmitting}
          className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50"
        />
      </label>

      {/* Message */}
      <label className="block text-sm font-medium text-foreground">
        {t.messageLabel}
        <textarea
          rows={6}
          placeholder={t.messageLabel}
          value={formData.message}
          onChange={handleChange("message")}
          disabled={isSubmitting}
          className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
        />
      </label>

      {/* Privacy text & submit button */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">{t.privacy}</p>
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t.submit}
            </>
          ) : (
            t.submit
          )}
        </Button>
      </div>
    </form>
  )
}
