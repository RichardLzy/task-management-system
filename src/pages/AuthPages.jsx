import {SignInForm, SignUpForm} from '@/components/auth/AuthForm';
import {SignInHeader, SignInUsing, SignUpHeader, SignUpUsing} from '@/components/auth/AuthOthers';


const SignInPage = () => {
  return (
    <div className="flex-row-center bg-gray-200">
      <div className="auth-card">
        <SignInHeader/>
        <hr style={{visibility:'hidden'}}></hr>
        <SignInForm/>
        <p >
          <a href="#">Forgot your password?</a>
        </p>
        {/* <hr style={{visibility:'hidden'}}></hr>
        <hr></hr>
        <SignInUsing/> */}
      </div>
    </div>
  );
};

const SignUpPage = () => {
  return (
    <div className="flex-row-center bg-gray-200">
      <div className="auth-card">
        <SignUpHeader/>
        <hr style={{visibility:'hidden'}}></hr>
        <SignUpForm/>
        <p>
          By creating an account, you agree to our <a href="#">Terms of Service</a>
        </p>
        {/* <hr style={{visibility:'hidden'}}></hr>
        <hr></hr>
        <SignUpUsing/> */}
      </div>
    </div>
  );
};


export {SignInPage, SignUpPage}

