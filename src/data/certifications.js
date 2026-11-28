/* ======================================================
   CERTIFICATIONS
   Certificate files live in src/assets/certificates/.
   Drop in a file named like `file` below (pdf / jpg / png / webp)
   and it is picked up automatically at build time.
====================================================== */

const certificateFiles = import.meta.glob("/src/assets/certificates/*.{pdf,jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default"
})

const findFile = (baseName) => {
  const entry = Object.entries(certificateFiles).find(([path]) =>
    path.split("/").pop().replace(/\.[^.]+$/, "") === baseName
  )

  if (!entry) return null

  const [path, url] = entry
  const ext = path.split(".").pop().toLowerCase()

  return { url, isImage: ext !== "pdf" }
}

export const toefl = {
  id: "toefl",
  name: "TOEFL ITP",
  fullName: "Test of English as a Foreign Language — Institutional Testing Program, Level 1",
  issuer: "ETS",
  issuerFull: "Educational Testing Service (ETS)",
  score: 560,
  scale: { min: 310, max: 677 },
  level: "Silver",
  cefr: "B2",
  testDate: "15 Sep 2026",
  venue: "Universitas Negeri Surabaya",
  sections: [
    { name: "Listening Comprehension", score: 58, min: 31, max: 68, cefr: "B2" },
    { name: "Structure & Written Expression", score: 54, min: 31, max: 68, cefr: "B2" },
    { name: "Reading Comprehension", score: 56, min: 31, max: 67, cefr: "B2" }
  ],
  file: "toefl-ets",
  certificate: findFile("toefl-ets")
}

export default [toefl]
