import Card from "./Card";

export default function About(){
    return(
        <>
        <div className="flex mx-[15vw] pt-[10vh] ">
        <h1 className="text-4xl w-1/2">
            <div>About</div>
            <div>New Sanskar Academy</div>
        </h1>
        <div className="w-1/2">
        <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Unde, tempore.
        </p>
        <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Distinctio, dolor odit! Blanditiis necessitatibus aut fuga deleniti dolor temporibus vero autem recusandae illo, expedita consequatur numquam nisi ratione, dolore ipsa! Tempora.
        </p>
        </div>
        </div>

        <div>
        <Card width="15vw" hight="20vh" text="loredvjf vd jjd  jf bfdj jldj li dj li fb j dj df kih jb ;fd :"></Card>
        <Card width="15vw" hight="20vh" text="loredvjf vd jjd  jf bfdj jldj li dj li fb j dj df kih jb ;fd :"></Card>
        <Card width="15vw" hight="20vh" text="loredvjf vd jjd  jf bfdj jldj li dj li fb j dj df kih jb ;fd :"></Card>
        <Card width="15vw" hight="20vh" text="loredvjf vd jjd  jf bfdj jldj li dj li fb j dj df kih jb ;fd :"></Card>
        <Card width="15vw" hight="20vh" text="loredvjf vd jjd  jf bfdj jldj li dj li fb j dj df kih jb ;fd :"></Card>
        </div>
        </>
    )
}