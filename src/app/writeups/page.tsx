import type { Metadata } from "next";
import { WriteupEntry } from "@/components/writeup-entry";
import { WriteupFilter } from "@/components/writeup-filter";
import { getWriteups } from "@/lib/content";
import { AsciiTexture } from "@/components/ascii-texture";

const description = "Writeups of CTF challenges I have solved, mostly web and boot2root.";

export const metadata: Metadata = {
  title: "Writeups",
  description,
  alternates: { canonical: "/writeups" },
};

export default function WriteupsPage() {
  const items = getWriteups().map((writeup) => ({
    slug: writeup.slug,
    category: writeup.category,
    text: [writeup.title, writeup.description, writeup.event, writeup.category]
      .join(" ")
      .toLowerCase(),
    node: <WriteupEntry writeup={writeup} />,
  }));
  return (
    <>
      <AsciiTexture />
      <header className="page-header">
        <h1>Writeups</h1>
        <p>{description}</p>
      </header>
      <h2 className="visually-hidden">All writeups</h2>
      <WriteupFilter items={items} />
    </>
  );
}
