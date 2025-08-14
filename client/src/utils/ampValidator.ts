export interface AMPValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export async function validateAMPEmail(content: string): Promise<AMPValidationResult> {
  // Basic client-side AMP validation
  const errors: string[] = [];
  const warnings: string[] = [];

  // Check for AMP doctype
  if (!content.includes('⚡4email') && !content.includes('amp4email')) {
    errors.push('Missing AMP4EMAIL doctype declaration');
  }

  // Check for required AMP script
  if (!content.includes('https://cdn.ampproject.org/v0.js')) {
    errors.push('Missing required AMP runtime script');
  }

  // Check for AMP boilerplate
  if (!content.includes('amp4email-boilerplate')) {
    errors.push('Missing AMP4EMAIL boilerplate CSS');
  }

  // Check for prohibited elements
  const prohibitedElements = ['script', 'object', 'embed', 'applet'];
  prohibitedElements.forEach(element => {
    if (content.includes(`<${element}`)) {
      errors.push(`Prohibited element found: ${element}`);
    }
  });

  // Check for prohibited attributes
  if (content.includes('javascript:')) {
    errors.push('JavaScript URLs are not allowed in AMP');
  }

  // Check for inline styles vs amp-custom
  const inlineStyleMatches = content.match(/style\s*=\s*["'][^"']*["']/g);
  if (inlineStyleMatches && inlineStyleMatches.length > 10) {
    warnings.push('Consider moving inline styles to amp-custom for better performance');
  }

  // Check CSS size (approximate)
  const ampCustomMatch = content.match(/<style amp-custom>([\s\S]*?)<\/style>/);
  if (ampCustomMatch && ampCustomMatch[1].length > 75000) {
    errors.push('AMP custom CSS exceeds 75KB limit');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
}

export function fixCommonAMPIssues(content: string): string {
  let fixedContent = content;

  // Add AMP doctype if missing
  if (!fixedContent.includes('⚡4email')) {
    fixedContent = fixedContent.replace(
      /<html([^>]*)>/,
      '<html ⚡4email$1>'
    );
  }

  // Add AMP runtime script if missing
  if (!fixedContent.includes('https://cdn.ampproject.org/v0.js')) {
    fixedContent = fixedContent.replace(
      '</head>',
      '    <script async src="https://cdn.ampproject.org/v0.js"></script>\n</head>'
    );
  }

  // Add AMP boilerplate if missing
  if (!fixedContent.includes('amp4email-boilerplate')) {
    fixedContent = fixedContent.replace(
      '</head>',
      '    <style amp4email-boilerplate>body{visibility:hidden}</style>\n</head>'
    );
  }

  // Convert img tags to amp-img
  fixedContent = fixedContent.replace(
    /<img([^>]*?)src="([^"]*)"([^>]*?)>/g,
    '<amp-img$1src="$2"$3 layout="responsive"></amp-img>'
  );

  // Remove prohibited attributes
  fixedContent = fixedContent.replace(/onclick\s*=\s*["'][^"']*["']/g, '');
  fixedContent = fixedContent.replace(/javascript:[^"']*/g, '#');

  return fixedContent;
}
