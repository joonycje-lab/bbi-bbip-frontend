function Login({
  email,
  password,
  setEmail,
  setPassword,
  error,
  handleLogin,
}) {
  return (
    <main className="screen">
      <section className="phone login-phone">
        <div className="deco deco-1">✦</div>
        <div className="deco deco-2">♡</div>
        <div className="deco deco-3">✧</div>

        <h1 className="logo">BB♡BBiP</h1>

        <p className="subtitle">
          작고 소중한 픽셀 친구 돌보기
        </p>

        <input
          placeholder="✉ 이메일"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="🔒 비밀번호"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        {error && (
          <p className="error-text">
            {error}
          </p>
        )}

        <button
          className="main-btn"
          onClick={handleLogin}
        >
          로그인
        </button>

        <button className="sub-btn">
          회원가입
        </button>

        <p className="hint">
          test@test.com / 1234
        </p>
      </section>
    </main>
  );
}

export default Login;