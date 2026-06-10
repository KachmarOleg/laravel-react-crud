import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Head, Link, useForm } from '@inertiajs/react';
import { Terminal, CircleAlert } from 'lucide-react';

interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
}

interface Props {
    product: Product;
}

export default function Edit({product}: {product: Props}) {
    const {data, setData, put, processing, errors} = useForm({
        name: product.name,
        price: product.price.toString(),
        description: product.description,
    });

    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/products/${product.id}`);
    }

    return (
        <>
            <Head title="Edit Product" />
            <div className="w-8/12 p-4">
                <form action="" className="space-y-4" onSubmit={handleUpdate}>
                    {/* Display error */}

                    {Object.keys(errors).length > 0 && (
                        <Alert>
                            <CircleAlert className="h-4 w-4" />
                            <AlertTitle>Heads up!</AlertTitle>
                            <AlertDescription>
                                {Object.entries(errors).map(([key, message]) => (
                                    <li key={key}>{message as string}</li>
                                ))}
                            </AlertDescription>
                        </Alert>
                    )}
                    <div>
                        <Label htmlFor="product-name" className="mb-2 block">
                            Name
                        </Label>
                        <Input id="product-name" placeholder="Product Name" value={data.name} onChange={(e) => setData('name', e.target.value)}></Input>
                    </div>

                    <div>
                        <Label htmlFor="product-price" className="mb-2 block">
                            Price
                        </Label>
                        <Input id="product-price" placeholder="Price" value={data.price} onChange={(e) => setData('price', e.target.value)}></Input>
                    </div>

                    <div>
                        <Label htmlFor="product-description" className="mb-2 block">
                            Description
                        </Label>
                        
                        <Textarea id="product-description" placeholder="Description" value={data.description} onChange={(e) => setData('description', e.target.value)}></Textarea>
                    </div>

                    <Button disabled={processing} type="submit">
                        Update Product
                    </Button>
                </form>
            </div>
        </>
    );
}

Edit.layout = {
    breadcrumbs: [
        {
            title: 'Edit Product',
            href: `/products/edit`,
        },
    ],
};