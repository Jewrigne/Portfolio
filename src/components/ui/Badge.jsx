function Badge({ children }) {
  return (
    <span className="inline-block px-3 py-1 rounded-full text-sm bg-surface text-text-secondary border border-surface-hover">
      {children}
    </span>
  )
}

export default Badge