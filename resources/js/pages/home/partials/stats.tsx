import { motion, type Variants } from 'framer-motion';

const stats = [
    { value: '5 000+', label: 'Produits référencés' },
    { value: '120k+', label: 'Clients satisfaits' },
    { value: '98%', label: 'Livraisons à temps' },
    { value: '4.8/5', label: 'Note moyenne' },
    { value: '40+', label: 'Pays livrés' },
] as const;

const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: 'easeOut' },
    },
};

export function Stats() {
    return (
        <section className="border-y border-border bg-background py-14">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                className="grid grid-cols-2 gap-8 divide-border px-6 sm:grid-cols-5 sm:divide-x md:px-8 lg:px-10 xl:px-14"
            >
                {stats.map((stat) => (
                    <motion.div
                        key={stat.label}
                        variants={itemVariants}
                        className="flex flex-col items-center gap-1 text-center sm:px-4"
                    >
                        <span className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                            {stat.value}
                        </span>
                        <span className="text-sm text-muted-foreground">
                            {stat.label}
                        </span>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
