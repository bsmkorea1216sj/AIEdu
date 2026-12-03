import React, { useState } from 'react';
import Button from '@cloudscape-design/components/button';
import Popover from '@cloudscape-design/components/popover';
import StatusIndicator from '@cloudscape-design/components/status-indicator';
import { copyText } from '@/utils/copyText';

interface CopyButtonProps {
  textToCopy: string;
  ariaLabel?: string;
  variant?: 'icon' | 'inline-icon';
}

// Cloudscape CopyToClipboard 대신 쓰는 복사 버튼: 복사 방식이 막히면 예전 방식으로 재시도하고, 그래도 안 되면 직접 복사하는 법을 알려 준다
export const CopyButton: React.FC<CopyButtonProps> = ({ textToCopy, ariaLabel = '코드 복사', variant = 'icon' }) => {
  const [ok, setOk] = useState<boolean | null>(null);
  return (
    <Popover
      size="small"
      position="top"
      triggerType="custom"
      dismissButton={false}
      content={
        ok === null ? (
          <StatusIndicator type="loading">복사 중</StatusIndicator>
        ) : ok ? (
          <StatusIndicator type="success">복사됨</StatusIndicator>
        ) : (
          <StatusIndicator type="warning">자동 복사가 막혔습니다. 코드를 드래그해 Ctrl+C로 복사하세요</StatusIndicator>
        )
      }
    >
      <Button
        variant={variant}
        iconName="copy"
        ariaLabel={ariaLabel}
        formAction="none"
        onClick={async () => {
          setOk(null);
          setOk(await copyText(textToCopy));
        }}
      />
    </Popover>
  );
};
