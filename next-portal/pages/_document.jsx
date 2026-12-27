import {Html,Head,Main,NextScript} from 'next/document';
import config from '../generated.json';

// Each release has its own reviewed list of same-origin, hashed files.
export default function Document(){
  return <Html lang="ru">
    <Head>
      <meta name="google" content="notranslate"/>
      <link rel="icon" href="/assets/favicon-32x32-BC9ArfeB.png"/>
      <link rel="preconnect" href="https://fonts.googleapis.com"/>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
      <link rel="stylesheet" media="print" id="daily-fonts" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700;800&family=Roboto:wght@400;500;700&display=swap"/>
      {/* The login page shows before the deferred styles load, so its background must not wait for them. */}
      {config.styles.map((href,index)=>index===0||href.startsWith('/daily-controls-')||href.startsWith('/assets/smartview-')
        ? <link rel="stylesheet" key={href} href={href}/>
        : <meta key={href} data-daily-href={href}/>)}
      {config.scripts.map(src=>src.startsWith('/winter-')
        ? <script key={src} defer src={src}/>
        : <meta key={src} data-daily-src={src}/>)}
    </Head>
    <body>
      <Main/>
      <NextScript/>
    </body>
  </Html>;
}
