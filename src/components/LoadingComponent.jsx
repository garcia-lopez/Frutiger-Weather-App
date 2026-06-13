export default function LoadingComponent() {
    return (
        <div
        style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            height: '150px', /* Le damos una altura para que respire dentro de la tarjeta */
            fontSize: '1.2rem',
            fontWeight: 'bold',
            color: '#ffffff',
            textShadow: '0 0 10px rgba(0, 198, 255, 0.8)', /* Un brillo azul Frutiger Aero */
            fontStyle: 'italic'}}> loading... </div>
    );
}