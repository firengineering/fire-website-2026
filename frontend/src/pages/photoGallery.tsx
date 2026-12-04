import { useCallback, useEffect, useRef, useState } from "react";
import Header from "@/components/Header";
import { EmailIcon, SunIcon } from "@chakra-ui/icons";
import {
  Box,
  Button,
  Card,
  Flex,
  Grid,
  GridItem,
  Heading,
  IconButton,
  Image,
  Link,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  useDisclosure,
  usePrefersReducedMotion,
} from "@chakra-ui/react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu"; // npm i react-icons
import { Bricolage_Grotesque, DM_Sans, Cedarville_Cursive } from "next/font/google";

const headingFont = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "800"],
  display: "swap",
});
const bodyFont = DM_Sans({ subsets: ["latin"], display: "swap" });

const cursiveFont = Cedarville_Cursive({ subsets: ["latin"], weight: ["400"], display: "swap" });

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

type Photo = { src: string; alt: string};

type EventGallery = {
  photos: Photo[];
};

const EVENTS: Record<string, EventGallery> = {
  "SEM 1 Clubs Day": {
    photos: [
      { src: "sem-1-clubs-day/sem 1 clubs day 1.jpeg", alt: "Clubs Day photo 1"},
      { src: "sem-1-clubs-day/sem 1 clubs day 2.jpeg", alt: "Clubs Day photo 2"},
      { src: "sem-1-clubs-day/sem 1 clubs day 3.jpeg", alt: "Clubs Day photo 3"},
    ],
  },
  "SEM 1 Commitee Bonding Night": {
    photos: [
      { src: "sem-1-bonding-night/bonding-night-1.jpeg", alt: "Committee Bonding Night photo 1"},
      { src: "sem-1-bonding-night/bonding-night-2.jpeg", alt: "Committee Bonding Night photo 2"},
      { src: "sem-1-bonding-night/bonding-night-3.jpeg", alt: "Committee Bonding Night photo 3"},
      { src: "sem-1-bonding-night/bonding-night-4.jpeg", alt: "Committee Bonding Night photo 4"},
      { src: "sem-1-bonding-night/bonding-night-5.jpeg", alt: "Committee Bonding Night photo 5"},
      { src: "sem-1-bonding-night/bonding-night-6.jpeg", alt: "Committee Bonding Night photo 6"},
      { src: "sem-1-bonding-night/bonding-night-7.jpeg", alt: "Committee Bonding Night photo 7"},
      { src: "sem-1-bonding-night/bonding-night-8.jpg", alt: "Committee Bonding Night photo 8"},
      { src: "sem-1-bonding-night/bonding-night-9.jpg", alt: "Committee Bonding Night photo 9"},
      { src: "sem-1-bonding-night/bonding-night-10.jpg", alt: "Committee Bonding Night photo 10"},
    ],
  },

  "SEM 1 EOX Bar Night": {
    photos: [
      { src: "sem-1-eox-bar-night/bar-night-1.jpg", alt: "SEM 1 Bar Night photo 1"},
      { src: "sem-1-eox-bar-night/bar-night-2.jpg", alt: "SEM 1 Bar Night photo 2"},
      { src: "sem-1-eox-bar-night/bar-night-3.jpg", alt: "SEM 1 Bar Night photo 3"},
      { src: "sem-1-eox-bar-night/bar-night-4.jpg", alt: "SEM 1 Bar Night photo 4"},
      { src: "sem-1-eox-bar-night/bar-night-5.jpg", alt: "SEM 1 Bar Night photo 5"},
      { src: "sem-1-eox-bar-night/bar-night-6.jpg", alt: "SEM 1 Bar Night photo 6"},
      { src: "sem-1-eox-bar-night/bar-night-7.jpg", alt: "SEM 1 Bar Night photo 7"},
      { src: "sem-1-eox-bar-night/bar-night-8.jpg", alt: "SEM 1 Bar Night photo 8"},
    ],
  },

  "SEM 1 F1": {
    photos: [
      { src: "sem-1-f1/f1-1.jpg", alt: "F1 photo 1"},
      { src: "sem-1-f1/f1-2.jpg", alt: "F1 photo 2"},
      { src: "sem-1-f1/f1-3.jpg", alt: "F1 photo 3"},
      { src: "sem-1-f1/f1-4.jpg", alt: "F1 photo 4"},
      { src: "sem-1-f1/f1-5.jpeg", alt: "F1 photo 5"},
      { src: "sem-1-f1/f1-6.jpg", alt: "F1 photo 6"},
      { src: "sem-1-f1/f1-7.jpg", alt: "F1 photo 7"},
      { src: "sem-1-f1/f1-8.jpg", alt: "F1 photo 8"},
      { src: "sem-1-f1/f1-9.jpg", alt: "F1 photo 9"},
      { src: "sem-1-f1/f1-10.jpg", alt: "F1 photo 10"},
      { src: "sem-1-f1/f1-11.jpg", alt: "F1 photo 11"},
      { src: "sem-1-f1/f1-12.jpg", alt: "F1 photo 12"},
      { src: "sem-1-f1/f1-13.jpg", alt: "F1 photo 13"},
      { src: "sem-1-f1/f1-14.jpg", alt: "F1 photo 14"},
      { src: "sem-1-f1/f1-15.jpg", alt: "F1 photo 15"},
      { src: "sem-1-f1/f1-16.jpg", alt: "F1 photo 16"},
      { src: "sem-1-f1/f1-17.jpg", alt: "F1 photo 17"},
    ],
  },

  "SEM 1 Industry Night": {
    photos: [
      { src: "sem-1-industry-night/sem-1-industry-night-1.jpg", alt: "sem-1-industry-night photo 1"},
      { src: "sem-1-industry-night/sem-1-industry-night-2.jpg", alt: "sem-1-industry-night photo 2"},
      { src: "sem-1-industry-night/sem-1-industry-night-3.jpg", alt: "sem-1-industry-night photo 3"},
      { src: "sem-1-industry-night/sem-1-industry-night-4.jpg", alt: "sem-1-industry-night photo 4"},
      { src: "sem-1-industry-night/sem-1-industry-night-5.jpg", alt: "sem-1-industry-night photo 5"},
      { src: "sem-1-industry-night/sem-1-industry-night-6.jpg", alt: "sem-1-industry-night photo 6"},
      { src: "sem-1-industry-night/sem-1-industry-night-7.jpg", alt: "sem-1-industry-night photo 7"},
      { src: "sem-1-industry-night/sem-1-industry-night-8.jpg", alt: "sem-1-industry-night photo 8"},
      { src: "sem-1-industry-night/sem-1-industry-night-9.jpg", alt: "sem-1-industry-night photo 9"},
      { src: "sem-1-industry-night/sem-1-industry-night-10.jpg", alt: "sem-1-industry-night photo 10"},
    ],
  },

  "SEM 1 Trivia Night": {
    photos: [
      { src: "sem-1-trivia-night/trivia-night-1.jpg", alt: "trivia-night photo 1"},
      { src: "sem-1-trivia-night/trivia-night-2.jpg", alt: "trivia-night photo 2"},
    ],
  },

  "SEM 1 Welcome Night": {
    photos: [
      { src: "sem-1-welcome-night/sem-1-welcome-night-1.jpg", alt: "sem-1-welcome-night photo 1"},
      { src: "sem-1-welcome-night/sem-1-welcome-night-2.jpg", alt: "sem-1-welcome-night photo 2"},
      { src: "sem-1-welcome-night/sem-1-welcome-night-3.jpg", alt: "sem-1-welcome-night photo 3"},
      { src: "sem-1-welcome-night/sem-1-welcome-night-4.jpg", alt: "sem-1-welcome-night photo 4"},
      { src: "sem-1-welcome-night/sem-1-welcome-night-5.jpeg", alt: "sem-1-welcome-night photo 5"},
      { src: "sem-1-welcome-night/sem-1-welcome-night-6.jpeg", alt: "sem-1-welcome-night photo 6"},
      { src: "sem-1-welcome-night/sem-1-welcome-night-7.jpeg", alt: "sem-1welcome-night photo 7"},
      { src: "sem-1-welcome-night/sem-1-welcome-night-8.jpeg", alt: "sem-1-welcome-night photo 8"},
      { src: "sem-1-welcome-night/sem-1-welcome-night-9.jpeg", alt: "sem-1-welcome-night photo 9"},
      { src: "sem-1-welcome-night/sem-1-welcome-night-10.jpeg", alt: "sem-1-welcome-night photo 10"},
      { src: "sem-1-welcome-night/sem-1-welcome-night-11.jpeg", alt: "sem-1-welcome-night photo 10"},
    ],
  },

  "SEM 1 Yoga": {
    photos: [
      { src: "sem-1-yoga/yoga-1.jpg", alt: "yoga photo 1"},
      { src: "sem-1-yoga/yoga-2.jpg", alt: "yoga photo 2"},
      { src: "sem-1-yoga/yoga-3.jpg", alt: "yoga photo 3"},
    ],
  },

  "SEM 2 Chart Your Course": {
    photos: [
      { src: "sem-2-chart-your-course/chart-your-course-1.jpg", alt: "sem-2-chart-your-course photo 1"},
      { src: "sem-2-chart-your-course/chart-your-course-2.jpg", alt: "sem-2-chart-your-course photo 2"},
      { src: "sem-2-chart-your-course/chart-your-course-3.jpg", alt: "sem-2-chart-your-course photo 3"},
      { src: "sem-2-chart-your-course/chart-your-course-4.jpg", alt: "sem-2-chart-your-course photo 4"},
      { src: "sem-2-chart-your-course/chart-your-course-5.jpg", alt: "sem-2-chart-your-course photo 5"},
      { src: "sem-2-chart-your-course/chart-your-course-6.jpg", alt: "sem-2-chart-your-course photo 6"},
      { src: "sem-2-chart-your-course/chart-your-course-7.jpg", alt: "sem-2-chart-your-course photo 7"},
      { src: "sem-2-chart-your-course/chart-your-course-8.jpg", alt: "sem-2-chart-your-course photo 8"},
      { src: "sem-2-chart-your-course/chart-your-course-9.jpg", alt: "sem-2-chart-your-course photo 9"},
      { src: "sem-2-chart-your-course/chart-your-course-10.jpg", alt: "sem-2-chart-your-course photo 10"},
    ],
  },

  "SEM 2 EOX Halloween": {
    photos: [
      { src: "sem-2-eox-halloween/halloween-1.jpg", alt: "sem-2-eox-halloween photo 1"},
      { src: "sem-2-eox-halloween/halloween-2.jpg", alt: "sem-2-eox-halloween photo 2"},
      { src: "sem-2-eox-halloween/halloween-3.jpg", alt: "sem-2-eox-halloween photo 3"},
      { src: "sem-2-eox-halloween/halloween-4.jpg", alt: "sem-2-eox-halloween photo 4"},
      { src: "sem-2-eox-halloween/halloween-5.jpg", alt: "sem-2-eox-halloween photo 5"},
      { src: "sem-2-eox-halloween/halloween-6.jpg", alt: "sem-2-eox-halloween photo 6"},
      { src: "sem-2-eox-halloween/halloween-7.jpg", alt: "sem-2-eox-halloween photo 7"},
      { src: "sem-2-eox-halloween/halloween-8.jpg", alt: "sem-2-eox-halloween photo 8"},
      { src: "sem-2-eox-halloween/halloween-9.jpg", alt: "sem-2-eox-halloween photo 9"},
      { src: "sem-2-eox-halloween/halloween-10.jpg", alt: "sem-2-eox-halloween photo 10"},
      { src: "sem-2-eox-halloween/halloween-11.jpg", alt: "sem-2-eox-halloween photo 11"},
      { src: "sem-2-eox-halloween/halloween-12.jpg", alt: "sem-2-eox-halloween photo 12"},
      { src: "sem-2-eox-halloween/halloween-13.jpg", alt: "sem-2-eox-halloween photo 13"},
      { src: "sem-2-eox-halloween/halloween-14.jpg", alt: "sem-2-eox-halloween photo 14"},
      { src: "sem-2-eox-halloween/halloween-15.jpg", alt: "sem-2-eox-halloween photo 15"},
      { src: "sem-2-eox-halloween/halloween-16.jpeg", alt: "sem-2-eox-halloween photo 16"},
      { src: "sem-2-eox-halloween/halloween-17.jpg", alt: "sem-2-eox-halloween photo 17"},
      { src: "sem-2-eox-halloween/halloween-18.jpeg", alt: "sem-2-eox-halloween photo 18"},
      { src: "sem-2-eox-halloween/halloween-19.jpeg", alt: "sem-2-eox-halloween photo 19"},
      { src: "sem-2-eox-halloween/halloween-20.jpeg", alt: "sem-2-eox-halloween photo 20"},
      { src: "sem-2-eox-halloween/halloween-21.jpeg", alt: "sem-2-eox-halloween photo 21"},
      { src: "sem-2-eox-halloween/halloween-22.jpg", alt: "sem-2-eox-halloween photo 22"},
      { src: "sem-2-eox-halloween/halloween-23.jpg", alt: "sem-2-eox-halloween photo 23"},
      { src: "sem-2-eox-halloween/halloween-24.jpg", alt: "sem-2-eox-halloween photo 24"},
      { src: "sem-2-eox-halloween/halloween-25.jpg", alt: "sem-2-eox-halloween photo 25"},
      { src: "sem-2-eox-halloween/halloween-26.jpg", alt: "sem-2-eox-halloween photo 26"},
      { src: "sem-2-eox-halloween/halloween-27.jpg", alt: "sem-2-eox-halloween photo 27"},
      { src: "sem-2-eox-halloween/halloween-28.jpg", alt: "sem-2-eox-halloween photo 28"},
      { src: "sem-2-eox-halloween/halloween-29.jpg", alt: "sem-2-eox-halloween photo 29"},
      { src: "sem-2-eox-halloween/halloween-30.jpg", alt: "sem-2-eox-halloween photo 30"},
      { src: "sem-2-eox-halloween/halloween-31.jpg", alt: "sem-2-eox-halloween photo 31"},
    ],
  },

  "SEM 2 Industry Mixer": {
    photos: [
      { src: "sem-2-industry-mixer/industry-mixer-1.jpg", alt: "sem-2-industry-mixer photo 1"},
      { src: "sem-2-industry-mixer/industry-mixer-2.jpg", alt: "sem-2-industry-mixer photo 2"},
      { src: "sem-2-industry-mixer/industry-mixer-3.jpg", alt: "sem-2-industry-mixer photo 3"},
      { src: "sem-2-industry-mixer/industry-mixer-4.jpg", alt: "sem-2-industry-mixer photo 4"},
      { src: "sem-2-industry-mixer/industry-mixer-5.jpg", alt: "sem-2-industry-mixer photo 5"},
      { src: "sem-2-industry-mixer/industry-mixer-6.jpg", alt: "sem-2-industry-mixer photo 6"},
      { src: "sem-2-industry-mixer/industry-mixer-7.jpg", alt: "sem-2-industry-mixer photo 7"},
      { src: "sem-2-industry-mixer/industry-mixer-8.jpg", alt: "sem-2-industry-mixer photo 8"},
      { src: "sem-2-industry-mixer/industry-mixer-9.jpg", alt: "sem-2-industry-mixer photo 9"},
      { src: "sem-2-industry-mixer/industry-mixer-10.jpg", alt: "sem-2-industry-mixer photo 10"},
      { src: "sem-2-industry-mixer/industry-mixer-11.jpg", alt: "sem-2-industry-mixer photo 11"},
      { src: "sem-2-industry-mixer/industry-mixer-12.jpg", alt: "sem-2-industry-mixer photo 12"},
      { src: "sem-2-industry-mixer/industry-mixer-13.jpg", alt: "sem-2-industry-mixer photo 13"},
      { src: "sem-2-industry-mixer/industry-mixer-14.jpg", alt: "sem-2-industry-mixer photo 14"},
      { src: "sem-2-industry-mixer/industry-mixer-15.jpg", alt: "sem-2-industry-mixer photo 15"},
      { src: "sem-2-industry-mixer/industry-mixer-16.jpg", alt: "sem-2-industry-mixer photo 16"},
      { src: "sem-2-industry-mixer/industry-mixer-17.jpg", alt: "sem-2-industry-mixer photo 17"},
      { src: "sem-2-industry-mixer/industry-mixer-18.jpg", alt: "sem-2-industry-mixer photo 18"},
      { src: "sem-2-industry-mixer/industry-mixer-19.jpg", alt: "sem-2-industry-mixer photo 19"},
      { src: "sem-2-industry-mixer/industry-mixer-20.jpg", alt: "sem-2-industry-mixer photo 20"},
      { src: "sem-2-industry-mixer/industry-mixer-21.jpg", alt: "sem-2-industry-mixer photo 21"},
      { src: "sem-2-industry-mixer/industry-mixer-22.jpg", alt: "sem-2-industry-mixer photo 22"},
      { src: "sem-2-industry-mixer/industry-mixer-23.jpg", alt: "sem-2-industry-mixer photo 23"},
      { src: "sem-2-industry-mixer/industry-mixer-24.jpg", alt: "sem-2-industry-mixer photo 24"},
      { src: "sem-2-industry-mixer/industry-mixer-25.jpg", alt: "sem-2-industry-mixer photo 25"},
      { src: "sem-2-industry-mixer/industry-mixer-26.jpg", alt: "sem-2-industry-mixer photo 26"},
      { src: "sem-2-industry-mixer/industry-mixer-27.jpg", alt: "sem-2-industry-mixer photo 27"},
      { src: "sem-2-industry-mixer/industry-mixer-28.jpg", alt: "sem-2-industry-mixer photo 28"},
      { src: "sem-2-industry-mixer/industry-mixer-29.jpg", alt: "sem-2-industry-mixer photo 29"},
      { src: "sem-2-industry-mixer/industry-mixer-30.jpg", alt: "sem-2-industry-mixer photo 30"},
      { src: "sem-2-industry-mixer/industry-mixer-31.jpg", alt: "sem-2-industry-mixer photo 31"},
      { src: "sem-2-industry-mixer/industry-mixer-32.jpg", alt: "sem-2-industry-mixer photo 32"},
      { src: "sem-2-industry-mixer/industry-mixer-33.jpg", alt: "sem-2-industry-mixer photo 33"},
      { src: "sem-2-industry-mixer/industry-mixer-34.jpg", alt: "sem-2-industry-mixer photo 34"},
      { src: "sem-2-industry-mixer/industry-mixer-35.jpg", alt: "sem-2-industry-mixer photo 35"},
      { src: "sem-2-industry-mixer/industry-mixer-36.jpg", alt: "sem-2-industry-mixer photo 36"},
      { src: "sem-2-industry-mixer/industry-mixer-37.jpg", alt: "sem-2-industry-mixer photo 37"},
      { src: "sem-2-industry-mixer/industry-mixer-38.jpg", alt: "sem-2-industry-mixer photo 38"},
      { src: "sem-2-industry-mixer/industry-mixer-39.jpg", alt: "sem-2-industry-mixer photo 39"},
      { src: "sem-2-industry-mixer/industry-mixer-40.jpg", alt: "sem-2-industry-mixer photo 40"},
      { src: "sem-2-industry-mixer/industry-mixer-41.jpg", alt: "sem-2-industry-mixer photo 41"},
      { src: "sem-2-industry-mixer/industry-mixer-42.jpg", alt: "sem-2-industry-mixer photo 42"},
      { src: "sem-2-industry-mixer/industry-mixer-43.jpg", alt: "sem-2-industry-mixer photo 43"},
      { src: "sem-2-industry-mixer/industry-mixer-44.jpg", alt: "sem-2-industry-mixer photo 44"},
      { src: "sem-2-industry-mixer/industry-mixer-45.jpg", alt: "sem-2-industry-mixer photo 45"},
    ],
  },

   "SEM 2 Pub Golf": {
    photos: [
      { src: "sem-2-pub-golf/pub-golf-1.jpeg", alt: "sem-2-pub-golf photo 1"},
      { src: "sem-2-pub-golf/pub-golf-2.jpeg", alt: "sem-2-pub-golf photo 2"},
      { src: "sem-2-pub-golf/pub-golf-3.jpeg", alt: "sem-2-pub-golf photo 3"},
      { src: "sem-2-pub-golf/pub-golf-4.jpeg", alt: "sem-2-pub-golf photo 4"},
      { src: "sem-2-pub-golf/pub-golf-5.jpg", alt: "sem-2-pub-golf photo 5"},
      { src: "sem-2-pub-golf/pub-golf-6.jpg", alt: "sem-2-pub-golf photo 6"},
      { src: "sem-2-pub-golf/pub-golf-7.jpg", alt: "sem-2-pub-golf photo 7"},
      { src: "sem-2-pub-golf/pub-golf-8.jpg", alt: "sem-2-pub-golf photo 8"},
      { src: "sem-2-pub-golf/pub-golf-9.jpg", alt: "sem-2-pub-golf photo 9"},
      { src: "sem-2-pub-golf/pub-golf-10.jpeg", alt: "sem-2-pub-golf photo 10"},
      { src: "sem-2-pub-golf/pub-golf-11.jpg", alt: "sem-2-pub-golf photo 11"},
      { src: "sem-2-pub-golf/pub-golf-12.jpg", alt: "sem-2-pub-golf photo 12"},
      { src: "sem-2-pub-golf/pub-golf-13.jpg", alt: "sem-2-pub-golf photo 13"},
      { src: "sem-2-pub-golf/pub-golf-14.jpg", alt: "sem-2-pub-golf photo 14"},
      { src: "sem-2-pub-golf/pub-golf-15.jpg", alt: "sem-2-pub-golf photo 15"},
      { src: "sem-2-pub-golf/pub-golf-16.jpg", alt: "sem-2-pub-golf photo 16"},
      { src: "sem-2-pub-golf/pub-golf-17.jpg", alt: "sem-2-pub-golf photo 17"},
      { src: "sem-2-pub-golf/pub-golf-18.jpg", alt: "sem-2-pub-golf photo 18"},
      { src: "sem-2-pub-golf/pub-golf-19.jpg", alt: "sem-2-pub-golf photo 19"},
      { src: "sem-2-pub-golf/pub-golf-20.jpg", alt: "sem-2-pub-golf photo 20"},
      { src: "sem-2-pub-golf/pub-golf-21.jpg", alt: "sem-2-pub-golf photo 21"},
      { src: "sem-2-pub-golf/pub-golf-22.jpg", alt: "sem-2-pub-golf photo 22"},
      { src: "sem-2-pub-golf/pub-golf-23.jpg", alt: "sem-2-pub-golf photo 23"},
      { src: "sem-2-pub-golf/pub-golf-24.jpg", alt: "sem-2-pub-golf photo 24"},
    ],
  },

   "SEM 2 Trivia": {
    photos: [
      { src: "sem-2-trivia/trivia-1.jpg", alt: "sem-2-trivia photo 1"},
      { src: "sem-2-trivia/trivia-2.jpg", alt: "sem-2-trivia photo 2"},
      { src: "sem-2-trivia/trivia-3.jpg", alt: "sem-2-trivia photo 3"},
      { src: "sem-2-trivia/trivia-3.jpg", alt: "sem-2-trivia photo 3"},
    ],
  },

  "SEM 2 Welcome Night": {
    photos: [
      { src: "sem-2-welcome-night/sem-2-welcome-night-1.jpeg", alt: "sem-2-welcome-night photo 1"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-2.jpeg", alt: "sem-2-welcome-night photo 2"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-3.jpeg", alt: "sem-2-welcome-night photo 3"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-4.jpeg", alt: "sem-2-welcome-night photo 4"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-5.jpeg", alt: "sem-2-welcome-night photo 5"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-6.jpeg", alt: "sem-2-welcome-night photo 6"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-7.jpeg", alt: "sem-2-welcome-night photo 7"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-8.jpeg", alt: "sem-2-welcome-night photo 8"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-9.jpg", alt: "sem-2-welcome-night photo 9"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-10.jpg", alt: "sem-2-welcome-night photo 10"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-11.jpg", alt: "sem-2-welcome-night photo 11"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-12.jpg", alt: "sem-2-welcome-night photo 12"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-13.jpg", alt: "sem-2-welcome-night photo 13"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-14.jpg", alt: "sem-2-welcome-night photo 14"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-15.jpg", alt: "sem-2-welcome-night photo 15"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-16.jpg", alt: "sem-2-welcome-night photo 16"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-17.jpg", alt: "sem-2-welcome-night photo 17"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-18.jpg", alt: "sem-2-welcome-night photo 18"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-19.jpg", alt: "sem-2-welcome-night photo 19"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-20.jpg", alt: "sem-2-welcome-night photo 20"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-21.jpg", alt: "sem-2-welcome-night photo 21"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-22.jpg", alt: "sem-2-welcome-night photo 22"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-23.jpg", alt: "sem-2-welcome-night photo 23"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-24.jpg", alt: "sem-2-welcome-night photo 24"},
      { src: "sem-2-welcome-night/sem-2-welcome-night-25.jpg", alt: "sem-2-welcome-night photo 25"},
    ],
  },


};

/* ------------------------------------------------------------------ */
/* CAROUSEL                                                            */
/* ------------------------------------------------------------------ */

function PhotoCarousel({
  photos,
  autoPlayMs = 0, // 0 = no autoplay
  aspectRatio = 3 / 2,
}: {
  photos: Photo[];
  autoPlayMs?: number;
  aspectRatio?: number;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const reduceMotion = usePrefersReducedMotion();
  const count = photos.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (!autoPlayMs || paused || reduceMotion || count < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), autoPlayMs);
    return () => clearInterval(id);
  }, [autoPlayMs, paused, reduceMotion, count]);

  if (count === 0) return <Text>No photos yet.</Text>;

  const navStyle = {
    isRound: true,
    size: "md",
    position: "absolute" as const,
    top: "40%",
    boxShadow: "md",
    bg: "whiteAlpha.900",
    color: "gray.800",
    _hover: { bg: "white" },
  };

  return (
    <Box
      position="relative"
      role="group"
      aria-roledescription="carousel"
      aria-label="Photo gallery"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Box
        overflow="hidden"
        rounded="lg"
        tabIndex={0}
        _focusVisible={{ outline: "3px solid", outlineColor: "orange.400", outlineOffset: "3px" }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(index - 1);
          if (e.key === "ArrowRight") go(index + 1);
        }}
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? index + 1 : index - 1);
        }}
        onPointerCancel={() => (startX.current = null)}
      >
        <Flex
          transform={`translateX(-${index * 100}%)`}
          transition={reduceMotion ? "none" : "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)"}
        >
          {photos.map((photo, i) => (
            <Box
              key={photo.src + i}
              as="figure"
              m={0}
              flex="0 0 100%"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== index}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                w="100%"
                h="60vh"
                objectFit="contain"
                bg="blackAlpha.800"
                loading={i === 0 ? "eager" : "lazy"}
                draggable={false}
              />
            </Box>
          ))}
        </Flex>
      </Box>

      {count > 1 && (
        <>
          <IconButton {...navStyle} left={3} aria-label="Previous photo" icon={<LuChevronLeft />} onClick={() => go(index - 1)} />
          <IconButton {...navStyle} right={3} aria-label="Next photo" icon={<LuChevronRight />} onClick={() => go(index + 1)} />
          <Flex justify="center" gap={2} mt={4}>
            {photos.map((_, i) => (
              <Box
                key={i}
                as="button"
                type="button"
                aria-label={`Go to photo ${i + 1}`}
                aria-current={i === index}
                onClick={() => go(i)}
                w="10px"
                h="10px"
                rounded="full"
                bg={i === index ? "orange.500" : "gray.300"}
                transform={i === index ? "scale(1.25)" : undefined}
                _focusVisible={{ outline: "3px solid", outlineColor: "orange.400", outlineOffset: "2px" }}
              />
            ))}
          </Flex>
        </>
      )}
    </Box>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

