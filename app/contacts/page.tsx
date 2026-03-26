import Link from "next/link";

const contacts = [
  { id: 1, name: "Alice Dupont", email: "alice.dupont@example.com", phone: "01 23 45 67 89" },
  { id: 2, name: "Bob Martin", email: "bob.martin@example.com", phone: "01 98 76 54 32" },
  { id: 3, name: "Claire Bernard", email: "claire.bernard@example.com", phone: "01 11 22 33 44" },
  { id: 4, name: "David Leroy", email: "david.leroy@example.com", phone: "01 55 66 77 88" },
  { id: 5, name: "Emma Moreau", email: "emma.moreau@example.com", phone: "01 99 88 77 66" },
];

export default function ContactsPage() {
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
        <ul className="flex flex-col divide-y divide-zinc-200 dark:divide-zinc-800">
          {contacts.map((contact) => (
            <li key={contact.id} className="flex flex-col gap-1 py-4">
              <span className="text-lg font-medium text-black dark:text-zinc-50">
                {contact.name}
              </span>
              <span className="text-sm text-zinc-600 dark:text-zinc-400">
                {contact.email}
              </span>
              <span className="text-sm text-zinc-500 dark:text-zinc-500">
                {contact.phone}
              </span>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
