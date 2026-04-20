import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, X } from "lucide-react";

const Login = ({ onClose, onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      // Simulasi API call - replace dengan API real
      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (isSignUp) {
        if (password !== confirmPassword) {
          setError("Password tidak cocok");
          setIsLoading(false);
          return;
        }
        // Validasi email simple
        if (!email.includes("@")) {
          setError("Email tidak valid");
          setIsLoading(false);
          return;
        }
        // Simulasi registrasi berhasil
        localStorage.setItem(
          "user",
          JSON.stringify({ email, name: email.split("@")[0] }),
        );
        onLoginSuccess({ email, name: email.split("@")[0] });
      } else {
        // Validasi login simple
        if (password.length < 6) {
          setError("Password minimal 6 karakter");
          setIsLoading(false);
          return;
        }
        // Simulasi login berhasil
        localStorage.setItem(
          "user",
          JSON.stringify({ email, name: email.split("@")[0] }),
        );
        onLoginSuccess({ email, name: email.split("@")[0] });
      }
    } catch (err) {
      setError("Terjadi kesalahan, coba lagi");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="bg-white rounded-lg w-full max-w-md shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative h-32 bg-gradient-to-r from-[#0F0F0F] to-[#B89650] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl font-serif text-white tracking-wider">
              d'jadore
            </h2>
            <p className="text-xs text-amber-200 uppercase tracking-[0.3em] text-center">
              login
            </p>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-all z-20"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Form Content */}
        <div className="p-8">
          {/* Toggle Sign Up / Login */}
          <div className="flex gap-2 mb-8 bg-stone-100 p-1 rounded-lg">
            <button
              onClick={() => {
                setIsSignUp(false);
                setError("");
                setPassword("");
                setConfirmPassword("");
              }}
              className={`flex-1 py-2.5 text-sm font-medium rounded transition-all uppercase tracking-wider text-xs ${
                !isSignUp
                  ? "bg-white text-[#0F0F0F] shadow-md"
                  : "text-stone-500 hover:text-stone-700"
              }`}
            >
              Masuk
            </button>
            <button
              onClick={() => {
                setIsSignUp(true);
                setError("");
                setPassword("");
                setConfirmPassword("");
              }}
              className={`flex-1 py-2.5 text-sm font-medium rounded transition-all uppercase tracking-wider text-xs ${
                isSignUp
                  ? "bg-white text-[#0F0F0F] shadow-md"
                  : "text-stone-500 hover:text-stone-700"
              }`}
            >
              Daftar
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                placeholder="Email Anda"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                className="w-full pl-12 pr-4 py-3 border border-stone-200 rounded-lg focus:outline-none focus:border-[#B89650] focus:ring-2 focus:ring-[#B89650]/20 transition-all text-sm"
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                className="w-full pl-12 pr-12 py-3 border border-stone-200 rounded-lg focus:outline-none focus:border-[#B89650] focus:ring-2 focus:ring-[#B89650]/20 transition-all text-sm"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Confirm Password (hanya saat Sign Up) */}
            {isSignUp && (
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Konfirmasi Password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setError("");
                  }}
                  className="w-full pl-12 pr-4 py-3 border border-stone-200 rounded-lg focus:outline-none focus:border-[#B89650] focus:ring-2 focus:ring-[#B89650]/20 transition-all text-sm"
                  required
                />
              </div>
            )}

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm"
              >
                {error}
              </motion.div>
            )}

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: isLoading ? 1 : 1.02 }}
              whileTap={{ scale: isLoading ? 1 : 0.98 }}
              className="w-full mt-8 py-3.5 bg-gradient-to-r from-[#0F0F0F] to-[#B89650] text-white font-medium uppercase tracking-[0.2em] text-sm rounded-lg hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed relative overflow-hidden"
            >
              <motion.div
                animate={isLoading ? { rotate: 360 } : { rotate: 0 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute w-2 h-2 bg-white rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0"
              />
              {isLoading
                ? "Memproses..."
                : isSignUp
                  ? "Daftar Sekarang"
                  : "Masuk"}
            </motion.button>
          </form>

          {/* Forgot Password Link (hanya saat Login) */}
          {!isSignUp && (
            <div className="mt-6 text-center">
              <button
                type="button"
                className="text-[#B89650] text-sm hover:text-amber-800 transition-colors hover:underline"
              >
                Lupa Password?
              </button>
            </div>
          )}

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-stone-200"></div>
            <span className="text-xs text-stone-400">atau</span>
            <div className="flex-1 h-px bg-stone-200"></div>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="py-3 border border-stone-200 rounded-lg hover:bg-stone-50 transition-all text-sm font-medium text-stone-700"
            >
              Google
            </button>
            <button
              type="button"
              className="py-3 border border-stone-200 rounded-lg hover:bg-stone-50 transition-all text-sm font-medium text-stone-700"
            >
              Apple
            </button>
          </div>

          {/* Terms */}
          <p className="text-xs text-stone-400 text-center mt-6 leading-relaxed">
            Dengan melanjutkan, Anda setuju dengan{" "}
            <button className="text-[#B89650] hover:underline transition-colors">
              Syarat & Ketentuan
            </button>{" "}
            kami
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Login;
