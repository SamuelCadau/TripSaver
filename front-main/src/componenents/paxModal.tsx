import {useEffect, useState} from "react";

/**
 * render component to select number of pax
 * @param props
 * @constructor
 */
const PaxModal = (props: {[key: string]: any}) => {

  const [countAdults, setCountAdults] = useState<number>(2);
  const [countChildren, setCountChildren] = useState<number>(0);

  /**
   * add person to props when selected
   */
  useEffect(() => {
    props.func({...props, countAdults, countChildren});
  }, [countChildren, countAdults])

  const handleIncrementAdults = () => {
    setCountAdults(prevCount => prevCount + 1);
  };

  const handleDecrementAdults = () => {
    setCountAdults(prevCount => prevCount - 1);
  };

  const handleIncrementChildren = () => {
    setCountChildren(prevCount => prevCount + 1);
  };

  const handleDecrementChildren = () => {
    setCountChildren(prevCount => prevCount - 1);
  };

  return (
    <div className="dropdown-content">
      <div className={'adult-block'}>
        <div>Adultes</div>
        <div className={'adult-block__count'}>
          <button className={'count-pax-button'} onClick={handleDecrementAdults}>-</button>
          <span>{countAdults}</span>
          <button className={'count-pax-button'} onClick={handleIncrementAdults}>+</button>
        </div>
      </div>
      <div className={'children-block'}>
        <div>Enfants</div>
        <div className={'children-block__count'}>
          <button className={'count-pax-button'} onClick={handleDecrementChildren}>-</button>
          <span>{countChildren}</span>
          <button className={'count-pax-button'} onClick={handleIncrementChildren}>+</button>
        </div>
      </div>
    </div>
  )
}
export default PaxModal;
