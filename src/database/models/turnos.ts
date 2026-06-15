import { Schema, model } from "mongoose";

const TurnoSchema = new Schema(
  {
    turno: { type: String, required: true }, // Ej: "Mañana", "Tarde", "Noche"
    dia: { type: String, required: true },
    hora_inicio: { type: String, required: true },
    hora_fin: { type: String, required: true },
    origen: { type: String, required: true },
    destino: { type: String, required: true },
    estado: { type: String, required: true, default: "ACTIVO" },
    
    // Referencia / Llave foránea a Colección Buses
    bus_id: {
      type: Schema.Types.ObjectId,
      ref: "Bus",
      required: true,
    },
  },
  { 
    timestamps: { createdAt: "fecha_registro", updatedAt: true } 
  }
);

export default model("Turno", TurnoSchema);