"use client";
import { useState } from "react";

export default function CreatorApplicationForm() {
  const [message, setMessage] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("Connect this form to /api/creator-application and document upload.");
  }
  return (
    <form className="form-grid" onSubmit={submit}>
      <label>Legal name<input name="legal_name" required /></label>
      <label>Display/channel name<input name="display_name" required /></label>
      <label>Country<input name="country" defaultValue="United Kingdom" required /></label>
      <label>Proof document<input name="proof" type="file" accept=".pdf,.png,.jpg,.jpeg" /></label>
      <button className="button" type="submit">Submit creator application</button>
      {message ? <div className="note">{message}</div> : null}
    </form>
  );
}
