import {useState} from 'react'
import {useSideBar, useTheme} from '../../context/NxtwatchContext'

import {
  HomeContainer,
  HomeDetailsContainer,
  HomeSearchCon,
  DetailsContainer,
  SearchInputCon,
  SearchInput,
  SearchIcon,
  SearchBtn,
} from './styledComponents'
import Header from '../Header'
import SideBar from '../SideBar'
import HomeProducts from '../HomeProducts'
import NxtWatchPremiumCard from '../NxtWatchPremiumCard'

const Home = () => {
  const [searchInput, setSearchQ] = useState('')
  const [onClickSearch, setOnClickSearchq] = useState('')
  const {showSideBar} = useSideBar()
  const {isDark} = useTheme()

  const onChangeSearchQ = event => {
    setSearchQ(event.target.value)
  }
  const onClickSearchBtn = () => {
    setOnClickSearchq(searchInput)
  }

  return (
    <>
      <Header />
      <HomeContainer data-testid="home" isDark={isDark}>
        {showSideBar && <SideBar />}
        <HomeDetailsContainer>
          <NxtWatchPremiumCard />
          <HomeSearchCon>
            <DetailsContainer>
              <SearchInputCon>
                <SearchInput
                  type="search"
                  id="searchId"
                  onChange={onChangeSearchQ}
                  value={searchInput}
                  isDark={isDark}
                />
                <SearchBtn
                  data-testid="searchButton"
                  type="button"
                  onClick={onClickSearchBtn}
                >
                  <SearchIcon />
                </SearchBtn>
              </SearchInputCon>
            </DetailsContainer>
          </HomeSearchCon>
          <HomeProducts search={onClickSearch} />
        </HomeDetailsContainer>
      </HomeContainer>
    </>
  )
}

export default Home
