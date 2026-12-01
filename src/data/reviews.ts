/**
 * Customer reviews shown on the homepage.
 *
 * Photos in /images/reviews are stock portraits from Unsplash (free to use
 * under the Unsplash License), not photos of the reviewers. Swap in real
 * customer photos, with permission, when you have them.
 */
export interface Review {
  name: string;
  /** File name in /images/reviews. */
  photo: string;
  text: string;
}

export const REVIEWS: Review[] = [
  {
    name: 'Nadia R.',
    photo: 'nadia.jpg',
    text: 'We picked charcoal shingles after FinalFix brought samples to our house. Seeing them against our red brick made the choice easy. I love how the roof looks from the street, especially above the front windows.',
  },
  {
    name: 'Daniel M.',
    photo: 'daniel.jpg',
    text: 'We had a ceiling stain that got bigger whenever rain blew against the back of the house. FinalFix looked at the pictures I’d taken and found a problem with the flashing. We’ve had two heavy rains since the repair, and the pencil mark I drew around the stain is still in the same place.',
  },
  {
    name: 'Amira K.',
    photo: 'amira.jpg',
    text: 'My mother planted the peonies along our house years ago, so I mentioned them when FinalFix came to quote the roof. On installation morning, the crew lead remembered and showed me how they’d protect the flower bed. Every plant came through fine. That meant a lot to me.',
  },
  {
    name: 'Marcus B.',
    photo: 'marcus.jpg',
    text: 'I had three roofing quotes on my kitchen table. FinalFix made theirs easy to understand, right down to the price per sheet if any wood underneath needed replacing. They found one damaged sheet, sent me a photo and checked with me first. The final bill was exactly what I expected.',
  },
  {
    name: 'Jenna L.',
    photo: 'jenna.jpg',
    text: 'Three weeks after buying our first home, I found a piece of shingle beside the recycling bin. FinalFix showed me where it had come from and explained how they could repair that section. I appreciated being able to ask all my first-time homeowner questions without feeling rushed.',
  },
  {
    name: 'Peter S.',
    photo: 'peter.jpg',
    text: 'I asked FinalFix whether a repair would show on our faded roof. They brought the closest colour match and told me I’d probably still notice it in direct sun. That’s exactly how it turned out. From the driveway it blends in well, and I appreciated the honest answer upfront.',
  },
  {
    name: 'Priya D.',
    photo: 'priya.jpg',
    text: 'We live in a semi, and our neighbour had questions about where our new shingles would meet his. FinalFix met both of us out front and walked us through it. They kept his parking spot clear during the work and checked his side for debris before leaving. The finished edge looks tidy from both driveways.',
  },
  {
    name: 'Owen T.',
    photo: 'owen.jpg',
    text: 'FinalFix called the afternoon before our installation because the forecast had changed. I had time to move my day off and rearrange the dog sitter, and we settled on a new date during that same call. The crew arrived as promised. I really appreciated getting the update before I had to chase anyone.',
  },
  {
    name: 'Sofia A.',
    photo: 'sofia.jpg',
    text: 'I was at work when FinalFix found soft wood under the old shingles. The crew lead sent a wide photo so I could recognize the corner of the house, then a close-up showing the damage. He gave me the price and waited for my approval. By the time I got home the roof was closed up, but I knew exactly what had been repaired.',
  },
  {
    name: 'Graham W.',
    photo: 'graham.jpg',
    text: 'My grandkids ride their bikes on our driveway, so loose nails were my biggest concern. After FinalFix moved the debris bin, one of the crew went back over the patch where it had been sitting. He also walked the side path with me before packing up. I was glad to see them give the cleanup that much attention.',
  },
  {
    name: 'Leila H.',
    photo: 'leila.jpg',
    text: 'I helped my dad arrange his roof replacement from another city. He prefers talking face to face, and I needed the dates and material choices in writing. FinalFix did both. When I visited that weekend, Dad had the shingle sample and the finished photos laid out on the kitchen table to show me.',
  },
  {
    name: 'Victor C.',
    photo: 'victor.jpg',
    text: 'Water used to sit in one corner of our flat garage roof for days. FinalFix checked the outlet and sketched the repair so I could understand what they were proposing. The first time it rained afterward, I went outside to check. It was good to finally see the water draining away.',
  },
  {
    name: 'Rachel F.',
    photo: 'rachel.jpg',
    text: 'Our side passage is barely wide enough for a green bin. FinalFix measured it before the job and worked out how to remove the old roofing without damaging the fence. I even showed them the trick to opening our sticky gate. The roof looks great, and the gate still closes with its usual little lift.',
  },
  {
    name: 'Hassan N.',
    photo: 'hassan.jpg',
    text: 'The plaster beside our chimney kept getting damp even though the shingles were fairly new. FinalFix traced it to the flashing and photographed the damaged corner when they took it apart. We waited through a few storms before repainting the bedroom wall. It’s stayed dry since the repair.',
  },
  {
    name: 'Emily J.',
    photo: 'emily.jpg',
    text: 'I work from home and had a presentation I couldn’t reschedule. FinalFix told me when the tear-off would be loudest, so I booked a meeting room for that morning. They texted when the driveway was clear and I could bring the car back. Those two updates made the day much easier.',
  },
  {
    name: 'Trevor P.',
    photo: 'trevor.jpg',
    text: 'We hired FinalFix for a small detached garage. They helped us choose a shingle close to the house colour without spending extra for an exact match that you’d barely see from the lane. The curled edges are gone, and the garage finally looks as well kept as the house.',
  },
  {
    name: 'Melissa V.',
    photo: 'melissa.jpg',
    text: 'The morning after FinalFix finished, I noticed a piece of trim near the porch looked crooked from the sidewalk. I sent a picture and they arranged to come back. After adjusting it, the installer stood with me in the exact spot where I’d taken the photo to make sure I was happy with it.',
  },
  {
    name: 'Adrian G.',
    photo: 'adrian.jpg',
    text: 'Our house came with almost no information about the old roof. After the replacement, FinalFix sent me the shingle details, installation date, warranty paperwork and photos of the decking. I saved everything together. If we ever need a matching repair, I know exactly which colour to ask for.',
  },
  {
    name: 'Kim O.',
    photo: 'kim.jpg',
    text: 'My husband uses a walker, so we needed a clear route from the car to the porch while the roof was being replaced. The FinalFix crew lead walked that route with us before unloading. When a delivery landed a bit close to the steps, they moved it right away so my husband had room to turn.',
  },
  {
    name: 'Ethan Y.',
    photo: 'ethan.jpg',
    text: 'After the ladders came down, the FinalFix crew lead stood across the street with me and pointed out the work above our bay window. He showed me photos of the valleys and vents that I couldn’t see from the ground. I’d read those terms on the quote, but seeing them on my own roof finally made them click.',
  },
];
