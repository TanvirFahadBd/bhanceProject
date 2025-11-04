

function SearchTag({ children, first }) {
  return (
    <div className={`${ first ? 'border-4' : ''}  ${ first ? 'text-white' : ''} 
    ${ first ? 'bg-[#191919]'  : ''} ${ first ? 'px-3'  : ''} ${ first ? 'py-1'  : ''}
    font-bold rounded-full cursor-pointer text-s`}> 
      {children}
    </div>
  )
}

export default SearchTag
