console.log("GameManager LOADED");
import { validatedData } from "./modal_2-collect-p1_data.js" // !IMPORTANT, do not comment out.

// - Does not print to screen.
// console.log(validatedData._playerName);

// - Still does not print to screen.
// function printToScreen() {
//     console.log(validatedData._avatarPath);
// }
// printToScreen();

// UPDATE: [Testing Import/Export]...
// - Finally got this printToScreen() function to work.
// - This was just to test how IMPORT and EXPORT modules work.
// - I will need to use modules to pass data between .js files for this Dice
//   game to control program flow and game executions in an organized and
//   logical manner.
// -
// export function printToScreen() {
//     console.log(validatedData._avatarPath);
// }
// - Moved this print statement to the 'modal_2-collect-p1_data.js' file
//   to test passing of variables and functions.
// printToScreen();

// -------------------------------------------------------------------------------------------------
import {generatedData, randomize} from "./modal_3-generate-p2_data.js"; // !IMPORTANT, do not comment out.
import { Player } from "./Player.js";
import { Dice } from "./Dice.js";

// $(".modal_container").hide();
// $(".game_board").css("display", "flex");

// UPDATE 1:
// - DOES NOT WORK!!!
// - Again, any code outside an event handler, user input data will not show up or has been updated yet.
// - So when I try to instantiate a Player class to create player1, then try to print its content to
//   the console, it simply prints the default values, which in this case empty strings as it were
//   initialized to that.
//
// let player1 = new Player(
//     validatedData._playerName, validatedData._avatarPath, validatedData._diceColor
// );
//
// $(".start_game").click(function () {
//     $(".modal_container").hide();
//     // console.log(generatedData._opponentName); // Prints to screen works!!
//
//     console.log(player1.name);
// })

// UPDATE 2:
// - Moved the player1 inside the click event to properly display to console player1 values.
// - Take away: Any user inputs that needs to be updated to the DOM must be handled inside
//   event handlers OR use timers to see data, otherwise run into the previous issue in the
//   previous UPDATE 1 above.
// -
// let player1 = null;
//
// $(".start_game").click(function () {
//     $(".modal_container").hide();
//     // console.log(generatedData._opponentName); // Prints to screen works!!
//
//     player1 = new Player(
//         validatedData._playerName, validatedData._avatarPath, validatedData._diceColor
//     );
//
//     console.log(player1.name); // IT WORKS if the player1 is inside this click event.
// });
//

// UPDATE 3:
// - Lost track of adding UPDATE comments.
// - WORKS now!!!
// -
let player_1 = null;
let p1_dice_1 = null;
let p1_dice_2 = null;

let player_2 = null;
let p2_dice_1 = null;
let p2_dice_2 = null;

$(".start_game").click(function () {
    $(".modal_container").hide();
    // console.log(generatedData._opponentName); // Prints to screen works!!

    // player1 = new Player(
    //     validatedData._playerName, validatedData._avatarPath, validatedData._diceColor
    // );
    //
    // console.log(player1.name); // IT WORKS if the player1 is inside this click event.
    $(".game_board").css("display", "flex");
    startGame();
});

// $(".modal_container").hide(); // Add/Remove comment to debug and test.
function addPlayers_toGame() {
    player_1 = new Player(
        validatedData._playerName, validatedData._avatarPath, validatedData._diceColor
    );

    // console.log(player1.selected_diceColor);

    player_2 = new Player(
        generatedData._opponentName, generatedData._opponentAvatar_path, generatedData._opponentDiceColor
    );
    // console.log(player_2.name);
    // console.log(player_2.selected_avatar);
    // console.log(player_2.selected_diceColor);
}

function assignDiceTo_players() {
    p1_dice_1 = new Dice(player_1.selected_diceColor);
    // for (let i = 0; i < 10; i++) {
    //     console.log(dice1.dicePath[i]);
    // } // WORKS!!!

    p1_dice_2 = new Dice(player_1.selected_diceColor);
    // for (let i = 0; i < 10; i++) {
    //     console.log(dice2.dicePath[i]);
    // }

    p2_dice_1 = new Dice(player_2.selected_diceColor);
    p2_dice_2 = new Dice(player_2.selected_diceColor);
}


function placePlayers_names_toUI() {
    $("#p1_name").text(player_1.name + "'s Total Score: ");
    $("#p2_name").text(player_2.name + "'s Total Score: ");
}

function placePlayers_avatar_toUI() {
    $(".player1_board .avatar_portrait").attr("src", player_1.selected_avatar);
    $(".player2_board .avatar_portrait").attr("src", player_2.selected_avatar);
}


// Shows placeholder dices on screen before rolling dice.
function placePlayers_dice_toUI() {
    $(".player1_board .dice_1").attr("src", p1_dice_1.dicePath[0]);
    $(".player1_board .dice_2").attr("src", p1_dice_2.dicePath[0]);

    $(".player2_board .dice_1").attr("src", p2_dice_1.dicePath[0]);
    $(".player2_board .dice_2").attr("src", p2_dice_2.dicePath[0]);
}

