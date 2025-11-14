import {withRouter} from 'react-router-dom'
import {formatDistanceToNow} from 'date-fns'
import {useTheme} from '../../context/NxtwatchContext'

import {
  ListItem,
  ThumbnailImg,
  ProfileImg,
  VideoDetailCon,
  DescriptionCon,
  VideoName,
  Title,
  PublishedAt,
  LinkTag,
} from './styledComponents'

const VideoCard = props => {
  const {videosDetails} = props
  const {isDark} = useTheme()
  const {channel, publishedAt, id, thumbnailUrl, title, viewCount} =
    videosDetails
  const getVideoDetailsUrl = `/videos/${id}`

  const {name, profileImageUrl} = channel
  const publishedDate = formatDistanceToNow(new Date(publishedAt))
  return (
    <LinkTag to={getVideoDetailsUrl}>
      <ListItem>
        <ThumbnailImg src={thumbnailUrl} alt="video thumbnail" />
        <VideoDetailCon>
          <ProfileImg src={profileImageUrl} alt="channel logo" />
          <DescriptionCon>
            <Title isDark={isDark}>{title}</Title>
            <VideoName isDark={isDark}>{name}</VideoName>
            <PublishedAt isDark={isDark}>{viewCount}</PublishedAt>
            <PublishedAt isDark={isDark}>.{publishedDate}</PublishedAt>
          </DescriptionCon>
        </VideoDetailCon>
      </ListItem>
    </LinkTag>
  )
}

export default withRouter(VideoCard)
