const commons = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`

export const busGallerySource = {
  title: 'Sri Vijaya Durga Travels — operator gallery on redBus',
  url: 'https://www.redbus.in/travels/sri-vijaya-durga-travels',
}

export const destinationCredits = {
  rajamahendravaram: {
    file: 'Sunset at Godavri.JPG',
    usedFor: 'Rajamahendravaram (home and final stop)',
  },
  vijayawada: {
    file: 'Kanakadurga Temple gopuram.jpg',
    usedFor: 'Kanaka Durga Temple, Vijayawada',
  },
  annavaram: {
    file: 'East gopuram at Annavaram Temple 01.jpg',
    usedFor: 'Sri Satyanarayana Swamy Temple, Annavaram',
  },
  anakapalli: {
    file: 'Nookalamma Thalli Temple.jpg',
    usedFor: 'Sri Nookambika Ammavari Temple, Anakapalli',
  },
  simhachalam: {
    file: 'Sri Varaha Lakshmi Narasimha temple, Simhachalam.jpg',
    usedFor: 'Sri Varaha Lakshmi Narasimha Temple, Simhachalam',
  },
  arasavalli: {
    file: 'Arasavilli Sri Suryanarayanamurty Remple of Srikakulam. Andhrapradesh (4).JPG',
    usedFor: 'Sri Suryanarayana Swamy Temple, Arasavalli',
  },
  srikurmam: {
    file: 'Srikurmam Temple view Srikakulam.jpg',
    usedFor: 'Sri Kurmanatha Temple, Srikurmam',
  },
  mukhalingam: {
    file: "Main entrance of the temple with Three Dome's.jpg",
    usedFor: 'Sri Mukhalingeswara Swamy Temple, Mukhalingam',
  },
  bhubaneswar: {
    file: 'Lingaraj Temple , Bhubaneswar.jpg',
    usedFor: 'Lingaraj Temple, Bhubaneswar',
  },
  konark: {
    file: 'Konarka Temple.jpg',
    usedFor: 'Konark Sun Temple',
  },
  puri: {
    file: 'Shri Jagannath temple.jpg',
    usedFor: 'Shri Jagannath Temple, Puri',
  },
  sakshigopal: {
    file: 'Gopalaji temple.jpg',
    usedFor: 'Sri Sakshigopal Temple, Sakhigopal',
  },
  dakshineswar: {
    file: 'Dakhineshwar Temple beside the Hoogly, West Bengal.JPG',
    usedFor: 'Dakshineswar Kali Temple, Kolkata',
  },
  kalighat: {
    file: 'Kalighat Kali Temple after renovation.jpg',
    usedFor: 'Kalighat Kali Temple, Kolkata',
  },
  gaya: {
    file: 'Vishnupad Temple,Updated.jpg',
    usedFor: 'Vishnupad Temple, Gaya',
  },
  bodhgaya: {
    file: 'Mahabodhitemple.jpg',
    usedFor: 'Mahabodhi Temple, Bodh Gaya',
  },
  kashiVishwanath: {
    file: 'Kashi Vishwanath Temple in 2025.jpg',
    usedFor: 'Kashi Vishwanath Temple, Varanasi',
  },
  ayodhya: {
    file: 'Shri Ram Janambhoomi Mandir, Ayodhya Dham.jpg',
    usedFor: 'Shri Ram Janmabhoomi Mandir, Ayodhya',
  },
  alopiDevi: {
    file: 'Alop Shankari Devi Mandir.jpg',
    usedFor: 'Alopi Devi Mandir, Prayagraj (Allahabad)',
  },
  prayagraj: {
    file: 'NorthIndiaCircuit 250.jpg',
    usedFor: 'Triveni Sangam, Prayagraj',
  },
  mankameshwar: {
    file: 'Golden domes of Mankameshwar Temple courtyard, Prayagraj (2026-12-24).jpg',
    usedFor: 'Mankameshwar Temple, Prayagraj (Prayag)',
  },
  kanakaMahalakshmi: {
    title: 'Sri Kanaka Mahalakshmi Ammavari Devasthanam — official gallery',
    file: 'Official temple gallery, skmlt.in (image 1)',
    fileLabel: 'Source',
    usedFor: 'Sri Kanaka Mahalakshmi Ammavari Devasthanam, Visakhapatnam',
    sourceUrl: 'https://skmlt.in/',
    linkLabel: 'Visit temple site',
    license: 'Official temple website photograph; rights remain with the temple',
    note: 'Photograph of the presiding deity published in the temple’s own website gallery. It is not under a Wikimedia Commons licence; confirm reuse permission with Sri Kanaka Mahalakshmi Ammavari Devasthanam before public launch.',
  },
  kailasagiri: {
    file: 'Kailasagiri.jpg',
    usedFor: 'Kailasagiri, Visakhapatnam',
  },
  srisailam: {
    file: 'Entrance of Srisailam temple.jpg',
    usedFor: 'Mallikarjuna Temple, Srisailam',
  },
  rameshwaram: {
    file: 'Rameswaram Temple Corridor.jpg',
    usedFor: 'Ramanathaswamy Temple, Rameswaram',
  },
  sabarimala: {
    file: 'Idol of Lord Ayyappa in a Hall at Sabarimala.jpg',
    usedFor: 'Sabarimala Ayyappa Swamy Temple',
  },
  shirdi: {
    file: 'Samadhi Mandir of Shirdi Sai Baba.jpg',
    usedFor: 'Sai Baba Samadhi Mandir, Shirdi',
  },
  'rameshwaram-corridor': {
    file: 'Ramanathaswamy temple corridor.JPG',
    usedFor: 'Rameswaram — additional corridor frame',
  },
  'sabarimala-18-steps': {
    file: '18 steps at sabarimala.jpg',
    usedFor: 'Sabarimala — the eighteen sacred steps',
  },
}

export const destinationCreditList = Object.entries(destinationCredits).map(([id, c]) => ({
  id,
  title: c.title || c.file.replace(/\.(jpe?g|png)$/i, '').replaceAll('_', ' '),
  file: c.file,
  fileLabel: c.fileLabel || 'Commons file',
  usedFor: c.usedFor,
  sourceUrl: c.sourceUrl || commons(c.file),
  linkLabel: c.linkLabel || 'View file page',
  license: c.license || 'Free licence shown on the Wikimedia Commons file page',
  note: c.note || '',
}))

export const brandCredits = [
  {
    id: 'logo',
    title: 'SVDT official logo (2026)',
    usedFor: 'Header, footer, Home and About plates, JSON-LD logo',
    sourceUrl: null,
    note: 'Official logo supplied by SVDT in 2026 (source file design-assets/source/brand/svdt-logo-2026.jpeg). Only the surrounding white margin was trimmed; colours, proportions and artwork are unchanged. Never redrawn, recoloured, stretched or AI-generated.',
  },
  {
    id: 'favicon',
    title: 'SVDT favicon',
    usedFor: 'Browser tab icon',
    sourceUrl: null,
    note: 'Temple crest taken from the same 2026 official logo and padded to 64 × 64 px on white. Not redrawn or AI-generated.',
  },
  {
    id: 'fleet',
    title: 'SVDT coach & interior photographs',
    usedFor: 'Home fleet highlights, Our Buses, About page',
    sourceUrl: busGallerySource.url,
    note: 'Actual SVDT operator-gallery images from redBus. Photo rights remain with their respective owners; confirm reuse permission with SVDT before public launch.',
  },
]
