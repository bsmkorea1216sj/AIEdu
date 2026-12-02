import React, { useEffect, useState } from 'react'
import { Container, Header, SpaceBetween, Spinner } from '@cloudscape-design/components'
import { MarkdownRenderer } from '@/components/markdown/MarkdownRenderer'
import '@/styles/environment-setup.css'
import '@/styles/info-boxes.css'

// 사전 준비 가이드는 public/content/setup.md 하나로 관리한다
export const EnvironmentSetup: React.FC = () => {
    const [content, setContent] = useState<string | null>(null)

    useEffect(() => {
        fetch(`${import.meta.env.BASE_URL}content/setup.md`)
            .then((r) => r.text())
            .then((t) => setContent(t.replace(/^---[\s\S]*?---\s*/, '')))
            .catch(() => setContent('사전 준비 가이드를 불러오지 못했습니다.'))
    }, [])

    return (
        <SpaceBetween direction="vertical" size="l">
            <Container
                header={
                    <Header variant="h1" description="실습을 시작하기 전에 필요한 계정·프로그램과 실습 키트">
                        ⚙️ 사전 준비 & 실습 키트
                    </Header>
                }
            >
                {content === null ? <Spinner /> : <MarkdownRenderer content={content} />}
            </Container>
        </SpaceBetween>
    )
}
