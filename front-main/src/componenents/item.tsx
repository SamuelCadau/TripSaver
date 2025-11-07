import React, {useEffect, useState} from "react";
import {Link} from "react-router-dom";

/**
 * component that render each hotel from list
 * @param props
 * @constructor
 */
const Item = (props: { item: any; vol: any; onClick: React.MouseEventHandler<HTMLDivElement> | undefined; continue: any; }) => {
  const [hotelData, setHotelData] = useState<any>({})
  const [flight, setFLight] = useState<any>({})
  const [adresse, setAdresse] = useState('')
  const [name, setName] = useState('')
  const [rating, setRating] = useState(0)
  const [imageUrl, setImageUrl] = useState('https://picsum.photos/seed/hotel/600/400')
  const [hasImageError, setHasImageError] = useState(false)

  /**
   * init data on first render
   */
  useEffect(() => {
    setHotelData(props.item)
    setFLight(props.vol)
  },[props.item, props.vol])

  /**
   * set data when api call is end
   */
  useEffect(() => {
    setAdresse(hotelData?.formattedAddress ?? '')
    setName(hotelData?.name ?? '')
    setRating(randomRating())
    const media = hotelData?.media?.[0];
    const candidateUrl = media?.uri || media?.url;
    const fallbackUrl = `https://picsum.photos/seed/${encodeURIComponent(
      hotelData?.name || 'hotel'
    )}/600/400`;
    if (candidateUrl) {
      setImageUrl(candidateUrl);
      setHasImageError(false);
    } else {
      setImageUrl(fallbackUrl);
      setHasImageError(false);
    }
  }, [hotelData])


  /**
   * generate a random rating for hotels
   */
  function randomRating() {
    return Math.floor(Math.random() * 5) + 1;
  }

  /**
   * generate stars with from the random
   * @param stars
   */
  function rating_star(stars: number) {
    if (stars <= rating) {
      return <img src={'src/assets/icons/favorite.png'} width={'20px'} alt={'star'}/>
    }
    else {
      return <img src={'src/assets/icons/star.png'} width={'20px'} alt={'empty star'}/>
    }
  }

  return (
    <div className="item" onClick={props.onClick}>
      <img
        className={'hotel__card__img'}
        src={imageUrl}
        alt={name || 'hotel'}
        loading="lazy"
        onError={() => {
          if (!hasImageError) {
            setHasImageError(true);
            setImageUrl(`https://picsum.photos/seed/${encodeURIComponent(name || 'hotel')}/600/400`);
          }
        }}
      />
      <div className={'item__card'}>
        <div className="item__title">
          <div className="name">
            <h1>{name}</h1>
          </div>
          <div className="rating">
            <div className="stars">
              { rating_star(1) }
              { rating_star(2) }
              { rating_star(3) }
              { rating_star(4) }
              { rating_star(5) }
            </div>
          </div>
        </div>
        <h4>{ adresse }</h4>
        <div className="contact">
          <div className="phone">
          </div>
          <div className="site">
          </div>
        </div>
        {props.continue && <div className={'item__button'}>
          <Link className={'item__button__text'} to={'/restaurants'} state={{hotelData, flight}}>Continuer</Link>
        </div>}
      </div>
    </div>
  );
};


export default Item;
