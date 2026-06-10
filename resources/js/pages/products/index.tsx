import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Megaphone } from 'lucide-react';

const bredcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: '/products',
    }
];

interface PageProps {
    flash: {
        message?: string;
    }
}

export default function Index() {
    const {flash} = usePage().props as PageProps;
    return (
        <>
            <Head title="Products" />

            <div className="m-4">
                <div>{flash.message && 
                    <Alert>
                        <Megaphone className="h-4 w-4" />
                        <AlertTitle>Notification!</AlertTitle>
                        <AlertDescription>
                            {flash.message}
                        </AlertDescription>
                    </Alert>
                }</div>
            </div>

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Link href={'products/create'} ><Button>Create Product</Button></Link>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: 'Products',
            href: '/products',
        },
    ],
};
