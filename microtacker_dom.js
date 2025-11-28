


document.addEventListener('click', function (e) {


    if (e.target.classList.contains("count")) {
        let article = e.target.closest("article")
        article.querySelector(".value").textContent = Number(article.querySelector(".value").textContent
        ) + 1
        updateUI()
    }


    else if (e.target.getAttribute("id") == 'reset') {
        let values = document.querySelectorAll('.value')
        let i = 0;

        while (i < values.length) {
            values[i].textContent = 0
            i = i + 1

        }
        updateUI()
    }





})

function updateUI() {

    let values = document.querySelectorAll('.value')
    let i = 0;
    let total = 0
    while (i < values.length) {
        total = total + Number(values[i].textContent)
        i = i + 1

    }

    document.getElementById('total').textContent = total
}



