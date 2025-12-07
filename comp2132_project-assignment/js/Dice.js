// UPDATE 1:
// - Need to make each of the variables in setDiceColor() functions private for next UPDATE.
// class Dice {
//
//     dicePath = [];
//     constructor(diceColor) {
//         this.#setDicePath(diceColor);
//     };
//
//     #setDicePath(diceColor) {
//         if (this.dicePath.length > 0) {
//             return;
//         }
//
//         switch (diceColor) {
//             case "black":
//                 this.dicePath = this.#setBlackDicePath();
//                 break;
//             case "fire":
//                 this.dicePath = this.#setFireDicePath();
//                 break;
//             case "ice":
//                 this.dicePath = this.#setIceDicePath();
//                 break;
//             case "forest":
//                 this.dicePath = this.#setForestDicePath();
//                 break;
//             case "candy":
//                 this.dicePath = this.#setCandyDicePath();
//                 break;
//         }
//     }
//
//     #setBlackDicePath() {
//         this.blackDicePath = [
//             "images/blackDice/black_dice-one.png",      // index: 0
//             "images/blackDice/black_dice-two.png",      // index: 1
//             "images/blackDice/black_dice-three.png",    // index: 2
//             "images/blackDice/black_dice-four.png",     // index: 3
//             "images/blackDice/black_dice-five.png",     // index: 4
//             "images/blackDice/black_dice-six.png"       // index: 5
//         ]
//         return this.blackDicePath;
//     }
//
//     #setFireDicePath() {
//         this.fireDicePath = [
//             "images/fireDice/fire_dice-one.png",
//             "images/fireDice/fire_dice-two.png",
//             "images/fireDice/fire_dice-three.png",
//             "images/fireDice/fire_dice-four.png",
//             "images/fireDice/fire_dice-five.png",
//             "images/fireDice/fire_dice-six.png"
//         ]
//         return this.fireDicePath;
//     }
//
//     #setIceDicePath() {
//         this.iceDicePath = [
//             "images/iceDice/ice_dice-one.png",
//             "images/iceDice/ice_dice-two.png",
//             "images/iceDice/ice_dice-three.png",
//             "images/iceDice/ice_dice-four.png",
//             "images/iceDice/ice_dice-five.png",
//             "images/iceDice/ice_dice-six.png"
//         ]
//         return this.iceDicePath;
//     }
//
//     #setForestDicePath() {
//         this.forestDicePath = [
//             "images/forestDice/forest_dice-one.png",
//             "images/forestDice/forest_dice-two.png",
//             "images/forestDice/forest_dice-three.png",
//             "images/forestDice/forest_dice-four.png",
//             "images/forestDice/forest_dice-five.png",
//             "images/forestDice/forest_dice-six.png"
//         ]
//         return this.forestDicePath;
//     }
//
//     #setCandyDicePath() {
//         this.candyDicePath = [
//             "images/candyDice/candy_dice-one.png",
//             "images/candyDice/candy_dice-two.png",
//             "images/candyDice/candy_dice-three.png",
//             "images/candyDice/candy_dice-four.png",
//             "images/candyDice/candy_dice-five.png",
//             "images/candyDice/candy_dice-six.png"
//         ]
//         return this.candyDicePath;
//     }
//
//     roll(dice) {
//
//     }
// }

// UPDATE 2:
//
export class Dice {

    dicePath = [];

    // - Available dice colors to choose from.
    // -
    #blackDicePath = [];
    #fireDicePath =[];
    #iceDicePath = [];
    #forestDicePath = [];
    #candyDicePath = [];
    #gordonDicePath = [];

    constructor(diceColor) {
        this.#setDicePath(diceColor);
    };

    #setDicePath(diceColor) {
        if (this.dicePath.length > 0) {
            return;
        }

        switch (diceColor) {
            case "black":
                this.dicePath = this.#setBlackDicePath();
                break;
            case "fire":
                this.dicePath = this.#setFireDicePath();
                break;
            case "ice":
                this.dicePath = this.#setIceDicePath();
                break;
            case "forest":
                this.dicePath = this.#setForestDicePath();
                break;
            case "candy":
                this.dicePath = this.#setCandyDicePath();
                break;
            case "gordon":
                this.dicePath = this.#setGordonDicePath();
                break;
            default:
                console.log(diceColor);
                throw new Error("Invalid dice color: " + diceColor);
        }
    }

    // Dice images are from site below.
    // - Same images but in different colors using built-in editor.
    //
    // References:
    // - https://game-icons.net/
    #setBlackDicePath() {
        this.#blackDicePath = [
            "images/blackDice/black_dice-one.png",      // index: 0
            "images/blackDice/black_dice-two.png",      // index: 1
            "images/blackDice/black_dice-three.png",    // index: 2
            "images/blackDice/black_dice-four.png",     // index: 3
            "images/blackDice/black_dice-five.png",     // index: 4
            "images/blackDice/black_dice-six.png"       // index: 5
        ]
        return this.#blackDicePath;
    }

    #setFireDicePath() {
        this.#fireDicePath = [
            "images/fireDice/fire_dice-one.png",
            "images/fireDice/fire_dice-two.png",
            "images/fireDice/fire_dice-three.png",
            "images/fireDice/fire_dice-four.png",
            "images/fireDice/fire_dice-five.png",
            "images/fireDice/fire_dice-six.png"
        ]
        return this.#fireDicePath;
    }

    #setIceDicePath() {
        this.#iceDicePath = [
            "images/iceDice/ice_dice-one.png",
            "images/iceDice/ice_dice-two.png",
            "images/iceDice/ice_dice-three.png",
            "images/iceDice/ice_dice-four.png",
            "images/iceDice/ice_dice-five.png",
            "images/iceDice/ice_dice-six.png"
        ]
        return this.#iceDicePath;
    }

    #setForestDicePath() {
        this.#forestDicePath = [
            "images/forestDice/forest_dice-one.png",
            "images/forestDice/forest_dice-two.png",
            "images/forestDice/forest_dice-three.png",
            "images/forestDice/forest_dice-four.png",
            "images/forestDice/forest_dice-five.png",
            "images/forestDice/forest_dice-six.png"
        ]
        return this.#forestDicePath;
    }

    #setCandyDicePath() {
        this.#candyDicePath = [
            "images/candyDice/candy_dice-one.png",
            "images/candyDice/candy_dice-two.png",
            "images/candyDice/candy_dice-three.png",
            "images/candyDice/candy_dice-four.png",
            "images/candyDice/candy_dice-five.png",
            "images/candyDice/candy_dice-six.png"
        ]
        return this.#candyDicePath;
    }

    #setGordonDicePath() {
        this.#gordonDicePath = [
            "images/gordonDice/gordon_dice-one.png",
            "images/gordonDice/gordon_dice-two.png",
            "images/gordonDice/gordon_dice-three.png",
            "images/gordonDice/gordon_dice-four.png",
            "images/gordonDice/gordon_dice-five.png",
            "images/gordonDice/gordon_dice-six.png"
        ]
        return this.#gordonDicePath;
    }

    get dicePath() {
        return this.dicePath;
    }

    roll() {
        // - Math.random(): randomizes numbers between [0, 1). {Not including 1}
        // - By multiplying it with 6 it modifies the range to [0, 6). {Not including 6}
        // - Adding one would shift the range from 1 to 6.
        // - Math.floor rounds down to the nearest whole number.
        //
        let minValue = 1;
        let maxValue = 6;

        return Math.floor(Math.random() * (maxValue - minValue + 1)) + minValue;
    }
}