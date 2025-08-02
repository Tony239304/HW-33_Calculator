import React from "react";

interface ControlPanelProps {
    onNext: () => void;
    onReset: () => void;
    disabled: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({onNext, onReset, disabled}) => (
    <div>
        <button onClick={onNext} disabled={disabled} style={{marginTop: 20}}>
            Next
        </button>
        <br/>
        <button onClick={onReset} style={{margin: 20}}>
            reset
        </button>
    </div>
)

export default ControlPanel;
