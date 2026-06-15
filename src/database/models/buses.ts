import { Schema, model } from "mongoose";

const BusSchema = new Schema(
  {
    sigla: { type: String, required: true },
    tipo: { type: String, required: true },
    num_placa: { type: String, required: true, unique: true },
    estado: { type: String, required: true, default: "ACTIVO" },
    num_asientos: { type: Number, required: true },
  },
  { 
    timestamps: { createdAt: "fecha_registro", updatedAt: true } 
  }
);

export default model("Bus", BusSchema);