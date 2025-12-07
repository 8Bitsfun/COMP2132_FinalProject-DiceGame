
//import { Player } from './Player.js'

// UPDATE 1: Submit Button::
// - Need to disable the default behavior of the submit button in preparations
//   for the latter steps ahead.
//
// $(".form_submit-btn").on("click", function(e) {
//     e.preventDefault();
// })

// UPDATE 2: Submit Button::
// - Before the user/player can continue with the next section of the game,
//   they must fill out the Player Registration form first,
//   which includes:
//      1. Entering their Player Name,
//      2. Selecting their chosen Avatar,
//      3. Selecting their game piece Dice.
// - All three are required before moving on, therefore the 'Submit Registration'
//   is initially disabled by default until all requirements are fulfilled
//   only then will the submit button be clickable.
// Disabled Button:
// - Initially I had the button enabled in the HTML index.html file, but it is
//   now or will be disabled.

// UPDATE 3: Submit Button, Validate Player Name input::
// - Firstly, I need to validate Player Name for valid characters otherwise
//   alert user of errors.
//
// const regexName = /^[A-Za-z]{1,30}$/
// const regexLeadingTrailingSpace = /^\S(?:.*\S)?$/
// const regexNoSpacesAnywhere = /^[^\s]+$/
// const regexLettersOnly = /^[A-Za-z]+$/
// const regexLength = /^.{5,30}$/
//
// let isNameValid = true;
// let hasTrailingLeadingSpace = false;
// let hasSpacesContainedWithin = false;
// let hasLettersOnly = true;
// let hasCorrectLength = true;
//
// $(document).ready(function() {
//     // printToConsole();
//     $(".form_submit-btn").on("click", function(e) {
//         e.preventDefault();
//         // Why is it still '.val()' when there is not value property in the HTML index.html code?
//
//         console.clear();
//         { // Individually checks for each part of the name and validates accordingly.
//             const name = $("#player_1-name").val();
//             // console.log(name);
//
//             if (regexLeadingTrailingSpace.test(name) === false) {
//                 console.log("Error: name cannot contain leading or trailing space characters.");
//                 // return (hasTrailingLeadingSpace = true);
//                 hasTrailingLeadingSpace = true;
//             }
//
//             if (regexNoSpacesAnywhere.test(name) === false) {
//                 console.log("Error: spaces cannot be contained within name.");
//                 // return +
//                 //     (isNameValid = false);
//                 // return (hasSpacesContainedWithin = true);
//                 hasSpacesContainedWithin = true
//             }
//
//             if (regexLettersOnly.test(name) === false) {
//                 console.log("Error: name cannot contain non-letters.");
//                 // return +
//                 //     (isNameValid = false);
//                 // return (hasLettersOnly = false);
//                 hasLettersOnly = false;
//             }
//
//             if (regexLength.test(name) === false) {
//                 console.log("Error: name can only be between 5 and 30 characters in length.");
//                 // return +
//                 //     (isNameValid = false);
//                 // return (hasCorrectLength = false);
//                 hasCorrectLength = false;
//             }
//         }
//     })
// })

// function printToConsole() {
//     console.log("here");
// }

