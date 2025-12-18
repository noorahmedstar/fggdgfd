function openfeatuer() {
    let allbox = document.querySelector('.allelem');
    let allelem = document.querySelectorAll('.elem');
    let fullelem = document.querySelectorAll('.fullelem');
    let allbtn = document.querySelectorAll('.back');

    allelem.forEach((elem) => {
        elem.addEventListener('click', () => {
            fullelem[elem.id].style.display = 'block';
            allbox.style.display = 'none';
        });
    });

    allbtn.forEach((back) => {
        back.addEventListener('click', () => {
            fullelem[back.id].style.display = 'none';
            allbox.style.display = 'flex';
        });
    });
}
openfeatuer();
function todolist() {
    let addtask = document.querySelector('.alltask');
    let form = document.querySelector('.addtask form');
    let taskinput = document.querySelector('.addtask form input');
    let tasktextarea = document.querySelector('.addtask form textarea');
    let checkbox = document.querySelector('#c');

    let currtask = JSON.parse(localStorage.getItem('currtask')) || [];

    function renderTask() {
        localStorage.setItem('currtask', JSON.stringify(currtask));
        let sum = '';

        currtask.forEach((elem, index) => {
            sum += `
                <div class="task">
                    <h5>
                        ${elem.task}
                        ${elem.imp ? `<span class="imp">imp</span>` : ''}
                    </h5>
                    <button id="${index}">complete task</button>
                </div>`;
        });

        addtask.innerHTML = sum;

        document.querySelectorAll('.task button').forEach((btn) => {
            btn.addEventListener('click', () => {
                currtask.splice(btn.id, 1);
                renderTask();
            });
        });
    }

    renderTask();

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        currtask.push({
            task: taskinput.value,
            details: tasktextarea.value,
            imp: checkbox.checked
        });

        taskinput.value = '';
        tasktextarea.value = '';
        checkbox.checked = false;

        renderTask();
    });
}
todolist();
function dailyplanner() {
    var hour = Array.from({ length: 18 }, (_, i) => `${6 + i}:00-${7 + i}:00`);

    let dailyplan = document.querySelector('.daily-plan');
    let dayPlanData = JSON.parse(localStorage.getItem('dayPlanData')) || [];
    let clear = document.querySelector('.clear');



    let wholeday = '';

    hour.forEach((elem, index) => {
        wholeday += `
        <div class="daily-plan-time">
            <p>${elem}</p>
            <input 
                type="text"
                id="${index}"
                placeholder="......."
                value="${dayPlanData[index] || ''}"
            >
        </div>`;
    });

    dailyplan.innerHTML = wholeday;


    let planInput = document.querySelectorAll('.daily-plan-time input');

    planInput.forEach((elem) => {
        elem.addEventListener('input', () => {
            dayPlanData[elem.id] = elem.value;
            localStorage.setItem("dayPlanData", JSON.stringify(dayPlanData));
        });
    });
    clear.addEventListener('click', () => {
        planInput.forEach((elem) => {
            console.log(elem.value = '');
        });
    });
}

dailyplanner();
function motivation() {
    document.addEventListener("DOMContentLoaded", () => {
        let info = document.querySelector('.info');
        let moto = document.querySelector('.moti-container');

        async function fetchQuote() {
            let response = await fetch('https://api.quotable.io/random');
            let data = await response.json();
            info.innerHTML = data.content;
        }

        fetchQuote();


        moto.addEventListener('click', fetchQuote);

    });

}
motivation();

function pomoDoro() {
    let timer = document.querySelector('.timer h1');
    s = document.querySelector('.s');
    p = document.querySelector('.p');
    r = document.querySelector('.r');
    let clear
    let work = true

    let totalseconds = 25 * 60

    function updatetime() {
        let min = Math.floor(totalseconds / 60)
        let sec = totalseconds % 60
        timer.innerHTML = `${String(min).padStart('2', '0')}:${String(sec).padStart('2', '0')}`
    }
    function starttime(s) {
        if (work) {
            clearInterval(clear)
            totalseconds = 1500
            clear = setInterval(() => {
                if (totalseconds > 0) {
                    totalseconds--
                    console.log(totalseconds);
                    updatetime();
                }
                else {
                    work = false
                    clearInterval(clear)
                    timer.innerHTML = '05:00' + "break"
                }
            }, 1);
        } else {
            totalseconds = 5 * 60
            clearInterval(clear)
            clear = setInterval(() => {
                if (totalseconds > 0) {
                    totalseconds--
                    console.log(totalseconds);
                    updatetime();
                }
                else {
                    work = true
                    clearInterval(clear)
                    timer.innerHTML = '25:00'
                }
            }, 1);
        }
    }

    function stoptime() {
        clearInterval(clear)
    }
    function resettime() {
        totalseconds = 25 * 60
        clearInterval(clear)
        updatetime();
    }
    s.addEventListener('click', starttime);
    p.addEventListener('click', stoptime);
    r.addEventListener('click', resettime);

}
pomoDoro();
var apiKey = 'c38ed83df8084563a0853426251812'

function weatherFunctionality() {


    // I have removed API key for security purpose
    var city = 'ludhiana'
    var location = document.querySelector('.location');
    location.innerHTML = city



    var header2Temp = document.querySelector('#temp')
    var precipitation = document.querySelector('.p')
    var humidity = document.querySelector('.h')
    var wind = document.querySelector('.w')

    var data = ''

    async function weatherAPICall() {
        var response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`)
        data = await response.json()
        console.log(data.current.temp_c);


        header2Temp.innerHTML = `${data.current.temp_c}°C`
        wind.innerHTML = `Wind: ${data.current.wind_kph} km/h`
        humidity.innerHTML = `Humidity: ${data.current.humidity}%`
        precipitation.innerHTML = `Heat Index : ${data.current.heatindex_c}%`
    }

    weatherAPICall();
}
weatherFunctionality();
function timeDate() {
    
    var date = document.querySelector('.date');
    var time = document.querySelector('.time');
    const totalDaysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    var date = new Date()
    var dayOfWeek = totalDaysOfWeek[date.getDay()]
    var hours = date.getHours()
    var minutes = date.getMinutes()
    var seconds = date.getSeconds()
    var tarik = date.getDate()
    var month = monthNames[date.getMonth()]
    var year = date.getFullYear()

    date.innerHTML = `${tarik} ${month}, ${year}`

    if (hours > 12) {
        time.innerHTML = `${dayOfWeek}, ${String(hours - 12).padStart('2', '0')}:${String(minutes).padStart('2', '0')}:${String(seconds).padStart('2', '0')} PM`

    } else {
        time.innerHTML = `${dayOfWeek}, ${String(hours).padStart('2', '0')}:${String(minutes).padStart('2', '0')}:${String(seconds).padStart('2', '0')} AM`
    }
}

setInterval(() => {
    timeDate()
}, 1000);



document.querySelectorAll(".elem").forEach(card => {
  card.addEventListener("click", () => {
    card.style.boxShadow = "0 0 40px rgba(34,211,238,0.8)";
    setTimeout(() => {
      card.style.boxShadow = "";
    }, 200);
  });
});
