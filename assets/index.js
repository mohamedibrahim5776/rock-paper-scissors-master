let image = [];
let paper = 'assets/images/icon-paper.svg';
let scissors = 'assets/images/icon-scissors.svg';
let rock = 'assets/images/icon-rock.svg';
let randomArray = [paper,scissors,rock];
let yourPicked = document.getElementsByClassName( 'yourPicked' )[0];
let housePicked = document.getElementsByClassName( 'housePicked' )[ 0 ];
let step1 = document.querySelector( '.step1' );
let step2 = document.querySelector( '.step2' );
let moveSteps = [ step1, step2 ];
let playAgain = document.querySelector( '.playAgain' );
let lose = document.querySelector( '.lose' );
let draw = document.querySelector( '.draw' );
let win = document.querySelector( '.win' );
let numScore = document.querySelector( '.numScore' );
let rules = document.querySelector( '.rules' );
let wallpaper = document.querySelector( '.wallpaper ' );
let rulesImg = document.querySelector( '.rulesImg ' );
let xmark = document.querySelector( '.fa-square-xmark' );
let counter = 0 ;
let recult = [ lose, draw, win ]; 
[ ...image ] = document.images;
// document.addEventListener
for (let index = 0; index < 3; index++) {
    image.pop()
}
image.shift();
// console.log( image );
image.map( index =>

{
    index.parentElement.addEventListener( 'click', m
    )
    function m ()
    {
        moveSteps.forEach( index =>
        {
            index.classList.add( 'none' );
            step2.classList.remove( 'none' );
        } );  

        let count1 = setInterval( houseP1, 300 );
        let count2 = setInterval( houseP2, 500 );
        let count3 = setInterval( houseP3, 800 );

        setTimeout( function ()
        {
            clearInterval( count1 );
            clearInterval( count2 );
            clearInterval( count3 );
            housePicked.attributes.src.value = randomArray[ Math.floor( Math.random() * 3 ) ];
            playAgain.classList.remove( 'none' );
            // console.log( yourPicked.attributes.src.value )
            // console.log(housePicked.attributes.src.value)
            if (yourPicked.attributes.src.value == housePicked.attributes.src.value ) {
                draw.classList.remove('none')
            }
            if ( yourPicked.attributes.src.value == paper &&
                 housePicked.attributes.src.value == rock
            ) {
                win.classList.remove('none')
                counter++;
            } else if (yourPicked.attributes.src.value == rock &&
                 housePicked.attributes.src.value == scissors ) {
                win.classList.remove('none')
                counter++;
            } else if (yourPicked.attributes.src.value == scissors &&
                 housePicked.attributes.src.value == paper ) {
                win.classList.remove('none')
                counter++;
            }
            if ( yourPicked.attributes.src.value == rock &&
                 housePicked.attributes.src.value == paper
            ) {
                lose.classList.remove('none')
                counter--;
            } else if (yourPicked.attributes.src.value == scissors &&
                 housePicked.attributes.src.value == rock ) {
                lose.classList.remove('none')
                counter--;
            } else if (yourPicked.attributes.src.value == paper &&
                 housePicked.attributes.src.value == scissors ) {
                lose.classList.remove('none')
                counter--;
            }
            numScore.innerHTML = counter;
        },3000 );
        function houseP1 ()
        {
            housePicked.attributes.src.value = paper;
        };
        function houseP2 ()
        {
            housePicked.attributes.src.value = scissors;
        };
        function houseP3 ()
        {
            housePicked.attributes.src.value = rock;
        };
        if ( index.className == "paper" )
        {
            yourPicked.attributes.src.value = paper;
        }
        if ( index.className == "scissors" )
        {
            yourPicked.attributes.src.value = scissors;
        }
        if ( index.className == "rock" )
        {
            yourPicked.attributes.src.value = rock;
        }
    }
} ); 

playAgain.onclick = function () {
    moveSteps.forEach( index =>
    {
        index.classList.add( 'none' );
        step1.classList.remove( 'none' );
    } );   
    recult.forEach( index =>
    {
        index.classList.add( 'none' )
        playAgain.classList.add( 'none' );
    })
};
rules.onclick = function () {
    rulesImg.classList.remove( 'none' );
    wallpaper.classList.remove( 'none' );
}
xmark.onclick = function () {
    rulesImg.classList.add( 'none' );
    wallpaper.classList.add( 'none' );
}