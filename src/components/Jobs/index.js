import {Component} from 'react'

import {BsSearch} from 'react-icons/bs'

import {GiRoundStar} from 'react-icons/gi'

import Loader from 'react-loader-spinner'

import {Link} from 'react-router-dom'

import Cookies from 'js-cookie'

import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

class Jobs extends Component {
  state = {
    profileDetails: {},
    jobDetails: [],
    empCheckList: [],
    packageCheckList: '',
    searchInput: '',
    validInput: '',
    apiStatus: 'loading',
    profileApiStatus: 'loading',
    isLoaded: true,
  }

  componentDidMount() {
    this.getProfileDetails()
    this.getJob()
  }

  getJob = async () => {
    const {empCheckList, packageCheckList, searchInput} = this.state
    const joinedData = empCheckList.join(',')
    const jobsUrl = `https://apis.ccbp.in/jobs?employment_type=${joinedData}&minimum_package=${packageCheckList}&search=${searchInput}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(jobsUrl, options)
    if (response.ok === true) {
      const jobData = await response.json()
      console.log(jobData)
      const updateJobData = jobData.jobs.map(each => ({
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        id: each.id,
        jobDescription: each.job_description,
        location: each.location,
        packagePerAnnum: each.package_per_annum,
        rating: each.rating,
        title: each.title,
      }))
      console.log(updateJobData)
      this.setState({
        jobDetails: updateJobData,
        apiStatus: updateJobData.length > 0 ? 'success' : 'failure',
      })
    } else {
      this.setState({apiStatus: 'failure'})
    }
  }

  getProfileDetails = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/profile'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    console.log(response)
    if (response.ok === true) {
      const data = await response.json()
      const updatedData = each => ({
        name: each.name,
        profileImageUrl: each.profile_image_url,
        shortBio: each.short_bio,
      })
      const result = updatedData(data.profile_details)
      this.setState({
        profileDetails: result,
        isLoaded: false,
        profileApiStatus: 'success',
      })
    } else {
      this.setState({profileApiStatus: 'failure', isLoaded: false})
    }
  }

  renderProfileFailureView = () => (
    <div className="profile-failure-container">
      <button type="button" onClick={this.getProfileDetails}>
        Retry
      </button>
    </div>
  )

  onChangeSearchInput = event => {
    this.setState({validInput: event.target.value})
  }

  onClickedButton = () => {
    const {validInput} = this.state
    this.setState({searchInput: validInput}, this.getJob)
  }

  empTypeCheckBoxClicked = event => {
    const {empCheckList} = this.state
    if (!(event.target.id in empCheckList) && event.target.checked) {
      this.setState(
        prev => ({
          empCheckList: [...prev.empCheckList, event.target.id],
        }),
        this.getJob,
      )
    } else {
      const result = empCheckList.filter(each => each !== event.target.id)
      this.setState({empCheckList: result}, this.getJob)
    }
  }

  salaryRangeCheckBoxClicked = event => {
    const {packageCheckList} = this.state
    this.setState(
      prev => ({
        packageCheckList: event.target.id,
      }),
      this.getJob,
    )
  }

  renderNoJobsView = () => (
    <div className="not-found-container">
      <img
        role="img"
        src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"
        alt="no jobs"
      />
      <h1 className="jobs" role="heading">
        No Jobs Found
      </h1>
      <p className="jobs">We could not find any jobs. Try other filters</p>
    </div>
  )

  renderSuccessView() {
    const {profileDetails, searchInput, validInput} = this.state
    const {jobDetails = [], isLoaded, profileApiStatus} = this.state
    if (jobDetails.length === 0) {
      return this.renderNoJobsView()
    }
    const updatedSearchJobDetails = !searchInput
      ? jobDetails
      : jobDetails.filter(
          each => each.title.toLowerCase() === searchInput.toLowerCase(),
        )

    const {name, profileImageUrl, shortBio} = profileDetails
    const onClickedLogout = () => {
      const {history} = this.props
      Cookies.remove('jwt_token')
      history.replace('/login')
    }

    const onJobCardClick = id => {
      const {history} = this.props
      history.push(`/jobs/${id}`)
    }

    return (
      <div className="job-container">
        <nav className="home-navbar-container">
          <Link to="/" className="link-component-styling">
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
              className="home-website-logo"
            />
          </Link>
          <ul className="list-container">
            <Link to="/" className="link-component-styling">
              <li className="home">Home</li>
            </Link>
            <Link to="/jobs">
              <li className="jobs">Jobs</li>
            </Link>
            <Link to="/profile" className="link-component-styling profile">
              Profile
            </Link>
          </ul>
          <button type="submit" className="logout" onClick={onClickedLogout}>
            Logout
          </button>
        </nav>
        <div className="profile-job-container">
          <div className="profile-container">
            {profileApiStatus === 'loading' && (
              <div className="loader-container" data-testid="loader">
                <Loader
                  type="ThreeDots"
                  color="#ffffff"
                  height="50"
                  width="50"
                />
              </div>
            )}
            {profileApiStatus === 'failure' && this.renderProfileFailureView()}
            {profileApiStatus === 'success' && (
              <div className="profile-img-container">
                <img
                  src={profileImageUrl}
                  alt="profile"
                  className="profile-images"
                />
                <h1 className="profile-name">{name}</h1>
                <p className="profile-bio">{shortBio}</p>
              </div>
            )}

            <div>
              <hr className="line-break" />
              <div className="employement-type-container">
                <h1 className="emp-type-title">Type of Employment</h1>
                <ul>
                  {employmentTypesList.map(each => (
                    <li
                      className="emp-checkbox-container"
                      key={each.employmentTypeId}
                    >
                      <input
                        type="checkbox"
                        id={each.employmentTypeId}
                        onChange={this.empTypeCheckBoxClicked}
                      />
                      <label
                        htmlFor={each.employmentTypeId}
                        className="emp-type-label"
                      >
                        {each.label}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <hr className="line-break" />
              <div className="employement-type-container">
                <h1 className="emp-type-title">Salary Range</h1>
                <ul>
                  {salaryRangesList.map(each => (
                    <li
                      className="emp-checkbox-container"
                      key={each.salaryRangeId}
                    >
                      <input
                        type="radio"
                        id={each.salaryRangeId}
                        onChange={this.salaryRangeCheckBoxClicked}
                      />
                      <label
                        htmlFor={each.salaryRangeId}
                        className="emp-type-label"
                      >
                        {each.label}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="job-portal-container">
            <div>
              <input
                type="search"
                className="input-search-style"
                placeholder="Search"
                value={validInput}
                onChange={this.onChangeSearchInput}
                aria-label="job search"
                role="searchbox"
                data-testid="searchInput"
              />
              <button
                type="button"
                className="search-icon-btn"
                data-testid="searchButton"
                onClick={this.onClickedButton}
              >
                <BsSearch className="search-icon" />
              </button>
            </div>

            <ul className="display-joblist-container">
              {updatedSearchJobDetails.map(each => (
                <li onClick={() => onJobCardClick(each.id)} key={each.id}>
                  <div className="job-card-container">
                    <div className="company-container">
                      <img
                        src={each.companyLogoUrl}
                        alt="company logo"
                        className="company-image"
                      />
                      <div className="company-details-container">
                        <h1 className="company-name">{each.title}</h1>
                        <div className="star-rating">
                          <GiRoundStar className="star-style" />
                          <p className="company-rating">{each.rating}</p>
                        </div>
                      </div>
                    </div>

                    <div className="star-rating-3">
                      <div className="star-rating">
                        <div className="star-rating-2">
                          <GiRoundStar className="star-style" />
                          <p className="company-rating">{each.location}</p>
                        </div>
                        <div className="star-rating-2">
                          <GiRoundStar className="star-style" />
                          <p className="company-rating">
                            {each.employmentType}
                          </p>
                        </div>
                      </div>
                      <h1 className="package-detalis">
                        {each.packagePerAnnum}
                      </h1>
                    </div>

                    <div>
                      <hr className="line-break-2" />
                    </div>

                    <div className="description-container">
                      <h1 className="description-title">Description</h1>
                      <p className="description-para">{each.jobDescription}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }

  renderFailureView() {
    const {profileDetails, validInput} = this.state

    const {name, profileImageUrl, shortBio} = profileDetails
    const onClickedLogout = () => {
      const {history} = this.props
      Cookies.remove('jwt_token')
      history.replace('/login')
    }

    return (
      <div className="job-container">
        <nav className="home-navbar-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="home-website-logo"
          />
          <ul className="list-container">
            <Link to="/" className="link-component-styling">
              <li className="home">Home</li>
            </Link>
            <Link to="/jobs">
              <li className="jobs">Jobs</li>
            </Link>
          </ul>
          <button type="submit" className="logout" onClick={onClickedLogout}>
            Logout
          </button>
        </nav>
        <div className="profile-job-container">
          <div className="profile-container">
            <div className="profile-img-container">
              <img
                src={profileImageUrl}
                alt="profile"
                className="profile-images"
              />
              <h1 className="profile-name">{name}</h1>
              <p className="profile-bio">{shortBio}</p>
            </div>
            <div>
              <hr className="line-break" />
              <div className="employement-type-container">
                <h1 className="emp-type-title">Type of Employement</h1>
                <ul>
                  {employmentTypesList.map(each => (
                    <li
                      className="emp-checkbox-container"
                      key={each.employmentTypeId}
                    >
                      <input
                        type="checkbox"
                        id={each.employmentTypeId}
                        onChange={this.empTypeCheckBoxClicked}
                      />
                      <label
                        htmlFor={each.employmentTypeId}
                        className="emp-type-label"
                      >
                        {each.label}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <hr className="line-break" />
              <div className="employement-type-container">
                <h1 className="emp-type-title">Salary Range</h1>
                <ul>
                  {salaryRangesList.map(each => (
                    <li
                      className="emp-checkbox-container"
                      key={each.salaryRangeId}
                    >
                      <input
                        type="radio"
                        id={each.salaryRangeId}
                        onChange={this.salaryRangeCheckBoxClicked}
                      />
                      <label
                        htmlFor={each.salaryRangeId}
                        className="emp-type-label"
                      >
                        {each.label}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="job-portal-container">
            <div>
              <input
                type="search"
                className="input-search-style"
                placeholder="Search"
                value={validInput}
                onChange={this.onChangeSearchInput}
                aria-label="job search"
                data-testid="searchInput"
                role="searchbox"
              />
              <button
                type="button"
                className="search-icon-btn"
                data-testid="searchButton"
                onClick={this.onClickedButton}
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
          </div>

          <div className="not-found-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
              alt="failure view"
            />
            <h1 className="jobs">Oops! Something Went Wrong</h1>
            <p className="jobs">
              We cannot seem to find the page you are looking for
            </p>
            <button type="submit" className="logout" onClick={this.getJob}>
              Retry
            </button>
          </div>
        </div>
      </div>
    )
  }

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  render() {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case 'success':
        return this.renderSuccessView()
      case 'failure':
        return this.renderFailureView()
      case 'loading':
        return this.renderLoaderView()
      default:
        return null
    }
  }
}

export default Jobs
