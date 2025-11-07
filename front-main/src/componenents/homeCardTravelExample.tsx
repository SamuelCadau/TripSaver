/**
 * component that render the card of default trips
 * @param prop
 * @constructor
 */
const HomeCardTravelExample = ( prop: {[key: string]: any} ) => {
  return (
    <>
      <div
        className="card-category"
        style={{backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${prop?.trip.backgroundUrl})`}}
      >
        {prop?.trip.title}
      </div>
    </>
  )
}

export default HomeCardTravelExample;
