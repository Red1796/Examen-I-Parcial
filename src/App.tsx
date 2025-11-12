import React, { useState, useEffect } from "react";
import FormularioProductos from "./components/FormularioProductos";
import ResultadosCompra from "./components/ResultadosCompra";

const App: React.FC = () => {
  const [productos, setProductos] = useState<number[]>([0, 0, 0, 0, 0]);
  const [subtotal, setSubtotal] = useState<number>(0);
  const [descuento, setDescuento] = useState<number>(0);
  const [porcentajeDescuento, setPorcentajeDescuento] = useState<number>(0);
  const [total, setTotal] = useState<number>(0);
  const [error, setError] = useState<string>("");

  const actualizarProducto = (index: number, valor: string) => {
    if (valor === "") {
      const copia = [...productos];
      copia[index] = 0;
      setProductos(copia);
      setError("");
      return;
    }

    const numero = parseFloat(valor);

    if (isNaN(numero)) {
      setError("Solo se permiten valores numericos.");
      return;
    }

    if (numero < 0) {
      setError("No se permiten valores negativos.");
      return;
    }

    setError("");
    const copia = [...productos];
    copia[index] = numero;
    setProductos(copia);
  };

  useEffect(() => {
    const sub = productos.reduce((acc, val) => acc + (isFinite(val) ? val : 0), 0);
    let porcentaje = 0;
    if (sub >= 1000 && sub <= 4999.99) porcentaje = 10;
    else if (sub >= 5000 && sub <= 8999.99) porcentaje = 20;
    else if (sub >= 9000 && sub <= 12999.99) porcentaje = 30;
    else porcentaje = 0;

    const desc = sub * (porcentaje / 100);
    const tot = sub - desc;

    setSubtotal(Number(sub.toFixed(2)));
    setPorcentajeDescuento(porcentaje);
    setDescuento(Number(desc.toFixed(2)));
    setTotal(Number(tot.toFixed(2)));
  }, [productos]);

  return (
    <div className="max-w-5xl mx-auto mt-10 p-8 bg-white shadow-xl rounded-2xl">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-700">
        Calculadora de Descuentos
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Formulario */}
        <FormularioProductos productos={productos} actualizarProducto={actualizarProducto} />

        {/* Resultados */}
        <ResultadosCompra
          subtotal={subtotal}
          descuento={descuento}
          porcentaje={porcentajeDescuento}
          total={total}
        />
      </div>

      {error && (
        <div className="fixed bottom-6 right-6 bg-red-100 text-red-800 border border-red-300 px-4 py-3 rounded-lg shadow-lg animate-bounce">
          {error}
        </div>
      )}
    </div>
  );
};

export default App;
