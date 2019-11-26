import React, {useState} from 'react';

import Input from 'components/Input';

import logo from 'assets/images/logo.png';
import {MenuProps} from "../../components/Common/Menu";

const Login : React.FC<{onLogin:{( username: string, password: string ):void}}> = props =>{
    document.body.classList.add('gray-bg');
    const onLogin = props.onLogin;
    const [userName, setUserName] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const errors = false;
  return (
      <div className="middle-box text-center loginscreen animated fadeInDown">
          <div>
              <div>

                  <img src={logo} style={{opacity: "0.2",width: "250px"}} alt="" />

              </div>
              <h3>Login</h3>
              <p>Please Enter your phone number
              </p>
              <p>Login in. To see it in action.</p>
                  <div className="form-group">
                      @include('components.fields.mobile._field_input')
                  </div>
              <div className="form-group">
                  <input id="input" type="input"
                         className={"form-control" + (errors ? "is-invalid" : '')}
                         placeholder="Username" required={true} name="password"
                         autoComplete="current-password"
                         onChange={e=>setUserName(e.target.value)}
                  />

                  {/*@error('password')*/}
                  {/*<span className="invalid-feedback" role="notification">*/}
                  {/*                      <strong>message</strong>*/}
                  {/*                  </span>*/}
                  {/*@enderror*/}
              </div>
                  <div className="form-group">
                      <input id="password" type="password"
                             className={"form-control" + (errors ? "is-invalid" : '')}
                             placeholder="Password" required={true} name="password"
                             autoComplete="current-password"
                             onChange={e=>setPassword(e.target.value)}
                      />

                          {/*@error('password')*/}
                          <span className="invalid-feedback" role="notification">
                                        <strong>message</strong>
                                    </span>
                          {/*@enderror*/}
                  </div>

                  <div className="form-group ">
                      <div className="i-checks">
                          <input className="form-check-input" type="checkbox" name="remember" id="remember"
                                 // onChange={e=>setPassword(e.target.value)}
                          />
                              <label className="form-check-label p-b" htmlFor="remember">
                                  Remember Me
                              </label>
                      </div>
                  </div>


                  <button type="submit" className="btn btn-primary block full-width m-b" onClick={e=>onLogin(userName,password)}>Login</button>

                  {/*@if (Route::has('password.request'))*/}
                  {/*<a href="{{ route('password.request') }}">*/}
                  {/*    <small>{{__('Forgot Your Password?')}}</small>*/}
                  {/*</a>*/}
                  {/*@endif*/}


                  {/*@if (Route::has('register'))*/}
                  {/*<p className="text-muted text-center">*/}
                  {/*    <small>Do not have an account?</small>*/}
                  {/*</p>*/}
                  {/*<a className="btn btn-sm btn-white btn-block" title="{{ __('Register') }}"*/}
                  {/*   href="{{ route('register') }}">{{__('Create an account')}}</a>*/}
                  {/*@endif*/}

              <p className="m-t">
                  <small>Back office, Baman Shop' &copy; 2019</small>
              </p>
          </div>
      </div>
  );
}

export default Login;
