// References:
// 1. https://www.geeksforgeeks.org/jquery/how-to-create-slide-left-and-right-toggle-effect-using-jquery/
// 2. https://stackoverflow.com/questions/3042092/using-jquery-animate-to-animate-a-div-from-right-to-left
// 3. https://www.w3schools.com/jquery/jquery_animate.asp
// 4. https://www.w3schools.com/howto/tryit.asp?filename=tryhow_js_slideshow

// $("#right_arrow").on("click", function() {
//     $("#modal_1").css("display", "none");
//     $("#modal_2").css("display", "flex").animate({ width: $(this).width() }); // Does not work properly.
//     $("#right_arrow").css("display", "none");
// })

//
// $("#right_arrow").on("click", function() {
//     $("#modal_1").hide();
//     $("#modal_2")
//         .css({ display: "flex", position: "relative", left: "-300px" })
//         .animate({ left: "0px" }, 1000, "easeOutBounce");
//     // Hides the modal_2' arrow. // Need to add modal 3 not sure yet. May keep arrow.
//     $(this).hide();
//
// });

// UPDATE 1:
// - Added a counter to keep track of modals when moving from one to the next.
// - Probably a better way to do this, but is fine for now.
// -
// let count = 1;
// $("#right_arrow").on("click", function() {
//     if (count === 1) {
//         $("#modal_1").hide();
//         $("#modal_2")
//             .css({ display: "flex", position: "relative", left: "-300px" })
//             .animate({ left: "0px" }, 1000, "easeOutBounce");
//         // Hides the modal_2' arrow. // Need to add modal 3 not sure yet. May keep arrow.
//         $(this).hide();
//         count++;
//     }
//
//     // if (count === 2) {
//     //     $("#modal_2").hide();
//     // }
//     //count++;
//     console.log(count);
// });

// UPDATE 2:
// - Created the export validationChecks object and imported it here for further processing.
// - When each of the validationChecks returned true the 'right-arrow' image will appear and
//   the click event will become clickable again.
// - This allows the user to continue on to the next modal.
//
// import { validationChecks } from "./modal_2-collect-p1_data.js";
//
// let count = 1;
// $("#right_arrow").on("click", function() {
//     if (count === 1) {
//         $("#modal_1").hide();
//         $("#modal_2")
//             .css({ display: "flex", position: "relative", left: "-300px" })
//             .animate({ left: "0px" }, 1000, "easeOutBounce");
//         // Hides the modal_2' arrow. // Need to add modal 3 not sure yet. May keep arrow.
//         $(this).hide();
//         count++;
//     }
//
//     if (count === 2) {
//         if ( validationChecks._isNameValid && validationChecks._isAvatarSelected && validationChecks._isDiceSelected ) {
//             // $("#right_arrow").show();
//             $("#modal_2").hide();
//             $("#modal_3").css({ display: "flex"})
//             $(this).hide();
//             count++;
//         }
//     }
//     //count++;
//     //console.log(count);
// });
//
// // // Temporarily hides modal_1 and modal_2 just for the mean time until modal_3 is developed and running.
// // // - When finished, comment this out and uncomment above.
// // $("#modal_1").hide();
// // $("#modal_2").hide();
// // $("#modal_3").show();

// UPDATE: 3:
// - Now that the user is able to proceed to modal_3 and have had their player data validated in modal_2
//   modal_3 requires the players' names and avatar image paths for this next section.
// - To update the name and portraits in modal_3, I had to create corresponding export functions to handle
//   such tasks as shown with the two additional imports below.
// -
import { validationChecks } from "./modal_2-collect-p1_data.js";
import { updatePlayer1_Avatar, updatePlayer1_Name } from "./modal_3-generate-p2_data.js";

let count = 1;
$("#right_arrow").on("click", function() {
    if (count === 1) {
        $("#modal_1").hide();
        $("#modal_2")
            .css({ display: "flex", position: "relative", left: "-300px" })
            .animate({ left: "0px" }, 1000, "easeOutBounce");
        // Hides the modal_2' arrow. // Need to add modal 3 not sure yet. May keep arrow.
        $(this).hide();
        count++;
    }

    if (count === 2) {
        if ( validationChecks._isNameValid && validationChecks._isAvatarSelected && validationChecks._isDiceSelected ) {
            // $("#right_arrow").show();
            $("#modal_2").hide();
            $("#modal_3").css({ display: "flex"})
            // WORKS!!! Got the players name and avatar portrait to update in modal_3.
            updatePlayer1_Name();
            updatePlayer1_Avatar();
            $(this).hide();
            count++;
        }
    }
    //count++;
    //console.log(count);
});


// $("#modal_1").hide();
// $("#modal_2").hide();
// $("#modal_3").show();