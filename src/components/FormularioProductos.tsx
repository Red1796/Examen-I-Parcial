import React from "react";

interface Props {
  productos: number[];
  actualizarProducto: (index: number, valor: string) => void;
}

const FormularioProductos: React.FC<Props> = ({ productos, actualizarProducto }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Productos</h2>
      <div className="flex flex-col gap-4">
        {productos.map((precio, idx) => (
          <div key={idx} className="flex flex-col">
            <label className="font-medium text-gray-700 mb-1">
              Producto {idx + 1}:
            </label>
            <input
              type="number"
              min="0"
              value={precio === 0 ? "" : precio}
              onChange={(e) => actualizarProducto(idx, e.target.value)}
              className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
              placeholder="Ingrese el precio"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FormularioProductos;
