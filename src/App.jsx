import { useState } from 'react'
import ConcertList from './components/ConcertListe'

const Concerts = [
  {id : 1, horaire: "15h00-16h00",date : "samedi", scene : "atlas", artiste : "Lune Rouge", style : "indie"},
  {id : 2, horaire: "15h30-16h30",date : "samedi", scene : "echo", artiste : "Nébula", style : "electro"},
  {id : 3, horaire: "17h00-18h00",date : "samedi", scene : "rivage", artiste : "Milo & June", style : "folk"},
  {id : 4, horaire: "17h30-18h30",date : "samedi", scene : "atlas", artiste : "Les Orages", style : "rock"},
  {id : 5, horaire: "19h00-20h00",date : "samedi", scene : "echo", artiste : "Kobalt", style : "techno"},
  {id : 6, horaire: "20h00-21h00",date : "samedi", scene : "rivage", artiste : "Soleil Noir", style : "soul"},

  { id : 7, horaire: "15h00-16h00",date : "dimanche", scene : "rivage", artiste : "Alba Jazz", style : "jazz"},
  { id : 8, horaire: "15h30-16h30",date : "dimanche", scene : "atlas", artiste : "Velours Pop", style : "pop"},
  { id : 9, horaire: "17h00-18h00",date : "dimanche", scene : "echo", artiste : "Phase 7", style : "house"},
  { id : 10, horaire: "17h30-18h30",date : "dimanche", scene : "rivage", artiste : "Les Dunes", style : "folk"},
  { id : 11, horaire: "19h00-20h00",date : "dimanche", scene : "atlas", artiste : "Nuit Blanche", style : "rock"},
  { id : 12, horaire: "20h00-21h00",date : "dimanche", scene : "echo", artiste : "Mirage", style : "electro"},
]

function App() {
  const [chargement, setChargement] = useState(false)
  const [recherche, setRecherche] = useState("")
  const [jour, setJour] = useState("")
  const [favoris, setFavoris] = useState([])
  const [voirFavoris, setVoirFavoris] = useState(false)

  const concertsFiltres = Concerts.filter(concert => {
    if (voirFavoris && !favoris.includes(concert.id)) {
      return false
    }
    const infos = `${concert.artiste} ${concert.style} ${concert.horaire} ${concert.scene}`.toLowerCase()
    return infos.includes(recherche.trim().toLowerCase()) && concert.date.includes(jour)
  })

  function toggleFavori(concertId) {
    if (favoris.includes(concertId)) {
      setFavoris(favoris.filter(id => id !== concertId))
    } else {
      setFavoris([...favoris, concertId])
    }
  }

  function recharger() {
    setChargement(true)
    setTimeout(() => setChargement(false), 2000)
  }

  return (
    <main className="dashboard">
      <div className="header">
        <button onClick={recharger} disabled={chargement}>
          {chargement ? "Chargement..." : "simuler le temps de chargement"}
        </button>
      </div>

      <section className="panel">
        <h2>Liste des concerts</h2>
        <div className="filtres">
          <input
            type="search"
            aria-label="Rechercher un concert"
            placeholder="Artiste, style, horaire ou scène"
            value={recherche}
            onChange={e => setRecherche(e.target.value)}
          />
          <select aria-label="Choisir le jour" value={jour} onChange={e => setJour(e.target.value)}>
            <option value="">Tous les jours</option>
            <option value="samedi">Samedi</option>
            <option value="dimanche">Dimanche</option>
          </select>
          <button onClick={() => setVoirFavoris(!voirFavoris)}>
            {voirFavoris ? "Voir tous les concerts" : <strong>Voir mes favoris</strong>}
          </button>
        </div>
        {chargement ? <div className="skeleton"></div> : <ConcertList concerts={concertsFiltres} favoris={favoris} toggleFavori={toggleFavori} />}
        {concertsFiltres.length === 0 && <p>Aucun concert trouvé</p>}
      </section>
    </main>
  )
}

export default App
