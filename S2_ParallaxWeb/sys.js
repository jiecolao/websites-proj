let treeLeft = document.getElementById("tLeft");
let treeRight = document.getElementById("tRight");

window.addEventListener('scroll', function(){
    let scrollValue = window.scrollY;
    treeLeft.style.left = scrollValue * -0.25 + 'px';
    treeRight.style.right = scrollValue * -0.25 + 'px';
})


//FOR SECTIONS
const observerOne = new IntersectionObserver((entries) => {
    check(entries, "show");
    }
);

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observerOne.observe(el))

//FOR EYES
const observerTwo = new IntersectionObserver((entries) => {
    check(entries, "showE");
})

const hiddenEyeElemets = document.querySelectorAll('.hiddenE');
hiddenEyeElemets.forEach((el) => observerTwo.observe(el))

//FOR PROFILE
const observerThree = new IntersectionObserver((entries) => {
    check(entries, "showP");
})

const hiddenProfElemets = document.querySelectorAll('.hiddenP');
hiddenProfElemets.forEach((el) => observerThree.observe(el))


function check(entries, visibility){
    entries.forEach((entry) => {
        //console.log(entry);
        if (entry.isIntersecting) {
            entry.target.classList.add(visibility);
        } else {
            entry.target.classList.remove(visibility);
        }
        //console.log(entry.target);
    })
}