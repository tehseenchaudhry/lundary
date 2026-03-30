import React from 'react'
import HomeHero from '../component/home/HomeHero';
import SignatureLines from '../component/home/SignatureLines';
import WashOptions from '../component/home/WashOptions';
import Fragrances from '../component/home/Fragrances';
import PackagingOptions from '../component/home/PackagingOptions';
import PickupProcess from '../component/home/PickupProcess';
import AkoyaClub from '../component/home/AkoyaClub';

const Home = () => {


  return (
    <>
      <HomeHero />
      <SignatureLines />
      <WashOptions/>
      <Fragrances/>
      <PackagingOptions/>
      <PickupProcess/>
      <AkoyaClub/>
      <div className="border border-white/30"></div>
    </>
  )
}

export default Home