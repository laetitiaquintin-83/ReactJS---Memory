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
                    borderRadius: '8px',
                    overflow: 'hidden' // Pour que l'image ne dépasse pas des coins arrondis
                }}>
                    <img
                        src="/images/dos.jpg"  // <--- Vérifie bien que c'est .jpg et pas .png
                        alt="dos de carte"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                </div>

                {/* Face Avant (Image) */}
                <div style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    backgroundColor: '#ecf0f1',
                    borderRadius: '8px',
                    transform: 'rotateY(180deg)',
                    overflow: 'hidden'
                }}>
                    <img
                        src={image}
                        alt="face de carte"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                </div>
            </div>
        </div>
    );
}

export default Card;