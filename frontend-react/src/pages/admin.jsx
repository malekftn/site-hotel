import React from "react";
import "../CSS/admin.css";
import { useNavigate } from "react-router-dom";

import { useState, useEffect } from "react";



function Admin() {
  const navigate = useNavigate();

  const [nom, setNom] = useState("");

  const [stats, setStats] = useState({
  chambres: 0,
  reservations: 0,
  clients: 0,
  });

  const [rooms, setRooms] = useState([]);

  const [reservations, setReservations] = useState([]);

  const [roomData, setRoomData] = useState({
  numchambre: "",
  prix: "",
  nblits: "",
  etage: "",
  style: "simple",
  });


const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  async function loadStats() {
    const res = await fetch("http://localhost:5000/api/stats");
    const data = await res.json();
    setStats(data);
  }

  async function loadRoomsAdmin() {
    const res = await fetch("http://localhost:5000/api/chambres");
    const data = await res.json();
    setRooms(data);
  }

  async function loadReservations() {
    const res = await fetch("http://localhost:5000/api/reservations");
    const data = await res.json();
    setReservations(data);
  }

  async function addRoom() {
    const res = await fetch(
      "http://localhost:5000/api/chambres",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(roomData),
      }
    );

    if (res.ok) {
      alert("Chambre ajoutée ✅");
      loadRoomsAdmin();
      loadStats();
    } else {
      alert("Erreur ❌");
    }
  }


  useEffect(() => {
  const userNom = localStorage.getItem("nom");
  const role = localStorage.getItem("role");

  if (!userNom || (role !== "admin" && role !== "superadmin")) {
    navigate("/");
    return;
  }

  setNom(userNom);

  loadStats();
  loadRoomsAdmin();
  loadReservations();
  }, []);


console.log("nom=",nom);
console.log("stats=",stats);

  return (
    <div className="container">

      <aside className="sidebar">
        <h2 className="logo">
          <span className="nova">Nova</span>
          <span className="star">Star</span>
        </h2>

        <nav>
          <a href="#">🏠 Dashboard</a>
          <a href="#">🛏 Gérer chambres</a>
          <a href="#">📅 Réservations</a>
          <a href="#">👤 Clients</a>
          <a href="#">💳 Paiements</a>
          <button onClick={logout}>🚪 Déconnexion</button>
        </nav>

        <div className="profile">
          <div className="avatar" id="avatar">
            AD
          </div>

          <div>
            <h4>{nom}</h4>
            <p>Gestionnaire</p>
          </div>
        </div>
      </aside>

      <main className="main-content">

        <section className="welcome-card">
          <h1 id="welcomeText">Bienvenue {nom} 👋</h1>
          <p>Gérez votre hôtel et suivez les réservations.</p>
        </section>

        <section className="add-room-card">
          <h2>Ajouter une chambre 🛏️</h2>

          <div className="room-form">
            <input id="numero" placeholder="Numéro" />

            <input id="prix" placeholder="Prix" />

            <input
              id="nblits"
              placeholder="Nombre de lits"
            />

            <input id="etage" placeholder="Étage" />

            <select id="style">
              <option value="simple">Simple</option>
              <option value="double">Double</option>
              <option value="suite">Suite</option>
            </select>

            <button id="addRoomBtn">
              Ajouter
            </button>
          </div>
        </section>

        <section className="stats">

          <div className="stat-card">
            <h3>{stats.chambres}</h3>
            <p>Chambres</p>
          </div>

          <div className="stat-card">
            <h3>{stats.reservations}</h3>
            <p>Réservations</p>
          </div>

          <div className="stat-card">
            <h3>{stats.clients}</h3>
            <p>Clients</p>
          </div>

        </section>

        <section className="table-section">

          <h2>Gestion des chambres</h2>

          <table>

            <thead>
              <tr>
                <th>Numéro</th>
                <th>Style</th>
                <th>Prix</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {rooms.map((room) => (
                <tr key={room.numchambre}>
                  <td>{room.numchambre}</td>
                  <td>{room.style}</td>
                  <td>{room.prix} DT</td>
                  <td>🗑</td>
                </tr>
              ))}

            </tbody>

          </table>

        </section>

        <section className="table-section">

          <h2>Réservations récentes</h2>

          <table>

            <thead>
              <tr>
                <th>Client</th>
                <th>Chambre</th>
                <th>Statut</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {reservations.map((r) => (
                <tr key={r.numreservation}>
                  <td>{r.nom} {r.prenom}</td>
                  <td>{r.numchambre}</td>
                  <td>{r.etat}</td>
                  <td>✔ ✖</td>
                </tr>
              ))}

            </tbody>

          </table>

        </section>

      </main>

    </div>
    

  );
}

export default Admin;