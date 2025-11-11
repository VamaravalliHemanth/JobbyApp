import {BsBriefcase, BsGeoAlt, BsStar} from 'react-icons/bs'
import {Link} from 'react-router-dom'
import './index.css'

const JobItem = props => {
  const {jobDetails} = props
  const {
    id,
    companyLogoUrl,
    title,
    rating,
    location,
    employmentType,
    packagePerAnnum,
    jobDescription,
  } = jobDetails

  return (
    <Link to={`/jobs/${id}`} className="text-decoration-none">
      <li className="card bg-dark text-white p-4 rounded mb-4 shadow-sm border border-secondary">
        <div className="d-flex align-items-start mb-3 flex-md-row flex-column">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="me-3 mb-2"
            style={{width: '60px', height: '60px'}}
          />
          <div>
            <h5 className="mb-1">{title}</h5>
            <div className="d-flex align-items-center text-warning">
              <BsStar className="me-1" />
              <p>{rating}</p>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center flex-wrap mb-2 text-light">
          <div className="d-flex align-items-center mb-2 me-4">
            <BsGeoAlt className="me-2" />
            <p>{location}</p>
          </div>
          <div className="d-flex align-items-center mb-2 me-4">
            <BsBriefcase className="me-2" />
            <p>{employmentType}</p>
          </div>
          <div className="fw-bold text-nowrap">{packagePerAnnum}</div>
        </div>

        <hr className="bg-light" />
        <h6 className="text-secondary mb-2">Description</h6>
        <p className="text-light">{jobDescription}</p>
      </li>
    </Link>
  )
}

export default JobItem
