import { useEffect, useRef, useState } from 'react'
import { ProgressBar } from 'react-bootstrap'
import { FaPause, FaPlay, FaRedo, FaStepBackward, FaStepForward } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { cambiaRipeti, pausa, riprendi, riproduci } from '../redux/playerSlice'
import { formattaDurata } from '../utili'

// la barra in basso: suona l'anteprima del brano in corso e scorre la coda
const Player = () => {
  const dispatch = useDispatch()
  const audio = useRef(null)
  const [secondi, setSecondi] = useState(0)
  const { coda, indice, inRiproduzione, ripeti } = useSelector((state) => state.player)
  const brano = coda[indice]

  // quando cambio il brano o il pulsante play/pausa faccio partire o fermo l'audio
  useEffect(() => {
    const elemento = audio.current
    if (!elemento) return
    if (inRiproduzione) {
      // play() è una promessa: se il browser lo blocca metto in pausa anche lo stato
      elemento.play().catch((errore) => {
        if (errore.name === 'NotAllowedError') dispatch(pausa())
      })
    } else {
      elemento.pause()
    }
  }, [brano, inRiproduzione, dispatch])

  // senza brano il player non si vede
  if (!brano) return null

  const vaiA = (nuovoIndice) => {
    // se la coda ha un solo brano (con ripeti) il brano non cambia: lo faccio ripartire io
    if (coda[nuovoIndice] === brano) {
      audio.current.currentTime = 0
      audio.current.play()
    }
    dispatch(riproduci({ coda, indice: nuovoIndice }))
  }

  const ultimo = indice === coda.length - 1

  // chiamato dal tasto avanti e anche quando il brano finisce da solo
  const prossimo = () => {
    if (!ultimo) {
      vaiA(indice + 1)
    } else if (ripeti) {
      vaiA(0)
    } else {
      dispatch(pausa())
    }
  }

  // dopo 3 secondi il tasto indietro fa ripartire il brano, prima torna al precedente
  const precedente = () => {
    if (audio.current.currentTime > 3 || indice === 0) {
      audio.current.currentTime = 0
    } else {
      vaiA(indice - 1)
    }
  }

  return (
    <div className="player">
      <audio
        ref={audio}
        src={brano.preview}
        onEnded={prossimo}
        onTimeUpdate={() => setSecondi(audio.current.currentTime)}
        onLoadStart={() => setSecondi(0)}
        onError={() => dispatch(pausa())}
      />

      <div className="player-brano">
        <img src={brano.album.cover_medium} alt="" className="player-copertina" />
        <div>
          <p className="titolo-brano mb-0">{brano.title}</p>
          <p className="info-brano mb-0">{brano.artist.name}</p>
        </div>
      </div>

      <div className="player-comandi">
        <div className="player-tasti">
          <button type="button" className="tasto-player" onClick={precedente} aria-label="Precedente">
            <FaStepBackward />
          </button>
          <button
            type="button"
            className="tasto-player tasto-grande"
            onClick={() => dispatch(inRiproduzione ? pausa() : riprendi())}
            aria-label={inRiproduzione ? 'Pausa' : 'Play'}
          >
            {inRiproduzione ? <FaPause /> : <FaPlay className="icona-play" />}
          </button>
          <button
            type="button"
            className="tasto-player"
            onClick={prossimo}
            disabled={ultimo && !ripeti}
            aria-label="Successivo"
          >
            <FaStepForward />
          </button>
          <button
            type="button"
            className={ripeti ? 'tasto-player attivo' : 'tasto-player'}
            onClick={() => dispatch(cambiaRipeti())}
            aria-label="Ripeti la coda"
          >
            <FaRedo />
          </button>
        </div>
        {/* le anteprime di Deezer durano 30 secondi */}
        <div className="player-tempo">
          <span className="info-brano">{formattaDurata(Math.floor(secondi))}</span>
          <ProgressBar now={secondi} max={30} className="barra-progresso" />
          <span className="info-brano">0:30</span>
        </div>
      </div>
    </div>
  )
}

export default Player
