"use client";

import { useEffect, useRef, useState } from "react";

export default function OtpInputs({ length = 6, onComplete }) {
  const [values, setValues] = useState(Array(length).fill(""));
  const inputsRef = useRef([]);

  useEffect(() => {
    const code = values.join("");
    if (code.length === length && !code.includes("")) {
      onComplete?.(code);
    }
  }, [values, length, onComplete]);

  function handleChange(idx, val) {
    const digit = val.replace(/\D/g, "").slice(0, 1);
    setValues((prev) => {
      const next = [...prev];
      next[idx] = digit;
      return next;
    });
    if (digit && idx < length - 1) {
      inputsRef.current[idx + 1]?.focus();
    }
  }

  function handleKeyDown(idx, e) {
    if (e.key === "Backspace" && !values[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
    if (e.key === "ArrowLeft" && idx > 0) inputsRef.current[idx - 1]?.focus();
    if (e.key === "ArrowRight" && idx < length - 1)
      inputsRef.current[idx + 1]?.focus();
  }

  return (
    <div className="flex gap-3 justify-center">
      {values.map((v, idx) => (
        <input
          key={idx}
          ref={(el) => (inputsRef.current[idx] = el)}
          inputMode="numeric"
          pattern="[0-9]*"
          value={v}
          onChange={(e) => handleChange(idx, e.target.value)}
          onKeyDown={(e) => handleKeyDown(idx, e)}
          className="w-12 h-12 text-center text-lg border rounded-md bg-transparent"
        />
      ))}
    </div>
  );
}



































