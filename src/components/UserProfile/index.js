import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  fail: 'FAILURE',
}

class UserProfile extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    userProfileData: {},
  }

  componentDidMount() {
    this.getUserProfile()
  }

  getUserProfile = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const apiUrl = 'https://apis.ccbp.in/profile'
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const formattedData = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }
      console.log(formattedData)
      this.setState({
        apiStatus: apiStatusConstants.success,
        userProfileData: formattedData,
      })
    } else {
      console.log('fail', response)
      this.setState({apiStatus: apiStatusConstants.fail})
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailure = () => (
    <button type="button" className="btn btn-primary">
      Retry
    </button>
  )

  renderSuccess = () => {
    const {userProfileData} = this.state
    const {name, profileImageUrl, shortBio} = userProfileData
    return (
      <div className="details-container p-4 rounded d-flex flex-column text-black">
        <img src={profileImageUrl} alt="profile" className="w-25" />
        <h1>{name}</h1>
        <p>{shortBio}</p>
      </div>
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
    return (
      <div className="profile-container min-vh-30">{this.renderElements()}</div>
    )
  }
}

export default UserProfile
