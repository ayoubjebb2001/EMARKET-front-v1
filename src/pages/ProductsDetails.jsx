import { useParams, useNavigate } from "react-router-dom";
import api from "@/services/axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Plus, Minus, ShoppingCart } from "lucide-react";



export default function ProductDetails() {
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);

    const params = useParams();
    const id = params.productId;

    const navigate = useNavigate();

    useEffect(() => {
        try {
            api.get(`/products/${id}`).then((response) => {
                setProduct(response.data.data.product)
            });
        } catch (error) {
            console.log(error);

        }
    }, []);
    

    if (!product) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h2 className="mb-4">Product not found</h2>
                <Button onClick={() => navigate('/')}>
                    Back to Products
                </Button>
            </div>
        );
    }

    const handleQuantityChange = (change) => {
        setQuantity(Math.max(1, quantity + change));
    };

    const handleAddToCart = () => {
        toast.success("Product added to cart!")
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <Button
                variant="ghost"
                onClick={() => navigate('/')}
                className="mb-8"
            >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Products
            </Button>

            <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-4">
                    <Card className="py-0 overflow-hidden">
                        <div className="aspect-square bg-gray-100">
                            <img
                                src={product.images[0]}
                                alt={product.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </Card>
                </div>

                <div className="flex flex-col justify-center space-y-8">
                    <div>
                        <p className="text-muted-foreground mb-2">{product.categories.map( (cat) => (cat.name) ).join(', ')}</p>
                        <h1 className="mb-4">{product.title}</h1>
                        <p className="tracking-wide mb-6">${product.price}</p>
                        <p className="text-muted-foreground">
                            Experience the perfect blend of form and function with our {product.title}.
                            Crafted with attention to detail and designed for the modern minimalist,
                            this product seamlessly fits into your lifestyle. Each piece is carefully
                            selected to ensure quality and longevity.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <p className="mb-3">Quantity</p>
                            <div className="flex items-center gap-4">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() => handleQuantityChange(-1)}
                                    disabled={quantity <= 1}
                                >
                                    <Minus className="h-4 w-4" />
                                </Button>
                                <span className="w-12 text-center">{quantity}</span>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() => handleQuantityChange(1)}
                                >
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        <Button onClick={handleAddToCart} className="w-full md:w-auto">
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Add to Cart - ${product.price * quantity}
                        </Button>
                    </div>

                    <div className="pt-8 border-t space-y-4">
                        <div>
                            <h3 className="mb-2">Product Details</h3>
                            <ul className="space-y-2 text-muted-foreground">
                                <li>• Premium quality materials</li>
                                <li>• Minimalist design aesthetic</li>
                                <li>• Durable and long-lasting</li>
                                <li>• Free shipping on orders over $100</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}