import fs from 'node:fs'
import path from 'node:path'
import https from 'node:https'

const root = process.cwd()

const targets = [
  // Hero
  {
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop',
    file: 'public/images/hero/woman-hair.jpg'
  },
  // Styles
  { url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=1200&auto=format&fit=crop', file: 'public/images/styles/box-braids.jpg' },
  { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop', file: 'public/images/styles/cornrows.jpg' },
  { url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop', file: 'public/images/styles/weave.jpg' },
  { url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop', file: 'public/images/styles/locs.jpg' },
  { url: 'https://images.unsplash.com/photo-1618375531918-6b716a21d3d8?q=80&w=1200&auto=format&fit=crop', file: 'public/images/styles/kids.jpg' },
  { url: 'https://images.unsplash.com/photo-1541260890185-c4f2a72c5a98?q=80&w=1200&auto=format&fit=crop', file: 'public/images/styles/twists.jpg' },
  // Products
  { url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1200&auto=format&fit=crop', file: 'public/images/products/braid-extensions.jpg' },
  { url: 'https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?q=80&w=1200&auto=format&fit=crop', file: 'public/images/products/wig.jpg' },
  { url: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1200&auto=format&fit=crop', file: 'public/images/products/rasta.jpg' },
  { url: 'https://images.unsplash.com/photo-1583753077131-4b3f1a2a497b?q=80&w=1200&auto=format&fit=crop', file: 'public/images/products/gel.jpg' },
  // Team
  { url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop', file: 'public/images/team/lari.jpg' },
  { url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop', file: 'public/images/team/amina.jpg' },
  { url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop', file: 'public/images/team/kevin.jpg' },
  // Gallery
  { url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1200&auto=format&fit=crop', file: 'public/images/gallery/1.jpg' },
  { url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=1200&auto=format&fit=crop', file: 'public/images/gallery/2.jpg' },
  { url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop', file: 'public/images/gallery/3.jpg' },
  { url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop', file: 'public/images/gallery/4.jpg' },
  { url: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1200&auto=format&fit=crop', file: 'public/images/gallery/5.jpg' },
  { url: 'https://images.unsplash.com/photo-1541260890185-c4f2a72c5a98?q=80&w=1200&auto=format&fit=crop', file: 'public/images/gallery/6.jpg' },
  // Testimonials
  { url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop', file: 'public/images/testimonials/fatma.jpg' },
  { url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop', file: 'public/images/testimonials/brian.jpg' },
  { url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop', file: 'public/images/testimonials/zainab.jpg' }
]

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
}

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest)
    https.get(url, (res) => {
      if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        // redirect
        res.destroy()
        download(res.headers.location, dest).then(resolve).catch(reject)
        return
      }
      if (res.statusCode !== 200) {
        reject(new Error('Failed to download ' + url + ' - ' + res.statusCode))
        return
      }
      res.pipe(file)
      file.on('finish', () => file.close(resolve))
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err))
    })
  })
}

async function main() {
  const dirs = [
    'public/images/hero',
    'public/images/styles',
    'public/images/products',
    'public/images/team',
    'public/images/gallery',
    'public/images/testimonials'
  ]
  dirs.forEach(d => ensureDir(path.join(root, d)))

  for (const t of targets) {
    const dest = path.join(root, t.file)
    if (fs.existsSync(dest)) continue
    process.stdout.write(`Downloading ${t.file}...\n`)
    await download(t.url, dest)
  }
  console.log('Images downloaded to /public/images')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})