// UPDATE 4: Submit Button; Name Validation::
// - Moved the name validation to its own function.
// - UPDATE 4.1:
//   - After finishing up the logic for the displayAvatarName() and displayDiceName() functions
//     in the 'modal_2_legend-hover_checked.js' file, I am ready to move to validating the user's
//     Player Registration data in hopes to create the Player object on submit.
//
// let isNameValid = true;
// $(document).ready(function() {
//     // printToConsole();
//     $(".form_submit-btn").on("click", function(e) {
//         e.preventDefault();
//         isNameValid = validateNameInput();
//     })
// })
//
// function validateNameInput() {
//     // const regexName = /^[A-Za-z]{1,30}$/
//     const regexLeadingTrailingSpace = /^\S(?:.*\S)?$/
//     const regexNoSpacesAnywhere = /^[^\s]+$/
//     const regexLettersOnly = /^[A-Za-z]+$/
//     const regexLength = /^.{5,30}$/
//
//     // let isNameValid = true;
//     let hasTrailingLeadingSpace = false;
//     let hasSpacesContainedWithin = false;
//     let hasLettersOnly = true;
//     let hasCorrectLength = true
//
//     console.clear();
//     // Individually checks for each part of the name and validates accordingly.
//     const name = $("#player_1-name").val();
//
//         if (name.length === 0) {
//             console.log("Error: name field cannot be empty.");
//             return false;
//         }
//         // console.log(name);
//         if (regexLeadingTrailingSpace.test(name) === false) {
//             console.log("Error: name cannot contain leading or trailing space characters.");
//             // return (hasTrailingLeadingSpace = true);
//             hasTrailingLeadingSpace = true;
//         }
//
//         if (regexNoSpacesAnywhere.test(name) === false) {
//             console.log("Error: spaces cannot be contained within name.");
//             // return +
//             //     (isNameValid = false);
//             // return (hasSpacesContainedWithin = true);
//             hasSpacesContainedWithin = true;
//         }
//
//         if (regexLettersOnly.test(name) === false) {
//             console.log("Error: name cannot contain non-letters.");
//             // return +
//             //     (isNameValid = false);
//             // return (hasLettersOnly = false);
//             hasLettersOnly = false;
//         }
//
//         if (regexLength.test(name) === false) {
//             console.log("Error: name can only be between 5 and 30 characters in length.");
//             // return +
//             //     (isNameValid = false);
//             // return (hasCorrectLength = false);
//             hasCorrectLength = false;
//         }
//
//     if (
//         (hasTrailingLeadingSpace === true) &&
//         (hasSpacesContainedWithin === true) &&
//         (hasLettersOnly === false) &&
//         (hasCorrectLength === false)) {
//
//         return false;
//     }
// }

