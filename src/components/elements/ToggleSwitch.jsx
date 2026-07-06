import {useState} from 'react';

function ToggleSwitch() {
    const [isDark, setIsDark] = useState("false")
    return (
        <div>
            <div>
                <div>{isDark} ? <Moon/> : <Light/></div>
            </div>
        </div>
    );
}

export default ToggleSwitch;