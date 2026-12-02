# Template credits

Adapted from [Roman Hauksson-Neill’s Academic Project Astro Template](https://github.com/RomanHauksson/academic-project-astro-template), based on Eliahu Horwitz’s academic page and Nerfies. Website template adaptations are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Research text, figures, and media retain their authors' rights.

The template provides the basis for resource buttons, author metadata, research figures, and BibTeX. The current centered paper header and full-width task gallery are local adaptations. Spacing and media presentation also take inspiration from [LingBot-VA](https://technology.robbyant.com/lingbot-va?robbyant_lang=en-US); its code and assets have not been copied. The site uses a self-hosted Inter font with its license included in `public/fonts/`.

Additional structural references: [UMI](https://umi-gripper.github.io/) for grouping tasks and evidence, and [Physical Intelligence RTC](https://www.pi.website/research/real_time_chunking) for explaining mechanisms alongside visual examples. No code or media from these pages is included.

The method animation takes conceptual cues from RTC's chunk-generation/execution explanation and [Distill's Attention and Augmented Recurrent Neural Networks](https://distill.pub/2016/augmented-rnns/), whose diagrams focus attention through connections and opacity. Our short automatic sequence is a local implementation over SpeedWAM's unchanged original figures; its timing and selected-chunk emphasis are our own design, not a copy of those interactions.

The lightweight section navigation takes inspiration from [GigaWorld-Policy](https://open-gigaai.github.io/giga-world-policy/) and [Clarity](https://github.com/lorenmt/clarity-template). It was implemented locally; no source code or media from those projects was copied.

Method demonstrations follow the presentation pattern of [SwiftVLA](https://swiftvla.github.io/), [DemoSpeedup](https://demospeedup.github.io/), and RTC: explain a local mechanism with a compact visual next to the method. The SVG components and interactions are implemented locally, using SpeedWAM's own records and training architecture.

The Results layout takes visual cues from [shadcn/ui line charts](https://ui.shadcn.com/charts/line) and [Tremor table blocks](https://blocks.tremor.so/blocks/tables): compact headers, restrained borders, shared chart spacing, and quiet table emphasis. The Astro components and chart interactions are implemented locally; no code or assets from these libraries were copied.

The shared color tokens follow the role-based approach described by [Radix Colors](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale) and [shadcn/ui theming](https://ui.shadcn.com/docs/theming). The custom palette uses blue `#4263B7`, slate text `#253247` / `#5D6A7E`, subtle backgrounds `#F7F9FC` / `#EFF3FB`, and fixed-speed chart strokes `#71819A`. Method figures and the left/right robot-path colors retain their original semantic colors.

The method layout follows the separation of readable text and wide media documented by [Academic Project Astro Template](https://academic-project-astro-template.vercel.app/) and [Clarity's container design guidance](https://shikun.io/projects/clarity). Each stage pairs a short heading with a compact explanation above the original full-width figure; narrow screens stack the heading and explanation. The candidate gallery uses quiet row separators and reserves the colored frame for the selected proposal. These are local CSS adaptations; no additional template code, fonts, or media were copied.
