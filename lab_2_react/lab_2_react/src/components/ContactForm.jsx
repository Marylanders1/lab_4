import { useState, useEffect } from "react";

function ContactForm() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    if (!isOpen) return null;

    return (
        <div className="modal">
            <div className="modal-content">
                <button
                    className="close-button"
                    onClick={() => setIsOpen(false)}
                >
                    Закрити
                </button>

                <h2>Зворотний зв'язок</h2>

                <form
                    action="https://formspree.io/f/mvkrvodb"
                    method="POST"
                >
                    <label>Ім'я:</label>
                    <input type="text" name="name" required />

                    <label>Email:</label>
                    <input type="email" name="email" required />

                    <label>Номер телефону:</label>
                    <input type="tel" name="phone" required />

                    <label>Повідомлення:</label>
                    <textarea name="message" required />

                    <button type="submit">Надіслати</button>
                </form>
            </div>
        </div>
    );
}

export default ContactForm;