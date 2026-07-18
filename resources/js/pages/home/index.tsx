import { Head } from '@inertiajs/react';
import { BestSellers } from './partials/bestsellers';
import { Benefits } from './partials/benefits';
import { Categories } from './partials/categories';
import { Hero } from './partials/hero';
import { Newsletter } from './partials/newsletter';
import { Testimonials } from './partials/testimonials';
import { Stats } from './partials/stats';
import { Steps } from './partials/steps';
import { FAQ } from './partials/faq';

export default function Home() {
    return (
        <>
            <Head title="Home" />
            <Hero />
            <Categories />
            <BestSellers />
            <Stats />
            <Steps />
            <Benefits />
            <Testimonials />
            <FAQ />
            <Newsletter />
        </>
    );
}
