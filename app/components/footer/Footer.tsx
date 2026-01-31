// File Path: terra-incognita/app/components/footer/Footer.tsx
'use client';

import { Instagram, Twitter, Linkedin, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative z-20 bg-[var(--bg-surface)] pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
              {/* Brand Column */}
              <div className="col-span-1 md:col-span-2 space-y-6">
                  <h3 className="text-2xl font-bold text-white tracking-tighter">TERRA INCOGNITA</h3>
                  <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
                      The boundaries of the digital world are waiting to be broken. Secure your permit for the next expedition.
                      <br/><br/>
                      <span className="text-[var(--light-gold)] opacity-80">EST. 2026 // ATHENS_HQ</span>
                  </p>
              </div>

              {/* Socials Column */}
              <div className="space-y-6">
                  <h4 className="text-[var(--light-blue)] text-xs font-mono tracking-widest">COMM_CHANNELS</h4>
                  <div className="flex flex-col gap-4 text-gray-400 text-sm">
                      <a href="#" className="flex items-center gap-3 hover:text-white transition-colors group">
                          <Instagram className="w-4 h-4 group-hover:text-pink-500 transition-colors" /> @terra_incognita
                      </a>
                      <a href="#" className="flex items-center gap-3 hover:text-white transition-colors group">
                          <Twitter className="w-4 h-4 group-hover:text-blue-400 transition-colors" /> @terra_dev
                      </a>
                      <a href="#" className="flex items-center gap-3 hover:text-white transition-colors group">
                          <Linkedin className="w-4 h-4 group-hover:text-blue-600 transition-colors" /> /in/vasilis-design
                      </a>
                  </div>
              </div>

              {/* Legal / Status Column */}
              <div className="space-y-6">
                  <h4 className="text-[var(--light-blue)] text-xs font-mono tracking-widest">PROTOCOL_STATUS</h4>
                  <div className="flex flex-col gap-4 text-gray-400 text-sm">
                      <span className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                          SYSTEMS ONLINE
                      </span>
                      <span className="flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-gray-600" />
                          SSL ENCRYPTED
                      </span>
                      <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                      <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                  </div>
              </div>
          </div>

          {/* Bottom Bar: Payments & Copyright */}
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
              
              {/* Payment Methods (Grayscale -> Color on Hover) */}
              <div className="flex items-center gap-6 opacity-50 hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[10px] font-mono text-gray-600 tracking-widest mr-2">AUTHORIZED_TRANSACTIONS:</span>
                  
                  {/* Visa */}
                  <svg className="h-6 w-auto grayscale hover:grayscale-0 transition-all" viewBox="0 0 48 32" fill="none">
                      <rect width="48" height="32" rx="2" fill="#1a1a1a"/>
                      <path d="M18.5 7h3.5l-2.2 13.5h-3.5L18.5 7z" fill="white"/>
                      <path d="M30.2 7.3c-1.2-.5-3.1-.9-5.4-.9-5.9 0-10 3.1-10.1 7.6 0 3.3 3 5.1 5.3 6.2 2.4 1.1 3.2 1.9 3.2 2.9 0 1.6-1.9 2.3-3.6 2.3-2.4 0-3.7-.4-5.7-1.3l-.8-.4-.9 5.3c1.5.7 4.2 1.3 7 1.3 6.6 0 10.9-3.2 11-8.2-.1-2.7-1.6-4.8-5.1-6.4-2.1-1.1-3.4-1.8-3.4-2.9 0-1 .1.1-1.9 2.3-2.3 2.6 0 4.4.4 5.8 1.1l.7.3 1.1-6.6z" fill="white"/>
                  </svg>
                  
                  {/* Mastercard */}
                  <svg className="h-6 w-auto grayscale hover:grayscale-0 transition-all" viewBox="0 0 48 32" fill="none">
                      <rect width="48" height="32" rx="2" fill="#1a1a1a"/>
                      <circle cx="18" cy="16" r="9" fill="#EB001B" fillOpacity="0.8"/>
                      <circle cx="30" cy="16" r="9" fill="#F79E1B" fillOpacity="0.8"/>
                  </svg>

                  {/* Amex */}
                  <svg className="h-6 w-auto grayscale hover:grayscale-0 transition-all" viewBox="0 0 48 32" fill="none">
                      <rect width="48" height="32" rx="2" fill="#006FCF"/>
                      <path d="M6 8h4l1.5 3.5h.1L13 8h4l-4 9 4 8h-4l-1.8-4H11l-1.5 4H6l4.5-9L6 8z" fill="white"/>
                      <path d="M21 8h-3v17h3c4 0 6-2 6-6v-5c0-4-2-6-6-6zm3 10c0 3-1 4-3 4h-1V10h1c2 0 3 1 3 4v4z" fill="white"/>
                  </svg>

                  {/* Paypal */}
                  <svg className="h-6 w-auto grayscale hover:grayscale-0 transition-all" viewBox="0 0 48 32" fill="none">
                      <rect width="48" height="32" rx="2" fill="#1a1a1a"/>
                      <path d="M16 8h8.5c2.5 0 4.5 1.5 4.5 4.5 0 2.5-1.5 4-3.5 4.3v.2c2.5.5 4 2 4 5s-2.5 5-5.5 5H16V8z" fill="white"/>
                  </svg>
              </div>

              <p className="text-xs text-gray-700 font-mono">
                  © 2026 TERRA INCOGNITA // TRANSMISSION ENDED
              </p>
          </div>
      </div>
    </footer>
  );
}