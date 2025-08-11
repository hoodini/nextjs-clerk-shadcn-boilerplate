import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SignUpButton } from "@clerk/nextjs"
import { Check, Sparkles, Zap, Crown } from "lucide-react"

const plans = [
  {
    name: "Free",
    description: "Perfect for getting started",
    price: "$0",
    period: "forever",
    icon: Sparkles,
    features: [
      "Access to basic AI tutorials",
      "Community forum access",
      "5 practice projects",
      "Basic code review",
      "Email support"
    ],
    popular: false,
    gradient: "from-gray-500 to-gray-700",
  },
  {
    name: "Pro",
    description: "For serious learners",
    price: "$29",
    period: "per month",
    icon: Zap,
    features: [
      "Everything in Free",
      "Advanced AI courses",
      "Unlimited practice projects",
      "AI-powered code reviews",
      "Live mentorship sessions",
      "Career guidance",
      "Priority support",
      "Downloadable resources"
    ],
    popular: true,
    gradient: "from-purple-600 to-blue-600",
  },
  {
    name: "Enterprise",
    description: "For teams and organizations",
    price: "$99",
    period: "per month",
    icon: Crown,
    features: [
      "Everything in Pro",
      "Team collaboration tools",
      "Custom learning paths",
      "Advanced analytics",
      "SSO integration",
      "Dedicated account manager",
      "Custom integrations",
      "24/7 phone support"
    ],
    popular: false,
    gradient: "from-amber-500 to-orange-600",
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 sm:py-32 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Choose Your{" "}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Learning Path
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Start free and upgrade as you grow. All plans include our core AI learning features.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative group hover:shadow-2xl transition-all duration-300 ${
                plan.popular 
                  ? 'border-purple-500 shadow-lg scale-105' 
                  : 'border-gray-200 dark:border-gray-800 hover:border-purple-500/50 dark:hover:border-purple-500/50'
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                  Most Popular
                </Badge>
              )}
              
              <CardHeader>
                <div className="mb-4">
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${plan.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <plan.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription className="text-base">{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-600 dark:text-gray-400">/{plan.period}</span>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <SignUpButton mode="modal">
                  <Button 
                    className={`w-full ${
                      plan.popular 
                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white' 
                        : ''
                    }`}
                    variant={plan.popular ? "default" : "outline"}
                  >
                    Get Started
                  </Button>
                </SignUpButton>
                
                <ul className="space-y-2">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-600 dark:text-green-400 flex-shrink-0" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            All plans include a 30-day money-back guarantee
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            Need something custom? <a href="#contact" className="text-purple-600 hover:text-purple-700 underline">Contact our sales team</a>
          </p>
        </div>
      </div>
    </section>
  )
}