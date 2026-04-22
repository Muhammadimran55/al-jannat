export default function ContactForm() {
  return (
    <form className="max-w-xl mx-auto space-y-4">
      <input className="w-full p-3 border" placeholder="Name" />
      <input className="w-full p-3 border" placeholder="Email" />
      <textarea className="w-full p-3 border" placeholder="Message" />
      <button className="bg-green-900 text-white px-6 py-2">
        Send
      </button>
    </form>
  );
}