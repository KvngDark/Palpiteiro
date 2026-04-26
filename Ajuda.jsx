function Ajuda() {
  return (
    <div className="container">
      <h2>Como Jogar?</h2>
      <div style={{ textAlign: 'left', background: 'rgba(255,255,255,0.1)', padding: '30px', borderRadius: '16px' }}>
        <p><strong>Objetivo:</strong> Adivinhar a palavra secreta de 5 letras em até 6 tentativas.</p>
        
        <h3 style={{ marginTop: '20px' }}>Cores:</h3>
        <p>🟩 <strong>Verde:</strong> Letra correta na posição correta</p>
        <p>🟨 <strong>Amarelo:</strong> Letra existe mas na posição errada</p>
        <p>⬜ <strong>Cinza:</strong> Letra não existe na palavra</p>
        
        <h3 style={{ marginTop: '20px' }}>Dicas:</h3>
        <ul style={{ marginLeft: '30px' }}>
          <li>Comece com palavras que têm vogais comuns (A, E, O)</li>
          <li>Preste atenção nas letras repetidas</li>
          <li>Use a dica do teclado para ver letras já usadas</li>
        </ul>
        
        <h3 style={{ marginTop: '20px' }}>Tecnologias:</h3>
        <p>React + Vite | React Router | CSS puro</p>
        <p><strong>API utilizada:</strong> Dicionário Aberto (validação de palavras em português)</p>
      </div>
    </div>
  )
}

export default Ajuda