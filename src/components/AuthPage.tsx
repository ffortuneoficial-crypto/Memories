import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight, Eye, EyeOff, Github, Mail, LockKeyhole, UserRound,
  ShieldCheck, BrainCircuit, AlertCircle, CheckCircle2,
} from "lucide-react";
import type { AuthError, Session } from "@supabase/supabase-js";
import { getAppUrl, isSupabaseConfigured, supabase } from "../lib/supabase";

type Mode = "login" | "register" | "forgot";

function errorMessage(error: AuthError) {
  const message = error.message.toLowerCase();
  if (message.includes("invalid login credentials")) return "El correo o la contraseña no son correctos.";
  if (message.includes("user already registered")) return "Ya existe una cuenta con ese correo.";
  if (message.includes("password should be at least")) return "La contraseña no cumple los requisitos mínimos.";
  if (message.includes("email not confirmed")) return "Confirma tu correo electrónico antes de iniciar sesión.";
  if (message.includes("rate limit")) return "Has realizado demasiados intentos. Espera un momento y vuelve a intentarlo.";
  return error.message;
}

export function AuthPage() {
  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ type: "success" | "error" | "info"; text: string } | null>(null);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    if (!supabase) return;
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (mounted) setSession(data.session);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const changeMode = (next: Mode) => {
    setMode(next);
    setNotice(null);
    setPassword("");
    setConfirmation("");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(null);
    if (!supabase) {
      setNotice({ type: "error", text: "Falta configurar Supabase. Copia .env.example a .env.local y añade la URL y la clave pública del proyecto." });
      return;
    }
    if (mode === "register" && password !== confirmation) {
      setNotice({ type: "error", text: "Las contraseñas no coinciden." });
      return;
    }
    if (password.length < 8 && mode !== "forgot") {
      setNotice({ type: "error", text: "La contraseña debe tener al menos 8 caracteres." });
      return;
    }
    setBusy(true);
    try {
      if (mode === "register") {
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: name.trim(), name: name.trim() },
            emailRedirectTo: getAppUrl(),
          },
        });
        if (error) throw error;
        setNotice({ type: "success", text: "Cuenta creada. Revisa tu correo para confirmar la dirección antes de iniciar sesión." });
        setMode("login");
        setPassword("");
        setConfirmation("");
      } else if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${getAppUrl()}/`,
        });
        if (error) throw error;
        setNotice({ type: "success", text: "Si existe una cuenta con ese correo, recibirás instrucciones para restablecer la contraseña." });
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
      }
    } catch (error) {
      setNotice({ type: "error", text: error instanceof Error ? errorMessage(error as AuthError) : "No se pudo completar la solicitud." });
    } finally {
      setBusy(false);
    }
  };

  const signInWith = async (provider: "google" | "facebook" | "github") => {
    if (!supabase) {
      setNotice({ type: "error", text: "Configura Supabase y habilita este proveedor OAuth para activarlo." });
      return;
    }
    setNotice(null);
    setBusy(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: getAppUrl() },
    });
    if (error) {
      setNotice({ type: "error", text: errorMessage(error) });
      setBusy(false);
    }
  };

  const signOut = async () => {
    if (!supabase) return;
    setBusy(true);
    const { error } = await supabase.auth.signOut();
    setBusy(false);
    if (error) setNotice({ type: "error", text: errorMessage(error) });
    else setNotice({ type: "success", text: "Has cerrado sesión." });
  };

  if (session) {
    const displayName = session.user.user_metadata?.full_name || session.user.user_metadata?.name || session.user.email;
    return (
      <main className="mem-auth-shell">
        <div className="mem-grid-glow" />
        <header className="mem-header"><a className="mem-brand" href="/" aria-label="Memories inicio"><span className="brand-symbol">M<span>.</span></span><span>MEMORIES</span></a><span className="header-caption">TU INTELIGENCIA PERSONAL</span></header>
        <section className="session-card">
          <div className="session-icon"><BrainCircuit size={30} /></div>
          <p className="eyebrow">SESIÓN ACTIVA</p>
          <h1>Qué bueno tenerte aquí.</h1>
          <p className="session-copy">Has iniciado sesión como <strong>{displayName}</strong>.</p>
          <p className="session-note">La autenticación está conectada. El espacio principal de Memories será la siguiente pantalla del producto.</p>
          <button className="primary-button" onClick={signOut} disabled={busy}>{busy ? "Cerrando sesión…" : "Cerrar sesión"} <ArrowRight size={17} /></button>
        </section>
        <footer className="mem-footer"><span>© 2026 MEMORIES</span><span>LA IA PROPONE. TÚ DECIDES.</span></footer>
      </main>
    );
  }

  return (
    <main className="mem-auth-shell">
      <div className="mem-grid-glow" />
      <div className="mem-orbit orbit-one" /><div className="mem-orbit orbit-two" />
      <header className="mem-header">
        <a className="mem-brand" href="/" aria-label="Memories inicio"><span className="brand-symbol">M<span>.</span></span><span>MEMORIES</span></a>
        <span className="header-caption">TU INTELIGENCIA PERSONAL</span>
      </header>

      <div className="auth-layout">
        <section className="hero-panel">
          <p className="eyebrow"><i /> TU MEMORIA. TU MUNDO. TU CONTROL.</p>
          <h1>Vuelve a conectar<br /><em>con lo que importa.</em></h1>
          <p className="hero-copy">Un espacio inteligente que aprende de tu contexto, conecta tus ideas y te ayuda a avanzar. Siempre bajo tu control.</p>

          <div className="robot-stage" aria-label="Robot asistente de Memories">
            <div className="robot-aura" />
            <div className="robot">
              <div className="robot-antenna"><b /></div>
              <div className="robot-ear ear-left"><i /></div><div className="robot-ear ear-right"><i /></div>
              <div className="robot-head"><div className="robot-face"><span className="robot-eye" /><span className="robot-eye" /><div className="robot-smile" /><i className="robot-cheek cheek-left" /><i className="robot-cheek cheek-right" /></div></div>
              <div className="robot-neck" />
              <div className="robot-body"><div className="robot-chest">M</div><div className="robot-arm arm-left" /><div className="robot-arm arm-right"><b /></div></div>
            </div>
            <div className="robot-platform">MEMORIES AI <i /></div>
            <div className="float-chip chip-a">✦ <small>MEMORIA ACTIVA</small></div>
            <div className="float-chip chip-b"><i /> CONTEXTO CONECTADO</div>
          </div>
          <div className="principle-line"><span>✳</span><div><strong>La IA propone. Tú decides.</strong><small>Tu información y tus decisiones siempre te pertenecen.</small></div></div>
        </section>

        <section className="auth-card">
          <div className="card-glow" />
          <div className="card-heading">
            <div className="mini-mark">M</div>
            <p className="eyebrow">TU ESPACIO PERSONAL</p>
            <h2>{mode === "login" ? "Qué bueno verte." : mode === "register" ? "Empecemos algo grande." : "Recupera tu acceso."}</h2>
            <p>{mode === "login" ? "Inicia sesión para continuar tu camino." : mode === "register" ? "Crea tu cuenta y construye tu memoria." : "Te enviaremos un enlace para restablecer tu contraseña."}</p>
          </div>

          {mode !== "forgot" && <div className="auth-tabs" role="tablist" aria-label="Acceso">
            <button type="button" role="tab" aria-selected={mode === "login"} className={mode === "login" ? "active" : ""} onClick={() => changeMode("login")}>Iniciar sesión</button>
            <button type="button" role="tab" aria-selected={mode === "register"} className={mode === "register" ? "active" : ""} onClick={() => changeMode("register")}>Crear cuenta</button>
          </div>}

          <form onSubmit={onSubmit}>
            {mode === "register" && <label className="field"><span>Nombre</span><div className="input-wrap"><UserRound size={17} /><input autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder="Cómo te llamas" required /></div></label>}
            <label className="field"><span>Correo electrónico</span><div className="input-wrap"><Mail size={17} /><input type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="tu@correo.com" required /></div></label>
            {mode !== "forgot" && <label className="field"><span>Contraseña</span><div className="input-wrap"><LockKeyhole size={17} /><input type={showPassword ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} value={password} onChange={e => setPassword(e.target.value)} placeholder="Mínimo 8 caracteres" required /><button className="visibility-button" type="button" onClick={() => setShowPassword(v => !v)} aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>}
            {mode === "register" && <label className="field"><span>Confirmar contraseña</span><div className="input-wrap"><LockKeyhole size={17} /><input type={showConfirmation ? "text" : "password"} autoComplete="new-password" minLength={8} value={confirmation} onChange={e => setConfirmation(e.target.value)} placeholder="Repite tu contraseña" required /><button className="visibility-button" type="button" onClick={() => setShowConfirmation(v => !v)} aria-label={showConfirmation ? "Ocultar confirmación" : "Mostrar confirmación"}>{showConfirmation ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>}
            {mode === "login" && <button type="button" className="forgot-link" onClick={() => changeMode("forgot")}>¿Olvidaste tu contraseña?</button>}
            {notice && <div className={`notice notice-${notice.type}`} role="status">{notice.type === "success" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}<span>{notice.text}</span></div>}
            <button className="primary-button" type="submit" disabled={busy}>{busy ? "Un momento…" : mode === "login" ? "Entrar a Memories" : mode === "register" ? "Crear mi cuenta" : "Enviar enlace"} <ArrowRight size={17} /></button>
          </form>

          {mode === "forgot" ? <button type="button" className="back-link" onClick={() => changeMode("login")}>Volver al inicio de sesión</button> : <>
            <div className="divider"><span /> O CONTINÚA CON <span /></div>
            <div className="social-grid">
              <button type="button" onClick={() => signInWith("google")} disabled={busy}><b className="google-mark">G</b><span>Google</span></button>
              <button type="button" onClick={() => signInWith("facebook")} disabled={busy}><b className="facebook-mark">f</b><span>Facebook</span></button>
              <button type="button" onClick={() => signInWith("github")} disabled={busy}><Github size={18} /><span>GitHub</span></button>
            </div>
            <p className="switch-copy">{mode === "login" ? "¿Todavía no tienes cuenta?" : "¿Ya tienes una cuenta?"}<button type="button" onClick={() => changeMode(mode === "login" ? "register" : "login")}>{mode === "login" ? "Regístrate" : "Inicia sesión"}</button></p>
          </>}
          {!isSupabaseConfigured && <p className="setup-hint"><AlertCircle size={13} /> Falta configurar las variables de Supabase para activar el acceso.</p>}
          <div className="secure-line"><ShieldCheck size={13} /> CONEXIÓN SEGURA · TUS DATOS SON TUYOS</div>
        </section>
      </div>
      <footer className="mem-footer"><span>© 2026 MEMORIES</span><span>INTELIGENCIA CON CONTEXTO. CONTROL HUMANO.</span><span>HECHO PARA ACOMPAÑARTE <b>✳</b></span></footer>
    </main>
  );
}