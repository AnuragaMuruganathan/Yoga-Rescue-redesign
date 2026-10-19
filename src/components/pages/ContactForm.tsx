"use client";

import { useState } from "react";
import { dict } from "@/lib/i18n";
import { useLang } from "../LangProvider";
import { WhatsApp } from "../Icons";

const field =
  "h-12 w-full rounded-2xl border border-line bg-white px-4 text-ink placeholder:text-muted/70 focus-visible:border-teal-deep";

const copy = dict({
  en: {
    name: "Your name",
    topic: "Topic",
    topics: ["Daily classes", "Private session", "Events & workshops", "Teacher training", "Retreats", "Something else"],
    question: "Your question",
    placeholder: "E.g. Which class is best for a first-timer on Saturday morning?",
    send: "Send via WhatsApp",
    fallback: ["WhatsApp didn't open? Message us on", "."],
    message: (name: string, topic: string, msg: string) => `Hi The Yoga Rescue, I'm ${name}.\nTopic: ${topic}\n\n${msg}`,
  },
  id: {
    name: "Nama Anda",
    topic: "Topik",
    topics: ["Kelas harian", "Sesi privat", "Acara & workshop", "Teacher training", "Retret", "Lainnya"],
    question: "Pertanyaan Anda",
    placeholder: "Misalnya: Kelas apa yang paling cocok untuk pemula di Sabtu pagi?",
    send: "Kirim via WhatsApp",
    fallback: ["WhatsApp tidak terbuka? Kirim pesan ke", "."],
    message: (name: string, topic: string, msg: string) => `Halo The Yoga Rescue, saya ${name}.\nTopik: ${topic}\n\n${msg}`,
  },
});

/**
 * There is no form backend in this build, so the message is handed to WhatsApp,
 * the studio's main contact channel, pre-filled and ready to send.
 */
export default function ContactForm() {
  const c = copy[useLang()];
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(c.topics[0]);
  const [msg, setMsg] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const text = c.message(name, topic, msg);
        window.open(`https://wa.me/6281237137979?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      }}
      className="grid gap-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium text-navy">
          {c.name}
          <input required name="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-navy">
          {c.topic}
          <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={field}>
            {c.topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-medium text-navy">
        {c.question}
        <textarea
          required
          rows={5}
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          name="message"
          placeholder={c.placeholder}
          className="w-full rounded-2xl border border-line bg-white p-4 text-ink placeholder:text-muted/70 focus-visible:border-teal-deep"
        />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-teal-deep px-6 font-medium text-white transition-[background-color,transform] hover:bg-teal-dark active:scale-[0.97]"
        >
          <WhatsApp width={18} height={18} /> {c.send}
        </button>
        <p className="text-sm text-muted">
          {c.fallback[0]}{" "}
          <a href="https://wa.me/6281237137979" className="font-medium text-teal-deep underline-offset-4 hover:underline">
            +62 812 3713 7979
          </a>
          {c.fallback[1]}
        </p>
      </div>
    </form>
  );
}
