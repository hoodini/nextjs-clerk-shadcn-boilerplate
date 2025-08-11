import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Quote, Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Software Engineer at Google",
    content: "AI Academy transformed my career. The personalized learning approach helped me land my dream job at Google. The mentorship was incredible!",
    avatar: "/avatars/sarah.jpg",
    initials: "SC",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "AI Researcher at OpenAI",
    content: "The depth and quality of content is outstanding. I went from complete beginner to publishing AI research papers in just 8 months.",
    avatar: "/avatars/marcus.jpg",
    initials: "MJ",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Lead Developer at Microsoft",
    content: "What sets AI Academy apart is the community. Learning alongside other passionate developers accelerated my growth exponentially.",
    avatar: "/avatars/elena.jpg",
    initials: "ER",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "CTO at TechStartup",
    content: "The practical projects and real-world applications made all the difference. I was able to implement what I learned immediately.",
    avatar: "/avatars/david.jpg",
    initials: "DK",
    rating: 5,
  },
  {
    name: "Priya Patel",
    role: "ML Engineer at Meta",
    content: "The AI tutors provide instant feedback that's incredibly accurate. It's like having a personal mentor available 24/7.",
    avatar: "/avatars/priya.jpg",
    initials: "PP",
    rating: 5,
  },
  {
    name: "Alex Thompson",
    role: "Data Scientist at Netflix",
    content: "From theory to practice, AI Academy covers everything. The career support helped me negotiate a 40% salary increase!",
    avatar: "/avatars/alex.jpg",
    initials: "AT",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Loved by{" "}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Thousands
            </span>{" "}
            of Learners
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Join the community of successful developers who&apos;ve transformed their careers with AI Academy.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 border-gray-200 dark:border-gray-800 hover:border-purple-500/50 dark:hover:border-purple-500/50"
            >
              <CardContent className="pt-6">
                <div className="mb-4">
                  <Quote className="h-8 w-8 text-purple-600 dark:text-purple-400 mb-4 opacity-60" />
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                </div>
                
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback className="bg-gradient-to-br from-purple-600 to-blue-600 text-white">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}