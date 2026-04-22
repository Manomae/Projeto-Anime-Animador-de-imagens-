/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AnimationType = 'zoom-in' | 'pan-left' | 'glitch' | 'focus-shift' | 'parallax' | 'cinematic-reveal';

export interface AnimationPreset {
  id: AnimationType;
  name: string;
  description: string;
  variants: any;
}

export const ANIMATION_PRESETS: AnimationPreset[] = [
  {
    id: 'zoom-in',
    name: 'Cinematic Zoom',
    description: 'Slow dramatic zoom into the character.',
    variants: {
      initial: { scale: 1 },
      animate: { 
        scale: 1.15,
        transition: { duration: 10, ease: "linear", repeat: Infinity, repeatType: "mirror" }
      }
    }
  },
  {
    id: 'pan-left',
    name: 'Dynamic Pan',
    description: 'Horizontal movement to show the scene.',
    variants: {
      initial: { x: "-5%", scale: 1.1 },
      animate: { 
        x: "5%",
        transition: { duration: 8, ease: "linear", repeat: Infinity, repeatType: "mirror" }
      }
    }
  },
  {
    id: 'glitch',
    name: 'Cyber Glitch',
    description: 'Digital interference and color shifts.',
    variants: {
      animate: {
        x: [0, -2, 2, -1, 1, 0],
        filter: [
          "hue-rotate(0deg) contrast(100%)",
          "hue-rotate(10deg) contrast(110%)",
          "hue-rotate(-10deg) contrast(120%)",
          "hue-rotate(0deg) contrast(100%)"
        ],
        transition: { duration: 0.2, repeat: Infinity, repeatDelay: 3 }
      }
    }
  },
  {
    id: 'focus-shift',
    name: 'Dreamy Focus',
    description: 'Soft blur transitions for a nostalgic feel.',
    variants: {
      initial: { filter: "blur(4px)", scale: 1.05 },
      animate: {
        filter: "blur(0px)",
        scale: 1,
        transition: { duration: 3, ease: "easeOut" }
      }
    }
  },
  {
    id: 'cinematic-reveal',
    name: 'Theater Reveal',
    description: 'Fades in from black with a slight zoom.',
    variants: {
      initial: { opacity: 0, scale: 0.95 },
      animate: {
        opacity: 1,
        scale: 1,
        transition: { duration: 2, ease: "easeOut" }
      }
    }
  }
];
