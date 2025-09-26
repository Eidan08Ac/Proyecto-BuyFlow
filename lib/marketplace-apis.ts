// ATRIBUTOS DE CALIDAD:
// - Escalabilidad: Arquitectura modular para agregar nuevos marketplaces
// - Mantenibilidad: Interfaces consistentes para todas las APIs
// - Rendimiento: Caché y rate limiting para optimizar llamadas
// - Disponibilidad: Manejo de errores y fallbacks

export interface MarketplaceProduct {
  id: string
  title: string
  price: number
  currency: string
  description: string
  images: string[]
  category: string
  marketplace: string
  availability: "in_stock" | "out_of_stock" | "limited"
  rating: number
  reviews: number
  seller: string
  shipping: {
    cost: number
    time: string
  }
}

export interface MarketplaceAPI {
  name: string
  searchProducts(query: string, limit?: number): Promise<MarketplaceProduct[]>
  getProduct(id: string): Promise<MarketplaceProduct | null>
  getCategories(): Promise<string[]>
  isAvailable(): Promise<boolean>
}

// Simulación de API de Amazon
export class AmazonAPI implements MarketplaceAPI {
  name = "Amazon"

  async searchProducts(query: string, limit = 20): Promise<MarketplaceProduct[]> {
    // Simulación de productos de Amazon
    const mockProducts: MarketplaceProduct[] = [
      {
        id: "amz-001",
        title: `${query} - Amazon Choice`,
        price: 299.99,
        currency: "USD",
        description: `High-quality ${query} with Amazon Prime shipping`,
        images: ["/modern-smartphone.png"],
        category: "Electronics",
        marketplace: "Amazon",
        availability: "in_stock",
        rating: 4.5,
        reviews: 1250,
        seller: "Amazon",
        shipping: { cost: 0, time: "1-2 days" },
      },
      {
        id: "amz-002",
        title: `Premium ${query} Pro`,
        price: 449.99,
        currency: "USD",
        description: `Professional grade ${query} with warranty`,
        images: ["/macbook.jpg"],
        category: "Electronics",
        marketplace: "Amazon",
        availability: "in_stock",
        rating: 4.7,
        reviews: 890,
        seller: "TechStore",
        shipping: { cost: 9.99, time: "2-3 days" },
      },
    ]

    return mockProducts.slice(0, limit)
  }

  async getProduct(id: string): Promise<MarketplaceProduct | null> {
    const products = await this.searchProducts("product")
    return products.find((p) => p.id === id) || null
  }

  async getCategories(): Promise<string[]> {
    return ["Electronics", "Books", "Clothing", "Home & Garden", "Sports"]
  }

  async isAvailable(): Promise<boolean> {
    return true
  }
}

// Simulación de API de MercadoLibre
export class MercadoLibreAPI implements MarketplaceAPI {
  name = "MercadoLibre"

  async searchProducts(query: string, limit = 20): Promise<MarketplaceProduct[]> {
    const mockProducts: MarketplaceProduct[] = [
      {
        id: "ml-001",
        title: `${query} - Envío Gratis`,
        price: 250.0,
        currency: "USD",
        description: `${query} con envío gratis a toda América Latina`,
        images: ["/samsung-galaxy-smartphone.png"],
        category: "Electrónicos",
        marketplace: "MercadoLibre",
        availability: "in_stock",
        rating: 4.3,
        reviews: 567,
        seller: "TiendaOficial",
        shipping: { cost: 0, time: "3-5 days" },
      },
      {
        id: "ml-002",
        title: `${query} Usado - Excelente Estado`,
        price: 180.0,
        currency: "USD",
        description: `${query} usado en excelente estado con garantía`,
        images: ["/generic-wireless-earbuds.png"],
        category: "Electrónicos",
        marketplace: "MercadoLibre",
        availability: "limited",
        rating: 4.1,
        reviews: 234,
        seller: "VendedorPlus",
        shipping: { cost: 15.0, time: "5-7 days" },
      },
    ]

    return mockProducts.slice(0, limit)
  }

  async getProduct(id: string): Promise<MarketplaceProduct | null> {
    const products = await this.searchProducts("product")
    return products.find((p) => p.id === id) || null
  }

  async getCategories(): Promise<string[]> {
    return ["Electrónicos", "Ropa", "Hogar", "Deportes", "Libros"]
  }

  async isAvailable(): Promise<boolean> {
    return true
  }
}

// Simulación de API de eBay
export class EBayAPI implements MarketplaceAPI {
  name = "eBay"

  async searchProducts(query: string, limit = 20): Promise<MarketplaceProduct[]> {
    const mockProducts: MarketplaceProduct[] = [
      {
        id: "ebay-001",
        title: `Vintage ${query} - Collector's Item`,
        price: 199.99,
        currency: "USD",
        description: `Rare vintage ${query} in excellent condition`,
        images: ["/modern-smartphone.png"],
        category: "Collectibles",
        marketplace: "eBay",
        availability: "limited",
        rating: 4.6,
        reviews: 89,
        seller: "VintageCollector",
        shipping: { cost: 12.5, time: "7-10 days" },
      },
      {
        id: "ebay-002",
        title: `New ${query} - Buy It Now`,
        price: 275.0,
        currency: "USD",
        description: `Brand new ${query} with fast shipping`,
        images: ["/macbook.jpg"],
        category: "Electronics",
        marketplace: "eBay",
        availability: "in_stock",
        rating: 4.4,
        reviews: 156,
        seller: "PowerSeller",
        shipping: { cost: 8.99, time: "3-5 days" },
      },
    ]

    return mockProducts.slice(0, limit)
  }

