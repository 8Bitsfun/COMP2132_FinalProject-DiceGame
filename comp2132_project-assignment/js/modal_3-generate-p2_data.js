import { validatedData} from "./modal_2-collect-p1_data.js";

const opponents = [
    "images/avatars/avatar_1.png",
    "images/avatars/avatar_2.png",
    "images/avatars/avatar_3.png",
    "images/avatars/avatar_4.png",
    "images/avatars/avatar_5.png",
    "images/avatars/avatar_6.png",
    "images/avatars/avatar_7.png",
    "images/avatars/avatar_8.png",
    "images/avatars/avatar_9.png"
];

// UPDATE 1:
// - Go the random function work, to print out a random number on
//   to the screen on button click.
//
// let min = 1;
// let max = 9;
// function randomizeOpponent() {
//     return Math.floor(Math.random() * (max - min)) + min;
// }
//
// $("#btn-randomizeOpponent").on("click", function() {
//     console.log(randomizeOpponent());
// })
//
// // console.log(randomizeOpponent());

// UPDATE 2:
// - Now to return the path to the avatar image of the randomized array.
//
// let min = 1;
// let max = 9;
//
// function randomizeOpponent() {
//     return Math.floor(Math.random() * (max - min)) + min;
// }
//
// let previous = "";
// let current = "";
//
// function changeImage() {
//     // TODO: Fix odd repeat image delay::
//     // - When this is running, there is an unexpected pause when it randomizes the  images.
//     //   I think this is happening because the previous randomized number is the same as
//     //   the current number, so it makes the image appear to and is displayed longer
//     //   than expected.
//     // - For now I will have to table this and come back at a later time to fix this issue.
//     while (previous === current) {
//         current = randomizeOpponent()
//     }
//     previous = current;
//     let index = current;
//
//     $("#right_modal_3 img").attr("src", opponents[index - 1]);
// }
//
// function randomizeSetTimeoutTimer() {
//     let  randomized_timeOut= Math.floor(Math.random() * 3 + 1) * 1000;
//     console.log(randomized_timeOut);
//
//     return randomized_timeOut;
// }
//
// $("#btn-randomizeOpponent").on("click", function() {
//     $(this).prop("disabled", true);
//     // console.log(randomizeOpponent());
//     // console.log(opponents[randomizeOpponent() - 1]);
//
//     //$("#right_modal_3 img").attr("src", opponents[randomizeOpponent() - 1]);
//     let interval = setInterval(changeImage, 100);
//
//     let timeout = setTimeout(() => {
//         clearInterval(interval);
//     }, randomizeSetTimeoutTimer());
//
// })
//
// // console.log(randomizeOpponent());

