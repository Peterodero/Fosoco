"use client"

import { Link, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import { useMutation } from "@tanstack/react-query"
import { motion } from "framer-motion"

import FormInput from "./FormInput"
import useInput from "../hooks/useInput"
import { sendSignUpData } from "../util/http"

export default function SignUp() {
  const navigate = useNavigate()
  const [errorMessage, setErrorMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  const {
    handleSignUpChange,
    handleSignUpBlur,
    signUpFormData,
    signUpEmailIsInvalid: emailIsInvalid,
    nameIsInvalid,
    firstPasswordIsInvalid,
    secondPasswordIsInvalid,
    passWordNotMatch,
    content,
    handleValidateSignUp,
  } = useInput()

  const { mutate } = useMutation({
    mutationFn: sendSignUpData,
    onSuccess: () => {
      setLoading(false)
      navigate("/signIn")
    },
    onError: (error) => {
      setLoading(false)
      setErrorMessage(error.message || "Account already exists. Please try again.")
    },
  })

  function handleSubmit(event) {
    event.preventDefault()
    handleValidateSignUp()

    if (nameIsInvalid || emailIsInvalid || firstPasswordIsInvalid || secondPasswordIsInvalid || passWordNotMatch) {
      return
    }

    const signUpData = {
      name: signUpFormData.name,
      email: signUpFormData.email,
      password: signUpFormData.firstPassword,
      role: "student", // Hardcoded as student
    }

    setErrorMessage("")
    setLoading(true)
    mutate(signUpData)
  }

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
        className="w-full max-w-md space-y-8 bg-white p-10 rounded-xl shadow-lg border border-gray-100"
      >
        <motion.div variants={itemVariants} className="text-center">
          <div className="flex justify-center">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-12 w-12 text-purple-600" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" 
              />
            </svg>
          </div>
          <h2 className="mt-4 text-3xl font-bold text-gray-900">Welcome to Fosoco</h2>
          <p className="mt-2 text-sm text-gray-600">Join our community today</p>
        </motion.div>

        {errorMessage && (
          <motion.div 
            variants={itemVariants}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-md bg-red-100 p-4 border border-red-200"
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
                <h3 className="text-sm font-medium text-red-800">{errorMessage}</h3>
              </div>
            </div>
          </motion.div>
        )}

        <motion.form variants={containerVariants} className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <motion.div variants={itemVariants}>
              <FormInput
                type="text"
                name="name"
                placeholder="John Doe"
                id="name"
                label="Username"
                onChange={handleSignUpChange}
                onBlur={() => handleSignUpBlur("name")}
                value={signUpFormData.name}
                error={
                  nameIsInvalid &&
                  "Name must contain at least two words, each starting with a capital letter, using only alphabetic characters"
                }
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <FormInput
                type="email"
                name="email"
                placeholder="you@example.com"
                id="email"
                label="Email address"
                onChange={handleSignUpChange}
                onBlur={() => handleSignUpBlur("email")}
                value={signUpFormData.email}
                error={emailIsInvalid && "Email must be lowercase, valid format, and not start with a number"}
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <FormInput
                type="password"
                name="firstPassword"
                placeholder="••••••••"
                id="firstPassword"
                label="Password"
                onChange={handleSignUpChange}
                onBlur={() => handleSignUpBlur("firstPassword")}
                value={signUpFormData.firstPassword}
                error={firstPasswordIsInvalid && "Password must be at least 6 characters"}
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <FormInput
                type="password"
                name="secondPassword"
                placeholder="••••••••"
                id="secondPassword"
                label="Confirm Password"
                onChange={handleSignUpChange}
                onBlur={() => handleSignUpBlur("secondPassword")}
                value={signUpFormData.secondPassword}
                error={
                  secondPasswordIsInvalid
                    ? "Password must be at least 6 characters"
                    : passWordNotMatch
                      ? "Passwords do not match"
                      : ""
                }
              />
            </motion.div>
          </div>

          {content && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-red-600"
            >
              {content}
            </motion.p>
          )}

          <motion.div variants={itemVariants}>
            <button
              type="submit"
              disabled={loading}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              className={`group relative flex w-full justify-center rounded-lg border border-transparent px-4 py-3 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300 ${
                loading 
                  ? 'bg-purple-400 cursor-not-allowed' 
                  : 'bg-purple-600 hover:bg-purple-700 focus:ring-purple-500 shadow-md hover:shadow-lg'
              }`}
            >
              <span className="flex items-center">
                {loading ? (
                  <>
                    <svg
                      className="mr-2 h-4 w-4 animate-spin text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                    </svg>
                    Registering...
                  </>
                ) : (
                  <>
                    <span>Register</span>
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
              Already have an account?{" "}
              <Link 
                to="/signIn" 
                className="font-medium text-purple-600 hover:text-purple-500 transition-colors duration-200"
              >
                Sign in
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