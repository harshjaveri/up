// Every picture on the site is listed here. To swap in a real photograph,
// replace the file in assets/images (same name) and update its alt text below.
// Static imports give each file a hashed URL, so browsers never show a stale one.
import unipole from '@/assets/images/hero.webp'
import highway from '@/assets/images/outdoor.webp'
import printer from '@/assets/images/large.webp'
import posters from '@/assets/images/posters.webp'
import banners from '@/assets/images/banners.webp'
import drawings from '@/assets/images/cad.webp'
import platform from '@/assets/images/station.webp'
import shelter from '@/assets/images/shelter.webp'
import structure from '@/assets/images/structure.webp'
import atrium from '@/assets/images/atrium.webp'
import type { Picture } from '@/types'

export const images = {
  unipole:   { src: unipole,   alt: 'Model of a large olive Upendra Publicity hoarding on a single column between office blocks' },
  highway:   { src: highway,   alt: 'Model of four hoardings receding along one side of a highway' },
  printer:   { src: printer,   alt: 'Model of a roll-fed printer with a wide printed sheet running out across the floor' },
  posters:   { src: posters,   alt: 'Model of five framed posters in a row on a concrete wall, with people for scale' },
  banners:   { src: banners,   alt: 'Model of tall vertical banners hung between the columns of a building' },
  drawings:  { src: drawings,  alt: 'Plotted floor plans on a table with a small building model standing on them' },
  platform:  { src: platform,  alt: 'Model of a railway platform at night lined with backlit panels' },
  shelter:   { src: shelter,   alt: 'Model of a bus shelter with a wide panel at the back and a portrait panel at the side' },
  structure: { src: structure, alt: 'Model of a hoarding seen from behind, showing the steel frame, columns and ladder' },
  atrium:    { src: atrium,    alt: 'Model of three long banners hanging in the atrium of a shopping mall' },
} satisfies Record<string, Picture>
