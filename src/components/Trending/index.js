import {useEffect, useState, useCallback} from 'react'
import Loader from 'react-loader-spinner'
import Cookie from 'js-cookie'
import Header from '../Header'
import SideBar from '../SideBar'
import TrendingVideoCard from '../TrendingVideoCard'
import FailureView from '../FailureView'
import {useSideBar, useTheme} from '../../context/NxtwatchContext'

import {
  TrendingContainer,
  TrendingDetailsCon,
  TrendingHeadCon,
  TrendingIcon,
  MainHead,
  TrendingIconCon,
  TrendingList,
  LoadingContainer,
  FailureViewBg,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  in_progress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Trending = () => {
  const {showSideBar} = useSideBar()
  const {isDark} = useTheme()
  const [apiResponse, setApiResponse] = useState({
    status: apiStatusConstants.initial,
    data: [],
  })

  const getUpdatedChannel = useCallback(
    channel => ({
      name: channel.name,
      profileImageUrl: channel.profile_image_url,
    }),
    [],
  )

  const getTrendingVideos = useCallback(async () => {
    setApiResponse(prevState => ({
      ...prevState,
      status: apiStatusConstants.in_progress,
    }))
    const token = Cookie.get('jwt_token')
    const trendingVideosApiUrl = 'https://apis.ccbp.in/videos/trending'
    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${token}`},
    }
    const response = await fetch(trendingVideosApiUrl, options)
    if (response.ok === true) {
      const data = await response.json()
      const {videos} = data
      const updatedVideos = videos.map(eachVideo => ({
        channel: getUpdatedChannel(eachVideo.channel),
        publishedAt: eachVideo.published_at,
        id: eachVideo.id,
        thumbnailUrl: eachVideo.thumbnail_url,
        title: eachVideo.title,
        viewCount: eachVideo.view_count,
      }))
      setApiResponse({
        status: apiStatusConstants.success,
        data: updatedVideos,
      })
    } else {
      setApiResponse({
        status: apiStatusConstants.failure,
        data: [],
      })
    }
  }, [getUpdatedChannel])

  useEffect(() => {
    getTrendingVideos()
  }, [getTrendingVideos])

  const {data} = apiResponse

  const renderLoadingView = () => (
    <LoadingContainer data-testid="loader">
      <Loader type="ThreeDots" color=" #3b82f6" height="50" width="50" />
    </LoadingContainer>
  )

  const renderSuccessView = () => (
    <TrendingList>
      {data.map(eachVideo => (
        <TrendingVideoCard key={eachVideo.id} videoDetails={eachVideo} />
      ))}
    </TrendingList>
  )

  const renderFailureView = () => (
    <FailureViewBg>
      <FailureView updateFunction={getTrendingVideos} />
    </FailureViewBg>
  )

  const renderTrendingView = () => {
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
    <>
      <Header />
      <TrendingContainer data-testid="trending" isDark={isDark}>
        {showSideBar && <SideBar />}
        <TrendingDetailsCon isDark={isDark}>
          <TrendingHeadCon isDark={isDark}>
            <TrendingIconCon isDark={isDark}>
              <TrendingIcon />
            </TrendingIconCon>
            <MainHead isDark={isDark}>Trending</MainHead>
          </TrendingHeadCon>
          {renderTrendingView()}
        </TrendingDetailsCon>
      </TrendingContainer>
    </>
  )
}

export default Trending
