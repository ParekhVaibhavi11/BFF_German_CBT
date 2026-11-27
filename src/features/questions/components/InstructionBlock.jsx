import React from 'react';

export function InstructionBlock({ block, GuidanceBannerComponent }) {
  return (
    <div className="question-instruction-block" style={{ margin: '14px 0' }}>
      {block.text && <div className="instruction-box german-instruction">{block.text}</div>}
      {block.guidance && GuidanceBannerComponent && <GuidanceBannerComponent block={block} />}
    </div>
  );
}
