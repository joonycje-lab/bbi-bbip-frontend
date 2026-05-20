import { useEffect, useMemo, useState } from "react";
import Login from "./components/Login";
import Main from "./components/Main";
import Game from "./components/Game";
import "./App.css";

const PETS = [
  { id: 1, name: "냥냥이", status: "기본 캐릭터", type: "cat", special: false },
  { id: 2, name: "멍멍이", status: "기본 캐릭터", type: "dog", special: false },
  { id: 3, name: "햄찌", status: "기본 캐릭터", type: "hamster", special: false },
  { id: 4, name: "우파루파", status: "기본 캐릭터", type: "axolotl", special: false },
  { id: 5, name: "마이크", status: "사망 후 등장", type: "mike", special: true },
  { id: 6, name: "수룡이", status: "7일 생존 보상", type: "dragon", special: true },
];

const clamp = (v) => Math.max(0, Math.min(100, v));

function App() {
  const [page, setPage] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [selectedPet, setSelectedPet] = useState(PETS[0]);
  const [unlockedPets, setUnlockedPets] = useState(PETS.filter((p) => !p.special));
  const [nextForcedPet, setNextForcedPet] = useState(null);

  const [hunger, setHunger] = useState(65);
  const [sleep, setSleep] = useState(60);
  const [happy, setHappy] = useState(70);
  const [health, setHealth] = useState(85);
  const [day, setDay] = useState(1);

  const [dead, setDead] = useState(false);
  const [message, setMessage] = useState("오늘도 BBiBBiP 친구를 돌봐주세요!");
  const [error, setError] = useState("");
  const [effect, setEffect] = useState("");

  const mood = useMemo(() => {
    if (dead) return "dead";
    if (health <= 45) return "sick";
    if (happy <= 45) return "sad";
    if (sleep <= 45) return "sleepy";
    if (hunger <= 45) return "hungry";
    return "happy";
  }, [dead, health, happy, sleep, hunger]);

  const triggerEffect = (name) => {
    setEffect(name);
    setTimeout(() => setEffect(""), 800);
  };

  const unlockPet = (type) => {
    const pet = PETS.find((p) => p.type === type);
    if (!pet) return;

    setUnlockedPets((prev) => {
      if (prev.some((p) => p.type === type)) return prev;
      return [...prev, pet];
    });
  };

  const resetStatus = () => {
    setHunger(65);
    setSleep(60);
    setHappy(70);
    setHealth(85);
    setDay(1);
    setDead(false);
    setEffect("");
    setMessage("오늘도 건강하게 돌봐주세요!");
  };

  const startGame = (pet) => {
    setSelectedPet(pet);
    resetStatus();
    setPage("game");
  };

  const startNewGame = () => {
    if (nextForcedPet) {
      startGame(nextForcedPet);
      setNextForcedPet(null);
      return;
    }

    const normalPets = unlockedPets.filter((p) => !p.special);
    const pool = normalPets.length ? normalPets : unlockedPets;
    const randomPet = pool[Math.floor(Math.random() * pool.length)];

    startGame(randomPet);
  };

  useEffect(() => {
    if (page !== "game" || dead) return;

    const timer = setInterval(() => {
      setHunger((v) => clamp(v - 8));
      setSleep((v) => clamp(v - 6));
      setHappy((v) => clamp(v - 5));

      if (hunger <= 45) {
        setMessage("배고파서 힘이 없어...");
        triggerEffect("talk");
      }

      if (sleep <= 40) {
        setMessage("졸려... 눈이 감겨...");
        triggerEffect("sleep");
      }

      if (happy <= 35) {
        setMessage("외로운 것 같아... 같이 놀아줘...");
        triggerEffect("talk");
      }

      if (hunger <= 35 || sleep <= 30 || happy <= 30) {
        setHealth((v) => clamp(v - 12));
      }

      if (health <= 35) {
        setMessage("몸이 안 좋아... 약이 필요해!");
        triggerEffect("shock");
      }
    }, 1800);

    return () => clearInterval(timer);
  }, [page, dead, hunger, sleep, happy, health]);

  useEffect(() => {
    if (health <= 0 && !dead) {
      const mike = PETS.find((p) => p.type === "mike");

      setDead(true);
      unlockPet("mike");
      setNextForcedPet(mike);
      setMessage("친구가 쓰러졌어요... 다음 새로 키우기는 마이크입니다.");
      triggerEffect("shock");
    }
  }, [health, dead]);

  const handleLogin = () => {
    if (email !== "test@test.com") {
      setError("가입되지 않은 이메일입니다.");
      return;
    }

    if (password !== "1234") {
      setError("비밀번호가 일치하지 않습니다.");
      return;
    }

    setError("");
    setPage("main");
  };

  const nextDay = () => {
    if (dead) return;

    if (day >= 7) {
      const dragon = PETS.find((p) => p.type === "dragon");

      unlockPet("dragon");
      setNextForcedPet(dragon);
      setMessage("7일 생존 성공! 다음 새로 키우기는 수룡이입니다!");
      triggerEffect("sparkle");

      return;
    }

    setDay((v) => v + 1);
    setHealth((v) => clamp(v + 5));
    setHappy((v) => clamp(v + 3));
    setMessage("하루를 무사히 보냈어요!");
    triggerEffect("sparkle");
  };

  const talks = {
    happy: ["기분 최고야!", "같이 있어서 좋아!", "오늘도 반짝반짝해!"],
    hungry: ["배고파...", "꼬르륵...", "간식 먹고 싶어..."],
    sleepy: ["졸려...", "조금만 잘래...", "눈이 감겨..."],
    sad: ["외로운 것 같아...", "같이 놀아줘...", "기분이 축 처졌어..."],
    sick: ["몸이 안 좋아...", "약이 필요해...", "으슬으슬해..."],
    dead: ["..."],
  };

  const randomTalk = () => {
    const list = talks[mood] || talks.happy;
    setMessage(list[Math.floor(Math.random() * list.length)]);
    triggerEffect("talk");
  };

  const petTouch = () => {
    if (dead) return;

    setHappy((v) => clamp(v + 5));
    setMessage("쓰다듬어줬더니 기분이 좋아졌어요!");
    triggerEffect("heart");
  };

  const feed = () => {
    setHunger((v) => clamp(v + 25));
    setHealth((v) => clamp(v + 3));
    setMessage("냠냠! 배가 든든해졌어요!");
    triggerEffect("jump");
  };

  const play = () => {
    setHappy((v) => clamp(v + 25));
    setHunger((v) => clamp(v - 8));
    setMessage("신나게 놀았어요!");
    triggerEffect("run");
  };

  const sleepAction = () => {
    setSleep((v) => clamp(v + 28));
    setHealth((v) => clamp(v + 4));
    setMessage("쿨쿨... 푹 쉬고 있어요.");
    triggerEffect("sleep");
  };

  const medicine = () => {
    setHealth((v) => clamp(v + 30));
    setHappy((v) => clamp(v - 3));
    setMessage("약 먹고 회복 중이에요!");
    triggerEffect("sparkle");
  };

  if (page === "login") {
    return (
      <Login
        email={email}
        password={password}
        setEmail={setEmail}
        setPassword={setPassword}
        error={error}
        handleLogin={handleLogin}
      />
    );
  }

  if (page === "main") {
    return (
      <Main
        unlockedPets={unlockedPets}
        startGame={startGame}
        startNewGame={startNewGame}
        nextForcedPet={nextForcedPet}
      />
    );
  }

  return (
    <Game
      selectedPet={selectedPet}
      hunger={hunger}
      sleep={sleep}
      happy={happy}
      health={health}
      dead={dead}
      message={message}
      effect={effect}
      mood={mood}
      day={day}
      feed={feed}
      play={play}
      sleepAction={sleepAction}
      medicine={medicine}
      nextDay={nextDay}
      randomTalk={randomTalk}
      petTouch={petTouch}
      setPage={setPage}
    />
  );
}

export default App;