import Image from "next/image";
import { memo } from "react";

function OAuthButtonImpl({ provider = "Google", onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full h-10 border rounded-md flex items-center justify-center gap-2 text-sm hover:bg-black/[.04] dark:hover:bg-white/[.06] transition"
    >
      <Image src="/google.svg" alt="Google" width={16} height={16} />
      <span>Sign up with {provider}</span>
    </button>
  );
}

const OAuthButton = memo(OAuthButtonImpl);
export default OAuthButton;
