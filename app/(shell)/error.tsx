"use client";

import { useEffect } from "react";
import { PageShell } from "@/src/shell/components/PageShell";
import { ErrorState } from "@/src/ui/ErrorState";
import { Panel, PanelHeader } from "@/src/ui/Panel";

interface ShellErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ShellError({ error, reset }: ShellErrorProps) {
  useEffect(() => {
    console.error("[codeterm] route error", error);
  }, [error]);

  return (
    <PageShell>
      <Panel>
        <PanelHeader title="Fault" meta={error.digest ?? "no digest"} />
        <ErrorState
          message="This screen failed to render."
          process={error.name || "render"}
          code="RENDER_FAILED"
          onRetry={reset}
        />
      </Panel>
    </PageShell>
  );
}
