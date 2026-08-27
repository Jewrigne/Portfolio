function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-10">
      {eyebrow && (
        <p className="text-accent text-sm font-medium uppercase tracking-wide mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-semibold text-text-primary">
        {title}
      </h2>
      {description && (
        <p className="text-text-secondary mt-3 max-w-2xl">{description}</p>
      )}
    </div>
  )
}

export default SectionTitle
