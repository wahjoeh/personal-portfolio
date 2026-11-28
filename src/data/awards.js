/* ======================================================
   AWARDS & RECOGNITION
   Certificate images live in src/assets/awards/.
====================================================== */

import essayUdayana from "@/assets/awards/essay-udayana.jpg"
import innovilleague from "@/assets/awards/innovilleague.jpg"
import ambassadorMbkm from "@/assets/awards/ambassador-mbkm.jpg"

export default [
  {
    id: "innovilleague-2025",
    rank: "3rd Place",
    title: "Innovilleague 2025",
    subtitle: "Student League for Community Empowerment Innovation",
    organizer: "Coordinating Ministry for Community Empowerment of the Republic of Indonesia",
    organizerShort: "Kemenko PM RI",
    date: "2025",
    level: "National",
    team: "Team Simpul Asa",
    description:
      "Won third place in a national innovation competition with Team Simpul Asa, developing an innovation for community empowerment.",
    icon: "fa-solid fa-trophy",
    image: innovilleague,
    portrait: true
  },
  {
    id: "essay-udayana-2024",
    rank: "3rd Place",
    title: "Essay Competition — Inovasi Sains 2024",
    subtitle: "Empowering students through science & technology innovation toward Indonesia Emas 2045",
    organizer: "BEM FMIPA Universitas Udayana",
    organizerShort: "Universitas Udayana",
    date: "Oct 2024",
    level: "",
    team: "",
    description:
      "Awarded third place in the essay competition of Inovasi Sains 2024, held online on 19–20 October 2024.",
    icon: "fa-solid fa-pen-nib",
    image: essayUdayana,
    portrait: false
  },
  {
    id: "ambassador-pmma-2026",
    rank: "Ambassador",
    title: "Academic Mobility Ambassador",
    subtitle: "Subdirectorate of Student Exchange and Academic Mobility (PMMA)",
    organizer: "State University of Surabaya (UNESA)",
    organizerShort: "UNESA",
    date: "Apr 2026",
    level: "",
    team: "",
    description:
      "Recognized for commitment, integrity, and outstanding contributions in developing and promoting academic mobility programs at national and international levels.",
    icon: "fa-solid fa-earth-asia",
    image: ambassadorMbkm,
    portrait: false
  }
]
