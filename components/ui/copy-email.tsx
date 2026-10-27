"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";
export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  return (
    <div className="copy-wrap">
      <button
        className="copy-button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setMessage("Email copied");
          } catch {
            setMessage("Please select and copy the email above.");
          }
        }}
      >
        {message === "Email copied" ? <Check size={16} /> : <Copy size={16} />}
        Copy email
      </button>
      <span role="status" className="copy-status">
        {message}
      </span>
    </div>
  );
}
