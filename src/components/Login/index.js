import {Component} from 'react'

import {Redirect} from 'react-router-dom'

import Cookies from 'js-cookie'

import './index.css'

class Login extends Component {
  state = {username: '', password: '', errMsg: ''}

  onChangeUserInput = event => {
    this.setState({username: event.target.value})
  }

  onChangePasswordInput = event => {
    this.setState({password: event.target.value})
  }

  onLoginFormSubmitted = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const api = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(api, options)
    console.log(response)
    if (response.ok === true) {
      const data = await response.json()
      console.log(data)
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      this.setState({username: '', password: '', errMsg: ''})
      const {history} = this.props
      history.replace('/')
    } else {
      const data = await response.json()
      const msg = `*${data.error_msg}`
      this.setState({errMsg: msg, username: '', password: ''})
    }
  }

  render() {
    const {username, password, errMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="login-container">
        <div className="login-card">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="website-logo"
          />
          <form className="form-container" onSubmit={this.onLoginFormSubmitted}>
            <div>
              <label htmlFor="username" className="user-name-label">
                USERNAME
              </label>
              <br />
              <input
                type="text"
                id="username"
                className="username-input"
                placeholder="Username"
                value={username}
                onChange={this.onChangeUserInput}
              />
            </div>
            <div className="password-container">
              <label htmlFor="password" className="password-label">
                PASSWORD
              </label>
              <br />
              <input
                type="password"
                id="password"
                className="password-input"
                value={password}
                onChange={this.onChangePasswordInput}
                placeholder="Password"
              />
            </div>
            <button type="submit" className="login-btn">
              Login
            </button>
            <p className="err-msg">{errMsg}</p>
          </form>
        </div>
      </div>
    )
  }
}

export default Login
