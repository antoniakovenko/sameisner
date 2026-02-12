"use client";

import { useState } from "react";
import { Mail, MessageCircle, Clock } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="treasure-bg min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl font-bold text-navy">
            Contact Us
          </h1>
          <p className="text-navy/60 mt-3 text-lg">
            We&apos;d love to hear from you! Our team is here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            {
              icon: <Mail className="w-6 h-6" />,
              title: "Email",
              desc: "hello@mysteryboxkids.com",
              sub: "We reply within 24 hours",
            },
            {
              icon: <MessageCircle className="w-6 h-6" />,
              title: "Live Chat",
              desc: "Chat with our team",
              sub: "Mon-Fri 9am-5pm EST",
            },
            {
              icon: <Clock className="w-6 h-6" />,
              title: "Response Time",
              desc: "Usually under 4 hours",
              sub: "During business hours",
            },
          ].map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-secondary/10">
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-3 text-secondary">
                  {item.icon}
                </div>
                <h3 className="font-display font-bold text-navy">
                  {item.title}
                </h3>
                <p className="text-navy/60 text-sm mt-1">{item.desc}</p>
                <p className="text-navy/30 text-xs mt-1">{item.sub}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-secondary/10 max-w-2xl mx-auto">
            {submitted ? (
              <div className="text-center py-8">
                <span className="text-5xl mb-4 block">📬</span>
                <h2 className="font-display text-2xl font-bold text-navy">
                  Message Sent!
                </h2>
                <p className="text-navy/50 mt-3">
                  Thanks for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <>
                <h2 className="font-display text-xl font-bold text-navy mb-6">
                  Send Us a Message
                </h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-navy/60 mb-1">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-navy/10 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-secondary/20"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-navy/60 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-navy/10 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-secondary/20"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy/60 mb-1">
                      Subject
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl border border-navy/10 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-secondary/20">
                      <option>General Question</option>
                      <option>Order Issue</option>
                      <option>Personalization Question</option>
                      <option>Returns & Refunds</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy/60 mb-1">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-navy/10 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-secondary/20 resize-none"
                      placeholder="How can we help?"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-accent hover:bg-accent-dark text-white font-bold py-3.5 rounded-xl transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </>
            )}
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
