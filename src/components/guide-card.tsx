import Image from "next/image";
import Link from "next/link";
import type { GuideCover, MockGuide } from "@/lib/mock-catalog";
import { cn } from "@/lib/utils";

export function TypographicCover({ cover }: { cover: GuideCover }) {
  if (cover.kind === "image")
    return (
      <Image
        src={cover.src}
        alt={cover.alt}
        width={116}
        height={150}
        className="h-[150px] w-[96px] shrink-0 rounded-lg object-cover sm:w-[116px]"
      />
    );
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: cover.color }}
      className="flex h-[150px] w-[96px] shrink-0 flex-col justify-center gap-[7px] overflow-hidden rounded-lg p-3 font-bold text-white sm:w-[116px]"
    >
      <span className="text-[9px] leading-[11px]">PANELPATH</span>
      <span className="text-[17px] leading-[21px] [overflow-wrap:anywhere]">
        {cover.lines.map((line, index) => (
          <span className="block" key={index}>
            {line}
          </span>
        ))}
      </span>
    </div>
  );
}

export function GuideCard({
  guide,
  className,
}: {
  guide: MockGuide;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "flex min-h-[178px] min-w-0 items-start gap-[15px] rounded-[14px] border border-border bg-surface p-[13px]",
        className,
      )}
    >
      <TypographicCover cover={guide.cover} />
      <div className="flex min-h-[150px] min-w-0 flex-1 flex-col justify-center gap-[9px]">
        <h3 className="text-[18px] leading-[22px] font-bold">
          <Link className="hover:text-brand" href={`/guides/${guide.slug}`}>
            {guide.title}
          </Link>
        </h3>
        <p className="text-[14px] leading-[17px] text-muted-foreground">
          {guide.subtitle}
        </p>
        <p className="text-[12px] leading-[15px] font-medium text-muted-foreground">
          {guide.issues.length} issues · {guide.badge}
        </p>
        <Link
          href={`/guides/${guide.slug}`}
          className="w-fit text-[12px] leading-[15px] font-semibold text-brand hover:underline"
        >
          View reading guide<span className="sr-only">: {guide.title}</span>
        </Link>
      </div>
    </article>
  );
}
