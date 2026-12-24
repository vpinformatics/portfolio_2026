import s from './home.module.css';

/** A website screenshot in a plain browser window. `src` is a file in public/clients, 16:10. */
export function BrowserFrame({ src, alt, address, width = 1280, height = 800, eager = false }) {
  return (
    <div className={s.browser}>
      <div className={s.browserBar} aria-hidden="true"><i /><i /><i /><span>{address}</span></div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={width} height={height} loading={eager ? undefined : 'lazy'} decoding="async" />
    </div>
  );
}

export function PhoneFrame({ src, alt, width = 600, height = 1298 }) {
  return (
    <div className={s.phone}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    </div>
  );
}

/** The Giftism website, shown the way a buyer moves through it. Used on the new home page and its case study. */
export function GiftismScreens({ eager = false }) {
  const address = 'giftism.vpinformatics.in';
  return (
    <div className={s.screens}>
      <figure className={s.screenMain}>
        <BrowserFrame eager={eager} address={address} src="/clients/giftism-home.webp" width={1600} height={1000} alt="Giftism home page with a Diwali corporate gifting banner and gift hampers" />
        <figcaption>The home page changes with the season, so festive gifts are the first thing a buyer sees.</figcaption>
      </figure>
      <figure className={s.screenPhone}>
        <PhoneFrame src="/clients/giftism-phone.webp" alt="Giftism catalogue on a phone, two gift sets in a row with Add to Quote buttons" />
        <figcaption>The same catalogue on a phone.</figcaption>
      </figure>
      <figure className={s.screenHalf}>
        <BrowserFrame address={address} src="/clients/giftism-catalogue.webp" alt="Giftism catalogue with filters and a minimum order quantity on every product" />
        <figcaption>Every product shows its minimum order, so nobody asks for ten.</figcaption>
      </figure>
      <figure className={s.screenHalf}>
        <BrowserFrame address={address} src="/clients/giftism-quote.webp" alt="Giftism quote request with three products in the quote list and the buyer’s details below" />
        <figcaption>One quote request can hold several products, each with its own quantity.</figcaption>
      </figure>
    </div>
  );
}
