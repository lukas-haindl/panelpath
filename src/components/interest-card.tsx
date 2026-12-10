import type { InterestOption } from "@/lib/mock-catalog";

export function InterestCard({
  interest,
  selected,
  disabled,
  onToggle,
}: {
  interest: InterestOption;
  selected: boolean;
  disabled?: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={onToggle}
      className="flex h-24 min-w-0 items-center gap-3 rounded-[14px] border border-border bg-surface p-3 text-left transition-colors hover:border-brand aria-pressed:border-brand aria-pressed:bg-selected disabled:opacity-70"
    >
      <span
        aria-hidden="true"
        style={{ backgroundColor: interest.color }}
        className="grid size-[54px] shrink-0 place-items-center rounded-xl text-[21px] font-bold text-placeholder-ink"
      >
        {interest.initials}
      </span>
      <span className="flex min-w-0 flex-col gap-[5px]">
        <span className="text-[14px] leading-[17px] font-semibold">
          {interest.name}
        </span>
        <span
          className={
            selected
              ? "text-[11px] leading-[13px] font-medium text-brand"
              : "text-[11px] leading-[13px] font-medium text-muted-foreground"
          }
        >
          {selected ? "Selected" : interest.kind.toUpperCase()}
        </span>
      </span>
    </button>
  );
}