// UPDATE 3:
// - Got the randomizeOpponent to work.
// - Moved the logic into its own function as I also need to randomize opponents dice color.
//
// let generatedOppImage = "";
// let generatedOppName = "";
// function randomize(min, max) {
//     return Math.floor(Math.random() * (max - min)) + min;
// }
//
// let previousImage_index = 0;
// let currentImage_index = 0;
//
// function changeImage() {
//     // TODO: Fix odd repeat image delay::
//     // - When this is running, there is an unexpected pause when it randomizes the  images.
//     //   I think this is happening because the previous randomized number is the same as
//     //   the current number, so it makes the image appear to and is displayed longer
//     //   than expected.
//     // - For now I will have to table this and come back at a later time to fix this issue.
//     while (previousImage_index === currentImage_index) {
//         currentImage_index = randomize(0, 7);
//     }
//     previousImage_index = currentImage_index;
//     let index = currentImage_index;
//     console.log(index);
//
//     $("#right_modal_3 img").attr("src", opponents[index]);
//     // - Does print to console here.
//     // console.log(opponents[index - 1]);
//     generatedOppImage = opponents[index];
// }
//
// function randomizeSetTimeoutTimer() {
//     let randomized_timeOut;
//     randomized_timeOut = randomize(1, 3) * 1000;
//     // console.log(randomized_timeOut);
//     return randomized_timeOut;
// }
//
// $("#btn-randomizeOpponent").on("click", function() {
//     $(this).prop("disabled", true);
//     // console.log(randomizeOpponent());
//     // console.log(opponents[randomizeOpponent() - 1]);
//     //$("#right_modal_3 img").attr("src", opponents[randomizeOpponent() - 1]);
//     // let interval = setInterval(changeImage, 100);
//     //
//     // let timeout = setTimeout(() => {
//     //     clearInterval(interval);
//     // }, randomizeSetTimeoutTimer());
//     // randomizeOpponentName();
//     // randomizeOpponentAvatar();
//
//     // - Does not print to console, prints empty string.
//     // console.log(generatedOppImage);
//
//     randomizeOpponent(fadeIn_callback);
//     $(this).hide();
//     // $('.start_game').show();
//
//
// })
//
// // DOES NOT WORK as INTENDED::
// // function randomizeOpponent(callback) {
// //     randomizeOpponentName();
// //     randomizeOpponentAvatar();
// //
// //     callback();
// // }
//
// // UPDATE 4:
// //
// // PROBLEM: [Fixed]
// // - Fade in seems to count concurrently with the other functions,
// // - It should do this after the first two random functions above
// //   finish executing.
// // - See the updated functions that include the Promise objects.
// // FIXED:
// // - Promises are used to handle things like:
// //   1. Waiting for a timer to finish
// //   2. Waiting for an animation to complete
// //   3. Waiting for  an image to load.
// // - I enclosed both the randomizeOpponentName() and randomizeOpponentAvatar()
// //   in the Promise object to execute those in sequence first,
// //   then after which then and only then the callback to the fadeIn() will
// //   do its thing.
// //
// // References:
// // 1. https://www.tabnine.com/academy/javascript/how-to-use-jquery-promise/
// // 2. https://coderscratchpad.com/working-with-jquery-deferred-objects-and-promises/
// // 3. https://codetofun.com/jquery/promise/
// // 4. https://api.jquery.com/deferred.promise/
// // 5. https://learnjavascript.co.uk/jq/reference/objects/promise.html
// // 6. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then
// function randomizeOpponent(callback) {
//     Promise.all([
//         randomizeOpponentName(),
//         randomizeOpponentAvatar()
//     ]).then(() => {
//         callback();
//         setTimeout( () => {
//             $('.start_game').show();
//         }, 1000);
//
//     });
// }
//
// function fadeIn_callback( ) {
//     $(".versus-absolute img").fadeIn("slow");
// }
//
// const opponentNames = [
//     "Avery", "Rowan", "Jordan", "Taylor",
//     "Quinn", "Riley", "Morgan", "Skyler",
//     "Reese", "Sage",  "Ellis",  "Phoenix",
//     "Casey", "Emery", "Blake",  "Cameron",
//     "Alex",  "Devon", "Finley", "Hayden"
// ];
//
// let previousName_index = 0;
// let currentName_index = 0;
// function changeName() {
//     while (currentName_index === previousName_index) {
//         currentName_index = randomize(0, 19);
//     }
//
//     previousName_index = currentName_index;
//     $("#generated-p2_name").text(opponentNames[currentName_index]);
//     generatedOppName = opponentNames[currentName_index];
// }
//
// // function randomizeOpponentName() {
// //     let interval = setInterval(changeName, 100);
// //     let timeout = setTimeout(() => {
// //         clearInterval(interval);
// //     }, randomizeSetTimeoutTimer());
// // }
//
// function randomizeOpponentName() {
//     return new Promise(resolve => {
//         let interval = setInterval(changeName, 100);
//         let timeout = setTimeout(() => {
//             clearInterval(interval);
//             resolve();
//         }, randomizeSetTimeoutTimer());
//     })
// }
//
//
// // function randomizeOpponentAvatar() {
// //     let interval = setInterval(changeImage, 100);
// //
// //     let timeout = setTimeout(() => {
// //         clearInterval(interval);
// //         // - Prints to console here. WHY does it work here only!!!!
// //         // console.log(generatedOppImage);
// //
// //     }, randomizeSetTimeoutTimer());
// //
// //     // - Does not print to console here either.
// //     //console.log(generatedOppImage);
// // }
// // // console.log(randomizeOpponent());
//
// function randomizeOpponentAvatar() {
//     return new Promise(resolve => {
//         let interval = setInterval(changeImage, 100);
//
//         let timeout = setTimeout(() => {
//             clearInterval(interval);
//             // - Prints to console here. WHY does it work here only!!!!
//             // console.log(generatedOppImage);
//             resolve();
//         }, randomizeSetTimeoutTimer());
//     });
//
//     // - Does not print to console here either.
//     //console.log(generatedOppImage);
// }
// // console.log(randomizeOpponent());
//
// function randomizeOpponentDice_color() {
//
// }
//
// // Does not work!!!
// // $(document).ready(function() {
// //     $("#validated-p1_name").text(validatedData._playerName);
// // })
//
//
// // - This exports it to the 'modal_carousel.js' file to process.
// // - When the user clicks the right arrow to trigger the click event,
// //   the two functions below will execute and display the data to DOM
// //   accordingly.
// // -
// export function updatePlayer1_Name() {
//     $("#validated-p1_name").text(validatedData._playerName);
// }
//
// export function updatePlayer1_Avatar() {
//     $("#validated-p1_avatar").attr("src", validatedData._avatarPath);
// }

