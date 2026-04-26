import { useState, useEffect, useRef } from 'react'
import axios from 'axios'

// Lista de palavras em portugues para demonstracao
const PALAVRAS = [
  'ABRIR','ACIMA','ACORD','ACRES','ADEUS','ADIAR','ADORA','AFETO','AFINS','AGORA',
  'AGUDO','AJUDA','ALADO','ALBUM','ALEGR','ALIAS','ALMAA','ALMAS','ALTOS','AMADA',
  'AMADO','AMORA','AMPLO','ANIMO','ANTES','ANUAL','APOIO','APURO','AREIA','ARGON',
  'AROMA','ARQUI','ARROZ','ARTES','ASFAL','ASILO','ASSIM','ASTRO','ATIVO','ATRAS',
  'ATUAR','AUDIT','AULAS','AUTOR','AVISO','AZEIT','BAIXO','BALAO','BALDE','BANCO',
  'BANDA','BANHO','BARCO','BARRO','BATER','BEIJO','BEMTE','BENTO','BERCO','BICHO',
  'BINGO','BLOCO','BOATO','BOCAO','BOLHA','BOMBA','BONDE','BORDA','BOSCO','BRACO',
  'BRASA','BRAVO','BREVE','BRIGA','BRISA','BROTO','BRUTO','CABER','CABRA','CACAO',
  'CADEA','CAIXA','CALAR','CALDO','CALMA','CALOR','CAMPO','CANAL','CANTO','CAPAZ',
  'CAPIM','CARRO','CARTA','CASAL','CASAR','CASCO','CATAR','CAUSA','CEDRO','CEGAR',
  'CELTA','CENAS','CENTO','CERTO','CHAVE','CHEFE','CHEIO','CHUVA','CICLO','CIFRA',
  'CINTO','CIRCO','CLARO','CLIMA','COBRA','COISA','COLAR','COLHE','COMER','CONTA',
  'CORAL','CORDA','CORPO','CORTE','COSTA','CRAVO','CREME','CRIME','CRISE','CRUZA',
  'CUIDA','CULTO','CURSO','CURVA','DADOS','DANCA','DEBIL','DEIXA','DELTA','DENTE',
  'DICAS','DIGNA','DIGNO','DINHO','DISCO','DITAR','DOIDO','DORMA','DOUTO','DRAMA',
  'DRENO','DUCHA','DUELO','DUNAS','DUPLA','ECOAR','EDUCA','EFEIT','EIXOS','ELITE',
  'EMBAR','EMOCA','ENFIM','ENSAI','ENTRE','ENVIA','ERROS','ESCOL','ESPIR','ESTAR',
  'ESTES','ETAPA','ETICO','EXAME','EXATO','EXTRA','FACES','FACIL','FALAR','FALHA',
  'FALSO','FAROL','FARTA','FATAL','FAUNA','FAVOR','FAZER','FEBRE','FEIRA','FEITA',
  'FEITO','FELIZ','FERRO','FESTA','FETAL','FIADO','FIBRA','FILHO','FILME','FINAL',
  'FINCA','FIRME','FISCA','FISIO','FLUIR','FLUXO','FOCAR','FOGAO','FOICE','FOLGA',
  'FOLHA','FONTE','FORCA','FORMA','FORNO','FORTE','FOSCO','FRASE','FREIO','FRETE',
  'FRIOS','FRUTA','FUGIR','FUNDO','FURIA','FUSCA','FUSTA','FUTUR','GABAR','GAFES',
  'GALOA','GANHO','GARFO','GARRA','GASTO','GELAR','GEMER','GENIO','GERAL','GERME',
  'GESTO','GIRAR','GLOBO','GOELA','GOLPE','GOSTO','GRAMA','GRANA','GRATO','GRAVE',
  'GREVE','GRITO','GRUPO','GUARD','GUETO','GUIAR','HABIL','HABIT','HASTE','HAVER',
  'HEROI','HIATO','HIDRO','HIGIE','HOBBY','HORAS','HOTEL','HUMOR','IDADE','IDEIA',
  'IDIOM','IGUAL','ILESO','ILHAS','IMPAR','IMPOR','IMUNE','INDIO','INDUZ','INERC',
  'INFRA','INGRE','INICIO','INJET','INOVA','INSER','INTUI','INVES','IRADO','ISOLA',
  'JANTA','JARRO','JEITO','JOGAR','JORNA','JOVEM','JUDIA','JULGA','JUNTA','JUNTO',
  'JUSTO','LABIA','LACAR','LADOS','LAGOA','LAJES','LAMBA','LANCE','LAPIS','LARGO',
  'LARVA','LASCA','LAZER','LEAIS','LEGAL','LEIGO','LENTA','LENTO','LESTE','LETRA',
  'LEVES','LIDER','LIGAR','LIMBO','LIMPO','LINHA','LIVRE','LIVRO','LOCAL','LOGOS',
  'LONGE','LOUCO','LUCRO','LUGAR','LUNAR','LUXOS','MACRO','MAIOR','MALHA','MALTA',
  'MAMAE','MANDO','MANGA','MANHA','MAPAS','MARCO','MARTE','MASSA','MATAI','MATAR',
  'MEDIA','MEDIR','MEIGA','MELAO','MELGA','MEMES','MENOR','MENOS','MENTE','MERCY',
  'MERDA','MESMO','METAL','METER','METRO','MIADO','MICRO','MIDIA','MILHO','MINAS',
  'MINHA','MIRAR','MISSA','MISTO','MITOS','MOEDA','MOIDO','MOLDE','MOLHO','MONTE',
  'MORAL','MORAR','MORRO','MORTE','MOSCA','MOTEL','MOTOR','MOVER','MOVEL','MUDAI',
  'MUDAR','MUNDO','MURAL','MURRO','MUSGO','NACAO','NADAR','NARIZ','NASCE','NAVIO',
  'NEGAR','NELAS','NELLA','NENEM','NERVO','NINHO','NIVEL','NOITE','NORMA','NORTE',
  'NOTAS','NOVAS','NOVOS','NUBES','NUVEM','OASIS','OBESO','OBTER','OCASO','OCULO',
  'ODIAR','ODIOS','OESTE','OFENS','OFERT','OFICIO','OLHAR','OLHOS','OMBRO','ONCAS',
  'ONDAS','OPCAO','OPERA','OPTAR','ORDEM','OREIA','ORFEO','ORGAO','ORLAI','OUSAR',
  'OUVIR','OVNIS','PACAS','PACTO','PADRA','PADRE','PAGAR','PAIRA','PAIXA','PALCO',
  'PALHA','PAPEL','PARAR','PARCA','PARDA','PAREI','PARTE','PASSA','PASTA','PAUTA',
  'PAVIO','PECAI','PECAR','PEDAL','PEDIR','PEDRA','PEITO','PEIXE','PELVE','PENAL',
  'PENAS','PENHA','PERDA','PERNA','PESAR','PESCA','PIADA','PIANO','PILAR','PILHA',
  'PINHO','PINTA','PISCO','PISTA','PITON','PIXEL','PLACA','PLANO','POBRE','POCOS',
  'PODER','PODIA','POEMA','POETA','POLAR','POLIR','POMAR','PONTA','PONTO','PORCA',
  'PORCO','PORTE','POSSE','POSTO','POTRO','PRACA','PRADO','PRATO','PRAZO','PREGO',
  'PRESA','PRETO','PRIMA','PRIMO','PRIOR','PRIVA','PROLE','PROVA','PUDIM','PULAR',
  'PULSO','PUNHO','PUPIL','PURGA','QUASE','QUEDA','QUENTE','QUERO','QUIET','QUILO',
  'QUINA','QUINT','QUITA','RACAO','RADAR','RAIOS','RAMPA','RANGE','RAPAZ','RAPTO',
  'RASGO','RATOS','REAGE','REAIS','REDEI','REDOR','REFEM','REGRA','REINO','RELER',
  'RELVA','REMAR','RENDA','RENDE','RENGA','RENTO','REPAR','REPOR','RESTA','RETRO',
  'REVEL','REVER','REVES','RIGOR','RIMAR','RISCO','RIVAL','ROCHA','RODAR','RODEI',
  'RODIO','ROLAR','ROMBO','RONCO','ROSAS','ROSTO','ROTAS','ROTOR','ROUPA','RUMOR',
  'SABER','SABIA','SABOR','SACAR','SAGAZ','SALAO','SALDO','SALTO','SALVA','SAMBA',
  'SANAR','SANGU','SANTA','SANTO','SAQUE','SAUDE','SEARA','SECAO','SEGUI','SEIOS',
  'SENHA','SENSO','SERAO','SERIA','SERVO','SETAI','SETOR','SEXTA','SIGLA','SINAL',
  'SINTO','SIRVA','SITIO','SOBRA','SOCIO','SOGRO','SOLAR','SOLTO','SONAR','SONHO',
  'SONSO','SORTE','SUAVE','SUBIR','SUCOS','SUINO','SULCO','SUMIR','SUPER','SURDO',
  'SURFE','SURTO','TACAO','TALCO','TALHO','TARDE','TARJA','TATUA','TECLA','TECNO',
  'TEIAS','TELAS','TEMER','TEMPO','TENAZ','TENDA','TENHO','TENIS','TENSA','TENSO',
  'TENTA','TERAO','TERMO','TESAO','TESTE','TEXTO','TIARA','TIGRE','TINHA','TIPOS',
  'TIRAR','TOCAR','TOCHA','TODAS','TODOS','TONEL','TONTO','TOPAR','TORCA','TORNA',
  'TORRE','TORSO','TORTA','TOSCO','TOTAL','TOUCA','TOURO','TRAGO','TRAMA','TRAPO',
  'TRATO','TRECO','TRETA','TREVO','TRIGO','TRIPA','TROCA','TROCO','TRONO','TROPA',
  'TROTE','TROUX','TRUTA','TUBAR','TUFOS','TUMOR','TUNEL','TURMA','TURNO','ULTRA',
  'UNIAO','UNICA','UNICO','UNTAR','URINA','URUBU','USADO','USINA','USUAL','UTERO',
  'VACAS','VADIO','VAGEM','VALER','VALOR','VALSA','VARAL','VARAO','VARIA','VASCO',
  'VAZIO','VEADO','VEIAS','VELAR','VELHO','VELHA','VEMOS','VENDA','VENDE','VENHA',
  'VENTO','VERAO','VERBA','VERBO','VERDE','VERSO','VESTE','VETOR','VIAJA','VIBRA',
  'VIDAS','VIDEO','VIGIA','VIGOR','VILAO','VINHO','VIOLA','VIRAL','VIRAR','VIRUS',
  'VISAR','VISCO','VISTA','VITAL','VIVER','VOCAL','VOLEI','VOTAR','VULTO'
]

