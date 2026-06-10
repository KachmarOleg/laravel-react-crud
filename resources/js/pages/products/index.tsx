import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const bredcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: '/products',
    }
];

export default function Index() {
    return (
        <>
            <Head title="Products" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <h1>Products</h1>
                <p>This is the products index page.</p>
            </div>
        </>
    );
}
