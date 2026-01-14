// let testimonialsCard = document.querySelector('.testimonial-card') as HTMLDivElement;
// let testimonialsCard1 = document.getElementById('1') as HTMLDivElement;
// let testimonialsCard2 = document.getElementById('2') as HTMLDivElement;
// let testimonialsCard3 = document.getElementById('3') as HTMLDivElement;
// let profilePic = document.querySelector('.profile-pic') as HTMLDivElement;
// let testimonialContent = document.querySelector('.testimonial-content') as HTMLDivElement;
// let text = document.querySelector('.text') as HTMLParagraphElement;
// let author = document.querySelector('.author') as HTMLParagraphElement;

// Grab all cards
const cards = Array.from(document.querySelectorAll('.testimonial-card')) as HTMLDivElement[];

if(!cards.length) throw new Error('No testimonials')

    let index = 0

// slider state
function show(n: number){
    //go too far right?
    if(n >= cards.length){
        index = 0;
    }

    // go too far left?
    else if(n < 0) {
        index = cards.length - 1
    }

    // normal range
    else{
        index = n;
    }

    // show exactly one card
    cards.forEach((card, i) => {
        card.classList.toggle('active', i === index);
    });
}

function autoSlide(){
    show(index); //show current card
    index++;
    setTimeout(autoSlide, 3000)
}

autoSlide();




