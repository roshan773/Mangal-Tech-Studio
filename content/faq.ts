export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "What is your typical turnaround time?",
    answer:
      "Most standard orders (Starter and Growth plans) are completed and delivered within 24 to 48 hours after we receive your product photographs and confirm your requirements. Larger bulk catalog orders of 50+ images take approximately 48 to 72 hours.",
  },
  {
    question: "What photo quality is needed from my end?",
    answer:
      "You don't need a professional camera. A clear, well-lit photograph taken with your smartphone on a plain table or clean surface works perfectly. Taking 2 to 3 photos from different angles (front, 45-degree angle, and details) helps our team preserve exact product proportions and label details.",
  },
  {
    question: "Do you alter or change my physical product?",
    answer:
      "No, never. We strictly preserve your product's shape, dimensions, packaging design, logos, brand typography, and actual product colors. Our AI tools build the lighting, podiums, shadows, and environment around your genuine product, and every image is manually inspected by our retouchers to ensure 100% product fidelity.",
  },
  {
    question: "How do revisions work if I want adjustments?",
    answer:
      "Every plan includes revisions on request. If you want adjustments to lighting warmth, background colors, shadows, or props, simply reply with your feedback or text us directly on WhatsApp, and our creative team will adjust the visuals promptly.",
  },
  {
    question: "What file formats and sizes do you deliver?",
    answer:
      "We deliver high-resolution master images in JPG/PNG/WebP formats formatted for your chosen destination: 1:1 square for catalog listings, 4:5 vertical for Instagram feed/ads, and pure white (#FFFFFF) crops compliant with Amazon, Flipkart, and Meesho upload standards.",
  },
  {
    question: "How does payment work?",
    answer:
      "We accept all standard Indian payment methods: UPI (Google Pay, PhonePe, Paytm), direct bank transfers (IMPS/NEFT), and business invoices with GST. Payment details are provided after your initial order review.",
  },
  {
    question: "Do I get full commercial usage rights?",
    answer:
      "Yes. All delivered images come with an unrestricted, perpetual commercial license. You are free to use them on your website, Amazon, Flipkart, Meesho, social media ads, print brochures, and promotional campaigns without royalty fees.",
  },
];
