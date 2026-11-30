// ========================================
// REWEAR - SUPABASE CONFIGURATION
// ========================================

const SUPABASE_URL = "https://uuouozvcjkoqpovxbntq.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_MJPAC6ZokKyO1kN3TksTHw_9pxDaXkz";

// Initialize Supabase client
const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);



// ========================================
// LOAD PRODUCTS FROM SUPABASE
// ========================================

async function loadProductsFromSupabase() {

    const { data, error } = await supabaseClient
        .from("products")
        .select(`
            *,
            product_variants (
                id,
                size,
                stock_quantity
            )
        `)
        .eq("is_active", true)
        .order("id");

    if (error) {
        console.error("Products loading error:", error.message);
        return [];
    }

    const products = data.map(product => ({
        id: product.id,
        name: product.name,
        category: product.category,
        price: Number(product.price),
        description: product.description || "",
        images: product.images || [],
        condition: product.condition,
        featured: product.featured,

        sizes: product.product_variants.map(variant => variant.size),

        variants: product.product_variants.map(variant => ({
            id: variant.id,
            size: variant.size,
            stock: variant.stock_quantity
        }))
    }));

    console.log("Products loaded:", products);
    console.log("Total products:", products.length);

    return products;
}