// UPDATE 5:
// References:
// 1. https://www.geeksforgeeks.org/javascript/how-to-share-code-between-files-in-javascript/
// 2. https://www.geeksforgeeks.org/javascript/how-to-access-variables-from-another-file-using-javascript/
// 3. 
//
// - Adding/added Player Registration validations on submit.
// - UPDATE 5.1:
//   - Added an array that stores all the error messages for the validateNameInput() function.
//   - This will be used to display all the errors on the screen for the user to see upon submit.
//   UPDATE 5.2:
//   - I finally got the Player Registration working, all the validations for each of the fields
//     are working as expected.
//   - The next task is to instantiate the Player class to great the object on submit.
//
// let isNameValid = true;
// let isAvatarSelected = true;
// let isDiceSelected = true;
// let errorMessages = []
//
// let validatedPlayerName = "";
// let validatedAvatar_getPath = "";
// let validatedDice_getColor = "";
// let player_1 = null;
//
// $(document).ready(function() {
//     // printToConsole();
//     $(".form_submit-btn").on("click", function(e) {
//         e.preventDefault();
//
//         validatePlayerRegistration();
//     })
// })
//
// function validatePlayerRegistration() {
//     errorMessages.length = 0;
//     $(".error_messages ul").empty();
//
//     isNameValid = validateNameInput()
//     isAvatarSelected = validateAvatarSelection();
//     isDiceSelected = validateDiceSelection();
//     displayErrors();
// }
//
//
// // - I have used for debugging purposes the console.logs to print error messages
// //   to the screen, now I will display those messages in the html to warn users
// //   of submission errors for a better user-friendly experience.
// // -
// function validateNameInput() {
//
//     // const regexName = /^[A-Za-z]{1,30}$/
//     const regexLeadingTrailingSpace = /^\S(?:.*\S)?$/
//     const regexNoSpacesAnywhere = /^[^\s]+$/
//     const regexLettersOnly = /^[A-Za-z]+$/
//     const regexLength = /^.{5,30}$/
//
//     // let isNameValid = true;
//     let hasNoTrailingLeadingSpace = true;
//     let hasNoSpacesContainedWithin = true;
//     let hasLettersOnly = true;
//     let hasCorrectLength = true;
//
//     console.clear();
//     // Individually checks for each part of the name and validates accordingly.
//     const name = $("#player_1-name").val();
//
//         if (name.length === 0) {
//             // console.log("Error: name field cannot be empty.");
//             errorMessages.push(`<span style=color:red;><b>Error</b></span>: Name field cannot be empty.`);
//             return false;
//         }
//         // console.log(name);
//         if (regexLeadingTrailingSpace.test(name) === false) {
//             // console.log("Error: name cannot contain leading or trailing space characters.");
//             errorMessages.push(`<span style=color:red;><b>Error</b></span>: Name cannot contain leading/trailing space characters.`);
//             // return (hasNoTrailingLeadingSpace = true);
//             hasNoTrailingLeadingSpace = false;
//         }
//
//         if (regexNoSpacesAnywhere.test(name) === false) {
//             // console.log("Error: spaces cannot be contained within name.");
//             errorMessages.push(`<span style=color:red;><b>Error</b></span>: Spaces cannot be contained within Name.`);
//             // return +
//             //     (isNameValid = false);
//             // return (hasNoSpacesContainedWithin = true);
//             hasNoSpacesContainedWithin = false;
//         }
//
//         if (regexLettersOnly.test(name) === false) {
//             // console.log("Error: name cannot contain non-letters.");
//             errorMessages.push(`<span style=color:red;><b>Error</b></span>: Name cannot contain non-letters.`);
//             // return +
//             //     (isNameValid = false);
//             // return (hasLettersOnly = false);
//             hasLettersOnly = false;
//         }
//
//         if (regexLength.test(name) === false) {
//             // console.log("Error: name can only be between 5 and 30 characters in length.");
//             errorMessages.push(`<span style=color:red;><b>Error</b></span>: Name can only be between 5 and 30 characters in length.`);
//             // return +
//             //     (isNameValid = false);
//             // return (hasCorrectLength = false);
//             hasCorrectLength = false;
//         }
//
//     if (
//         (hasNoTrailingLeadingSpace === false) ||
//         (hasNoSpacesContainedWithin === false) ||
//         (hasLettersOnly === false) ||
//         (hasCorrectLength === false)) {
//
//         return false;
//     } else {
//         validatedPlayerName = name;
//         return true;
//     }
// }
//
//
// function validateAvatarSelection() {
//     if ($("#avatar_input-selections input[type=radio]:checked").length === 0) {
//         errorMessages.push(`<span style=color:red;><b>Error</b></span>: Avatar field cannot be empty.`);
//         return false;
//     }
//
//     validatedAvatar_getPath =
//         $('#avatar_input-selections input[type=radio]:checked').siblings("span").find("img").attr("src");
//     // console.log(validatedAvatar_getPath);
// }
//
// function validateDiceSelection() {
//     if ($("#dice_input-selections input[type=radio]:checked").length === 0) {
//         errorMessages.push(`<span style=color:red;><b>Error</b></span>: Dice field cannot be empty.`);
//         return false;
//     }
//
//     validatedDice_getColor = $('#dice_input-selections input[type=radio]:checked').val();
//     //console.log(validatedDice_getColor);
// }
//
// function displayErrors() {
//     for (let index = 0; index < errorMessages.length; index++) {
//         $(".error_messages ul").append("<li>" + errorMessages[index] + "</li>");
//         console.log(errorMessages[index]);
//     }
//     errorMessages.length = 0;
// }

