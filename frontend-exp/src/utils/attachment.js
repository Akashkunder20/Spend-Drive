const SERVER_ORIGIN = "http://localhost:5000";

export const getAttachmentUrl = (attachment) => {
  if (!attachment?.filePath) return null;
  return `${SERVER_ORIGIN}/${attachment.filePath}`;
};