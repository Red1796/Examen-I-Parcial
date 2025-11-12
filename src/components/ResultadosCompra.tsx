import React from "react";

interface Props {
  subtotal: number;
  descuento: number;
  total: number;
  porcentaje: number;
}

const ResultadosCompra: React.FC<Props> = ({
  subtotal,
  descuento,
  total,
  porcentaje,
}) => {
  const color =
    porcentaje === 0
      ? "text-gray-700"
      : porcentaje === 10
      ? "text-yellow-600"
      : porcentaje === 20
      ? "text-orange-600"
      : "text-red-600";

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Resultados</h2>

      <div className="p-4 border rounded-lg bg-gray-50 shadow-sm">
        <div className="flex justify-between mb-2">
          <span className="font-semibold">Subtotal:</span>
          <span>L. {subtotal.toFixed(2)}</span>
        </div>

        <div className={`flex justify-between mb-2 ${color}`}>
          <span className="font-semibold">{`Descuento ${porcentaje}%:`}</span>
          <span>- L. {descuento.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-lg font-bold text-blue-600 mt-2">
          <span>Total a Pagar:</span>
          <span>L. {total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default ResultadosCompra;
