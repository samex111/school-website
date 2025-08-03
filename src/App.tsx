import About from "./component/About";
import Card from "./component/Card";
import Logo from "./component/Logo";
import  Navbar1  from "./component/Navbar";
import Video from "./component/video";
import Welcome from "./component/Welcome";




export default function App() {

  return (
    <>
    <header className="h-screen text-white bg-primary -z-20">
      <div className="flex mr-8 items-center gap-[50vh]">
      <Logo></Logo>
      <Navbar1></Navbar1>
      </div>
      <Welcome></Welcome>
   </header>
    <main className="h-screen bg-light">
      <About></About>
    </main>



    </>
  )
}