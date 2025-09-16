import Image from "next/image";
import { memo } from "react";
import Button from "./Button";

function OAuthButtonImpl({
  provider = "Google",
  onClick,
  isLoading = false,
  ...props
}) {
  return (
    <Button
      onClick={onClick}
      variant="oauth"
      fullWidth
      isLoading={isLoading}
      leftIcon={<Image src="/google.svg" alt="Google" width={16} height={16} />}
      {...props}
    >
      Sign up with {provider}
    </Button>
  );
}

const OAuthButton = memo(OAuthButtonImpl);
export default OAuthButton;
