/**
 * Intro for the first page of a browser session: a black screen, the Velociti wordmark speeds
 * in, holds for a beat, speeds off, and the screen wipes away to the site. No sound and nothing
 * to click. It is pure CSS, shown only while <html> carries `data-intro`; the boot script in
 * app/layout.tsx sets that attribute before first paint and removes it when the animation ends.
 * Keep INTRO_MS there in step with the timings under ".intro" in app/globals.css.
 */
export function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-streaks">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <p className="intro-word">
        Velociti<span className="text-cobalt">.</span>
      </p>
    </div>
  );
}
