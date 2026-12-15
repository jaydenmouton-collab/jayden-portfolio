// Case study content: soulo
// Rendered by src/pages/CaseStudy.jsx. See README "Adding a case study" for every block type.
import React from 'react';

const study = {
  slug: 'soulo',
  title: 'Soulō · Wellness website',
  theme: { tint: '#FFF6D6', accent: '#F6DD9A', tape: 'rgba(246,221,154,0.85)', paperLine: 'rgba(214,180,90,0.35)', frame: 'scallop' },
  card: {
    name: 'Soulō',
    category: 'Website',
    year: '2025',
    tilt: '0.8deg',
    blurb: 'A seven-page home for a wellness coach’s story, services and products.',
    chips: ['Figma', 'Photoshop'],
    image: {
      src: '/media/a6efc97372983ff4b8477167620398ed.jpg',
      alt: 'The Soulō homepage on a laptop on a wooden sideboard',
      bg: '#F6D7A7',
    },
  },
  options: { reveal: 'arm' },
  hero: {
    logo: {
      src: '/media/5f37815ce3ccd5957f860af2920bf6c6.svg',
      alt: 'Soulō',
      style: { display: 'block', height: '29px', width: '124px', maxWidth: '100%' },
    },
    year: '2025',
    title: 'Wellness website',
    titleStyle: { fontSize: '88px' },
    intro:
      'A holistic wellness coach with a survival story, a podcast, products, events, and coaching. Scattered across a shared platform where she disappeared in the crowd. I designed her a home of her own.',
    introStyle: { fontSize: 'clamp(18px, 1.6vw, 22px)', maxWidth: 'none', width: '100%' },
    meta: {
      style: { margin: '14px 0 0', width: '100%', padding: '22px', display: 'flex', justifyContent: 'space-between' },
      groups: [
        {
          label: 'My role',
          chips: ['UX/UI Designer'],
        },
        {
          label: 'Tools',
          chips: ['Figma', 'Photoshop'],
        },
        {
          label: 'Team',
          pairs: true,
          chips: ['1 Designer (Me)', '1 Developer', '1 Project Manager'],
        },
      ],
    },
  },
  readTime: '≈ 4 min read',
  sections: [
    {
      id: 'cs-intro',
      nav: 'Intro',
      blocks: [
        {
          type: 'frame',
          style: { marginTop: '30px' },
          bg: '#D9BFA3',
          media: {
            type: 'image',
            src: '/media/55cb2f053bc13d6437641ec90fa2fd88.jpg',
            alt: 'The Soulō homepage on a laptop resting on a wooden sideboard in warm light',
          },
        },
        {
          type: 'two',
          style: { marginTop: '18px' },
          items: [
            {
              kind: 'shot',
              aspect: '816 / 578',
              bg: '#F2ECE3',
              tilt: '0.8deg',
              media: {
                type: 'image',
                src: '/media/6ea863824624a731e6d0e7f908ea4523.png',
                alt: 'Soulō about page hero: Meet Puja, with a photo of Pooja smiling',
              },
            },
            {
              kind: 'shot',
              aspect: '816 / 578',
              bg: '#F2ECE3',
              tilt: '-0.8deg',
              alt: true,
              media: {
                type: 'image',
                src: '/media/d5643ef9f9773761e7bd8ddc5f69b239.png',
                alt: 'Soulō get-in-touch form and green footer',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'cs-mission',
      nav: 'Mission',
      label: '02 · The mission',
      title: (
        <>
          {'She had everything to offer. '}
          <mark className="sc-mark">No one could find it.</mark>
        </>
      ),
      blocks: [
        {
          type: 'text',
          text: "Pooja is an all in one person, based in Kenya. But her digital presence was buried on a shared marketplace called Beyond Body, where dozens of local coaches competed for the same eyes. Her clients didn't know where to look. Her story, the part that makes her exceptional, wasn't visible at all.",
        },
        {
          type: 'shot',
          style: { marginTop: '16px' },
          aspect: '1664 / 1240',
          bg: '#F0EAE0',
          tilt: '-0.6deg',
          media: {
            type: 'video',
            sources: [
              {
                src: '/media/e2d47ad2fa61e2dfaa453ce2e03daf9c.webm',
                type: 'video/webm',
              },
              {
                src: '/media/0324db8c1ec2a801c00d204aa0ee6529.mp4',
                type: 'video/mp4',
              },
            ],
            poster: '/media/cd62ffa16c677dc4dcbb1cfcbabd1cc0.jpg',
            label: 'Animated diagram: Pooja as one dot among rings of other coaches around the Beyond Body logo',
            loop: true,
            playInView: true,
          },
        },
        {
          type: 'insight',
          style: {
            marginTop: 'clamp(48px, 7vh, 72px)',
            paddingTop: 'clamp(56px, 8vh, 84px)',
            borderTop: '2.5px dashed rgba(20,20,20,0.18)',
          },
          noteTilt: '-0.8deg',
          tag: 'Key insight',
          title: (
            <>
              {'Every competitor was selling. Nobody was '}
              <mark className="sc-mark">connecting.</mark>
            </>
          ),
          titleStyle: { fontSize: '32px' },
          body: 'I studied wellness and coaching websites across Kenya and globally. The pattern was the same, lead with services, list prices, call to action. For Pooja, the absence of identity was missed opportunity. Her story, surviving cancer and then rebuilding her health using the exact tools she now coaches others with.',
          bodyStyle: { fontSize: '16px' },
          media: {
            kind: 'shot',
            aspect: '1 / 1',
            bg: '#F8F0E5',
            tilt: '1deg',
            media: {
              type: 'image',
              src: '/media/628d7aadbf24ea95805617ed0e3797e4.jpg',
              alt: 'Hand-drawn sketch of two hands shaking: connection over selling',
            },
          },
        },
        {
          type: 'insight',
          flip: true,
          style: { marginTop: '34px' },
          noteTilt: '0.8deg',
          noteAlt: true,
          tag: 'Key insight',
          title: (
            <>
              {'Her podcast revealed '}
              <mark className="sc-mark">who she really is.</mark>
            </>
          ),
          titleStyle: { fontSize: '32px' },
          body: "I listened to Pooja's podcast, researching for voice, tone, and feeling. What came through was someone deeply caring, emotionally present, and spiritually grounded. She wanted the website to represent exactly that: caring, emotional, and spiritual. That became my design brief within the brief.",
          bodyStyle: { fontSize: '16px' },
          media: {
            kind: 'shot',
            aspect: '1 / 1',
            bg: '#F8EFE4',
            tilt: '-1deg',
            alt: true,
            media: {
              type: 'video',
              sources: [
                {
                  src: '/media/3a978cf11fd1afe6d6bacdf2a8e2116f.webm',
                  type: 'video/webm',
                },
                {
                  src: '/media/2dc59d1b5d96f453c67f43fb224cccd6.mp4',
                  type: 'video/mp4',
                },
              ],
              poster: '/media/f4770815e394a9937c3d2f5926cd18ac.jpg',
              label: "Pooja's podcast, The Search For Wellness, sliding up on a phone in a music app",
              playInView: true,
            },
          },
        },
      ],
    },
    {
      id: 'cs-solution',
      nav: 'Solution',
      stack: false,
      label: '03 · The solution',
      title: (
        <>
          {'Building an '}
          <mark className="sc-mark">all in one</mark>
          {' platform'}
        </>
      ),
      blocks: [
        {
          type: 'sub',
          style: { paddingTop: '22px' },
          blocks: [
            {
              type: 'text',
              text: "Version 1 launched with seven complete pages, each handling a distinct part of Pooja's offering. The homepage acts as a curated summary, her story, services, products and navigation tabs branching into each specialised section.",
            },
            {
              type: 'frame',
              wide: true,
              style: { transform: 'rotate(0.5deg)', marginTop: '8px', width: '100%' },
              bg: '#C0BBB4',
              media: {
                type: 'video',
                sources: [
                  {
                    src: '/media/3c69dd5e527afb0545321364d2e24b42.webm',
                    type: 'video/webm',
                  },
                  {
                    src: '/media/a0be048bab4102ae2bda29475dba8d04.mp4',
                    type: 'video/mp4',
                  },
                ],
                poster: '/media/df7fb2a6de9db28d77dd59dd5dd1a116.jpg',
                label: 'Soulō pages layering up: coaching, homepage and make a booking',
                playInView: true,
              },
            },
          ],
        },
        {
          type: 'sub',
          blocks: [
            {
              type: 'heading',
              text: (
                <>
                  {'Words that support - '}
                  <mark className="sc-mark">not claim to cure.</mark>
                </>
              ),
            },
            {
              type: 'text',
              text: 'Pooja is a cancer coach who sells products. Her original copy framed those products as solutions, a legal liability. The language needed to shift from "this fixes you" to "this supports your journey." I flagged the risk early and brought in a professional copywriter to rewrite the website content with the right tone. Every claim was reviewed to ensure it could not be misconstrued as a medical guarantee.',
            },
            {
              type: 'beforeAfter',
              style: { marginTop: '8px' },
              before: {
                label: 'Before',
                tagColor: '#FFE4DE',
                item: {
                  kind: 'card',
                  tilt: '-0.8deg',
                  content: (
                    <>
                      <p className="sc-p" style={{ margin: '0', fontSize: '17px' }}>
                        {'By using these alternative modalities, build daily habits that '}
                        <s style={{ textDecorationColor: '#C2361E', textDecorationThickness: '2px' }}>guarantee</s>
                        {' healing.'}
                      </p>
                      <svg className="sk-ink" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" style={{ flex: 'none' }}>
                        <circle cx="13" cy="13" r="10.5" fill="#FFE4DE" stroke="#141414" strokeWidth="2.4" />
                        <path d="M9 9 L17 17 M17 9 L9 17" stroke="#C2361E" strokeWidth="2.6" strokeLinecap="round" />
                      </svg>
                    </>
                  ),
                  style: { flexDirection: 'row', alignItems: 'flex-start', gap: '14px' },
                },
              },
              after: {
                label: 'After',
                tagColor: '#E7F2E2',
                item: {
                  kind: 'card',
                  alt: true,
                  tilt: '0.8deg',
                  content: (
                    <>
                      <p className="sc-p" style={{ margin: '0', fontSize: '17px' }}>
                        {'Reclaim your sense of agency and build daily habits that '}
                        <mark className="sc-mark">support</mark>
                        {' healing.'}
                      </p>
                      <svg className="sk-ink" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" style={{ flex: 'none' }}>
                        <circle cx="13" cy="13" r="10.5" fill="#E7F2E2" stroke="#141414" strokeWidth="2.4" />
                        <path
                          d="M8 13.5 L11.5 17 L18 9.5"
                          fill="none"
                          stroke="#2F9E57"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </>
                  ),
                  style: { flexDirection: 'row', alignItems: 'flex-start', gap: '14px' },
                },
              },
            },
          ],
        },
        {
          type: 'sub',
          blocks: [
            {
              type: 'heading',
              text: (
                <>
                  {'A version plan that '}
                  <mark className="sc-mark">protected</mark>
                  {' the budget - and the client'}
                </>
              ),
            },
            {
              type: 'text',
              text: (
                <>
                  The client was relocating mid-project. She couldn't confirm a physical address, finalize event listings, or lock in
                  product details. The project was scoped by hours, not deliverables, which meant every change cost real budget.
                  <br />
                  <br />
                  Rather than stall or speculate, I proposed a V1/V2 structure: launch what we can fully build now, and ring-fence the
                  remaining hours for a V2 pass once she'd settled. Pages that needed content she didn't yet have were hidden from
                  navigation in V1, present in the build, invisible to visitors, ready to activate.
                </>
              ),
            },
            {
              type: 'shot',
              style: { marginTop: '8px' },
              aspect: '832 / 500',
              bg: '#F0EAE0',
              tilt: '0.6deg',
              alt: true,
              media: {
                type: 'video',
                sources: [
                  {
                    src: '/media/ab8f0d2a12b9ca4a42ed1e05edcb9678.webm',
                    type: 'video/webm',
                  },
                  {
                    src: '/media/202f9d9f6a6cef0fdcef9b43e7447158.mp4',
                    type: 'video/mp4',
                  },
                ],
                poster: '/media/7495a225de9fa633c28f2d1ff6324820.jpg',
                label: 'Version 1 and Version 2 page plans building up as wireframe rows',
                playInView: true,
              },
            },
          ],
        },
      ],
    },
    {
      id: 'cs-research',
      nav: 'Research',
      label: '04 · Research & process',
      title: (
        <>
          {'From listener '}
          <mark className="sc-mark">to designer.</mark>
        </>
      ),
      blocks: [
        {
          type: 'text',
          text: (
            <>
              My research process began with immersion. I listened to Pooja's podcast to understand her perspective firsthand. Alongside
              this, I conducted a competitive audit of wellness coaches operating in Kenya and globally.
              <br />
              <br />
              Reviews were structured across project stages, wireframes, style tests, final design, and touch-up rounds.
            </>
          ),
        },
        {
          type: 'learnings',
          steps: true,
          style: { marginTop: '10px' },
          items: [
            {
              title: 'Research & Process',
              body: 'Podcast immersion and a competitive audit, then wireframes.',
              tilt: '-1deg',
            },
            {
              title: 'Style Testing',
              body: 'Style tests reviewed with Pooja before committing to a look.',
              tilt: '0.8deg',
              alt: true,
            },
            {
              title: 'Hi fidelity',
              body: 'Final design, then touch-up rounds.',
              tilt: '-0.5deg',
            },
          ],
        },
      ],
    },
    {
      id: 'cs-decisions',
      nav: 'Decisions',
      label: '05 · Design decisions',
      title: (
        <>
          {'The widget showed everyone. I made it '}
          <mark className="sc-mark">show her.</mark>
        </>
      ),
      blocks: [
        {
          type: 'text',
          text: 'Initially the client wanted an additional feature concerning her relationship with the collaborative platform beyond body. More than a technical fix, this became a conversation about brand clarity. I gently redirected the focus. The page became about her relationship with Burnbody, with Pooja as the draw. This was also an addition to the original brief — and one I was able to secure supplementary budget for.',
        },
        {
          type: 'frame',
          wide: true,
          style: { width: '100%', transform: 'rotate(0.8deg)', marginTop: '14px' },
          bg: '#EBE6DF',
          media: {
            type: 'video',
            sources: [
              {
                src: '/media/8911d903997fa1aea18dedf4c3d9ce62.webm',
                type: 'video/webm',
              },
              {
                src: '/media/6277d185f5307b6a420b0537e02a3a73.mp4',
                type: 'video/mp4',
              },
            ],
            poster: '/media/e2bea9f2adf2af2471b25479ea5e2a15.jpg',
            label: 'The Soulō x Beyond Body booking page scrolling, with Pooja as the focus',
            loop: true,
            playInView: true,
          },
          frameStyle: { aspectRatio: '400 / 251' },
        },
      ],
    },
    {
      id: 'cs-outcome',
      nav: 'Outcome',
      label: '06 · The outcome',
      title: (
        <>
          {'She saw '}
          <mark className="sc-mark">herself</mark>
          {' in it.'}
        </>
      ),
      blocks: [
        {
          type: 'text',
          text: 'Version 1 launched successfully. Pooja has referenced her satisfaction across multiple meetings since launch, consistently sharing how seen and represented she feels in the final design.',
        },
        {
          type: 'quote',
          style: { margin: '26px 0 0' },
          text: '“You really captured me and my work in the look of the website.”',
          textStyle: {
            margin: '0',
            fontFamily: "'Shantell Sans', system-ui, sans-serif",
            fontWeight: '700',
            fontSize: 'clamp(22px, 2.4vw, 30px)',
            lineHeight: '1.3',
          },
          cite: '— Pooja',
          citeStyle: { margin: '0.45em 0 0', fontWeight: '700', fontSize: '18px', lineHeight: '1.3em' },
        },
      ],
    },
    {
      id: 'cs-reflection',
      nav: 'Reflection',
      label: '07 · Key learnings',
      title: (
        <>
          {'What I’d carry '}
          <mark className="sc-mark">into the next one.</mark>
        </>
      ),
      blocks: [
        {
          type: 'learnings',
          style: { marginTop: '10px' },
          items: [
            {
              title: (
                <>
                  Content
                  <br />
                  first
                </>
              ),
              body: 'Confirm the client can provide all content before design starts. Relocations, indecision and missing assets quietly ate time and budget; a kickoff content checklist would have prevented the stall.',
              tilt: '-1.4deg',
            },
            {
              title: (
                <>
                  Research
                  <br />
                  deeper
                </>
              ),
              body: 'More upfront competitive research, to avoid derivative ideas and build a stronger case for design decisions when presenting to the client.',
              tilt: '1deg',
              alt: true,
            },
            {
              title: (
                <>
                  Clear
                  <br />
                  approvals
                </>
              ),
              body: 'On personal, emotional projects, small feedback loops grow big. A clear gate from day one (review, sign off, then move) prevents backtracking.',
              tilt: '-0.6deg',
            },
          ],
        },
        {
          type: 'label',
          text: 'Gallery',
          style: { marginTop: 'clamp(56px, 8vh, 90px)' },
        },
        {
          type: 'gallery',
          label: 'Gallery',
          slides: [
            {
              bg: '#ABA599',
              media: {
                type: 'image',
                src: '/media/5a393eb544bb3244af93307dd6406aa5.jpg',
                alt: 'Three Soulō style explorations side by side: light, earthy and dark',
              },
            },
            {
              bg: '#815C43',
              media: {
                type: 'image',
                src: '/media/bd0eee3752a1793d8d09d1d9a809a70d.jpg',
                alt: 'The Soulō homepage on a laptop resting on a terracotta pouf',
              },
            },
            {
              bg: '#ABA599',
              media: {
                type: 'image',
                src: '/media/337a506fd7cca175f0bf17b52ee4ee15.jpg',
                alt: 'Soulō about page: Meet Pooja, Why Soulō exists and How it started',
              },
            },
            {
              bg: '#15140F',
              media: {
                type: 'image',
                src: '/media/5cb4531ec7c35c42cbe9400270569231.jpg',
                alt: 'The Soulō Our Journal page on a laptop on a green armchair',
              },
            },
          ],
        },
      ],
    },
  ],
  more: [
    {
      to: 'inkblot',
      tilt: '0.8deg',
    },
    {
      to: 'adagin',
      tilt: '1deg',
    },
    {
      to: 'little-projects',
      tilt: '-0.4deg',
    },
  ],
};

export default study;
