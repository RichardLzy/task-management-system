import {SignInForm, SignUpForm} from '@/components/AuthForm';
import {SignInHeader, SignInUsing, SignUpHeader, SignUpUsing} from '@comp/AuthOthers';


const SignInPage = () => {
  return (
    <div className="flex-row-center bg-gray-200">
      <div className="auth-card">
        <SignInHeader/>
        <SignInForm/>
        <p className="term-text">
          <a href="#">Forgot your password?</a>
        </p>
        <hr></hr>
        <SignInUsing/>
      </div>
    </div>
  );
};

const SignUpPage = () => {
  return (
    <div className="flex-row-center bg-gray-200">
      <div className="auth-card">
        <SignUpHeader/>
        <SignUpForm/>
        <p className="term-text">
          By creating an account, you agree to our <a href="#">Terms of Service</a>
        </p>
        <hr></hr>
        <SignUpUsing/>
      </div>
    </div>
  );
};



export {SignInPage, SignUpPage}

