function ConcertList({ concerts, favoris, toggleFavori }) {
  return (
    <div className="concerts">
      {concerts.map(concert => (
        <div key={concert.id} className="concert">
          <h3>{concert.artiste} - {concert.style}</h3>
          <p>{concert.horaire} - {concert.date} </p>
          <p className="scene">Scène: {concert.scene}</p>
          <button className={favoris.includes(concert.id) ? 'favori' : ''} onClick={() => toggleFavori(concert.id)}>
            {favoris.includes(concert.id) ? 'Retirer des ' : 'Ajouter aux '}<strong>favoris</strong>
          </button>
        </div>
      ))}
    </div>
  )
}

export default ConcertList