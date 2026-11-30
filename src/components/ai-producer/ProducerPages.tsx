"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { deleteProject, formatDate, formatSize, MAX_NAME, removeVideo, renameProject, useBrowserReady, useProjects, useVideos } from "@/lib/producer-store";
import { FolderGlyph, PlusGlyph, VideoGlyph } from "./icons";
import { useProducerUi } from "./ProducerUi";
import { PRODUCER } from "./routes";

const primary = "inline-flex h-9.5 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-white px-4 text-sm leading-[17px] font-medium text-black transition-colors duration-150 hover:bg-[#e0e0e0]";
const quiet = "inline-flex h-9.5 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-white/[0.07] px-4 text-sm leading-[17px] font-medium text-white transition-colors duration-150 hover:bg-white/[0.12]";

function Frame({ title, intro, actions, children }: { title: ReactNode; intro?: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <main className="mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-4 pt-4 pb-16 min-[768px]:px-10 min-[768px]:pt-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="m-0 text-2xl leading-[28.8px] font-semibold tracking-[-0.6px] text-white">{title}</h1>
          {intro && <p className="m-0 max-w-[620px] text-sm leading-5 text-white/55">{intro}</p>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
      </div>
      {children}
    </main>
  );
}

function Empty({ icon, title, text, children }: { icon: ReactNode; title: string; text: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-white/12 px-6 py-16 text-center">
      <span className="grid size-11 place-items-center rounded-full bg-white/[0.07] text-white/70">{icon}</span>
      <div className="flex flex-col gap-1">
        <p className="m-0 text-base leading-6 font-semibold text-white">{title}</p>
        <p className="m-0 max-w-[420px] text-sm leading-5 text-white/55">{text}</p>
      </div>
      {children}
    </div>
  );
}

/** My videos: footage added in AI Producer in this browser (names and sizes only). */
export function VideosView() {
  const videos = useVideos();
  return (
    <Frame
      title="My videos"
      intro="Videos you add in AI Producer on this device. Demo storage: only the file name and size are remembered in this browser, and the files are never uploaded or kept."
      actions={
        <Link href={PRODUCER} className={primary}>
          <PlusGlyph size={16} />
          Add footage
        </Link>
      }
    >
      {videos.length === 0 ? (
        <Empty icon={<VideoGlyph size={20} />} title="No videos yet" text="Add raw footage on the AI Producer page and it will be listed here.">
          <Link href={PRODUCER} className={quiet}>
            Open AI Producer
          </Link>
        </Empty>
      ) : (
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {videos.map((v) => (
            <li key={v.id} className="flex items-center gap-3 rounded-[14px] bg-white/[0.04] p-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-white/[0.07] text-white/75">
                <VideoGlyph size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="m-0 truncate text-sm leading-[17px] font-medium text-white">{v.name}</p>
                <p className="m-0 truncate text-xs leading-4 text-white/50">
                  {formatSize(v.size)} · added {formatDate(v.addedAt)}
                </p>
              </div>
              <button type="button" onClick={() => removeVideo(v.id)} aria-label={`Remove ${v.name} from the list`} className="h-8 shrink-0 cursor-pointer rounded-lg px-3 text-sm font-medium text-white/60 transition-colors duration-150 hover:bg-white/10 hover:text-white">
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </Frame>
  );
}

/** A single project: rename, delete, and a pointer back to AI Producer. */
export function ProjectView() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { open } = useProducerUi();
  const ready = useBrowserReady();
  const projects = useProjects();
  const project = projects.find((p) => p.id === id);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [confirming, setConfirming] = useState(false);

  if (!ready) return <Frame title="Project">{null}</Frame>;

  if (!project) {
    return (
      <Frame title="Project not found">
        <Empty icon={<FolderGlyph size={20} />} title="This project does not exist" text="It may have been deleted, or it was created in another browser. Projects are saved in the browser that created them.">
          <button type="button" onClick={() => open("new-project")} className={primary}>
            <PlusGlyph size={16} />
            New project
          </button>
        </Empty>
      </Frame>
    );
  }

  return (
    <Frame
      title={
        editing ? (
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (renameProject(project.id, draft)) setEditing(false);
            }}
          >
            <input
              autoFocus
              aria-label="Project name"
              value={draft}
              maxLength={MAX_NAME}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && setEditing(false)}
              className="h-10 min-w-0 rounded-[10px] border border-white/20 bg-white/5 px-3 text-lg font-semibold text-white outline-none focus:border-white/50"
            />
            <button type="submit" disabled={!draft.trim()} className={`${primary} disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/40`}>
              Save
            </button>
            <button type="button" onClick={() => setEditing(false)} className={quiet}>
              Cancel
            </button>
          </form>
        ) : (
          <span className="break-words">{project.name}</span>
        )
      }
      intro={`Created ${formatDate(project.createdAt)}. Demo storage: this project is saved in this browser only.`}
      actions={
        editing ? null : confirming ? (
          <>
            <span className="flex h-9.5 items-center text-sm text-white/70">Delete this project?</span>
            <button type="button" onClick={() => setConfirming(false)} className={quiet}>
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                deleteProject(project.id);
                router.push(PRODUCER);
              }}
              className="inline-flex h-9.5 cursor-pointer items-center justify-center rounded-[10px] bg-[#e5484d] px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#cf3b40]"
            >
              Delete
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                setDraft(project.name);
                setEditing(true);
              }}
              className={quiet}
            >
              Rename
            </button>
            <button type="button" onClick={() => setConfirming(true)} className={quiet}>
              Delete
            </button>
          </>
        )
      }
    >
      <Empty icon={<VideoGlyph size={20} />} title="Nothing in this project yet" text="Start an edit in AI Producer: add raw footage, pick a reference style and describe what you want.">
        <Link href={PRODUCER} className={primary}>
          Open AI Producer
        </Link>
      </Empty>
    </Frame>
  );
}