// UPDATE 6:
// - Building on UPDATE 5 above, I will be exporting an object of the
//   validated registration data to pass along to another .js file to
//   further process.
//
// import {printToScreen} from "./GameManager.js"; // Forgot to add file extension, caused error.
//
// let isNameValid = true;
// let isAvatarSelected = true;
// let isDiceSelected = true;
// let errorMessages = []
//
// // let validatedPlayerName = "";
// // let validatedAvatar_getPath = "";
// // let validatedDice_getColor = "";
//
// // - If I console.log in the 'GameManager.js' file it does not print
// //   anything.
// // export const validatedData = {
// //     _playerName: validatedPlayerName,
// //     _avatarPath: validatedAvatar_getPath,
// //     _diceColor: validatedDice_getColor
// // }
//
// // UPDATE 6.1: Program Flow and Execution Confusion::
// // - The confusion and disconnect I have right now is grasping conceptually
// //   how program flow works.
// // - For some reason, I am having major difficulties getting around the fact
// //   that when the submit button executes and terminates, the newly
// //   created validatedData object below, which now contains new data
// //   from the user's input, that when submit finishes, does that mean,
// //   the data will cease to exist?
// // - I am also having issues connecting modal 2 to the next modal, modal 3.
// //   I guess because I am so used to function chaining to pass data,
// //   it just seems oddly difficult to get around -- that, or I am overcomplicating
// //   this project or this portion of it.
// // - Everything up until this point any variables or functions are used in the
// //   same file it is created, so passing variables or objects from file
// //   to another is not new, but in the context of HTML and DOM manipulation
// //   is a different experience.
// export const validatedData = {
//     _playerName: "",
//     _avatarPath: "",
//     _diceColor: ""
// }
//
// $(document).ready(function() {
//     // printToConsole();
//     $(".form_submit-btn").on("click", function(e) {
//         e.preventDefault();
//         validatePlayerRegistration();
//
//         if (isNameValid && isAvatarSelected && isDiceSelected) {
//             // - See 'module_carousel.js' file for more details.
//             // - Unhides the 'right arrow' that was hidden initially.
//             $("#right_arrow").show(); // I need a better way to handle this.
//             printToScreen(); // See 'GameManager.js' for details.
//         }
//     })
//
//
// })
//
// function validatePlayerRegistration() {
//     errorMessages.length = 0;
//     $(".error_messages ul").empty();
//
//     isNameValid = validateNameInput()
//     isAvatarSelected = validateAvatarSelection();
//     isDiceSelected = validateDiceSelection();
//     displayErrors();
//
//     // // - Forgot to add the return true statements, which is why it did'nt work.
//     // // console.log(isNameValid);
//     // // console.log(isAvatarSelected);
//     // // console.log(isDiceSelected);
//     //
//     // // Checks if all three are true.
//     // if (isNameValid && isAvatarSelected && isDiceSelected) {
//     //     // - See 'module_carousel.js' file for more details.
//     //     // - Unhides the 'right arrow' that was hidden initially.
//     //     $("#right_arrow").show();
//     // }
// }
//
//
// // - I have used for debugging purposes the console.logs to print error messages
// //   to the screen, now I will display those messages in the html to warn users
// //   of submission errors for a better user-friendly experience.
// // -
// function validateNameInput() {
//
//     // const regexName = /^[A-Za-z]{1,30}$/
//     const regexLeadingTrailingSpace = /^\S(?:.*\S)?$/
//     const regexNoSpacesAnywhere = /^[^\s]+$/
//     const regexLettersOnly = /^[A-Za-z]+$/
//     const regexLength = /^.{5,30}$/
//
//     // let isNameValid = true;
//     let hasNoTrailingLeadingSpace = true;
//     let hasNoSpacesContainedWithin = true;
//     let hasLettersOnly = true;
//     let hasCorrectLength = true;
//
//     // console.clear();
//     // Individually checks for each part of the name and validates accordingly.
//     const name = $("#player_1-name").val();
//
//     {
//         if (name.length === 0) {
//             // console.log("Error: name field cannot be empty.");
//             errorMessages.push(`<span style=color:red;><b>Error</b></span>: Name field cannot be empty.`);
//             return false;
//         }
//         // console.log(name);
//         if (regexLeadingTrailingSpace.test(name) === false) {
//             // console.log("Error: name cannot contain leading or trailing space characters.");
//             errorMessages.push(`<span style=color:red;><b>Error</b></span>: Name cannot contain leading/trailing space characters.`);
//             // return (hasNoTrailingLeadingSpace = true);
//             hasNoTrailingLeadingSpace = false;
//         }
//
//         if (regexNoSpacesAnywhere.test(name) === false) {
//             // console.log("Error: spaces cannot be contained within name.");
//             errorMessages.push(`<span style=color:red;><b>Error</b></span>: Spaces cannot be contained within Name.`);
//             // return +
//             //     (isNameValid = false);
//             // return (hasNoSpacesContainedWithin = true);
//             hasNoSpacesContainedWithin = false;
//         }
//
//         if (regexLettersOnly.test(name) === false) {
//             // console.log("Error: name cannot contain non-letters.");
//             errorMessages.push(`<span style=color:red;><b>Error</b></span>: Name cannot contain non-letters.`);
//             // return +
//             //     (isNameValid = false);
//             // return (hasLettersOnly = false);
//             hasLettersOnly = false;
//         }
//
//         if (regexLength.test(name) === false) {
//             // console.log("Error: name can only be between 5 and 30 characters in length.");
//             errorMessages.push(`<span style=color:red;><b>Error</b></span>: Name can only be between 5 and 30 characters in length.`);
//             // return +
//             //     (isNameValid = false);
//             // return (hasCorrectLength = false);
//             hasCorrectLength = false;
//         }
//     }
//
//     if (
//         (hasNoTrailingLeadingSpace === false) ||
//         (hasNoSpacesContainedWithin === false) ||
//         (hasLettersOnly === false) ||
//         (hasCorrectLength === false)) {
//
//         return false;
//     } else {
//         // validatedPlayerName = name;
//         validatedData._playerName = name;
//         return true;
//     }
// }
//
//
// function validateAvatarSelection() {
//     if ($("#avatar_input-selections input[type=radio]:checked").length === 0) {
//         errorMessages.push(`<span style=color:red;><b>Error</b></span>: Avatar field cannot be empty.`);
//         return false;
//     }
//
//     // validatedAvatar_getPath =
//     validatedData._avatarPath =
//         $('#avatar_input-selections input[type=radio]:checked').siblings("span").find("img").attr("src");
//     // console.log(validatedAvatar_getPath);
//     return true; // Forgot to add return.
// }
//
// function validateDiceSelection() {
//     if ($("#dice_input-selections input[type=radio]:checked").length === 0) {
//         errorMessages.push(`<span style=color:red;><b>Error</b></span>: Dice field cannot be empty.`);
//         return false;
//     }
//
//     // validatedDice_getColor =
//     validatedData._diceColor =
//         $('#dice_input-selections input[type=radio]:checked').val();
//     //console.log(validatedDice_getColor);
//     return true; // Forgot to add return.
// }
//
// function displayErrors() {
//     for (let index = 0; index < errorMessages.length; index++) {
//         $(".error_messages ul").append("<li>" + errorMessages[index] + "</li>");
//         //console.log(errorMessages[index]);
//     }
//     errorMessages.length = 0;
// }

