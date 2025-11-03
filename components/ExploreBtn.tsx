'use client'
import Image from "next/image";

export default function ExploreBtn() {
  return (
    <button type="button" id="explore-btn" className="mx-auto transform transition duration-300 hover:bg-dark-200 my-7" onClick={()=>{console.log('Clicked');}}><a href="#events">Explore Events</a>
    <Image src={'/icons/arrow-down.svg'} alt="arrow-down" width={24} height={24}></Image></button>
  )
}
