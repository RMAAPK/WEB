import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import icon from '../assets/images/icon.webp';
import cover from '../assets/images/album-cover.webp';
import poster from '../assets/images/debut-teaser.webp';
import kaiya from '../assets/images/idol-kaiya.webp';
import lumen from '../assets/images/idol-lumen.webp';
import sola from '../assets/images/idol-sola.webp';
import vexa from '../assets/images/idol-vexa.webp';

const organization = 'https://github.com/Nexis4-Kpop';
const credits = [
  { name: 'MusicAI', label: '01 / AUDIO', url: `${organization}/MusicAI`, description: 'The NEXIS-4 audio project. MusicAI uses harmonic codebooks and acoustic retrieval to synthesize and refine sound.' },
  { name: 'VoiceBankSDK', label: '02 / VOICE PROJECT', url: `${organization}/VoiceBankSDK`, description: 'The NEXIS-4 voice SDK repository. Public documentation is not yet available.' },
  { name: 'VectorVision', label: '03 / VECTOR MEDIA', url: 'https://github.com/VectorVisionOrg/VectorVision', description: 'Vector media technology used by NEXIS-4. The project defines formats for vector stills and timed sequences of vector scenes.' },
  { name: 'CallSDK', label: '04 / CALL CODEC', url: 'https://github.com/RMAA-Call-Center/CallSDK', description: 'The custom .ccc call-center codec used in the RMAA AI call center, published under a hard BSL licence.' },
];

const members = [
  ['KAIYA', kaiya, 'in a dark outfit with blue lighting'],
  ['LUMEN', lumen, 'in pastel colors against a luminous backdrop'],
  ['SOLA', sola, 'with silver hair against a neon-lit city backdrop'],
  ['VEXA', vexa, 'in a neon-lit street with red and green accents'],
].map(([name, image, description], i) => ({ name, image, alt: `${name} ${description}`, id: name.toLowerCase(), number: `0${i + 1}` }));

function Wrap({ layout, children }) {
  return <View dataSet={{ wrap: '', layout }}>{children}</View>;
}

function Eyebrow({ children }) {
  return <View style={s.eyebrow}><View style={s.rule} /><Text style={s.mono}>{children}</Text></View>;
}

function Brand({ showIcon = false }) {
  return <a className="brand" href="#top" aria-label="NEXIS-4 home">
    {showIcon && <img src={icon} data-picture="icon" alt="" width="42" height="42" />}
    <span>NEXIS<span className="orange">-</span>4</span>
  </a>;
}

function Header() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="header"><Wrap layout="bar">
      <Brand showIcon />
      <nav aria-label="Main navigation"><a href="#debut">Debut</a><a href="#lineup">Members</a><a href="#release">Release</a></nav>
    </Wrap></header>
  </>;
}

function Artwork({ source, kind, label }) {
  return <Image source={source} resizeMode="cover" accessibilityLabel={label} dataSet={{ picture: kind }} />;
}

function Debut() {
  return <section id="debut" className="debut" aria-labelledby="debut-title"><Wrap layout="hero">
    <View dataSet={{ layout: 'hero-copy' }}>
      <Eyebrow>DEBUT SINGLE / 0-DAY</Eyebrow>
      <h1 id="debut-title">ZERO-DAY<span>RESONANCE</span></h1>
      <Text dataSet={{ copy: 'disclosure' }}>100% AI-generated K-pop. No human performers.</Text>
      <View dataSet={{ layout: 'actions' }}>
        <a className="button" href="#release">Explore the debut <span aria-hidden="true">↘</span></a>
        <a className="text-link" href="#lineup">Meet the members <span aria-hidden="true">↘</span></a>
      </View>
    </View>
    <figure className="campaign">
      <img src={poster} width="1200" height="1800" fetchPriority="high" alt="Official NEXIS-4 debut poster featuring SOLA, VEXA, LUMEN and KAIYA" />
      <figcaption><span>FIG. 01</span><span>OFFICIAL DEBUT POSTER</span></figcaption>
    </figure>
  </Wrap></section>;
}

function Lineup() {
  return <section id="lineup" className="section lineup" aria-labelledby="lineup-title"><Wrap>
    <Eyebrow>01 / GROUP PROFILE</Eyebrow>
    <h2 id="lineup-title">THE MEMBERS</h2>
    <View dataSet={{ layout: 'cards' }}>
      {members.map(({ id, name, number, image, alt }) => <article className="portrait" key={id} id={id}>
        <Artwork source={image} kind="member" label={alt} />
        <div className="nameplate"><span>{number} / N4</span><h3>{name}</h3></div>
      </article>)}
    </View>
  </Wrap></section>;
}

function Release() {
  return <section id="release" className="section release" aria-labelledby="release-title"><Wrap layout="release">
    <figure><Artwork source={cover} kind="cover" label="Zero-Day Resonance debut cover with intersecting cyan and magenta beams" /></figure>
    <View dataSet={{ layout: 'release-copy' }}><Eyebrow>02 / RELEASE</Eyebrow>
      <h2 id="release-title">ZERO-DAY<span>RESONANCE</span></h2>
      <Text dataSet={{ copy: 'lede' }}>The NEXIS-4 debut single. AI-generated music, vocals, members, and visuals.</Text>
      <View dataSet={{ layout: 'actions' }}><a className="button" href={poster} download="nexis4-debut-poster.webp">Download debut poster <span aria-hidden="true">↓</span></a></View>
    </View>
  </Wrap></section>;
}

function Technology() {
  return <section id="technology" className="section" aria-labelledby="technology-title"><Wrap>
    <Eyebrow>03 / TECHNOLOGY</Eyebrow>
    <h2 id="technology-title">Behind <em>NEXIS-4.</em></h2>
    <Text dataSet={{ copy: 'lede' }}>Explore the audio, voice, vector media, and call-center projects behind NEXIS-4.</Text>
    <View dataSet={{ layout: 'technology' }}>
      {credits.map(({ name, label, url, description }) => <View key={name} dataSet={{ layout: 'credit' }}>
        <Text style={s.number}>{label}</Text>
        <h3><a href={url}>{name} <span aria-hidden="true">↗</span></a></h3>
        <Text dataSet={{ copy: 'credit' }}>{description}</Text>
      </View>)}
    </View>
    <View dataSet={{ layout: 'poster-action' }}><a className="text-link" href={organization}>Nexis4-Kpop on GitHub <span aria-hidden="true">↗</span></a></View>
  </Wrap></section>;
}

export default function App() {
  React.useEffect(() => {
    const fragment = window.location.hash.slice(1);
    if (fragment) document.getElementById(fragment)?.scrollIntoView();
  }, []);
  return <View nativeID="top">
    <Header />
    <main id="main" tabIndex={-1}><Debut /><Lineup /><Release /><Technology /></main>
    <footer><Wrap layout="footer"><Brand /><a href="https://rmaa.pk/">RMAA.PK ↗</a><a href="#technology">CREDITS</a><a href="#top">BACK TO TOP ↑</a></Wrap></footer>
  </View>;
}

const palette = { muted: '#6f6779', orange: '#e2532a', sand: '#8a3f74' };
const label = { fontFamily: 'DM Mono, monospace', fontSize: 12, letterSpacing: 1.15, color: palette.muted };
const s = StyleSheet.create({
  eyebrow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 18 },
  rule: { width: 23, height: 1, backgroundColor: palette.orange },
  mono: label,
  number: { ...label, color: palette.sand },
});
