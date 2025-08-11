"use client"

import { Button } from "@/components/ui/button"
import { SignUpButton } from "@clerk/nextjs"
import { ChevronRight, Sparkles, Code2, Users, Trophy } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950 py-20 sm:py-32">
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]"></div>
      
      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center rounded-full bg-purple-100 dark:bg-purple-900/20 px-3 py-1 text-sm font-medium text-purple-700 dark:text-purple-300">
            <Sparkles className="mr-2 h-4 w-4" />
            AI-Powered Learning Platform
          </div>
          
          <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            Master{" "}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Tomorrow&apos;s Skills
            </span>{" "}
            Today
          </h1>
          
          <p className="mb-10 text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Learn from AI tutors, build real projects, and join a community of innovators. 
            Your journey to becoming an AI expert starts here.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <SignUpButton mode="modal">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8">
                Start Learning Free
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </SignUpButton>
            <Button size="lg" variant="outline" asChild>
              <Link href="#features">
                Explore Features
              </Link>
            </Button>
          </div>
          
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="flex justify-center">
                <div className="rounded-full bg-purple-100 dark:bg-purple-900/20 p-3">
                  <Code2 className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
              <h3 className="font-semibold text-lg">Interactive Coding</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Learn by doing with hands-on projects
              </p>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-center">
                <div className="rounded-full bg-blue-100 dark:bg-blue-900/20 p-3">
                  <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <h3 className="font-semibold text-lg">Expert Mentorship</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Get guidance from industry professionals
              </p>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-center">
                <div className="rounded-full bg-green-100 dark:bg-green-900/20 p-3">
                  <Trophy className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <h3 className="font-semibold text-lg">Earn Certificates</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Get recognized for your achievements
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 blur-3xl xl:left-1/4" aria-hidden="true">
        <div
          className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-purple-300 to-blue-300 opacity-30"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
    </section>
  )
}