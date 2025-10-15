// import mongoose from "mongoose";

// const usageLogSchema = new mongoose.Schema(
//   {
//     user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//     apiKey: { type: String, required: true },
//     phoneNumber: { type: String, required: true },
//     valid: { type: Boolean },
//     carrier: { type: String },
//     country: { type: String },
//     status: {
//       type: String,
//       enum: ["OK", "ERR"],
//       default: "OK",
//     }, // ✅ new field for success/failure tracking
//   },
//   { timestamps: true } // ✅ adds createdAt / updatedAt for daily & monthly stats
// );

// const UsageLog = mongoose.model("UsageLog", usageLogSchema);
// export default UsageLog;


import mongoose from "mongoose";

const usageLogSchema = new mongoose.Schema(
  {
    user: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
      required: true 
    },

    apiKey: { 
      type: String, 
      required: true 
    },

    phoneNumber: { 
      type: String, 
      required: true 
    },

    valid: { 
      type: Boolean, 
      default: false 
    },

    carrier: { 
      type: String, 
      default: "unknown" 
    },

    country: { 
      type: String, 
      default: null 
    },

    lineType: { 
      type: String, 
      default: "unknown"
    },

    endpoint: { 
      type: String, 
      default: "/api/validate" 
    },

    status: {
      type: String,
      enum: ["OK", "ERR"],
      default: "OK",
    },

    responseData: { 
      type: Object, 
      default: {} 
    },
  },
  { timestamps: true } 
);

export default mongoose.model("UsageLog", usageLogSchema);
