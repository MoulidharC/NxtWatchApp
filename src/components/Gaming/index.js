import {useEffect, useState} from 'react'
import Loader from 'react-loader-spinner'
import Cookie from 'js-cookie'
import GameCard from '../GameCard'
import Header from '../Header'
import SideBar from '../SideBar'
import FailureView from '../FailureView'
import {useSideBar, useTheme} from '../../context/NxtwatchContext'

import {
  GamingContainer,
  GameIcon,
  GameIconCon,
  GameHeadCon,
  MainHead,
  GameList,
  GamingDetailsCon,
  LoadingContainer,
  FailureContainer,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  in_progress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Gaming = () => {
  const {showSideBar} = useSideBar()
  const {isDark} = useTheme()
  const [apiResponse, setApiResponse] = useState({
    status: apiStatusConstants.initial,
    data: [],
  })

  const getGamingVideos = async () => {
    setApiResponse(preveState => ({
      ...preveState,
      status: apiStatusConstants.in_progress,
    }))
    const token = Cookie.get('jwt_token')
    const gamingVideosApiUrl = 'https://apis.ccbp.in/videos/gaming'
    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${token}`},
    }
    const response = await fetch(gamingVideosApiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const {videos} = data
      const updatedData = videos.map(eachVideo => ({
        thumbnailUrl: eachVideo.thumbnail_url,
        id: eachVideo.id,
        title: eachVideo.title,
        viewCount: eachVideo.view_count,
      }))
      setApiResponse({status: apiStatusConstants.success, data: updatedData})
    } else {
      setApiResponse({status: apiStatusConstants.failure, data: []})
    }
  }

  useEffect(() => {
    getGamingVideos()
  }, [])

  const renderSuccessView = () => {
    const {data} = apiResponse
    return (
      <GameList isDark={isDark}>
        {data.map(eachVideo => (
          <GameCard key={eachVideo.id} gameCardDetails={eachVideo} />
        ))}
      </GameList>
    )
  }

  const renderLoadingView = () => (
    <LoadingContainer data-testid="loader">
      <Loader type="ThreeDots" color="#3b82f6" height="50" width="50" />
    </LoadingContainer>
  )

  const renderFailureView = () => (
    <FailureContainer>
      <FailureView updateFunction={getGamingVideos} />
    </FailureContainer>
  )

  const renderGamingView = () => {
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
      <GamingContainer data-testid="gaming" isDark={isDark}>
        {showSideBar && <SideBar />}
        <GamingDetailsCon>
          <GameHeadCon isDark={isDark}>
            <GameIconCon isDark={isDark}>
              <GameIcon />
            </GameIconCon>
            <MainHead isDark={isDark}>Gaming</MainHead>
          </GameHeadCon>
          {renderGamingView()}
        </GamingDetailsCon>
      </GamingContainer>
    </>
  )
}

export default Gaming
