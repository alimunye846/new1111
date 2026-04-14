"use client";
import { useState } from "react";

export default function UploadForm() {
  const [message, setMessage] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("Connect this form to Supabase storage and your videos API.");
  }
  return (
    <form className="form-grid" onSubmit={submit}>
      <label>Title<input name="title" required /></label>
      <label>Description<textarea name="description" /></label>
      <label>Video file<input name="video" type="file" accept="video/*" required /></label>
      <label>18+ restricted<input name="restricted_18" type="checkbox" /></label>
      <label>Publish now<input name="published" type="checkbox" /></label>
      <button className="button" type="submit">Upload video</button>
      {message ? <div className="note">{message}</div> : null}
    </form>
  );
}
