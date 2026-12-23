export type ThemeChoice = "auto" | "light" | "dark";

const KEY = "theme";
const EVENT = "themechange";

/** Runs in <head> before the first paint, then again when the phone's setting or the Profile switch changes. */
export const THEME_SCRIPT = `(function(){
var phone=matchMedia("(prefers-color-scheme: dark)");
function apply(){var t=null;try{t=localStorage.getItem("${KEY}")}catch(e){}
document.documentElement.classList.toggle("dark",t==="dark"||(t!=="light"&&phone.matches))}
apply();phone.addEventListener("change",apply);addEventListener("storage",apply);addEventListener("${EVENT}",apply)
})()`;

export function readTheme(): ThemeChoice {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "light" || saved === "dark" ? saved : "auto";
  } catch {
    return "auto";
  }
}

export function saveTheme(choice: ThemeChoice) {
  try {
    if (choice === "auto") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, choice);
  } catch {
    // Storage is blocked, so the app keeps following the phone.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function watchTheme(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
