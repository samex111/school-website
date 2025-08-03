interface CardProps{
    width:string;
    hight:string;
    text?:string;
}
export default function Card(props:CardProps){
    return(
        <>
        <div className= 'flex justify-center flex-row'>
           <div className={`w-${props.width} h-${props.hight}`}> 
             {props.text}
           </div>
        </div>
        </>
    )
}