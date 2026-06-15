import { Schema, model } from "mongoose";

const ChoferSchema = new Schema(
  {
    nombre: { type: String, required: true },
    ap_paterno: { type: String, required: true },
    ap_materno: { type: String, required: true },
    contacto: { type: String, required: true },
    ci: { type: String, required: true, unique: true },
    direccion: { type: String, required: true },
    estado: { type: String, required: true, default: "ACTIVO" },

    // Referencia / Llave foránea a Colección Turnos
    turnos: {
      type: Schema.Types.ObjectId,
      ref: "Turno",
      required: true,
    },

    // Vínculo directo con un autobús específico según las relaciones del sistema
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

export default model("Chofer", ChoferSchema);