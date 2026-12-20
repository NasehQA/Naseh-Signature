import React from 'react';

import { SANS } from './arkani/arkani-styles';

export type TemplateCustomMessageBodyProps = {
  text?: string;
};

export const TemplateCustomMessageBody = ({ text }: TemplateCustomMessageBodyProps) => {
  if (!text) {
    return null;
  }

  const normalized = text
    .trim()
    .replace(/\r\n?/g, '\n')
    .replace(/\n\s*\n+/g, '\n\n')
    .replace(/\n{2,}/g, '\n\n');

  const paragraphs = normalized.split('\n\n');

  return paragraphs.map((paragraph, i) => (
    <p
      key={`p-${i}`}
      style={{
        margin: i === 0 ? 0 : '12px 0 0',
        font: `400 16px/1.6 ${SANS}`,
        color: '#3a3438',
        whiteSpace: 'pre-line',
        wordBreak: 'break-word',
      }}
    >
      {paragraph.split('\n').map((line, j) => (
        <React.Fragment key={`line-${i}-${j}`}>
          {j > 0 && <br />}
          {line}
        </React.Fragment>
      ))}
    </p>
  ));
};

export default TemplateCustomMessageBody;
