import './css/App.scss';
import SearchBanner from "./componenents/banner";
import MainOffersCardsContainer from "./componenents/mainOffersCardsContainer";

const App = () => {

  return (
    <>
      <SearchBanner />
      <div className={'cards-container'}>
        <MainOffersCardsContainer/>
      </div>
    </>

  )
}

export default App
