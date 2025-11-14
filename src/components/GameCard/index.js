import {useTheme} from '../../context/NxtwatchContext'
import {
  GameListItem,
  ThumbnailImg,
  Title,
  Linked,
  Span,
} from './styledComponent'

const GameCard = props => {
  const {gameCardDetails} = props
  const {thumbnailUrl, title, viewCount, id} = gameCardDetails
  const {isDark} = useTheme()

  const getVideoPath = `/videos/${id}`

  return (
    <Linked to={getVideoPath}>
      <GameListItem>
        <ThumbnailImg src={thumbnailUrl} alt="video thumbnail" />
        <Title isDark={isDark}>{title}</Title>
        <Span isDark={isDark}>{viewCount} Watching Worldwide</Span>
      </GameListItem>
    </Linked>
  )
}

export default GameCard
