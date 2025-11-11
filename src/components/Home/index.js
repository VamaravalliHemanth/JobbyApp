import {Component} from 'react'
import Header from '../Header'
import './index.css'

class Home extends Component {
  onJobs = () => {
    const {history} = this.props
    history.replace('/jobs')
  }

  renderHomePage = () => (
    <div className="container-fluid home-conatiner bg-black text-white d-flex align-items-center min-vh-100">
      <div className="container">
        <div className="row justify-content-center justify-content-md-start ">
          <div className="col-12 col-md-8 col-lg-6 text-center text-md-start py-5">
            <h1 className="display-4 fw-bold mb-4">
              Find The Job That <br className="d-none d-md-block" />
              Fits Your Life
            </h1>
            <p className="lead mb-4">
              Millions of people are searching for jobs, salary information,
              company reviews. Find the job that fits your abilities and
              potential.
            </p>
            <button
              type="button"
              className="btn btn-info btn-lg"
              onClick={this.onJobs}
            >
              Find Jobs
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  render() {
    return (
      <div>
        <Header />
        {this.renderHomePage()}
      </div>
    )
  }
}

export default Home
