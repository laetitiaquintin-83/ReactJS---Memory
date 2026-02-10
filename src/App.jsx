import { useState, useEffect } from 'react';
import Title from './components/Title/Title';
import Button from './components/Button/Button';
import Card from './components/Card/Card';

function App() {
  const [cards, setCards] = useState([]);
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [turns, setTurns] = useState(0);

  // On vérifie si le tableau cards n'est pas vide ET si toutes les cartes sont "matched"
  const isVictorious = cards.length > 0 && cards.every(card => card.matched);

  // Fonction pour créer/mélanger le jeu
  const createGame = () => {
    // On liste les noms de tes fichiers images (sans oublier l'extension)
    const assets = ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg'];

    const shuffled = [...assets, ...assets]
      .sort(() => Math.random() - 0.5)
      .map((img) => ({
        id: Math.random(),
        img: `/images/${img}`, // Chemin vers l'image de face
        flipped: false,
        matched: false
      }));

    setCards(shuffled);
    setTurns(0);
    setChoiceOne(null);
    setChoiceTwo(null);
  };

  // Gestion du clic sur une carte
  const handleChoice = (card) => {
    // On empêche de cliquer deux fois sur la même carte ou si deux sont déjà retournées
    if (card.id === choiceOne?.id) return;

    choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
  };

  // Comparaison des deux cartes
  useEffect(() => {
    if (choiceOne && choiceTwo) {
      if (choiceOne.img === choiceTwo.img) {
        // C'est une paire !
        setCards(prev => prev.map(c => c.img === choiceOne.img ? { ...c, matched: true } : c));
        resetTurn();
      } else {
        // Pas une paire : on attend 1s avant de les retourner
        setTimeout(() => resetTurn(), 1000);
      }
    }
  }, [choiceOne, choiceTwo]);

  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setTurns(prevTurns => prevTurns + 1); // On ajoute 1 au compteur
  };

  return (
    <div className="App" style={{
      textAlign: 'center',
      minHeight: '100vh',
      backgroundColor: '#1a1a1a',
      backgroundImage: 'url(/images/fond.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'fixed',
      color: 'white',
      padding: '20px'
    }}>
      <Title />
      <Button label="Nouvelle Partie" onClick={createGame} />
      <p style={{
        fontSize: '1.2rem',
        fontWeight: 'bold',
        color: '#ff0000',
        textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
      }}>Nombre de coups : {turns}</p>

      {isVictorious && (
        <div style={{
          backgroundColor: '#ff0000',
          color: 'white',
          padding: '20px',
          borderRadius: '10px',
          margin: '20px auto',
          maxWidth: '300px',
          fontSize: '1.5rem',
          fontWeight: 'bold',
          border: '3px solid white',
          boxShadow: '0 0 20px rgba(255,0,0,0.5)'
        }}>
          🎊 BRAVO ! Tu as gagné en {turns} coups ! 🎊
        </div>
      )}

      <div className="grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 100px)',
        gap: '10px',
        justifyContent: 'center',
        marginTop: '20px'
      }}>
        {cards.map(card => (
          <Card
            key={card.id}
            image={card.img}
            // La carte est visible si choisie OU si déjà trouvée (matched)
            isFlipped={card === choiceOne || card === choiceTwo || card.matched}
            onClick={() => handleChoice(card)}
          />
        ))}
      </div>
    </div>
  );
}
export default App;