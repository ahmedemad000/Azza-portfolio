import { useState } from "react";
import { FaInstagram, FaEnvelope } from "react-icons/fa";
import { designer } from "../data/portfolioData";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-charcoal text-cream py-16 px-6 md:px-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h3 className="font-serif text-2xl mb-2">
            Azza <span className="text-terracotta">ElRashidy</span>
          </h3>
          <p className="text-cream/50 text-sm">Fashion Designer — Cairo, Egypt</p>

          <div className="flex gap-5 mt-5 text-lg">
            <a href={designer.instagram} target="_blank" rel="noreferrer" className="hover:text-terracotta transition-colors">
              <FaInstagram />
            </a>
            <a href={`mailto:${designer.email}`} className="hover:text-terracotta transition-colors">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="Subscribe to updates"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg bg-cream/10 border border-cream/15 text-cream
                       placeholder:text-cream/40 outline-none focus:border-terracotta transition-colors"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-lg bg-terracotta text-cream font-medium hover:bg-terracotta-dark transition-colors"
          >
            {subscribed ? "Subscribed!" : "Subscribe"}
          </button>
        </form>
      </div>

      <p className="text-center text-cream/30 text-xs mt-12">
        © {new Date().getFullYear()} Azza ElRashidy. All rights reserved.
      </p>
    </footer>
  );
}