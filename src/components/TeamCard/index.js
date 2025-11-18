// Write your code here
import {Component} from 'react'

import {Link} from 'react-router-dom'

import './index.css'

class TeamCard extends Component {
  render() {
    const {teamDetails} = this.props
    const {id, teamImageUrl, name} = teamDetails
    return (
      <Link to={`/team-matches/${id}`}>
        <li>
          <div className="teamContainer">
            <img src={teamImageUrl} alt={name} className="teamImage" />
            <p>{name}</p>
          </div>
        </li>
      </Link>
    )
  }
}
export default TeamCard
