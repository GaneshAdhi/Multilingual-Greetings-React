import './index.css'

const ButttonsItem = props => {
  const {buttonDetail, changeDetail, isActive} = props
  const {id, imageUrl, buttonText, imageAltText} = buttonDetail
  const styleBtn = isActive ? 'active-btn' : 'btn-style'

  const changeActiveObj = () => {
    const updateActiveObj = {id, imageUrl, imageAltText}
    changeDetail(updateActiveObj)
  }

  return (
    <li className="list-item">
      <button onClick={changeActiveObj} className={styleBtn} type="button">
        {buttonText}
      </button>
    </li>
  )
}

export default ButttonsItem
