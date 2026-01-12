// Test utility to generate and save 100MB of data to IndexedDB
import storage from './storage';

// Category-specific image collections from Unsplash
const categoryImages = {
    'Metal': [
        'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1605557202138-0952d007c669?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1563298723-dcfebaa392e3?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=1200&auto=format&fit=crop'
    ],
    'Plastic': [
        'https://images.unsplash.com/photo-1621451537084-482c73073a0f?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1607968565043-36af90dde238?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1583183443932-8c7e26e9e1e1?w=1200&auto=format&fit=crop'
    ],
    'Paper': [
        'https://images.unsplash.com/photo-1594322436404-5a0526db4d13?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=1200&auto=format&fit=crop'
    ],
    'Electronics': [
        'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=1200&auto=format&fit=crop'
    ],
    'Glass': [
        'https://images.unsplash.com/photo-1572635148818-ef6fd45eb394?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=1200&auto=format&fit=crop'
    ]
};

// Generate a large base64 image (~500KB each) for testing storage capacity
const generateLargeBase64Image = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    const targetSize = 500 * 1024; // 500KB
    let result = 'data:image/jpeg;base64,';

    // Generate random base64 string
    for (let i = 0; i < targetSize * 0.75; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    return result;
};

// Generate random listing data
const generateRandomListing = (index, useLargeImages = true) => {
    const categories = ['Metal', 'Plastic', 'Paper', 'Electronics', 'Glass'];
    const conditions = ['good', 'fair', 'poor'];
    const titles = [
        'Industrial Aluminum Scrap',
        'HDPE Plastic Bottles',
        'Copper Wire Bundle',
        'Electronic Components',
        'Cardboard Boxes',
        'Steel Sheets',
        'PET Bottles',
        'Computer Parts',
        'Glass Bottles',
        'Mixed Metal Scrap'
    ];

    const category = categories[Math.floor(Math.random() * categories.length)];
    const title = titles[Math.floor(Math.random() * titles.length)] + ` #${index}`;
    const weight = Math.floor(Math.random() * 1000) + 50;
    const price = Math.floor(Math.random() * 50000) + 1000;

    // Generate 2-3 images per listing
    const numImages = useLargeImages ? 2 : Math.floor(Math.random() * 3) + 2;
    const images = [];

    if (useLargeImages) {
        // Use large base64 images to reach 100MB with minimum listings
        // But also include category-specific URL as thumbnail for display
        const categoryImagePool = categoryImages[category];

        for (let i = 0; i < numImages; i++) {
            // Pick a random image from the category pool
            const randomIndex = Math.floor(Math.random() * categoryImagePool.length);
            const baseUrl = categoryImagePool[randomIndex];

            // Add random seed to make each image unique (prevents caching)
            const uniqueUrl = `${baseUrl}&seed=${Date.now()}_${Math.random()}_${i}`;

            images.push({
                id: Date.now() + Math.random() + i,
                url: uniqueUrl,
                // Also store base64 for storage size (but use URL for display)
                base64: generateLargeBase64Image()
            });
        }
    } else {
        // Use URL images (smaller, for quick tests)
        const categoryImagePool = categoryImages[category];
        for (let i = 0; i < numImages; i++) {
            const randomIndex = Math.floor(Math.random() * categoryImagePool.length);
            const baseUrl = categoryImagePool[randomIndex];

            // Add random seed to make each image unique
            const uniqueUrl = `${baseUrl}&seed=${Date.now()}_${Math.random()}_${i}`;

            images.push({
                id: Date.now() + Math.random() + i,
                url: uniqueUrl
            });
        }
    }

    // Generate longer description to increase data size
    const longDescription = `High-quality ${category.toLowerCase()} scrap material. Item #${index}. 
    
    DETAILED DESCRIPTION:
    This is a premium quality ${category.toLowerCase()} scrap material sourced from verified industrial facilities. The material has been carefully sorted, cleaned, and prepared for recycling or industrial reuse. All items meet industry standards and quality requirements.
    
    SPECIFICATIONS:
    - Material Type: ${category}
    - Condition: ${conditions[Math.floor(Math.random() * conditions.length)]}
    - Weight: ${weight} kg
    - Price: ₹${price}
    - Origin: Industrial manufacturing surplus
    - Quality Grade: A+ Premium
    - Contamination Level: Minimal (<2%)
    - Moisture Content: Low
    - Processing: Pre-sorted and cleaned
    
    SUITABLE FOR:
    - Industrial recycling facilities
    - Manufacturing plants
    - Scrap dealers and aggregators
    - Export purposes
    - Raw material procurement
    
    ADDITIONAL INFORMATION:
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
    
    QUALITY ASSURANCE:
    All materials are inspected and verified before listing. We ensure compliance with environmental regulations and industry standards. Material composition has been tested and certified. Suitable for direct processing without additional sorting required.
    
    PICKUP & DELIVERY:
    Available for immediate pickup from our facility. Bulk orders welcome. Transportation can be arranged at additional cost. Material is stored in covered, dry conditions to maintain quality.
    
    CONTACT INFORMATION:
    For bulk orders, custom requirements, or additional information, please contact us directly. We offer competitive pricing for large quantities and regular buyers.`;

    return {
        id: Date.now() + index,
        title,
        category,
        weight: weight.toString(),
        price: price.toString(),
        description: longDescription,
        location: `Industrial Area Phase ${Math.floor(Math.random() * 5) + 1}, Test City, Warehouse ${Math.floor(Math.random() * 20) + 1}, Sector ${Math.floor(Math.random() * 50) + 1}`,
        condition: conditions[Math.floor(Math.random() * conditions.length)],
        status: 'active',
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        images,
        // Additional metadata to increase size
        seller: {
            name: `Seller ${index}`,
            rating: (4 + Math.random()).toFixed(1),
            totalSales: Math.floor(Math.random() * 500),
            verified: Math.random() > 0.3,
            joinedDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString()
        },
        specifications: {
            purity: `${(85 + Math.random() * 15).toFixed(1)}%`,
            density: `${(2 + Math.random() * 5).toFixed(2)} g/cm³`,
            meltingPoint: `${(500 + Math.random() * 1000).toFixed(0)}°C`,
            packaging: ['Bulk', 'Baled', 'Loose', 'Containerized'][Math.floor(Math.random() * 4)],
            minimumOrder: `${Math.floor(Math.random() * 100) + 50} kg`
        },
        tags: ['recycling', 'industrial', 'scrap', category.toLowerCase(), 'wholesale', 'bulk', 'premium'],
        views: Math.floor(Math.random() * 1000),
        favorites: Math.floor(Math.random() * 50),
        lastUpdated: new Date().toISOString()
    };
};