function Jogo() {
  const [palavraSecreta, setPalavraSecreta] = useState('')
  const [tentativas, setTentativas] = useState([])
  const [tentativaAtual, setTentativaAtual] = useState(['', '', '', '', ''])
  const [linhaAtual, setLinhaAtual] = useState(0)
  const [jogoAcabou, setJogoAcabou] = useState(false)
  const [mensagem, setMensagem] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [posicaoCursor, setPosicaoCursor] = useState(0)
  
  const inputRefs = useRef([])

  // Iniciar novo jogo
  const iniciarJogo = async () => {
    setCarregando(true)
    try {
      const palavraAleatoria = PALAVRAS[Math.floor(Math.random() * PALAVRAS.length)]
      setPalavraSecreta(palavraAleatoria)
      setTentativas([])
      setTentativaAtual(['', '', '', '', ''])
      setLinhaAtual(0)
      setPosicaoCursor(0)
      setJogoAcabou(false)
      setMensagem('Jogo iniciado. Digite uma palavra de 5 letras.')
      setTimeout(() => {
        if (inputRefs.current[0]) {
          inputRefs.current[0].focus()
        }
      }, 100)
    } catch (error) {
      setMensagem('Erro ao iniciar jogo. Tente novamente.')
    } finally {
      setCarregando(false)
    }
  }

  // Validar palavra usando API
  const validarPalavra = async (palavra) => {
    try {
      const response = await axios.get(`https://api.dicionario-aberto.net/word/${palavra.toLowerCase()}`)
      return response.data.length > 0
    } catch {
      return false
    }
  }

  // Verificar o palpite
  const enviarPalpite = async () => {
    const palavra = tentativaAtual.join('')
    
    if (palavra.length !== 5) {
      setMensagem('A palavra deve ter exatamente 5 letras!')
      // Mantem foco na ultima posicao vazia
      const firstEmptyIndex = tentativaAtual.findIndex(l => l === '')
      const focusIndex = firstEmptyIndex !== -1 ? firstEmptyIndex : 4
      setTimeout(() => {
        inputRefs.current[focusIndex]?.focus()
      }, 10)
      return
    }

    if (linhaAtual >= 6) {
      setMensagem(`Fim de jogo! A palavra era ${palavraSecreta}`)
      return
    }

    setCarregando(true)
    
    // Validar se é uma palavra real
    const valida = await validarPalavra(palavra)
    if (!valida) {
      setMensagem('Palavra nao encontrada no dicionario portugues!')
      setCarregando(false)
      // Mantem foco na linha atual para corrigir
      setTimeout(() => {
        inputRefs.current[posicaoCursor]?.focus()
      }, 10)
      return
    }

    // Processar tentativa
    const resultado = verificarPalpite(palavra, palavraSecreta)
    const novaTentativa = {
      palavra: palavra,
      resultado: resultado
    }

    const novasTentativas = [...tentativas, novaTentativa]
    setTentativas(novasTentativas)

    // Verificar vitoria
    if (palavra === palavraSecreta) {
      setMensagem('PARABENS! Voce acertou!')
      setJogoAcabou(true)
    } else if (linhaAtual + 1 >= 6) {
      setMensagem(`Fim de jogo! A palavra era: ${palavraSecreta}`)
      setJogoAcabou(true)
    } else {
      setMensagem(`Tentativa ${linhaAtual + 1}/6`)
      setLinhaAtual(linhaAtual + 1)
      setTentativaAtual(['', '', '', '', ''])
      setPosicaoCursor(0)
      setTimeout(() => {
        if (inputRefs.current[0]) {
          inputRefs.current[0].focus()
        }
      }, 100)
    }
    
    setCarregando(false)
  }

  // Função para verificar letras
  const verificarPalpite = (palpite, secreta) => {
    const resultado = []
    const secretaArray = secreta.split('')
    const palpiteArray = palpite.split('')
    
    // Primeiro: marcar posicoes exatas
    for (let i = 0; i < 5; i++) {
      if (palpiteArray[i] === secretaArray[i]) {
        resultado[i] = 'correct'
        secretaArray[i] = null
        palpiteArray[i] = null
      }
    }
    
    // Segundo: marcar letras presentes em outras posicoes
    for (let i = 0; i < 5; i++) {
      if (palpiteArray[i] !== null) {
        const index = secretaArray.indexOf(palpiteArray[i])
        if (index !== -1) {
          resultado[i] = 'present'
          secretaArray[index] = null
        } else {
          resultado[i] = 'absent'
        }
      }
    }
    
    return resultado
  }

  // Manipular digitação nas caixas
  const handleLetraChange = (index, value) => {
    if (jogoAcabou || carregando) return
    
    // Pega apenas a ultima letra digitada
    const letra = value.toUpperCase().slice(-1)
    
    // Se nao for letra, ignora
    if (letra && !/[A-Z]/i.test(letra)) return
    
    // Atualiza a letra na posicao atual
    const novaLinha = [...tentativaAtual]
    novaLinha[index] = letra
    setTentativaAtual(novaLinha)
    
    let novaPosicao = index
    
    // Se digitou uma letra, avança para proxima caixa
    if (letra && index < 4) {
      novaPosicao = index + 1
    } 
    // Se digitou a ultima letra (posicao 4), mantem na posicao 4
    else if (letra && index === 4) {
      novaPosicao = 4
    }
    // Se apagou e ficou vazio, mantem na mesma posicao
    else if (!letra) {
      novaPosicao = index
    }
    
    setPosicaoCursor(novaPosicao)
    
    // SEMPRE mantem o foco em alguma celula da linha atual
    setTimeout(() => {
      if (inputRefs.current[novaPosicao]) {
        inputRefs.current[novaPosicao].focus()
      }
    }, 0)
  }

  // Manipular teclas especiais
  const handleKeyDown = (index, e) => {
    if (jogoAcabou || carregando) return
    
    // Impede que o Enter submeta formularios acidentalmente
    if (e.key === 'Enter') {
      e.preventDefault()
      enviarPalpite()
      return
    }
    
    if (e.key === 'Backspace') {
      e.preventDefault()
      
      if (tentativaAtual[index] !== '') {
        // Limpar caixa atual
        const novaLinha = [...tentativaAtual]
        novaLinha[index] = ''
        setTentativaAtual(novaLinha)
        setPosicaoCursor(index)
        setTimeout(() => {
          inputRefs.current[index]?.focus()
        }, 0)
      } else if (index > 0) {
        // Voltar para caixa anterior
        setPosicaoCursor(index - 1)
        setTimeout(() => {
          inputRefs.current[index - 1]?.focus()
        }, 0)
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      if (index > 0) {
        setPosicaoCursor(index - 1)
        setTimeout(() => {
          inputRefs.current[index - 1]?.focus()
        }, 0)
      }
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      if (index < 4) {
        setPosicaoCursor(index + 1)
        setTimeout(() => {
          inputRefs.current[index + 1]?.focus()
        }, 0)
      }
    } else if (e.key === 'Home') {
      e.preventDefault()
      setPosicaoCursor(0)
      setTimeout(() => {
        inputRefs.current[0]?.focus()
      }, 0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setPosicaoCursor(4)
      setTimeout(() => {
        inputRefs.current[4]?.focus()
      }, 0)
    }
  }

  // Ao perder o foco, força voltar para a posicao atual
  const handleBlur = (index) => {
    if (jogoAcabou || carregando) return
    
    // Pequeno delay para evitar loop infinito
    setTimeout(() => {
      if (document.activeElement !== inputRefs.current[posicaoCursor] &&
          !jogoAcabou && !carregando) {
        inputRefs.current[posicaoCursor]?.focus()
      }
    }, 50)
  }

  // Ao colar texto, preenche todas as caixas de uma vez
  const handlePaste = (e, startIndex) => {
    e.preventDefault()
    const pastedText = e.clipboardData.getData('text').toUpperCase().slice(0, 5)
    const pastedLetters = pastedText.split('')
    
    const novaLinha = [...tentativaAtual]
    for (let i = 0; i < pastedLetters.length && startIndex + i < 5; i++) {
      if (/[A-Z]/.test(pastedLetters[i])) {
        novaLinha[startIndex + i] = pastedLetters[i]
      }
    }
    setTentativaAtual(novaLinha)
    
    // Foca na ultima posicao preenchida ou mantem no final
    const lastFilledIndex = Math.min(startIndex + pastedLetters.length - 1, 4)
    setPosicaoCursor(lastFilledIndex)
    setTimeout(() => {
      inputRefs.current[lastFilledIndex]?.focus()
    }, 0)
  }

  useEffect(() => {
    iniciarJogo()
  }, [])

  return (
    <div className="container">
      <h2>Palpiteiro</h2>
      
      {carregando && <p>Carregando...</p>}
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={iniciarJogo} style={{ background: '#2196F3' }}>
          Novo Jogo
        </button>
      </div>

      {/* Grade do jogo */}
      <div style={{ marginBottom: '30px' }}>
        {[...Array(6)].map((_, linha) => (
          <div key={linha} style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
            {[...Array(5)].map((_, coluna) => {
              let letra = ''
              let backgroundColor = '#3a3a3a'
              
              // Exibir tentativas ja enviadas
              if (linha < tentativas.length) {
                letra = tentativas[linha].palavra[coluna] || ''
                const resultado = tentativas[linha].resultado[coluna]
                if (resultado === 'correct') {
                  backgroundColor = '#4CAF50'
                } else if (resultado === 'present') {
                  backgroundColor = '#FFC107'
                } else {
                  backgroundColor = '#5a5a5a'
                }
              } 
              // Exibir linha atual sendo digitada
              else if (linha === linhaAtual && !jogoAcabou) {
                letra = tentativaAtual[coluna] || ''
                backgroundColor = '#4a4a4a'
              }
              
              // Destacar a celula que tem o cursor atual
              const isActive = (linha === linhaAtual && coluna === posicaoCursor && !jogoAcabou)
              
              return (
                <input
                  key={coluna}
                  ref={(el) => {
                    if (linha === linhaAtual) {
                      inputRefs.current[coluna] = el
                    }
                  }}
                  type="text"
                  maxLength="1"
                  value={letra}
                  onChange={(e) => {
                    if (linha === linhaAtual && !jogoAcabou && !carregando) {
                      handleLetraChange(coluna, e.target.value)
                    }
                  }}
                  onKeyDown={(e) => {
                    if (linha === linhaAtual && !jogoAcabou && !carregando) {
                      handleKeyDown(coluna, e)
                    }
                  }}
                  onBlur={() => {
                    if (linha === linhaAtual && !jogoAcabou && !carregando) {
                      handleBlur(coluna)
                    }
                  }}
                  onPaste={(e) => {
                    if (linha === linhaAtual && !jogoAcabou && !carregando) {
                      handlePaste(e, coluna)
                    }}
                  }
                  disabled={linha !== linhaAtual || jogoAcabou || carregando}
                  style={{
                    width: '60px',
                    height: '60px',
                    backgroundColor: backgroundColor,
                    border: isActive ? '3px solid #4CAF50' : '2px solid #555',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '28px',
                    fontWeight: 'bold',
                    color: 'white',
                    borderRadius: '8px',
                    textAlign: 'center',
                    textTransform: 'uppercase',
                    outline: 'none',
                    transition: 'all 0.1s ease',
                    cursor: 'pointer'
                  }}
                />
              )
            })}
          </div>
        ))}
      </div>

      {/* Botao enviar */}
      {!jogoAcabou && linhaAtual < 6 && (
        <div style={{ marginBottom: '20px' }}>
          <button 
            onClick={enviarPalpite} 
            disabled={carregando}
            style={{
              background: '#4CAF50',
              padding: '12px 24px',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            Enviar Palpite (Enter)
          </button>
        </div>
      )}

      {/* Mensagem */}
      {mensagem && (
        <div style={{
          marginTop: '20px',
          padding: '10px',
          background: 'rgba(0,0,0,0.5)',
          borderRadius: '8px',
          fontSize: '18px'
        }}>
          {mensagem}
        </div>
      )}

      {/* Teclado virtual */}
      <div style={{ marginTop: '30px', maxWidth: '500px', margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '5px' }}>
          {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(letra => (
            <button
              key={letra}
              onClick={() => {
                if (!jogoAcabou && !carregando) {
                  // Encontrar primeiro espaco vazio OU usar posicao atual
                  let targetIndex = posicaoCursor
                  
                  // Se posicao atual ja tem letra, procura proxima vazia
                  if (tentativaAtual[targetIndex] !== '') {
                    const nextEmptyIndex = tentativaAtual.findIndex((l, idx) => idx > targetIndex && l === '')
                    if (nextEmptyIndex !== -1) {
                      targetIndex = nextEmptyIndex
                    } else if (targetIndex < 4 && tentativaAtual[targetIndex + 1] === '') {
                      targetIndex = targetIndex + 1
                    }
                  }
                  
                  const novaLinha = [...tentativaAtual]
                  novaLinha[targetIndex] = letra
                  setTentativaAtual(novaLinha)
                  
                  // Avança para proxima posicao vazia
                  const nextEmptyIndex = novaLinha.findIndex((l, idx) => idx > targetIndex && l === '')
                  if (nextEmptyIndex !== -1) {
                    setPosicaoCursor(nextEmptyIndex)
                    setTimeout(() => {
                      inputRefs.current[nextEmptyIndex]?.focus()
                    }, 10)
                  } else if (targetIndex < 4 && novaLinha[targetIndex + 1] === '') {
                    setPosicaoCursor(targetIndex + 1)
                    setTimeout(() => {
                      inputRefs.current[targetIndex + 1]?.focus()
                    }, 10)
                  } else {
                    // Mantem na mesma posicao se for a ultima
                    setPosicaoCursor(targetIndex)
                    setTimeout(() => {
                      inputRefs.current[targetIndex]?.focus()
                    }, 10)
                  }
                }
              }}
              style={{
                width: '40px',
                height: '40px',
                padding: '0',
                fontSize: '16px',
                background: '#333',
                cursor: 'pointer',
                transition: 'all 0.1s'
              }}
            >
              {letra}
            </button>
          ))}
          <button
            onClick={() => {
              if (!jogoAcabou && !carregando) {
                if (tentativaAtual[posicaoCursor] !== '') {
                  const novaLinha = [...tentativaAtual]
                  novaLinha[posicaoCursor] = ''
                  setTentativaAtual(novaLinha)
                  setTimeout(() => {
                    inputRefs.current[posicaoCursor]?.focus()
                  }, 10)
                } else if (posicaoCursor > 0) {
                  const novaLinha = [...tentativaAtual]
                  novaLinha[posicaoCursor - 1] = ''
                  setTentativaAtual(novaLinha)
                  setPosicaoCursor(posicaoCursor - 1)
                  setTimeout(() => {
                    inputRefs.current[posicaoCursor - 1]?.focus()
                  }, 10)
                }
              }
            }}
            style={{ background: '#f44336', width: '100px', cursor: 'pointer' }}
          >
            Apagar
          </button>
        </div>
      </div>
    </div>
  )
}

export default Jogo