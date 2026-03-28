import "./Login.css";

export default function Login() {
  return (
    <form id="FormsLogin">
      <p id="texto-login">Faça o seu login</p>
      <div id="barrasInput">
        <input type="email" placeholder="E-mail" />
        <input type="password" placeholder="Senha" />
      </div>
      <button type="submit" name="Login">
        Login
      </button>
      <div id="Links">
        <div className="SubLink">
          <p>Novo na plataforma?</p>
          <a href="">Cadastre-se</a>
        </div>
        <div className="SubLink">
          <p>Esqueceu a senha?</p>
          <a href="">Clique aqui</a>
        </div>
      </div>
    </form>
  );
}
