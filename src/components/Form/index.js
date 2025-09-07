import './Form.css'
import Input from '../Input';

const Form = () => {
    return(
        <form>
            <Input type="text" value="First Name"/>
            <Input type="text" value="Last Name"/>
            <Input type="email" value="Email Address"/>
            <Input type="password" value="Password"/>
            <a href='https://frontendmentor.io'>CLAIM YOUR FREE TRIAL</a>
            <p>
                By clicking the button you are agreeing to our <span>Terms and Services</span>
            </p>
        </form>
    )
}

export default Form;