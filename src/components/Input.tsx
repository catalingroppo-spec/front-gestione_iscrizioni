import type { FC } from "react"

interface Props {
    id: string
    label: string
    type: string
    value: string
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export const Input:FC<Props> = ({ id, label, type, value, onChange }) => {
    return (
        <div className="flex">
            <label className="p-1" htmlFor={id}>{label}</label>
            <input id={id} type={type} value={value} onChange={onChange} autoComplete="current-password"  className="border rounded p-1"/>
        </div>
    )
}