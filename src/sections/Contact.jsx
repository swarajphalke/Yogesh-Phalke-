import { useState } from "react";
import { useLang } from "../context/LangContext";
import SectionHeader from "../components/SectionHeader";
import { useReveal } from "../components/useReveal";
import { grievanceIssues, OFFICE_HOURS } from "../data/workers";
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  WhatsappIcon,
} from "../components/SocialIcons";

export default function Contact() {
  const { t, lang } = useLang();
  const c = t.contact;
  const w = t.workers;
  const isMr = lang === "mr";

  const [sent, setSent] = useState(false);
  const formRef = useReveal();
  const infoRef = useReveal();

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const name = formData.get("name")?.toString().trim() || "";
    const phone = formData.get("phone")?.toString().trim() || "";
    const company = formData.get("company")?.toString().trim() || "-";
    const issueKey = formData.get("issue")?.toString() || "other";
    const details = formData.get("details")?.toString().trim() || "";

    const issueObj = grievanceIssues.find((i) => i.value === issueKey);
    const issueLabel = issueObj ? `${issueObj.en} / ${issueObj.mr}` : issueKey;

    const text = `*Worker Help Desk Request*
(Shiv Kamgar Sena, Satara)

Name: ${name}
Mobile: ${phone}
Company / Area: ${company}
Issue: ${issueLabel}

Details:
${details}`;

    const whatsappUrl = `https://wa.me/919172539959?text=${encodeURIComponent(text)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setSent(true);
    e.target.reset();

    setTimeout(() => setSent(false), 5000);
  };

  const socials = [
    {
      Icon: FacebookIcon,
      link: "https://www.facebook.com/yoogeshphalke.59/",
      label: "Facebook",
    },
    {
      Icon: InstagramIcon,
      link: "https://www.instagram.com/yoogeshphalke_/",
      label: "Instagram",
    },
    { Icon: WhatsappIcon, link: "https://wa.me/919172539959", label: "WhatsApp" },
  ];

  return (
    <section id="contact" className="py-20 md:py-28 pattern-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader heading={w.helpHeading} sub={w.helpSub} />

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-start">
          {/* LEFT: Direct Contact, Office Info, Socials & Map */}
          <div ref={infoRef} className="reveal space-y-5">
            {/* Quick Call & WhatsApp Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="tel:+919172539959"
                className={`flex items-center justify-center gap-2.5 px-5 py-4 rounded-2xl bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white font-semibold shadow-lg shadow-orange-900/20 transition-all duration-200 hover:scale-[1.02] ${
                  isMr ? "font-deva" : ""
                }`}
              >
                <Phone size={18} />
                <span>{w.callNow}</span>
              </a>

              <a
                href="https://wa.me/919172539959"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2.5 px-5 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold shadow-lg shadow-emerald-900/20 transition-all duration-200 hover:scale-[1.02] ${
                  isMr ? "font-deva" : ""
                }`}
              >
                <WhatsappIcon size={18} />
                <span>{w.whatsappNow}</span>
              </a>
            </div>

            {/* Office Info Card */}
            <div className="glass rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone size={16} className="text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <div className="text-[#7c6557] dark:text-white/40 text-xs uppercase tracking-wider mb-0.5">
                    {c.phone}
                  </div>
                  <a
                    href="tel:+919172539959"
                    className="text-[#1c0f07] dark:text-white/90 hover:text-orange-600 dark:hover:text-orange-400 font-medium text-sm transition-colors"
                  >
                    +91 9172539959
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock size={16} className="text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <div className="text-[#7c6557] dark:text-white/40 text-xs uppercase tracking-wider mb-0.5">
                    {w.officeHours}
                  </div>
                  <p
                    className={`text-[#1c0f07] dark:text-white/90 text-sm font-medium ${
                      isMr ? "font-deva" : ""
                    }`}
                  >
                    {OFFICE_HOURS[lang] || OFFICE_HOURS.en}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail size={16} className="text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <div className="text-[#7c6557] dark:text-white/40 text-xs uppercase tracking-wider mb-0.5">
                    {c.email}
                  </div>
                  <a
                    href="mailto:yogeshphalke.office@gmail.com"
                    className="text-[#4a3528] dark:text-white/80 hover:text-orange-600 dark:hover:text-orange-400 text-sm break-all transition-colors"
                  >
                    yogeshphalke.office@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={16} className="text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <div className="text-[#7c6557] dark:text-white/40 text-xs uppercase tracking-wider mb-0.5">
                    {c.address}
                  </div>
                  <p
                    className={`text-[#4a3528] dark:text-white/80 text-sm leading-relaxed ${
                      isMr ? "font-deva" : ""
                    }`}
                  >
                    {c.addressVal}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex items-center justify-between gap-4 px-1">
              <div className="text-[#7c6557] dark:text-white/35 text-xs uppercase tracking-wider">
                {isMr ? "सोशल मीडिया" : "Social Media"}
              </div>
              <div className="flex gap-3">
                {socials.map(({ Icon, link, label }, i) => (
                  <a
                    key={i}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="w-10 h-10 rounded-xl bg-white/80 dark:bg-white/5 border border-orange-500/20 dark:border-white/10 flex items-center justify-center text-[#5c4536] dark:text-white/50 hover:text-orange-600 dark:hover:text-orange-400 hover:border-orange-500/40 hover:bg-orange-500/10 dark:hover:bg-orange-500/10 transition-all duration-300 hover:scale-110"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-orange-500/25 dark:border-orange-900/30 h-48">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7591.227116460752!2d73.87637518636622!3d17.950169438797612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc25d24739b748b%3A0xa8d4254863978f5c!2sSiddhanathwadi%2C%20Wai%2C%20Maharashtra%20412803!5e0!3m2!1sen!2sin!4v1777922580773!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Wai Location Map"
              />
            </div>
          </div>

          {/* RIGHT: Worker Issue / Contact Form */}
          <div ref={formRef} className="reveal">
            <div className="glass rounded-2xl p-6 md:p-8">
              <h3
                className={`font-display text-xl font-bold text-[#1c0f07] dark:text-white mb-6 ${
                  isMr ? "font-deva" : ""
                }`}
              >
                {w.formTitle}
              </h3>

              {sent ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2
                      size={30}
                      className="text-green-600 dark:text-green-400"
                    />
                  </div>
                  <p
                    className={`text-[#1c0f07] dark:text-white font-semibold mb-1 ${
                      isMr ? "font-deva" : ""
                    }`}
                  >
                    {w.sentTitle}
                  </p>
                  <p
                    className={`text-[#6b5344] dark:text-white/55 text-sm max-w-sm mx-auto ${
                      isMr ? "font-deva" : ""
                    }`}
                  >
                    {w.sentSub}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className={`text-[#7c6557] dark:text-white/50 text-xs uppercase tracking-wider block mb-1.5 ${
                        isMr ? "font-deva normal-case tracking-normal text-sm" : ""
                      }`}
                    >
                      {w.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      placeholder={w.namePlaceholder}
                      className={`w-full bg-white/80 dark:bg-white/5 border border-orange-500/25 dark:border-white/10 rounded-xl px-4 py-3 text-[#1c0f07] dark:text-white text-sm placeholder-[#9c8577] dark:placeholder-white/25 focus:outline-none focus:border-orange-500/60 transition-colors ${
                        isMr ? "font-deva" : ""
                      }`}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className={`text-[#7c6557] dark:text-white/50 text-xs uppercase tracking-wider block mb-1.5 ${
                          isMr ? "font-deva normal-case tracking-normal text-sm" : ""
                        }`}
                      >
                        {w.phoneLabel}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        required
                        pattern="[0-9+\s\-]{10,15}"
                        placeholder={w.phonePlaceholder}
                        className="w-full bg-white/80 dark:bg-white/5 border border-orange-500/25 dark:border-white/10 rounded-xl px-4 py-3 text-[#1c0f07] dark:text-white text-sm placeholder-[#9c8577] dark:placeholder-white/25 focus:outline-none focus:border-orange-500/60 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className={`text-[#7c6557] dark:text-white/50 text-xs uppercase tracking-wider block mb-1.5 ${
                          isMr ? "font-deva normal-case tracking-normal text-sm" : ""
                        }`}
                      >
                        {w.companyLabel}
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        name="company"
                        autoComplete="organization"
                        placeholder={w.companyPlaceholder}
                        className={`w-full bg-white/80 dark:bg-white/5 border border-orange-500/25 dark:border-white/10 rounded-xl px-4 py-3 text-[#1c0f07] dark:text-white text-sm placeholder-[#9c8577] dark:placeholder-white/25 focus:outline-none focus:border-orange-500/60 transition-colors ${
                          isMr ? "font-deva" : ""
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-issue"
                      className={`text-[#7c6557] dark:text-white/50 text-xs uppercase tracking-wider block mb-1.5 ${
                        isMr ? "font-deva normal-case tracking-normal text-sm" : ""
                      }`}
                    >
                      {w.issueLabel}
                    </label>
                    <select
                      id="contact-issue"
                      name="issue"
                      defaultValue="salary"
                      className={`w-full bg-white dark:bg-[#1b0b04] border border-orange-500/25 dark:border-white/10 rounded-xl px-4 py-3 text-[#1c0f07] dark:text-white text-sm focus:outline-none focus:border-orange-500/60 transition-colors ${
                        isMr ? "font-deva" : ""
                      }`}
                    >
                      {grievanceIssues.map((issue) => (
                        <option key={issue.value} value={issue.value}>
                          {issue[lang] || issue.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className={`text-[#7c6557] dark:text-white/50 text-xs uppercase tracking-wider block mb-1.5 ${
                        isMr ? "font-deva normal-case tracking-normal text-sm" : ""
                      }`}
                    >
                      {w.detailsLabel}
                    </label>
                    <textarea
                      id="contact-details"
                      name="details"
                      rows={4}
                      autoComplete="off"
                      required
                      placeholder={w.detailsPlaceholder}
                      className={`w-full bg-white/80 dark:bg-white/5 border border-orange-500/25 dark:border-white/10 rounded-xl px-4 py-3 text-[#1c0f07] dark:text-white text-sm placeholder-[#9c8577] dark:placeholder-white/25 focus:outline-none focus:border-orange-500/60 transition-colors resize-none ${
                        isMr ? "font-deva" : ""
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-orange-900/25 transition-all duration-300 hover:scale-[1.01] ${
                      isMr ? "font-deva" : ""
                    }`}
                  >
                    <WhatsappIcon size={18} />
                    <span>{w.submitBtn}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
