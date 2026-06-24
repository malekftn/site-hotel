import React from "react";
import "../CSS/style.css";
import hotelImage from "../assets/hotel.jpg";

function Login() {
  return (
    <>
      <header>
        <div className="logo-container">
          <img
            src={hotelImage}
            alt="Hotel"
            className="logo-img"
          />
          <h2 className="logo">
            <span className="nova">Nova</span>
            <span className="star">Star</span>
          </h2>
        </div>

        <nav className="nav-links">
          <a href="#">Accueil</a>
          <a href="#">Chambres</a>
          <a href="#">Réservation</a>
          <a href="contact.html">Contact</a>
          <button className="btn-login">Se connecter</button>
        </nav>

        <div className="menu-toggle">☰</div>
      </header>

      <section className="hero">
        <div className="left">
          <h1>
            Votre séjour <span>parfait</span> commence ici.
          </h1>

          <p>
            Réservez facilement votre chambre à NovaStar Hotel.
            Confort, luxe et service premium.
          </p>

          <div className="buttons">
            <button className="btn-primary">Voir les chambres</button>
            <button className="btn-secondary">Voir démo</button>
          </div>

          <div className="stats">
            <div>
              <h3>500+</h3>
              <p>Clients satisfaits</p>
            </div>

            <div>
              <h3>120+</h3>
              <p>Chambres</p>
            </div>

            <div>
              <h3>4.9★</h3>
              <p>Note moyenne</p>
            </div>
          </div>
        </div>

        <div className="right">
          <div className="login-box">
            <h2 id="form-title">Bienvenue 👋</h2>

            <div className="tabs">
              <button className="active">Client</button>
              <button>Admin</button>
            </div>

            {/* Login Form */}
            <div id="login-form">
              <input
                id="loginEmail"
                type="email"
                placeholder="Votre email"
              />

              <input
                id="loginPassword"
                type="password"
                placeholder="Mot de passe"
              />

              <button className="login-btn">
                Connexion Client
              </button>

              <p className="link" id="forgot-link">
                Mot de passe oublié ?
              </p>

              <p className="or">ou</p>

              <button
                className="create-btn"
                id="show-register"
              >
                Créer un compte
              </button>
            </div>

            {/* Register Form */}
            <div id="register-form" className="hidden">
              <input
                type="text"
                id="nom"
                placeholder="Nom"
              />

              <input
                type="text"
                id="prenom"
                placeholder="Prénom"
              />

              <input
                type="email"
                id="emailRegister"
                placeholder="Email"
              />

              <input
                type="text"
                id="telephoneRegister"
                placeholder="Téléphone"
              />

              <input
                type="password"
                id="passwordRegister"
                placeholder="Mot de passe"
              />

              <button
                className="login-btn"
                id="registerBtn"
              >
                Créer compte
              </button>

              <p className="link" id="back-login1">
                Retour
              </p>
            </div>

            {/* Forgot Password Form */}
            <div id="forgot-form" className="hidden">
              <input
                type="email"
                placeholder="Votre email"
              />

              <button
                className="login-btn"
                id="send-code"
              >
                Envoyer le code
              </button>

              <p className="link" id="back-login2">
                Retour
              </p>
            </div>

            {/* Code Verification Form */}
            <div id="code-form" className="hidden">
              <input
                type="text"
                placeholder="Entrer le code"
              />

              <button
                className="login-btn"
                id="verify-code"
              >
                Vérifier
              </button>
            </div>

            {/* Reset Password Form */}
            <div id="reset-form" className="hidden">
              <input
                type="password"
                placeholder="Nouveau mot de passe"
              />

              <button
                className="login-btn"
                id="save-password"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Login;