"use client";

import { useState } from "react";

type LoginModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function LoginModal({
  isOpen,
  onClose,
}: LoginModalProps) {
  const [isLogin, setIsLogin] = useState(true);

  if (!isOpen) return null;

  return (
    <div
      className="
        fixed inset-0 z-[100]
        bg-black/50
        backdrop-blur-sm
        flex items-center justify-center
        p-4
      "
    >
      <div
        className="
          bg-white
          rounded-3xl
          shadow-2xl
          w-full
          max-w-5xl
          overflow-hidden
          relative
        "
      >
        <button
          onClick={onClose}
          className="
            absolute top-6 right-6
            text-slate-500
            hover:text-slate-900
            text-xl
          "
        >
          ×
        </button>

        <div className="grid md:grid-cols-2">

          {/* LEFT */}

          <div className="p-12">

            <p className="text-blue-600 text-sm uppercase tracking-[0.2em] mb-4">
              Welcome
            </p>

            <h2 className="text-4xl font-semibold mb-8">
              {isLogin ? "Sign In" : "Create Account"}
            </h2>

            <form className="space-y-5">

              {!isLogin && (
                <input
                  type="text"
                  placeholder="Full Name"
                  className="
                    w-full
                    border border-slate-300
                    rounded-xl
                    px-4 py-4
                  "
                />
              )}

              <input
                type="email"
                placeholder="Email Address"
                className="
                  w-full
                  border border-slate-300
                  rounded-xl
                  px-4 py-4
                "
              />

              <input
                type="password"
                placeholder="Password"
                className="
                  w-full
                  border border-slate-300
                  rounded-xl
                  px-4 py-4
                "
              />

              <button
                type="submit"
                className="
                  w-full
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  py-4
                  rounded-xl
                  font-medium
                  transition-all
                "
              >
                {isLogin ? "Login" : "Create Account"}
              </button>

            </form>
          </div>

          {/* RIGHT */}

          <div
            className="
              bg-slate-50
              p-12
              flex flex-col
              justify-center
            "
          >
            <h3 className="text-3xl font-semibold mb-6">
              {isLogin
                ? "New Here?"
                : "Already Have An Account?"}
            </h3>

            <p className="text-slate-600 leading-relaxed mb-8">
              Manage quotations, track requests,
              save business details and streamline
              corporate gifting purchases.
            </p>

            <ul className="space-y-4 text-slate-700 mb-10">
              <li>Track RFQ Requests</li>
              <li>Manage Company Profile</li>
              <li>Faster Quote Processing</li>
              <li>Dedicated Support</li>
            </ul>

            <button
              onClick={() => setIsLogin(!isLogin)}
              className="
                border
                border-slate-300
                rounded-xl
                py-4
                font-medium
                hover:bg-white
              "
            >
              {isLogin
                ? "Create Account"
                : "Sign In"}
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}