import {useEffect, useState, useCallback} from 'react'
import Cookie from 'js-cookie'
import Loader from 'react-loader-spinner'
import {formatDistanceToNow} from 'date-fns'
import FailureView from '../FailureView'
import {usePlayList, useSideBar, useTheme} from '../../context/NxtwatchContext'
import Header from '../Header'
import SideBar from '../SideBar'

import {
  VideoDetailCon,
  VideoContainer,
  VideoDetailBg,
  VideoPlayer,
  VideoName,
  ViewsLikeContainer,
  ViewsContainer,
  LikesAndDislikesContainer,
  Views,
  LikeIcon,
  DisLikeIcon,
  SavedListIcon,
  HorizantalLine,
  ProfileImag,
  Title,
  Subscribers,
  Description,
  ChannelContainer,
  ThumbnailDetailsCon,
  LikeButton,
  LoadingContainer,
  FailureContainer,
} from './styledComponent'

const apiStatusConstants = {
  initial: 'INITIAL',
  in_progress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const VideoItemDetails = props => {
  const [apiResponse, setApiResponse] = useState({
    status: apiStatusConstants.initial,
    data: [],
  })
  const {setPlayList, playList} = usePlayList()
  const {showSideBar} = useSideBar()
  const {isDark} = useTheme()

  const getUpdatedChannel = useCallback(
    channel => ({
      name: channel.name,
      profileImageUrl: channel.profile_image_url,
      subscriberCount: channel.subscriber_count,
    }),
    [],
  )

  const {
    match: {
      params: {id},
    },
  } = props

  const getVideoDetails = useCallback(async () => {
    setApiResponse(prevState => ({
      ...prevState,
      status: apiStatusConstants.in_progress,
    }))

    const token = Cookie.get('jwt_token')
    const videoItemDetailsApiUrl = `https://apis.ccbp.in/videos/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }

    const response = await fetch(videoItemDetailsApiUrl, options)
    if (response.ok === true) {
      const data = await response.json()
      const videoDetails = data.video_details
      const updatedVideoDetails = {
        channel: getUpdatedChannel(videoDetails.channel),
        description: videoDetails.description,
        id: videoDetails.id,
        publishedAt: videoDetails.published_at,
        thumbnailUrl: videoDetails.thumbnail_url,
        title: videoDetails.title,
        viewCount: videoDetails.view_count,
        videoUrl: videoDetails.video_url,
      }
      setApiResponse({
        status: apiStatusConstants.success,
        data: updatedVideoDetails,
      })
    } else {
      setApiResponse({
        status: apiStatusConstants.failure,
        data: [],
      })
    }
  }, [id, getUpdatedChannel])

  useEffect(() => {
    getVideoDetails()
  }, [getVideoDetails])

  const [activeReaction, setActiveReaction] = useState(null)
  const [saveText, setSaveText] = useState('Save')

  const handleLike = () => {
    setActiveReaction(prev => (prev === 'like' ? null : 'like'))
  }

  const handleDislike = () => {
    setActiveReaction(prev => (prev === 'dislike' ? null : 'dislike'))
  }

  const addSavedList = video => {
    const isPresent = playList.find(eachVideo => eachVideo.id === video.id)
    if (isPresent) {
      setPlayList(prevPlayList => prevPlayList.filter(v => v.id !== video.id))
      setSaveText('Save')
    } else {
      setPlayList(prevPlayList => [...prevPlayList, video])
      setSaveText('Saved')
    }
  }

  const renderFailureView = () => (
    <FailureContainer>
      <FailureView updateFunction={getVideoDetails} />
    </FailureContainer>
  )

  const renderSuccessView = () => {
    const {data} = apiResponse
    const publishedDate = formatDistanceToNow(new Date(data.publishedAt))
    return (
      <>
        <VideoPlayer width="100%" height="420px" url={data.videoUrl} />

        <VideoName isDark={isDark}>{data.title}</VideoName>
        <ViewsLikeContainer>
          <ViewsContainer>
            <Views isDark={isDark}>{data.viewCount}</Views>
            <Views isDark={isDark}>.{publishedDate}</Views>
          </ViewsContainer>
          <LikesAndDislikesContainer>
            <LikeButton onClick={handleLike} active={activeReaction === 'like'}>
              <LikeIcon />
              Like
            </LikeButton>

            <LikeButton
              onClick={handleDislike}
              active={activeReaction === 'dislike'}
            >
              <DisLikeIcon />
              DisLike
            </LikeButton>
            <LikeButton
              onClick={() => addSavedList(data)}
              active={saveText === 'Saved'}
            >
              <SavedListIcon />
              {saveText}
            </LikeButton>
          </LikesAndDislikesContainer>
        </ViewsLikeContainer>
        <HorizantalLine />
        <ChannelContainer>
          <ProfileImag src={data.channel?.profileImageUrl} alt="channel logo" />
          <ThumbnailDetailsCon>
            <Title isDark={isDark}>{data.channel?.name}</Title>
            <Subscribers isDark={isDark}>
              {data.channel?.subscriberCount} subscribers
            </Subscribers>
            <Description isDark={isDark}>{data.description}</Description>
          </ThumbnailDetailsCon>
        </ChannelContainer>
      </>
    )
  }

  const renderLoadingView = () => (
    <LoadingContainer data-testid="loader">
      <Loader type="ThreeDots" color=" #3b82f6" height="50" width="50" />
    </LoadingContainer>
  )

  const renderVideoDetailsView = () => {
    const {status} = apiResponse
    switch (status) {
      case apiStatusConstants.in_progress:
        return renderLoadingView()
      case apiStatusConstants.success:
        return renderSuccessView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <VideoDetailBg>
      <Header />
      <VideoContainer isDark={isDark} data-testid="videoItemDetails">
        {showSideBar && <SideBar />}
        <VideoDetailCon isDark={isDark}>
          {renderVideoDetailsView()}
        </VideoDetailCon>
      </VideoContainer>
    </VideoDetailBg>
  )
}

export default VideoItemDetails
