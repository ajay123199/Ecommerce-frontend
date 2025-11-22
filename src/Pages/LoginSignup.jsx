import React from 'react'
import './CSS/LoginSignup.css'

const LoginSignup = () => {
  return (
     <div className="form-container">
      <h2>Signup</h2>

  <input type="text" placeholder="Enter your name" />
  <input type="email" placeholder="Enter your email" />
  <input type="password" placeholder="password" />

  <button className="continue-btn">Continue</button>

  <p className="login-text">
    Already have an account? <a href="/login">Login Here</a>
  </p>

  <div className="checkbox-text">
    <input type="checkbox" id="terms" />
    <label htmlFor="terms">
      By continuing, I agree to the terms of use & privacy policy.
    </label>
  </div>
</div>

    // <div className='loginsignup'>
    //   <div className="loginsignup-container">
    //     <h1>Signup</h1>
    //     <div className="loginsignup-fields">
    //       <input type="text" placeholder='Enter your name'/>
    //       <input type="email" placeholder='Enter your email'/>
    //       <input type="password" placeholder='password'/>
    //     </div>
    //     <button>Continue</button>
    //     <p className="loginsignup-login">Already have an account? <span>Login Here</span></p>
    //     <div className="loginsignup-agree">
    //       <input type='checkbox' name='' id=''/>
    //       <p>By Continuing, i agree to the terms of use & pravicy policy.</p>
    //     </div>

    //   </div>

    // </div>
  )
}

export default LoginSignup