import { Twitter, MessageCircle, Send } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative z-[120] bg-navy-900 border-t border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo & Copyright */}
        <div className="flex items-center gap-4">
          <span className="font-heading font-bold text-lg text-text-primary">
            monarchwrld
          </span>
          <span className="text-text-secondary text-sm">
            © 2026 monarchwrld. All rights reserved.
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6">
          <a
            href="#privacy"
            className="text-text-secondary text-sm hover:text-text-primary transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="#terms"
            className="text-text-secondary text-sm hover:text-text-primary transition-colors"
          >
            Terms of Service
          </a>
          <a
            href="#risk"
            className="text-text-secondary text-sm hover:text-text-primary transition-colors"
          >
            Risk Disclosure
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <a
            href="#twitter"
            className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <Twitter className="w-4 h-4 text-text-secondary" />
          </a>
          <a
            href="#discord"
            className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-text-secondary" />
          </a>
          <a
            href="#telegram"
            className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <Send className="w-4 h-4 text-text-secondary" />
          </a>
        </div>
      </div>
    </footer>
  );
}
