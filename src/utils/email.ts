import emailjs from "emailjs-com";

export const sendOrderMail = async (order: any) => {
  await emailjs.send(
    "service_id",
    "template_id",
    {
      message: JSON.stringify(order),
    },
    "public_key"
  );
};