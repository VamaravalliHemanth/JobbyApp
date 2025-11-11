import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {BsBriefcase, BsGeoAlt, BsStar, BsBoxArrowUpRight} from 'react-icons/bs'
import SimilarJobs from '../SimilarJobs'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  fail: 'FAILURE',
}

class JobItemDetails extends Component {
  state = {
    jobDetails: {},
    skills: [],
    lifeAtCompany: {},
    similarJobs: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {id} = match.params
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const job = data.job_details

      const formattedJob = {
        id: job.id,
        title: job.title,
        rating: job.rating,
        companyLogoUrl: job.company_logo_url,
        companyWebsiteUrl: job.company_website_url,
        location: job.location,
        employmentType: job.employment_type,
        packagePerAnnum: job.package_per_annum,
        jobDescription: job.job_description,
      }

      const skills = job.skills.map(skill => ({
        name: skill.name,
        imageUrl: skill.image_url,
      }))

      const lifeAtCompany = {
        description: job.life_at_company.description,
        imageUrl: job.life_at_company.image_url,
      }

      const similarJobs = data.similar_jobs.map(eachJob => ({
        id: eachJob.id,
        title: eachJob.title,
        rating: eachJob.rating,
        companyLogoUrl: eachJob.company_logo_url,
        location: eachJob.location,
        employmentType: eachJob.employment_type,
        jobDescription: eachJob.job_description,
      }))

      this.setState({
        jobDetails: formattedJob,
        skills,
        lifeAtCompany,
        similarJobs,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.fail})
    }
  }

  renderLoader = () => (
    <div className='text-center my-5' data-testid='loader'>
      <Loader type='ThreeDots' color='#0b69ff' height={50} width={50} />
    </div>
  )

  renderFailure = () => (
    <div className='text-center text-white'>
      <img
        src='https://assets.ccbp.in/frontend/react-js/failure-img.png'
        alt='failure view'
        className='img-fluid mb-3'
      />
      <h4>Oops! Something Went Wrong</h4>
      <p>We cannot seem to find the page you are looking for.</p>
      <button
        type='button'
        className='btn btn-primary'
        onClick={this.getJobDetails}
      >
        Retry
      </button>
    </div>
  )

  renderSuccess = () => {
    const {jobDetails, skills, lifeAtCompany, similarJobs} = this.state
    const {
      title,
      companyLogoUrl,
      rating,
      location,
      employmentType,
      packagePerAnnum,
      jobDescription,
      companyWebsiteUrl,
    } = jobDetails

    return (
      <div className='text-white'>
        <div className='bg-dark p-4 rounded mb-5'>
          <div className='d-flex align-items-center mb-3'>
            <img
              src={companyLogoUrl}
              alt='job details company logo'
              className='me-3'
              style={{width: '50px'}}
            />
            <div>
              <h4>{title}</h4>
              <p className='m-0'>
                <BsStar className='me-2 text-warning' />
                {rating}
              </p>
            </div>
          </div>

          <div className='d-flex justify-content-between flex-wrap mb-3'>
            <div>
              <p>
                <BsGeoAlt className='me-2' />
                {location}
              </p>
              <p>
                <BsBriefcase className='me-2' />
                {employmentType}
              </p>
            </div>
            <p className='fs-5'>{packagePerAnnum}</p>
          </div>

          <hr className='border-light' />

          <div>
            <div className='d-flex justify-content-between align-items-center mb-3'>
              <h5>Description</h5>
              <a
                href={companyWebsiteUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='text-info'
              >
                Visit <BsBoxArrowUpRight />
              </a>
            </div>
            <p>{jobDescription}</p>
          </div>

          <div className='mt-4'>
            <h5>Skills</h5>
            <ul className='list-unstyled row'>
              {skills.map(skill => (
                <li
                  key={skill.name}
                  className='col-6 col-md-4 d-flex align-items-center mb-3'
                >
                  <img
                    src={skill.imageUrl}
                    alt={skill.name}
                    style={{width: '30px'}}
                    className='me-2'
                  />
                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className='mt-4'>
            <h5>Life at Company</h5>
            <div className='d-flex flex-column flex-md-row align-items-center'>
              <p className='me-4'>{lifeAtCompany.description}</p>
              <img
                src={lifeAtCompany.imageUrl}
                alt='life at company'
                className='img-fluid'
                style={{maxWidth: '300px'}}
              />
            </div>
          </div>
        </div>

        <div className='mt-4'>
          <h4 className='mb-4'>Similar Jobs</h4>
          <div className='row'>
            {similarJobs.map(eachjob => (
              <div key={eachjob.id} className='col-md-6 mb-4'>
                <SimilarJobs job={eachjob} />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  renderContent = () => {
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
    return (
      <div className='JobItemDetails-container p-4 bg-black min-vh-100'>
        {this.renderContent()}
      </div>
    )
  }
}

export default JobItemDetails
