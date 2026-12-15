const motion = matchMedia("(prefers-reduced-motion: reduce)");

if (!motion.matches && !location.hash) {
  const root = document.documentElement;
  root.classList.add("booting");

  document.addEventListener("DOMContentLoaded", () => {
    const banner = document.querySelector("#banner");
    const prompt = document.querySelector("#prompt");
    const typed = document.querySelector("#typed");
    const result = document.querySelector("#result");
    const command = "import 2026";
    let timer;

    function reveal() {
      clearTimeout(timer);
      motion.removeEventListener("change", motionChanged);
      window.removeEventListener("hashchange", reveal);
      root.classList.remove("booting");
    }

    function motionChanged(event) {
      if (event.matches) reveal();
    }

    function type(index) {
      typed.textContent = command.slice(0, index);
      if (index < command.length) {
        timer = setTimeout(() => type(index + 1), 83);
      } else {
        timer = setTimeout(() => {
          result.textContent = "Loaded PythonPH Wrapped.";
          timer = setTimeout(reveal, 430);
        }, 275);
      }
    }

    motion.addEventListener("change", motionChanged);
    window.addEventListener("hashchange", reveal);
    if (motion.matches || location.hash) {
      reveal();
      return;
    }

    timer = setTimeout(() => {
      banner.textContent = "Python REPL · PythonPH";
      prompt.textContent = ">>> ";
      timer = setTimeout(() => type(1), 250);
    }, 400);
  }, { once: true });
}
