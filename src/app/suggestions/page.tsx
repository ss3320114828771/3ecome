import PolyButton from "../components/PolyButton";

// src/app/suggestions/page.tsx
export default function Suggestions() {
  return (
    <div className="pt-32 px-6 min-h-screen bg-white">
      <div className="max-w-xl mx-auto">
        <h1 className="text-5xl font-black mb-6">Customer Suggestions</h1>
        <p className="mb-8 text-gray-500">Help us improve the Sajid Experience. Your feedback drives our innovation.</p>
        <textarea 
          className="w-full h-48 p-6 bg-slate-100 rounded-3xl focus:ring-4 ring-blue-100 outline-none transition"
          placeholder="What features would you like to see next?"
        />
        <div className="mt-6">
          <PolyButton text="Submit Feedback" variant="green" />
        </div>
      </div>
    </div>
  );
}