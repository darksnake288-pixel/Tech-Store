import Button from "./components/Button";
import Button_border from "./components/Button_border";

export default function page(){
    return(
        <div className="flex gap-5 items-center justify-center h-screen">
            <Button_border text="Add to Cart"/>
            <Button text="Add to Cart"/>
        </div>
    )
}