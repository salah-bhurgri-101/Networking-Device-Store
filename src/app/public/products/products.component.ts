import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product, ProductCardComponent } from '../../shared/product-card/product-card.component';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {

  products: Product[] = [];
  filteredProducts: Product[] = [];

  categories: string[] = [];

  searchText = '';
  selectedCategory = '';
  sortOption = 'default';
  inStockOnly = false;
  maxPrice = 500;
  minRating = 0;

  ngOnInit(): void {
    this.loadProducts();
    this.applyFilters();
  }

  loadProducts(): void {
    this.products = [
      {
        id: 1,
        name: 'Wireless Headphones',
        description: 'Noise cancelling',
        price: 89,
        originalPrice: 129,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
        category: 'Electronics',
        rating: 4.7,
        reviewCount: 210,
        inStock: true
      },
      {
        id: 2,
        name: 'Luxury Running Shoes',
        description: 'Premium comfort',
        price: 119,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
        category: 'Sports',
        rating: 4.9,
        reviewCount: 380,
        inStock: true
      }
    ];

    this.categories = [...new Set(this.products.map(p => p.category))];
    this.filteredProducts = [...this.products];
  }

  selectCategory(cat: string): void {
    this.selectedCategory = this.selectedCategory === cat ? '' : cat;
    this.applyFilters();
  }

  resetFilters(): void {
    this.searchText = '';
    this.selectedCategory = '';
    this.sortOption = 'default';
    this.inStockOnly = false;
    this.maxPrice = 500;
    this.minRating = 0;
    this.applyFilters();
  }

  applyFilters(): void {
    let data = [...this.products];

    if (this.searchText) {
      data = data.filter(p =>
        p.name.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }

    if (this.selectedCategory) {
      data = data.filter(p => p.category === this.selectedCategory);
    }

    data = data.filter(p => p.price <= this.maxPrice);

    if (this.minRating) {
      data = data.filter(p => p.rating >= this.minRating);
    }

    if (this.inStockOnly) {
      data = data.filter(p => p.inStock);
    }

    if (this.sortOption === 'priceLow') {
      data.sort((a, b) => a.price - b.price);
    }

    if (this.sortOption === 'priceHigh') {
      data.sort((a, b) => b.price - a.price);
    }

    if (this.sortOption === 'rating') {
      data.sort((a, b) => b.rating - a.rating);
    }

    this.filteredProducts = data;
  }
}
