"use client";

const inputClass =
  "w-full rounded-xl border border-gold/30 bg-white/70 px-4 py-3.5 text-rose-blush placeholder:text-rose-blush/45 focus:border-gold focus:outline-none transition-colors";

export default function BookingForm() {
  return (
    <section id="book" className="py-20 px-6 scroll-mt-20">
      <div className="mx-auto max-w-xl rounded-3xl border border-gold/25 bg-white/50 p-8 sm:p-10 backdrop-blur shadow-[0_30px_80px_-20px_rgba(196,78,106,0.15)]">
        <h2 className="mb-2 font-display text-3xl sm:text-4xl text-rose-blush">
          Reserve Your Appointment
        </h2>

        <p className="mb-8 text-rose-blush/70 leading-relaxed">
          Share your details below and Nay will be in touch to confirm your nail appointment.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <input
            name="name"
            placeholder="Full Name"
            className={inputClass}
          />

          <input
            name="email"
            placeholder="Email Address"
            className={inputClass}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            className={inputClass}
          />

          <select name="service" className={inputClass}>
            <option>Choose a Service</option>
            <option>BIAB Nails</option>
            <option>Gel Manicure</option>
            <option>Acrylic Extensions</option>
            <option>Nail Art</option>
            <option>Infills & Maintenance</option>
            <option>Nail Removal</option>
          </select>

          <input
            name="date"
            type="date"
            className={inputClass}
          />

          <button
            type="submit"
            className="mt-2 w-full rounded-xl bg-gold py-4 font-medium tracking-luxe uppercase text-sm text-white transition hover:bg-gold-deep"
          >
            Reserve Appointment
          </button>
        </form>
      </div>
    </section>
  );
}
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);

  const data = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    service: formData.get("service"),
    date: formData.get("date"),
  };

  await fetch("https://hook.eu1.make.com/vfyhc9mh3d5ryhry9emferjxd8yhwn5a", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  alert("Your appointment request has been received. Nay will be in touch shortly to confirm.");
}