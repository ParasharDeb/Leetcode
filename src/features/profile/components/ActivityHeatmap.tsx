import { Panel, PanelBody, PanelFooter, PanelHeader } from "@/src/ui/Panel";
import type { ActivityDay } from "@/src/features/profile/types/profile";

const LEVEL_CLASS = [
  "bg-panel",
  "bg-term/25",
  "bg-term/45",
  "bg-term/70",
  "bg-term",
];

function level(submissions: number): number {
  if (submissions === 0) {
    return 0;
  }
  if (submissions === 1) {
    return 1;
  }
  if (submissions <= 2) {
    return 2;
  }
  if (submissions <= 4) {
    return 3;
  }
  return 4;
}

interface ActivityHeatmapProps {
  activity: ActivityDay[];
}

/** 26 weeks of submission counts, one column per week. */
export function ActivityHeatmap({ activity }: ActivityHeatmapProps) {
  const weeks: ActivityDay[][] = [];
  for (let index = 0; index < activity.length; index += 7) {
    weeks.push(activity.slice(index, index + 7));
  }

  return (
    <Panel>
      <PanelHeader title="Activity" meta="26 weeks" />
      <PanelBody className="overflow-x-auto">
        <div className="flex gap-[3px]">
          {weeks.map((week) => (
            <div key={week[0].date} className="flex flex-col gap-[3px]">
              {week.map((day) => (
                <div
                  key={day.date}
                  title={`${day.date}: ${day.submissions} submissions`}
                  className={`h-[10px] w-[10px] ${LEVEL_CLASS[level(day.submissions)]}`}
                />
              ))}
            </div>
          ))}
        </div>
      </PanelBody>
      <PanelFooter>
        <div className="flex items-center gap-2">
          <span>less</span>
          {LEVEL_CLASS.map((className) => (
            <span key={className} className={`h-[10px] w-[10px] ${className}`} aria-hidden />
          ))}
          <span>more</span>
        </div>
      </PanelFooter>
    </Panel>
  );
}
