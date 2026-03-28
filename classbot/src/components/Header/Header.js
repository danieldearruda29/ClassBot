import "./Header.css";
import botImage from "../../assets/bot.png";

export default function Header() {
  return (
    <header>
      <img src={botImage} alt="Image Bot" />
      <h1>ClassBot</h1>
      <h3>O site para facilitar a sua rotina acadêmica</h3>
    </header>
  );
}
