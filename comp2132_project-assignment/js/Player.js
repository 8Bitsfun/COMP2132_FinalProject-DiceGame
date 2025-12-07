console.log("Player.js LOADED");
export class Player {

    #name = "";
    #selected_avatar = "";
    #selected_diceColor = "";
    #score = 0;

    constructor(name, selected_avatar ,selected_diceColor) {
        this.#name = name;
        this.#selected_avatar = selected_avatar;
        this.#selected_diceColor = selected_diceColor;
    }

    get name() {
        return this.#name;
    }

    get selected_avatar() {
        return this.#selected_avatar;
    }

    get selected_diceColor() {
        return this.#selected_diceColor;
    }

    set score(points) {
        this.#score += points;
    }

    get score() {
        return this.#score;
    }
}