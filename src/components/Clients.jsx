import { motion } from 'framer-motion'

const clients = [
  {
    name: 'SPAR Zimbabwe',
    desc: 'National supermarket chain',
    image: 'https://images.unsplash.com/photo-1578916171728-448867431372?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'InnBucks',
    desc: 'Fintech & microbank',
    image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=1200&q=80',
  },
]

export default function Clients() {
  return (
    <section className="relative overflow-hidden bg-ink-soft text-white">
      <div className="mx-auto max-w-[1480px] px-5 py-16 md:px-10 md:py-20 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
            Trusted By
          </span>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {clients.map((client, i) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden border border-white/10"
            >
              <div className="relative h-48 overflow-hidden md:h-56">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url(${client.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              </div>
              <div className="flex items-center justify-between p-6">
                <div>
                  <h3 className="font-display text-xl font-bold uppercase tracking-[-0.04em] text-white">
                    {client.name}
                  </h3>
                  <p className="mt-1 text-sm text-white/50">{client.desc}</p>
                </div>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/30">
                  Client
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