/** Sign-in screen. Authentication is not built, so submitting never signs anyone in. */
export function SignInView() {
  const [email, setEmail] = useState("");
  const [tried, setTried] = useState(false);
  return (
    <main className="mx-auto flex w-full max-w-[420px] flex-col gap-6 px-4 pt-8 pb-16 min-[768px]:pt-[10vh]">
      <div className="flex flex-col gap-1.5">
        <h1 className="m-0 text-2xl leading-[28.8px] font-semibold tracking-[-0.6px] text-white">Sign in to ClipForge</h1>
        <p className="m-0 text-sm leading-5 text-white/55">Save projects across devices and pick up where you left off.</p>
      </div>
      <p role="note" className="m-0 rounded-[10px] border border-white/10 bg-white/[0.05] px-3 py-2.5 text-sm leading-5 text-white/75">
        Preview only: sign-in is not connected yet. There are no accounts, and nothing you type here is sent or saved.
      </p>
      <form
        noValidate
        className="flex flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          setTried(true);
        }}
      >
        <label className="flex flex-col gap-1.5 text-sm font-medium text-white">
          Email
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setTried(false);
            }}
            placeholder="you@example.com"
            className="h-10 rounded-[10px] border border-white/10 bg-white/5 px-3 text-sm font-normal text-white outline-none placeholder:text-white/35 focus:border-white/40"
          />
        </label>
        <button type="submit" className={`${primary} w-full`}>
          Continue
        </button>
        <p role="status" aria-live="polite" className={`m-0 text-sm leading-5 text-white/70 ${tried ? "" : "hidden"}`}>
          Sign-in is not available in this demo, so you have not been signed in. Nothing was sent.
        </p>
      </form>
      <Link href={PRODUCER} className="text-sm font-medium text-white/60 transition-colors duration-150 hover:text-white">
        ← Back to AI Producer
      </Link>
    </main>
  );
}
