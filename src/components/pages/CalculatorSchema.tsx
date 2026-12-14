interface CalculatorSchemaProps {
  name: string;
  description: string;
  applicationCategory?: string;
  url: string;
}

/**
 * Renders SoftwareApplication schema.org JSON-LD as a STATIC <script> tag
 * in the page body. This helps Google understand the page contains a
 * functional web application, and (being static HTML) it is visible to
 * crawlers even without JavaScript.
 *
 * No `offers` node: `offers: { price: '0' }` was the only Offer we shipped, and
 * Search Console was reporting ~950 impressions under the "Product snippets"
 * appearance for this property. The software-app rich result needs an offer
 * PLUS an aggregateRating or review, which we do not have (and will not
 * fabricate), so the Offer earned nothing while inviting Google to classify a
 * free calculator as a purchasable product. `isAccessibleForFree` says the same
 * thing — this tool costs nothing — without pretending there is a price.
 */
export default function CalculatorSchema({
  name,
  description,
  applicationCategory = 'FinanceApplication',
  url,
}: CalculatorSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description,
    applicationCategory,
    operatingSystem: 'Web',
    isAccessibleForFree: true,
    url,
    browserRequirements: 'Requires JavaScript',
  };

  return (
    <script
      type="application/ld+json"
      data-calc-schema
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
      }}
    />
  );
}
