import QRCode from 'qrcode';

export const generateWhatsAppQRCode = async (phoneNumber, restaurantName) => {
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Hi%20${encodeURIComponent(restaurantName)}`;
  
  try {
    const qrCode = await QRCode.toDataURL(whatsappUrl, {
      errorCorrectionLevel: 'H',
      type: 'image/png',
      width: 300,
      margin: 1,
      color: {
        dark: '#000000',
        light: '#FFFFFF',
      },
    });
    
    return qrCode;
  } catch (error) {
    console.error('Error generating QR code:', error);
    throw error;
  }
};

export const generateWhatsAppLink = (phoneNumber, restaurantName) => {
  return `https://wa.me/${phoneNumber}?text=Hi%20${encodeURIComponent(restaurantName)}`;
};
