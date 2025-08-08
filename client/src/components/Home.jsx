
import { ArrowRight, BookOpen, CheckCircle, Lightbulb, Users } from "lucide-react"

import { Link } from "react-router-dom"
import logo from '../assets/quiz-logo.png'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-10 h-10">
              <img
                src={logo}
                alt="Fosoco Logo"
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
            <span className="text-2xl font-bold">Fosoco</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/signIn" className="text-sm  font-medium hover:underline text-purple-500">
              Log in
            </Link>
            <button className="bg-purple-500 text-white px-4 py-2 rounded-md font-medium hover:bg-purple-600 transition duration-200">
              <Link to="/signup">Sign up free</Link>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 bg-gradient-to-b from-purple-50 to-white">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-purple-100 px-4 py-1.5 rounded-full text-purple-700 font-medium text-sm">
                Learning made simple
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                The smarter way to learn and grow
              </h1>
              <p className="text-lg text-gray-600 max-w-lg">
                Discover a personalized learning experience designed to help you master new skills, prepare for exams,
                and advance your career.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="gap-2 flex justify-center items-center bg-black *: p-4 text-white rounded-md font-medium hover:bg-gray-800 transition duration-200">
                  Get started for free <ArrowRight className="h-4 w-4" />
                </button>
                <button className="gap-2 flex justify-center items-center bg-white border border-gray-300 p-4 text-gray-700 rounded-md font-medium hover:bg-gray-100 transition duration-200" onClick={() => window.location.href = '/signIn'}>
                  Explore courses
                </button>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>No credit card required</span>
              </div>
            </div>
            <div className="relative h-[400px] rounded-xl overflow-hidden shadow-xl">
              <img
                src="/home.jpg"
                alt="Learning platform interface"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why students love Fosoco</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Join thousands of learners who have transformed their education journey with our platform
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-purple-700" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Comprehensive Library</h3>
              <p className="text-gray-600">
                Access thousands of courses, practice exams, and learning materials across various subjects.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Lightbulb className="h-6 w-6 text-purple-700" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Adaptive Learning</h3>
              <p className="text-gray-600">
                Our AI-powered system adapts to your learning style and pace to maximize your progress.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-purple-700" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Community Support</h3>
              <p className="text-gray-600">
                Connect with fellow learners and instructors to collaborate and enhance your understanding.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-purple-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to transform your learning experience?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Join Fosoco today and discover why thousands of students choose our platform for their educational journey.
          </p>
		  <button className="gap-2 flex justify-center items-center bg-black p-4 text-white rounded-md font-medium hover:bg-gray-800 transition duration-200" onClick={() => window.location.href = '/signup'}>
                  Get started for free <ArrowRight className="h-4 w-4" />
                </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="relative w-8 h-8">
                <img
                  src={logo}
                  alt="Fosoco Logo"
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
              <span className="text-lg font-bold">Fosoco</span>
            </div>
            <div className="flex gap-6">
              <Link href="/about" className="text-sm text-gray-600 hover:text-gray-900">
                About
              </Link>
              <Link href="/courses" className="text-sm text-gray-600 hover:text-gray-900">
                Courses
              </Link>
              <Link href="/pricing" className="text-sm text-gray-600 hover:text-gray-900">
                Pricing
              </Link>
              <Link href="/help" className="text-sm text-gray-600 hover:text-gray-900">
                Help Center
              </Link>
            </div>
            <div className="mt-4 md:mt-0 text-sm text-gray-500">
              © {new Date().getFullYear()} Fosoco. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

