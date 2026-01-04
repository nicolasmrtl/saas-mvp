import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-6">
      <SignIn
        appearance={{
          elements: {
            card: "bg-black border border-white/10 text-white",
            headerTitle: "text-white",
            headerSubtitle: "text-white/60",
            formButtonPrimary:
              "bg-white text-black hover:bg-white/90 text-sm font-semibold",
            socialButtonsBlockButton:
              "border border-white/10 text-white hover:bg-white/5",
            formFieldLabel: "text-white/60",
            formFieldInput:
              "bg-black border border-white/10 text-white focus:border-white/40",
            footerActionLink: "text-white"
          }
        }}
      />
    </div>
  );
}
