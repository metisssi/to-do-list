const Field = ({ className = '', id, label, type = 'text', value, onChange, inputRef }) => (
  <div className={`field ${className}`}>
    <label className="field__label" htmlFor={id}>{label}</label>
    <input
      className="field__input"
      id={id}
      placeholder=" "
      autoComplete="off"
      type={type}
      value={value}
      onChange={onChange}
      ref={inputRef}
    />
  </div>
)

export default Field