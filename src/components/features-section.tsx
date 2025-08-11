import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Zap, Shield, Globe, Rocket, Heart } from "lucide-react"

const features = [
  {
    title: "AI-Powered Learning",
    description: "Personalized curriculum that adapts to your learning style and pace in real-time.",
    icon: Brain,
    gradient: "from-purple-500 to-purple-700",
  },
  {
    title: "Instant Feedback",
    description: "Get immediate code reviews and suggestions from our advanced AI tutors.",
    icon: Zap,
    gradient: "from-yellow-500 to-orange-600",
  },
  {
    title: "Secure Environment",
    description: "Practice safely in isolated environments with enterprise-grade security.",
    icon: Shield,
    gradient: "from-green-500 to-emerald-600",
  },
  {
    title: "Global Community",
    description: "Connect with learners worldwide and collaborate on exciting projects.",
    icon: Globe,
    gradient: "from-blue-500 to-cyan-600",
  },
  {
    title: "Career Acceleration",
    description: "Build a portfolio that showcases your skills to potential employers.",
    icon: Rocket,
    gradient: "from-red-500 to-pink-600",
  },
  {
    title: "Lifetime Access",
    description: "Once enrolled, enjoy lifetime access to all course materials and updates.",
    icon: Heart,
    gradient: "from-pink-500 to-rose-600",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 sm:py-32 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Succeed
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Our platform combines cutting-edge AI technology with proven teaching methodologies 
            to deliver an unparalleled learning experience.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 border-gray-200 dark:border-gray-800 hover:border-purple-500/50 dark:hover:border-purple-500/50"
            >
              <CardHeader>
                <div className="mb-4">
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${feature.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}