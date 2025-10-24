import { usuarioModel } from "../../features/usuario/usuarioModel.js";
import { pensamentoModel } from "../../features/pensamento/pensamentoModel.js";

pensamentoModel.belongsTo(usuarioModel, {foreignKey: "usuarioId"})
usuarioModel.hasMany(pensamentoModel, {foreignKey: "usuarioId"})

export {usuarioModel, pensamentoModel}