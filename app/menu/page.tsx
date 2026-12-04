export default function MenuPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-6 pt-20">
      <div className="max-w-md mx-auto">
        <h1 className="text-4xl font-bold tracking-tighter mb-2">Menu</h1>
        <p className="text-slate-400 mb-10">Oat / Almond +50p</p>

        <section className="mb-8">
          <h2 className="text-xs tracking-[0.3em] uppercase text-slate-500 mb-4">Hot Coffee</h2>
          <div className="space-y-3">
            <DrinkRow name="Espresso" desc="Double shot, no frills" price="£3.00" />
            <DrinkRow name="Flat White" desc="Ristretto, silky milk" price="£3.80" />
            <DrinkRow name="Latte" desc="Espresso, steamed milk" price="£4.00" />
            <DrinkRow name="Cortado" desc="Equal parts espresso and warm milk" price="£3.50" />
            <DrinkRow name="Mocha" desc="Espresso, dark chocolate, steamed milk" price="£4.50" />
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-xs tracking-[0.3em] uppercase text-slate-500 mb-4">Cold</h2>
          <div className="space-y-3">
            <DrinkRow name="Cold Brew" desc="18-hour steep, over ice" price="£4.50" />
            <DrinkRow name="Iced Latte" desc="Espresso, cold milk, ice" price="£4.50" />
            <DrinkRow name="Affogato" desc="Espresso over vanilla gelato" price="£5.00" />
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-xs tracking-[0.3em] uppercase text-slate-500 mb-4">Tea</h2>
          <div className="space-y-3">
            <DrinkRow name="Breakfast" desc="Strong, malty" price="£3.00" />
            <DrinkRow name="Earl Grey" desc="Bergamot-scented" price="£3.00" />
            <DrinkRow name="Peppermint" desc="Caffeine-free, fresh" price="£3.00" />
            <DrinkRow name="Chamomile" desc="Caffeine-free, calming" price="£3.00" />
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-xs tracking-[0.3em] uppercase text-slate-500 mb-4">Other</h2>
          <div className="space-y-3">
            <DrinkRow name="Hot Chocolate" desc="70% dark, steamed milk" price="£4.00" />
            <DrinkRow name="Chai Latte" desc="Spiced, steamed milk" price="£4.50" />
          </div>
        </section>

      </div>
    </main>
  )
}

function DrinkRow({ name, desc, price }: { name: string; desc: string; price: string }) {
  return (
    <div className="flex justify-between items-baseline">
      <div>
        <span className="font-medium text-white">{name}</span>
        <span className="text-slate-500 text-sm ml-2">{desc}</span>
      </div>
      <span className="text-slate-300 text-sm ml-4 whitespace-nowrap">{price}</span>
    </div>
  )
}   