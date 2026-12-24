import { useState, useEffect } from "react";

function Footer() {
    const [info, setInfo] = useState(null);

    useEffect(() => {
        const systemInfo = {
            browser: navigator.userAgent,
            platform: navigator.platform,
            language: navigator.language,
            width: window.screen.width,
            height: window.screen.height
        };

        localStorage.setItem(
            "browserInfo",
            JSON.stringify(systemInfo)
        );

        setInfo(
            JSON.parse(localStorage.getItem("browserInfo"))
        );
    }, []);

    return (
        <footer>
            <h2>Інформація про систему</h2>

            {info && (
                <div>
                    <p>Браузер: {info.browser}</p>
                    <p>Платформа: {info.platform}</p>
                    <p>Мова: {info.language}</p>
                    <p>Ширина екрана: {info.width}</p>
                    <p>Висота екрана: {info.height}</p>
                </div>
            )}
        </footer>
    );
}

export default Footer;