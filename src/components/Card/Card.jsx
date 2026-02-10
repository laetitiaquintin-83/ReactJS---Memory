function Card({ image, isFlipped, onClick }) {
    return (
        <div
            onClick={onClick}
            style={{
                width: '100px',
                height: '130px',
                cursor: 'pointer',
                perspective: '1000px', // Donne l'effet 3D
                margin: '10px',
                display: 'inline-block'
            }}
        >
            <div style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                textAlign: 'center',
                transition: 'transform 0.6s',
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)', // L'animation de rotation
            }}>
                {/* Face Arrière (Cachée) */}
                <div style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    backgroundColor: '#2c3e50',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    color: 'white'
                }}>
                    ?
                </div>

                {/* Face Avant (Image) */}
                <div style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    backgroundColor: '#ecf0f1',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2.5rem',
                    transform: 'rotateY(180deg)', // Déjà tournée pour être vue après le flip
                }}>
                    {image}
                </div>
            </div>
        </div>
    );
}

export default Card;