import { memo } from "react";

function InputImpl({ label, type = "text", ...props }) {
  return (
    <label className="block text-sm w-full">
      {label && (
        <span className="block mb-2 text-black/80 dark:text-white/80">
          {label}
        </span>
      )}
      <input
        type={type}
        autoComplete="off"
        className="w-full h-10 px-3 rounded-md border border-black/[.12] dark:border-white/[.18] bg-transparent outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
        {...props}
      />
    </label>
  );
}

const Input = memo(InputImpl);
export default Input;
