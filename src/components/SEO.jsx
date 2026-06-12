import { Helmet } from 'react-helmet-async';

const siteUrl = 'https://anshul-singhvi.vercel.app';
const previewImage = `${siteUrl}/og-preview.svg`;

export default function SEO({
  title = 'Anshul Singhvi | Software Developer Portfolio',
  description = 'B.Sc Information Technology Graduate skilled in React, Java, Python, Tailwind CSS, and Web Development.',
  path = '/',
}) {
  const canonicalUrl = `${siteUrl}${path}`;
  const keywords = [
    'Software Developer',
    'React Developer',
    'Frontend Developer',
    'BSc IT',
    'Web Developer',
    'Mumbai Developer',
    'Portfolio Website',
  ].join(', ');

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Anshul Singhvi" />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={previewImage} />
      <meta property="og:image:alt" content="Anshul Singhvi portfolio preview" />
      <meta property="og:site_name" content="Anshul Singhvi Portfolio" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={previewImage} />
    </Helmet>
  );
}
