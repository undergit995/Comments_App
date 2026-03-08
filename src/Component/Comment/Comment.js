import React, { useState } from "react";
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
      title: title,
      text: text,
      isLike: false,
      initial: title.charAt(0).toUpperCase(),
      dayName: new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(
        new Date(),
      ),
    };

    setAppoint((prev) => [newComment, ...prev]);
    setTitle("");
    setText("");
  };

  const toggleLike = (id) => {
    setAppoint((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isLike: !item.isLike } : item,
      ),
    );
  };

  const deleteComment = (id) => {
    setAppoint((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-w-screen p-10">
      <div className="flex flex-col">
        <div className="max-w-[800px] w-full mx-auto shadow-2xl p-8 rounded-lg bg-white">
          <div>
            <h1 className="font-bold text-3xl mb-4">Comments</h1>
          </div>

          <div className="flex gap-10 mb-8">
            <div className="flex-1">
              <h5 className="mb-2 text-[18px] text-gray-600 w-80 leading-relaxed">
                Say something about 4.0 Technologies
              </h5>
              <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
                <input
                  type="text"
                  className="border p-2 rounded w-full"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Title"
                />
                <textarea
                  rows={4}
                  className="border p-2 rounded w-full"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Your Comment"
                ></textarea>
                <button
                  type="submit"
                  className="bg-blue-700 text-white py-2 px-4 rounded self-start hover:bg-blue-800 transition"
                >
                  Add Comment
                </button>
              </form>
            </div>
            <div className="hidden md:block">
              <img src="appoint623.png" alt="Illustration" className="w-68" />
            </div>
          </div>

          <hr className="my-6" />

          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-blue-800 rounded px-2 text-white">
                {appoint.length}
              </span>
              <h5 className="font-bold">Comments</h5>
            </div>
            <div className="space-y-4">
              {appoint.map((item) => (
                <div key={item.id.getTime()} className="border-b pb-4">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 shrink-0 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold">
                      {item.initial}
                    </div>

                    <div className="flex-1 flex flex-col items-start">
                      <div className="flex items-center gap-3 w-full">
                        <h5 className="font-bold text-lg">{item.title}</h5>
                        <p className="text-xs text-gray-500">
                          {formatDistanceToNow(item.id)} ago, {item.dayName}
                        </p>
                      </div>

                      <p className="text-gray-700 mt-1 text-left w-full">
                        {item.text}
                      </p>

                      <div className="flex gap-4 mt-3 w-full justify-between">
                        <button
                          onClick={() => toggleLike(item.id)}
                          className={`text-xl ${item.isLike ? "grayscale-0" : "grayscale"}`}
                        >
                          {item.isLike ? "👎" : "👍"}
                        </button>
                        <button
                          onClick={() => deleteComment(item.id)}
                          className="text-red-500 text-sm font-medium hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
