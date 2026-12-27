// Decorative halftones. Keep the label in text so the artwork can scale freely.
export default function DotArt({ name }) {
  return (
    <img
      className="dot-art"
      src={`/images/titik/${name}.webp`}
      width="720"
      height="540"
      loading="lazy"
      alt=""
    />
  );
}
