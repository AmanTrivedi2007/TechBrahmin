export function FormField({ id, label, optional = false, hint, error, children }) {
  const descriptionIds = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ')
  return (
    <div className={`field${error ? ' field--error' : ''}`}>
      <label className="field__label" htmlFor={id}>
        <span>{label}</span>
        {optional && <span className="field__optional">Optional</span>}
      </label>
      {hint && <p id={`${id}-hint`} className="field__hint">{hint}</p>}
      {typeof children === 'function'
        ? children({ 'aria-describedby': descriptionIds || undefined, 'aria-invalid': error ? 'true' : undefined })
        : children}
      {error && (
        <p id={`${id}-error`} className="field__error">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v6M12 17h.01" /></svg>
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}
