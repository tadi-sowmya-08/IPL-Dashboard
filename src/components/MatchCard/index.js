// Write your code here
import {Component} from 'react'

import './index.css'

class MatchCard extends Component {
  render() {
    const {recentMatchDetails} = this.props
    const {competingTeamLogo, competingTeam, matchStatus} = recentMatchDetails
    const {result} = recentMatchDetails
    const classResult = matchStatus === 'Won' ? 'won' : 'lose'
    return (
      <li>
        <div className="recentMatchContainer">
          <img
            src={competingTeamLogo}
            alt={`competing team ${competingTeam}`}
            className="img-recent"
          />
          <p>{competingTeam}</p>
          <p>{result}</p>
          <p className={classResult}>{matchStatus}</p>
        </div>
      </li>
    )
  }
}
export default MatchCard
