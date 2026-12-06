'use client';

import { Fragment, useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, Check, CircleCheck, CircleHelp, ClipboardList, Frown, Heart, ListOrdered, Lock, Minus, Palette, Plus, Refrigerator, ShieldCheck, Smile, Sparkles, Trash2, Utensils, Wallet, X, type LucideIcon } from 'lucide-react';
import copy from '@/content/da-feira-ao-prato-copy.json';
import { BotaoPreferenciasCookies } from '@/components/aviso-cookies';
import { EventoMeta } from '@/components/meta-pixel';
import { rastrear } from '@/lib/meta-pixel';

const CHECKOUT_URL = 'https://pay.hotmart.com/O108596186K?off=b2kibyow';
// Dados do produto enviados ao Meta Pixel.
const PRODUTO = { content_name: 'Da feira ao prato', content_type: 'product', value: 29.9, currency: 'BRL' };
// Parâmetros de origem do anúncio que seguem para a Hotmart junto com o off.
const PARAMETROS_ORIGEM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'src'];

function linkCheckout() {
  const destino = new URL(CHECKOUT_URL);
  const atual = new URLSearchParams(window.location.search);
  PARAMETROS_ORIGEM.forEach((nome) => { const valor = atual.get(nome); if (valor) destino.searchParams.set(nome, valor); });
  return destino.toString();
}

const ASSETS = {
  cover: '/da-feira-ao-prato/capa-da-feira-ao-prato.webp',
  cards: '/da-feira-ao-prato/cartoes-de-hortalicas.webp',
  storage: '/da-feira-ao-prato/quadro-onde-guardar.webp',
  calendar: '/da-feira-ao-prato/calendario-cinco-cores.webp',
  author: '/da-feira-ao-prato/retrato-avental-bracos-cruzados.webp',
  before: '/da-feira-ao-prato/alface-murcha-terca.webp',
  after: '/da-feira-ao-prato/alface-firme-sexta.webp',
  benefits: '/da-feira-ao-prato/pote-de-folhas-na-geladeira.webp',
};

function lines(section: number, label: string): string[] {
  const sectionLines: string[] = copy[String(section) as keyof typeof copy] ?? [];
  const prefix = `${label}: `;
  return sectionLines.filter((line) => line.startsWith(prefix)).map((line) => line.slice(prefix.length));
}
const text = (section: number, label: string) => lines(section, label)[0] ?? '';

function Rich({ value }: { value: string }) {
  return <>{value.split(/(\[negrito\].*?\[\/negrito\]|\[riscado\].*?\[\/riscado\])/g).map((part, i) => part.startsWith('[negrito]') ? <strong key={i}>{part.slice(9, -10)}</strong> : part.startsWith('[riscado]') ? <s key={i}>{part.slice(9, -10)}</s> : <Fragment key={i}>{part}</Fragment>)}</>;
}

function Heading({ section }: { section: number }) {
  return <header className="section-heading">{text(section, 'Rótulo') && <p className="eyebrow">{text(section, 'Rótulo')}</p>}<h2>{text(section, 'Headline')}</h2></header>;
}

function Section({ number, className = '', children, id }: { number: number; className?: string; children: ReactNode; id?: string }) {
  return <section data-section={number} id={id} className={`sales-section ${className}`}><div className="page-container">{children}</div></section>;
}

function scrollToOffer() {
  document.getElementById('oferta')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
}

function CTA({ checkout = false }: { checkout?: boolean }) {
  const handleClick = () => {
    if (!checkout) { scrollToOffer(); return; }
    const destino = linkCheckout();
    // Com o evento enviado, espera um instante para ele sair antes de ir para a Hotmart.
    if (rastrear('InitiateCheckout', PRODUTO)) window.setTimeout(() => window.location.assign(destino), 150);
    else window.location.assign(destino);
  };
  return <button className="purchase-button" type="button" onClick={handleClick}>{text(1, 'Botão')}</button>;
}

function Tablet({ eager = false }: { eager?: boolean }) {
  return <div className="device tablet"><img src={ASSETS.cover} width="768" height="1087" alt="Capa do guia Da feira ao prato" loading={eager ? 'eager' : 'lazy'} /></div>;
}

function Mockups({ small = false }: { small?: boolean }) {
  return <div className={`mockup-composition ${small ? 'mockup-small' : ''}`}>
    <div className="device phone"><img src={ASSETS.cards} width="768" height="1087" alt="Cartões de hortaliças no celular" loading="lazy" /></div>
    <Tablet />
    <div className="paper"><img src={ASSETS.storage} width="768" height="1087" alt="Quadro Onde guardar cada hortaliça para imprimir" loading="lazy" /></div>
  </div>;
}

function ItemList({ section, check = false, plain = false }: { section: number; check?: boolean; plain?: boolean }) {
  return <div className={plain ? 'benefit-list' : 'line-list'}>{lines(section, 'Item').map((value, i) => <div key={i} className={`${plain ? '' : 'line-card'} ${check ? 'check-line' : ''}`}>{check && <Check size={22} strokeWidth={1.7} aria-hidden="true" />}<p><Rich value={value} /></p></div>)}</div>;
}

