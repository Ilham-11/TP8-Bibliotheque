
const API_URL = "http://127.0.0.1:8000/api/livres";

let selectedId = null;

// Afficher un message

function showMessage(message, type = "success") {
    document.getElementById("message").innerHTML = `
        <div class="alert alert-${type}">
            ${message}
        </div>
    `;
}

// Charger les livres
async function loadLivres() {
    try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (!response.ok) {
            throw new Error("Erreur lors du chargement");
        }

        const table = document.getElementById("livresTable");
        table.innerHTML = "";

        result.data.forEach(livre => {
            table.innerHTML += `
                <tr>
                    <td>${livre.id}</td>
                    <td>${livre.titre}</td>
                    <td>${livre.auteur}</td>
                    <td>${livre.prix}</td>
                    <td>${livre.quantite}</td>
                    <td>
                        <button class="btn btn-warning btn-sm"
                            onclick="editLivre(${livre.id})">
                            Modifier
                        </button>

                        <button class="btn btn-danger btn-sm"
                            onclick="deleteLivre(${livre.id})">
                            Supprimer
                        </button>
                    </td>
                </tr>
            `;
        });

    } catch (error) {
        showMessage("Impossible de charger les livres.", "danger");
    }
}

// Ajouter ou modifier
document.getElementById("livreForm")
.addEventListener("submit", async function(e) {

    e.preventDefault();

    const livre = {
        titre: document.getElementById("titre").value.trim(),
        auteur: document.getElementById("auteur").value.trim(),
        prix: Number(document.getElementById("prix").value),
        quantite: Number(document.getElementById("quantite").value)
    };

    const method = selectedId ? "PUT" : "POST";

    const url = selectedId
        ? `${API_URL}/${selectedId}`
        : API_URL;

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(livre)
        });

        const result = await response.json();

        if (!response.ok) {
            const errors = result.errors
                ? Object.values(result.errors).flat().join("<br>")
                : result.message;

            showMessage(errors || "Erreur.", "danger");
            return;
        }

        showMessage(result.message);
        resetForm();
        loadLivres();

    } catch (error) {
        showMessage("Erreur de connexion au serveur.", "danger");
    }
});

// Sélectionner un livre à modifier
async function editLivre(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const result = await response.json();

        if (!response.ok) {
            throw new Error("Livre introuvable");
        }

        const livre = result.data;

        selectedId = id;

        document.getElementById("titre").value = livre.titre;
        document.getElementById("auteur").value = livre.auteur;
        document.getElementById("prix").value = livre.prix;
        document.getElementById("quantite").value = livre.quantite;

        document.getElementById("saveBtn").textContent = "Modifier";

        window.scrollTo(0, 0);

    } catch (error) {
        showMessage(error.message, "danger");
    }
}

// Supprimer un livre
async function deleteLivre(id) {
    if (!confirm("Voulez-vous vraiment supprimer ce livre ?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            headers: {
                "Accept": "application/json"
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        showMessage(result.message);
        loadLivres();

    } catch (error) {
        showMessage(error.message, "danger");
    }
}

// Réinitialiser le formulaire
function resetForm() {
    document.getElementById("livreForm").reset();

    selectedId = null;

    document.getElementById("saveBtn").textContent = "Ajouter";
}

// Chargement initial
document.addEventListener("DOMContentLoaded", loadLivres);
