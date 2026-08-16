/*let image1 = document.getElementById("img1");
let image2 = document.getElementById("img2");
let image3 = document.getElementById("img3");

const styles = window.getComputedStyle(image1);
const styles2 = window.getComputedStyle(image2);
const styles3 = window.getComputedStyle(image3);
const radio_button1 = document.getElementById("rb1");
const radio_button2 = document.getElementById("rb2");
const radio_button3 = document.getElementById("rb3");

*/

const back_arrow = document.getElementById("button_back");
const forward_arrow = document.getElementById("button_forward");


let images = document.querySelectorAll('.slide-images');
let rButtons = document.querySelectorAll('.radio-buttons');
let currentIndex = 0;

const back_arrow_clicked = back_arrow.addEventListener("click", swipe_left);
const forward_arrow_state = forward_arrow.addEventListener("click", swipe_right);


function swipe_left(array){
    if(currentIndex == 0){
        currentIndex = images.length - 1;

    }
    else
        currentIndex -= 1;

    for(let i = 0; i < array.length; i++ ){
       if(i == currentIndex){
        array[currentIndex].classList.add('active');
       }
       else{
        array[currentIndex].classList.add('inactive')
       }

    }
}

    
/*function swipe_left(){
    if(styles.display === "flex"){
        image1.style.display = "none";
        image3.;
        radio_button1.textContent = 'radio_button_unchecked';
        radio_button2.textContent = 'radio_button_unchecked';
        radio_button3.textContent = 'radio_button_checked';
    }
    else if(styles2.display === "flex"){
        image2.style.display = "none";
        image1.style.display = "flex";
        radio_button1.textContent = 'radio_button_checked';
        radio_button2.textContent = 'radio_button_unchecked';
        radio_button3.textContent = 'radio_button_unchecked';
        
    }
    else{
        image3.style.display = "none";
        image2.style.display = "flex";
        radio_button1.textContent = 'radio_button_unchecked';
        radio_button2.textContent = 'radio_button_checked';
        radio_button3.textContent = 'radio_button_unchecked';
        
        
    }

}

function swipe_right(){
    if(styles.display === "flex"){
        image1.style.display = "none";
        image2.style.display = "flex";
        radio_button1.textContent = 'radio_button_unchecked';
        radio_button2.textContent = 'radio_button_checked';
        radio_button3.textContent = 'radio_button_unchecked';
    }
    else if(styles2.display === "flex"){
        image2.style.display = "none";
        image3.style.display = "flex";
        radio_button1.textContent = 'radio_button_unchecked';
        radio_button2.textContent = 'radio_button_unchecked';
        radio_button3.textContent = 'radio_button_checked';
    }
    else{
        image3.style.display = "none";
        image1.style.display = "flex";
        radio_button1.textContent = 'radio_button_checked';
        radio_button2.textContent = 'radio_button_unchecked';
        radio_button3.textContent = 'radio_button_unchecked';
    }
}
*/


