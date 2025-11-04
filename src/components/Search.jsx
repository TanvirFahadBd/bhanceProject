import AddingImage from "./AddingImage";
import SearchTag from "./SearchTag"
import color from "../images/color.png";
import arrow from "../images/downArrow.png";


function Search() {
    return (
        <form className="p-6.5 border-b-1">
            <div className="conteiner max-w-348 mx-auto w-fit" >
                <div className="flexForSr flex items-center  ">
                    <div className="inputermal">
                        <input className="my-6 rounded-tl-full rounded-bl-full border-2 w-204 h-12.5 border-borderGray p-4 
                            placeholder:font-bold
                            
                            placeholder:leading-[27px]
                            placeholder-[#000000] outline-none bg-[#493c3c17]" placeholder="Search the creative world at work" type="search" />
                    </div>
                    <div className="searchTags flex items-center justify-around gap-2 border-2 w-204 h-12.5 rounded-br-full rounded-tr-full border-borderGray bg-white">
                        <SearchTag first padding>Projects</SearchTag>
                        <SearchTag >Images</SearchTag>
                        <SearchTag >Prototypes</SearchTag>
                        <SearchTag >Streams</SearchTag>
                        <SearchTag >People</SearchTag>
                        <SearchTag >Moodboards</SearchTag>
                    </div>
                </div>
                <div className="addingImages flex gap-2">
                    <AddingImage>
                       <img src={color}/>
                       <h1>color</h1>
                       <img src={arrow}/>
                    </AddingImage>
                     <AddingImage>
                       <img src={color}/>
                       <h1>color</h1>
                       <img src={arrow}/>
                    </AddingImage> 
                    <AddingImage>
                       <img src={color}/>
                       <h1>color</h1>
                       <img src={arrow}/>
                    </AddingImage>
                    <AddingImage>
                       <img src={color}/>
                       <h1>color</h1>
                       <img src={arrow}/>
                    </AddingImage>
                    <AddingImage>
                       <img src={color}/>
                       <h1>color</h1>
                       <img src={arrow}/>
                    </AddingImage>
                    <AddingImage pura>
                       <img src={color}/>
                       <h1>color</h1>
                       <img src={arrow}/>
                    </AddingImage>
                    <AddingImage>
                       <img src={color}/>
                       <h1>color</h1>
                       <img src={arrow}/>
                    </AddingImage>
                </div>
            </div>
        </form>
    )
}

export default Search