function startGame() {
    addPlayers_toGame();
    assignDiceTo_players();

    placePlayers_dice_toUI();
    placePlayers_names_toUI();
    placePlayers_avatar_toUI()

    // As mentioned below after the promise has been made and completed,
    // only then will the displayWinner_Loser() function execute.
    rollDice().then(() => {
        setTimeout(() => {

            displayWinner_Loser();
        }, 2000); // 1500ms = 1.5 seconds
    });
}

let p1_dice_1_index;
let p1_dice_2_index;
let p1_dice_1_value;
let p1_dice_2_value;

let p2_dice_1_index;
let p2_dice_2_index;
let p2_dice_1_value;
let p2_dice_2_value;

let count = 1;

// PROBLEM:
// - Button cannot be disabled, not sure exactly why or how to fix it.
// - Button is still clickable even after it is disabled below.
function rollDice() {
    // - This is a Promise mechanic that enforces the completion of a task,
    //   in this case, enforcing the completion of all three dice rolls,
    //   before executing the next task/function, which is to display
    //   the winner or the loser of the displayWinner_loser() function.
    //
    return new Promise(resolve => {
        $(".roll_die").off("click").on("click", function(e) {
            e.preventDefault();
            // e.stopPropagation();
            // console.log("clicked");
            // console.log(this.tagName);
            $(this).prop("disabled", true);

            // console.log("Disabled?", $(this).prop("disabled"));

            $("#p1_current-total").text("");
            $("#p2_current-total").text("");

            let interval = setInterval(() => {
                p1_dice_1_index = randomize(0, 5);
                p1_dice_2_index = randomize(0, 5);
                p2_dice_1_index = randomize(0, 5);
                p2_dice_2_index = randomize(0, 5);

                // Need to add 1 to the index values to return actual dice face values.
                p1_dice_1_value = p1_dice_1_index + 1;
                p1_dice_2_value = p1_dice_2_index + 1;
                p2_dice_1_value = p2_dice_1_index + 1;
                p2_dice_2_value = p2_dice_2_index + 1;

                //console.log(randomize(0, 5));
                $(".player1_board .dice_1").attr("src", p1_dice_1.dicePath[p1_dice_1_index]);
                $(".player1_board .dice_2").attr("src", p1_dice_2.dicePath[p1_dice_2_index]);

                $(".player2_board .dice_1").attr("src", p2_dice_1.dicePath[p2_dice_1_index]);
                $(".player2_board .dice_2").attr("src", p2_dice_2.dicePath[p2_dice_2_index]);
            }, 200);

            setTimeout(() => {
                displayCurrentTotal();
                displayRunningTotal();
                //displayWinner_Loser(); // Does not work as intended. Runs too early.

                // console.log(p1_dice_1_value);
                // console.log(p1_dice_2_value);
                // console.log(p1_dice_1_value);
                // console.log(p2_dice_2_value);
                clearInterval(interval);
                count++;
                if (count === 2) {
                    $(this).text("Roll Again");
                    $(this).prop("disabled", false);
                }

                if (count === 3) {
                    $(this).text("Yet Again");
                    $(this).prop("disabled", false);

                }

                if (count > 3) {
                    resolve();
                }

                // resolve(); // - Originally had the resolve() placed here, but it caused an
                              //   unexpected behavior where the displayWinner_Loser()
                              //   function would run before all three dice rolls resolver or
                              //   finish.
                              // - Putting this inside the last conditional check fixed the
                              //   issue.
            }, 3000);
        })
    });
}

function calculateScore(dice_1, dice_2) {
    if (dice_1 === 1 || dice_2 === 1) { return 0; }
    if (dice_1 === dice_2) { return (dice_1 * 4); }

    return Number(dice_1) + Number(dice_2);
}

let p1_currentTotal = 0;
let p2_currentTotal = 0;

function displayCurrentTotal() {
    p1_currentTotal = calculateScore(p1_dice_1_value, p1_dice_2_value);
    p2_currentTotal = calculateScore(p2_dice_1_value, p2_dice_2_value)

    $("#p1_current-total").text(p1_currentTotal);
    $("#p2_current-total").text(p2_currentTotal);

}

let p1_runningTotal = 0;
let p2_runningTotal = 0;
function displayRunningTotal() {
    p1_runningTotal += Number(p1_currentTotal);
    p2_runningTotal += Number(p2_currentTotal);

    $(".p1_running-total").text(player_1.name + "'s Total Score: " + p1_runningTotal);
    $(".p2_running-total").text(player_2.name + "'s Total Score: " + p2_runningTotal);
}


function displayWinner_Loser() {
    if (p1_runningTotal === p2_runningTotal) {
        $("#p1_current-total").text("Tied");
        $("#p2_current-total").text("Tied");
    }

    if (p1_runningTotal > p2_runningTotal) {
        $("#p1_current-total").text("Winner!!");
        $("#p2_current-total").text("Loser!");
    }

    if (p1_runningTotal < p2_runningTotal) {
        $("#p1_current-total").text("Loser!");
        $("#p2_current-total").text("Winner!!");
    }
}

