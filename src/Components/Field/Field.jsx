import styles from "./field.module.scss"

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
  <div className={`${styles.field} ${className}`}>
    <label className={styles.label} htmlFor={id}>
      {label}
    </label>
    <input
      className={`${styles.input} ${error ? styles.isInvalid : ""}`}
      id={id}
      placeholder=" "
      autoComplete="off"
      type={type}
      value={value}
      onChange={onChange}
      ref={inputRef}
    />
    {error && <span className={syles.error} title={error}>{error}</span>}
  </div>
)

export default Field