
import { useEffect, useRef, useState } from "react";
import { apiRequest } from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const started = useRef(false);

  const handleDemoLogin = async () => {
    setError("");
    setLoading(true);

    try {
      const data = await apiRequest("/auth/demo-login/", {
        method: "POST",
      });

      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);

      navigate("/dashboard", { replace: true });
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (started.current) return;

    started.current = true;
    handleDemoLogin();
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow text-center">
        <h1 className="mb-2 text-3xl font-bold">
          Workflow
        </h1>

        {loading ? (
          <p className="mt-4 text-gray-500">
            Preparing your demo workspace...
          </p>
        ) : (
          <>
            <div className="mb-4 rounded-lg bg-red-100 p-3 text-sm text-red-700">
              {error}
            </div>

            <button
              onClick={handleDemoLogin}
              className="w-full rounded-lg bg-black p-3 font-semibold text-white"
            >
              Retry Demo Access
            </button>
          </>
        )}
      </div>
    </main>
  );
}

export default Login;
