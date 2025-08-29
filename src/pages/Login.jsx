import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaLock, FaSignInAlt, FaUserPlus } from 'react-icons/fa';

const LoginSignupForm = () => {
  const [activeTab, setActiveTab] = useState('login');
  
  return (
    <div className="min-h-screen bg-red-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex border-b border-gray-200">
          <button
            className={`flex-1 py-4 text-center font-medium text-lg transition-colors duration-300 ${activeTab === 'login' ? 'bg-white text-red-600 border-b-2 border-red-600' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
            onClick={() => setActiveTab('login')}
          >
            <FaSignInAlt className="inline mr-2" /> Login
          </button>
          <button
            className={`flex-1 py-4 text-center font-medium text-lg transition-colors duration-300 ${activeTab === 'signup' ? 'bg-white text-red-600 border-b-2 border-red-600' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
            onClick={() => setActiveTab('signup')}
          >
            <FaUserPlus className="inline mr-2" /> Sign Up
          </button>
        </div>
        
        <div className="p-6">
          {activeTab === 'login' ? <LoginForm setActiveTab={setActiveTab} /> : <SignupForm setActiveTab={setActiveTab} />}
        </div>
      </div>
    </div>
  );
};

// Login Form Component
const LoginForm = ({ setActiveTab }) => {
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login submitted:', loginData);
    // Here you would typically send login data to your backend
  };
  
  return (
    <div>
      <h2 className="text-2xl font-bold text-center text-red-600 mb-6">Welcome Back</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaEnvelope className="text-red-500" />
            </div>
            <input
              type="email"
              name="email"
              value={loginData.email}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full pl-10 p-3"
              placeholder="Email Address"
              required
            />
          </div>
        </div>
        
        <div className="mb-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaLock className="text-red-500" />
            </div>
            <input
              type="password"
              name="password"
              value={loginData.password}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full pl-10 p-3"
              placeholder="Password"
              required
            />
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <input
              type="checkbox"
              name="rememberMe"
              id="rememberMe"
              checked={loginData.rememberMe}
              onChange={handleChange}
              className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 rounded focus:ring-red-500"
            />
            <label htmlFor="rememberMe" className="ml-2 text-sm font-medium text-gray-700">
              Remember me
            </label>
          </div>
          
          <a href="#" className="text-sm text-red-600 hover:underline">
            Forgot Password?
          </a>
        </div>
        
        <button
          type="submit"
          className="w-full text-white bg-red-600 hover:bg-red-700 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-base px-5 py-3 text-center transition-all duration-300 mb-4"
        >
          Sign In
        </button>
        
        <div className="text-center text-gray-600">
          Don't have an account? <a onClick={() => setActiveTab('signup')} className="text-red-600 hover:underline cursor-pointer">Sign up here</a>
        </div>
      </form>
    </div>
  );
};

// Signup Form Component
const SignupForm = ({ setActiveTab }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Signup submitted:', formData);
    // Here you would typically send signup data to your backend
  };
  
  return (
    <div>
      <h2 className="text-2xl font-bold text-center text-red-600 mb-6">Create an Account</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaUser className="text-red-500" />
            </div>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full pl-10 p-3"
              placeholder="Full Name"
              required
            />
          </div>
        </div>
        
        <div className="mb-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaEnvelope className="text-red-500" />
            </div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full pl-10 p-3"
              placeholder="Email Address"
              required
            />
          </div>
        </div>
        
        <div className="mb-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaLock className="text-red-500" />
            </div>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full pl-10 p-3"
              placeholder="Password"
              required
            />
          </div>
        </div>
        
        <div className="mb-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaLock className="text-red-500" />
            </div>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full pl-10 p-3"
              placeholder="Confirm Password"
              required
            />
          </div>
        </div>
        
        <div className="mb-4">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="termsAndConditions"
              className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 rounded focus:ring-red-500"
              required
            />
            <label htmlFor="termsAndConditions" className="ml-2 text-sm font-medium text-gray-700">
              I agree to the <a href="#" className="text-red-600 hover:underline">Terms and Conditions</a>
            </label>
          </div>
        </div>
        
        <button
          type="submit"
          className="w-full text-white bg-red-600 hover:bg-red-700 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-base px-5 py-3 text-center transition-all duration-300 mb-4"
        >
          Sign Up
        </button>
        
        <div className="text-center text-gray-600">
          Already have an account? <a onClick={() => setActiveTab('login')} className="text-red-600 hover:underline cursor-pointer">Login here</a>
        </div>
      </form>
    </div>
  );
};

export default LoginSignupForm;