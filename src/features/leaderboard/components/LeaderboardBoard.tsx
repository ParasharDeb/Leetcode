"use client";

import { useMemo, useState } from "react";
import { EmptyState } from "@/src/ui/EmptyState";
import { Panel, PanelFooter, PanelHeader } from "@/src/ui/Panel";
import { CurrentUserRank } from "@/src/features/leaderboard/components/CurrentUserRank";
import { LeaderboardFilters } from "@/src/features/leaderboard/components/LeaderboardFilters";
import { LeaderboardTable } from "@/src/features/leaderboard/components/LeaderboardTable";
import { availableYears, filterByYear, findRank, getRanking } from "@/src/features/leaderboard/lib/ranking";
import type { RankingScope } from "@/src/features/leaderboard/types/ranking";

interface LeaderboardBoardProps {
  currentUsername: string;
  college: string;
}

/** Owns scope and filter state; ranking maths stays in lib/ranking. */
export function LeaderboardBoard({ currentUsername, college }: LeaderboardBoardProps) {
  const [scope, setScope] = useState<RankingScope>("college");
  const [year, setYear] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const ranking = useMemo(() => getRanking(scope, college), [scope, college]);
  const years = useMemo(() => availableYears(ranking), [ranking]);

  const rows = useMemo(() => {
    const term = search.trim().toLowerCase();
    const byYear = filterByYear(ranking, year);
    if (!term) {
      return byYear;
    }
    return byYear.filter(
      (row) =>
        row.username.toLowerCase().includes(term) ||
        row.displayName.toLowerCase().includes(term),
    );
  }, [ranking, year, search]);

  const me = findRank(ranking, currentUsername);
  const scopeLabel = scope === "college" ? "in college" : "on platform";

  return (
    <div className="flex flex-col gap-4">
      <LeaderboardFilters
        scope={scope}
        collegeLabel={college}
        year={year}
        years={years}
        search={search}
        onScopeChange={setScope}
        onYearChange={setYear}
        onSearchChange={setSearch}
      />

      {me ? <CurrentUserRank user={me} total={ranking.length} scopeLabel={scopeLabel} /> : null}

      <Panel>
        <PanelHeader title={scope === "college" ? "College ranking" : "Platform ranking"} meta={`${rows.length} users`} />
        {rows.length > 0 ? (
          <LeaderboardTable
            rows={rows}
            currentUsername={currentUsername}
            showCollege={scope === "platform"}
          />
        ) : (
          <EmptyState
            command={`grep "${search || year || "*"}" ~/leaderboard`}
            message="No users match the current filters."
          />
        )}
        <PanelFooter>rating updates after every rated round</PanelFooter>
      </Panel>
    </div>
  );
}
