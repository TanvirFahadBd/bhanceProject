
function AddingImage({children,pura}) {
  return (
   <section className>
      <div className={`color flex  gap-3 w-25
       bg-secondry justify-center
       items-center
      px-5 py-2 font-bold rounded-[4px] 
      border-2 border-borderGray
      max-w-40.25 ${pura ? 'w-[200px]' : ''} `}>
        {children}
      </div>
   </section>
  )
}

export default AddingImage
