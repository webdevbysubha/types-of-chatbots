/**
 * Hero illustration: image from public folder.
 * - Optional src: Home uses /bot.gif; other pages (e.g. About) use default /hero-chatbot.png.
 * - Free-floating, soft blue glow, no box; aspect ratio preserved.
 */
export default function HeroIllustration({ src = '/hero-chatbot.png' }) {
  return (
    <div className="hero-visual" aria-hidden="true">
      <img
        src={src}
        alt="AI chatbot illustration"
        className="hero-chatbot-img"
        loading="eager"
        decoding="async"
      />
    </div>
  )
}
