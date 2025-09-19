import fb_logo from '@/assets/fb_logo.png';
import gg_logo from '@/assets/gg_logo.svg';


const SignUpPage = () => {
  return (
    <div className="flex-row-center bg-gray-200">
      <div className="login-card my-8 space-y-4">
        <h2 className="h2-txt text-center">Create an Account</h2>
        <p className="hint-txt text-center mt-[-0.5rem]">
          Have an Account? <a href="#" className="link">Sign In</a>
        </p>
        <form className="space-y-4 mt-[2rem]">
          <div className='space-y-1'>
            <span className="form-tag block">Email</span>
            <input type="email" id="email" placeholder="Enter Email Address"
              className="input-box w-full"
            />
          </div>
          <div className='space-y-1'>
            <span className="form-tag block">Password</span>
            <input type="password" id="password" placeholder="Create Password"
              className="input-box w-full"
            />
          </div>
          <button type="submit" className="login-btn-blue w-full">
            Create Account
          </button>
        </form>
        <p className="term-txt text-center">
          By creating an account, you agree to our <a href="#" className="link">Terms of Service</a>
        </p>
        <hr></hr>
        <div className="space-y-2">
          <p className="hint-txt text-center">Or create an account using:</p>
          <button className="login-btn-white text-sm w-full" >
            <img src={gg_logo} className="btn-img" />
            Continue with Google
          </button>
          <button className="login-btn-white text-sm w-full">
            <img src={fb_logo} className="btn-img" />
            Continue with Facebook
          </button>
        </div>
      </div>
    </div>
  );
};


export default SignUpPage

