import type { Metadata } from "next";
import { PageHeader, PageShell } from "@/src/shell/components/PageShell";
import { CommandReference } from "@/src/shell/components/CommandReference";
import { ShortcutList } from "@/src/shell/components/ShortcutList";
import { StatusLegend } from "@/src/shell/components/StatusLegend";

export const metadata: Metadata = {
  title: "Help",
};

export default function HelpPage() {
  return (
    <PageShell>
      <PageHeader
        title="Help"
        description="Everything the terminal understands, plus the codes the judge prints."
      />
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <CommandReference />
        <div className="flex flex-col gap-4">
          <ShortcutList />
          <StatusLegend />
        </div>
      </div>
    </PageShell>
  );
}
