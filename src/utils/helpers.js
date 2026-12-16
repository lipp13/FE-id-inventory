// Helper utilities

export const formatDateTime = (isoString) => {
  if (!isoString) return '-';
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return isoString;
  }
};

export const maskSpecialId = (id, masked = true) => {
  if (!id) return '';
  if (!masked) return id;
  // Example: SP-2024-9841 -> SP-****-9841
  const parts = id.split('-');
  if (parts.length >= 3) {
    return `${parts[0]}-****-${parts.slice(2).join('-')}`;
  }
  if (id.length > 6) {
    return `${id.slice(0, 3)}****${id.slice(-3)}`;
  }
  return id;
};

export const copyToClipboard = async (text) => {
  if (navigator?.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fallback below
    }
  }
  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    return successful;
  } catch {
    return false;
  }
};

export const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

