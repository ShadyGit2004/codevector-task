const Product = require("../models/product.js");

module.exports.getProducts = async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 20;
    const category = req.query.category;

    let filter = {};

    if (category) {
      filter.category = category;
    }

    if (req.query.cursorUpdatedAt && req.query.cursorId) {
      filter.$or = [
        {
          updatedAt: {
            $lt: new Date(req.query.cursorUpdatedAt),
          },
        },
        {
          updatedAt: new Date(req.query.cursorUpdatedAt),
          _id: {
            $lt: req.query.cursorId,
          },
        },
      ];
    }
    
    const products = await Product.find(filter)
      .sort({ updatedAt: -1, _id: -1 })
      .limit(limit);

    let nextCursor = null;

    if (products.length > 0) {
      const last = products[products.length - 1];

      nextCursor = {
        cursorUpdatedAt: last.updatedAt,
        cursorId: last._id,
      };
    }
   
    res.json({
      count: products.length,
      products,
      nextCursor,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};
