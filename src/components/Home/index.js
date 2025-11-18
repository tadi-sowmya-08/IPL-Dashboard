// Write your code here
import {Component} from 'react'

import {Link} from 'react-router-dom'

import Loader from 'react-loader-spinner'

import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import TeamCard from '../TeamCard'

import './index.css'

class Home extends Component {
  state = {teamsList: [], isLoader: true}

  componentDidMount() {
    this.getIplTeams()
  }

  getIplTeams = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()
    const listOfTeams = data.teams
    const updateListofTeams = listOfTeams.map(eachItem => ({
      name: eachItem.name,
      id: eachItem.id,
      teamImageUrl: eachItem.team_image_url,
    }))
    this.setState({teamsList: updateListofTeams, isLoader: false})
  }

  render() {
    const {teamsList, isLoader} = this.state
    return (
      <Link to="/">
        <div className="bg-container">
          {isLoader ? (
            <div data-testid="loader">
              <Loader type="Oval" color="#ffffff" height={50} width={50} />
            </div>
          ) : (
            <div className="iplCon">
              <div className="iplDashboard">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
                  alt="ipl logo"
                  className="ipl-logo"
                />
                <h1>IPL Dashboard</h1>
              </div>
              <ul className="ulContainer">
                {teamsList.map(eachItem => (
                  <TeamCard teamDetails={eachItem} key={eachItem.id} />
                ))}
              </ul>
            </div>
          )}
        </div>
      </Link>
    )
  }
}
export default Home
