import React from "react";
import LetsTalk from "./LetsTalk";

export default function Footer({ onLetsTalk }) {
  return (
    <section className="footer" id="footer">
      <LetsTalk onLetsTalk={onLetsTalk} />

      <div className="footer-credit">
        <p>Designed and Developed by <span>Ashika</span></p>
        <p className="copy">(@) 2026 All rights reserved.</p>
      </div>
    </section>
  );
}
