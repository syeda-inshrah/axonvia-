import { NetworkField } from './NetworkField'

// Fixed behind the whole page: three soft light fields (electric blue, violet, a pale cyan) drift slowly over the
// off-white in pure CSS, with the animated line network on top. `data-site-background` also turns on the fine grid,
// which belongs to the page itself (globals.css), so it runs through every section and scrolls with the content.
export function AmbientBackground() {
  return (
    <div aria-hidden="true" data-site-background className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="ambient-a absolute -right-[20vw] -top-[25vh] h-[80vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(45,91,255,0.16),transparent)]" />
      <div className="ambient-b absolute -left-[25vw] top-[30vh] h-[80vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(122,77,255,0.13),transparent)]" />
      <div className="ambient-c absolute bottom-[-30vh] right-[10vw] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.10),transparent)]" />
      <NetworkField />
    </div>
  )
}
