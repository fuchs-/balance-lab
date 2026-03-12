function calculate() {

    //getting inputs
    let p = document.getElementById("dropChance").value / 100;
    let n = document.getElementById("attempts").value;

    //calculating probabilities
    let chanceOfDropping = 1 - Math.pow((1 - p), n);
    let expectedAttempts = 1 / p;

    //formatting result
    chanceOfDropping = (chanceOfDropping * 100).toFixed(2);
    expectedAttempts = Math.round(expectedAttempts);

    //displaying result
    document.getElementById("result").innerHTML =
        "Chance of dropping at least once: <strong>" + chanceOfDropping + "%</strong><br>" +
        "Expected attempts to see the item: <strong>" + expectedAttempts + "</strong>";
}