// Case study content: adagin
// Rendered by src/pages/CaseStudy.jsx. See README "Adding a case study" for every block type.
import React from 'react';

const study = {
  slug: 'adagin',
  title: 'Adagin · Web & mobile app',
  theme: { tint: '#E7F2E2', accent: '#C5DFB8', tape: 'rgba(197,223,184,0.85)', paperLine: 'rgba(120,170,100,0.35)', frame: 'wavy' },
  card: {
    name: 'Adagin',
    category: 'Web-app',
    year: '2026',
    showYearOnHome: false,
    tilt: '1deg',
    blurb: 'A web and mobile app that turns farm bin data into a view owners can read at a glance.',
    chips: ['Figma', 'Claude', 'ClickUp'],
    image: { src: '/media/17455a0b6551f9108e6362dfe58d96f9.jpg', alt: 'Adagin dashboard on a laptop', bg: '#1E2A33' },
  },
  options: { reveal: 'simple', stretchInsights: true, tightBeforeAfter: true, compactHeadings: true },
  hero: {
    logo: {
      text: 'Adagin logo',
      style: { fontWeight: '700', fontSize: '16px', letterSpacing: '.08em', color: 'rgba(20,20,20,0.6)' },
    },
    year: '2026',
    title: 'Web & Mobile App',
    titleStyle: { fontSize: '88px' },
    intro:
      'Adagin is a web and mobile app for farm owners who need to follow their bins through every stage of the farm cycle. The data already existed, tracked in tables, sheets, and an old system. It just had a challenge of being understood and managed at a glance. My team and I went to the farms, learned the full cycle, and designed accordingly.',
    introStyle: { fontSize: 'clamp(18px, 1.6vw, 22px)', maxWidth: 'none', width: '100%' },
    meta: {
      fourUp: true,
      style: { margin: '14px 0 0', width: '100%', padding: '22px' },
      groups: [
        {
          label: 'Role',
          chips: ['Product Designer'],
        },
        {
          label: 'Team',
          chips: ['2 Designers', 'project manager'],
        },
        {
          label: 'Status',
          chips: ['Original phase ', 'Updates ongoing'],
        },
        {
          label: 'Users',
          chips: ['Production scanners', 'Bin management', 'Farm owners'],
        },
      ],
    },
  },
  readTime: '≈ 6 min read',
  progress: true,
  sections: [
    {
      id: 'cs-intro',
      nav: 'Intro',
      blocks: [
        {
          type: 'frame',
          style: { marginTop: '30px' },
          bg: '#1E2A33',
          media: {
            type: 'image',
            src: '/media/17455a0b6551f9108e6362dfe58d96f9.jpg',
            alt: 'Adagin "Choose your widgets" dashboard builder on a laptop resting on a grey armchair',
          },
        },
        {
          type: 'two',
          style: { marginTop: '18px' },
          items: [
            {
              kind: 'shot',
              aspect: '1664 / 990',
              bg: '#B8CF8F',
              tilt: '0.8deg',
              media: {
                type: 'image',
                src: '/media/fe07d356fae8329ac0fcf8a51f1dce8e.png',
                alt: 'Four Adagin screens: season stats and a timeline of bins, the current bins table, the Apple harvest bin cycle and Bin Management reconciliation',
              },
            },
            {
              kind: 'shot',
              aspect: '1664 / 990',
              bg: '#E1E1E1',
              tilt: '-0.8deg',
              alt: true,
              media: {
                type: 'video',
                sources: [
                  {
                    src: '/media/7d35890f33519a459532a8429efa19d5.mp4',
                    type: 'video/mp4',
                  },
                ],
                poster: '/media/43e94dd7e4eb62871ec555ab0eb0a174.jpg',
                label: 'Scrolling across Adagin design system pages: heatmap and chart components',
                autoPlay: true,
                loop: true,
                loopAlways: true,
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
          {'They had a system. '}
          <mark className="sc-mark">It was too much.</mark>
        </>
      ),
      blocks: [
        {
          type: 'text',
          text: "On every farm, bins are filled, moved, delivered and emptied again. Every step was already tracked in an older system, but it was chunky and overwhelming: too much data to understand, and not enough features to actually use it. The client didn't need more data. They needed a way to read and act on what they already had.",
        },
        {
          type: 'text',
          text: 'Before redesigning a single screen, the team went to the farms. We documented the full cycle, watched the work happen in the field, and mapped the hierarchy of the different working roles.',
        },
        {
          type: 'beforeAfter',
          style: { marginTop: '16px' },
          before: {
            label: 'Before',
            tagColor: '#E7F2E2',
            item: {
              kind: 'frame',
              bg: '#E1E1E1',
              media: {
                type: 'image',
                src: '/media/8856c09c5390fab6c55092d1505050ae.png',
                alt: 'Before: the older Adagin Reports screen, a dense navy menu beside a plain table of report names',
                style: { objectFit: 'contain' },
              },
            },
          },
          after: {
            label: 'After',
            tagColor: '#E7F2E2',
            item: {
              kind: 'frame',
              bg: '#B7CD8E',
              media: {
                type: 'image',
                src: '/media/d358f36dd9750b6ffa1e16ddc00a610c.png',
                alt: 'After: the new Area Comparison report, comparing bins per variety and per farm across two areas',
                style: { objectFit: 'contain' },
              },
            },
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
              {'The farm is a loop, '}
              <mark className="sc-mark">not a list.</mark>
            </>
          ),
          titleStyle: { fontSize: '32px' },
          body: "A spreadsheet shows bins as rows. A farm works as a cycle in space. Bins go out empty, come back full, move to the packhouse and return again. Owners don't think in tables. They think in where bins are and what stage they're at.",
          bodyStyle: { fontSize: '16px' },
          media: {
            kind: 'shot',
            aspect: '4 / 3',
            bg: '#ECE6DA',
            tilt: '1deg',
            media: {
              type: 'video',
              sources: [
                {
                  src: '/media/9288b47be2797be227af270dc29d6574.webm',
                  type: 'video/webm',
                },
                {
                  src: '/media/87166753b0abb12fb0d3a219b103f3db.mp4',
                  type: 'video/mp4',
                },
              ],
              poster: '/media/7bf9b5e2243461e3d91d2237b37d1fda.jpg',
              label: 'A loop, not a list: bins moving around a farm map from stop to stop',
              playInView: true,
              once: true,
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
              {'Same data, '}
              <mark className="sc-mark">different slices.</mark>
            </>
          ),
          titleStyle: { fontSize: '32px' },
          body: "The working hierarchy showed me that an owner, a manager and a person in the field don't need to see the same thing. Showing everything to everyone would have recreated the spreadsheet problem inside a nicer interface. Every later decision on the project came back to this.",
          bodyStyle: { fontSize: '16px' },
          media: {
            kind: 'shot',
            aspect: '4 / 3',
            bg: '#FEF9F2',
            tilt: '-1deg',
            alt: true,
            media: {
              type: 'video',
              sources: [
                {
                  src: '/media/73d4b1b46b8f17004d0f8f7b8b6ce101.webm',
                  type: 'video/webm',
                },
                {
                  src: '/media/42399221224a65c43dd835b25acb116a.mp4',
                  type: 'video/mp4',
                },
              ],
              poster: '/media/bb3707a4925b06b9413ae837da78fa75.jpg',
              label: 'Different slice of the same data: user flows for the owner, financial clerk and other roles',
              playInView: true,
              once: true,
            },
          },
        },
      ],
    },
    {
      id: 'cs-research',
      nav: 'Research',
      stack: false,
      label: '03 · Research & process',
      title: (
        <>
          {'Starting '}
          <mark className="sc-mark">1,400 km away.</mark>
        </>
      ),
      blocks: [
        {
          type: 'sub',
          style: { paddingTop: '22px' },
          blocks: [
            {
              type: 'text',
              text: "The company is in Cape Town. I'm in Johannesburg. I joined first to build the design system, using the company template I created, while the team was on the ground with the client. I wasn't going to let the distance limit what I built for them.",
            },
            {
              type: 'shot',
              style: { marginTop: '8px' },
              aspect: '1664 / 1182',
              bg: '#2B2B2B',
              tilt: '0.6deg',
              media: {
                type: 'image',
                src: '/media/dcf25230156973e972df883ea192568e.png',
                alt: 'The Adagin design system in Figma, with text styles and variables, beside photos of Jayden working remotely and the team recording data at a farm',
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
                  {'Brought on late. '}
                  <mark className="sc-mark">Used it.</mark>
                </>
              ),
            },
            {
              type: 'text',
              text: "I was brought on fully after the run through phase had been finalised. That was a disadvantage on paper, as I'd missed the farm visits. In practice it gave me a clean perspective. I could ask the questions people close to the project had stopped asking, and I filled gaps they had stopped seeing.",
            },
            {
              type: 'shot',
              style: { marginTop: '8px' },
              aspect: '1664 / 800',
              bg: '#F5F5F1',
              tilt: '-0.6deg',
              alt: true,
              media: {
                type: 'image',
                src: '/media/db4776986eed35b9eca9fc1035fe6446.png',
                alt: "Project timeline from client intro and farm visits to mapping and wireframing, with the point where I joined highlighted and my notes in green beside the team's",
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
                  {'Running through '}
                  <mark className="sc-mark">every field of data.</mark>
                </>
              ),
            },
            {
              type: 'text',
              text: 'To catch up, my team and I set up extensive meetings that went through everything: the data, the naming conventions, the different perspectives on how the farm works. Together they gave me a full scope and the lay of the land. The aim was to understand every piece of information and then zoom in, so that nobody ended up overwhelmed by it.',
            },
            {
              type: 'shot',
              style: { marginTop: '8px' },
              aspect: '1664 / 1182',
              bg: '#F5F5F5',
              tilt: '0.6deg',
              media: {
                type: 'image',
                src: '/media/afb804aced1c0d98327199a521c15dc0.png',
                alt: 'Research board: the 12 Aug users and bin life cycle workshop, site maps for website and app, user flows per role, and permissions and rules',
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
                  {'Mapping the story and '}
                  <mark className="sc-mark">the user flows.</mark>
                </>
              ),
            },
            {
              type: 'text',
              text: 'We built and mapped the story flow and the user flows for each persona. We then ran our own research back through the client. Once it was approved, the structure of the whole product was set.',
            },
            {
              type: 'frame',
              wide: true,
              style: { transform: 'rotate(-0.5deg)', marginTop: '8px', width: '100%' },
              bg: '#FEFAF0',
              media: {
                type: 'video',
                sources: [
                  {
                    src: '/media/9a6c884eb2ed25becbc636294ffdf71b.webm',
                    type: 'video/webm',
                  },
                  {
                    src: '/media/a47c00af4509dd98ca9e57742242583e.mp4',
                    type: 'video/mp4',
                  },
                ],
                poster: '/media/501305ed7fec41b355666b5ef0b3c9ea.jpg',
                label: 'Slow scroll through the user flows for each persona, with pain points and solutions under every step',
                playInView: true,
                once: true,
                style: { position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover', display: 'block' },
              },
            },
          ],
        },
        {
          type: 'sub',
          blocks: [
            {
              type: 'insight',
              noteTilt: '-0.8deg',
              tag: 'Process',
              title: (
                <>
                  {'Two projects, '}
                  <mark className="sc-mark">one team stretched thin.</mark>
                </>
              ),
              titleStyle: { fontSize: '32px' },
              body: 'As this phase began I was already working on another project, so I switched between sections of the phase to help on both. The other designer was in the same situation. While I stepped away, they built the mapping. Both of us were assisting across two projects at once.',
              bodyStyle: { fontSize: '16px' },
              media: {
                kind: 'shot',
                aspect: '4 / 3',
                bg: '#F4F4EF',
                tilt: '1deg',
                media: {
                  type: 'image',
                  src: '/media/3057f8aaa5186586e6205842a9237b0a.webp',
                  alt: "Two designers moving between two projects' desks while the work carries on",
                  style: { objectFit: 'contain', background: '#F4F4EF' },
                },
              },
            },
            {
              type: 'insight',
              flip: true,
              style: { marginTop: '34px' },
              noteTilt: '0.8deg',
              noteAlt: true,
              tag: 'Process',
              title: (
                <>
                  {'Back to build the wireframes, '}
                  <mark className="sc-mark">solo.</mark>
                </>
              ),
              titleStyle: { fontSize: '32px' },
              body: 'When the mapping was in place, I came back to build the wireframes as the sole designer on that stage.',
              bodyStyle: { fontSize: '16px' },
              media: {
                kind: 'shot',
                aspect: '4 / 3',
                bg: '#BBBBBB',
                tilt: '-1deg',
                alt: true,
                media: {
                  type: 'image',
                  src: '/media/b747e97013ca0033bcd33c25ab9f3085.png',
                  alt: 'Figma file overview of the Adagin wireframes: Dashboard and Bin Management pages laid out in order',
                },
              },
            },
          ],
        },
      ],
    },
    {
      id: 'cs-solution',
      nav: 'Solution',
      stack: false,
      label: '04 · The solution',
      title: (
        <>
          {'A project brain, so I could '}
          <mark className="sc-mark">focus on the users.</mark>
        </>
      ),
      titleClass: 'sc-h3',
      blocks: [
        {
          type: 'sub',
          style: { paddingTop: '22px' },
          blocks: [
            {
              type: 'text',
              text: 'I started by setting up a project in Claude to hold all the information and data the company gave us: general farm statistics and analysis. It kept my designs accurate against real numbers. That left me free to focus on design principles and the people I was designing for, not on checking figures.',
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
                  {'Detailed wireframes, because the phase '}
                  <mark className="sc-mark">didn't include UI.</mark>
                </>
              ),
            },
            {
              type: 'text',
              text: 'The client left high fidelity UI design out of this phase, so the wireframes had to carry the full understanding. I built them in high detail, so the client could see how the product would work and behave, not just where things would sit. I tracked my time in ClickUp the whole way through to stay inside the scope.',
            },
            {
              type: 'shot',
              style: { marginTop: '14px' },
              aspect: '1664 / 1182',
              bg: '#E4E4E4',
              tilt: '-0.6deg',
              media: {
                type: 'image',
                src: '/media/034a165fc388bd629b4675e6b321a663.png',
                alt: 'Detailed Adagin wireframe of the Choose your widgets page, with Figma text styles and variables panels for colour and typography',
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
                  {'Every flow ended with '}
                  <mark className="sc-mark">a client meeting.</mark>
                </>
              ),
            },
            {
              type: 'text',
              text: 'After each page flow we met with the client for soft approval. Once all of the pages were done, I rearranged them into the user flows of each persona we had built with the client. The client could then walk through the product as the people who would use it.',
            },
            {
              type: 'frame',
              wide: true,
              style: { transform: 'rotate(0.5deg)', marginTop: '8px', width: '100%' },
              bg: '#D5D5D5',
              media: {
                type: 'image',
                src: '/media/50e256d0c4b7ec411b3d6a75a47bdc88.png',
                alt: "Figma board of every Adagin wireframe page, regrouped into each persona's flow: Super Admin and Farm Owner",
              },
            },
          ],
        },
      ],
    },
    {
      id: 'cs-outcome',
      nav: 'Outcome',
      label: '05 · The outcome',
      title: (
        <>
          {'Beyond the '}
          <mark className="sc-mark">original scope.</mark>
        </>
      ),
      blocks: [
        {
          type: 'text',
          text: "The phase ended with a complete set of wireframes, organised by persona and approved page by page. The work didn't stop there. Updates and extra features were scoped separately, including a set of map structures for different data: where empty bins are, where full bins are in the orchard and at the packhouse, and views by cycle step, hectare, variety, bin type and tons. As feedback came in, it also led to further work such as simplifying how unmatched bins are reconciled.",
        },
        {
          type: 'quote',
          style: { margin: '26px 0 0' },
          text: '“Maps and recons look great! You’ve given us a few ideas I really hadn’t considered.”',
          textStyle: {
            margin: '0',
            fontFamily: "'Shantell Sans', system-ui, sans-serif",
            fontWeight: '700',
            fontSize: 'clamp(22px, 2.4vw, 30px)',
            lineHeight: '1.3',
          },
          cite: '— Jame Gerber',
          citeStyle: { margin: '0.45em 0 0', fontWeight: '700', fontSize: '18px', lineHeight: '1.3em' },
        },
      ],
    },
    {
      id: 'cs-reflection',
      nav: 'Reflection',
      label: '06 · Key learnings',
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
              title: 'Ask early',
              body: 'Joining after the farm visits left gaps in my context. The questions that felt too simple to ask were the ones that closed them, and next time I’d ask them on day one.',
              tilt: '-1.4deg',
            },
            {
              title: 'Structure over effort',
              body: 'Working 1,400 km from the team showed me how quietly context gets lost. Writing decisions down and checking in often matters more than working harder to keep up.',
              tilt: '1deg',
              alt: true,
            },
            {
              title: 'One job per tool',
              body: 'A Claude project for the data and ClickUp for time only helped because each had one clear job. Setting that up before designing kept my attention on the people using the product.',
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
              bg: '#0A101A',
              media: {
                type: 'image',
                src: '/media/d7ce9bd2518b6ec779a27ecdc66aaf94.png',
                alt: 'Adagin Choose your widgets page in dark and light mode on two laptops',
              },
            },
            {
              bg: '#F1EFE8',
              media: {
                type: 'video',
                sources: [
                  {
                    src: '/media/c5d2086cc0917b20938353771a1fdb53.mp4',
                    type: 'video/mp4',
                  },
                ],
                poster: '/media/754282f11385f901bced3a2b03e0b907.jpg',
                label: 'Browsing the Adagin design system in Figma: input and select components',
                autoPlay: true,
                loop: true,
                keepLooping: true,
                style: { position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover', display: 'block' },
              },
            },
            {
              bg: '#F1EFE8',
              media: {
                type: 'image',
                src: '/media/a785ae25f42eea29fc830b5e878ffbce.webp',
                alt: 'A wall of Adagin screens: bin management, reports, target vs actual, zone comparison and reconciliation history',
                style: { position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover', display: 'block' },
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
      to: 'soulo',
      tilt: '0.8deg',
    },
    {
      to: 'little-projects',
      tilt: '-0.4deg',
    },
  ],
};

export default study;
