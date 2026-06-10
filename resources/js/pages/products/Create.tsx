import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Head, Link, useForm } from '@inertiajs/react';
import { Terminal, CircleAlert } from 'lucide-react';

export default function Index() {
    const {data, setData, post, processing, errors} = useForm({
        name: '',
        price: '',
        description: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/products');
        console.log(data);
    }

    return (
        <>
            <Head title="Create a New Product" />
            <div className="w-8/12 p-4">
                <form action="" className="space-y-4" onSubmit={handleSubmit}>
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
                        Add Product
                    </Button>
                </form>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: 'Create a New Product',
            href: '/products/create',
        },
    ],
};