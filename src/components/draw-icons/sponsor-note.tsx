import sandcoveryLogo from "../../assets/draw-icons/sandcovery.png";
import { track } from "../../track";

function trackSponsorClick() {
  track("sponsor_link_clicked", { sponsor: "sandcovery" });
}

export function SponsorNote() {
  return (
    <p className="flex items-center gap-1.5 text-sm">
      <span className="opacity-50">Sponsored by</span>
      <a
        className="inline-flex items-center gap-1 rounded-md font-medium transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
        href="https://sandcovery.com/?utm_source=icons.ronykax.com"
        onClick={trackSponsorClick}
        rel="sponsored noopener"
        target="_blank"
      >
        <img
          alt=""
          className="size-4.5"
          height={18}
          src={sandcoveryLogo.src}
          width={18}
        />
        Sandcovery
      </a>
    </p>
  );
}
