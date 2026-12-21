const API_URL = 'http://127.0.0.1:8000/api/livres';

const form = document.getElementById('livre-form');
const livreIdInput = document.getElementById('livre-id');
const titreInput = document.getElementById('titre');
const auteurInput = document.getElementById('auteur');
const prixInput = document.getElementById('prix');
const formTitle = document.getElementById('form-title');
const btnCancel = document.getElementById('btn-cancel');
const tbody = document.getElementById('livres-tbody');
const alertBox = document.getElementById('alert-box');
const quantiteInput = document.getElementById('quantite');

function showAlert(message, type = 'success') {
    alertBox.textContent = message;
    alertBox.className = `alert alert-${type}`;
    setTimeout(() => alertBox.classList.add('d-none'), 3500);
}

// 1. Afficher tous les livres (GET)
async function chargerLivres() {
    try {
        const res = await fetch(API_URL, { headers: { 'Accept': 'application/json' } });
        const json = await res.json();
        const livres = json.data ?? json; // Compatible avec API Resource ou tableau brut

        tbody.innerHTML = '';
        if (!livres.length) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center py-3">Aucun livre trouvé.</td></tr>';
            return;
        }

        livres.forEach(livre => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${livre.id}</td>
                <td>${livre.titre}</td>
                <td>${livre.auteur}</td>
                <td>${livre.prix} DH</td>
                <td>
                    <button class="btn btn-sm btn-warning me-1" onclick="preparerModification(${livre.id}, '${livre.titre.replace(/'/g, "\\'")}', '${livre.auteur.replace(/'/g, "\\'")}', ${livre.prix})">Modifier</button>
                    <button class="btn btn-sm btn-danger" onclick="supprimerLivre(${livre.id})">Supprimer</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-danger py-3">Erreur de connexion à l\'API.</td></tr>';
        console.error(err);
    }
}

// 2. Ajouter (POST) ou Modifier (PUT)
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = livreIdInput.value;
    const payload = {
        titre: titreInput.value.trim(),
        auteur: auteurInput.value.trim(),
        prix: parseFloat(prixInput.value),
        quantite: parseInt(quantiteInput.value)
    };

    const url = id ? `${API_URL}/${id}` : API_URL;
    const method = id ? 'PUT' : 'POST';

    try {
        const res = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!res.ok) {
            const errData = await res.json();
            showAlert(errData.message || 'Erreur de validation.', 'danger');
            return;
        }

        showAlert(id ? 'Livre modifié avec succès !' : 'Livre ajouté avec succès !');
        resetForm();
        chargerLivres();
    } catch (err) {
        showAlert('Erreur réseau lors de l\'enregistrement.', 'danger');
        console.error(err);
    }
});

// 3. Préparer la modification
function preparerModification(id, titre, auteur, prix, quantite) {
    livreIdInput.value = id;
    titreInput.value = titre;
    auteurInput.value = auteur;
    prixInput.value = prix;
    quantiteInput.value = quantite;
    formTitle.textContent = `Modifier le livre #${id}`;
    btnCancel.classList.remove('d-none');
}

function resetForm() {
    form.reset();
    livreIdInput.value = '';
    formTitle.textContent = 'Ajouter un livre';
    btnCancel.classList.add('d-none');
}

btnCancel.addEventListener('click', resetForm);

// 4. Supprimer un livre (DELETE)
async function supprimerLivre(id) {
    if (!confirm('Voulez-vous vraiment supprimer ce livre ?')) return;
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
            headers: { 'Accept': 'application/json' }
        });
        if (!res.ok) {
            showAlert('Impossible de supprimer ce livre.', 'danger');
            return;
        }
        showAlert('Livre supprimé avec succès !');
        chargerLivres();
    } catch (err) {
        showAlert('Erreur réseau lors de la suppression.', 'danger');
        console.error(err);
    }
}

chargerLivres();