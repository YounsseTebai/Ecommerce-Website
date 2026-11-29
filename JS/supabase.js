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
// TEST DATABASE CONNECTION
// ========================================

async function testSupabaseConnection() {

    const { data, error } = await supabaseClient
        .from("products")
        .select("*");

    if (error) {
        console.error("Supabase Error:", error.message);
        return;
    }

    console.log("Products loaded from Supabase:", data);

    console.log("Total products:", data.length);
}

testSupabaseConnection();