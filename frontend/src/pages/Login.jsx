import { useState } from "react";
import { loginUser } from "../api/authApi";
import Input from "../components/Input";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError("");
      const res = await loginUser(formData);
      setUser(res.data);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        {error && <p className="text-red-500 text-center mb-3">{error}</p>}

        <Input
          label="Email"
          name="email"
          type="email"
          onChange={handleChange}
        />
        <Input
          label="Password"
          name="password"
          type="password"
          onChange={handleChange}
        />

        <Button type="submit">Login</Button>

        <p className="text-center mt-3 text-sm">
          New user?{" "}
          <a className="text-blue-600" href="/signup">
            Create Account
          </a>
        </p>
      </form>
    </div>
  );
}
