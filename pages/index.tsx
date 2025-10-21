import React from "react";
import Head from "next/head";
import Header from "../src/components/Header";

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Gober Consulting - Engineering Leadership for the AI Era</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="Gober Consulting partners with growth-stage startups to optimize their engineering organizations through strategic workforce planning, AI-first culture transformation, and fractional engineering leadership." />
        <meta property="og:title" content="Gober Consulting - Engineering Leadership for the AI Era" />
        <meta property="og:description" content="VP-level engineering expertise at a fraction of the cost. Strategic workforce planning, AI-first culture, and fractional leadership for growth-stage startups." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://gober.consulting" />
      </Head>

      <Header />

      {/* Hero Section */}
      <section className="relative text-white py-20 bg-cover bg-center bg-no-repeat" style={{backgroundImage: 'url("/img/offering-3.jpg")'}}>
        <div className="absolute inset-0" style={{backgroundColor: 'rgba(0,0,0,0.65)'}}></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-neon">
              Engineering Leadership That Actually Works
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 mb-8 max-w-4xl mx-auto">
              Stop guessing at engineering decisions. Get proven leadership from someone who's built and scaled teams at high-growth startups.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#contact" 
                className="bg-red-800 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-700 transition-colors"
              >
                Schedule Consultation
              </a>
              <a 
                href="/services" 
                className="border-2 border-red-800 text-red-800 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-800 hover:text-white transition-colors"
              >
                View Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get VP-level expertise without hiring a VP
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              You need strategic engineering leadership, but you don't need another full-time executive. Get the expertise of a seasoned engineering leader at a fraction of the cost.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Stop Guessing About Team Size</h3>
              <p className="text-gray-600">
                Should you hire locally or offshore? Build in-house or buy? We'll analyze your specific situation and give you data-driven recommendations that actually work.
              </p>
      </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Make AI Work for Your Team</h3>
              <p className="text-gray-600">
                AI isn't magic—it's a tool. We'll help you implement AI tools that actually improve your team's productivity instead of creating more complexity.
              </p>
        </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Fractional Leadership That Delivers</h3>
              <p className="text-gray-600">
                More strategic than consultants, more affordable than a full-time VP, more hands-on than advisors. You get real engineering leadership without the overhead.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Actually Do
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              No buzzwords, no fluff. Here's exactly how we help engineering teams scale without breaking.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Team Health Check</h3>
              <p className="text-gray-600 mb-6">We'll audit your team structure, processes, and tools. You'll get a clear roadmap of what's working, what's broken, and how to fix it in the next 90 days.</p>
              <div className="text-red-600 font-semibold text-lg">$3-5K • 2-3 weeks</div>
            </div>

            <div className="border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Fractional Engineering Leadership</h3>
              <p className="text-gray-600 mb-6">10-15 hours/week of hands-on leadership. We'll review your architecture, coach your managers, and help you make the tough decisions.</p>
              <div className="text-red-600 font-semibold text-lg">$5-8K/month • Ongoing</div>
            </div>

            <div className="border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">AI Implementation That Works</h3>
              <p className="text-gray-600 mb-6">We'll evaluate AI tools for your team, optimize workflows, and train your developers. No hype, just practical improvements that save time.</p>
              <div className="text-red-600 font-semibold text-lg">$8-12K • 4-6 weeks</div>
            </div>

            <div className="border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Hiring Strategy That Makes Sense</h3>
              <p className="text-gray-600 mb-6">Should you hire locally or offshore? Build or buy? We'll analyze your situation and give you a clear hiring plan with cost breakdowns.</p>
              <div className="text-red-600 font-semibold text-lg">$4-7K • 2-3 weeks</div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Market */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Who We Work With
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We specialize in helping companies that are past the startup phase but not yet enterprise. You're growing fast and need engineering leadership that can keep up.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-red-800">A-C</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Series A to C</h3>
              <p className="text-gray-600">You've found product-market fit and now need to scale without breaking things</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-lg font-bold text-red-800">15-75</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Team Size</h3>
              <p className="text-gray-600">15-75 employees with 5-30 engineers who need better leadership</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Industries</h3>
              <p className="text-gray-600">SaaS, fintech, health tech, developer tools—anywhere engineering is critical</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">US-Based</h3>
              <p className="text-gray-600">Companies with US timezone overlap for real-time collaboration</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-black-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Stop Guessing About Engineering Decisions?
          </h2>
          <p className="text-xl text-gray-100 mb-8">
            Let's talk about your engineering challenges. We'll give you honest feedback and a clear path forward—no sales pitch, just real advice.
          </p>
          
          {/* Google Calendar Appointment Scheduling */}
          <div className="bg-white rounded-lg p-8 shadow-2xl">
            <iframe 
              src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ2Bje2O0OcGR5QB4GagFzcKkamXsm-dI8Wzj51xmqpYlA7SN0EmQztvpVCRv3pve92hQNDgi6M4?gv=true" 
              style={{border: 0}} 
              width="100%" 
              height="600" 
              frameBorder="0">
            </iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <img 
                src="/img/logo.png" 
                alt="Gober Consulting Logo" 
                className="h-12 w-auto"
              />
              <h3 className="text-2xl font-bold text-white">Gober Consulting</h3>
            </div>
            <p className="text-white mb-6">Engineering Leadership for the AI Era</p>
            <div className="flex justify-center space-x-6">
              <a href="/services" className="text-white hover:text-gray-200">Services</a>
              <a href="/about" className="text-white hover:text-gray-200">About</a>
              <a href="#contact" className="text-white hover:text-gray-200">Contact</a>
            </div>
            <div className="mt-8 pt-8 border-t border-red-700">
              <p className="text-white text-sm">
                © 2025 Gober Consulting. All rights reserved.
              </p>
          </div>
        </div>
      </div>
      </footer>
    </div>
  );
};

export default Home;
