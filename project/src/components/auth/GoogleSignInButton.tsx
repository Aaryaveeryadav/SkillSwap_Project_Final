// GoogleSignInButton.tsx
import React from "react";
import { GoogleLogin, CredentialResponse } from "@react-oauth/google";

interface GoogleSignInButtonProps {
  onSuccess: () => void;
  onError: (error: string) => void;
  text?: "signin_with" | "signup_with";
  theme?: "outline" | "filled_blue";
  size?: "large" | "medium" | "small";
  width?: number;
}

const GoogleSignInButton: React.FC<GoogleSignInButtonProps> = ({
  onSuccess,
  onError,
  text = "signin_with",
  theme = "outline",
  size = "large",
  width = 280,
}) => {
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <GoogleLogin
        onSuccess={(credentialResponse: CredentialResponse) => {
          if (credentialResponse.credential) {
            console.log("✅ Google credential:", credentialResponse.credential);
            onSuccess();
          } else {
            onError("Missing credential in Google response");
          }
        }}
        onError={() => onError("Google Sign-In failed")}
        theme={theme}
        text={text}
        size={size}
        width={width}
      />
    </div>
  );
};

export default GoogleSignInButton;
