import { MapPin } from "lucide-react";
import Image from "next/image";
import portrait from "@/assets/founder.jpeg";
import poster from "@/assets/founder-video.jpg";
import { founder } from "@/content/site";
import { OrbitDot } from "./OrbitDot";
import { VideoPlayer } from "./VideoPlayer";

export function Founder() {
  return (
    <section id="founder" className="section founder" aria-labelledby="founder-title">
      <div className="container">
        <h2 id="founder-title">প্রতিষ্ঠাতার কথা</h2>
        <p className="lead">মানসম্মত শিক্ষা ও আধুনিক দক্ষতা নিয়ে আমাদের প্রতিষ্ঠাতার কথা শুনুন।</p>
        <div className="founder-grid">
          <div className="founder-card">
            <div className="orbit">
              <div className="orbit-disc">
                <Image
                  src={portrait}
                  alt={`${founder.role} ${founder.name}`}
                  className="orbit-photo"
                  sizes="280px"
                />
              </div>
              <OrbitDot whenVisible />
            </div>
            <h3>{founder.name}</h3>
            <p className="founder-role">{founder.role}</p>
            <p lang="en">{founder.organisation}</p>
            <p className="founder-location">
              <MapPin size={18} aria-hidden="true" />
              {founder.location}
            </p>
          </div>
          <VideoPlayer id={founder.videoId} title={founder.videoTitle} poster={poster} />
        </div>
      </div>
    </section>
  );
}
