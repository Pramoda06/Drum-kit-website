for(let i=0;i<document.querySelectorAll(".drum").length;i++)
{
    document.querySelectorAll(".drum")[i].addEventListener("click",function () 
    {
        let button=this.innerHTML;
        makesound(button);
        buttonanimation(button);
    }   
);
}

document.addEventListener("keypress",function(event) {
    makesound(event.key);
    buttonanimation(event.key);
})




function makesound(key)
{
    switch(key)
    {
         case "w": let audio_1=new Audio('./sounds/crash.mp3');
                        audio_1.play();
            break;

            case "a": let audio_2=new Audio('./sounds/kick-bass.mp3');
                        audio_2.play();
            break;

            case "s": let audio_3=new Audio('./sounds/snare.mp3');
                        audio_3.play();
            break;

            case "d": let audio_4=new Audio('./sounds/tom-1.mp3');
                        audio_4.play();
            break;

             case "j": let audio_5=new Audio('./sounds/tom-2.mp3');
                        audio_5.play();
            break;

             case "k": let audio_6=new Audio('./sounds/tom-3.mp3');
                        audio_6.play();
            break;

             case "l": let audio_7=new Audio('./sounds/tom-4.mp3');
                        audio_7.play();
            break;

            default:console.log(button);
    }
}

function buttonanimation(key)
{
    let activeButton=document.querySelector("."+key);
    activeButton.classList.add("pressed");

    setTimeout(function(){
        activeButton.classList.remove("pressed");
    },100);
}