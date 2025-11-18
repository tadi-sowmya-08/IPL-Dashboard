// Write your code here
import {Component} from 'react'

import Loader from 'react-loader-spinner'

import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import LatestMatch from '../LatestMatch'

import MatchCard from '../MatchCard'

import './index.css'

const teamBgColors = {
  RCB: 'rcb-bg',
  KKR: 'kkr-bg',
  KXP: 'kxp-bg',
  CSK: 'csk-bg',
  RR: 'rr-bg',
  MI: 'mi-bg',
  SH: 'srh-bg',
  DC: 'dc-bg',
}

class TeamMatches extends Component {
  state = {team: {}, latestMatch: {}, recentMatchesList: [], isLoading: true}

  componentDidMount() {
    this.getEachTeamDetails()
  }

  getEachTeamDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    const updateObject = {
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: data.latest_match_details,
      recentMatches: data.recent_matches,
    }
    const {latestMatchDetails, recentMatches} = updateObject
    const updateLatestMatch = {
      competingTeam: latestMatchDetails.competing_team,
      competingTeamLogo: latestMatchDetails.competing_team_logo,
      date: latestMatchDetails.date,
      firstInnings: latestMatchDetails.first_innings,
      id: latestMatchDetails.id,
      manOfTheMatch: latestMatchDetails.man_of_the_match,
      matchStatus: latestMatchDetails.match_status,
      result: latestMatchDetails.result,
      secondInnings: latestMatchDetails.second_innings,
      umpires: latestMatchDetails.umpires,
      venue: latestMatchDetails.venue,
    }
    const updateList = recentMatches.map(eachItem => ({
      competingTeam: eachItem.competing_team,
      competingTeamLogo: eachItem.competing_team_logo,
      date: eachItem.date,
      firstInnings: eachItem.first_innings,
      id: eachItem.id,
      manOfTheMatch: eachItem.man_of_the_match,
      matchStatus: eachItem.match_status,
      result: eachItem.result,
      secondInnings: eachItem.second_innings,
      umpires: eachItem.umpires,
      venue: eachItem.venue,
    }))
    this.setState({
      team: updateObject,
      latestMatch: updateLatestMatch,
      recentMatchesList: updateList,
      isLoading: false,
      teamId: id,
    })
  }

  render() {
    const {team, latestMatch, recentMatchesList, isLoading, teamId} = this.state
    const {teamBannerUrl} = team
    const bgClass = teamBgColors[teamId] || ''

    return (
      <div>
        {isLoading ? (
          <div data-testid="loader">
            {' '}
            <Loader type="Oval" color="#ffffff" height={50} width={50} />{' '}
          </div>
        ) : (
          <div className={`teamEach ${bgClass}`}>
            <img
              src={teamBannerUrl}
              className="banner-size"
              alt="team banner"
            />
            <h1>Latest Matches</h1>
            <LatestMatch
              latestMatchDetails={latestMatch}
              key={latestMatch.id}
            />
            <ul className="ulData">
              {recentMatchesList.map(eachItem => (
                <MatchCard recentMatchDetails={eachItem} key={eachItem.id} />
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}
export default TeamMatches
