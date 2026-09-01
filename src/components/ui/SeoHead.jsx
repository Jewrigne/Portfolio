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
      <meta property="og:image" content="https://portfolio-nine-taupe-egkm21o60o.vercel.app/favicon.svg" />
    </Helmet>
  )
}

export default SeoHead