  async getProduct(id: string): Promise<MarketplaceProduct | null> {
    const products = await this.searchProducts("product")
    return products.find((p) => p.id === id) || null
  }

  async getCategories(): Promise<string[]> {
    return ["Electronics", "Collectibles", "Fashion", "Motors", "Home"]
  }

  async isAvailable(): Promise<boolean> {
    return true
  }
}

// Simulación de API de Shopee
export class ShopeeAPI implements MarketplaceAPI {
  name = "Shopee"

  async searchProducts(query: string, limit = 20): Promise<MarketplaceProduct[]> {
    const mockProducts: MarketplaceProduct[] = [
      {
        id: "shopee-001",
        title: `${query} - Flash Sale`,
        price: 89.99,
        currency: "USD",
        description: `${query} en oferta especial por tiempo limitado`,
        images: ["/samsung-galaxy-smartphone.png"],
        category: "Electronics",
        marketplace: "Shopee",
        availability: "in_stock",
        rating: 4.2,
        reviews: 2340,
        seller: "ShopeeOfficial",
        shipping: { cost: 0, time: "5-7 days" },
      },
      {
        id: "shopee-002",
        title: `${query} Bundle Deal`,
        price: 129.99,
        currency: "USD",
        description: `${query} con accesorios incluidos`,
        images: ["/generic-wireless-earbuds.png"],
        category: "Electronics",
        marketplace: "Shopee",
        availability: "in_stock",
        rating: 4.0,
        reviews: 876,
        seller: "BundleDeals",
        shipping: { cost: 5.99, time: "7-10 days" },
      },
    ]

    return mockProducts.slice(0, limit)
  }

  async getProduct(id: string): Promise<MarketplaceProduct | null> {
    const products = await this.searchProducts("product")
    return products.find((p) => p.id === id) || null
  }

  async getCategories(): Promise<string[]> {
    return ["Electronics", "Fashion", "Beauty", "Home", "Sports"]
  }

  async isAvailable(): Promise<boolean> {
    return true
  }
}

// Simulación de API de Temu
export class TemuAPI implements MarketplaceAPI {
  name = "Temu"

  async searchProducts(query: string, limit = 20): Promise<MarketplaceProduct[]> {
    const mockProducts: MarketplaceProduct[] = [
      {
        id: "temu-001",
        title: `${query} - Super Value`,
        price: 45.99,
        currency: "USD",
        description: `Affordable ${query} with great value for money`,
        images: ["/modern-smartphone.png"],
        category: "Electronics",
        marketplace: "Temu",
        availability: "in_stock",
        rating: 3.9,
        reviews: 1567,
        seller: "TemuDirect",
        shipping: { cost: 0, time: "10-15 days" },
      },
      {
        id: "temu-002",
        title: `${query} Set - 3 Pieces`,
        price: 67.99,
        currency: "USD",
        description: `Complete ${query} set with multiple pieces`,
        images: ["/generic-wireless-earbuds.png"],
        category: "Electronics",
        marketplace: "Temu",
        availability: "in_stock",
        rating: 4.1,
        reviews: 934,
        seller: "ValueSets",
        shipping: { cost: 2.99, time: "12-18 days" },
      },
    ]

    return mockProducts.slice(0, limit)
  }

  async getProduct(id: string): Promise<MarketplaceProduct | null> {
    const products = await this.searchProducts("product")
    return products.find((p) => p.id === id) || null
  }

  async getCategories(): Promise<string[]> {
    return ["Electronics", "Home", "Fashion", "Tools", "Garden"]
  }

  async isAvailable(): Promise<boolean> {
    return true
  }
}

// Factory para crear instancias de APIs
export class MarketplaceFactory {
  private static apis: Map<string, MarketplaceAPI> = new Map([
    ["amazon", new AmazonAPI()],
    ["mercadolibre", new MercadoLibreAPI()],
    ["ebay", new EBayAPI()],
    ["shopee", new ShopeeAPI()],
    ["temu", new TemuAPI()],
  ])

  static getAPI(marketplace: string): MarketplaceAPI | null {
    return this.apis.get(marketplace.toLowerCase()) || null
  }

  static getAllAPIs(): MarketplaceAPI[] {
    return Array.from(this.apis.values())
  }

  static getAvailableMarketplaces(): string[] {
    return Array.from(this.apis.keys())
  }
}

// Servicio agregador para buscar en múltiples marketplaces
export class MarketplaceAggregator {
  static async searchAllMarketplaces(query: string, limit = 50): Promise<MarketplaceProduct[]> {
    const apis = MarketplaceFactory.getAllAPIs()
    const results: MarketplaceProduct[] = []

    // Buscar en paralelo en todos los marketplaces
    const promises = apis.map(async (api) => {
      try {
        const products = await api.searchProducts(query, Math.ceil(limit / apis.length))
        return products
      } catch (error) {
        console.error(`Error searching in ${api.name}:`, error)
        return []
      }
    })

    const allResults = await Promise.all(promises)
    allResults.forEach((products) => results.push(...products))

    // Ordenar por rating y limitar resultados
    return results.sort((a, b) => b.rating - a.rating).slice(0, limit)
  }

  static async getProductById(marketplaceId: string, productId: string): Promise<MarketplaceProduct | null> {
    const api = MarketplaceFactory.getAPI(marketplaceId)
    if (!api) return null

    try {
      return await api.getProduct(productId)
    } catch (error) {
      console.error(`Error getting product from ${api.name}:`, error)
      return null
    }
  }
}
