"use client";

import { useState } from "react";
import { email } from "../projects";

export function CopyEmail() {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email address copied.");
    } catch {
      setMessage("Copy unavailable. You can select the address above.");
    }
  }

  return <div className="copy"><button type="button" className="bracket" onClick={copy}>Copy email</button><p role="status">{message}</p></div>;
}
