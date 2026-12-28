const commons = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`

export const busGallerySource = {
  title: 'Sri Vijaya Durga Travels — operator gallery on redBus',
  url: 'https://www.redbus.in/travels/sri-vijaya-durga-travels',
}

export const destinationCredits = {
  rajamahendravaram: {
    file: 'Sunset at Godavri.JPG',
    usedFor: 'Rajamahendravaram (start)',
  },
  vijayawada: {
    file: 'Kanakadurga Temple gopuram.jpg',
    usedFor: 'Kanaka Durga Temple, Vijayawada',
  },
  yadadri: {
    file: 'Yadadri Temple on the hilltop.jpg',
    usedFor: 'Yadadri Lakshmi Narasimha Swamy Temple',
  },
  koradi: {
    file: 'SHREE MAHALAXMI JAGDAMBA KORADI.jpg',
    usedFor: 'Shri Mahalaxmi Jagdamba Temple, Koradi',
  },
  jabalpur: {
    file: 'Bhedaghat Jbp.jpg',
    usedFor: 'Bhedaghat, Jabalpur',
  },
  chitrakoot: {
    file: 'Mandakini river in chitrkoot.jpg',
    usedFor: 'Ramghat, Chitrakoot',
  },
  prayagraj: {
    file: 'NorthIndiaCircuit 250.jpg',
    usedFor: 'Triveni Sangam, Prayagraj',
  },
  ayodhya: {
    file: 'Shri Ram Janambhoomi Mandir, Ayodhya Dham.jpg',
    usedFor: 'Shri Ram Janmabhoomi Mandir, Ayodhya',
  },
  annapurna: {
    file: 'Varanasi 110n Annapurna Darbar (34650466720).jpg',
    usedFor: 'Annapurna Devi Mandir, Varanasi',
  },
  vishalakshi: {
    file: 'காசி விசாலாட்சி கோயில்.jpg',
    usedFor: 'Vishalakshi Temple, Varanasi',
  },
  kaalBhairav: {
    file: 'The Vice President of Bharat, Shri C. P. Radhakrishnan and the Chief Minister of Uttar Pradesh, Shri Yogi Adityanath offer prayers at Shri Kaal Bhairav Temple in Varanasi.jpg',
    usedFor: 'Kaal Bhairav Mandir, Varanasi',
  },
  sankatMochan: {
    file: 'Sankat Mochan temple entrance, Varanasi - IRCTC 2017 (1).jpg',
    usedFor: 'Sankat Mochan Hanuman Temple, Varanasi',
  },
  durgaKund: {
    file: 'Durga Temple gate.JPG',
    usedFor: 'Durga Kund (Durga Mandir), Varanasi',
  },
  tulsiManas: {
    file: 'Manas Mandir.jpg',
    usedFor: 'Tulsi Manas Mandir, Varanasi',
  },
  newVishwanath: {
    file: 'New Vishwanath Temple at BHU.jpg',
    usedFor: 'New Vishwanath Temple, BHU',
  },
  dashashwamedh: {
    file: 'Dasaswamedh ghat-varanasi_india-andres_larin.jpg',
    usedFor: 'Dashashwamedh Ghat, Varanasi',
  },
  manikarnika: {
    file: 'Manikarnika Ghat, Varanasi, Uttar Pradesh, India (2011) 5.jpg',
    usedFor: 'Manikarnika Ghat, Varanasi',
  },
  kashiVishwanath: {
    file: 'Kashi Vishwanath Temple in 2025.jpg',
    usedFor: 'Kashi Vishwanath Temple, Varanasi',
  },
  sarnath: {
    file: 'Ancient Buddhist monasteries near Dhamekh Stupa Monument Site, Sarnath.jpg',
    usedFor: 'Sarnath — Dhamek Stupa & ruins',
  },
  gaya: {
    file: 'Vishnupad Temple,Updated.jpg',
    usedFor: 'Vishnupad Temple, Gaya',
  },
  bodhgaya: {
    file: 'Mahabodhitemple.jpg',
    usedFor: 'Mahabodhi Temple, Bodh Gaya',
  },
  bhadrachalam: {
    file: 'Sri sita rama temple bhadrachalam temple view.jpg',
    usedFor: 'Sita Ramachandraswamy Temple, Bhadrachalam',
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
  title: c.file.replace(/\.(jpe?g|png)$/i, '').replaceAll('_', ' '),
  file: c.file,
  usedFor: c.usedFor,
  sourceUrl: commons(c.file),
  license: 'Free licence shown on the Wikimedia Commons file page',
}))

export const brandCredits = [
  {
    id: 'logo',
    title: 'SVDT official logo',
    usedFor: 'Header, footer, About page and favicon',
    sourceUrl: 'https://gst-contracts.s3.amazonaws.com/uploads/bcc/cms/asset/avatar/7881/logo.png',
    archivedFrom:
      'http://web.archive.org/web/20230223131316/http://www.srivijayadurgatravels.com/',
    note: 'Operator-published logo from SVDT’s earlier official website (archived 23 Feb 2023). Not redrawn, recoloured or AI-generated.',
  },
  {
    id: 'favicon',
    title: 'SVDT favicon',
    usedFor: 'Browser tab icon',
    sourceUrl: 'https://gst-contracts.s3.amazonaws.com/uploads/bcc/cms/asset/avatar/7924/fav-icon.png',
    archivedFrom:
      'http://web.archive.org/web/20230223131316/http://www.srivijayadurgatravels.com/',
    note: 'Operator-published favicon from the earlier official website.',
  },
  {
    id: 'fleet',
    title: 'SVDT coach & interior photographs',
    usedFor: 'Home fleet highlights, Our Buses, About page',
    sourceUrl: busGallerySource.url,
    note: 'Actual SVDT operator-gallery images from redBus. Photo rights remain with their respective owners; confirm reuse permission with SVDT before public launch.',
  },
]
