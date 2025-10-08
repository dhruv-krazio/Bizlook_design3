import ContactIllustration from '../components/illustrations/ContactIllustration'

export default function Contact(){
  return (
    <div>
      <div className="flex flex-col md:flex-row items-start gap-6">
        <div>
          <h1 className="text-2xl font-bold">Contact & Support</h1>
          <p className="soft-muted mt-1">We're here to help — send us a message or email support@bizlookup.example</p>
        </div>
        <div className="w-full md:w-96">
          <ContactIllustration className="w-full h-auto" />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <form className="card p-4 space-y-3">
          <label className="block">Name<input className="w-full border rounded-base px-3 py-2 mt-1 focus:ring-2 focus:ring-primary" /></label>
          <label className="block mt-3">Email<input className="w-full border rounded-base px-3 py-2 mt-1 focus:ring-2 focus:ring-primary" /></label>
          <label className="block mt-3">Message<textarea className="w-full border rounded-base px-3 py-2 mt-1 focus:ring-2 focus:ring-primary" rows="5" /></label>
          <div className="mt-4">
            <button className="px-4 py-2 bg-primary text-white rounded-base btn-transition">Send message</button>
          </div>
        </form>

        <div className="card p-4">
          <h4 className="font-semibold">Quick help</h4>
          <ul className="mt-2 text-sm soft-muted">
            <li>Email: support@bizlookup.example</li>
            <li>Twitter: @bizlookup</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
