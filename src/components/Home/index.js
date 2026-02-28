import {Component} from 'react'

import {Link} from 'react-router-dom'

import Cookies from 'js-cookie'

import './index.css'

class Home extends Component {
  render() {
    const onClickedLogout = () => {
      const {history} = this.props
      Cookies.remove('jwt_token')
      history.replace('/login')
    }
    return (
      <div className="home-container">
        <nav className="home-navbar-container">
          <Link to="/" className="link-component-styling home">
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
              className="home-website-logo"
            />
          </Link>
          <ul className="list-container">
            <li>
              <Link to="/" className="link-component-styling home">
                Home
              </Link>
            </li>
            <li>
              <Link to="/jobs" className="link-component-styling jobs">
                Jobs
              </Link>
            </li>
            <li>
              <Link to="/profile" className="link-component-styling profile">
                Profile
              </Link>
            </li>
          </ul>
          <button type="submit" className="logout" onClick={onClickedLogout}>
            Logout
          </button>
        </nav>

        <div className="text-container">
          <h1 className="main-job-title">Find the Job That Fits Your Life</h1>
          <p className="main-job-description">
            Millions of people are searching for jobs, salary information,
            company reviews. Find the job that fits your abilities and potential
          </p>
          <Link to="/jobs" className="link-component-styling home">
            <button type="submit" className="find-jobs-btn">
              Find Jobs
            </button>
          </Link>
        </div>
      </div>
    )
  }
}

export default Home