// UPDATE 7:
// - I need a way to move from modal_2, this modal, to the next modal, modal_3 when the user
//   completes the player registration form.
// - I am having issues with moving on from here. I think the way I designed this is making
//   it complicated to do so - the $("#right_arrow") event is in another .js file which is
//   making this tricky to resolve.
// - To do this I think I need to export the three variables: isNameValid && isAvatarSelected && isDiceSelected
//   to the modal_carousel.js to process the next click event.
// -
// References: [Import/Export]::
// 1. https://javascript.info/import-export
// 2. https://www.w3schools.com/js/js_modules.asp
// 3. https://www.w3docs.com/learn-javascript/export-and-import.html
// 4.
// import {printToScreen} from "./GameManager.js"; // Forgot to add file extension, caused error. // Commented out do not need.

let isNameValid = true;
let isAvatarSelected = true;
let isDiceSelected = true;
let errorMessages = []

// let validatedPlayerName = "";
// let validatedAvatar_getPath = "";
// let validatedDice_getColor = "";

// - If I console.log in the 'GameManager.js' file it does not print
//   anything.
// export const validatedData = {
//     _playerName: validatedPlayerName,
//     _avatarPath: validatedAvatar_getPath,
//     _diceColor: validatedDice_getColor
// }

// UPDATE 6.1: Program Flow and Execution Confusion::
// - The confusion and disconnect I have right now is grasping conceptually
//   how program flow works.
// - For some reason, I am having major difficulties getting around the fact
//   that when the submit button executes and terminates, the newly
//   created validatedData object below, which now contains new data
//   from the user's input, that when submit finishes, does that mean,
//   the data will cease to exist?
// - I am also having issues connecting modal 2 to the next modal, modal 3.
//   I guess because I am so used to function chaining to pass data,
//   it just seems oddly difficult to get around -- that, or I am overcomplicating
//   this project or this portion of it.
// - Everything up until this point any variables or functions are used in the
//   same file it is created, so passing variables or objects from file
//   to another is not new, but in the context of HTML and DOM manipulation
//   is a different experience.
export const validatedData = {
    _playerName: "",
    _avatarPath: "",
    _diceColor: ""
}

