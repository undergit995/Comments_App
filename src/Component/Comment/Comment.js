import { useState } from "react";
import { formatDistanceToNow } from "date-fns";

export default function Comment() {
  const [appoint, setAppoint] = useState([]);
  const [text, setText] = useState("");
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !text.trim()) return;

    const newComment = {
      id: new Date(),
      title,
      text,
      isLike: false,
      initial: title.charAt(0).toUpperCase(),
      dayName: new Intl.DateTimeFormat("en-US", {
        weekday: "long",
      }).format(new Date()),
    };

    setAppoint((prev) => [newComment, ...prev]);
    setTitle("");
    setText("");
  };

  const toggleLike = (id) => {
    setAppoint((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isLike: !item.isLike } : item
      )
    );
  };

  const deleteComment = (id) => {
    setAppoint((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen w-screen bg-gray-100 p-4 sm:p-6 flex justify-center items-start">
      <div className="w-full max-w-4xl bg-white shadow-2xl rounded-lg p-4 sm:p-6 md:p-8">
        
        <h1 className="font-bold text-2xl sm:text-3xl mb-6 text-center sm:text-left">
          Comments
        </h1>

        <div className="flex flex-col md:flex-row gap-6 md:gap-10 mb-8">
          
          <div className="flex-1">
            <h5 className="mb-3 text-base sm:text-lg text-gray-600 leading-relaxed">
              Say something about 4.0 Technologies
            </h5>

            <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
              <input
                type="text"
                className="border p-2 sm:p-3 rounded w-full"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title"
              />

              <textarea
                rows={4}
                className="border p-2 sm:p-3 rounded w-full"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Your Comment"
              />

              <button
                type="submit"
                className="bg-blue-700 text-white py-2 px-4 rounded hover:bg-blue-800 transition w-full sm:w-auto"
              >
                Add Comment
              </button>
            </form>
          </div>

          <div className="w-full md:w-64 flex justify-center">
            <img
              src="appoint623.png"
              alt="Illustration"
              className="w-40 sm:w-52 md:w-full object-contain"
            />
          </div>
        </div>

        <hr className="my-6" />

        <div className="flex items-center gap-2 mb-4">
          <span className="bg-blue-800 rounded px-2 text-white">
            {appoint.length}
          </span>
          <h5 className="font-bold">Comments</h5>
        </div>

        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
          {appoint.map((item) => (
            <div key={item.id.getTime()} className="border-b pb-4">
              <div className="flex gap-3 sm:gap-4">
                
                <div className="h-10 w-10 shrink-0 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold">
                  {item.initial}
                </div>

                <div className="flex-1">
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
                    <h5 className="font-bold text-base sm:text-lg">
                      {item.title}
                    </h5>
                    <p className="text-xs text-gray-500">
                      {formatDistanceToNow(item.id)} ago, {item.dayName}
                    </p>
                  </div>

                  <p className="text-gray-700 mt-1 text-sm sm:text-base">
                    {item.text}
                  </p>

                  <div className="flex justify-between items-center mt-3">
                    <button
                      onClick={() => toggleLike(item.id)}
                      className={`text-lg sm:text-xl ${
                        item.isLike ? "grayscale-0" : "grayscale"
                      }`}
                    >
                      {item.isLike ? "🔷 👎" : "🔷 👍"}
                    </button>

                    <button
                      onClick={() => deleteComment(item.id)}
                      className="text-red-500 text-sm hover:underline"
                    >
                      Delete
                    </button>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

        {appoint.length === 0 && (
          <p className="text-center text-gray-500 py-6">
            No comments yet. Be the first!
          </p>
        )}
      </div>
    </div>
  );
}