import {
  SignedOut,
  SignedIn,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/clerk-react";

const Index = () => {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black text-white flex items-center justify-center">

      {/* Background Glow Effects */}
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] bg-purple-600 opacity-30 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] bg-blue-600 opacity-30 blur-3xl rounded-full"></div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-2xl px-6">
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          Deploy Your Code Instantly
        </h1>

        <p className="text-gray-400 mb-8 text-lg">
          Atlas is a powerful platform to deploy your GitHub repositories
          with Docker in seconds.
        </p>

        <SignedOut>
          <div className="flex justify-center gap-4">
            <SignInButton mode="modal">
              <button className="px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition">
                Sign In
              </button>
            </SignInButton>

            <SignUpButton mode="modal">
              <button className="px-6 py-3 rounded-xl border border-white hover:bg-white hover:text-black transition">
                Get Started
              </button>
            </SignUpButton>
          </div>
        </SignedOut>

        <SignedIn>
          <div className="flex flex-col items-center gap-4">
            <UserButton afterSignOutUrl="/" />
            <a
              href="/dashboard"
              className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 transition"
            >
              Go to Dashboard
            </a>
          </div>
        </SignedIn>
      </div>
    </div>
  );
};

export default Index;
