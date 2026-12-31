import { Loader, Send } from "lucide-react";

export default function SubmitButton({ loading, disabled, onClick }) {
  return (
    <button
      type="submit"
      disabled={loading || disabled}
      onClick={onClick}
      className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-black text-white shadow-lg transition-all duration-300 focus:outline-none ${
        loading || disabled
          ? "opacity-50 cursor-not-allowed bg-slate-800 border border-slate-700 text-slate-500"
          : "cursor-pointer bg-blue-600 hover:bg-blue-500 hover:scale-[1.02]"
      }`}
      aria-label={
        loading ? "Sending your message, please wait" : "Send message"
      }
    >
      {loading ? (
        <>
          <Loader className="w-4 h-4 animate-spin" aria-hidden="true" />
          <span>Sending Message...</span>
        </>
      ) : (
        <>
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>Send Message</span>
        </>
      )}
    </button>
  );
}
