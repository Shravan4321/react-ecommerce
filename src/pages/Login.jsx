import React, { useState } from 'react'

function Login() {

  const [currentState, setCurrentState] = useState('Login');

  //  form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  //  submit handler
  const onSubmitHandler = (e) => {
    e.preventDefault();

    if (currentState === 'Login') {
      console.log('Login Data:', { email, password });
      alert('Login Successful ');
    } else {
      console.log('Signup Data:', { name, email, password });
      alert('Account Created ');

      //  signup ke baad login pe bhejo
      setCurrentState('Login');
    }

    //  form clear
    setName('');
    setEmail('');
    setPassword('');
  }

  return (
    <form 
      onSubmit={onSubmitHandler}
      className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'
    >

      {/* Heading */}
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
        <p className='prata-regular text-3xl'>{currentState}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800'/>
      </div>

      {/* Name (Signup only) */}
      {currentState !== 'Login' && (
        <input
          className="w-full px-3 py-2 border border-gray-800"
          type='text'
          placeholder='Name'
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      )}

      {/* Email */}
      <input
        className="w-full px-3 py-2 border border-gray-800"
        type='email'
        placeholder='Email'
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      {/* Password */}
      <input
        className="w-full px-3 py-2 border border-gray-800"
        type='password'
        placeholder='Password'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      {/* Links */}
      <div className='w-full flex justify-between text-sm mt-[-8px]'>

        {currentState === 'Login' ? (
          <>
            <p className='cursor-pointer'>Forgot your password?</p>
            <p 
              onClick={() => setCurrentState('Sign Up')} 
              className='cursor-pointer text-blue-600'
            >
              Create account
            </p>
          </>
        ) : (
          <p 
            onClick={() => setCurrentState('Login')} 
            className='cursor-pointer text-blue-600'
          >
            Login Here
          </p>
        )}

      </div>

      {/* Button */}
      <button className='bg-black text-white font-light px-8 py-2 mt-4'>
        {currentState === 'Login' ? 'Sign In' : 'Sign Up'}
      </button>

    </form>
  )
}

export default Login