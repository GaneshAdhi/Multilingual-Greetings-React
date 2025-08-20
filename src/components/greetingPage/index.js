import './index.css'

import {Component} from 'react'

import ButttonsItem from '../buttons'

const languageGreetingsList = [
  {
    id: 'bfdf40eb-eec9-4a66-a493-752fe689f0d0',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/multilingual_greeting/english-greetings-img.png',
    buttonText: 'English',
    imageAltText: 'english',
  },
  {
    id: '0ceda891-2a0c-49e2-8c62-68e78180bac6',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/multilingual_greeting/tamil-greetings-img.png',
    buttonText: 'Tamil',
    imageAltText: 'tamil',
  },
  {
    id: '89537778-7a46-4c58-988c-0adc931d087c',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/multilingual_greeting/telugu-greetings-img.png',
    buttonText: 'Telugu',
    imageAltText: 'telugu',
  },
]

class GreetingComponent extends Component {
  state = {activeButtonId: languageGreetingsList[0]}

  changeGreetingDetail = updateActiveObj => {
    this.setState({activeButtonId: updateActiveObj})
  }

  render() {
    const {activeButtonId} = this.state
    const {id, imageUrl, imageAltText} = activeButtonId
    return (
      <div className="main-container">
        <h1 className="main-heading">Multilingual Greetings</h1>
        <ul className="list-container">
          {languageGreetingsList.map(each => (
            <ButttonsItem
              isActive={each.id === id}
              changeDetail={this.changeGreetingDetail}
              key={each.id}
              buttonDetail={each}
            />
          ))}
        </ul>
        <img className="img-style" alt={imageAltText} src={imageUrl} />
      </div>
    )
  }
}

export default GreetingComponent
