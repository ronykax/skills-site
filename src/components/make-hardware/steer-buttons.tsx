import { Button } from "@base-ui/react/button";
import { ArrowIcon } from "./icons";

const DIRECTIONS = [
  { label: "Move left", direction: -1, iconClass: "rotate-180" },
  { label: "Move right", direction: 1, iconClass: "" },
];

export function SteerButtons() {
  return (
    <div className="flex gap-2.5">
      {DIRECTIONS.map(({ label, direction, iconClass }) => (
        <Button
          aria-label={label}
          className="bg-soot focus-ring inline-flex h-14 w-20 cursor-pointer touch-none items-center justify-center rounded-2xl text-white shadow-[0_6px_0_#00000059] transition-[translate,box-shadow] duration-75 select-none active:translate-y-1.5 active:shadow-none"
          data-steer={direction}
          key={label}
        >
          <ArrowIcon className={`size-7 ${iconClass}`} />
        </Button>
      ))}
    </div>
  );
}
