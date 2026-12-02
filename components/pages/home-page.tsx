"use client";
import { Image } from "@heroui/image";
import { ReactTyped } from "react-typed";

import { HomeTabs } from "../tabs/home-tabs";

export default function HomePageComponent() {
  return (
    <>
      <div className="container mx-auto max-w-7xl px-4 flex-grow">
        <section className="flex min-h-[calc(100dvh-6.5rem)] flex-col items-center justify-center gap-4 py-8">
          <Image
            alt="Me"
            className="object-cover rounded-full w-56 h-56 sm:w-80 sm:h-80 md:w-[400px] md:h-[400px]"
            src="/me.jpg"
          />
          <h1 className="text-2xl md:text-4xl font-bold flex items-center space-x-2">
            <ReactTyped
              loop
              backSpeed={50}
              strings={[
                'Hi! I am <span class="name-highlight">Denis</span>!',
                'Bonjour! Je suis <span class="name-highlight">Denis</span>!',
                'Hallo! Ich bin <span class="name-highlight">Denis</span>!',
                'Привет! Я <span class="name-highlight">Денис</span>!',
                'អរុណសួស្តី! ខ្ញុំគឺ <span class="name-highlight">Denis</span>!',
              ]}
              typeSpeed={60}
            />

            <p className="hand-motion">🤚</p>
          </h1>
          <a className="hover:underline" href="#details">
            ⬇️ for more details!
          </a>
        </section>

        <section
          className="flex flex-col items-center scroll-mt-20 pb-12"
          id="details"
        >
          <HomeTabs />
        </section>
      </div>
    </>
  );
}
