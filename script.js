(function() {

    // Yeh variables sirf is function ke andar accessible hain
    const colors = ["lightblue", "lightgreen", "lightcoral"];
    let currentIndex = 0;

    const button = document.getElementById("moodBtn");

    button.addEventListener("click", function() {

        currentIndex++;

        if (currentIndex >= colors.length) {
            currentIndex = 0;
        }

        document.body.style.backgroundColor = colors[currentIndex];
    });

})();