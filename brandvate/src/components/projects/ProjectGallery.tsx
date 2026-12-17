export default function ProjectGallery() {
  return (
    // the extra 200px is about two scrolls before the projects come into view
    <div className="-mt-16 h-[calc(100vh+200px)] bg-black md:-mt-20">
      <iframe src="/projects-gallery.html" title="Projects gallery" className="sticky top-0 block h-screen w-full border-0" />
    </div>
  )
}
