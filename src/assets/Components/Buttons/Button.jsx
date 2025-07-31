import "./Button.css"
const Button = ({label, styles}) => {
  return(
    <button className="custom-button" style={styles}>
      {label}
    </button>
  )

}

export default Button;