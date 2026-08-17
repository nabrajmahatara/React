import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("All registration field are required");
      setLoading(false);
      return;
    }
    try {
      await login(username, password);
      navigate("/");
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#C4D2E1] font-sans">
        <div className="bg-[#C4D2E1] px-8 py-6 rounded-2xl shadow-[6px_6px_12px_#a6b3c0,-6px_-6px_12px_#e2f1ff] text-[#2C3A47] font-black tracking-wide text-lg animate-pulse">
          ⏳ Loading...
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#C4D2E1] p-6 font-sans text-[#3A4A5B]">
      <div className="w-full max-w-md bg-[#C4D2E1] p-8 rounded-[32px] shadow-[12px_12px_24px_#a6b3c0,-12px_-12px_24px_#e2f1ff]">
        <h2 className="text-2xl font-black text-center text-[#2C3A47] tracking-wide mb-6 [text-shadow:1px_1px_0px_#e2f1ff]">
          Account Login
        </h2>

        {error && (
          <div
            className="error-box"
            className="mb-5 p-3.5 text-sm font-bold text-red-600 bg-[#C4D2E1] rounded-xl shadow-[inset_3px_3px_6px_#a6b3c0,inset_-3px_-3px_6px_#e2f1ff] text-center"
          >
            ❌{error.message || error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="relative">
            <input
              type="text"
              value={username}
              name="name"
              placeholder="Username"
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-[#C4D2E1] rounded-xl p-3.5 text-sm text-[#2C3A47] font-semibold placeholder-[#6A7B8C] border-none outline-none shadow-[inset_4px_4px_8px_#a6b3c0,inset_-4px_-4px_8px_#e2f1ff] focus:shadow-[inset_5px_5px_10px_#9cb1c4,inset_-5px_-5px_10px_#ecf5ff] transition-all duration-200"
            />
          </div>

          <div className="relative">
            <input
              type="password"
              value={password}
              name="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#C4D2E1] rounded-xl p-3.5 text-sm text-[#2C3A47] font-semibold placeholder-[#6A7B8C] border-none outline-none shadow-[inset_4px_4px_8px_#a6b3c0,inset_-4px_-4px_8px_#e2f1ff] focus:shadow-[inset_5px_5px_10px_#9cb1c4,inset_-5px_-5px_10px_#ecf5ff] transition-all duration-200"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-[#C4D2E1] text-[#2C3A47] p-3.5 rounded-xl text-sm font-black tracking-wider uppercase shadow-[5px_5px_10px_#a6b3c0,-5px_-5px_10px_#e2f1ff] hover:shadow-[3px_3px_6px_#a6b3c0,-3px_-3px_6px_#e2f1ff] active:shadow-[inset_4px_4px_8px_#a6b3c0,inset_-4px_-4px_8px_#e2f1ff] transition-all duration-150"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
