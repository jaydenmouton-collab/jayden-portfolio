// The Little projects book. Every 4 projects make one spread (two pages).
//
// Fields:
//   title, date            shown under the polaroid
//   pill1, pill2, pill3    tool / type chips (pill2 and pill3 are optional)
//   body                   one or two sentences
//   img                    polaroid picture (put files in /public/media)
//   video                  clicking the polaroid opens this video in a pop-over
//   link                   …or opens this website in a new tab instead
//   idea                   label shown when there is no picture yet
export const LITTLE_PROJECTS = [
  {
    title: 'Lawfirm Outreach',
    date: 'November 2026',
    pill1: 'Figma',
    pill2: 'Claude',
    pill3: 'Website',
    body: 'Pitching home page redesigns to businesses due a refresh. Each one is capped at 4 hours, with Claude speeding up the design.',
    idea: 'Project 1 visual',
    video: '/media/b242339cb6418323e9657bfca3dea476.mp4',
    img: '/media/59136539a4ceafc3a6bd9b11672bc694.webp',
  },
  {
    title: 'CitySightseeing Cape Town',
    date: 'September 2026',
    pill1: 'Figma',
    pill2: 'Website',
    body: 'A collaborative web design for City Sightseeing, who run Cape Town\u2019s red hop-on hop-off bus tours, plus day trips to spots like Cape Point and the Winelands.',
    idea: 'Project 2 visual',
    link: 'https://citysightseeing.co.za/en',
    video: '',
    img: '/media/1a580a9996d10902c2165fe68fd8b325.webp',
  },
  {
    title: 'Optometrist Outreach',
    date: 'November 2026',
    pill1: 'Figma',
    pill2: 'Claude',
    pill3: 'Website',
    body: 'A cold pitch to VDM Optometrists, a family eye care practice in the Western Cape. I redesigned their home page, sped up with Claude, and sent it to see what they\u2019d say.',
    idea: 'Project 3 visual',
    video: '/media/97276eba252ddc4a9b772227ec34a598.mp4',
    img: '/media/10ca3befee631792b14436e7485011ef.webp',
  },
  // Little project 4: placeholder until the real details are in.
  {
    title: '[Little project 4]',
    date: '[Month 2026]',
    pill1: '[Figma]',
    pill2: '[Website]',
    body: '[One or two sentences on what it is and why you made it.]',
    idea: 'Project 4 visual',
    video: '',
    img: '',
  },
];
