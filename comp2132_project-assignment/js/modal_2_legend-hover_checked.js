// DOES NOT WORK!
// $("#avatar_input-selections input[type=radio]").hover(function () {
//     console.log($(this).siblings("span").find("img").attr("src"));
// })

// UPDATE 1:
// This works, but when mouse leaves the hover, the name persists.
// - I need it to return to default legend to display no name.
//
// $(document).ready(function() {
//     $("#avatar_input-selections span img").hover(function() {
//         // console.log($(this).attr("alt"));
//         $("#span_avatarNames").text(" " + $(this).attr("alt"))
//
//     });
// });

// UPDATE 2: WORKS...Sorta::
// - Works but when an avatar is selected, checked, and mouse moves over another avatar,
//   it will change to another name.
// - I need it when the user selects the avatar, the mouse events should stop.
//
// let avatarRadios = $("#avatar_input-selections");
// $(document).ready(function() {
//     avatarRadios.on("mouseenter", "span img", function() {
//         $("#span_avatarNames").text(" " + $(this).attr("alt"))
//     });
//
//     avatarRadios.on("mouseout", "span img", function() {
//         $("#span_avatarNames").text("")
//     });
// });
//
// let diceRadios = $("#dice_input-selections");
// $(document).ready(function() {
//     diceRadios.on("mouseenter", "span img", function() {
//         $("#span_diceColors").text(" " + $(this).attr("alt"))
//     })
//
//     diceRadios.on("mouseout", "span img", function() {
//         $("#span_diceColors").text("")
//     })
// })

// UPDATE 3: Mouse ENTER/OVER Works Sorta::
// - Fixed issue with previous UPDATE.
// - I got the mouseenter and mouseout to work where when initially no avtar have been selected, that is no
//   radio has been checked, the triggered mouse events will display each avatars names in the Legend.
//
// let avatarFieldset = $("#avatar_input-selections");
// $(document).ready(function() {
//
//     if ($("#avatar_input-selections input[type=radio]:checked").length === 0) {
//         console.log("here");
//         avatarFieldset.on("mouseenter", "span img", function() {
//             $("#span_avatarNames").text(" " + $(this).attr("alt"))
//         });
//
//         avatarFieldset.on("mouseout", "span img", function() {
//             $("#span_avatarNames").text("")
//         });
//     }
//
//     $("#avatar_input-selections input[type=radio]").on("change", function () {
//         if (this.checked) {
//             avatarFieldset.off("mouseenter mouseout");
//             // 1. Targets the checked avatar radio button, with 'this' keyword.
//             // 2. Next, among the siblings, either input or span, in this case it finds the sibling that matches 'span'.
//             // 3. After locating the span, inside it locate and find the img tag.
//             // 4. Lastly, within the img tag take the contents of the 'alt' tag and append it to the '#span_avatarNames'.
//             $("#span_avatarNames").text(" " + $(this).siblings("span").find("img").attr("alt"));
//         }
//     });
// });

// UPDATE 4: WORKS::
// - Moved the name on hover logic into a function for better code organization.
// - Added both the displayAvatarName() and displayDiceName() functions to the
//   document.ready event/function below.
// - Next I will have to create the Player object on button submission.
$(document).ready(function() {
    displayAvatarName();
    displayDiceName();
});

function displayAvatarName() {
    let avatarFieldset = $("#avatar_input-selections");

    if ($("#avatar_input-selections input[type=radio]:checked").length === 0) {
        // console.log("here");
        avatarFieldset.on("mouseenter", "span img", function() {
            $("#span_avatarNames").text(" " + $(this).attr("alt"))
        });

        avatarFieldset.on("mouseout", "span img", function() {
            $("#span_avatarNames").text("")
        });
    }

    $("#avatar_input-selections input[type=radio]").on("change", function () {
        if (this.checked) {
            avatarFieldset.off("mouseenter mouseout");
            // 1. Targets the checked avatar radio button, with 'this' keyword.
            // 2. Next, among the siblings, either input or span, in this case it finds the sibling that matches 'span'.
            // 3. After locating the span, inside it locate and find the img tag.
            // 4. Lastly, within the img tag take the contents of the 'alt' tag and append it to the '#span_avatarNames'.
            $("#span_avatarNames").text(" " + $(this).siblings("span").find("img").attr("alt"));
        }
    });
}

// - Similar to the displayAvatarName(), this function wll display the name of the dice color in the legend,
//   when the mouse hovers over the ice radio images when the radio is checked.
function displayDiceName() {
    let diceFieldset = $("#dice_input-selections");

    if ($("#dice_input-selections input[type=radio]:checked").length === 0) {
        diceFieldset.on("mouseenter", "span img", function() {
            $("#span_diceColors").text(" " + $(this).attr("alt"))
        });

        diceFieldset.on("mouseout", "span img", function() {
            $("#span_diceColors").text(" ");
        });
    }

    $("#dice_input-selections input[type=radio]").on("change", function () {
        if (this.checked) {
            diceFieldset.off("mouseenter mouseout");
            $("#span_diceColors").text(" " + $(this).siblings("span").find("img").attr("alt"));
        }
    })
}