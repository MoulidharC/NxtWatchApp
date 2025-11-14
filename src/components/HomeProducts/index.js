import {useEffect, useState, useCallback} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import VideoCard from '../VideoCard'
import FailureView from '../FailureView'
import {useTheme} from '../../context/NxtwatchContext'

import {
  UnorderedList,
  LoadingContainer,
  NoSearchViewCon,
  NoSearchViewConImage,
  Heading,
  Description,
  RetryBtn,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  in_progress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const HomeProducts = props => {
  const {search} = props
  const {isDark} = useTheme()
  const [apiResponse, setApiResponse] = useState({
    status: apiStatusConstants.initial,
    data: [],
  })

  const getChannelUpdatedData = channel => ({
    name: channel.name,
    profileImageUrl: channel.profile_image_url,
  })

  const getHomeVideos = useCallback(async () => {
    setApiResponse(prevState => ({
      ...prevState,
      status: apiStatusConstants.in_progress,
    }))

    const jwtToken = Cookies.get('jwt_token')
    const homeVideosApiUrl = `https://apis.ccbp.in/videos/all?search=${search}`
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }

    const response = await fetch(homeVideosApiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const {videos} = data
      const updatedData = videos.map(eachVideo => ({
        channel: getChannelUpdatedData(eachVideo.channel),
        publishedAt: eachVideo.published_at,
        id: eachVideo.id,
        thumbnailUrl: eachVideo.thumbnail_url,
        viewCount: eachVideo.view_count,
        title: eachVideo.title,
      }))
      setApiResponse({
        status: apiStatusConstants.success,
        data: updatedData,
      })
    } else {
      setApiResponse({
        status: apiStatusConstants.failure,
        data: [],
      })
    }
  }, [search])

  useEffect(() => {
    getHomeVideos()
  }, [getHomeVideos])

  const renderLoadingView = () => (
    <LoadingContainer data-testid="loader">
      <Loader type="ThreeDots" color="#3b82f6" height="50" width="50" />
    </LoadingContainer>
  )

  const renderFailureView = () => <FailureView updateFunction={getHomeVideos} />

  const renderNoSearchView = () => (
    <NoSearchViewCon>
      <NoSearchViewConImage
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
        alt="no videos"
      />
      <Heading isDark={isDark}>No Search results found</Heading>
      <Description isDark={isDark}>
        Try different key words or remove search filter
      </Description>
      <RetryBtn type="button" onClick={getHomeVideos}>
        Retry
      </RetryBtn>
    </NoSearchViewCon>
  )

  const renderSuccessView = () => {
    const {data} = apiResponse
    if (data.length > 0) {
      return (
        <UnorderedList>
          {data.map(eachVideo => (
            <VideoCard key={eachVideo.id} videosDetails={eachVideo} />
          ))}
        </UnorderedList>
      )
    }
    return renderNoSearchView()
  }

  const renderHomeVideos = () => {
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

  return renderHomeVideos()
}

export default HomeProducts
