import fb_logo from '@/assets/fb_logo.png';
import gg_logo from '@/assets/gg_logo.svg';

import React, { useState } from 'react';
import { Button, Form } from 'antd';
import { Link } from "react-router-dom";

const SignInHeader = () => {
  // 
  return (
    <div className='auth-header'>
      <h2>Sign in</h2>
      <p>
        New to Our Product? <Link to="/signup">Create an Account</Link>
      </p>
    </div>        
  )
}
const SignInUsing = () => {
  // 
  return (
    <div className="auth-using">
      <p>Or sign in using:</p>
      <Form
        layout="vertical"
        size="large"
      >
        <Form.Item>
          <Button block icon={<img src={gg_logo}/>}>Continue with Google</Button>
        </Form.Item>
        <Form.Item>
          <Button block icon={<img src={fb_logo}/>}>Continue with Facebook</Button>
        </Form.Item>
      </Form>
    </div>
  )
}

const SignUpHeader = () => {
  // 
  return (
    <div className='auth-header'>
      <h2>Create an Account</h2>
      <p>
        Have an Account? <Link to="/signin">Sign In</Link>
      </p>
    </div>        
  )
}
const SignUpUsing = () => {
  // 
  return (
    <div className="auth-using">
      <p>Or create an account using:</p>
      <Form
        layout="vertical"
        size="large"
      >
        <Form.Item>
          <Button block icon={<img src={gg_logo}/>}>Continue with Google</Button>
        </Form.Item>
        <Form.Item>
          <Button block icon={<img src={fb_logo}/>}>Continue with Facebook</Button>
        </Form.Item>
      </Form>
    </div>
  )
}

export {SignInHeader, SignInUsing, SignUpHeader, SignUpUsing};
    