export default function GalleryPage() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selected, setSelected] = useState<string | null>(null);
  const gallery = selected ? EVENTS[selected] : null;

  const openEvent = (name: string) => {
    setSelected(name);
    onOpen();
  };

  return (
    <div>

      <Header active="photos" />

      <div>

        <Box className="py-40"
          bgImage={"url('/logo-extended-vision.png')"}
          bgPosition={"25% 50%"}
          bgRepeat={"no-repeat"}
          bgSize={"cover"}>
        </Box>

        <Box className="m-5 mb-8 p-2 text-center"
          bgGradient="linear(to-r, orange.100, orange.300)"
          shadow="md"
          borderRadius={20}>
          <Heading style={headingFont.style} size="xl" fontWeight={"semibold"}>Photo Gallery</Heading>
        </Box>

      </div>

      <div className="mx-3">

        <Grid gap={5} templateColumns={"repeat(3, 1fr)"} className="my-5 mx-2">

          {Object.keys(EVENTS).map((name) => (
            <GridItem key={name}>
              <Card as="button" type="button" onClick={() => openEvent(name)}
                aria-label={`Open ${name} photos`}
                className="text-lg m-auto text-center justify-center transition hover:scale-103 h-50 w-full"
                bgColor={"black"} textColor={"white"}
                _hover={{ shadow: "lg", bgColor: "orange.500", textColor: "white" }}
                _focusVisible={{ outline: "3px solid", outlineColor: "orange.300", outlineOffset: "3px" }}>
                <div className="align-center">
                  <Heading style={cursiveFont.style} size="lg" fontWeight={"medium"} marginBlock={5}>{name}</Heading>
                  <SunIcon boxSize={10} className="m-auto" />
                </div>
              </Card>
            </GridItem>
          ))}

        </Grid>

        <Box className="m-2 my-8 p-2 text-center"
          bgGradient="linear(to-r, orange.100, orange.300)"
          shadow="md"
          borderRadius={20}>
          <p style={bodyFont.style}>If you missed out on photos for an event, shoot us an email at: </p>
          <a href="mailto:firengineering@rmit.com.au"><EmailIcon /> <u>firengineering@rmit.edu.au</u></a>
        </Box>

      </div>

      {/* One modal, reused for every event. Its content unmounts on close, so each
          carousel starts back on its first photo. */}
      <Modal isOpen={isOpen} onClose={onClose} size="4xl" isCentered scrollBehavior="inside">
        <ModalOverlay bg="blackAlpha.700" />
        <ModalContent mx={4}>
          <ModalHeader style={cursiveFont.style} fontWeight="medium" fontSize="2xl">
            {selected}
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {gallery && <PhotoCarousel key={selected} photos={gallery.photos} />}
          </ModalBody>
        </ModalContent>
      </Modal>

    </div>
  )
}