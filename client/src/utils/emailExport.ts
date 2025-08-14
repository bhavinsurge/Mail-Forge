import { EmailTemplate, EmailComponent } from '@/types/email';

export function exportToHTML(template: EmailTemplate): string {
  const componentsHtml = template.content.map(component => renderComponentToHTML(component)).join('\n');
  
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${template.subject}</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; }
        .email-container { max-width: 600px; margin: 0 auto; background: #ffffff; }
        .email-header { background: #1e293b; color: white; padding: 24px; }
        .email-content { padding: 0; }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="email-header">
            <h1 style="margin: 0; font-size: 18px; font-weight: 600;">${template.subject}</h1>
            <p style="margin: 4px 0 0 0; font-size: 14px; opacity: 0.8;">${template.preheader}</p>
        </div>
        <div class="email-content">
            ${componentsHtml}
        </div>
    </div>
</body>
</html>`.trim();
}

export function exportToAMP(template: EmailTemplate): string {
  const componentsHtml = template.content.map(component => renderComponentToAMP(component)).join('\n');
  
  return `
<!doctype html>
<html ⚡4email>
<head>
    <meta charset="utf-8">
    <script async src="https://cdn.ampproject.org/v0.js"></script>
    <style amp4email-boilerplate>body{visibility:hidden}</style>
    <style amp-custom>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; }
        .email-container { max-width: 600px; margin: 0 auto; background: #ffffff; }
        .email-header { background: #1e293b; color: white; padding: 24px; }
        .email-content { padding: 0; }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="email-header">
            <h1>${template.subject}</h1>
            <p>${template.preheader}</p>
        </div>
        <div class="email-content">
            ${componentsHtml}
        </div>
    </div>
</body>
</html>`.trim();
}

export function exportToPlainText(template: EmailTemplate): string {
  let text = `${template.subject}\n${'='.repeat(template.subject.length)}\n\n`;
  text += `${template.preheader}\n\n`;
  
  template.content.forEach(component => {
    text += renderComponentToText(component) + '\n\n';
  });
  
  return text.trim();
}

function renderComponentToHTML(component: EmailComponent): string {
  const { type, props } = component;
  
  switch (type) {
    case 'text':
      return `<div style="padding: 16px; font-size: ${props.fontSize || '16px'}; color: ${props.color || '#000000'};">${props.content || ''}</div>`;
    
    case 'image':
      if (!props.src) return '<div style="padding: 16px; text-align: center; color: #64748b;">Image placeholder</div>';
      return `<div style="padding: 16px;"><img src="${props.src}" alt="${props.alt || ''}" style="max-width: 100%; height: auto;" /></div>`;
    
    case 'button':
      return `
        <div style="padding: 16px; text-align: center;">
          <a href="${props.url || '#'}" style="
            background-color: ${props.backgroundColor || '#2563EB'};
            color: ${props.color || '#ffffff'};
            padding: 12px 24px;
            text-decoration: none;
            border-radius: 6px;
            display: inline-block;
            font-weight: 500;
          ">${props.text || 'Click here'}</a>
        </div>`;
    
    case 'spacer':
      return `<div style="height: ${props.height || '20px'};"></div>`;
    
    case 'divider':
      return `<div style="padding: 0 16px; margin: ${props.margin || '20px 0'};"><hr style="border: none; border-top: ${props.thickness || '1px'} solid ${props.color || '#e2e8f0'};" /></div>`;
    
    case 'social':
      const platforms = props.platforms || ['facebook', 'twitter', 'instagram'];
      const socialLinks = platforms.map((platform: string) => {
        const colors = {
          facebook: '#1877F2',
          twitter: '#1DA1F2',
          instagram: '#E4405F',
          linkedin: '#0A66C2'
        };
        return `<a href="#" style="display: inline-block; width: 40px; height: 40px; background: ${colors[platform as keyof typeof colors] || '#333'}; border-radius: 50%; text-align: center; line-height: 40px; color: white; text-decoration: none; margin: 0 5px;">${platform.charAt(0).toUpperCase()}</a>`;
      }).join('');
      return `<div style="padding: 16px; text-align: center;">${socialLinks}</div>`;
    
    default:
      return `<div style="padding: 16px; background: #f1f5f9; color: #64748b; text-align: center;">Component: ${type}</div>`;
  }
}

function renderComponentToAMP(component: EmailComponent): string {
  const { type, props } = component;
  
  switch (type) {
    case 'amp-accordion':
      const items = props.items || [];
      const accordionItems = items.map((item: any, index: number) => `
        <section>
          <h3>${item.title}</h3>
          <div>
            <p>${item.content}</p>
          </div>
        </section>
      `).join('');
      return `<amp-accordion>${accordionItems}</amp-accordion>`;
    
    case 'amp-form':
      const fields = props.fields || [];
      const formFields = fields.map((field: any) => `
        <div>
          <label for="${field.name}">${field.label}</label>
          <input type="${field.type}" name="${field.name}" ${field.required ? 'required' : ''}>
        </div>
      `).join('');
      return `<form method="post" action="/api/submit">${formFields}<input type="submit" value="${props.submitText || 'Submit'}"></form>`;
    
    default:
      return renderComponentToHTML(component);
  }
}

function renderComponentToText(component: EmailComponent): string {
  const { type, props } = component;
  
  switch (type) {
    case 'text':
      return props.content || '';
    case 'image':
      return `[Image: ${props.alt || 'Image'}]`;
    case 'button':
      return `[Button: ${props.text || 'Click here'}] (${props.url || '#'})`;
    case 'spacer':
      return '\n';
    case 'divider':
      return '---';
    case 'social':
      const platforms = props.platforms || [];
      return `[Social Links: ${platforms.join(', ')}]`;
    default:
      return `[${type} component]`;
  }
}
