import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "@/services/axios";

export function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/products");
        setProducts(response.data.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, [products.length]);

    const handleClick = (productId) => {
        navigate(`/products/${productId}`);
    }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="mb-4">Our Products</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Discover our curated collection of minimalist essentials
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <Card 
            key={product._id}
            className="overflow-hidden py-0 group cursor-pointer transition-all hover:shadow-lg"
            onClick={() => handleClick(product._id)}
          >
            <div className="aspect-square overflow-hidden bg-gray-100">
              <img
                loading="lazy"
                src={product.images[0]}
                className="w-full h-full object-cover group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <p className="text-muted-foreground mb-2">{(product.categories).map((cat) => cat.name).join(", ")}</p>
              <h3 className="mb-4">{product.title}</h3>
              <div className="flex items-center justify-between">
                <span className="tracking-wide">${product.price}</span>
                <Button 
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClick(product._id);
                  }}
                >
                  View Details
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}