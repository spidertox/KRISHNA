import heroEnSvg from '../../assets/hero.svg?url';
import heroHiSvg from '../../assets/hero.hi.svg?url';
import aboutEnSvg from '../../assets/about-life.svg?url';
import aboutHiSvg from '../../assets/about-life.hi.svg?url';
import stackSvg from '../../assets/stack.svg?url';
import connectEnSvg from '../../assets/connect.svg?url';
import connectHiSvg from '../../assets/connect.hi.svg?url';

export const SVG_CARD_MAP = {
  en: {
    hero: { src: heroEnSvg, alt: 'Intro card: KRISHNA, creator of Intelli' },
    about: { src: aboutEnSvg, alt: 'About card: the Intelli family and what runs inside it' },
    stack: { src: stackSvg, alt: 'Stack card: technologies I use' },
    connect: { src: connectEnSvg, alt: 'Connect card: Instagram, GitHub, Hugging Face and website' },
  },
  hi: {
    hero: { src: heroHiSvg, alt: 'परिचय कार्ड: KRISHNA, Intelli के निर्माता' },
    about: { src: aboutHiSvg, alt: 'परिचय कार्ड: Intelli फ़ैमिली और उसके अंदर क्या चलता है' },
    stack: { src: stackSvg, alt: 'स्टैक कार्ड: मेरी टेक्नोलॉजी' },
    connect: { src: connectHiSvg, alt: 'संपर्क कार्ड: Instagram, GitHub, Hugging Face और वेबसाइट' },
  },
};
