import fb_logo from '@/assets/fb_logo.png';
import gg_logo from '@/assets/gg_logo.svg';

import React, { useState } from 'react';

const SignInHeader = () => {
  // 
  return (
    <div className='auth-header'>
      <h2>Sign in</h2>
      <p>
        New to Our Product? <a href="#">Create an Account</a>
      </p>
    </div>        
  )
}
const SignInUsing = () => {
  // 
  return (
    <div className="auth-using">
      <p>Or sign in using:</p>
      <button>
        <img src={gg_logo}/>Continue with Google
      </button>
      <button>
        <img src={fb_logo}/>Continue with Facebook
      </button>
    </div>
  )
}

const SignUpHeader = () => {
  // 
  return (
    <div className='auth-header'>
      <h2>Create an Account</h2>
      <p>
        Have an Account? <a href="#">Sign In</a>
      </p>
    </div>        
  )
}
const SignUpUsing = () => {
  // 
  return (
    <div className="auth-using">
      <p>Or create an account using:</p>
      <button>
        <img src={gg_logo}/>Continue with Google
      </button>
      <button>
        <img src={fb_logo}/>Continue with Facebook
      </button>
    </div>
  )
}

export {SignInHeader, SignInUsing, SignUpHeader, SignUpUsing};
    