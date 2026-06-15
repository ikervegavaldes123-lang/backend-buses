import { Schema, model } from "mongoose";

// Opcional: Puedes definir los roles específicos para tu sistema de transporte aquí
export const ROLES_SISTEMA = [
    "ADMIN",
    "OPERADOR",
    "CLIENTE" 
] as const;

const UsuarioSchema = new Schema(
  {
    nombre: { type: String, required: true },
    ap_paterno: { type: String, required: true },
    ap_materno: { type: String, required: true },
    ci: { type: String, required: true, unique: true },
    
    password: {
      type: String,
      required: true,
      select: false, // Evita que se filtre el password en las consultas por defecto
    },
    
    rol: {
      type: String,
      enum: ROLES_SISTEMA,
      required: true,
    },
    
    estado: { 
      type: String, 
      required: true, 
      default: "ACTIVO" 
    },
  },
  { 
    // Mapea automáticamente la fecha de creación al campo solicitado
    timestamps: { createdAt: "fecha_registro", updatedAt: true } 
  }
);

export default model("Usuario", UsuarioSchema);