import type { FC } from "react"

interface Props {
    children?: React.ReactNode;
    textColor?: string;
    textMargin?: string | number;
    like?: React.HTMLElementType;
}

export const Text:FC<Props> = ({
    children="Loading...", textColor, textMargin="0",
    like = "p"
}) => {
    
    const Tag = like
    return (
        <Tag style={{margin:textMargin, color:textColor}}>{children}</Tag>
    )
}