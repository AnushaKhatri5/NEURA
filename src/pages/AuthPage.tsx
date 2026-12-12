import { useState } from "react";
import { FaEye, FaEyeSlash, FaFacebook, FaLinkedin } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

type Mode = "signin" | "signup";
type Props = {
  onSubmit?: (mode: Mode, data: Record<string, string>) => void;
  onSocial?: (provider: string) => void;
};

const styles = `
@import url("https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:wght@400;600;700&display=swap");
.oa{font-family:"Playfair Display",Georgia,serif}
.oa{position:relative;isolation:isolate;min-height:100vh;display:grid;place-content:center;background:var(--bg);color:var(--tx)}
.oa-doodles{position:absolute;inset:0;width:100%;height:100%;z-index:-1;color:var(--or);opacity:.22;pointer-events:none}
.oa-card{position:relative;width:min(1040px,94vw);height:620px;overflow:hidden;background:var(--card);border:1px solid var(--bd);border-radius:12px;box-shadow:0 14px 40px #0002}
.oa-card form{position:absolute;top:0;left:0;width:50%;height:100%;box-sizing:border-box;padding:0 48px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:12px;background:var(--card);transition:transform .7s ease,opacity .4s,visibility .7s}
.oa-card h2{margin:0;font-family:"Great Vibes",cursive;font-weight:400;font-size:3.2rem;line-height:1.2;color:var(--ot)}
.oa-card input{font:inherit;width:100%;box-sizing:border-box;padding:12px 14px;border:1px solid var(--bd);border-radius:10px;background:var(--bg);color:var(--tx)}
.oa-btn{font:inherit;margin-top:20px;font-weight:700;padding:12px 46px;border-radius:30px;border:1px solid #fff;background:linear-gradient(135deg,#f97316,#ea580c 45%,#b83a08);color:#fff;cursor:pointer}
.oa-social{display:flex;gap:10px;margin-top:20px;margin-bottom:20px}
.oa-social button{width:40px;height:40px;border-radius:50%;border:1px solid var(--bd);background:var(--card);color:var(--tx);font-weight:700;cursor:pointer;display:grid;place-items:center;padding:0}
.oa-card a{color:var(--mu);font-size:.9rem;margin-top:20px}
.oa-pass{position:relative;width:100%}
.oa-card .oa-pass input{padding-right:48px}
.oa-eye{position:absolute;right:6px;top:50%;transform:translateY(-50%);display:grid;place-items:center;width:36px;height:36px;border:0;background:none;color:var(--mu);cursor:pointer}
.oa-up{opacity:0;visibility:hidden}
.up .oa-in{transform:translateX(100%);opacity:0;visibility:hidden}
.up .oa-up{transform:translateX(100%);opacity:1;visibility:visible}
.oa-panel{position:absolute;top:0;left:50%;width:50%;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:14px;padding:0 40px;box-sizing:border-box;text-align:center;color:#fff;background:linear-gradient(135deg,#f97316,#ea580c 45%,#b83a08);transition:transform .7s ease;z-index:2}
.up .oa-panel{transform:translateX(-100%)}
.oa-switch{display:none}
@media(max-width:640px){
.oa-panel{display:none}
.oa-card{height:580px}
.oa-card form{width:100%;padding:0 24px}
.up .oa-in,.up .oa-up{transform:none}
.oa-switch{display:block;border:0;background:none;color:var(--ot);font:inherit;cursor:pointer}
}
@media(prefers-reduced-motion:reduce){.oa-card form,.oa-panel{transition:none}}
`;

