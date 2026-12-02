import React, { createContext, useContext, useState, useEffect } from 'react';

const CarritoContext = createContext();

export function useCarrito() {
  return useContext(CarritoContext);
}

const STORAGE_KEY = 'rincon_crochet_carrito';

export function CarritoProvider({ children }) {
  const [carrito, setCarrito] = useState(() => {
    try {
      const guardado = localStorage.getItem(STORAGE_KEY);
      return guardado ? JSON.parse(guardado) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
    } catch (error) {
      console.error('Error al guardar el carrito en localStorage:', error);
    }
  }, [carrito]);

  const agregarAlCarrito = (producto, cantidad = 1) => {
    const cantNum = Math.max(1, Number(cantidad) || 1);
    const stockMax =
      producto.stock !== undefined && producto.stock !== null
        ? Number(producto.stock)
        : Infinity;

    setCarrito((prev) => {
      const existente = prev.find((item) => String(item.id) === String(producto.id));
      if (existente) {
        const nuevaCantidad = Math.min(stockMax, existente.cantidad + cantNum);
        return prev.map((item) =>
          String(item.id) === String(producto.id)
            ? { ...item, cantidad: nuevaCantidad }
            : item
        );
      }
      const cantidadInicial = Math.min(stockMax, cantNum);
      if (cantidadInicial <= 0) return prev;
      return [...prev, { ...producto, cantidad: cantidadInicial }];
    });
  };

  const eliminarItem = (id) => {
    setCarrito((prev) => prev.filter((item) => String(item.id) !== String(id)));
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const actualizarCantidad = (id, nuevaCantidad) => {
    const cantNum = Number(nuevaCantidad);
    if (cantNum <= 0) {
      eliminarItem(id);
      return;
    }
    setCarrito((prev) =>
      prev.map((item) => {
        if (String(item.id) !== String(id)) return item;
        const stockMax =
          item.stock !== undefined && item.stock !== null
            ? Number(item.stock)
            : Infinity;
        return { ...item, cantidad: Math.min(stockMax, cantNum) };
      })
    );
  };

  const totalItems = carrito.reduce((acc, item) => acc + Number(item.cantidad || 0), 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + Number(item.precio || 0) * Number(item.cantidad || 0),
    0
  );

  return (
    <CarritoContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        eliminarItem,
        vaciarCarrito,
        actualizarCantidad,
        totalItems,
        totalPrecio,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
}