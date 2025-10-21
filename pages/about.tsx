import React from "react";
import Head from "next/head";
import Header from "../src/components/Header";

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>About - Gober Consulting</title>
        <meta name="description" content="Learn about Gober Consulting's approach to engineering leadership, AI-first culture transformation, and strategic workforce planning for growth-stage startups." />
      </Head>

      <Header />

      {/* Hero Section */}
      <section className="relative text-white py-20 bg-cover bg-center bg-no-repeat" style={{backgroundImage: 'url("/img/offering-3.jpg")'}}>
        <div className="absolute inset-0" style={{backgroundColor: 'rgba(0,0,0,0.65)'}}></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-neon">
              About Gober Consulting
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Engineering leadership expertise at the intersection of traditional best practices and AI-first transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                To partner with growth-stage startups in optimizing their engineering organizations through strategic workforce planning, AI-first culture transformation, and fractional engineering leadership.
              </p>
              <p className="text-lg text-gray-600">
                We believe that the future of engineering leadership lies in the seamless integration of human expertise with AI capabilities, creating organizations that are both efficient and innovative.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 mb-6">
                To be the recognized leader in engineering leadership for the AI era, helping companies navigate the complex challenges of scaling engineering organizations while maintaining excellence and innovation.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <svg className="w-6 h-6 text-red-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">AI-native engineering leadership</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-6 h-6 text-red-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">Practical cost optimization strategies</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-6 h-6 text-red-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">Growth-stage startup specialization</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder & CEO */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Meet Alfonso Gober
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Founder & CEO of Gober Consulting, Alfonso brings over a decade of engineering leadership experience from some of the most innovative companies in tech.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                As a technologist and engineering leader, Alfonso has driven innovation and growth across multiple industries—from fintech startups like Smoov to established companies like Peloton and Rent The Runway. His expertise spans iOS, React Native, Python, and modern cloud architectures.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Alfonso's approach combines hands-on technical expertise with strategic leadership. He's led cross-functional teams, pioneered new methodologies in team management, and consistently delivered scalable solutions that enhance platform robustness and user trust.
              </p>
              <div className="flex items-center space-x-4">
                <a 
                  href="https://www.linkedin.com/in/alfonsogober/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Connect on LinkedIn
                </a>
                <a 
                  href="/Alfonso_Gober_Resume.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  View Resume →
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src="/alfonso.png" 
                  alt="Alfonso Gober, Founder & CEO" 
                  className="w-80 h-80 object-cover rounded-xl shadow-lg"
                />
                <div className="absolute -bottom-4 -right-4 bg-red-800 text-white px-4 py-2 rounded-lg shadow-lg">
                  <span className="text-sm font-semibold">Founder & CEO</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Key Experience Highlights */}
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Engineering Manager</h3>
              <p className="text-gray-600 text-sm">Led teams at Dot.Cards, QuickFrame, and Peloton</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Full-Stack Developer</h3>
              <p className="text-gray-600 text-sm">React Native, iOS, Python, Node.js, TypeScript</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Platform Architect</h3>
              <p className="text-gray-600 text-sm">AWS, Terraform, microservices, scalability</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Innovation Leader</h3>
              <p className="text-gray-600 text-sm">Pioneered methodologies in team management</p>
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Sets Us Apart
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our unique approach combines traditional engineering leadership expertise with cutting-edge AI integration strategies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">AI-Native Approach</h3>
              <p className="text-gray-600">
                Most engineering consultants are still catching up on AI integration. We're positioned at the intersection of traditional engineering leadership and AI transformation.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Practical Cost Optimization</h3>
              <p className="text-gray-600">
                We provide real ROI analysis, not just "best practices." Our offshore + AI + headcount framework is unique and highly relevant for today's market.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Fractional Model</h3>
              <p className="text-gray-600">
                More strategic than staff augmentation, more affordable than full-time executive hire, more hands-on than traditional consulting firms.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Growth Stage Specialist</h3>
              <p className="text-gray-600">
                Many consultants target enterprise; we own the startup scale-up phase with deep understanding of constraints like budget, speed, and uncertainty.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Approach
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine data-driven analysis with practical implementation to deliver measurable results for your engineering organization.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-red-800">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Assess</h3>
              <p className="text-gray-600">
                We start with a comprehensive assessment of your current engineering organization, identifying strengths, weaknesses, and opportunities for optimization.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-red-800">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Strategize</h3>
              <p className="text-gray-600">
                Based on our assessment, we develop a customized strategy that balances your immediate needs with long-term growth objectives and AI readiness.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-red-800">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Implement</h3>
              <p className="text-gray-600">
                We work alongside your team to implement changes, providing ongoing support and guidance to ensure successful adoption and measurable results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Voice */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Brand Voice
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We communicate with the authority of experience while remaining approachable and practical in our recommendations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Authoritative yet Approachable</h3>
              <p className="text-gray-600">
                We're the experienced advisor who's "been there" - combining deep expertise with a collaborative, supportive approach to problem-solving.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Data-driven but Pragmatic</h3>
              <p className="text-gray-600">
                We back our recommendations with metrics and analysis while acknowledging real-world constraints and practical implementation challenges.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Forward-thinking but Grounded</h3>
              <p className="text-gray-600">
                We champion AI adoption and innovation while respecting proven engineering practices and maintaining focus on delivering reliable results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Engineering Organization?
          </h2>
          <p className="text-xl text-gray-100 mb-8">
            Let's discuss how our unique approach can help you optimize your engineering team for the AI era.
          </p>
          <a 
            href="/#contact" 
            className="bg-red-800 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-700 transition-colors inline-block"
          >
            Schedule Free Consultation
          </a>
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
              <a href="/" className="text-white hover:text-gray-200">Home</a>
              <a href="/services" className="text-white hover:text-gray-200">Services</a>
              <a href="/about" className="text-white hover:text-gray-200">About</a>
              <a href="/#contact" className="text-white hover:text-gray-200">Contact</a>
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

export default About;

