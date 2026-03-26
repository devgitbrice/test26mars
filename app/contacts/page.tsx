"use client";

import { useState } from "react";
import Link from "next/link";

const contacts = [
  { id: 1, name: "Alice Dupont", email: "alice.dupont@example.com", phone: "01 23 45 67 89" },
  { id: 2, name: "Bob Martin", email: "bob.martin@example.com", phone: "01 98 76 54 32" },
  { id: 3, name: "Claire Bernard", email: "claire.bernard@example.com", phone: "01 11 22 33 44" },
  { id: 4, name: "David Leroy", email: "david.leroy@example.com", phone: "01 55 66 77 88" },
  { id: 5, name: "Emma Moreau", email: "emma.moreau@example.com", phone: "01 99 88 77 66" },
];

export default function ContactsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  function handleSelectContact(e: React.ChangeEvent<HTMLSelectElement>) {
    const contact = contacts.find((c) => c.id === Number(e.target.value));
    if (contact) {
      setName(contact.name);
      setEmail(contact.email);
      setPhone(contact.phone);
    } else {
      setName("");
      setEmail("");
      setPhone("");
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert(`Nom : ${name}\nEmail : ${email}\nTéléphone : ${phone}`);
  }

  const inputClass =
    "w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm text-black outline-none transition-colors focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-400";
  const labelClass = "text-sm font-medium text-zinc-700 dark:text-zinc-300";

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col gap-8 py-16 px-16 bg-white dark:bg-black">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Contacts
          </h1>
          <Link
            href="/"
            className="flex h-10 items-center justify-center rounded-full border border-solid border-black/[.08] px-4 text-sm font-medium transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:text-zinc-50 dark:hover:bg-[#1a1a1a]"
          >
            Retour
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-select" className={labelClass}>
              Sélectionner un contact
            </label>
            <select
              id="contact-select"
              onChange={handleSelectContact}
              defaultValue=""
              className={inputClass}
            >
              <option value="" disabled>
                -- Choisir un contact --
              </option>
              {contacts.map((contact) => (
                <option key={contact.id} value={contact.id}>
                  {contact.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className={labelClass}>
              Nom
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nom du contact"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email du contact"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="phone" className={labelClass}>
              Téléphone
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Téléphone du contact"
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            className="mt-2 flex h-12 items-center justify-center rounded-full bg-foreground px-5 text-base font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
          >
            Envoyer
          </button>
        </form>
      </main>
    </div>
  );
}
