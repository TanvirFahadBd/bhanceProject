import Button from "./Button"
import ButtonIcon from "./ButtonIcon"
import cc from "../images/Free Trial.png";
import adobe from "../images/Logo.png";


function Navbar() {
    return (
        <nav className="border-b border-#F5F8FF">
            <div className="conteiner max-w-360 mx-auto my-6">
                <div className="flex gap-[504px] items-center">
                    <div className="leftNav">
                        <div className="flex gap-6 items-center">
                            <div className="imagesNav cursor-pointer">
                                <img src="./Logo.svg" alt="" />
                            </div>
                            <div className="underlines">
                                <ul className="flex gap-2 font-semibold ">
                                    <li>
                                        <a href="#">For You</a>
                                    </li>
                                    <li>
                                        <a href="#">Discover</a>
                                    </li>
                                    <li>
                                        <a href="#">Livestreams</a>
                                    </li>
                                    <li>
                                        <a href="#">Hire</a>
                                    </li>
                                    <li>
                                        <a href="#">Jobs</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="rightNav flex gap-2">
                        <Button Tag='a'primary > sign up</Button>
                        <Button Tag='a'secondry border > sign in</Button>
                        <span className="w-1 h-12 bg-green-600"></span>
                        <ButtonIcon Tab ='Button' > <img src={cc} /> </ButtonIcon>
                        <ButtonIcon Tab ='Button' > <img src={adobe}/> </ButtonIcon>
                        
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