// UPDATE 5:
//
let generatedOppImage = "";
let generatedOppName = "";
export function randomize(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

let previousImage_index = 0;
let currentImage_index = 0;

function changeImage() {
    // TODO: Fix odd repeat image delay::
    // - When this is running, there is an unexpected pause when it randomizes the  images.
    //   I think this is happening because the previous randomized number is the same as
    //   the current number, so it makes the image appear to and is displayed longer
    //   than expected.
    // - For now I will have to table this and come back at a later time to fix this issue.

    // console.log("out " + validatedData._avatarPath);
    while ((previousImage_index === currentImage_index)
            || (validatedData._avatarPath === opponents[currentImage_index])
        ) {
        // console.log(opponents[currentImage_index]);
        currentImage_index = randomize(0, 8);
    }

    previousImage_index = currentImage_index;
    let index = currentImage_index;
    // console.log(index);

    $("#right_modal_3 img").attr("src", opponents[index]);
    // - Does print to console here.
    // console.log(opponents[index - 1]);
    generatedOppImage = opponents[index];
    generatedData._opponentAvatar_path = generatedOppImage;
}

function randomizeSetTimeoutTimer() {
    let randomized_timeOut;
    randomized_timeOut = randomize(1, 3) * 1000;
    // console.log(randomized_timeOut);
    return randomized_timeOut;
}

$("#btn-randomizeOpponent").on("click", function() {
    $(this).prop("disabled", true);
    // console.log(randomizeOpponent());
    // console.log(opponents[randomizeOpponent() - 1]);
    //$("#right_modal_3 img").attr("src", opponents[randomizeOpponent() - 1]);
    // let interval = setInterval(changeImage, 100);
    //
    // let timeout = setTimeout(() => {
    //     clearInterval(interval);
    // }, randomizeSetTimeoutTimer());
    // randomizeOpponentName();
    // randomizeOpponentAvatar();

    // - Does not print to console, prints empty string.
    // console.log(generatedOppImage);

    randomizeOpponent(fadeIn_callback);
    randomizeOpponentDice_color()
    $(this).hide();
    // $('.start_game').show();
})

// DOES NOT WORK as INTENDED::
// function randomizeOpponent(callback) {
//     randomizeOpponentName();
//     randomizeOpponentAvatar();
//
//     callback();
// }

// UPDATE 4:
//
// PROBLEM: [Fixed]
// - Fade in seems to count concurrently with the other functions,
// - It should do this after the first two random functions above
//   finish executing.
// - See the updated functions that include the Promise objects.
// FIXED:
// - Promises are used to handle things like:
//   1. Waiting for a timer to finish
//   2. Waiting for an animation to complete
//   3. Waiting for  an image to load.
// - I enclosed both the randomizeOpponentName() and randomizeOpponentAvatar()
//   in the Promise object to execute those in sequence first,
//   then after which then and only then the callback to the fadeIn() will
//   do its thing.
//
// References:
// 1. https://www.tabnine.com/academy/javascript/how-to-use-jquery-promise/
// 2. https://coderscratchpad.com/working-with-jquery-deferred-objects-and-promises/
// 3. https://codetofun.com/jquery/promise/
// 4. https://api.jquery.com/deferred.promise/
// 5. https://learnjavascript.co.uk/jq/reference/objects/promise.html
// 6. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then
function randomizeOpponent(callback) {
    Promise.all([
        randomizeOpponentName(),
        randomizeOpponentAvatar(),
    ]).then(() => {
        callback();
        setTimeout( () => {
            $('.start_game').show();
        }, 1000);
    });
}

function fadeIn_callback( ) {
    $(".versus-absolute img").fadeIn("slow");
}

const opponentNames = [
    "Avery", "Rowan", "Jordan", "Taylor",
    "Quinn", "Riley", "Morgan", "Skyler",
    "Reese", "Sage",  "Ellis",  "Phoenix",
    "Casey", "Emery", "Blake",  "Cameron",
    "Alex",  "Devon", "Finley", "Hayden"
];

let previousName_index = 0;
let currentName_index = 0;
function changeName() {
    while (currentName_index === previousName_index) {
        currentName_index = randomize(0, 19);
    }

    previousName_index = currentName_index;
    $("#generated-p2_name").text(opponentNames[currentName_index]);
    generatedOppName = opponentNames[currentName_index];
    generatedData._opponentName = generatedOppName;
}

// function randomizeOpponentName() {
//     let interval = setInterval(changeName, 100);
//     let timeout = setTimeout(() => {
//         clearInterval(interval);
//     }, randomizeSetTimeoutTimer());
// }

function randomizeOpponentName() {
    return new Promise(resolve => {
        let interval = setInterval(changeName, 100);
        let timeout = setTimeout(() => {
            clearInterval(interval);
            resolve();
        }, randomizeSetTimeoutTimer());
    })
}

// function randomizeOpponentAvatar() {
//     let interval = setInterval(changeImage, 100);
//
//     let timeout = setTimeout(() => {
//         clearInterval(interval);
//         // - Prints to console here. WHY does it work here only!!!!
//         // console.log(generatedOppImage);
//
//     }, randomizeSetTimeoutTimer());
//
//     // - Does not print to console here either.
//     //console.log(generatedOppImage);
// }
// // console.log(randomizeOpponent());

function randomizeOpponentAvatar() {
    return new Promise(resolve => {
        let interval = setInterval(changeImage, 100);

        let timeout = setTimeout(() => {
            clearInterval(interval);
            // - Prints to console here. WHY does it work here only!!!!
            // console.log(generatedOppImage);
            resolve();
        }, randomizeSetTimeoutTimer());
    });

    // - Does not print to console here either.
    //console.log(generatedOppImage);
}
// console.log(randomizeOpponent());

let opponentDiceColor = "";
function randomizeOpponentDice_color() {
    const dice_colors= [
        "black",
        "candy",
        "fire",
        "forest",
        "gordon",
        "ice"
    ];

    opponentDiceColor = dice_colors[randomize(0, 5)];
    while(validatedData._diceColor === opponentDiceColor) {
        opponentDiceColor = dice_colors[randomize(0, 5)];
    }
    generatedData._opponentDiceColor = opponentDiceColor;
}

// Does not work!!!
// $(document).ready(function() {
//     $("#validated-p1_name").text(validatedData._playerName);
// })


// - This exports it to the 'modal_carousel.js' file to process.
// - When the user clicks the right arrow to trigger the click event,
//   the two functions below will execute and display the data to DOM
//   accordingly.
// -
export function updatePlayer1_Name() {
    $("#validated-p1_name").text(validatedData._playerName);
}

export function updatePlayer1_Avatar() {
    $("#validated-p1_avatar").attr("src", validatedData._avatarPath);
}

// Exports to the GameManager.js file for game logic setup.
export const generatedData = {
    _opponentName: "",
    _opponentAvatar_path: "",
    _opponentDiceColor: "",
}