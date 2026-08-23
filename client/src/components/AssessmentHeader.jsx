import Logo from "./Logo.jsx";
import Timer from "./Timer.jsx";

function IconFullscreen() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" />
    </svg>
  );
}

function IconHelp() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.8.4-1.4 1-1.4 2v.2" />
      <circle cx="12" cy="17" r="0.7" fill="currentColor" />
    </svg>
  );
}

function IconExit() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M10 7V5a2 2 0 0 1 2-2h7v18h-7a2 2 0 0 1-2-2v-2" />
      <path d="M15 12H4m0 0 3-3m-3 3 3 3" />
    </svg>
  );
}

function IconMenu() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function IconEye() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

const ICONS = {
  fullscreen: IconFullscreen,
  help: IconHelp,
  exit: IconExit,
  menu: IconMenu,
  eye: IconEye,
};

export default function AssessmentHeader({
  time = "17 : 30",
  utilities = ["fullscreen", "help"],
  showHelpLabel = true,
}) {
  return (
    <header className="relative flex h-16 shrink-0 items-center justify-between border-b border-hairline bg-header px-6">
      <div className="flex items-center gap-2">
        <Logo size={110} />
      </div>
      <div className="absolute left-1/2 -translate-x-1/2">
        <Timer value={time} />
      </div>
      <div className="flex items-center gap-3 text-[#5b5b5b]">
        {utilities.map((key) => {
          const Icon = ICONS[key];
          if (!Icon) return null;
          return (
            <button
              key={key}
              type="button"
              className="flex items-center gap-2 rounded-md border border-[#cbd5e1] bg-white px-3 py-2 text-sm shadow-sm hover:bg-gray-50"
              aria-label={key}
            >
              <Icon />
              {key === "help" && showHelpLabel ? (
                <span className="text-[13px] text-[#555]">Help</span>
              ) : null}
            </button>
          );
        })}
      </div>
    </header>
  );
}
