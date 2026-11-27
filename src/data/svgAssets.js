import heroEnSvg from '../../assets/hero.svg?url';
import heroHiSvg from '../../assets/hero.hi.svg?url';
import aboutEnSvg from '../../assets/about-life.svg?url';
import aboutHiSvg from '../../assets/about-life.hi.svg?url';
import stackSvg from '../../assets/stack.svg?url';
import idDashboardSvg from '../../assets/id-dashboard.svg?url';
import connectEnSvg from '../../assets/connect.svg?url';
import connectHiSvg from '../../assets/connect.hi.svg?url';

export const SVG_CARD_MAP = {
  en: {
    hero: { src: heroEnSvg, alt: 'Intro card: VANSH, founder of Dr. Penguin' },
    about: { src: aboutEnSvg, alt: 'About card: what I build and what I do off the clock' },
    stack: { src: stackSvg, alt: 'Stack card: technologies I use' },
    identity: { src: idDashboardSvg, alt: 'ID card and dated Hugging Face snapshot' },
    connect: { src: connectEnSvg, alt: 'Connect card: Instagram, GitHub, Hugging Face and website' },
  },
  hi: {
    hero: { src: heroHiSvg, alt: 'परिचय कार्ड: VANSH, Dr. Penguin के संस्थापक' },
    about: { src: aboutHiSvg, alt: 'मैं क्या बनाता हूँ और खाली समय में क्या करता हूँ' },
    stack: { src: stackSvg, alt: 'स्टैक कार्ड: मेरी टेक्नोलॉजी' },
    identity: { src: idDashboardSvg, alt: 'ID कार्ड और Hugging Face की तारीख़ वाली झलक' },
    connect: { src: connectHiSvg, alt: 'संपर्क कार्ड: Instagram, GitHub, Hugging Face और वेबसाइट' },
  },
};
