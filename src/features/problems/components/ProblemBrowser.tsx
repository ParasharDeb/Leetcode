"use client";

import { useMemo, useState } from "react";
import { Button } from "@/src/ui/Button";
import { EmptyState } from "@/src/ui/EmptyState";
import { Panel, PanelHeader } from "@/src/ui/Panel";
import { ProblemFilters } from "@/src/features/problems/components/ProblemFilters";
import { ProblemTable } from "@/src/features/problems/components/ProblemTable";
import { EMPTY_QUERY, filterProblems, isQueryActive } from "@/src/features/problems/lib/filters";
import type { Problem } from "@/src/features/problems/types/problem";

interface ProblemBrowserProps {
  problems: Problem[];
  tags: string[];
}

/** Owns filter state for the archive; the table itself stays presentational. */
export function ProblemBrowser({ problems, tags }: ProblemBrowserProps) {
  const [query, setQuery] = useState(EMPTY_QUERY);
  const visible = useMemo(() => filterProblems(problems, query), [problems, query]);
  const hasFilters = isQueryActive(query);

  return (
    <div className="flex flex-col gap-4">
      <ProblemFilters query={query} tags={tags} onChange={setQuery} />

      <Panel>
        <PanelHeader
          title="Archive"
          meta={
            <span>
              {visible.length} / {problems.length} indexed
            </span>
          }
        />
        {visible.length > 0 ? (
          <ProblemTable problems={visible} />
        ) : (
          <EmptyState
            command={`grep "${query.search || "*"}" ~/problems`}
            message="No problems match the current filters."
            hint={
              hasFilters ? (
                <Button onClick={() => setQuery(EMPTY_QUERY)}>[ RESET FILTERS ]</Button>
              ) : null
            }
          />
        )}
      </Panel>
    </div>
  );
}
