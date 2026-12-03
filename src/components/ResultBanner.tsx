import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { AvailabilityResult } from "@/lib/contract";

const VALIDATION = new Set(["INVALID_START", "START_IN_PAST", "INVALID_DURATION"]);

export default function ResultBanner({ result }: { result: AvailabilityResult | null }) {
  if (!result) return null;

  const tone = result.available ? "ok" : VALIDATION.has(result.reasonCode) ? "warn" : "bad";
  const styles = {
    ok: { box: "border-emerald-200 bg-emerald-50", text: "text-emerald-900", Icon: CheckCircle2, icon: "text-emerald-600", title: "Available" },
    warn: { box: "border-amber-200 bg-amber-50", text: "text-amber-900", Icon: AlertTriangle, icon: "text-amber-600", title: "Check your input" },
    bad: { box: "border-red-200 bg-red-50", text: "text-red-900", Icon: XCircle, icon: "text-red-600", title: "Unavailable" },
  }[tone];

  return (
    <div role="status" data-testid="result" className={`rounded-xl border p-4 ${styles.box}`}>
      <div className="flex items-start gap-3">
        <styles.Icon className={`mt-0.5 h-5 w-5 shrink-0 ${styles.icon}`} />
        <div className="min-w-0">
          <p className={`font-semibold ${styles.text}`}>{styles.title}</p>
          <p className={`break-words text-sm ${styles.text}`} data-testid="message">{result.message}</p>
          <p className="mt-2 text-xs text-slate-500">
            available = <code data-testid="available">{String(result.available)}</code>, reasonCode ={" "}
            <code data-testid="reason">{result.reasonCode}</code>
          </p>
        </div>
      </div>
    </div>
  );
}
