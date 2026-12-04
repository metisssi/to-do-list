const Field = ({
  className = "",
  id,
  label,
  type = "text",
  value,
  error,
  onChange,
  inputRef,
}) => (
  <div className={`field ${className}`}>
    <label className="field__label" htmlFor={id}>
      {label}
    </label>
    <input
      className={`field__input ${error ? "is-invalid" : ""}`}
      id={id}
      placeholder=" "
      autoComplete="off"
      type={type}
      value={value}
      onChange={onChange}
      ref={inputRef}
    />
    {error && <span className="field_error" title={error}>{error}</span>}
  </div>
)

export default Field