export const validationChecks = {
    _isNameValid: false,
    _isAvatarSelected: false,
    _isDiceSelected: false,
}


$(document).ready(function() {
    // printToConsole();
    $(".form_submit-btn").on("click", function(e) {
        e.preventDefault();
        validatePlayerRegistration();

        if (isNameValid && isAvatarSelected && isDiceSelected) {
            // - See 'module_carousel.js' file for more details.
            // - Unhides the 'right arrow' that was hidden initially.

            // - Tried moving this back to modal_carousel.js but does not work there.
            // $("#right_arrow").show(); // I need a better way to handle this.
            $("#right_arrow").show();
            $(this).prop("disabled", true);

            // I wanted a way to prevent th user to select again after submission.
            // Disables input radio images on submit.
            // - Moved this to its own function.
            //
            // $(".modal form").find("input, select, textarea").prop("disabled", true);
            //
            // let radioInput =  $("input[type='radio']");
            //
            // radioInput.prop("disabled", true)
            //     .css("cursor", "default"); // Remove pointer on radio images.
            //
            // // Disable the cursor and fade the images inside spans
            // radioInput.siblings("span").find("img").css({
            //     "cursor": "default",
            //     "opacity": "0.6" // Visually disabled for usability.
            // });
            //
            // // Disable submit button too (optional)
            // $("#submitBtn").prop("disabled", true).css("cursor", "default");
            disableInputs();
            // printToScreen() to test export and import variables and functions.
            // printToScreen(); // See 'GameManager.js' for details. // Commented out, do not need.
        }
    })
})

// - This function will force the user to make their selection and move on from this modal to the next
//   for enforce game flow and program flow to the next stages.
// - Admittedly, I got ChatGPT to help me in this function.
function disableInputs() {
    $(".modal form").find("input, select, textarea").prop("disabled", true);

    let radioInput =  $("input[type='radio']");
    // The original attempt to disable the radio buttons - did not work as expected.
    //
    // radioInput.prop("disabled", true)
    //     .css("cursor", "default"); // Remove pointer on radio images.
    //
    // // Disable the cursor and fade the images inside spans
    // radioInput.siblings("span.dice_img-container, span.round_img-container").css({
    //     "cursor": "default",
    //     "opacity": "0.6",        // visually disabled
    //     "pointer-events": "none", // disables hover and click
    //     "border-width": "1",      // remove border
    //     "border-color": "black" // remove hover color
    // });

    $("input[type='radio']:not(:checked)").each(function() {

        // This disables ALL radios and sets the cursor on each of the images back to default.
        $(this).prop("disabled", true).css("cursor", "default");

        // - This will specifically target the image within the span within the associated label
        //   to set the corresponding values to each property to the unchecked radios.
        $(this).siblings("span.dice_img-container, span.round_img-container").css({
            "cursor": "default",
            "opacity": "0.6",
            "pointer-events": "none",
            "border-width": "1",
        });
    });

    // - This does the same as above but leaves out the last two properties untouched to visually
    //   indicate the user's selection but still disabled for further manipulation on screen.
    $("input[type='radio']:checked").each(function() {
        $(this).siblings("span.dice_img-container, span.round_img-container").css({
            "cursor": "default",
            "opacity": "0.6",
            "pointer-events": "none",
        });
    });
}

function validatePlayerRegistration() {
    errorMessages.length = 0;
    $(".error_messages ul").empty();

    isNameValid = validateNameInput()
    isAvatarSelected = validateAvatarSelection();
    isDiceSelected = validateDiceSelection();
    displayErrors();

    // // - Forgot to add the return true statements, which is why it did'nt work.
    // // console.log(isNameValid);
    // // console.log(isAvatarSelected);
    // // console.log(isDiceSelected);
    //
    // // Checks if all three are true.
    // if (isNameValid && isAvatarSelected && isDiceSelected) {
    //     // - See 'module_carousel.js' file for more details.
    //     // - Unhides the 'right arrow' that was hidden initially.
    //     $("#right_arrow").show();
    // }
}


