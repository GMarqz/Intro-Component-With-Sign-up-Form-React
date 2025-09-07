import './Input.css'

const Input = (props) => {
    return(
        <input type={props.type} value={props.value} required/>
    )
}

export default Input;