function Thoughts({ section, icons }: { section: number; icons: LucideIcon[] }) {
  return <Section number={section} className={section === 4 ? 'negative' : ''}>
    <Heading section={section} />
    <div className="thought-list">{lines(section, 'Item').map((value, i) => { const Icon = icons[i] ?? CircleCheck; return <div className="thought-item" key={i}><Icon size={23} strokeWidth={1.6} aria-hidden="true" /><p>{value}</p></div>; })}</div>
  </Section>;
}

function Testimonials() {
  const titles = lines(2, 'Título'), bodies = lines(2, 'Texto'), names = lines(2, 'Nome'), cities = lines(2, 'Cidade');
  return <Section number={2}>
    <Heading section={2} />
    <div className="testimonial-grid">{titles.map((title, i) => <article className="testimonial" key={title}><h3>{title}</h3><p><Rich value={bodies[i] ?? ''} /></p><div className="testimonial-person"><strong>{names[i]}</strong><div className="author-city">{cities[i]}</div></div></article>)}</div>
  </Section>;
}

function Comparison() {
  return <Section number={3} className="section-tinted">
    <Heading section={3} />
    <div className="comparison">
      <div className="comparison-row comparison-head"><div /><span><X size={20} />{text(3, 'Cabeçalho da coluna 1')}</span><span><Check className="text-sage" size={20} />{text(3, 'Cabeçalho da coluna 2')}</span></div>
      {lines(3, 'Linha').map((value) => { const [name, old, right] = value.split(' | '); return <div className="comparison-row" key={name}><strong>{name}</strong><div><span className="mobile-comparison-label"><X size={18} />{text(3, 'Cabeçalho da coluna 1')}</span>{old}</div><div><span className="mobile-comparison-label"><Check className="text-sage" size={18} />{text(3, 'Cabeçalho da coluna 2')}</span>{right}</div></div>; })}
    </div>
    <p className="section-closing">{text(3, 'Fechamento (negrito)')}</p>
  </Section>;
}

function TurningPoint() {
  const icons = [Palette, Refrigerator, Utensils];
  return <Section number={5} className="dark-section">
    <Heading section={5} />
    <div className="dark-intro"><p><Rich value={text(5, 'Parágrafo')} /></p><p><Rich value={text(5, 'Frase de introdução')} /></p></div>
    <div className="steps">{icons.map((Icon, i) => { const value = text(5, `Card ${i + 1} (número ${i + 1})`); const [title, body, pill] = value.split(' | '); return <Fragment key={i}>{i > 0 && <ArrowRight className="step-arrow" size={20} aria-hidden="true" />}<article className="step-card"><span className="watermark" aria-hidden="true">{['E', 'G', 'U'][i]}</span><span className="step-number">{i + 1}</span><Icon className="step-icon" size={32} strokeWidth={1.5} aria-hidden="true" /><h3>{title?.replace('Título: ', '')}</h3><p>{body?.replace('Texto: ', '')}</p><span className="pill">{pill?.replace('Pílula: ', '')}</span></article></Fragment>; })}</div>
  </Section>;
}

function Curiosities() {
  return <Section number={10}>
    <Heading section={10} />
    <div className="line-list">{lines(10, 'Bullet').map((value, i) => { const [body, pill] = value.split(' | Pílula: '); return <div key={i} className="line-card curiosity-card"><Lock size={22} strokeWidth={1.6} aria-hidden="true" /><p><Rich value={body ?? ''} /></p><span className="pill">{pill}</span></div>; })}</div>
    <p className="section-closing">{text(10, 'Fechamento (negrito)')}</p>
    <div className="center-cta"><CTA /></div>
  </Section>;
}

function Objections() {
  const responses = lines(11, 'Resposta');
  return <Section number={11} className="section-tinted">
    <Heading section={11} />
    <div className="objections">{lines(11, 'Objeção').map((value, i) => <article className="objection" key={value}><h3>{value}</h3><p>{responses[i]}</p></article>)}</div>
  </Section>;
}

