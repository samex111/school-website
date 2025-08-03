import Logo from "./Logo";
import Navbar1 from "./Navbar";
import Welcome from "./Welcome";
export default function Video() {
    return (    
    <div className="relative   ">
        <video className="-z-10 w-[100vw] h-screen  absolute"
        autoPlay
        loop
        muted
        src="video.mp"></video>
       
    </div>
)

}