// Main test function to generate 100MB of data
export const generate100MBTestData = async (onProgress) => {
    console.log('🚀 Starting 100MB data generation...');

    try {
        // Clear existing data first
        await storage.clearAll();
        console.log('✅ Cleared existing data');

        let totalSize = 0;
        const targetSize = 100 * 1024 * 1024; // 100MB in bytes
        let listingCount = 0;

        // Generate listings until we reach ~100MB (no listing limit)
        while (totalSize < targetSize) {
            listingCount++;

            // Generate listing with category-specific images
            const listing = generateRandomListing(listingCount);

            // Save to IndexedDB
            await storage.saveListing(listing);

            // Check actual storage size every 100 listings (for performance)
            if (listingCount % 100 === 0 || totalSize === 0) {
                const estimate = await storage.getStorageEstimate();
                totalSize = estimate.usage || 0;

                const progressMB = (totalSize / (1024 * 1024)).toFixed(2);
                const percentComplete = ((totalSize / targetSize) * 100).toFixed(1);

                if (onProgress) {
                    onProgress({
                        listingCount,
                        sizeMB: progressMB,
                        percentComplete,
                        currentListing: listing.title
                    });
                }

                console.log(`📦 Created ${listingCount} listings | Storage: ${progressMB} MB (${percentComplete}%)`);

                // If we're close to 100MB, check more frequently
                if (totalSize > targetSize * 0.95) {
                    const finalEstimate = await storage.getStorageEstimate();
                    if (finalEstimate.usage >= targetSize) {
                        console.log(`✅ Reached target! Stopping at ${listingCount} listings`);
                        break;
                    }
                }
            }

            // Small delay every 50 listings to prevent UI blocking
            if (listingCount % 50 === 0) {
                await new Promise(resolve => setTimeout(resolve, 10));
            }
        }

        // Get final storage estimate
        const estimate = await storage.getStorageEstimate();

        console.log('✅ Data generation complete!');
        console.log(`📊 Created ${listingCount} listings`);
        console.log(`💾 Storage used: ${estimate.usageMB} MB / ${estimate.quotaMB} MB (${estimate.percentUsed}%)`);

        return {
            success: true,
            listingCount,
            sizeMB: estimate.usageMB,
            quotaMB: estimate.quotaMB,
            percentUsed: estimate.percentUsed
        };

    } catch (error) {
        console.error('❌ Error generating test data:', error);
        return {
            success: false,
            error: error.message
        };
    }
};

// Quick test with smaller dataset (10MB)
export const generate10MBTestData = async (onProgress) => {
    console.log('🚀 Starting 10MB data generation...');

    try {
        await storage.clearAll();
        console.log('✅ Cleared existing data');

        let totalSize = 0;
        const targetSize = 10 * 1024 * 1024; // 10MB
        const maxListings = 20; // Maximum 20 listings for quick test
        let listingCount = 0;

        while (totalSize < targetSize && listingCount < maxListings) {
            listingCount++;
            const listing = generateRandomListing(listingCount);
            const listingSize = JSON.stringify(listing).length;

            // Check if adding this listing would exceed 10MB
            if (totalSize + listingSize > targetSize) {
                console.log(`⚠️ Stopping at ${listingCount - 1} listings to stay under 10MB`);
                break;
            }

            totalSize += listingSize;

            await storage.saveListing(listing);

            const progressMB = (totalSize / (1024 * 1024)).toFixed(2);

            if (onProgress) {
                onProgress({
                    listingCount,
                    sizeMB: progressMB,
                    currentListing: listing.title
                });
            }

            console.log(`📦 Created listing ${listingCount}/${maxListings} | Total: ${progressMB} MB`);
        }

        const estimate = await storage.getStorageEstimate();
        console.log('✅ 10MB test data generated!');
        console.log(`💾 Storage: ${estimate.usageMB} MB`);

        return {
            success: true,
            listingCount,
            sizeMB: estimate.usageMB
        };

    } catch (error) {
        console.error('❌ Error:', error);
        return { success: false, error: error.message };
    }
};

// Clear all test data
export const clearTestData = async () => {
    try {
        await storage.clearAll();
        console.log('✅ All test data cleared');
        return { success: true };
    } catch (error) {
        console.error('❌ Error clearing data:', error);
        return { success: false, error: error.message };
    }
};

// Get current storage stats
export const getStorageStats = async () => {
    try {
        const estimate = await storage.getStorageEstimate();
        const listings = await storage.getAllListings();

        return {
            listingCount: listings.length,
            usageMB: estimate.usageMB,
            quotaMB: estimate.quotaMB,
            percentUsed: estimate.percentUsed,
            availableMB: (estimate.quotaMB - estimate.usageMB).toFixed(2)
        };
    } catch (error) {
        console.error('❌ Error getting stats:', error);
        return null;
    }
};
