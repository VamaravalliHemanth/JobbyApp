import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {BsSearch} from 'react-icons/bs'
import Header from '../Header'
import JobItem from '../JobItem'
import UserProfile from '../UserProfile'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  fail: 'FAILURE',
}

class Jobs extends Component {
  state = {
    jobsList: [],
    apiStatus: apiStatusConstants.initial,
    selectedEmploymentTypes: [],
    selectedSalary: '',
    searchInput: '',
  }

  componentDidMount() {
    this.getJobs()
  }

  getJobs = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const {selectedEmploymentTypes, selectedSalary, searchInput} = this.state
    const employmentTypesQuery = selectedEmploymentTypes.join(',')
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentTypesQuery}&minimum_package=${selectedSalary}&search=${searchInput}`

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const {jobs} = data
      const formattedJobsList = jobs.map(job => ({
        id: job.id,
        title: job.title,
        rating: job.rating,
        companyLogoUrl: job.company_logo_url,
        location: job.location,
        employmentType: job.employment_type,
        packagePerAnnum: job.package_per_annum,
        jobDescription: job.job_description,
      }))
      this.setState({
        apiStatus: apiStatusConstants.success,
        jobsList: formattedJobsList,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.fail})
    }
  }

  onChangeEmploymentType = event => {
    const {value, checked} = event.target
    this.setState(prevState => {
      const updated = checked
        ? [...prevState.selectedEmploymentTypes, value]
        : prevState.selectedEmploymentTypes.filter(item => item !== value)
      return {selectedEmploymentTypes: updated}
    }, this.getJobs)
  }

  onChangeSalary = event => {
    this.setState({selectedSalary: event.target.value}, this.getJobs)
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearch = () => {
    this.getJobs()
  }

  renderEmployementDetails = () => {
    const {employmentTypesList} = this.props
    const {selectedEmploymentTypes} = this.state

    return (
      <div className='border-top mt-3'>
        <h5 className='text-white my-3'>Type of Employment</h5>
        <ul className='list-unstyled border-bottom my-3'>
          {employmentTypesList.map(each => {
            const inputId = `emp-${each.employmentTypeId}`
            const isChecked = selectedEmploymentTypes.includes(
              each.employmentTypeId,
            )
            return (
              <li key={each.employmentTypeId} className='pb-2'>
                <input
                  className='form-check-input'
                  type='checkbox'
                  id={inputId}
                  value={each.employmentTypeId}
                  checked={isChecked}
                  onChange={this.onChangeEmploymentType}
                />
                <label
                  htmlFor={inputId}
                  className='form-check-label ms-2 text-white'
                >
                  {each.label}
                </label>
              </li>
            )
          })}
        </ul>
      </div>
    )
  }

  renderSalaryRangeDetails = () => {
    const {salaryRangesList} = this.props
    const {selectedSalary} = this.state

    return (
      <div>
        <h5 className='text-white my-3'>Salary Range</h5>
        <ul className='list-unstyled my-3'>
          {salaryRangesList.map(each => {
            const inputId = `salary-${each.salaryRangeId}`
            return (
              <li key={each.salaryRangeId} className='pb-2'>
                <input
                  className='form-check-input'
                  type='radio'
                  id={inputId}
                  name='salary'
                  value={each.salaryRangeId}
                  checked={selectedSalary === each.salaryRangeId}
                  onChange={this.onChangeSalary}
                />
                <label
                  htmlFor={inputId}
                  className='form-check-label ms-2 text-white'
                >
                  {each.label}
                </label>
              </li>
            )
          })}
        </ul>
      </div>
    )
  }

  renderLoader = () => (
    <div className='d-flex justify-content-center my-5' data-testid='loader'>
      <Loader type='ThreeDots' color='#ffffff' height='50' width='50' />
    </div>
  )

  renderFailure = () => (
    <div className='d-flex flex-column align-items-center text-white my-5'>
      <img
        src='https://assets.ccbp.in/frontend/react-js/failure-img.png'
        alt='failure view'
        className='w-50 mb-3'
      />
      <h4>Oops! Something Went Wrong</h4>
      <p>We cannot seem to find the page you are looking for</p>
      <button type='button' className='btn btn-primary' onClick={this.getJobs}>
        Retry
      </button>
    </div>
  )

  renderSuccess = () => {
    const {jobsList} = this.state

    if (jobsList.length === 0) {
      return (
        <div className='d-flex flex-column align-items-center text-white my-5'>
          <img
            src='https://assets.ccbp.in/frontend/react-js/no-jobs-img.png'
            alt='no jobs'
            className='w-50 mb-3'
          />
          <h4>No Jobs Found</h4>
          <p>We could not find any jobs. Try other filters.</p>
        </div>
      )
    }

    return (
      <ul className='list-unstyled'>
        {jobsList.map(job => (
          <JobItem key={job.id} jobDetails={job} />
        ))}
      </ul>
    )
  }

  renderElements = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      case apiStatusConstants.fail:
        return this.renderFailure()
      case apiStatusConstants.success:
        return this.renderSuccess()
      default:
        return null
    }
  }

  render() {
    const {searchInput} = this.state

    return (
      <div className='bg-black text-white min-vh-100'>
        <Header />
        <div className='container-fluid py-4'>
          <div className='row'>
            <div className='col-12 col-lg-3 mb-4'>
              <UserProfile />
              {this.renderEmployementDetails()}
              {this.renderSalaryRangeDetails()}
            </div>

            <div className='col-12 col-lg-9'>
              <div className='input-group mb-4'>
                <input
                  type='search'
                  className='search-bar'
                  placeholder='Search'
                  value={searchInput}
                  onChange={this.onChangeSearchInput}
                />
                <button
                  type='button'
                  className='btn btn-outline-secondary'
                  onClick={this.onClickSearch}
                  data-testid='searchButton'
                >
                  <BsSearch />
                </button>
              </div>
              {this.renderElements()}
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Jobs
