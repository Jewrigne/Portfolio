function Button({ children, href, variant = "primary", ...props }) {
  const base =
  "inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition-colors"

  const variants = {
    primary: "bg-accent text-bg hover:bg-accent-hover",
    secondary:
      "border border-text-secondary text-text-primary hover:border-accent hover:text-accent",
  }

  const classes = `${base} ${variants[variant]}`

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button