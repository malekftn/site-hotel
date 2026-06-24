import React, { useEffect, useState } from "react";
import "../CSS/client.css";

function ClientDashboard() {
  const [nom, setNom] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    const storedNom = localStorage.getItem("nom");
    const storedRole = localStorage.getItem("role");

    if (!storedNom || storedRole !== "client") {
      window.location.href = "/log";
      return;
    }

    setNom(storedNom);
    setRole(storedRole);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/log";
  };

  return (
    <div className="container">
      <aside className="sidebar">
        <h2 className="logo">
          <span className="nova">Nova</span>
          <span className="star">Star</span>
        </h2>

        <nav>
          <a href="#">🏠 Dashboard</a>
          <a href="#">🛏 Chambres</a>
          <a href="#">📅 Mes réservations</a>
          <a href="#">💳 Paiements</a>
          <a href="#">💬 Messages</a>
          <a href="#" onClick={handleLogout}>🚪 Déconnexion</a>
        </nav>

        <div className="profile">
          <div className="avatar">
            {nom ? nom.substring(0, 2).toUpperCase() : "CL"}
          </div>

          <div>
            <h4>{nom || "Client"}</h4>
            <p>Client Premium</p>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <section className="welcome-card">
          <h1>Bienvenue {nom} 👋</h1>
          <p>Explorez nos chambres et gérez vos réservations facilement.</p>
          <button>Réserver maintenant</button>
        </section>

        <section className="cards">
          {/* هنا لاحقًا تنجم تجيب rooms من API */}
        </section>
      </main>
    </div>
  );
}

export default ClientDashboard;