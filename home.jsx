import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="container">
      <h1>Palpiteiro</h1>
      <p style={{ fontSize: '1.2em', marginBottom: '30px' }}>
        Teste seu vocabulário! Adivinhe a palavra de 5 letras em até 6 tentativas.
      </p>
      <Link to="/jogo">
        <button>▶ Começar a Jogar</button>
      </Link>
      
      <div style={{ marginTop: '50px', textAlign: 'left', background: 'rgba(255,255,255,0.1)', padding: '20px', borderRadius: '16px' }}>
        <h3>Sobre o Projeto</h3>
        <p><strong>Disciplina:</strong> Aplicativos Mobile</p>
        <p><strong>Aluno:</strong> Guilherme Bastos Alves da Silva</p>
        <p><strong>Professor:</strong> Marcelo Fatudo</p>
        <p><strong>Faculdade:</strong> Centro Universitário Augusto Motta</p>
      </div>
    </div>
  )
}

export default Home