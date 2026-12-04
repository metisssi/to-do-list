const RouterLink = ({ to, children, ...rest }) => {
  const onClick = (event) => {
    event.preventDefault()
    window.history.pushState(null, '', to)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  return (
    <a href={to} onClick={onClick} {...rest}>
      {children}
    </a>
  )
}

export default RouterLink