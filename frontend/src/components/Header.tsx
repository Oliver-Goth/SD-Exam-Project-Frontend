import { useState } from 'react';
import { PrimaryButton, Panel, PanelType, } from '@fluentui/react';
import { useNavigate } from "react-router-dom";

export default function Header() {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const nav = useNavigate();

  return (
    <div>
        <header
            style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 32px',
            height: 80,
            borderBottom: '1px solid #ccc',
            backgroundColor: "#617073",
            }}
        >
            <h1
                style={{
                    fontSize: '2rem',
                    fontWeight: 'bold',
                    cursor: 'pointer', 
                    margin: 0
                }} onClick={() => nav('/')}
            >
            MTOGO
            </h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: 0.9 }}>
                <span className="material-icons">location_on</span>
                <span>Your Location</span>
            </div>
            <PrimaryButton text="Menu Panel" onClick={() => setIsPanelOpen(true)} />
            </div>
        </header>
        <Panel
            isOpen={isPanelOpen}
            onDismiss={() => setIsPanelOpen(false)}
            type={PanelType.medium}
            headerText="Menu Panel"
        >
            <p>Account page here</p>
        </Panel>  
    </div>
    
  );
}
