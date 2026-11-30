"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Avatar } from "./Tw";

type Role = "Owner" | "Admin" | "Editor" | "Viewer";
type Member = { name: string; email: string; role: Role; pending: boolean };
const ROLES: Role[] = ["Admin", "Editor", "Viewer"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const card = "rounded-xl border border-white/10 bg-[#141416] p-5 text-left shadow-[0_16px_50px_rgb(0_0_0/0.45)]";

function InviteModal({ existing, onClose, onSend }: { existing: string[]; onClose: () => void; onSend: (m: Member[]) => void }) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("Editor");
  const [list, setList] = useState<{ email: string; role: Role }[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const add = () => {
    const v = email.trim().toLowerCase();
    if (!EMAIL.test(v)) return setError("Enter a valid email address, like name@company.com.");
    if (list.some((x) => x.email === v) || existing.includes(v)) return setError("That teammate is already on the list.");
    setList((l) => [...l, { email: v, role }]);
    setEmail("");
    setError("");
    inputRef.current?.focus();
  };

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby={`${id}-t`} className="animate-fade-in max-h-[90vh] w-full max-w-[460px] overflow-y-auto rounded-2xl border border-white/10 bg-[#141416] p-6 text-left shadow-[0_30px_90px_rgb(0_0_0/0.7)] motion-reduce:animate-none">
        <div className="flex items-start justify-between gap-4">
          <h3 id={`${id}-t`} className="m-0 text-xl leading-7 font-semibold text-white">Invite teammates</h3>
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-8 cursor-pointer place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white">✕</button>
        </div>
        <p className="m-0 mt-1 text-sm leading-5 text-white/50">Demo only: no email is sent and no account is created.</p>
        <form onSubmit={(e) => { e.preventDefault(); add(); }} className="mt-4 flex gap-2 max-[420px]:flex-col" noValidate>
          <label htmlFor={`${id}-e`} className="sr-only">Email address</label>
          <input id={`${id}-e`} ref={inputRef} type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} placeholder="name@company.com" aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className="h-11 min-w-0 flex-1 rounded-lg bg-white/[0.07] px-3 text-sm text-white outline-none placeholder:text-white/40 focus:ring-1 focus:ring-white/40" />
          <label htmlFor={`${id}-r`} className="sr-only">Role</label>
          <select id={`${id}-r`} value={role} onChange={(e) => setRole(e.target.value as Role)} className="h-11 cursor-pointer rounded-lg bg-white/[0.07] px-3 text-sm text-white outline-none focus:ring-1 focus:ring-white/40">
            {ROLES.map((r) => <option key={r} value={r} className="bg-[#141416]">{r}</option>)}
          </select>
          <button type="submit" className="h-11 cursor-pointer rounded-lg bg-white/10 px-4 text-sm font-medium text-white hover:bg-white/20">Add</button>
        </form>
        <p id={`${id}-err`} role="alert" className={`m-0 mt-2 text-xs leading-4 text-[#f59e0b] ${error ? "" : "hidden"}`}>{error}</p>
        <ul className="m-0 mt-4 flex max-h-48 list-none flex-col gap-2 overflow-y-auto p-0" aria-label="People to invite">
          {list.map((m, i) => (
            <li key={m.email} className="flex items-center gap-3 rounded-lg bg-white/[0.05] px-3 py-2">
              <Avatar name={m.email} i={i + 3} />
              <span className="min-w-0 flex-1 truncate text-sm text-white">{m.email}</span>
              <span className="text-xs text-white/50">{m.role}</span>
              <button type="button" aria-label={`Remove ${m.email}`} onClick={() => setList((l) => l.filter((x) => x.email !== m.email))} className="cursor-pointer text-white/40 hover:text-white">✕</button>
            </li>
          ))}
          {!list.length && <li className="py-3 text-center text-sm text-white/35">Add at least one email to send invites.</li>}
        </ul>
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="h-10 cursor-pointer rounded-lg px-4 text-sm text-white/70 hover:bg-white/10">Cancel</button>
          <button type="button" disabled={!list.length} onClick={() => onSend(list.map((m) => ({ name: m.email.split("@")[0], email: m.email, role: m.role, pending: true })))} className="h-10 cursor-pointer rounded-lg bg-white px-4 text-sm font-semibold text-black hover:bg-white/85 disabled:cursor-not-allowed disabled:opacity-40">
            Send {list.length > 1 ? `${list.length} invites` : "invite"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Workspace({ name, image, onReset }: { name: string; image: string | null; onReset: () => void }) {
  const [members, setMembers] = useState<Member[]>([
    { name: "You", email: "you@your-team.com", role: "Owner", pending: false },
    { name: "Anna", email: "anna@your-team.com", role: "Admin", pending: false },
    { name: "Tomas", email: "tomas@your-team.com", role: "Editor", pending: false },
  ]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(""), 3500);
    return () => window.clearTimeout(t);
  }, [toast]);

  const pending = members.filter((m) => m.pending).length;
  return (
    <div className={card}>
      <div className="flex items-center gap-3">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element -- object URL of the visitor's own file
          <img src={image} alt="" className="size-11 flex-none rounded-lg object-cover" />
        ) : (
          <span aria-hidden="true" className="grid size-11 flex-none place-items-center rounded-lg bg-[linear-gradient(135deg,#7c8cff,#ff7aa8)] text-lg font-bold text-black">{name.charAt(0).toUpperCase()}</span>
        )}
        <div className="min-w-0 flex-1">
          <p className="m-0 truncate text-sm leading-5 font-semibold text-white">{name}</p>
          <p className="m-0 text-xs leading-4 text-white/50">{members.length - pending} members · {pending} pending · 1,200 shared credits</p>
        </div>
        <button type="button" onClick={() => setOpen(true)} className="h-9 flex-none cursor-pointer rounded-lg bg-white px-3 text-xs font-semibold text-black hover:bg-white/85">Invite teammates</button>
      </div>
      <ul className="m-0 mt-4 flex max-h-[168px] list-none flex-col gap-1.5 overflow-y-auto p-0" aria-label="Team members">
        {members.map((m, i) => (
          <li key={m.email} className="flex items-center gap-3 rounded-lg bg-white/[0.04] px-3 py-1.5">
            <Avatar name={m.name} i={i} />
            <div className="min-w-0 flex-1">
              <p className="m-0 truncate text-xs leading-4 font-medium text-white">{m.name}</p>
              <p className="m-0 truncate text-[11px] leading-4 text-white/40">{m.pending ? "Invitation pending" : m.email}</p>
            </div>
            {m.role === "Owner" ? (
              <span className="text-xs text-white/50">Owner</span>
            ) : (
              <>
                <label className="sr-only" htmlFor={`role-${m.email}`}>Role for {m.name}</label>
                <select id={`role-${m.email}`} value={m.role} onChange={(e) => setMembers((l) => l.map((x) => (x.email === m.email ? { ...x, role: e.target.value as Role } : x)))} className="h-7 cursor-pointer rounded-md bg-white/[0.07] px-1.5 text-xs text-white outline-none focus:ring-1 focus:ring-white/40">
                  {ROLES.map((r) => <option key={r} value={r} className="bg-[#141416]">{r}</option>)}
                </select>
              </>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p role="status" className="m-0 min-h-4 text-xs leading-4 text-[#3dd68c]">{toast}</p>
        <button type="button" onClick={onReset} className="cursor-pointer text-xs text-white/40 underline underline-offset-2 hover:text-white/70">Start over</button>
      </div>
      {open && <InviteModal existing={members.map((m) => m.email)} onClose={() => setOpen(false)} onSend={(add) => { setMembers((l) => [...l, ...add]); setOpen(false); setToast(`${add.length === 1 ? "Invitation" : add.length + " invitations"} queued (demo: no email was sent)`); }} />}
    </div>
  );
}

/** The reference's "Create a team" card, made to work: name, optional image, then a workspace with an invite flow. Nothing is sent or stored. */
export function CreateTeamCard() {
  const id = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(false);

  useEffect(() => () => { if (image) URL.revokeObjectURL(image); }, [image]);

  const pick = (f?: File) => {
    if (!f) return;
    if (!/^image\/(png|jpe?g)$/.test(f.type)) return setError("Upload a PNG or JPG image.");
    setImage(URL.createObjectURL(f));
    setError("");
  };

  if (created) return <Workspace name={name.trim()} image={image} onReset={() => { setCreated(false); setName(""); setImage(null); }} />;
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim()) return setError("Give your team a name first.");
        setCreated(true);
      }}
      className={card}
      noValidate
    >
      <h3 className="m-0 text-sm leading-5 font-semibold text-white">Create a team</h3>
      <p className="m-0 mt-3 text-[13px] leading-5 text-white/50">Invite people to your team so you can share, edit and collaborate with them. Your team members will be able to:</p>
      <label htmlFor={`${id}-n`} className="sr-only">Team name</label>
      <input id={`${id}-n`} value={name} onChange={(e) => { setName(e.target.value.slice(0, 40)); setError(""); }} placeholder="Team name" aria-invalid={!!error} className="mt-4 h-11 w-full rounded-lg bg-white/[0.07] px-3 text-sm text-white outline-none placeholder:text-white/40 focus:ring-1 focus:ring-white/40" />
      <button type="button" onClick={() => fileRef.current?.click()} className="mt-4 flex h-[104px] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-white/25 text-xs text-white/50 transition-colors hover:border-white/50 hover:text-white/80">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element -- object URL of the visitor's own file
          <img src={image} alt="Team image preview" className="size-14 rounded-lg object-cover" />
        ) : (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 16V5M7 10l5-5 5 5M5 19h14" /></svg>
        )}
        {image ? "Click to change" : "Upload an image (PNG, JPG)"}
      </button>
      <input ref={fileRef} type="file" accept="image/png,image/jpeg" className="sr-only" tabIndex={-1} aria-label="Upload a team image" onChange={(e) => pick(e.target.files?.[0])} />
      <div className="mt-4 flex items-center justify-between gap-3">
        <p role="alert" className={`m-0 text-xs leading-4 text-[#f59e0b] ${error ? "" : "invisible"}`}>{error || "."}</p>
        <button type="submit" className="h-10 flex-none cursor-pointer rounded-lg bg-white px-4 text-sm font-semibold text-black hover:bg-white/85">Create a team</button>
      </div>
    </form>
  );
}
