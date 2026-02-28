import {Component} from 'react'

import Loader from 'react-loader-spinner'

import {Link} from 'react-router-dom'

import {GiRoundStar} from 'react-icons/gi'

import Cookies from 'js-cookie'

import './index.css'

class JobItem extends Component {
  state = {jobDetails: {}, similarJobs: [], isLoading: true, isError: false}

  componentDidMount() {
    this.retrieveSpecificCompany()
  }

  retrieveSpecificCompany = async () => {
    const jwtToken = Cookies.get('jwt_token')
    console.log(this.props)
    const {match} = this.props
    const {params} = match
    const {id} = params
    console.log(id)
    const url = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    console.log('job items: ', response)
    if (response.ok === true) {
      const data = await response.json()
      console.log(data)
      console.log(data.job_details)

      const demo = each => ({
        description: each.description,
        imageUrl: each.image_url,
      })

      const demo1 = each => ({
        imageUrl: each.image_url,
        name: each.name,
      })

      const updatedformat = each => ({
        companyLogoUrl: each.company_logo_url,
        companyWebsiteUrl: each.company_website_url,
        employmentType: each.employment_type,
        id: each.id,
        jobDescription: each.job_description,
        lifeAtCompany: demo(each.life_at_company),
        location: each.location,
        packagePerAnnum: each.package_per_annum,
        rating: each.rating,
        skills: each.skills.map(eachSkill => demo1(eachSkill)),
        title: each.title,
      })
      const result = updatedformat(data.job_details)

      const demo2 = each => ({
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        id: each.id,
        jobDescription: each.job_description,
        location: each.location,
        rating: each.rating,
        title: each.title,
      })

      const result2 = data.similar_jobs.map(each => demo2(each))
      this.setState({
        jobDetails: result,
        similarJobs: result2,
        isLoading: false,
      })
    } else {
      this.setState({isLoading: false, isError: true})
    }
  }

  renderLoaderView() {
    return (
      <div className="loader-container" data-testid="loader">
        <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
      </div>
    )
  }

  renderFailureView = () => (
    <>
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1 className="jobs">Oops! Something Went Wrong</h1>
      <p className="jobs">
        We cannot seem to find the page you are looking for
      </p>
      <button
        type="submit"
        className="logout"
        onClick={this.retrieveSpecificCompany}
      >
        Retry
      </button>
    </>
  )

  render() {
    const {similarJobs, jobDetails, isLoading, isError} = this.state
    if (isLoading) {
      return this.renderLoaderView()
    }
    if (isError) {
      return this.renderFailureView()
    }
    const {
      companyLogoUrl = '',
      companyWebsiteUrl = '',
      employmentType = '',
      id = '',
      jobDescription = '',
      lifeAtCompany = {},
      location = '',
      packagePerAnnum = '',
      rating = '',
      skills = [],
      title = '',
    } = jobDetails
    const {description = '', imageUrl = ''} = lifeAtCompany
    console.log(skills)
    const onClickedLogout = () => {
      const {history} = this.props
      Cookies.remove('jwt_token')
      history.replace('/login')
    }

    return (
      <div className="job-item-container">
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

        <div className="display-joblist-container">
          <div className="job-card-container-1" key={id}>
            <div className="company-container">
              <img
                src={companyLogoUrl}
                alt="job details company logo"
                className="company-image"
              />
              <div className="company-details-container">
                <h1 className="company-name">{title}</h1>
                <div className="star-rating">
                  <GiRoundStar className="star-style" />
                  <p className="company-rating">{rating}</p>
                </div>
              </div>
            </div>

            <div className="star-rating-4">
              <div className="star-rating">
                <div className="star-rating-2">
                  <GiRoundStar className="star-style" />
                  <p className="company-rating">{location}</p>
                </div>
                <div className="star-rating-2">
                  <GiRoundStar className="star-style" />
                  <p className="company-rating">{employmentType}</p>
                </div>
              </div>
              <p className="package-detalis">{packagePerAnnum}</p>
            </div>

            <div>
              <hr className="line-break-3" />
            </div>

            <div className="description-container">
              <div className="description-special-case">
                <h1 className="description-title">Description</h1>
                <a
                  href={companyWebsiteUrl}
                  target="_blank"
                  className="visit-href"
                  rel="noreferrer"
                >
                  Visit
                </a>
              </div>
              <p className="description-para1">{jobDescription}</p>
            </div>
            <h1 className="skills-title">Skills</h1>
            <ul className="skills-container">
              {skills.map(each => (
                <li className="skills-card-container" key={each.name}>
                  <img
                    src={each.imageUrl}
                    alt={each.name}
                    className="skills-card-images"
                  />
                  <h1 className="skill-name">{each.name}</h1>
                </li>
              ))}
            </ul>
            <div className="company-life-skills-container">
              <div>
                <h1 className="life-skills-title">Life at Company</h1>
                <p className="company-skill-description">{description}</p>
              </div>
              <img
                src={imageUrl}
                alt="life at company"
                className="company-life-img"
              />
            </div>
          </div>
          <h1 className="similar-jobs-title">Similar Jobs</h1>
          <ul className="similar-jobs-container">
            {similarJobs.map(each => (
              <li className="job-card-container-2" key={each.id}>
                <div className="company-container">
                  <img
                    src={each.companyLogoUrl}
                    alt="similar job company logo"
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
                      <p className="company-rating">{each.employmentType}</p>
                    </div>
                  </div>
                  <h1 className="package-detalis">{each.packagePerAnnum}</h1>
                </div>

                <div>
                  <hr className="line-break-2" />
                </div>

                <div className="description-container">
                  <h1 className="description-title">Description</h1>
                  <p className="description-para-2">{each.jobDescription}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }
}
export default JobItem
