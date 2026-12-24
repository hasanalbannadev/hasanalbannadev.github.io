"use client";
// =====================================================================
//  Projects Showcase — ৩টা গ্রুপ: Flutter / Web & E-commerce / Cloud & Server
//  কার্ডগুলো data/portfolio.js এর `projects` থেকে আসে (নতুন কার্ড সেখানে যোগ করুন)
//  প্রতিটা গ্রুপে শুরুতে `limit` টা কার্ড দেখায়।
//  গ্রুপে limit এর বেশি কার্ড থাকলে "View All ..." দেখায় — চাপলে ওই গ্রুপের সব কার্ড দেখায়।
//  কার্ডে শুধু GitHub বাটন (নতুন ট্যাবে খোলে), Live Demo বাটন নেই।
// =====================================================================
import { useState } from "react";
import { projects, projectGroups } from "../data/portfolio";
import { Icon } from "./Icons";
import { SectionHeading, ArrowLink } from "./Ui";

// ছবির সাইজ (গ্রুপ অনুযায়ী) — ছবি কেটে না গিয়ে পুরোটা দেখায় (object-contain)
const imgSize = {
  flutter: "h-[150px] w-[200px]",
  web: "h-[160px] w-[240px]",
  cloud: "h-[150px] w-[210px]",
};

// টেক চিপ (Flutter, Dart ...)
function Chips({ items }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map((t) => (
        <span key={t} className="rounded-md bg-[#eef4ff] px-3 py-1 text-[11px] text-brand">
          {t}
        </span>
      ))}
    </div>
  );
}

// কার্ডের টেক্সট অংশ (টাইটেল, বর্ণনা, চিপ, GitHub বাটন)
function CardBody({ p }) {
  return (
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-center gap-2">
        <h4 className="text-[16px] font-bold text-navy">{p.title}</h4>
        <span className="rounded-md bg-[#eaf2ff] px-2 py-0.5 text-[10px] font-medium text-brand">
          {p.badge}
        </span>
      </div>
      <p className="mt-2 text-[12.5px] leading-relaxed text-ink">{p.description}</p>
      <Chips items={p.tech} />

      {/* github লিংক থাকলেই বাটন দেখাবে — ক্লিকে নতুন ট্যাবে প্রজেক্টের GitHub খুলবে */}
      {p.github && (
        <div className="mt-4">
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-4 py-2 text-[12px] font-medium text-navy transition hover:border-brand hover:text-brand"
          >
            <Icon name="github" size={14} />
            GitHub
          </a>
        </div>
      )}
    </div>
  );
}

// সাধারণ প্রজেক্ট কার্ড (Flutter ও Web)
function ProjectCard({ p }) {
  return (
    <div className="flex flex-col items-center gap-5 rounded-xl border border-line bg-white p-5 shadow-[0_2px_14px_rgba(20,60,140,0.04)] sm:flex-row">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={p.image}
        alt={p.title}
        className={`${imgSize[p.category]} max-w-full shrink-0 rounded-lg bg-soft object-contain`}
      />
      <CardBody p={p} />
    </div>
  );
}

// ক্লাউড কার্ড: বামে প্রজেক্ট, ডানে Key Features প্যানেল
function CloudCard({ p }) {
  return (
    <div className="grid gap-5 rounded-xl border border-line bg-white p-5 shadow-[0_2px_14px_rgba(20,60,140,0.04)] lg:grid-cols-[1.7fr_1fr]">
      <div className="flex flex-col items-center gap-5 sm:flex-row">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.image}
          alt={p.title}
          className={`${imgSize.cloud} max-w-full shrink-0 rounded-lg object-cover`}
        />
        <CardBody p={p} />
      </div>

      {p.features && (
        <div className="rounded-lg bg-soft p-5">
          <div className="text-[13px] font-semibold text-navy">Key Features</div>
          <ul className="mt-3 space-y-2">
            {p.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-[11.5px] text-ink">
                <Icon name="check" size={13} className="shrink-0 text-brand" strokeWidth={2.5} />
                {f}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// একটা গ্রুপ (হেডার + কার্ডের সারি + View All)
function Group({ group }) {
  const [expanded, setExpanded] = useState(false);
  const all = projects.filter((p) => p.category === group.key);
  if (all.length === 0) return null;

  const hasMore = all.length > group.limit; // শুধু তখনই "View All" দেখাবে

  return (
    <div className="mt-8">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#e3eeff] text-brand">
            <Icon name={group.icon} size={18} />
          </span>
          <h3 className="text-[16px] font-semibold text-brand">{group.title}</h3>
        </div>
        {hasMore && (
          <ArrowLink onClick={() => setExpanded((v) => !v)}>
            {expanded ? "Show Less" : group.viewAll}
          </ArrowLink>
        )}
      </div>

      <div className={group.columns === 2 ? "grid gap-5 lg:grid-cols-2" : "grid gap-5"}>
        {/* সব কার্ড পেজে থাকে (যাতে Google পড়তে পারে); limit এর পরেরগুলো লুকানো */}
        {all.map((p, i) => (
          <div key={p.title} className={expanded || i < group.limit ? "contents" : "hidden"}>
            {group.key === "cloud" ? <CloudCard p={p} /> : <ProjectCard p={p} />}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="border-t border-line py-12">
      <div className="container-x">
        <SectionHeading
          label="My Projects"
          title="Projects Showcase"
          sub="Here are some of my recent projects. Each project reflects my skills and problem-solving approach."
        />
        {projectGroups.map((g) => (
          <Group key={g.key} group={g} />
        ))}
      </div>
    </section>
  );
}
