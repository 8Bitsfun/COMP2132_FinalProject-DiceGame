// let avatars = $("#avatar_input-selections input[type=radio]");
// let selectedAvatar = '';
//
// avatars.on("change", function () {
//     // console.log($(".round_img-contain img").attr("src")); // Does Not Work.
//     // console.log($(this).siblings("img").attr("src")); // Does Not Work.
//     console.log($(this).siblings("span").find("img").attr("src")); // WORKS!!
//
//     // $("#preview").attr("src", $(this).siblings("span").find("img").attr("src")); // Cannot find, does not work, needs to be more specific.
//     $("#preview img").attr("src", $(this).siblings("span").find("img").attr("src"));
//     selectedAvatar = $(this).siblings("span").find("img").attr("src");
// })
//
// // I cant seem to reference the selectedAvatar that was assigned in the event handler above.
// // - console dos not even print the src.
// console.log(selectedAvatar);

// UPDATE 1:
// - Still cannot display to console src string after and outside of click event.
// let avatars = $("#avatar_input-selections input[type=radio]");
// //
// // class Test {
// //     _testString;
// //     constructor() {
// //         this._testString = "";
// //     }
// //
// //     set testString(test_String) {
// //         this._testString = test_String;
// //     }
// //
// //     get testString() {
// //         return this._testString;
// //     }
// // }
// //
// // let test_1 = new Test();
// //
// // avatars.on("change", function () {
// //     $("#preview img").attr("src", $(this).siblings("span").find("img").attr("src"));
// //     test_1._testString = $(this).siblings("span").find("img").attr("src");
// //     console.log(test_1._testString);
// // })
// //
// // function callLater() {
// //     console.log(test_1._testString);
// // }
// //
// // callLater();
//

// UPDATE 2:
// - I am not sure why, but conceptually I am having a difficult time with program
//   execution flow. In my head I can see how and when it should execute but
//   with how the DOM works it is not doing what I expect it to do.
// - I cannot just simply declare a global variable and have the 'on change' event
//   to trigger an assignment to the global variable within the event AND retain
//   value after and outside triggered event like UPDATE 1 - this is tripping me up.
// - UPDATE 1, the DOM loads the page, prints to the console first before anything
//   happens, therefore prints nothing or null to screen.
//   - It is only after I trigger the click event AND console.log within it will
//     it only then print to console.
//   - The main reason I want to store data outside of this click event is to later
//     pass the data to the Player constructor to create a new Player object at
//     a later time - again this does not seem to work in that manner.
//   - SCOPE and TIMING seems to be the defining factor here.
// - POSSIBLE SOLUTION:
//   - To chain functions, passing data this way in hopes to eventually create the
//     necessary dice game objects including DICE and PLAYER objects.
// - In this UPDATE, I have chained functions doThis() and doThat() printing to
//   console once this click event is triggered.
//
// let avatars = $("#avatar_input-selections input[type=radio]");
// avatars.on("change", function () {
//     $("#preview img").attr("src", $(this).siblings("span").find("img").attr("src"));
//     $(this).siblings("span").find("img").attr("src");
//
//     doThis("Here");
// })
//
// function doThis(where) {
//     console.log("Do This: " + where)
//     doThat("There");
// }
//
// function doThat(where) {
//     console.log("Do That: " + where)
// }

// UPDATE 3:
// - Continuing from UPDATE 2, I want to see what happens when the click event executes
//   then terminates, hides the modal_container, will the function chaining still work?
// - WORKS! It seems like the function chaining still works after hiding div.
//
// let avatars = $("#avatar_input-selections input[type=radio]");
// avatars.on("change", function () {
//     $("#preview img").attr("src", $(this).siblings("span").find("img").attr("src"));
//     $(this).siblings("span").find("img").attr("src");
//
//     $(".modal_container").css("visibility", "hidden");
//
//     doThis("Here");
// })
//
// function doThis(where) {
//     console.log("Do This: " + where)
//     doThat("There");
// }
//
// function doThat(where) {
//     console.log("Do That: " + where)
// }

// UPDATE 4:
// - Continuing form previous UPDATE, UPDATE 3, I am going to see if I can declare
//   a global variable and assign in within the click event then pass it along
//   the function chain and then at last to see if I can recall the assigned value.
// - UPDATE: 4.1:
//   - I did not pass the testValue as an argument to the doThis() and doThat()
//     functions but simply recalled the assigned testValue in the last call chain.
//   - It seemed to still have worked - it retained the testValue of an arbitrary
//     number of 999 when initially assigned to the global variable.
//   - Why this works, I have no idea - it is recalling data at a later time I
//     suppose.
// 
//
// let avatars = $("#avatar_input-selections input[type=radio]");
// let testValue = "";
// avatars.on("change", function () {
//     $("#preview img").attr("src", $(this).siblings("span").find("img").attr("src"));
//     $(this).siblings("span").find("img").attr("src");
//
//     //$(".modal_container").css("visibility", "hidden");
//
//     testValue = 999;
//     doThis("Here");
// })
//
// function doThis(where) {
//     console.log("Do This: " + where)
//     doThat("There");
// }
//
// function doThat(where) {
//     console.log("Do That: " + where + ", test value: " + testValue + ".");
// }

// UPDATE 5:
// - This updates the Avatar Preview image to reflect the players selected game avatar of choice.
let avatars = $("#avatar_input-selections input[type=radio]");
let testValue = "";
avatars.on("change", function () {
    $("#preview img").attr("src", $(this).siblings("span").find("img").attr("src"));
    $(this).siblings("span").find("img").attr("src");
})

// UPDATE 6:
// - Working of the 'Submit Registration' button in preparation for the Player and Dice objects.
//
