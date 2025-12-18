import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product, ProductCardComponent } from '../../shared/product-card/product-card.component';
import { Category, CategoryCardComponent } from '../../shared/categroy-card/categroy-card.component';


@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, CategoryCardComponent, ProductCardComponent],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent implements OnInit {
  categories: Category[] = [];
  products: Product[] = [];

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories(): void {
    // Mock data - Replace with actual API call later
    this.categories = [
      {
        id: 1,
        name: 'Electronics',
        description: 'Latest gadgets and electronic devices for your tech needs',
        image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500&h=300&fit=crop',
        productCount: 156,
        slug: 'electronics'
      },
      {
        id: 2,
        name: 'Clothing',
        description: 'Fashion and apparel for men, women, and children',
        image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500&h=300&fit=crop',
        productCount: 342,
        slug: 'clothing'
      },
      {
        id: 3,
        name: 'Books',
        description: 'Wide collection of books across all genres and categories',
        image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500&h=300&fit=crop',
        productCount: 289,
        slug: 'books'
      },
      {
        id: 4,
        name: 'Home & Garden',
        description: 'Everything you need to beautify your home and garden',
        image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500&h=300&fit=crop',
        productCount: 198,
        slug: 'home-garden'
      },
      {
        id: 5,
        name: 'Sports & Fitness',
        description: 'Gear and equipment for all your sports and fitness activities',
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=300&fit=crop',
        productCount: 124,
        slug: 'sports-fitness'
      },
      {
        id: 6,
        name: 'Toys & Games',
        description: 'Fun toys and games for kids of all ages',
        image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=500&h=300&fit=crop',
        productCount: 215,
        slug: 'toys-games'
      }
    ];
  }

  loadProducts(): void {
    // Mock data - Replace with actual API call later
    this.products = [
      {
        id: 1,
        name: 'Wireless Bluetooth Headphones',
        description: 'Premium noise-cancelling headphones with 30-hour battery life',
        price: 79.99,
        originalPrice: 129.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=400&fit=crop',
        category: 'Electronics',
        rating: 4.5,
        reviewCount: 245,
        inStock: true,
        badge: 'Best Seller',
        slug: 'wireless-bluetooth-headphones'
      },
      {
        id: 2,
        name: 'Smart Watch Pro',
        description: 'Advanced fitness tracking with heart rate monitor and GPS',
        price: 199.99,
        originalPrice: 299.99,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=400&fit=crop',
        category: 'Electronics',
        rating: 4.8,
        reviewCount: 512,
        inStock: true,
        badge: 'New',
        slug: 'smart-watch-pro'
      },
      {
        id: 3,
        name: 'Classic Denim Jacket',
        description: 'Timeless style with premium denim fabric and comfortable fit',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=400&fit=crop',
        category: 'Clothing',
        rating: 4.3,
        reviewCount: 89,
        inStock: true,
        slug: 'classic-denim-jacket'
      },
      {
        id: 4,
        name: 'The Complete Guide to Programming',
        description: 'Comprehensive book covering all major programming languages',
        price: 34.99,
        originalPrice: 49.99,
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&h=400&fit=crop',
        category: 'Books',
        rating: 5,
        reviewCount: 321,
        inStock: true,
        slug: 'complete-guide-programming'
      },
      {
        id: 5,
        name: 'Modern LED Desk Lamp',
        description: 'Adjustable brightness with USB charging port and touch control',
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=400&fit=crop',
        category: 'Home & Garden',
        rating: 4.6,
        reviewCount: 156,
        inStock: false,
        slug: 'modern-led-desk-lamp'
      },
      {
        id: 6,
        name: 'Yoga Mat Premium',
        description: 'Extra thick non-slip exercise mat for yoga and fitness',
        price: 29.99,
        originalPrice: 44.99,
        image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=400&fit=crop',
        category: 'Sports & Fitness',
        rating: 4.7,
        reviewCount: 203,
        inStock: true,
        badge: 'Hot Deal',
        slug: 'yoga-mat-premium'
      },
      {
        id: 7,
        name: 'Mechanical Keyboard RGB',
        description: 'Gaming keyboard with customizable RGB lighting and switches',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=400&fit=crop',
        category: 'Electronics',
        rating: 4.4,
        reviewCount: 178,
        inStock: true,
        slug: 'mechanical-keyboard-rgb'
      },
      {
        id: 8,
        name: 'Running Shoes Ultra Comfort',
        description: 'Lightweight running shoes with superior cushioning technology',
        price: 69.99,
        originalPrice: 99.99,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=400&fit=crop',
        category: 'Sports & Fitness',
        rating: 4.9,
        reviewCount: 445,
        inStock: true,
        badge: 'Best Seller',
        slug: 'running-shoes-ultra-comfort'
      }
    ];
  }
}
