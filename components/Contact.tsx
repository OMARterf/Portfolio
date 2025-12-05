import React, { useState } from 'react';
import { Mail, Send, User, FileText } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-24 px-4 bg-[#0a0f1e]">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-center mb-8 text-gray-100">
          Travaillons <span className="text-[#4F46E5]">Ensemble</span>
        </h2>

        <p className="text-center text-gray-400 max-w-2xl mx-auto mb-16">
          Je suis ouvert aux opportunités de stage, projets de recherche en IA/FinTech, et collaborations académiques. 
          N{"'"}hésitez pas à me contacter pour discuter de vos besoins ou simplement échanger sur l{"'"}intelligence artificielle 
          appliquée à la finance.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm text-gray-400 mb-2">
                  Nom complet
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-[#020617] border border-gray-800 rounded-lg px-12 py-3 text-gray-100 focus:outline-none focus:border-[#4F46E5] transition-colors"
                    placeholder="Votre nom"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm text-gray-400 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-[#020617] border border-gray-800 rounded-lg px-12 py-3 text-gray-100 focus:outline-none focus:border-[#4F46E5] transition-colors"
                    placeholder="votre.email@exemple.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm text-gray-400 mb-2">
                  Sujet
                </label>
                <div className="relative">
                  <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-[#020617] border border-gray-800 rounded-lg px-12 py-3 text-gray-100 focus:outline-none focus:border-[#4F46E5] transition-colors"
                    placeholder="Opportunité de stage, collaboration..."
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-gray-400 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full bg-[#020617] border border-gray-800 rounded-lg px-4 py-3 text-gray-100 focus:outline-none focus:border-[#4F46E5] transition-colors resize-none"
                  placeholder="Décrivez votre projet ou opportunité..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#4F46E5] text-white px-6 py-4 rounded-full hover:bg-[#6366F1] transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#4F46E5]/50 flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Envoyer le message
              </button>
            </form>

            <div className="text-center pt-4">
              <p className="text-sm text-gray-500 mb-2">Email direct :</p>
              <a
                href="mailto:omar.contact@example.com"
                className="text-[#4F46E5] hover:text-[#6366F1] transition-colors"
              >
                omar.contact@example.com
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=600&h=600&fit=crop"
                alt="Contact illustration"
                className="w-full max-w-md aspect-square object-cover rounded-xl border-4 border-[#4F46E5] shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent rounded-xl"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-[#020617]/80 backdrop-blur-sm border border-[#4F46E5]/50 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Mail className="text-[#4F46E5]" size={24} />
                    <h4 className="text-gray-100">Restons connectés</h4>
                  </div>
                  <p className="text-sm text-gray-400">
                    Que ce soit pour un stage, un projet de recherche ou simplement échanger sur l{"'"}IA et la finance, 
                    je suis toujours ouvert à de nouvelles opportunités.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