function Offer() {
  return <Section number={12} className="offer-section" id="oferta">
    <Mockups small />
    <div className="offer-card">
      <Heading section={12} />
      {lines(12, 'Linha').map((value) => { const [name, price] = value.split(' | Preço riscado: '); return <div className="offer-line" key={name}><Check size={22} strokeWidth={1.6} /><span>{name}</span><s>{price}</s></div>; })}
      <div className="pill anchor-pill"><Rich value={text(12, 'Pílula')} /></div>
      <p className="offer-transition">{text(12, 'Transição')}</p>
      <p className="offer-price">{text(12, 'Preço principal')}</p>
      <p className="cash-price">{text(12, 'Preço à vista')}</p>
      <div className="purchase-actions"><CTA checkout /></div>
      <p className="access-line"><span>Acesso imediato logo depois da compra.</span><span>·</span><ShieldCheck size={16} strokeWidth={1.6} aria-hidden="true" /><span>Garantia de 7 dias</span></p>
      <p className="companion-note">{text(12, 'Frase em itálico')}</p>
    </div>
  </Section>;
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const answers = lines(14, 'Resposta');
  return <Section number={14}>
    <div className="faq-list">{lines(14, 'Pergunta').map((question, i) => <div className="faq-item" key={question}><button type="button" className="faq-question" aria-expanded={open === i} aria-controls={`faq-answer-${i}`} onClick={() => setOpen(open === i ? null : i)}>{question}{open === i ? <Minus size={20} aria-hidden="true" /> : <Plus size={20} aria-hidden="true" />}</button><div id={`faq-answer-${i}`} hidden={open !== i}><p className="faq-answer">{answers[i]}</p></div></div>)}</div>
  </Section>;
}

function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => {
      const offer = document.getElementById('oferta')?.getBoundingClientRect();
      const close = document.getElementById('fechamento')?.getBoundingClientRect();
      const offerVisible = !!offer && offer.top < window.innerHeight && offer.bottom > 0;
      const closingVisible = !!close && close.top < window.innerHeight;
      setVisible(window.scrollY > window.innerHeight * 2 && !offerVisible && !closingVisible);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return <div className={`floating-cta ${visible ? 'is-visible' : ''}`} aria-hidden={!visible}>{visible && <CTA checkout />}</div>;
}

export function DaFeiraSalesPage() {
  return <div className="feira-page">
    <section data-section="1" className="hero-section"><div className="page-container">
      <p className="product-logo">{text(1, 'Logotipo')}</p>
      <header className="section-heading hero-heading"><h1>{text(1, 'Headline')}</h1><p className="subheadline">{text(1, 'Subheadline')}</p></header>
      <div className="hero-comparison">
        <figure><img src={ASSETS.before} width="900" height="1125" alt="Alface murcha em saco plástico embaçado na gaveta da geladeira" fetchPriority="high" /><figcaption>{text(1, 'Legenda da foto da esquerda')}</figcaption></figure>
        <figure><img src={ASSETS.after} width="900" height="1125" alt="Camadas de folhas de alface intercaladas com papel-toalha em pote transparente com tampa na gaveta da geladeira" fetchPriority="high" /><figcaption>{text(1, 'Legenda da foto da direita')}</figcaption></figure>
      </div>
      <div className="hero-purchase"><Tablet eager /><div className="purchase-actions"><CTA checkout /><p className="purchase-caption">{text(1, 'Linha abaixo do botão')}</p></div></div>
    </div></section>
    <Testimonials />
    <Comparison />
    <Thoughts section={4} icons={[Trash2, Frown, CircleHelp, Wallet, ClipboardList]} />
    <TurningPoint />
    <Thoughts section={6} icons={[CircleCheck, Smile, ListOrdered, Heart, Sparkles]} />
    <Section number={7} className="section-tinted"><div className="two-column">
      <div className="text-column"><Heading section={7} /><ItemList section={7} /></div>
      <div className="visual-column paper calendar-sheet"><img src={ASSETS.calendar} width="768" height="1087" alt="Calendário das cinco cores para imprimir" loading="lazy" /></div>
    </div></Section>
    <Section number={8}><div className="two-column visual-first">
      <div className="visual-column"><img className="feature-photo" src={ASSETS.benefits} width="900" height="1125" alt="Mão retirando da geladeira um pote de folhas firmes, com cenoura e brócolis ao fundo" loading="lazy" /></div>
      <div className="text-column"><Heading section={8} /><ItemList section={8} check plain /></div>
    </div></Section>
    <Section number={9} className="section-tinted"><Heading section={9} /><Mockups /><ItemList section={9} check /></Section>
    <Curiosities />
    <Objections />
    <Offer />
    <Section number={13} className="section-tinted"><div className="two-column creator">
      <div className="visual-column"><img className="feature-photo creator-photo" src={ASSETS.author} width="768" height="1153" alt="Adriana Botelho de avental, com os braços cruzados" loading="lazy" /></div>
      <div className="text-column creator-copy"><Heading section={13} />{lines(13, 'Parágrafo').map((value) => <p key={value}>{value}</p>)}<ul className="credentials">{lines(13, 'Item').map((value) => <li key={value}><Rich value={value} /></li>)}</ul><CTA /></div>
    </div></Section>
    <FAQ />
    <Section number={15} className="final-section" id="fechamento"><Heading section={15} /><p className="subheadline">{text(15, 'Texto')}</p><div className="center-cta"><CTA checkout /></div></Section>
    <footer data-section="16" className="page-footer">{copy['16'][0]}<br /><BotaoPreferenciasCookies /></footer>
    <FloatingCTA />
    <EventoMeta evento="ViewContent" dados={PRODUTO} />
  </div>;
}
