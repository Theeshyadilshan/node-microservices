const Visitor = require("../models/visitorModel");

exports.addVisitor = async (req,res) => {
    const {ip}=req.body
    try {
      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);
  
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);
  
      // Check if the IP has already been logged today
      const existingVisitor = await Visitor.findOne({
        ip,
        timestamp: {
          $gte: startOfDay,
          $lt: endOfDay,
        },
      });
  
      if (!existingVisitor) {
        const newVisitor = new Visitor({ ip });
        await newVisitor.save();
        return res.status(200).json({ msg:"success"});
      }
  
      return res.status(200).json({ msg:"success"});
    } catch (error) {
      console.error('Error logging visitor:', error);
      return res.status(500).json({ msg:"error"});
    }
  };

  exports.getTotalNumberOfVisitors = async (req,res) => {
    try {
      const totalVisitors = await Visitor.countDocuments();
      return res.status(200).json({ totalVisitors:totalVisitors});
    } catch (error) {
      return res.status(500).json({ totalVisitors:0});
    }
  };

exports.getVisitorsLast6Days = async (req,res) => {
  try {
    const labels = [];
    const data = [];

    for (let i = 5; i >= 0; i--) {
      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);
      startOfDay.setDate(startOfDay.getDate() - i);

      const endOfDay = new Date(startOfDay);
      endOfDay.setHours(23, 59, 59, 999);

      const count = await Visitor.countDocuments({
        timestamp: {
          $gte: startOfDay,
          $lt: endOfDay,
        },
      });

      labels.push(startOfDay.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
      }));

      data.push(count);
    }
    return res.status(200).json({ labels, data });
  } catch (error) {
    console.error('Error fetching visitor data:', error);
    return res.status(200).json({ labels: [], data: [] });
  }
};

  