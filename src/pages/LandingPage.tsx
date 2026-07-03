import { Button } from "../components/Button";

export function LandingPage() {
    return (
        <>
        <header>
            <div>
                <nav>
                    <ul>
                        <li>Home</li>
                        <li>About</li>
                        <li>Contact</li>
                    </ul>
                    <Button label="Login" onClick={() => console.log("Button clicked")} />
                </nav>
            </div>
        </header>
        </>
    )
}