import {usePlayList, useSideBar, useTheme} from '../../context/NxtwatchContext'
import TrendingVideoCard from '../TrendingVideoCard'
import Header from '../Header'
import SideBar from '../SideBar'

import {
  PlayListContainer,
  PlayListDetailsContainer,
  SavedVideosCon,
  SavedVideosListCon,
  SavedHeadCon,
  SavedIconCon,
  SavedIcon,
  MainHead,
  NovideosViewCon,
  NoVideosImage,
  Heading,
  Description,
} from './styledComponents'

const SavedVideos = () => {
  const {playList} = usePlayList()
  const {showSideBar} = useSideBar()
  const {isDark} = useTheme()

  const renderSuccessView = () => (
    <SavedVideosListCon isDark={isDark}>
      {playList.map(eachVideo => (
        <TrendingVideoCard key={eachVideo.id} videoDetails={eachVideo} />
      ))}
    </SavedVideosListCon>
  )

  const renderNoVideosView = () => (
    <NovideosViewCon isDark={isDark}>
      <NoVideosImage
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
        alt="no saved videos"
      />
      <Heading isDark={isDark}>No saved videos found</Heading>
      <Description isDark={isDark}>
        You can save your videos while watching them
      </Description>
    </NovideosViewCon>
  )

  return (
    <PlayListContainer>
      <Header />
      <PlayListDetailsContainer data-testid="savedVideos" isDark={isDark}>
        {showSideBar && <SideBar />}
        <SavedVideosCon isDark={isDark}>
          <SavedHeadCon isDark={isDark}>
            <SavedIconCon isDark={isDark}>
              <SavedIcon />
            </SavedIconCon>
            <MainHead isDark={isDark}>Saved Videos</MainHead>
          </SavedHeadCon>
          {playList.length > 0 ? renderSuccessView() : renderNoVideosView()}
        </SavedVideosCon>
      </PlayListDetailsContainer>
    </PlayListContainer>
  )
}

export default SavedVideos
