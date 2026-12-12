const openBtn = document.getElementById('open-new-page');

const returnBtn = document.getElementById('return-btn');

const overlay = document.getElementById('halloween-overlay');


openBtn.addEventListener('click', function () {

    overlay.classList.add('active');

    window.scrollTo(0, 0);

});


returnBtn.addEventListener('click', function () {

    overlay.classList.remove('active');

    window.scrollTo(0, 0);

}); 

