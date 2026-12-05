import { Brand } from "../components/brand";
import { Media } from "../components/media";
import { Motion } from "../components/motion";
import { Contact, DevelopmentCarousel, EnquiryButton, Header, PropertyCarousel, Search } from "../components/interactive";
import { site } from "../config";
import { VancouverMarket } from "../components/vancouver-market";

function Hero() {
  return <section className="hero" aria-labelledby="hero-heading">
    <div className="hero-media"><Media name="hero" eager sizes="100vw" /><video className="hero-video" autoPlay loop muted playsInline preload="none" aria-hidden="true" tabIndex={-1} src="/media/hero.mp4" /></div>
    <div className="hero-inner wrap">
      <h1 id="hero-heading"><span className="word">Your</span> <span className="word">compass</span><br /><strong><span className="word">in</span> <span className="word">the</span> <span className="word">property</span> <span className="word">market</span></strong></h1>
      <p className="hero-lead">Personal guidance for buying, selling and making informed decisions in the property market</p>
      <Search />
    </div>
  </section>;
}

function PrivateProperties() {
  return <section className="section" id="off-market"><div className="wrap split">
    <div className="split-copy" data-reveal><p className="eyebrow">Not found what you need?</p>
      <h2>Some of the best options <strong>never reach the listings.</strong></h2>
      <p>Share what matters to you and we can discuss ways to look beyond publicly advertised properties. A clear brief gives a private search a useful starting point.</p>
      <EnquiryButton>Discuss a private search</EnquiryButton>
    </div>
    <div className="private-photo" data-reveal><Media name="private" alt="Lakeside villa and pool" />
      <div className="private-photo-blur" aria-hidden="true"><Media name="private" /></div>
      <span className="private-photo-divider" aria-hidden="true" />
      <span className="private-photo-label private-photo-label-listings" aria-hidden="true">Listings</span>
      <span className="private-photo-label private-photo-label-off-market" aria-hidden="true">Off-market</span>
      <div className="photo-panel"><p className="eyebrow">Private enquiries</p><h3>Off-market</h3><p>For buyers and owners who prefer a discreet conversation.</p><EnquiryButton className="button light">I’m interested</EnquiryButton></div></div>
  </div></section>;
}

function Services() {
  return <section className="section services" id="services"><div className="wrap split">
    <div className="split-copy" data-reveal><p className="eyebrow">Services</p><h2>There’s a lot to consider.<br /><strong>Start with one conversation.</strong></h2>
      <p>Buying or selling can involve a valuation, financing and legal questions. Start by identifying the decisions you need to make and the specialists you may want to consult.</p>
      <EnquiryButton>Discuss your next move</EnquiryButton>
      <div className="service-list">
        <details><summary>Buying a property</summary><p>Clarify your priorities, compare options and prepare questions before a viewing.</p></details>
        <details><summary>Selling a property</summary><p>Consider your timing, how to present the home and what information buyers will need.</p></details>
        <details><summary>Exploring an investment</summary><p>Review the costs, local market and intended use before you make a decision.</p></details>
      </div>
    </div>
    <div className="service-photo" data-reveal><Media name="services" alt="Sunlit apartment with documents and keys on a table" /></div>
  </div></section>;
}

function Closing() {
  return <section id="contact" className="closing"><div className="closing-stage">
    <Media name="contact" alt="Living room overlooking the city at dusk" sizes="100vw" />
    <div className="closing-shade" />
    <div className="closing-copy wrap"><h2>My door<br /><strong>is open.</strong></h2><div><p>Buying, selling or exploring<br />your options?</p><EnquiryButton>Start a conversation</EnquiryButton></div></div>
    <div className="door door-left" aria-hidden="true" /><div className="door door-right" aria-hidden="true" />
  </div></section>;
}

function Footer() {
  return <footer className="footer"><div className="wrap">
    <div className="footer-grid"><div><Brand /><p>Personal guidance for your next property decision.</p></div>
      <div><h3>Properties</h3><a href="#properties">Featured properties</a><a href="#projects">New developments</a><a href="#off-market">Off-market</a></div>
      <div><h3>Vancouver</h3><a href="#markets">Explore neighbourhoods</a></div>
      <div><h3>{site.name}</h3><a href="#about">About Sina</a><a href="#services">Services</a><EnquiryButton className="text-button">Contact</EnquiryButton></div>
    </div><div className="footer-end"><span>© {site.name}</span><a href="#top">Back to top</a></div>
  </div></footer>;
}

export default function Home() {
  return <div id="top"><Header /><Motion />
    <main>
      <Hero /><PrivateProperties />
      <section id="markets" className="section markets"><div className="wrap"><div className="section-head" data-reveal><h2>Markets <strong>to explore</strong></h2><p>Explore Vancouver’s 22 local areas and find a neighbourhood that fits.</p></div><VancouverMarket /></div></section>
      <section className="section" id="properties"><div className="wrap"><div className="section-head" data-reveal><h2>Featured <strong>properties</strong></h2><p>Sample homes and prices, shown with illustrative photography.</p></div><PropertyCarousel /></div></section>
      <Services />
      <section className="section" id="projects"><div className="wrap"><div className="section-head" data-reveal><p className="eyebrow">New developments</p><h2>Tomorrow’s <strong>homes</strong></h2><p>Explore examples of new homes, from coastal communities to city residences.</p></div><DevelopmentCarousel /></div></section>
      <section className="section about" id="about"><div className="wrap" data-reveal><p className="eyebrow">About</p><h2>Meet <strong>{site.name}</strong></h2><p>Start with an honest conversation about the kind of home you want, what you’re comfortable spending and what you need to know before making an offer.</p><EnquiryButton className="button outline">Get in touch</EnquiryButton></div></section>
      <Closing />
    </main>
    <Footer /><Contact />
    <EnquiryButton className="support"><span aria-hidden="true">ST</span><span><b>Client support</b><small>How can I help?</small></span></EnquiryButton>
  </div>;
}
