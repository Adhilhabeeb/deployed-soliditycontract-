import React from 'react'
import { exportinro } from './Demoplan'
import { useMediaQuery } from 'react-responsive'

function Mainpage() {
  
  const isDesktopOrLaptop = useMediaQuery({
    query: '(min-width: 1224px)'
  })
  const isBigScreen = useMediaQuery({ query: '(min-width: 1824px)' })
  const isTabletOrMobile = useMediaQuery({ query: '(max-width: 1224px)' })
  const isPortrait = useMediaQuery({ query: '(orientation: portrait)' })
  const isRetina = useMediaQuery({ query: '(min-resolution: 2dppx)' })


  return (
    <div className='mai'>



        <div className="page1">
<div className='cla'>
  

  <p> planet</p>
  <h1>Earth</h1>

  <p>leasrnmore A loris is a small, nocturnal, and slow-moving primate found in South and Southeast Asia. Tveral species o</p>

</div>


        </div>
        <div className="page3">
        <h1>Device Test!</h1>
      {isDesktopOrLaptop && <p>You are a desktop or laptop</p>}
      {isBigScreen && <p>You have a huge screen</p>}
      {isTabletOrMobile && <p>You are a tablet or mobile phone</p>}
      <p>Your are in {isPortrait ? 'portrait' : 'landscape'} orientation</p>
      {isRetina && <p>You are retina</p>}
        </div>
        <div className="page3"></div>

    </div>
  )
}

export default Mainpage