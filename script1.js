document.getElementById("nom").addEventListener("input", updateNom);
document.getElementById("prenom").addEventListener("input", updateNom);

function updateNom() {
    let nom = document.getElementById("nom").value;
    let prenom = document.getElementById("prenom").value;
    document.getElementById("cvNom").textContent = nom + " " + prenom;
}

document.getElementById("email").addEventListener("input", function() {
    document.getElementById("cvEmail").textContent = this.value;
});

document.getElementById("tel").addEventListener("input", function() {
    document.getElementById("cvTel").textContent = this.value;
});

document.getElementById("profil").addEventListener("input", function() {
    document.getElementById("cvProfil").textContent = this.value;
});

function addExp() {
    let input = document.createElement("input");
    input.placeholder = "Nouvelle expérience";

    input.addEventListener("input", function() {
        updateExp();
    });

    document.getElementById("expContainer").appendChild(input);
}

function updateExp() {
    let container = document.getElementById("cvExp");
    container.innerHTML = "";

    let inputs = document.querySelectorAll("#expContainer input");

    inputs.forEach(input => {
        let p = document.createElement("p");
        p.textContent = input.value;
        container.appendChild(p);
    });
}

function addSkill() {
    let input = document.createElement("input");
    input.placeholder = "Nouvelle compétence";

    input.addEventListener("input", function() {
        updateSkills();
    });

    document.getElementById("skillContainer").appendChild(input);
}

function updateSkills() {
    let list = document.getElementById("cvSkills");
    list.innerHTML = "";

    let inputs = document.querySelectorAll("#skillContainer input");

    inputs.forEach(input => {
        let li = document.createElement("li");
        li.textContent = input.value;
        list.appendChild(li);
    });
}

function printCV() {
    window.print();
}