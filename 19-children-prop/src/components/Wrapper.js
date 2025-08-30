function Wrapper(props) {
  const stype = {
    backgroundColor: props.color,
    width: '250px',
    padding: '20px',
    margin: '20px auto',
  }
  console.log(props)
  return <div style={stype}>{props.children}</div>
}

export default Wrapper
