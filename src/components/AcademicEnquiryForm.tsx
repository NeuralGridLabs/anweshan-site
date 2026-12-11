"use client";

import type { FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";

export default function AcademicEnquiryForm() {
  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const fields = [
      ["Name", form.get("name")],
      ["Email", form.get("email")],
      ["I am a", form.get("role")],
      ["Institution", form.get("institution")],
      ["Academic programme", form.get("programme")],
      ["Research interests or proposed collaboration", form.get("interests")],
      ["Preferred arrangement", form.get("arrangement")],
      ["Indicative period / duration", form.get("period")],
    ];
    const body = fields.map(([label, value]) => `${label}: ${value || "Not provided"}`).join("\n\n");
    window.location.href = `mailto:careers@anweshan.org?subject=${encodeURIComponent("Academic partnership or practicum enquiry")}&body=${encodeURIComponent(body)}`;
  }

  const inputClass = "w-full border-0 border-b border-forest/20 bg-transparent px-0 py-3 text-base text-forest outline-none placeholder:text-forest/40 focus:border-forest";
  const labelClass = "mb-2 text-sm font-semibold text-forest";

  return (
    <form onSubmit={prepareEmail} className="rounded-3xl bg-paper p-7 md:p-10">
      <h3 className="h3-card text-forest">Tell us what you’re looking for.</h3>
      <p className="body mt-3 text-forest/65">We’ll prepare an email to careers@anweshan.org for you to review and send.</p>
      <div className="mt-8 grid gap-x-6 gap-y-6 sm:grid-cols-2">
        <label className="flex flex-col"><span className={labelClass}>Name *</span><input className={inputClass} name="name" autoComplete="name" required /></label>
        <label className="flex flex-col"><span className={labelClass}>Email *</span><input className={inputClass} name="email" type="email" autoComplete="email" required /></label>
        <label className="flex flex-col"><span className={labelClass}>I am a *</span><select className={inputClass} name="role" required defaultValue=""><option value="" disabled>Select one</option><option>Student</option><option>University coordinator</option><option>Other academic partner</option></select></label>
        <label className="flex flex-col"><span className={labelClass}>Institution *</span><input className={inputClass} name="institution" required /></label>
        <label className="flex flex-col sm:col-span-2"><span className={labelClass}>Academic programme</span><input className={inputClass} name="programme" placeholder="For example, MSc in Public Health" /></label>
        <label className="flex flex-col sm:col-span-2"><span className={labelClass}>Research interests or proposed collaboration *</span><textarea className={`${inputClass} resize-y`} name="interests" rows={3} required /></label>
        <label className="flex flex-col"><span className={labelClass}>Preferred arrangement</span><select className={inputClass} name="arrangement" defaultValue="Flexible"><option>In-person in Nepal</option><option>Remote</option><option>Hybrid</option><option>Flexible</option></select></label>
        <label className="flex flex-col"><span className={labelClass}>Indicative period / duration</span><input className={inputClass} name="period" placeholder="For example, Jan–Mar 2027" /></label>
      </div>
      <button type="submit" className="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"><Mail size={16}/> Prepare enquiry email <ArrowUpRight size={16}/></button>
      <p className="mt-5 text-sm leading-relaxed text-forest/55">Your email app will open with these details. You can review the message and attach a CV or university practicum requirements before sending. No placement is confirmed by submitting an enquiry.</p>
    </form>
  );
}
