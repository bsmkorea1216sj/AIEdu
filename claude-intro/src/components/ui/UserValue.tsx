import React from 'react'
import { CopyButton } from '@/components/ui/CopyButton'
import '@/styles/user-value.css'

interface UserValueProps {
    children: React.ReactNode
    className?: string
    copyable?: boolean
}

export const UserValue: React.FC<UserValueProps> = ({
    children,
    copyable = true,
}) => {
    const textValue = typeof children === 'string'
        ? children.replace(/\s+/g, ' ').trim()
        : String(children).replace(/\s+/g, ' ').trim()

    return (
        <span className="user-value-wrapper">
            {copyable && (
                <span className="user-value-copy-button">
                    <CopyButton ariaLabel={`${textValue} 복사`} textToCopy={textValue} />
                </span>
            )}
            <code className="user-value-code">
                {textValue}
            </code>
        </span>
    )
}

export default UserValue
