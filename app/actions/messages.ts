"use server"

export type ContactResult = { ok: boolean; error?: string }

export async function submitMessage(
  _prev: ContactResult | null,
  formData: FormData,
): Promise<ContactResult> {
  const name = String(formData.get("name") || "").trim()
  const email = String(formData.get("email") || "").trim()
  const message = String(formData.get("message") || "").trim()

  if (!name || !email || !message) {
    return { ok: false, error: "Please fill in your name, email, and message." }
  }

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRe.test(email)) {
    return { ok: false, error: "Please enter a valid email address." }
  }

  return { ok: true }
}

export async function getMessages() {
  return []
}

export async function markMessageRead(_id: number, _isRead: boolean) {
  return null
}

export async function deleteMessage(_id: number) {
  return null
}
