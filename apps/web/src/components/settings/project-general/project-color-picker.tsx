import { Ban } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/cn";

const PROJECT_COLORS = [
  "#0a78bf",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#14b8a6",
] as const;

type ProjectColorPickerProps = {
  value: string | null | undefined;
  onChange: (color: string | null) => void;
  disabled?: boolean;
};

export function ProjectColorPicker({
  value,
  onChange,
  disabled,
}: ProjectColorPickerProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {PROJECT_COLORS.map((color) => {
        const isSelected = value === color;
        return (
          <button
            key={color}
            type="button"
            onClick={() => onChange(color)}
            disabled={disabled}
            aria-label={color}
            aria-pressed={isSelected}
            className={cn(
              "h-6 w-6 rounded-full border border-border/60 transition-transform hover:scale-110",
              isSelected &&
                "ring-2 ring-foreground/50 ring-offset-2 ring-offset-sidebar",
            )}
            style={{ backgroundColor: color }}
          />
        );
      })}
      <button
        type="button"
        onClick={() => onChange(null)}
        disabled={disabled}
        aria-label={t("settings:projectGeneral.colorNone")}
        aria-pressed={!value}
        title={t("settings:projectGeneral.colorNone")}
        className={cn(
          "flex h-6 w-6 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-transform hover:scale-110",
          !value &&
            "ring-2 ring-foreground/50 ring-offset-2 ring-offset-sidebar",
        )}
      >
        <Ban className="h-3 w-3" />
      </button>
    </div>
  );
}
