"use client"

import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useMutation } from "@tanstack/react-query"
import { sendSignInData } from "../util/http.js"
import useInput from "../hooks/useInput.js"
import { Loader2, Lock, Mail } from "lucide-react"
import { motion } from "framer-motion"

export default function Login() {
  const navigate = useNavigate()
  const [loginError, setLoginError] = useState("")
  const [isHovering, setIsHovering] = useState(false)

  const {
    handleLoginChange,
    handleLoginBlur,
    loginFormData,
    loginEmailIsInvalid,
    loginPasswordIsInvalid,
    handleValidateSignIn,
  } = useInput()

  const { mutate, isPending } = useMutation({
    mutationFn: sendSignInData,
    onSuccess: (data) => {
      localStorage.setItem("token", data.token)
      localStorage.setItem("userId", data.userId)
      localStorage.setItem("userName", data.name)
      localStorage.setItem("role", data.role)

      if (data.role === "student") {
        navigate("/student")
      } else if (data.role === "lecturer") {
        navigate("/lecturer")
      } else if (data.role === "admin") {
        navigate("/admin")
      }
    },
    onError: (error) => {
      setLoginError("Invalid credentials. Please try again.")
      console.error("Failed to sign in:", error)
    },
  })

  function handleSubmitLogin(event) {
    event.preventDefault()

    if (loginEmailIsInvalid) {
      setLoginError("Please enter a valid email")
      return
    }

    handleValidateSignIn()
    const signInData = {
      email: loginFormData.email,
      password: loginFormData.password,
    }

    mutate(signInData)
  }

  // Reset error when user types again
  useEffect(() => {
    setLoginError("")
  }, [loginFormData.email, loginFormData.password])

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-100 px-4 py-12 sm:px-6 lg:px-8">
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="w-full max-w-md space-y-8"
      >
        <motion.div variants={itemVariants} className="text-center">
          <div className="flex justify-center">
            <div className="bg-purple-100 p-4 rounded-full">
              <Lock className="h-8 w-8 text-purple-600" />
            </div>
          </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">Welcome back to Fosoco</h2>
          <p className="mt-2 text-sm text-gray-600">Sign in to access your account</p>
        </motion.div>

        {loginError && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-lg bg-red-100 p-4 border border-red-200"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">{loginError}</h3>
              </div>
            </div>
          </motion.div>
        )}

        <motion.form 
          variants={containerVariants}
          className="mt-8 space-y-6 bg-white p-8 rounded-xl shadow-lg border border-gray-100"
          onSubmit={handleSubmitLogin}
        >
          <div className="space-y-5">
            <motion.div variants={itemVariants}>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email address
              </label>
              <div className="relative mt-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className={`block w-full pl-10 pr-3 py-2 rounded-lg border shadow-sm focus:outline-none sm:text-sm transition-all duration-200 ${
                    loginEmailIsInvalid
                      ? "border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                      : "border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
                  }`}
                  placeholder="you@example.com"
                  value={loginFormData.email}
                  onChange={handleLoginChange}
                  onBlur={() => handleLoginBlur("email")}
                />
              </div>
              {loginEmailIsInvalid && (
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-1 text-sm text-red-600"
                >
                  Please enter a valid email
                </motion.p>
              )}
            </motion.div>

            <motion.div variants={itemVariants}>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative mt-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className={`block w-full pl-10 pr-3 py-2 rounded-lg border shadow-sm focus:outline-none sm:text-sm transition-all duration-200 ${
                    loginPasswordIsInvalid
                      ? "border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                      : "border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
                  }`}
                  placeholder="••••••••"
                  value={loginFormData.password}
                  onChange={handleLoginChange}
                  onBlur={() => handleLoginBlur("password")}
                />
              </div>
              {loginPasswordIsInvalid && (
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-1 text-sm text-red-600"
                >
                  Password must be at least 6 characters
                </motion.p>
              )}
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="flex items-center justify-end">
            <div className="text-sm">
              <Link 
                to="/forgotPassword" 
                className="font-medium text-purple-600 hover:text-purple-500 transition-colors duration-200"
              >
                Forgot password?
              </Link>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <button
              type="submit"
              disabled={isPending}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              className={`group relative flex w-full justify-center rounded-lg px-4 py-3 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300 ${
                isPending 
                  ? 'bg-purple-400 cursor-not-allowed' 
                  : 'bg-purple-600 hover:bg-purple-700 focus:ring-purple-500 shadow-md hover:shadow-lg'
              }`}
            >
              <span className="flex items-center">
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <span>Sign in</span>
                    <motion.svg
                      animate={{ 
                        x: isHovering ? [0, 5, 0] : 0,
                        transition: { repeat: isHovering ? Infinity : 0, duration: 1 }
                      }}
                      className="ml-2 h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </motion.svg>
                  </>
                )}
              </span>
            </button>
          </motion.div>
        </motion.form>

        <motion.div 
          variants={itemVariants}
          className="mt-6 flex items-center justify-center"
        >
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link 
                to="/signUp" 
                className="font-medium text-purple-600 hover:text-purple-500 transition-colors duration-200"
              >
                Sign up
              </Link>{" "}
              or{" "}
              <Link 
                to="/" 
                className="font-medium text-purple-600 hover:text-purple-500 transition-colors duration-200"
              >
                go home
              </Link>
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}