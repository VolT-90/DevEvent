import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";

export default function Home() {
  const events = [
  {
    title: "GitHub Universe 2025",
    slug: "github-universe-2025",
    location: "San Francisco, CA",
    date: "28th October 2025",
    time: "12:25pm – 2:40pm",
    image: "/images/event1.png",
  },
  {
    title: "Infobip Shift 2025 Conference",
    slug: "infobip-shift-2025",
    location: "Zadar, Croatia",
    date: "13th September 2025",
    time: "12:25pm – 2:40pm",
    image: "/images/event2.png",
  },
  {
    title: "React & Frontend Magic",
    slug: "react-frontend-magic",
    location: "San Francisco, CA",
    date: "7th February 2024",
    time: "12:25pm – 2:40pm",
    image: "/images/event3.png",
  },
  {
    title: "DevWorld 2025",
    slug: "devworld-2025",
    location: "Zadar, Croatia",
    date: "13th November 2025",
    time: "10:00am – 2:40pm",
    image: "/images/event4.png",
  },
  {
    title: "Cloudinary User Summit",
    slug: "cloudinary-user-summit",
    location: "The Midway, SF",
    date: "22th October 2025",
    time: "12:25pm – 2:40pm",
    image: "/images/event5.png",
  },
  {
    title: "Vercel Ship 2025",
    slug: "vercel-ship-2025",
    location: "New York City",
    date: "7th February 2025",
    time: "12:25pm – 2:40pm",
    image: "/images/event6.png",
  },
];

  return (
    <section className="text-foreground mt-20">
      <h1 className="text-center">
        The Hub for Every Dev <br /> Event You Can't Miss
      </h1>
      <p className="text-center mt-5">
        Hackathone, Meetups and Conferences, All in One Place
      </p>
      <ExploreBtn />

      <div className="mt-13 space-y-">
        <h3 className="mb-5">Featured Events</h3>

        <ul className="events">
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
