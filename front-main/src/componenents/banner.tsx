import React, {useEffect} from "react";
import Search from "./search";

/**
 * Component that render banner on main page
 * @constructor
 */
const Banner =  () => {

  /**
   * list of pictures of banner
   */
  const backgroundImagesUrls = [
    '/src/assets/banner_background/le-lagon-bleu.jpg',
    '/src/assets/banner_background/en-route-vers-la-cote.jpg',
    '/src/assets/banner_background/la-ville-blanche.jpg',
    '/src/assets/banner_background/sapins-soupoudres-de-neige-et-de-soleil.jpg',
    '/src/assets/banner_background/un-soir-dete-a-la-plage.jpg',
    '/src/assets/banner_background/vue-sur-the-london-eye.jpg',
  ]

  /**
   * Init the image changing on first render
   */
  useEffect(() => {
    let banner: HTMLElement = document.querySelector('.banner')!
    let currentBackgroundIndex = 0 as number;
    banner.style.transition = 'background-image 2s ease';

    setInterval(() => {
      currentBackgroundIndex = (currentBackgroundIndex + 1) % backgroundImagesUrls.length;
      banner.style.backgroundImage = `url('${backgroundImagesUrls[currentBackgroundIndex]}')`;
    }, 10000);
  }, [])

  return (
    <React.StrictMode>
      <div className={'banner'}>
        <div className={'banner__content'}>
          <h2 className={'banner__title'}>Trouvez votre séjour parfait</h2>
          <Search />
        </div>
      </div>
    </React.StrictMode>
  )
}

export default Banner;
