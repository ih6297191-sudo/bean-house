import { MapPin, Clock, Phone, Navigation } from 'lucide-react'
export default function Locations() {
  const locations = [
    { name:'Gulshan Flagship', address:'24 Gulshan Avenue, Dhaka 1212', hours:'7:00 AM — 10:00 PM', phone:'+880 1700 000 001', days:'Every day' },
    { name:'Dhanmondi House', address:'18 Satmasjid Road, Dhaka 1209', hours:'8:00 AM — 9:30 PM', phone:'+880 1700 000 002', days:'Every day' },
    { name:'Banani Corner', address:'42 Kemal Ataturk Avenue, Dhaka 1213', hours:'7:30 AM — 10:00 PM', phone:'+880 1700 000 003', days:'Every day' },
  ]
  return (
    <main className="page-main">
      <section className="page-hero compact"><p className="eyebrow">Find your coffee</p><h1>Our Locations</h1></section>
      <section className="locations-section">
        <div className="location-list">{locations.map((location) => <article key={location.name}><p className="eyebrow">Dhaka · Bangladesh</p><h2>{location.name}</h2><p><MapPin />{location.address}</p><p><Clock /><span><strong>{location.hours}</strong><small>{location.days}</small></span></p><p><Phone /><a href={`tel:${location.phone.replaceAll(' ', '')}`}>{location.phone}</a></p><a className="button outline" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`} target="_blank" rel="noreferrer"><Navigation size={17} /> Get Directions</a></article>)}</div>
        <div className="map-preview"><iframe title="Map preview of the Bean House Dhaka area" loading="lazy" src="https://maps.google.com/maps?q=Gulshan%2C%20Dhaka&output=embed" referrerPolicy="no-referrer-when-downgrade" /><p>Map preview · fictional demo locations</p></div>
      </section>
    </main>
  )
}
