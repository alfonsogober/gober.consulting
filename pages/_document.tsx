import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        
        {/* SEO Meta Tags */}
        <meta name="description" content="The American Freedmen by Alfonso Lenox Gober Jr. - A comprehensive analysis of Black American political economy and identity, building on Harold Cruse's work to propose institutions guided by an authentic ethnic political economy." />
        <meta name="keywords" content="American Freedmen, Alfonso Lenox Gober, Alfonso Gober, Black American, political economy, Harold Cruse, ethnic identity, Civil Rights, Reconstruction, political philosophy, American politics, race relations, book, political theory" />
        <meta name="author" content="Alfonso Lenox Gober Jr." />
        <meta name="robots" content="index, follow" />
        
        {/* Open Graph Meta Tags for Social Sharing */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="The American Freedmen | Alfonso Lenox Gober Jr." />
        <meta property="og:description" content="A book analyzing Black American political economy and identity, proposing institutions for authentic ethnic political development." />
        <meta property="og:image" content="https://gober.consulting/img/flag.png" />
        <meta property="og:image:alt" content="American Freedmen Flag - Red, black and gold design with laurel wreath and pitchfork" />
        <meta property="og:image:width" content="1920" />
        <meta property="og:image:height" content="1152" />
        <meta property="og:image:type" content="image/webp" />
        <meta property="og:url" content="https://gober.consulting" />
        <meta property="og:site_name" content="The American Freedmen" />
        <meta property="og:locale" content="en_US" />
        
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="The American Freedmen | Alfonso Lenox Gober Jr." />
        <meta name="twitter:description" content="A book analyzing Black American political economy and identity, proposing institutions for authentic socioeconomic development." />
        <meta name="twitter:image" content="https://gober.consulting/img/flag.png" />
        <meta name="twitter:image:alt" content="American Freedmen Flag - Red, black and gold design with laurel wreath and pitchfork" />
        <meta name="twitter:creator" content="@alfonsogober" />
        
        {/* Additional SEO Tags */}
        <meta name="theme-color" content="#000000" />
        <meta name="msapplication-TileColor" content="#000000" />
        <link rel="canonical" href="https://gober.consulting" />
        
        {/* Additional Social Media Tags for Better Compatibility */}
        <meta property="og:image:secure_url" content="https://gober.consulting/img/flag.png" />
        <meta name="twitter:domain" content="gober.consulting" />
        <meta name="twitter:url" content="https://gober.consulting" />
        
        {/* Google Fonts */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        
        {/* Structured Data for Book */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Book",
              "name": "The American Freedmen",
              "author": {
                "@type": "Person",
                "name": "Alfonso Lenox Gober Jr."
              },
              "description": "A comprehensive analysis of Black American political economy and identity, building on Harold Cruse's work to propose institutions for authentic ethnic political economy.",
              "genre": ["Political Science", "Social Science", "American Studies", "African American Studies"],
              "bookFormat": "https://schema.org/Paperback",
              "url": "https://gober.consulting",
              "sameAs": "https://www.amazon.com/American-Freedmen-Alfonso-Lenox-Gober/dp/B0DMNWZ78Z",
              "publisher": {
                "@type": "Organization",
                "name": "Independent Publisher"
              },
              "datePublished": "2024",
              "inLanguage": "en-US",
              "about": [
                "Black American political economy",
                "Ethnic identity",
                "Political philosophy",
                "American politics",
                "Civil Rights Movement"
              ]
            })
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
