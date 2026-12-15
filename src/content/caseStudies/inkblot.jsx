// Case study content: inkblot
// Rendered by src/pages/CaseStudy.jsx. See README "Adding a case study" for every block type.
import React from 'react';

const study = {
  slug: 'inkblot',
  title: 'Inkblot · Design System',
  // Colours and frame style used across the whole study.
  theme: { tint: '#EFE7FB', accent: '#D9C8F5', tape: 'rgba(217,200,245,0.85)', paperLine: 'rgba(110,160,225,0.3)', frame: 'ornate' },
  // How the study appears on the home page and in "More to explore".
  card: {
    name: 'Inkblot',
    category: 'Design System',
    year: '2024',
    tilt: '-1deg',
    blurb: 'A scalable Figma design system built for a design and development agency.',
    chips: ['Figma', 'Claude'],
    image: {
      src: '/media/0ccf3a6c60da8db0697d3656a0028c13.jpg',
      alt: 'Inkblot design system: variables, components and documentation in Figma',
      bg: '#D9C8F5',
    },
  },
  options: { reveal: 'arm' },
  hero: {
    logo: {
      src: '/media/e3838bf716fa584fe035ed32bd8ac560.svg',
      alt: 'Inkblot',
      style: { display: 'block', height: '29px', width: '182px', maxWidth: '100%' },
    },
    year: '2024',
    title: 'Design System',
    titleStyle: { fontSize: '88px' },
    intro:
      'A design agency with three designers, two developers, and a sister dev company,  but no shared design system. Components were scattered, states were undocumented, and time-billed projects were burning hours rebuilding the same things. I decided to fix that.',
    introStyle: { fontSize: 'clamp(18px, 1.6vw, 22px)', maxWidth: 'none', width: '100%' },
    meta: {
      style: {
        margin: '14px 0 0',
        width: '100%',
        paddingBottom: '22px',
        marginTop: '14px',
        paddingRight: '22px',
        paddingLeft: '22px',
        display: 'flex',
        justifyContent: 'space-between',
        paddingTop: '22px',
      },
      groups: [
        {
          label: 'My role',
          chips: ['System Architect'],
        },
        {
          label: 'Tools',
          chips: ['Figma', 'Claude'],
        },
        {
          label: '[Team / Users]',
          pairs: true,
          chips: ['3 Designers', '2 Developers', '2 Brand Designers', 'Sister Dev Company'],
        },
      ],
    },
  },
  readTime: '≈ [6] min read',
  sections: [
    {
      id: 'cs-intro',
      nav: 'Intro',
      blocks: [
        {
          type: 'frame',
          style: { marginTop: '30px' },
          bg: '#131524',
          media: {
            type: 'image',
            src: '/media/bef1e7777e1cdfeb1b96f8e47c144624.jpg',
            alt: 'Inkblot design system in Figma: variables, component properties, button documentation and the Inkblot mark',
          },
        },
        {
          type: 'two',
          style: { marginTop: '18px' },
          items: [
            {
              kind: 'shot',
              aspect: '1224 / 720',
              bg: '#F1EFE8',
              tilt: '0.8deg',
              media: {
                type: 'image',
                src: '/media/6cddc25988efc49f621912d2c315183d.jpg',
                alt: 'Primary button main component in default, hover, pressed and disabled states at three sizes',
              },
            },
            {
              kind: 'shot',
              aspect: '1224 / 720',
              bg: '#090C1C',
              tilt: '-0.8deg',
              media: {
                type: 'image',
                src: '/media/e064940ab229b06e86b1db126ae937f0.png',
                alt: 'Component properties panel with size, state, label, icon and icon-type toggles',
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
      title: 'No system. No consistency. No time.',
      blocks: [
        {
          type: 'text',
          text: "When I joined as a junior, some projects had components built ad-hoc, others used community systems that didn't quite fit,  and none of it talked to each other. Every new project meant rebuilding or hunting down what a button's hover state was supposed to look like. On hourly-billed work, that inconsistency has a direct cost. I saw it early and decided to fix it. No one asked me to",
        },
        {
          type: 'beforeAfter',
          style: { marginTop: '16px' },
          before: {
            label: 'Before',
            tagColor: '#EFE7FB',
            item: {
              kind: 'shot',
              aspect: '165 / 100',
              bg: '#272727',
              tilt: '-0.8deg',
              media: {
                type: 'image',
                src: '/media/6c19b61d3d04d25021275bbbb83c692e.jpg',
                alt: 'Before: a grid of assorted community Figma UI kits, each with its own style',
              },
            },
          },
          after: {
            label: 'After',
            tagColor: '#EFE7FB',
            item: {
              kind: 'shot',
              aspect: '165 / 100',
              bg: '#272727',
              tilt: '0.8deg',
              media: {
                type: 'image',
                src: '/media/27e7c7b4205b64902ead5b880295e0fa.jpg',
                alt: 'After: the Inkblot Design System cover file over its documented components',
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
              {"The biggest drain wasn't design. It was "}
              <mark className="sc-mark">communication.</mark>
            </>
          ),
          titleStyle: { fontSize: '32px' },
          body: 'Without documented component states, designers and developers were spending time, back-and-forth. "What changes when a field is disabled, Focused, ect?" These are questions a good design system answers before anyone has to ask them.',
          bodyStyle: { fontSize: '16px' },
          media: {
            kind: 'shot',
            aspect: '800 / 640',
            bg: '#0F121E',
            tilt: '1deg',
            media: {
              type: 'video',
              sources: [
                {
                  src: '/media/3fb669178ee538d270a8654c95213a13.webm',
                  type: 'video/webm',
                },
                {
                  src: '/media/d56841a9f0d45e4ee994215220159500.mp4',
                  type: 'video/mp4',
                },
              ],
              poster: '/media/1ced5b57341ef4aa66c97869d59e2722.jpg',
              label: 'A primary Register button responding to hover and press states',
              autoPlay: true,
              loop: true,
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
              {'The community was a starting point, '}
              <mark className="sc-mark">not the answer.</mark>
            </>
          ),
          titleStyle: { fontSize: '32px' },
          body: 'I chose a Figma community template for its solid component catalogue and prototype linking. But it had no variables, text styles, or consolidated logic. Separate components, all doing the same job. That needed fixing first',
          bodyStyle: { fontSize: '16px' },
          media: {
            kind: 'shot',
            aspect: '1200 / 960',
            bg: '#101321',
            tilt: '-1deg',
            media: {
              type: 'image',
              src: '/media/6f3290ffeb8465307ee95ae9b7c0d592.png',
              alt: 'Figma variables panel: Token collection with Surface colours mapped for light mode',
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
          {'Variables that change the whole brand '}
          <mark className="sc-mark">in one click.</mark>
        </>
      ),
      blocks: [
        {
          type: 'sub',
          style: { paddingTop: '22px' },
          blocks: [
            {
              type: 'text',
              text: (
                <>
                  <span style={{ whiteSpace: 'pre-wrap' }}>
                    {
                      'I built the variable system in layers: Primitives as raw values, Tokens as semantic references, and Typography/Value collections on top. Every component in the system is wired to tokens. \n\nThe result: swap the brand colour in one place, and it propagates across the entire system. Every component, every state.'
                    }
                  </span>
                  <br />
                  <br />
                  This also made light/dark mode a structural feature, not an afterthought. Both modes are built into the token layer and
                  switch reliably across every component.
                </>
              ),
            },
            {
              type: 'two',
              style: { marginTop: '8px' },
              items: [
                {
                  kind: 'shot',
                  aspect: '1224 / 720',
                  bg: '#3D3C43',
                  tilt: '-0.8deg',
                  media: {
                    type: 'image',
                    src: '/media/27bf5bedecaa5a532a5f920d4fab7cee.png',
                    alt: 'Figma variables panel: Primitives, Token, Typography, Value and Button collections with brand colour variables',
                  },
                },
                {
                  kind: 'shot',
                  aspect: '1224 / 720',
                  bg: '#3D3C43',
                  tilt: '0.8deg',
                  media: {
                    type: 'image',
                    src: '/media/a970c179d5aacd4486161d6c20e2162c.png',
                    alt: 'Text styles panel: primary and secondary heading weights, plus Heading 2 and 3, Title, Subtitles, Body and Caption groups',
                  },
                },
              ],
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
                  {'The system became two '}
                  <mark className="sc-mark">on purpose.</mark>
                </>
              ),
            },
            {
              type: 'text',
              text: "The original plan was one comprehensive system covering everything. But a large Figma library takes time to import into project files, and a website project doesn't need application-level components. I split the system into two versions to solve this without creating duplication overhead.",
            },
            {
              type: 'two',
              items: [
                {
                  kind: 'card',
                  tilt: '-0.6deg',
                  kicker: 'Version 01 ',
                  title: 'Website',
                  subtitle: 'Lightweight. Fast to import.',
                  bullets: [
                    'Core UI components',
                    <>
                      <div>Optimised for marketing/web projects</div>
                      <div>
                        <br />
                      </div>
                    </>,
                  ],
                },
                {
                  kind: 'card',
                  alt: true,
                  tilt: '0.6deg',
                  kicker: 'Version 02',
                  title: 'App & Web',
                  subtitle: 'Full system. Shared branding.',
                  bullets: ['All website components included', 'Application-specific components'],
                },
              ],
            },
            {
              type: 'text',
              text: 'The two systems share the same token and branding foundation, so a designer or developer never has to reconcile two different brand implementations. If a project spans both app and web, everything still speaks the same visual language.',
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
                  {'A system no one understands '}
                  <br />
                  <mark className="sc-mark">is no system at all.</mark>
                </>
              ),
            },
            {
              type: 'text',
              text: 'Because the system introduced a lot of new tools: variables, token-driven theming, component toggles. I built a dedicated documentation page directly inside Figma explaining how each feature works. Then I made a video tutorial and ran the team through it in person.',
            },
            {
              type: 'frame',
              wide: true,
              style: { transform: 'rotate(0.5deg)', marginTop: '8px', width: '100%' },
              bg: '#131524',
              media: {
                type: 'video',
                sources: [
                  {
                    src: '/media/16d47d391f811c5471a851d6ed95a812.webm',
                    type: 'video/webm',
                  },
                  {
                    src: '/media/c09841f0c1d0e79a17257ec12d7b454f.mp4',
                    type: 'video/mp4',
                  },
                ],
                poster: '/media/a5b6ebd53da7c49095c2f2b9fb4bf57d.jpg',
                label: 'Inkblot Design System documentation cover over its component pages, in motion',
                autoPlay: true,
                loop: true,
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
      title: 'Bridging the gap.',
      blocks: [
        {
          type: 'text',
          text: 'The team mapped out pain points and missing features, internal, honest, and direct. The loudest signal came from the developers. Not about aesthetics, but ambiguity. Missing states, inconsistent naming, no clear handoff language. I prioritised learning how they think, how they read a component, and what makes one painful to build. The goal was a shared language both sides could use and learn from',
        },
        {
          type: 'frame',
          wide: true,
          style: { transform: 'rotate(-0.8deg)', marginTop: '14px', width: '100%' },
          bg: '#111320',
          media: {
            type: 'video',
            sources: [
              {
                src: '/media/ea7d5156d99f18270c9995da2d9f3f8f.webm',
                type: 'video/webm',
              },
              {
                src: '/media/7c3e90ce82a3b2204a389cabc0acdd36.mp4',
                type: 'video/mp4',
              },
            ],
            poster: '/media/cc0d31996cedf8da30287a2dcff9985d.jpg',
            label: 'Research and process for the Inkblot design system, in motion',
            autoPlay: true,
            loop: true,
          },
        },
      ],
    },
    {
      id: 'cs-decisions',
      nav: 'Decisions',
      label: '05 · Design decisions',
      title: 'Collapsable Components',
      blocks: [
        {
          type: 'text',
          text: 'The input field is the clearest example of the approach. The template had separate components for search, icon, no-icon, small, and medium , all maintained independently. I rebuilt them as one, with toggle-driven properties covering every variation. One import, one reference, every state accessible from a single panel.',
        },
        {
          type: 'frame',
          wide: true,
          style: { width: '100%', transform: 'rotate(0.8deg)', marginTop: '14px' },
          vcard: '/media/372e4965f9f7dd2c68305aa7f1c1bc0e.jpg',
          media: {
            type: 'video',
            sources: [
              {
                src: '/media/df49d6172b3799786b64398f2b74375b.webm',
                type: 'video/webm',
              },
              {
                src: '/media/2412202d758f96bedc8aabe8ebe184e3.mp4',
                type: 'video/mp4',
              },
            ],
            poster: '/media/f2c8e1646437998226069051a0e6a141.jpg',
            label: 'One input component with toggle-driven properties, switching states in the Figma panel',
            autoPlay: true,
            loop: true,
          },
        },
      ],
    },
    {
      id: 'cs-outcome',
      nav: 'Outcome',
      label: '06 · The outcome',
      title: (
        <>
          {'Stress-testing it. Then taking it '}
          <mark className="sc-mark">further.</mark>
        </>
      ),
      blocks: [
        {
          type: 'text',
          text: 'The system is now in active use and being stress-tested through real projects. Most updates at this stage are refinements: components that need adjusting based on what actually gets used in production.',
        },
        {
          type: 'quote',
          style: { margin: '26px 0 0' },
          text: '“My goal isn’t just to work alongside my team, but to understand how each role thinks, and design for it.”',
          textStyle: {
            margin: '0',
            fontFamily: "'Shantell Sans', system-ui, sans-serif",
            fontWeight: '700',
            fontSize: 'clamp(22px, 2.4vw, 30px)',
            lineHeight: '1.3',
          },
        },
        {
          type: 'text',
          text: 'I’m currently exploring vibe coding and working towards integrating the system into developer tooling like Lookbook. The goal is to bridge the gap between the Figma system and developer implementation, so the handoff isn’t just visual references, but a living connection between design and code.',
          style: { marginTop: '10px' },
        },
      ],
    },
    {
      id: 'cs-reflection',
      nav: 'Reflection',
      label: '07 · Key learnings',
      title: (
        <>
          {'What I’d tell myself '}
          <mark className="sc-mark">at the start.</mark>
        </>
      ),
      blocks: [
        {
          type: 'learnings',
          style: { marginTop: '10px' },
          items: [
            {
              title: 'Infrastructure',
              body: 'Text styles, variables and tokens before a single component. Adding them later meant clicking through every component to wire up connections: tedious, slow, and entirely avoidable.',
              tilt: '-1.4deg',
            },
            {
              title: 'Onboarding',
              body: 'A system the team can’t navigate confidently doesn’t deliver its value. The video tutorial and documentation page weren’t extras, they were essential deliverables, and I’d plan for them from day one.',
              tilt: '1deg',
              alt: true,
            },
            {
              title: 'Initiative',
              body: 'Building something the company didn’t ask for is only valuable if it survives real projects. Shipping early and stress-testing it live surfaced real problems faster than any internal review would have.',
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
              bg: '#0F121F',
              media: {
                type: 'video',
                sources: [
                  {
                    src: '/media/8226949783cc7b3242deb28c46950c91.mp4',
                    type: 'video/mp4',
                  },
                  {
                    src: '/media/f50b944abde028407183fd48e4983f7b.webm',
                    type: 'video/webm',
                  },
                ],
                poster: '/media/766cad984f551907ec0211c6620f1192.jpg',
                label: 'Button documentation pages in the Inkblot design system',
                galleryVideo: true,
                style: { objectFit: 'cover' },
              },
            },
            {
              bg: '#11131F',
              media: {
                type: 'image',
                src: '/media/fbe2717b789d01a6fc260d33f304deb7.jpg',
                alt: 'Inkblot Design System 2.0 open in Figma, showing the Menu component pages',
              },
            },
            {
              bg: '#11131F',
              media: {
                type: 'image',
                src: '/media/80a32976c9813cb728dbc434452602e3.jpg',
                alt: 'Documentation pages for Tokens, Values, Properties and publishing the design system to a project file',
              },
            },
          ],
        },
      ],
    },
  ],
  more: [
    {
      to: 'soulo',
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
