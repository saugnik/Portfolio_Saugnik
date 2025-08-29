'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { portfolioData } from '@/data/portfolio';

const contactSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(1, 'Subject is required').max(200),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
})

type ContactForm = z.infer<typeof contactSchema>

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true)
    setSubmitMessage(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok) {
        setSubmitMessage({ type: 'success', text: result.message })
        reset()
      } else {
        setSubmitMessage({ type: 'error', text: result.error || 'Something went wrong' })
      }
    } catch (error) {
      setSubmitMessage({ type: 'error', text: 'Network error. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }
  return (
    <section id="contact" className="py-24 bg-gray-800/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white">
            Get in <span className="text-blue-400">Touch</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/30 rounded-2xl shadow-lg p-8"
            onSubmit={handleSubmit(onSubmit)}
          >
            {submitMessage && (
              <div className={`mb-4 p-4 rounded-lg ${
                submitMessage.type === 'success'
                  ? 'bg-green-500/20 border border-green-500/50 text-green-300'
                  : 'bg-red-500/20 border border-red-500/50 text-red-300'
              }`}>
                {submitMessage.text}
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <input
                  {...register('name')}
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-lg border border-gray-600 bg-gray-700 text-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>
                )}
              </div>
              <div>
                <input
                  {...register('email')}
                  type="email"
                  placeholder="Your Email"
                  className="w-full rounded-lg border border-gray-600 bg-gray-700 text-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
                )}
              </div>
            </div>
            <div className="mt-4">
              <input
                {...register('subject')}
                type="text"
                placeholder="Subject"
                className="w-full rounded-lg border border-gray-600 bg-gray-700 text-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
              />
              {errors.subject && (
                <p className="mt-1 text-sm text-red-400">{errors.subject.message}</p>
              )}
            </div>
            <div className="mt-4">
              <textarea
                {...register('message')}
                placeholder="Your Message"
                rows={6}
                className="w-full rounded-lg border border-gray-600 bg-gray-700 text-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400 resize-none"
              />
              {errors.message && (
                <p className="mt-1 text-sm text-red-400">{errors.message.message}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 w-full sm:w-auto px-8 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </motion.form>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/30 rounded-2xl shadow-lg p-8"
          >
            <h3 className="text-xl font-semibold text-white mb-6">Connect with Me</h3>
            <p className="text-gray-300 mb-6">Feel free to reach out through any of the platforms below for collaborations, questions, or just a friendly chat!</p>
            <div className="flex items-center gap-4">
              <a href="https://github.com/saugnik" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-gray-700 text-gray-300 hover:bg-blue-600 hover:text-white transition-colors"><FaGithub /></a>
              <a href="https://linkedin.com/in/saugnik-aich" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-gray-700 text-gray-300 hover:bg-blue-600 hover:text-white transition-colors"><FaLinkedin /></a>
              <a href="https://twitter.com/saugnik_aich" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-gray-700 text-gray-300 hover:bg-blue-600 hover:text-white transition-colors"><FaTwitter /></a>
              <a href={`mailto:${portfolioData.social.email}`} className="p-3 rounded-full bg-gray-700 text-gray-300 hover:bg-blue-600 hover:text-white transition-colors"><FaEnvelope /></a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

