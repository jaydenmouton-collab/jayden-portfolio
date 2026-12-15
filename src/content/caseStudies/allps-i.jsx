// Case study content: allps-i
// Rendered by src/pages/CaseStudy.jsx. See README "Adding a case study" for every block type.
import React from 'react';

const study = {
  slug: 'allps-i',
  title: 'ALLPS-i · Company web-app',
  theme: { tint: '#E5F0FF', accent: '#BFD6F2', tape: 'rgba(191,214,242,0.72)', paperLine: 'rgba(110,160,225,0.3)', frame: 'hatch' },
  // Locked: visitors need this PIN to open the study (a soft gate, not real security).
  pin: '2005',
  card: {
    name: 'ALLPS-i',
    hoverLabel: 'PIN to view',
    category: 'Web-app',
    year: '2026',
    tilt: '-0.4deg',
    blurb: 'A secure web-based platform bringing debit orders, account verification and EFT into one place.',
    chips: ['Figma', 'Claude'],
    image: {
      src: '/media/ce3f4e0afd49e706d46dbddcfdc271db.jpg',
      alt: 'Locked case study: a padlock over a blurred dashboard',
      bg: '#27273A',
    },
  },
  options: { reveal: 'simple', stretchInsights: true, tightBeforeAfter: true },
  hero: {
    logo: {
      src: '/media/38f882a7eb59d05142882e43fc36c541.svg',
      alt: 'ALLPS-i',
      style: { display: 'block', height: '29px', width: '86px', maxWidth: '100%' },
    },
    year: '2026',
    title: 'Company Web-app',
    titleStyle: { fontSize: '88px' },
    intro:
      'ALLPS-i is a business payments and collections Product that consolidates complex financial workflows into a single, secure, web-based platform. Designed for organisations that manage debit orders, account verification, EFT processes, and value-added financial services.',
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
          chips: ['Figma', 'Claude'],
        },
        {
          label: 'People using the DS',
          pairs: true,
          chips: ['1 Designer', '2 Developers', 'Sister Dev Company', '1 Brand Designer'],
        },
      ],
    },
  },
  readTime: '≈ 3 min read',
  progress: true,
  sections: [
    {
      id: 'cs-intro',
      nav: 'Intro',
      blocks: [
        {
          type: 'frame',
          style: { marginTop: '30px' },
          bg: '#2B2B3E',
          media: {
            type: 'image',
            src: '/media/80415e25b1e15fbc2dbd6283ebd99e3a.jpg',
            alt: 'ALLPS-i dashboard on a laptop: overview stats, health check, quick actions and work queue',
          },
        },
        {
          type: 'two',
          style: { marginTop: '18px' },
          items: [
            {
              kind: 'shot',
              aspect: '942 / 566',
              bg: '#EEEEEE',
              tilt: '0.8deg',
              media: {
                type: 'image',
                src: '/media/4b5e40460975f87cdc43f0e229e45921.jpg',
                alt: 'ALLPS-i screens in wireframe: tables, filters and detail panels',
              },
            },
            {
              kind: 'shot',
              aspect: '942 / 566',
              bg: '#EEEEEE',
              tilt: '-0.8deg',
              alt: true,
              media: {
                type: 'image',
                src: '/media/ffa3e6e3c39ed9f0b5f7efdc46c78b3c.jpg',
                alt: 'ALLPS-i colour palette: whites, navies, blues, violet and yellow',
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
          {'Brought into a '}
          <mark className="sc-mark">fintech system.</mark>
        </>
      ),
      blocks: [
        {
          type: 'text',
          text: "ALLPS-i isn't a simple product. It manages debit order mandates, payer records, AVS bank verification, AMP requests, and collection scheduling, all for the South African financial services space. When I joined the project, the user journey was already mapped and early screens were in motion. Getting up to speed on both the domain and the design decisions already made, without losing momentum, was the first real challenge.",
        },
        {
          type: 'shot',
          style: { marginTop: '16px' },
          aspect: '1664 / 1000',
          bg: '#EEEEEE',
          tilt: '-0.6deg',
          media: {
            type: 'image',
            src: '/media/d964d14d2b565e5ed5f201f490a8b293.jpg',
            alt: 'Affinity map of ALLPS-i user feedback: colour-coded sticky notes grouped into themes like navigation, reporting and user confusion',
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
              {'Understanding the system '}
              <mark className="sc-mark">before touching the design.</mark>
            </>
          ),
          titleStyle: { fontSize: '32px' },
          body: 'Instead of designing blind, I spent time outside design hours learning the product, tracing flows to see how each screen connects. Regular check-ins with the main designer kept us aligned on function before form.',
          bodyStyle: { fontSize: '16px' },
          media: {
            kind: 'shot',
            aspect: '408 / 240',
            bg: '#EEEEEE',
            tilt: '1deg',
            fit: true,
            media: {
              type: 'video',
              sources: [
                {
                  src: '/media/770d8d62db96c4b5d2e574a09c25f7fd.webm',
                  type: 'video/webm',
                },
                {
                  src: '/media/a5bccf2d8139ab0d5ac45ef3345b498d.mp4',
                  type: 'video/mp4',
                },
              ],
              poster: '/media/92841a75e6287a060bfa8f83a68f01e2.jpg',
              label: 'Two people icons exchanging messages around a sync arrow',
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
              {'An '}
              <mark className="sc-mark">existing system,</mark>
              {' for a new project.'}
            </>
          ),
          titleStyle: { fontSize: '32px' },
          body: "I started from a component system I'd already built (its own case study here), extending it to fit ALLPS-i instead of starting from scratch. Dense tables and multi-step mandate forms put it to a real test of scale.",
          bodyStyle: { fontSize: '16px' },
          media: {
            kind: 'shot',
            aspect: '1 / 1',
            bg: '#F8F8F8',
            tilt: '-1deg',
            alt: true,
            media: {
              type: 'image',
              src: '/media/fd6529e94ddc37da1f3904e3af488897.jpg',
              alt: 'Inkblot design system file in Figma: page list and the Button-Variants page',
              style: { objectPosition: 'left top' },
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
          {'One visual language. '}
          <mark className="sc-mark">Every screen.</mark>
        </>
      ),
      blocks: [
        {
          type: 'sub',
          style: { paddingTop: '22px' },
          blocks: [
            {
              type: 'text',
              text: 'The design system was built on a token-based foundation. The result was a product that felt coherent whether you were looking at a data table, a form, a notification panel or a file upload screen.',
            },
            {
              type: 'two',
              style: { marginTop: '8px' },
              items: [
                {
                  kind: 'shot',
                  aspect: '1 / 1',
                  bg: '#EEEEEE',
                  tilt: '-0.8deg',
                  media: {
                    type: 'image',
                    src: '/media/5c3bd9e1db7da0fce38db85f699b4877.jpg',
                    alt: 'Figma variables panel: Token collection with surface colours mapped for light mode',
                  },
                },
                {
                  kind: 'shot',
                  aspect: '1 / 1',
                  bg: '#EEEEEE',
                  tilt: '0.8deg',
                  alt: true,
                  media: {
                    type: 'video',
                    sources: [
                      {
                        src: '/media/b08308ba18731b8ccea6f820e4fb0877.webm',
                        type: 'video/webm',
                      },
                      {
                        src: '/media/dbb5fe06bbe38b18605c4009f3e9b3bb.mp4',
                        type: 'video/mp4',
                      },
                    ],
                    poster: '/media/d186d1cf004465455d83b02126aa6314.jpg',
                    label: 'ALLPS-i profile settings and admin screens scrolling past, all built from the same system',
                    playInView: true,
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
                  {'Three levels of navigation. '}
                  <mark className="sc-mark">Each with one job.</mark>
                </>
              ),
            },
            {
              type: 'text',
              text: 'ALLPS-i has a lot of content. Modules, sub-sections, and record-level detail views all needed homes. The solution was a clear three-tier navigation architecture: the side nav handled module-level movement, a horizontal secondary nav bar handled sub-sections within a module, and tabbed detail views only appeared once a user drilled into a specific record. Each layer was visually distinct so users always knew which level they were operating at.',
            },
            {
              type: 'frame',
              wide: true,
              style: { transform: 'rotate(0.5deg)', marginTop: '8px', width: '100%' },
              bg: '#EEEEEE',
              media: {
                type: 'image',
                src: '/media/79acfce3436d9677e10d809c71c42760.jpg',
                alt: 'ALLPS-i dashboard with side navigation, filters and overview panels',
              },
              overlay: () => (
                <>
                  <div className="sc-navpills" data-sc="parallax" aria-hidden="true">
                    <span className="sc-np-dot" style={{ left: '22%', top: '40%' }} />
                    <span className="sc-np-dot" style={{ left: '50%', top: '23%' }} />
                    <span className="sc-np-dot" style={{ left: '68.5%', top: '26.6%' }} />
                    <span
                      className="sc-np"
                      style={{
                        left: '3.4%',
                        top: '63.5%',
                        '--d': '12cqh',
                        '--r': '-2deg',
                        position: 'absolute',
                        paddingTop: '.45em',
                        paddingBottom: '.45em',
                        paddingRight: '1.7em',
                        paddingLeft: '1.7em',
                      }}
                    >
                      <svg width="16" height="14" viewBox="0 0 16 14" aria-hidden="true">
                        <rect x="1" y="1" width="14" height="12" rx="2.5" fill="none" stroke="#141414" strokeWidth="1.8" />
                        <rect x="1" y="1" width="5" height="12" rx="2" fill="#141414" />
                      </svg>
                      {'Side nav '}
                    </span>
                    <span
                      className="sc-np"
                      style={{
                        left: '42.4%',
                        top: '11.4%',
                        '--d': '9cqh',
                        '--r': '1.5deg',
                        position: 'absolute',
                        paddingRight: '1.7em',
                        paddingLeft: '1.7em',
                        paddingTop: '.45em',
                        paddingBottom: '.45em',
                      }}
                    >
                      <svg width="16" height="14" viewBox="0 0 16 14" aria-hidden="true">
                        <rect x="1" y="1" width="14" height="12" rx="2.5" fill="none" stroke="#141414" strokeWidth="1.8" />
                        <rect x="1" y="1" width="14" height="4" rx="2" fill="#141414" />
                      </svg>
                      {'Top bar '}
                    </span>
                    <span
                      className="sc-np"
                      style={{
                        left: '74.4%',
                        top: '35.2%',
                        '--d': '15.5cqh',
                        '--r': '-1deg',
                        position: 'absolute',
                        paddingTop: '.45em',
                        paddingBottom: '.45em',
                        paddingRight: '1.7em',
                        paddingLeft: '1.7em',
                      }}
                    >
                      <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true">
                        <path
                          d="M1 13 V4 a2 2 0 0 1 2-2 h4 a2 2 0 0 1 2 2 v1 h6 a2 2 0 0 1 2 2 v6 Z"
                          fill="none"
                          stroke="#141414"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <path d="M1 5 H9" stroke="#141414" strokeWidth="1.8" />
                      </svg>
                      {'Tabs '}
                    </span>
                  </div>
                </>
              ),
            },
          ],
        },
      ],
    },
    {
      id: 'cs-decisions',
      nav: 'Decisions',
      label: '04 · Design decisions',
      title: (
        <>
          {'The tool that showed up mid-project and '}
          <mark className="sc-mark">changed the workflow.</mark>
        </>
      ),
      blocks: [
        {
          type: 'text',
          text: 'Claude launched publicly during ALLPS-i. Rather than observing from a distance, I integrated it into Figma directly via the Figma-to-Claude bridge. Repetitive execution tasks, swapping styles at scale, building consistent table rows, generating placeholder data, replacing colour tokens across frames were handled through it. That freed up hours that went straight back into research, layout decisions, and UX refinement on a project that was billed by the hour.',
        },
        {
          type: 'shot',
          style: { marginTop: '14px' },
          aspect: '1664 / 1000',
          bg: '#EDEDED',
          tilt: '0.6deg',
          media: {
            type: 'video',
            sources: [
              {
                src: '/media/e2c7bb326bb0645c748457370f45f170.webm',
                type: 'video/webm',
              },
              {
                src: '/media/34a223ff09bfa9e656c9c7e32ee38a73.mp4',
                type: 'video/mp4',
              },
            ],
            poster: '/media/51692a175bc6f7a97415aad2e217569a.jpg',
            label: 'Dark-mode ALLPS-i dashboard built with the Figma-to-Claude workflow',
            playInView: true,
          },
        },
      ],
    },
    {
      id: 'cs-reflection',
      nav: 'Reflection',
      label: '05 · Key learnings',
      title: (
        <>
          {'What I’d tell myself '}
          <mark className="sc-mark">at the start.</mark>
        </>
      ),
      blocks: [
        {
          type: 'quote',
          style: { margin: '26px 0 0', maxWidth: 'none' },
          text: 'Learning what ALLPS-i actually does, who uses it and why, before trying to design for it was a deliberate choice. Once the domain made sense, the design decisions stopped being about what looked right and started being about what worked for the person using it. That shift is what I carry from this project more than anything else.',
          textStyle: {
            margin: '0',
            fontFamily: "'Shantell Sans', system-ui, sans-serif",
            fontWeight: '600',
            fontSize: 'clamp(18px, 1.7vw, 22px)',
            lineHeight: '1.3em',
          },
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
              bg: '#1E1E1F',
              media: {
                type: 'image',
                src: '/media/62536586c8e7bcec6ff29b4dd8d93704.png',
                alt: 'ALLPS-i dashboard on a laptop resting on stacked laptops',
              },
            },
            {
              bg: '#2E2D52',
              media: {
                type: 'image',
                src: '/media/a1aa463979aa4c4324c075a3d89705ab.png',
                alt: 'ALLPS-i dark dashboard and sign-in screen on two laptops',
              },
            },
            {
              bg: '#F2F2F2',
              media: {
                type: 'video',
                sources: [
                  {
                    src: '/media/0ba02c94ba5e8638bef031d8fb18e7de.mp4',
                  },
                ],
                poster: '/media/a301bfeb5cac837405133ec6d42e24c1.jpg',
                label: 'Scrolling through ALLPS-i admin and payer verification screens',
                autoPlay: true,
                loop: true,
                style: { position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover' },
              },
            },
            {
              bg: '#D6D6D6',
              media: {
                type: 'image',
                src: '/media/82851f24d51d0a4afe95e0a3a1671cee.png',
                alt: 'ALLPS-i screen map grouped into Employers & Payer, Mandates & Collections, Batch and Records, and Report',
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
