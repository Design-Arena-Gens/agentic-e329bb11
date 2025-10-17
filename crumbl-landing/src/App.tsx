import { useState, useEffect } from 'react'
import './App.css'
import { Sparkles, Mail, ClipboardList, CheckCircle, Gift, Star, ChevronDown, ChevronUp } from 'lucide-react'

function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    { name: "Marcus", location: "Austin, TX", action: "just claimed her $100 reward" },
    { name: "Sarah", location: "Portland, OR", action: "completed the survey" },
    { name: "Jake", location: "Miami, FL", action: "received their gift card" }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const faqs = [
    {
      question: "How long does it take?",
      answer: "Most users complete the entire process in 15-20 minutes. Once you've finished all requirements, your gift card will be delivered via email within 24-48 hours."
    },
    {
      question: "What kind of offers are required?",
      answer: "You'll need to complete 5+ simple offers such as app downloads, trial sign-ups, or quick surveys. Each offer is clearly explained with step-by-step instructions."
    },
    {
      question: "How will I get the gift card?",
      answer: "Your $100 Crumbl gift card will be sent directly to the email address you provide. It arrives as a digital code that you can use immediately at any Crumbl location or online."
    },
    {
      question: "Is this really free?",
      answer: "Yes! This is completely free. We partner with brands who want your feedback and participation. In exchange for completing their offers, you receive the $100 Crumbl gift card."
    },
    {
      question: "Can I do this more than once?",
      answer: "This offer is limited to one reward per person to ensure everyone has a fair opportunity to participate."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white py-4 px-6 border-b border-pink-100">
        <div className="max-w-6xl mx-auto flex justify-end">
          <div className="text-2xl font-bold text-pink-500">Crumbl</div>
        </div>
      </header>

      <section className="bg-gradient-to-b from-pink-50 to-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                Get a $100 Crumbl Gift Card
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Review your favorite cookie flavors and earn a $100 gift card as a thank you for your feedback.
              </p>
              <button className="bg-black text-white px-12 py-4 rounded-lg text-lg font-semibold hover:bg-gray-800 transition-colors shadow-lg">
                START NOW
              </button>
              
              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-700 bg-white px-4 py-2 rounded-lg shadow-sm">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="font-medium">{testimonials[currentTestimonial].name} from {testimonials[currentTestimonial].location} {testimonials[currentTestimonial].action}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700 bg-white px-4 py-2 rounded-lg shadow-sm">
                  <span className="text-lg">👥</span>
                  <span className="font-medium">850 users browsing now</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-pink-400 to-pink-300 rounded-3xl p-8 shadow-2xl transform rotate-3">
                <div className="bg-white rounded-2xl p-8 transform -rotate-3">
                  <div className="text-center">
                    <div className="text-pink-500 text-6xl font-bold mb-4">$100</div>
                    <div className="text-2xl font-bold text-gray-800 mb-2">Crumbl Gift Card</div>
                    <div className="text-gray-600">Valid at all locations</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg">
                <CheckCircle size={16} />
                Verified by TikTok
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Five simple steps to earn your Crumbl gift card</p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            <div className="text-center">
              <div className="bg-pink-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="text-pink-500" size={32} />
              </div>
              <div className="text-pink-500 font-bold text-lg mb-2">Step 1</div>
              <h3 className="font-bold text-gray-900 mb-2">Click 'START NOW'</h3>
              <p className="text-sm text-gray-600">Begin your journey to earning a $100 Crumbl gift card</p>
            </div>

            <div className="text-center">
              <div className="bg-pink-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="text-pink-500" size={32} />
              </div>
              <div className="text-pink-500 font-bold text-lg mb-2">Step 2</div>
              <h3 className="font-bold text-gray-900 mb-2">Enter your email and cookie preferences</h3>
              <p className="text-sm text-gray-600">Tell us about your favorite Crumbl flavors</p>
            </div>

            <div className="text-center">
              <div className="bg-pink-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ClipboardList className="text-pink-500" size={32} />
              </div>
              <div className="text-pink-500 font-bold text-lg mb-2">Step 3</div>
              <h3 className="font-bold text-gray-900 mb-2">Complete the Crumbl flavor survey</h3>
              <p className="text-sm text-gray-600">Share your honest feedback about cookie experiences</p>
            </div>

            <div className="text-center">
              <div className="bg-pink-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-pink-500" size={32} />
              </div>
              <div className="text-pink-500 font-bold text-lg mb-2">Step 4</div>
              <h3 className="font-bold text-gray-900 mb-2">Finish 5+ simple offers</h3>
              <p className="text-sm text-gray-600">Complete quick tasks like app downloads or surveys</p>
            </div>

            <div className="text-center">
              <div className="bg-pink-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="text-pink-500" size={32} />
              </div>
              <div className="text-pink-500 font-bold text-lg mb-2">Step 5</div>
              <h3 className="font-bold text-gray-900 mb-2">Receive your $100 Crumbl gift card</h3>
              <p className="text-sm text-gray-600">Get your reward delivered via email within 24-48 hours</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="bg-black text-white px-12 py-4 rounded-lg text-lg font-semibold hover:bg-gray-800 transition-colors shadow-lg">
              START NOW
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-pink-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-12 shadow-xl">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="text-pink-500 fill-pink-500" size={32} />
                ))}
              </div>
              <div className="text-6xl text-pink-300 mb-4">"</div>
              <p className="text-2xl md:text-3xl italic text-gray-800 mb-6">
                Reviewed a few cookies, got my gift card two days later. I bought six boxes. No regrets.
              </p>
              <p className="text-gray-600 font-semibold">— Tyler S., Scottsdale, AZ</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Everything you need to know about earning your reward</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 flex justify-between items-center bg-white hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 text-left">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="text-pink-500 flex-shrink-0" size={24} />
                  ) : (
                    <ChevronDown className="text-pink-500 flex-shrink-0" size={24} />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-b from-pink-50 to-pink-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Ready to get your $100 Crumbl Gift Card?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of cookie lovers who have already claimed their reward
          </p>
          <button className="bg-black text-white px-16 py-5 rounded-lg text-xl font-semibold hover:bg-gray-800 transition-colors shadow-xl">
            START NOW
          </button>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-sm">
          <p>&copy; 2025 Crumbl Cookie Rewards. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
