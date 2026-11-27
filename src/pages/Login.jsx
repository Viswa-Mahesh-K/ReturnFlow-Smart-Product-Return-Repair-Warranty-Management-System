
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import loginSchema from '../lib/loginSchema';

const Login = ({ embedded = false }) => {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const submit = () => {
    sessionStorage.setItem('returnflow-authenticated', 'true');
    alert('Login Successful!');
    navigate('/dashboard');
  };

  return (
    <div
      className={
        embedded
          ? 'mt-8 flex justify-center'
          : 'flex min-h-screen items-center justify-center bg-gray-100'
      }
    >

      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-md">

        <h1 className="text-3xl font-bold text-center text-blue-600">
          ReturnFlow
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-6">
          Welcome Back! Please Login
        </p>

        <form onSubmit={handleSubmit(submit)} className="space-y-4">

          <div>
            <label className="block mb-1 font-medium">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              {...register('email')}
              className="w-full border rounded-lg p-3"
            />

            <p className="text-red-500 text-sm">
              {errors.email?.message}
            </p>
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              {...register('password')}
              className="w-full border rounded-lg p-3"
            />

            <p className="text-red-500 text-sm">
              {errors.password?.message}
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Login
          </button>

        </form>

        <p className="text-center text-sm text-gray-500 mt-5">
          Smart Product Return & Warranty Management
        </p>

      </div>
    </div>
  );
};

export default Login;
