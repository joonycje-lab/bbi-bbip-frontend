import PetSprite from "./PetSprite";

function Main({
  unlockedPets,
  startGame,
  startNewGame,
  nextForcedPet,
}) {
  return (
    <main className="screen">
      <section className="phone">
        <div className="deco deco-1">✦</div>
        <div className="deco deco-2">♡</div>

        <h1 className="logo small-logo">BB♡BBiP</h1>

        <p className="subtitle">
          오늘은 어떤 친구를 돌볼까요?
        </p>

        {nextForcedPet && (
          <div className="forced-box">
            다음 새로 키우기 캐릭터는{" "}
            <b>{nextForcedPet.name}</b>!
          </div>
        )}

        <button className="new-btn" onClick={startNewGame}>
          + 새로 키우기
        </button>

        <div className="pet-list">
          {unlockedPets.map((pet) => (
            <article className="pet-card" key={pet.id}>
              <PetSprite pet={pet} mood="happy" />

              <div className="pet-info">
                <h2>{pet.name}</h2>
                <p>{pet.status}</p>
              </div>

              <button
                className="continue-btn"
                onClick={() => startGame(pet)}
              >
                이어하기
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Main;