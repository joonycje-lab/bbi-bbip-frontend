import PetSprite from "./PetSprite";
import StatusBar from "./StatusBar";

function Game({
  selectedPet,
  hunger,
  sleep,
  happy,
  health,
  dead,
  message,
  effect,
  mood,
  day,
  feed,
  play,
  sleepAction,
  medicine,
  nextDay,
  randomTalk,
  petTouch,
  setPage,
}) {
  return (
    <main className="screen">
      <section className={`phone game-phone danger-${health <= 30 && !dead}`}>
        <div className="top-bar">
          <button className="mini-btn" onClick={() => setPage("main")}>
            ←
          </button>

          <div className="day-chip">DAY {day}</div>

          <button className="mini-btn" onClick={nextDay}>
            ☀
          </button>
        </div>

        <div className={`game-stage stage-${mood}`}>
          <div className="cloud cloud-1">☁</div>
          <div className="cloud cloud-2">☁</div>
          <div className="sun">☀</div>

          <div className="room-item bed">▰</div>
          <div className="room-item plant">♧</div>

          <div className="pixel-ground" />

          <PetSprite
            pet={selectedPet}
            size="big"
            mood={mood}
            effect={effect}
            dead={dead}
            onClick={petTouch}
          />
        </div>

        <div className="pet-title-row">
          <h2>{selectedPet.name}</h2>

          <span className={`mood-chip ${mood}`}>
            {mood === "dead"
              ? "사망"
              : mood === "sick"
              ? "아픔"
              : mood === "sad"
              ? "우울"
              : mood === "sleepy"
              ? "졸림"
              : mood === "hungry"
              ? "배고픔"
              : "행복"}
          </span>
        </div>

        <p className="message">{message}</p>

        <div className="mini-actions">
          <button disabled={dead} onClick={randomTalk}>
            💬 대화
          </button>

          <button disabled={dead} onClick={petTouch}>
            🖐 쓰다듬기
          </button>
        </div>

        <div className="status-panel">
          <StatusBar icon="🍙" label="포만감" value={hunger} type="hunger" />
          <StatusBar icon="💤" label="휴식" value={sleep} type="sleep" />
          <StatusBar icon="💗" label="행복" value={happy} type="happy" />
          <StatusBar icon="🌿" label="건강" value={health} type="health" />
        </div>

        <div className="actions">
          <button disabled={dead} onClick={feed}>
            🍚 밥
          </button>

          <button disabled={dead} onClick={play}>
            🎮 놀기
          </button>

          <button disabled={dead} onClick={sleepAction}>
            🛏 잠
          </button>

          <button disabled={dead} onClick={medicine}>
            💊 약
          </button>
        </div>
      </section>
    </main>
  );
}

export default Game;