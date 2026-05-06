function toggleText(dotsId, moreId, btnId) {
    var dots = document.getElementById(dotsId);
    var moreText = document.getElementById(moreId);
    var btnText = document.getElementById(btnId);

    if (moreText.style.display === "none" || moreText.style.display === "") {
        dots.style.display = "none";
        moreText.style.display = "block";
        btnText.innerHTML = "Read Less";
    } else {
        dots.style.display = "inline";
        moreText.style.display = "none";
        btnText.innerHTML = "Read More";
    }
}