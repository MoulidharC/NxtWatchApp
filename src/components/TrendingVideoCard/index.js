import {formatDistanceToNow} from 'date-fns'
import {useTheme} from '../../context/NxtwatchContext'
import {
  VideoItem,
  Thumbnail,
  VideoDetails,
  Title,
  Description,
  Span,
  LinkTag,
} from './styledComponents'

const TrendingVideoCard = props => {
  const {isDark} = useTheme()
  const {videoDetails} = props
  const {id, channel, publishedAt, thumbnailUrl, title, viewCount} =
    videoDetails
  const getVideoDetailsUrl = `/videos/${id}`
  const {name} = channel
  const publishedDate = formatDistanceToNow(new Date(publishedAt))

  return (
    <LinkTag to={getVideoDetailsUrl}>
      <VideoItem>
        <Thumbnail src={thumbnailUrl} alt="video thumbnail" />
        <VideoDetails>
          <Title isDark={isDark}>{title}</Title>
          <Description isDark={isDark}>{name}</Description>
          <Span isDark={isDark}>{viewCount}</Span>
          <Span isDark={isDark}>.{publishedDate}</Span>
        </VideoDetails>
      </VideoItem>
    </LinkTag>
  )
}

export default TrendingVideoCard
