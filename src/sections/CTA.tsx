import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/data";

export default function CTA() {
  return (
    <section
      id="cta"
      className="bg-gradient-to-r from-primary to-primary-dark px-4 py-16 text-center text-white md:px-6"
    >
      <h2 className="text-2xl font-bold md:text-3xl">Ready to declutter? 🎓</h2>
      <p className="mx-auto mt-2 max-w-lg text-white/80">
        List your first item in 2 minutes. No forms. Just WhatsApp.
      </p>
      <div className="mt-6 flex flex-col items-center gap-4">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 text-base font-semibold text-white shadow-xl transition hover:scale-105 hover:bg-whatsapp-dark"
        >
          <MessageCircle className="h-5 w-5" />
          Start Selling on WhatsApp
        </a>
        <a href="#trending" className="text-sm font-medium text-gold hover:underline">
          Or browse items first →
        </a>
      </div>
    </section>
  );
}
