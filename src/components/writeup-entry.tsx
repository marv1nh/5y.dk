import Link from "next/link";
import { formatDate, type Writeup } from "@/lib/content";

export function WriteupEntry({ writeup }: { writeup: Writeup }) {
  return (
    <Link href={`/writeups/${writeup.slug}`} className="entry">
      <time dateTime={writeup.date}>{formatDate(writeup.date)}</time>
      <div>
        <h3>{writeup.title}</h3>
        <p>{writeup.description}</p>
      </div>
      <span className="category">{writeup.category}</span>
    </Link>
  );
}
