import { Helmet } from 'react-helmet-async'

function SeoHead({ title, description }) {
  const fullTitle = `${title} | Cheikh Ahmadou Bamba`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://portfolio-nine-taupe-egkm21o60o.vercel.app/og-image.png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
    </Helmet>
  )
}

export default SeoHead