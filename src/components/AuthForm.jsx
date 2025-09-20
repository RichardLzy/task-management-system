import React, { useState } from 'react';

const SignInForm = () => {
  // Error state management
  const [errors, setErrors] = useState({
    email: '',
    password: ''
  });

  // Email state management
  const [email, setEmail] = useState('');
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    // Clear error when user starts typing
    if (errors.email) {
      setErrors(prev => ({ ...prev, email: '' }));
    }
  };
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  // Password state management
  const [pwd, setPwd] = useState('');
  const handlePwdChange = (e) => {
    setPwd(e.target.value);
    // Clear error when user starts typing
    if (errors.password) {
      setErrors(prev => ({ ...prev, password: '' }));
    }
  };
  const pwdRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
  
  // Keep signed in state management
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const handleKeepSignedInChange = () => {
    setKeepSignedIn(!keepSignedIn);
  };
  
  // Form submission handling
  const handleSubmit = (e) => {
    e.preventDefault();
    let isValid = true;
    const newErrors = { email: '', password: '' };
    
    // Email validation
    if (!email) {
      newErrors.email = 'Email cannot be empty.';
      isValid = false;
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email address.';
      isValid = false;
    }
    
    // Password validation
    if (!pwd) {
      newErrors.password = 'Password cannot be empty.';
      isValid = false;
    } else if (pwd.length < 8) {
      newErrors.password = 'Password must be at least 8 characters.';
      isValid = false;
    } else if (!pwdRegex.test(pwd)){
      newErrors.password = 'Password must contain letters and numbers.';
      isValid = false;
    }
    
    // Update error state
    setErrors(newErrors);

    // Submit if valid
    if (isValid) {
      console.log('Form submitted:', { 
        email, 
        password: pwd,
        keepSignedIn 
      });
      // Add your axios request here
    }
  };

  // 
  return (
    <form onSubmit={handleSubmit} noValidate className="auth-form">
      <div className='input-type-text'>
        <span>Email</span>
        <input 
          type="email" 
          id="email" 
          placeholder="Enter Email Address"
          value={email} 
          onChange={handleEmailChange}
        />
        {errors.email && (
          <p>{errors.email}</p>
        )}
      </div>
      <div className='input-type-text'>
        <span>Password</span>
        <input 
          type="password" 
          id="password" 
          placeholder="Enter Password"
          value={pwd}
          onChange={handlePwdChange}
        />
        {errors.password && (
          <p>{errors.password}</p>
        )}
      </div>
      <div className='input-type-chkbox'>
        <input 
          type="checkbox" 
          id="keepSignedIn" 
          checked={keepSignedIn} 
          onChange={handleKeepSignedInChange}
        />
        <span>Keep me signed in</span>
      </div>
      <button type="submit" className="mt-3">
        Sign in
      </button>
    </form>
  )
}

const SignUpForm = () => {
  // Error state management
  const [errors, setErrors] = useState({
    email: '',
    password: ''
  });

  // Email state management
  const [email, setEmail] = useState('');
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    // Clear error when user starts typing
    if (errors.email) {
      setErrors(prev => ({ ...prev, email: '' }));
    }
  };
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  // Password state management
  const [pwd, setPwd] = useState('');
  const handlePwdChange = (e) => {
    setPwd(e.target.value);
    // Clear error when user starts typing
    if (errors.password) {
      setErrors(prev => ({ ...prev, password: '' }));
    }
  };
  const pwdRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
  
  // Keep signed in state management
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const handleKeepSignedInChange = () => {
    setKeepSignedIn(!keepSignedIn);
  };
  
  // Form submission handling
  const handleSubmit = (e) => {
    e.preventDefault();
    let isValid = true;
    const newErrors = { email: '', password: '' };
    
    // Email validation
    if (!email) {
      newErrors.email = 'Email cannot be empty.';
      isValid = false;
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email address.';
      isValid = false;
    }
    
    // Password validation
    if (!pwd) {
      newErrors.password = 'Password cannot be empty.';
      isValid = false;
    } else if (pwd.length < 8) {
      newErrors.password = 'Password must be at least 8 characters.';
      isValid = false;
    } else if (!pwdRegex.test(pwd)){
      newErrors.password = 'Password must contain letters and numbers.';
      isValid = false;
    }
    
    // Update error state
    setErrors(newErrors);

    // Submit if valid
    if (isValid) {
      console.log('Form submitted:', { 
        email, 
        password: pwd,
        keepSignedIn 
      });
      // Add your axios request here
    }
  };

  // 
  return (
    <form onSubmit={handleSubmit} noValidate className="auth-form">
      <div className='input-type-text'>
        <span>Email</span>
        <input 
          type="email" 
          id="email" 
          placeholder="Enter Email Address"
          value={email} 
          onChange={handleEmailChange}
        />
        {errors.email && (
          <p>{errors.email}</p>
        )}
      </div>
      <div className='input-type-text'>
        <span>Password</span>
        <input 
          type="password" 
          id="password" 
          placeholder="Enter Password"
          value={pwd}
          onChange={handlePwdChange}
        />
        {errors.password && (
          <p>{errors.password}</p>
        )}
      </div>
      <button type="submit" className="mt-5">
        Create Account
      </button>
    </form>
  )
}


export {SignInForm, SignUpForm};
    