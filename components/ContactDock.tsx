"use client";
import { CalendarDays, MessageCircle } from "lucide-react";

const CAL_URL = "https://cal.com/devomatic/15min";
const WHATSAPP_URL = "https://wa.me/918146683408?text=Hi%20Devomatic%2C%20I%27d%20like%20to%20discuss%20a%20project.";

export default function ContactDock() {
  return (
    <aside className="contact-dock" aria-label="Quick contact actions">
      <a className="dock-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Chat with Devomatic on WhatsApp">
        <MessageCircle size={19} /><span>WhatsApp</span>
      </a>
      <a className="dock-cal" href={CAL_URL} target="_blank" rel="noreferrer" aria-label="Book a call with Devomatic">
        <CalendarDays size={19} /><span>Book a call</span>
      </a>
    </aside>
  );
}
