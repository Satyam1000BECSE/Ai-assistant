// pages/Login.jsx
import { Formik, Form, Field, ErrorMessage } from "formik";
import { loginSchema } from "./validationSchema";
import { useDispatch } from "react-redux";
// import { login } from "../redux/authSlice";
import { loginSuccess } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const API = import.meta.env.VITE_API_URL + "/api";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">
          Login
        </h2>

        <Formik
          // initialValues={{ email: "", password: "" }}
          // validationSchema={loginSchema}
          // onSubmit={(values) => {
          //   dispatch(login(values));
          //   toast.success("Login successful");
          //   navigate("/dashboard");
          // }}
          initialValues={{ email: "", password: "" }}
          validationSchema={loginSchema}
          onSubmit={async (values) => {
            try {
              const res = await fetch(`${API}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values)
              });

              if (!res.ok) {
                const err = await res.json();
                throw new Error(err.message);
              }

              const data = await res.json();
              dispatch(loginSuccess(data));
              toast.success("Login successful");
              navigate("/dashboard");
            } catch (err) {
              toast.error(err.message || "Login failed");
            }
          }}
        >
          <Form className="flex flex-col gap-4">
            {/* Email */}
            <Field
              name="email"
              type="email"
              placeholder="Email"
              className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <ErrorMessage
              name="email"
              component="div"
              className="text-red-500 text-sm"
            />

            {/* Password */}
            <Field
              name="password"
              type="password"
              placeholder="Password"
              className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <ErrorMessage
              name="password"
              component="div"
              className="text-red-500 text-sm"
            />

            {/* Button */}
            <button
              type="submit"
              className="mt-2 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Login
            </button>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default Login;



