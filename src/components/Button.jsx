import "../App.css";

export default function Button({
    text,
    onClick,
    type = "button",
}) {
    return (
        <button type={type} onClick={onClick} className="frutiger-button">
            {text}
        </button>
    );
}