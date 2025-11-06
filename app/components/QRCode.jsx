import React from 'react';
import QRCode from 'qrcode.react';

const QRCodeComponent = ({ value }) => {
    return (
        <div>
            <h2>Your QR Code</h2>
            <QRCode value={value} size={256} />
        </div>
    );
};

export default QRCodeComponent;