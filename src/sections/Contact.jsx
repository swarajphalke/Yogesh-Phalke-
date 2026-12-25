import { useState, useEffect, useRef } from "react";
import { useLang } from "../context/LangContext";
import SectionHeader from "../components/SectionHeader";
import { useReveal } from "../components/useReveal";
import { grievanceIssues, OFFICE_HOURS } from "../data/workers";
import { Phone, Mail, MapPin, Clock, CheckCircle2, ImagePlus, Camera, X } from "lucide-react";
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
  const devaTextClass = isMr ? "leading-none translate-y-[2px]" : "leading-none";
  const infoLabelClass = `text-[#7c6557] dark:text-white/40 text-xs mb-0.5 ${
    isMr ? "font-deva" : "uppercase tracking-wider"
  }`;
  const labelClass = `block mb-1.5 text-[#5c4536] dark:text-white/65 font-medium ${
    isMr ? "font-deva text-sm" : "text-xs uppercase tracking-wider"
  }`;
  const fieldClass = `w-full bg-white/80 dark:bg-white/5 border border-orange-500/25 dark:border-white/10 rounded-xl px-4 py-3 text-[#1c0f07] dark:text-white text-sm md:text-[15px] leading-normal placeholder-[#9c8577] dark:placeholder-white/30 focus:outline-none focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/15 transition-colors ${
    isMr ? "font-deva" : ""
  }`;

  const MAX_IMAGES = 3;
  const MAX_FILE_SIZE_MB = 5;

  const [sent, setSent] = useState(false);
  const [sentWithImages, setSentWithImages] = useState(false);
  const [images, setImages] = useState([]);
  const [imageError, setImageError] = useState("");
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const imagesRef = useRef([]);
  const formRef = useReveal();
  const infoRef = useReveal();

  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  useEffect(() => {
    return () => {
      imagesRef.current.forEach((img) => URL.revokeObjectURL(img.previewUrl));
    };
  }, []);

  const handleImageChange = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    e.target.value = "";
    if (!selectedFiles.length) return;

    setImageError("");
    const remaining = MAX_IMAGES - images.length;
    if (remaining <= 0) {
      setImageError(
        isMr
          ? `कमाल ${MAX_IMAGES} फोटो जोडता येतात.`
          : `You can attach up to ${MAX_IMAGES} photos.`,
      );
      return;
    }

    const valid = [];
    for (const file of selectedFiles) {
      if (!file.type.startsWith("image/")) {
        setImageError(
          isMr
            ? "कृपया फक्त फोटो फाइल (JPG, PNG इ.) निवडा."
            : "Please select image files only (JPG, PNG, etc.).",
        );
        continue;
      }
      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        setImageError(
          isMr
            ? `प्रत्येक फोटो ${MAX_FILE_SIZE_MB} MB पेक्षा लहान असावा.`
            : `Each image must be smaller than ${MAX_FILE_SIZE_MB} MB.`,
        );
        continue;
      }
      if (valid.length < remaining) {
        valid.push({
          id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
          file,
          previewUrl: URL.createObjectURL(file),
        });
      }
    }

    if (selectedFiles.length > remaining) {
      setImageError(
        isMr
          ? `कमाल ${MAX_IMAGES} फोटो जोडता येतात.`
          : `You can attach up to ${MAX_IMAGES} photos.`,
      );
    }

    if (valid.length > 0) {
      setImages((prev) => [...prev, ...valid]);
    }
  };

  const removeImage = (id) => {
    setImages((prev) => {
      const target = prev.find((img) => img.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((img) => img.id !== id);
    });
    setImageError("");
  };

  const clearImages = () => {
    setImages((prev) => {
      prev.forEach((img) => URL.revokeObjectURL(img.previewUrl));
      return [];
    });
    setImageError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const name = formData.get("name")?.toString().trim() || "";
    const phone = formData.get("phone")?.toString().trim() || "";
    const company = formData.get("company")?.toString().trim() || "-";
    const issueKey = formData.get("issue")?.toString() || "other";
    const details = formData.get("details")?.toString().trim() || "";

    const issueObj = grievanceIssues.find((i) => i.value === issueKey);
    const issueLabel = issueObj ? `${issueObj.en} / ${issueObj.mr}` : issueKey;

    const attachmentNote =
      images.length > 0
        ? `\n\nAttached Photo(s): ${images.length} (${images.map((i) => i.file.name).join(", ")})`
        : "";

    const text = `*Worker Help Desk Request*
(Shiv Kamgar Sena, Satara)

Name: ${name}
Mobile: ${phone}
Company / Area: ${company}
Issue: ${issueLabel}

Details:
${details}${attachmentNote}`;

    const files = images.map((i) => i.file);
    let sharedViaNative = false;

    if (
      files.length > 0 &&
      typeof navigator !== "undefined" &&
      navigator.canShare &&
      navigator.canShare({ files })
    ) {
      try {
        await navigator.share({ text, files });
        sharedViaNative = true;
      } catch (err) {
        if (err?.name === "AbortError") return;
      }
    }

    if (!sharedViaNative) {
      const whatsappUrl = `https://wa.me/919172539959?text=${encodeURIComponent(text)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }

    setSentWithImages(files.length > 0 && !sharedViaNative);
    setSent(true);
    e.target.reset();
    clearImages();

    setTimeout(() => {
      setSent(false);
      setSentWithImages(false);
    }, 6000);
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
                className={`flex items-center justify-center gap-2.5 px-5 py-4 rounded-2xl bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white text-base md:text-lg font-semibold leading-none shadow-lg shadow-orange-900/20 transition-all duration-200 hover:scale-[1.02] ${
                  isMr ? "font-deva" : ""
                }`}
              >
                <Phone size={18} className="shrink-0" />
                <span className={devaTextClass}>{w.callNow}</span>
              </a>

              <a
                href="https://wa.me/919172539959"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2.5 px-5 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-base md:text-lg font-semibold leading-none shadow-lg shadow-emerald-900/20 transition-all duration-200 hover:scale-[1.02] ${
                  isMr ? "font-deva" : ""
                }`}
              >
                <WhatsappIcon size={18} />
                <span className={devaTextClass}>{w.whatsappNow}</span>
              </a>
            </div>

            {/* Office Info Card */}
            <div className="glass rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone size={16} className="text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <div className={infoLabelClass}>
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
                  <div className={infoLabelClass}>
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
                  <div className={infoLabelClass}>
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
                  <div className={infoLabelClass}>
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
              <div
                className={`text-[#7c6557] dark:text-white/40 text-xs ${
                  isMr ? "font-deva" : "uppercase tracking-wider"
                }`}
              >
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
                  {sentWithImages && (
                    <p
                      className={`mt-3 text-xs text-orange-700 dark:text-orange-300 bg-orange-500/10 border border-orange-500/25 rounded-xl px-3.5 py-2.5 max-w-sm mx-auto leading-relaxed ${
                        isMr ? "font-deva" : ""
                      }`}
                    >
                      {isMr
                        ? "टीप: निवडलेले फोटो कृपया व्हॉट्सॲप चॅटमधील 📎 आयकॉनवरून जोडून पाठवा."
                        : "Note: Please attach your selected photo(s) using the 📎 icon in WhatsApp chat."}
                    </p>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      {w.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      placeholder={w.namePlaceholder}
                      className={fieldClass}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-phone" className={labelClass}>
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
                        className={fieldClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-company" className={labelClass}>
                        {w.companyLabel}
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        name="company"
                        autoComplete="organization"
                        placeholder={w.companyPlaceholder}
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-issue" className={labelClass}>
                      {w.issueLabel}
                    </label>
                    <select
                      id="contact-issue"
                      name="issue"
                      defaultValue="salary"
                      className={`${fieldClass} !bg-white dark:!bg-[#1b0b04]`}
                    >
                      {grievanceIssues.map((issue) => (
                        <option key={issue.value} value={issue.value}>
                          {issue[lang] || issue.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-details" className={labelClass}>
                      {w.detailsLabel}
                    </label>
                    <textarea
                      id="contact-details"
                      name="details"
                      rows={4}
                      autoComplete="off"
                      required
                      placeholder={w.detailsPlaceholder}
                      className={`${fieldClass} resize-none`}
                    />
                  </div>

                  {/* Optional Image Upload */}
                  <div>
                    <span className={labelClass}>
                      {isMr
                        ? `फोटो / पुरावा जोडा (ऐच्छिक) — ${images.length}/${MAX_IMAGES}`
                        : `Attach Photo / Proof (Optional) — ${images.length}/${MAX_IMAGES}`}
                    </span>

                    <input
                      ref={cameraInputRef}
                      id="contact-camera"
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={handleImageChange}
                      className="sr-only"
                    />

                    <input
                      ref={fileInputRef}
                      id="contact-images"
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageChange}
                      className="sr-only"
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => cameraInputRef.current?.click()}
                        disabled={images.length >= MAX_IMAGES}
                        className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl border border-dashed border-orange-500/45 bg-orange-500/5 hover:bg-orange-500/10 disabled:opacity-50 disabled:cursor-not-allowed text-[#5c4536] dark:text-white/75 text-sm font-medium leading-none transition-colors ${
                          isMr ? "font-deva" : ""
                        }`}
                      >
                        <Camera
                          size={18}
                          className="text-orange-600 dark:text-orange-400 shrink-0"
                        />
                        <span className={devaTextClass}>
                          {isMr ? "फोटो काढा" : "Take Photo"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={images.length >= MAX_IMAGES}
                        className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl border border-dashed border-orange-500/45 bg-orange-500/5 hover:bg-orange-500/10 disabled:opacity-50 disabled:cursor-not-allowed text-[#5c4536] dark:text-white/75 text-sm font-medium leading-none transition-colors ${
                          isMr ? "font-deva" : ""
                        }`}
                      >
                        <ImagePlus
                          size={18}
                          className="text-orange-600 dark:text-orange-400 shrink-0"
                        />
                        <span className={devaTextClass}>
                          {isMr ? "गॅलरीतून निवडा" : "Choose Photo"}
                        </span>
                      </button>
                    </div>

                    <p
                      className={`mt-1.5 text-xs text-[#7c6557] dark:text-white/45 ${
                        isMr ? "font-deva" : ""
                      }`}
                    >
                      {isMr
                        ? `कमाल ${MAX_IMAGES} फोटो (प्रत्येकी ${MAX_FILE_SIZE_MB} MB पर्यंत). मोबाईलवरून फोटो थेट व्हॉट्सॲपवर शेअर करता येतात; डेस्कटॉपवर चॅटमध्ये जोडावे लागतील.`
                        : `Up to ${MAX_IMAGES} photos (${MAX_FILE_SIZE_MB} MB each). On mobile, photos share directly via the share sheet; on desktop, attach them in WhatsApp chat.`}
                    </p>

                    {imageError && (
                      <p
                        role="alert"
                        className={`mt-1.5 text-xs text-red-600 dark:text-red-400 ${
                          isMr ? "font-deva" : ""
                        }`}
                      >
                        {imageError}
                      </p>
                    )}

                    {images.length > 0 && (
                      <div className="mt-3 grid grid-cols-3 gap-2.5">
                        {images.map((img) => (
                          <div
                            key={img.id}
                            className="relative aspect-square rounded-xl overflow-hidden border border-orange-500/25 bg-black/5 dark:bg-white/5"
                          >
                            <img
                              src={img.previewUrl}
                              alt={img.file.name}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(img.id)}
                              aria-label={isMr ? "फोटो काढा" : "Remove photo"}
                              className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/70 hover:bg-red-600 text-white flex items-center justify-center transition-colors"
                            >
                              <X size={13} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white text-base md:text-lg font-semibold leading-none py-3.5 rounded-xl shadow-lg shadow-orange-900/25 transition-all duration-300 hover:scale-[1.01] ${
                      isMr ? "font-deva" : ""
                    }`}
                  >
                    <WhatsappIcon size={18} />
                    <span className={devaTextClass}>{w.submitBtn}</span>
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
