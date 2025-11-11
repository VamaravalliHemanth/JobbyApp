import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    errorMsg: '',
    isLoggedIn: false,
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state

    const userDetails = {username, password}
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch('https://apis.ccbp.in/login', options)
    const data = await response.json()

    if (response.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      this.setState({isLoggedIn: true})
    } else {
      this.setState({errorMsg: data.error_msg})
    }
  }

  render() {
    const {username, password, errorMsg, isLoggedIn} = this.state

    const token = Cookies.get('jwt_token')
    if (token || isLoggedIn) {
      return <Redirect to="/" />
    }

    return (
      <div className="d-flex justify-content-center align-items-center bg-black min-vh-100">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-11 col-sm-8 col-md-6 col-lg-4 bg-dark p-5 rounded shadow">
              <div className="text-center mb-4">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
                  className="img-fluid w-50"
                  alt="website logo"
                />
              </div>
              <form onSubmit={this.submitForm}>
                <div className="mb-3">
                  <label htmlFor="username" className="form-label text-white">
                    USERNAME
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="username"
                    placeholder="Username"
                    value={username}
                    onChange={this.onChangeUsername}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label text-white">
                    PASSWORD
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    placeholder="Password"
                    value={password}
                    onChange={this.onChangePassword}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100 mt-3">
                  Login
                </button>
                {errorMsg && <p className="text-danger mt-3">{errorMsg}</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Login
