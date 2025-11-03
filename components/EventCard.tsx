import Image from "next/image";
import Link from "next/link";

interface Props  {
  title : string,
  image : string,
  slug : string,
  date : string,
  time : string,
  location : string,
}

export default function EventCard({title,image,slug,time,location,date} : Props) {
  return (
    <Link href={`/events/${slug}`} id = 'event-card'>
    <Image src={image} alt="event-photo" width={410} height={300}/>

    <div className=" flex items-center gap-2">
        <Image src={'/icons/pin.svg'} alt="pin" width={15} height={15}></Image>
        <p className="mt-1"> {location}</p>
    </div>

    <h3 className="mt-1">{title}</h3>
    <div className="flex justify-between">
     

     <div className="date flex items-center gap-2">
        <Image src={"/icons/calendar.svg"} alt="calender" width={15} height={15}></Image> 
        <p>{date}</p>
     </div>
     
     <div className="time flex items-center gap-2 ">
        <Image src={"/icons/clock.svg"} alt="date" width={15} height={15}></Image>
        <p>{time}</p>
     </div>

    </div>
    </Link>
  )
}