// - I have used for debugging purposes the console.logs to print error messages
//   to the screen, now I will display those messages in the html to warn users
//   of submission errors for a better user-friendly experience.
// -
function validateNameInput() {

    // const regexName = /^[A-Za-z]{1,30}$/
    const regexLeadingTrailingSpace = /^\S(?:.*\S)?$/
    const regexNoSpacesAnywhere = /^[^\s]+$/
    const regexLettersOnly = /^[A-Za-z]+$/
    const regexLength = /^.{5,10}$/

    // let isNameValid = true;
    let hasNoTrailingLeadingSpace = true;
    let hasNoSpacesContainedWithin = true;
    let hasLettersOnly = true;
    let hasCorrectLength = true;

    // console.clear();
    // Individually checks for each part of the name and validates accordingly.
    const name = $("#player_1-name").val();

    {
        if (name.length === 0) {
            // console.log("Error: name field cannot be empty.");
            errorMessages.push(`<span style=color:red;><b>Error</b></span>: Name field cannot be empty.`);
            return false;
        }
        // console.log(name);
        if (regexLeadingTrailingSpace.test(name) === false) {
            // console.log("Error: name cannot contain leading or trailing space characters.");
            errorMessages.push(`<span style=color:red;><b>Error</b></span>: Name cannot contain leading/trailing space characters.`);
            // return (hasNoTrailingLeadingSpace = true);
            hasNoTrailingLeadingSpace = false;
        }

        if (regexNoSpacesAnywhere.test(name) === false) {
            // console.log("Error: spaces cannot be contained within name.");
            errorMessages.push(`<span style=color:red;><b>Error</b></span>: Spaces cannot be contained within Name.`);
            // return +
            //     (isNameValid = false);
            // return (hasNoSpacesContainedWithin = true);
            hasNoSpacesContainedWithin = false;
        }

        if (regexLettersOnly.test(name) === false) {
            // console.log("Error: name cannot contain non-letters.");
            errorMessages.push(`<span style=color:red;><b>Error</b></span>: Name cannot contain non-letters.`);
            // return +
            //     (isNameValid = false);
            // return (hasLettersOnly = false);
            hasLettersOnly = false;
        }

        if (regexLength.test(name) === false) {
            // console.log("Error: name can only be between 5 and 30 characters in length.");
            errorMessages.push(`<span style=color:red;><b>Error</b></span>: Name can only be between 5 and 10 characters in length.`);
            // return +
            //     (isNameValid = false);
            // return (hasCorrectLength = false);
            hasCorrectLength = false;
        }
    }

    if (
        (hasNoTrailingLeadingSpace === false) ||
        (hasNoSpacesContainedWithin === false) ||
        (hasLettersOnly === false) ||
        (hasCorrectLength === false)) {

        return false;
    } else {
        // validatedPlayerName = name;
        validationChecks._isNameValid = true;
        validatedData._playerName = name.charAt(0).toUpperCase() + name.slice(1);
        return true;
    }
}


function validateAvatarSelection() {
    if ($("#avatar_input-selections input[type=radio]:checked").length === 0) {
        errorMessages.push(`<span style=color:red;><b>Error</b></span>: Avatar field cannot be empty.`);
        return false;
    }

    // validatedAvatar_getPath =
    validatedData._avatarPath =
        $('#avatar_input-selections input[type=radio]:checked').siblings("span").find("img").attr("src");
    // console.log(validatedAvatar_getPath);
    validationChecks._isAvatarSelected = true;
    return true; // Forgot to add return.
}

function validateDiceSelection() {
    if ($("#dice_input-selections input[type=radio]:checked").length === 0) {
        errorMessages.push(`<span style=color:red;><b>Error</b></span>: Dice field cannot be empty.`);
        return false;
    }

    // validatedDice_getColor =
    validatedData._diceColor =
        $('#dice_input-selections input[type=radio]:checked').val();
    //console.log(validatedDice_getColor);
    validationChecks._isDiceSelected = true;
    return true; // Forgot to add return.
}

function displayErrors() {
    for (let index = 0; index < errorMessages.length; index++) {
        $(".error_messages ul").append("<li>" + errorMessages[index] + "</li>");
        //console.log(errorMessages[index]);
    }
    errorMessages.length = 0;
}

console.log("p1 data file loaded");
console.log(validatedData);