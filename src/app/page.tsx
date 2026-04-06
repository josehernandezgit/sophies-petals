'use client';

import { useState } from 'react';
import { Heart, Sparkles, Truck, Palette, Gift, Star, Menu, X, MessageCircle, Camera } from 'lucide-react';

const flowers = [
  { emoji: '🌼', name: 'Daisy', desc: 'Cheerful & classic' },
  { emoji: '🌷', name: 'Tulip', desc: 'Elegant & timeless' },
  { emoji: '🌹', name: 'Rose', desc: 'Romantic & refined' },
  { emoji: '🌸', name: 'Lily', desc: 'Graceful & delicate' },
  { emoji: '🌻', name: 'Sunflower', desc: 'Bold & vibrant' },
];

const whyChoose = [
  { icon: Heart, title: 'Handmade with Love', desc: 'Every petal is carefully crafted by hand' },
  { icon: Sparkles, title: 'Long-Lasting', desc: 'These flowers never wilt — a gift that lasts forever' },
  { icon: Palette, title: 'Fully Customisable', desc: 'Any colour, any bouquet, any occasion' },
  { icon: Truck, title: 'UK & Ireland Delivery', desc: 'Delivering happiness across the entire UK & Ireland' },
];

export default function SophiesPetalsPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', message: '' });

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(formData.message || 'Hi, I would love to know more about your flowers!');
    window.open(`https://wa.me/?text=${msg}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-rose-100 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center">
              <span className="text-lg">🌸</span>
            </div>
            <span className="font-bold text-lg text-slate-900">Sophie&apos;s Petals</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {['Flowers', 'About', 'Contact'].map(item => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="text-sm font-medium text-slate-600 hover:text-rose-500 transition">{item}</button>
            ))}
            <a href="https://www.instagram.com/sophiespetalss" target="_blank" className="flex items-center gap-1.5 text-sm font-semibold text-rose-500 hover:text-rose-600 transition">
              <span>📸</span>
              Follow
            </a>
          </nav>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 hover:bg-rose-50 rounded-lg transition">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-rose-100 px-6 py-4 space-y-3">
            {['Flowers', 'About', 'Contact'].map(item => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="block w-full text-left text-sm font-medium text-slate-600 hover:text-rose-500 transition py-2">{item}</button>
            ))}
            <a href="https://www.instagram.com/sophiespetalss" target="_blank" className="flex items-center gap-2 text-sm font-semibold text-rose-500 hover:text-rose-600 transition py-2">
              <Camera size={16} /> Follow on Instagram
            </a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-rose-50 text-rose-600 rounded-full text-sm font-medium mb-6">
                🌸 Handmade with Love · UK & Ireland Delivery
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-4">
                Sophie&apos;s Petals
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-3">
                Handmade Flowers 🌸
              </p>
              <p className="text-base text-slate-500 leading-relaxed mb-8">
                Looking for a unique, long-lasting gift? At Sophie&apos;s Petals, every flower is handmade with care using pipe cleaners — making them perfect for gifts, room décor, or something special just because ✨
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button onClick={() => scrollTo('contact')} className="px-6 py-3.5 bg-rose-500 text-white rounded-xl font-semibold hover:bg-rose-600 transition flex items-center justify-center gap-2 shadow-lg shadow-rose-500/25">
                  <MessageCircle size={18} />
                  Order Now
                </button>
                <button onClick={() => scrollTo('flowers')} className="px-6 py-3.5 bg-white border-2 border-rose-200 text-rose-600 rounded-xl font-semibold hover:bg-rose-50 transition">
                  See Our Flowers
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50 rounded-3xl p-10 flex items-center justify-center min-h-80">
                <div className="text-center">
                  <div className="text-9xl mb-4">🌸</div>
                  <div className="flex items-center justify-center gap-3 text-rose-400">
                    <span>🌼</span><span>🌷</span><span>🌹</span><span>🌸</span><span>🌻</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl px-5 py-3 shadow-lg border border-rose-100">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-300 to-pink-300 border-2 border-white flex items-center justify-center text-xs">💐</div>
                    ))}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">100% Handmade</div>
                    <div className="text-xs text-slate-400">With love, every time</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flowers */}
      <section id="flowers" className="py-20 px-6 bg-gradient-to-b from-rose-50/50 to-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Our Flowers 💐</h2>
            <p className="text-slate-500 max-w-lg mx-auto">Every bloom is crafted by hand with precision and love. Custom designs available on request!</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {flowers.map(({ emoji, name, desc }) => (
              <div key={name} className="bg-white rounded-2xl p-6 text-center border border-rose-100 hover:shadow-lg hover:border-rose-200 transition-all">
                <div className="text-6xl mb-4">{emoji}</div>
                <h3 className="font-semibold text-slate-900 mb-1">{name}</h3>
                <p className="text-xs text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-rose-100 to-pink-100 rounded-2xl text-slate-700 text-sm">
              <Sparkles size={16} className="text-rose-500" />
              <span className="font-medium">Custom designs available on request!</span>
              <Sparkles size={16} className="text-rose-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Why / About */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-3">Why Choose Sophie&apos;s Petals?</h2>
              <p className="text-slate-500 mb-8 leading-relaxed">
                It&apos;s not just about flowers — it&apos;s about a gift that keeps on giving. Long-lasting, personal, and made just for you.
              </p>
              <div className="grid sm:grid-cols-2 gap-5">
                {whyChoose.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-rose-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-0.5">{title}</h4>
                      <p className="text-xs text-slate-500">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-rose-500 to-pink-500 rounded-3xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">🌈 Fully Customisable</h3>
              <p className="text-rose-100 text-sm mb-6 leading-relaxed">
                Bouquets and colours can be fully customised to suit your style! Whether it&apos;s a birthday, anniversary, or just because — we&apos;ll create something perfect for you.
              </p>
              <div className="flex items-center gap-2 text-xs text-rose-200 mb-4">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} size={14} className="text-amber-300 fill-amber-300" />
                ))}
              </div>
              <p className="text-sm italic text-rose-100">"Absolutely beautiful! Last forever 💕"</p>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offer */}
      <section className="py-16 px-6 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
            <Gift size={16} />
            Special Offer
          </div>
          <h2 className="text-3xl font-bold mb-3">🔥 First 10 Orders Get 10% OFF!</h2>
          <p className="text-rose-100 mb-8">Don&apos;t miss out — order now and save!</p>
          <button onClick={() => scrollTo('contact')} className="px-8 py-4 bg-white text-rose-500 rounded-xl font-bold hover:bg-rose-50 transition shadow-lg">
            Claim Your Discount →
          </button>
        </div>
      </section>

      {/* Instagram */}
      <section className="py-16 px-6 bg-slate-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Follow Us 🌸</h2>
          <p className="text-slate-500 mb-6">See our latest creations on Instagram</p>
          <a href="https://www.instagram.com/sophiespetalss" target="_blank" className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 text-white rounded-2xl font-semibold hover:opacity-90 transition shadow-lg">
            <span>📸</span>
            @sophiespetalss
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Get in Touch</h2>
            <p className="text-slate-500">Ready to order or have questions? We&apos;d love to hear from you!</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-10 max-w-3xl mx-auto">
            <form onSubmit={handleSubmit} className="bg-slate-900 rounded-2xl p-8">
              <h3 className="text-lg font-semibold text-white mb-5">Send a Message</h3>
              <div className="space-y-4">
                <input type="text" placeholder="Your name (optional)" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400" />
                <textarea placeholder="Tell us what you're looking for..." rows={4} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 resize-none" />
                <button type="submit" className="w-full py-3.5 bg-rose-500 text-white rounded-xl font-semibold hover:bg-rose-600 transition flex items-center justify-center gap-2 shadow-lg shadow-rose-500/25">
                  <MessageCircle size={18} />
                  Send via WhatsApp
                </button>
              </div>
            </form>
            <div className="space-y-5">
              <div className="bg-rose-50 rounded-2xl p-6 border border-rose-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center">
                    <span className="text-white">📸</span>
                  </div>
                  <span className="font-semibold text-slate-900">Instagram</span>
                </div>
                <a href="https://www.instagram.com/sophiespetalss" target="_blank" className="text-rose-500 font-medium text-sm hover:underline">@sophiespetalss</a>
              </div>
              <div className="bg-pink-50 rounded-2xl p-6 border border-pink-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-pink-500 rounded-xl flex items-center justify-center">
                    <Truck size={18} className="text-white" />
                  </div>
                  <span className="font-semibold text-slate-900">Delivery</span>
                </div>
                <p className="text-sm text-slate-600">Available across the entire UK & Ireland</p>
              </div>
              <div className="bg-gradient-to-r from-rose-100 to-pink-100 rounded-2xl p-6 border border-rose-100 text-center">
                <div className="text-4xl mb-2">🌸</div>
                <p className="text-sm font-medium text-slate-700 italic">"Every flower tells a story of love and care"</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center">
              <span className="text-sm">🌸</span>
            </div>
            <span className="font-semibold text-white">Sophie&apos;s Petals</span>
          </div>
          <p className="text-sm text-center">© 2025 Sophie&apos;s Petals — Handmade flowers for every occasion 🌸</p>
          <div className="flex items-center gap-1">
            {[1,2,3,4,5].map(i => <Star key={i} size={12} className="text-amber-400 fill-amber-400" />)}
          </div>
        </div>
      </footer>
    </div>
  );
}
