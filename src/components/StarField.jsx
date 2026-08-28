const STARS = Array.from({ length: 70 }, (_, i) => ({
  key: i,
  top: `${(i * 37) % 100}%`,
  left: `${(i * 53) % 100}%`,
  opacity: 0.15 + ((i * 13) % 60) / 100,
  size: 1 + (i % 3),
}))

export default function StarField() {
  return (
    <div className="star-field">
      {STARS.map((star) => (
        <span
          key={star.key}
          style={{
            top: star.top,
            left: star.left,
            opacity: star.opacity,
            width: star.size,
            height: star.size,
          }}
        />
      ))}
    </div>
  )
}
