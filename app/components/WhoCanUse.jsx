import React from "react";

export default function WhoCanUse({ title, data }) {
  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold mb-10 text-slate-800">
        {title}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((item, index) => (
          <div
            key={index}
            className="rounded-xl border bg-white p-6 shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-lg font-semibold mb-2 text-slate-900">
              {item.h}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {item.p}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
