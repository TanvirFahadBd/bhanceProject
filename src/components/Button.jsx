

function Button({ children, primary, secondry,border, Tag = "button", }) {
    return (
        <Tag className={`${primary ? 'bg-primary' : ''} ${secondry ? 'bg-secondry' : ''}
        rounded-full py-2.5 px-5.25 cursor-pointer font-bold ${border ? 'border-2 border-solid border-#F5F8FF' : ''}  ${primary ? 'text-secondry' : 'text-primary'}  `} >
            {children}
        </Tag>
    )
}

export default Button
