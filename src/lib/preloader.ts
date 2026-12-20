/* Preloader: "Hello" rises letter by letter (CSS), then greetings in other
   languages flicker past before the black screen fades away.
   index.html skips it once SEEN_KEY is set, so a visitor waits only once per session. */
const SEEN_KEY = "hello-seen";
const GREETINGS = ["Halo", "Hola", "Ciao", "Salut", "你好", "こんにちは", "Merhaba", "مرحبا", "Sampurasun"];
const HOLD_MS = 900;
const FLICKER_MS = 120;
const FADE_MS = 450;

export function runPreloader(): Promise<void> {
  const root = document.documentElement;
  const el = document.querySelector<HTMLElement>(".preloader");
  const text = el?.querySelector<HTMLElement>(".preloader-text");
  if (!el || !text || !root.classList.contains("is-preloading")) return Promise.resolve();

  return new Promise((resolve) => {
    setTimeout(() => {
      let i = 0;
      const timer = setInterval(() => {
        if (i >= GREETINGS.length) {
          clearInterval(timer);
          root.classList.add("preloader-out");
          setTimeout(() => {
            root.classList.remove("is-preloading", "preloader-out");
            try {
              sessionStorage.setItem(SEEN_KEY, "1");
            } catch {
              // Storage blocked: the greeting simply plays again next time.
            }
            resolve();
          }, FADE_MS);
          return;
        }
        text.textContent = GREETINGS[i++];
      }, FLICKER_MS);
    }, HOLD_MS);
  });
}
