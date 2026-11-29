# Design system

The homepage moves from a large typographic introduction to a narrow editorial biography and a project index. Work opens with two large diagrams, then shifts to denser project rows. The philosophy and footer use a dark ground to punctuate the narrative. Case studies use a wider hero, a local table of contents and readable technical sections.

| Element | Choice |
| --- | --- |
| Typography | Manrope Variable for headlines and prose, IBM Plex Mono for metadata and labels. Both fonts are self-hosted. |
| Light theme | Paper `#f6f3eb`, ink `#231f1a`, secondary text `#625c52`, rust `#a93822`. |
| Dark theme | Charcoal `#201e1a`, text `#f5eee3`, secondary text `#c1b5a5`, salmon `#ff967a`. |
| Layout | Shared 1350px content maximum, fluid page gutters and spacing. Adaptation points at 1000, 775, 640 and 370px. |
| Hierarchy | Display headlines, narrow reading measures, fine rules, numbered projects and high-contrast actions. |
| Motion | An AR monogram reveal on the first homepage visit in a tab, small hero entrances, and preview emphasis. The intro skips deep links and respects reduced-motion preferences. Opening the palette and mobile menu uses short transitions. |
| Components | The header, footer, links, project visuals, architecture controls and metadata share the same token set. |
| Identity | An original AR monogram and a circuit illustration organize the identity around problem, system and evidence. |

Theme overrides and layout variables are in `src/app/globals.css`. The theme follows the system until manually switched, then a short head script applies the saved value before rendering. CSS also handles layout and motion. Lucide supplies neutral interface icons. The portfolio uses compiled CSS and a static export.
