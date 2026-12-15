"use client";

import { useEffect, useRef, useState } from "react";
import { email, resumeUrl } from "./contact";
import SectionLink from "./section-link";

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);
  return <span id="clock">Bhubaneswar / {time && time + " "}IST</span>;
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(email);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = email;
    field.style.position = "fixed";
    document.body.append(field);
    try {
      field.select();
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
    }
  }
}

export default function Footer() {
  const [message, setMessage] = useState("");
  const timeout = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timeout.current), []);

  async function handleCopy() {
    const copied = await copyEmail();
    setMessage(
      copied ? "Email copied" : "Copy unavailable — use the email link",
    );
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setMessage(""), 2200);
  }

  return (
    <>
      <footer id="contact" className="contact" tabIndex={-1}>
        <div className="wrap">
          <div className="mono">
            [ 06 ] &nbsp; Contact / available for full-stack roles
          </div>
          <h2>
            <a href={"mailto:" + email}>
              Let&apos;s build
              <br />
              something<span className="accent">.</span> ↗
            </a>
          </h2>
          <div className="contactlinks">
            <a href={"mailto:" + email}>{email} ↗</a>
            <button id="copy" onClick={handleCopy}>
              Copy email ⧉
            </button>
            <a
              href="https://www.linkedin.com/in/manas-manthan-rout-315599264"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a href={resumeUrl} download>
              Résumé ↓
            </a>
          </div>
          <div className="footerline mono">
            <span>© 2026 Manas Manthan Rout</span>
            <Clock />
            <SectionLink section="home" local>
              Back to top ↑
            </SectionLink>
          </div>
        </div>
      </footer>
      <div className={message ? "toast show" : "toast"} role="status">
        {message}
      </div>
    </>
  );
}
