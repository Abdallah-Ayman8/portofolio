// A template re-mounts on every navigation (and on first entry), so
// this entrance plays each time a page is entered. It is purely
// visual: the glow overlay never takes pointer events, the content
// is interactive from the first frame, and reduced-motion users get
// the page immediately with no animation at all (see globals.css).
export default function Template({ children }) {
  return (
    <>
      <div className="page-enter-glow" aria-hidden="true" />
      <div className="page-enter">{children}</div>
    </>
  );
}
