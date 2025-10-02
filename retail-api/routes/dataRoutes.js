const express = require('express');
const router = express.Router();

// --- MOCK DATA ---
// Mock data is used until the database connection is set up
const mockData = {
    salesByMonth: [
        { name: 'Jan', sales: 4000 },
        { name: 'Feb', sales: 3000 },
        { name: 'Mar', sales: 5000 },
        { name: 'Apr', sales: 4500 },
        { name: 'May', sales: 6200 },
        { name: 'Jun', sales: 7800 },
    ],
    inventoryStatus: [
        { name: 'Electronics', stock: 120, outOfStock: 15 },
        { name: 'Apparel', stock: 350, outOfStock: 5 },
        { name: 'Groceries', stock: 500, outOfStock: 22 },
        { name: 'Home Goods', stock: 210, outOfStock: 8 },
    ],
    summaryMetrics: {
        totalRevenue: 255000,
        yoyGrowth: 12.5,
        customerSatisfaction: 4.6,
        itemsSold: 15400,
    }
};
// -----------------

/**
 * @route GET /api/data/summary
 * @description Fetches high-level summary metrics for the dashboard.
 * @access Public (Will be protected with Auth later)
 **/
router.get('/summary', (req, res) => {
    // In a real application, this would query the database
    res.json({
        success: true,
        data: mockData.summaryMetrics
    });
});

/**
 * @route GET /api/data/sales
 * @description Fetches detailed sales data (e.g., for charting).
 * @access Public
 */
router.get('/sales', (req, res) => {
    res.json({
        success: true,
        data: mockData.salesByMonth
    });
});

/**
 * @route GET /api/data/inventory
 * @description Fetches inventory status data.
 * @access Public
 */
router.get('/inventory', (req, res) => {
    res.json({
        success: true,
        data: mockData.inventoryStatus
    });
});


module.exports = router;
