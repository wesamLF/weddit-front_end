import { useState } from "react";

const Test = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [text, setText] = useState("Click edit to change this text");

    return (
        <div className="p-4 max-w-md mx-auto space-y-3">
            {isEditing ? (
                <input className="w-full p-2 rounded-xl border min-h-11 text-lg "
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
            ) : (
                <p className="text-lg w-full p-2 rounded-xl border border-dark min-h-11 flex items-center">{text}</p>
            )}


            <button
                onClick={() => setIsEditing(!isEditing)}
                className="rounded-xl"
            >
                {isEditing ? "Save" : "Edit"}
            </button>
        </div>
    );
}
export default Test