export default function AuthPage({ onSubmit, onSocial }: Props) {
  const [mode, setMode] = useState<Mode>("signin");
  const [show, setShow] = useState(false);
  const up = mode === "signup";
  const flip = () => {
    setShow(false);
    setMode(up ? "signin" : "signup");
  };

  const renderForm = (kind: Mode) => (
    <form
      className={kind === "signin" ? "oa-in" : "oa-up"}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(
          kind,
          Object.fromEntries(new FormData(e.currentTarget)) as Record<
            string,
            string
          >,
        );
      }}
    >
      <h2>{kind === "signin" ? "Sign in" : "Create account"}</h2>
      <div className="oa-social">
        {[
          { name: "Facebook", Icon: FaFacebook, color: "#1877f2" },
          { name: "Google", Icon: FcGoogle },
          { name: "LinkedIn", Icon: FaLinkedin, color: "#0a66c2" },
        ].map(({ name, Icon, color }) => (
          <button
            key={name}
            type="button"
            aria-label={`Continue with ${name}`}
            onClick={() => onSocial?.(name)}
          >
            <Icon size={20} color={color} />
          </button>
        ))}
      </div>
      {kind === "signup" && (
        <input
          name="name"
          required
          placeholder="Name"
          aria-label="Name"
          autoComplete="name"
        />
      )}
      <input
        name="email"
        type="email"
        required
        placeholder="Email"
        aria-label="Email"
        autoComplete="email"
      />
      <div className="oa-pass">
        <input
          name="password"
          type={show ? "text" : "password"}
          required
          placeholder="Password"
          aria-label="Password"
          minLength={kind === "signup" ? 8 : undefined}
          autoComplete={kind === "signup" ? "new-password" : "current-password"}
        />
        <button
          className="oa-eye"
          type="button"
          aria-label={show ? "Hide password" : "Show password"}
          onClick={() => setShow(!show)}
        >
          {show ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
        </button>
      </div>
      {kind === "signin" && (
        <a href="/forgot-password">Forgot your password?</a>
      )}
      <button className="oa-btn" type="submit">
        {kind === "signin" ? "Sign in" : "Sign up"}
      </button>
      <button className="oa-switch" type="button" onClick={flip}>
        {kind === "signin" ? "New here? Sign up" : "Have an account? Sign in"}
      </button>
    </form>
  );

  return (
    <div className={up ? "oa up" : "oa"}>
      <style>{styles}</style>
      <svg className="oa-doodles" aria-hidden="true">
        <defs>
          <pattern
            id="oa-doodle"
            width="240"
            height="240"
            patternUnits="userSpaceOnUse"
          >
            <g
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* book, light bulb, pencil, star, squiggle, spiral, plus */}
              <path d="M18 30q14-8 26 0q12-8 26 0v34q-14-8-26 0q-12-8-26 0zM44 30v34" />
              <path d="M160 52a18 18 0 1 1 20 0v8h-20zM163 68h14M170 18v-8M140 32l-7-4M200 32l7-4" />
              <path d="M30 170l40-40l12 12l-40 40l-17 5zM62 138l12 12" />
              <path d="M184 130l6 13l14 2l-10 10l3 14l-13-7l-13 7l3-14l-10-10l14-2z" />
              <path d="M95 106q10-14 20 0t20 0t20 0" />
              <path d="M126 204a4 4 0 0 1 8 0a9 9 0 0 1-18 0a14 14 0 0 1 28 0" />
              <path d="M214 212v18M205 221h18M108 26v12M102 32h12" />
              {/* brain */}
              <path d="M46 82q-10-8-18 2q-12 0-10 12q-8 10 4 16q2 12 16 8q6 6 10 0q4 6 12 0q14 4 16-8q12-6 4-16q2-12-10-12q-8-10-18-2z" />
              <path d="M49 82v38M38 92q10 0 6 9M28 104q8-6 14 4M60 92q-10 0-6 9M70 104q-8-6-14 4" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#oa-doodle)" />
      </svg>
      <div className="oa-card">
        {renderForm("signin")}
        {renderForm("signup")}
        <div className="oa-panel">
          <h2 style={{ color: "#fff" }}>
            {up ? "Welcome back!" : "Hello, friend!"}
          </h2>
          <p>
            {up
              ? "Sign in to pick up where you left off."
              : "Create an account to get started."}
          </p>
          <button
            className="oa-btn"
            type="button"
            style={{ background: "transparent" }}
            onClick={flip}
          >
            {up ? "Sign in" : "Sign up"}
          </button>
        </div>
      </div>
    </div>
  );
}
