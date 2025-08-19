import Image from "next/image";
import profilePicture from "@/public/me.png";
import { NavItem } from "./ui/nav-item";
import * as motion from "motion/react-client";
import Intro from "./components/intro";

export default function Home() {
  return (
    <>
      <div className="mt-6 flex flex-col items-start px-4 md:mt-">
        <motion.div
          drag
          dragElastic={0.35}
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          className="size-20 cursor-grab overflow-clip rounded-full object-cover shadow-lg shadow-[#fd510d]/20 active:cursor-grabbing md:size-20"
        >
          <Image
            src={profilePicture}
            alt="Profile picture of Gourab S."
            width={480}
            height={480}
            priority
            className="pointer-events-none object-cover select-none"
            draggable={false}
          />
        </motion.div>
      </div>
      <div className="px-4 mt-6 border-t border-b border-dashed border-neutral-300">
        <Intro />
        <p className="my-4 text-sm text-pretty text-neutral-700 md:text-base">
          I started as a Flutter developer, developing clean and responsive
          mobile apps for both iOS & Android. Over time, I picked up both
          backend and frontend work, so now I handle a bit of everything. I also
          design UI/UX for web and mobile apps, making sure things look good and
          feel easy to use.
        </p>
      </div>
      <ul className="mt-8 px-4 pb-8 border-b border-dashed border-neutral-300 space-y-2">
        <NavItem href="/techstack" label="Tech Stack" />
        <NavItem href="/project" label="Projects" />
        <NavItem href="/blog" label="Blog" />
        <NavItem href="https://heygourab.medium.com" label="Writing" external />
        <NavItem href="https://github.com/heygourab" label="GitHub" external />
      </ul>
    </>
  );
}
