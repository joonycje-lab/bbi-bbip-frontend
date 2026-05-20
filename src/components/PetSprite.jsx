function PetSprite({
  pet,
  size = "small",
  mood = "happy",
  effect = "",
  dead = false,
  onClick,
}) {
  const finalMood = dead ? "dead" : mood;
  const imagePath = `/pets/${pet.type}-${finalMood}.png`;

  return (
    <div
      className={`pet-wrap ${size} mood-${finalMood} effect-${effect || "none"}`}
      onClick={onClick}
    >
      <img
        className={`pet-img ${size}`}
        src={imagePath}
        alt={`${pet.name}-${finalMood}`}
        draggable="false"
        onError={(e) => {
          console.error("이미지 로딩 실패:", imagePath);
          e.currentTarget.style.border = "4px solid red";
          e.currentTarget.style.background = "#ffe0e0";
        }}
      />
    </div>
  );
}

export default PetSprite;