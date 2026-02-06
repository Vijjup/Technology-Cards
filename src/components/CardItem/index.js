// Write your code here.
import './index.css'

const CardItem = props => {
  const {cardsListItem} = props
  const {title, description, imgUrl, className} = cardsListItem

  return (
    <li className={`${className} card`}>
      <h1 className="list-title">{title}</h1>
      <p className="description">{description}</p>
      <div className="image-container">
        <img src={imgUrl} alt={title} className="image" />
      </div>
    </li>
  )
}

export default CardItem
