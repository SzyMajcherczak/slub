let invites = JSON.parse(localStorage.getItem("weddingInvites")) || [];


// Tworzenie pól osób

function createGuestFields(){

    let count = Number(
        document.getElementById("guestCount").value
    );

    let box = document.getElementById("guestFields");

    box.innerHTML="";


    for(let i=1;i<=count;i++){

        box.innerHTML += `

        <div class="person-input">

        <b>Osoba ${i}</b>

        <input
        class="guestName"
        placeholder="Imię i nazwisko">


        <label class="child-box">

        <input
        type="checkbox"
        class="child">

        👶 Dziecko

        </label>

        </div>

        `;

    }

}



// Zapisywanie zaproszenia

function saveInvite(){

    let name =
    document.getElementById("inviteName").value.trim();


    if(name===""){

        alert("Podaj nazwę zaproszenia");

        return;

    }


    let names =
    document.querySelectorAll(".guestName");


    let children =
    document.querySelectorAll(".child");


    let guests=[];


    names.forEach((n,i)=>{


        if(n.value.trim()!==""){


            guests.push({

                name:n.value.trim(),

                        child:children[i].checked,

                        status:"Oczekuje"

            });


        }


    });



    if(guests.length===0){

        alert("Dodaj osoby");

        return;

    }



    invites.push({

        name:name,

        guests:guests

    });



    saveData();


    render();


    document.getElementById("inviteName").value="";

    document.getElementById("guestFields").innerHTML="";


}



// zapis lokalny

function saveData(){

    localStorage.setItem(
        "weddingInvites",
        JSON.stringify(invites)
    );

}



// Wyświetlanie

function render(){


    let list =
    document.getElementById("guestList");


    list.innerHTML="";



    invites.forEach((invite,i)=>{


        let html=`


        <div class="invite">


        <h3>
        💌 ${invite.name}
        </h3>


        `;



        invite.guests.forEach((g,j)=>{


            let status="waiting";


            if(g.status==="Potwierdzam")
                status="confirmed";


            if(g.status==="Odmowa")
                status="declined";



            html += `


            <div class="guest ${status}">


            <b>
            ${g.name}
            ${g.child ? " 👶":""}
            </b>


            <select
            onchange="changeStatus(${i},${j},this.value)">


            <option ${g.status=="Oczekuje"?"selected":""}>
            Oczekuje
            </option>


            <option ${g.status=="Potwierdzam"?"selected":""}>
            Potwierdzam
            </option>


            <option ${g.status=="Odmowa"?"selected":""}>
            Odmowa
            </option>


            </select>


            </div>


            `;


        });



        html += `


        <button
        class="delete small-btn"
        onclick="deleteInvite(${i})">

        🗑 Usuń zaproszenie

        </button>


        </div>


        `;


        list.innerHTML+=html;


    });


    updateSummary();

}



// zmiana statusu

function changeStatus(i,j,status){


    invites[i].guests[j].status=status;


    saveData();

    render();


}



// usuwanie

function deleteInvite(i){


    if(confirm("Usunąć zaproszenie?")){


        invites.splice(i,1);

        saveData();

        render();

    }

}



// wyszukiwanie

function searchGuests(){


    let text =
    document
    .getElementById("search")
    .value
    .toLowerCase();



    document
    .querySelectorAll(".invite")
    .forEach(card=>{


        if(card.innerText.toLowerCase().includes(text)){

            card.style.display="block";

        }else{

            card.style.display="none";

        }


    });


}



// podsumowanie

function updateSummary(){


    let all=0;

    let confirmed=0;

    let waiting=0;

    let declined=0;

    let children=0;



    invites.forEach(i=>{


        i.guests.forEach(g=>{


            all++;


            if(g.status==="Potwierdzam")
                confirmed++;


            if(g.status==="Odmowa")
                declined++;


            if(g.status==="Oczekuje")
                waiting++;


            if(g.child)
                children++;


        });


    });



    document.getElementById("sumInvites").innerHTML=
    invites.length;


    document.getElementById("sumGuests").innerHTML=
    all;


    document.getElementById("sumConfirmed").innerHTML=
    confirmed;


    document.getElementById("sumWaiting").innerHTML=
    waiting;


    document.getElementById("sumDeclined").innerHTML=
    declined;


    document.getElementById("sumChildren").innerHTML=
    children;


}



// kopia zapasowa

function backupData(){


    let data =
    JSON.stringify(invites,null,2);


    let blob =
    new Blob(
        [data],
        {type:"application/json"}
    );


    let link =
    document.createElement("a");


    link.href =
    URL.createObjectURL(blob);


    link.download =
    "lista_gosci_weselnych_kopia.json";


    link.click();


}



// przywracanie

function restoreData(event){


    let file =
    event.target.files[0];


    let reader =
    new FileReader();



    reader.onload=function(){


        try{


            invites =
            JSON.parse(reader.result);


            saveData();

            render();


            alert("Przywrócono listę");


        }
        catch(e){


            alert("Błędny plik kopii");


        }


    };


    reader.readAsText(file);


}



// kasowanie wszystkiego

function clearAll(){


    if(confirm("Usunąć całą listę?")){


        invites=[];

        saveData();

        render();


    }


}



// start

render();
