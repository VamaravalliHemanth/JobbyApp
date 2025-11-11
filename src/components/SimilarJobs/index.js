import {BsStar, BsBriefcase, BsGeoAlt} from 'react-icons/bs'
import './index.css'

const SimilarJobs = ({job}) => {
  const {
    title,
    companyLogoUrl,
    rating,
    location,
    employmentType,
    jobDescription,
  } = job

  return (
    <div className="bg-dark text-white p-3 rounded h-100">
      <div className="d-flex align-items-center mb-3">
        <img
          src={companyLogoUrl}
          alt="similar job company logo"
          style={{width: '50px'}}
          className="me-3"
        />
        <div>
          <h5>{title}</h5>
          <p className="m-0">
            <BsStar className="text-warning me-2" />
            {rating}
          </p>
        </div>
      </div>
      <p>
        <strong>Description:</strong> {jobDescription}
      </p>
      <p>
        <BsGeoAlt className="me-2" />
        {location}
      </p>
      <p>
        <BsBriefcase className="me-2" />
        {employmentType}
      </p>
    </div>
  )
}

export default SimilarJobs
