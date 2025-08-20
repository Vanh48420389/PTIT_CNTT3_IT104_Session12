import React from 'react';

function add(a: number, b: number): number {
  return a + b;
}

function subtract(a: number, b: number): number {
  return a - b;
}

function multiply(a: number, b: number): number {
  return a * b;
}

function divide(a: number, b: number): number {
  return b !== 0 ? a / b : NaN;
}

export default function Ex2() {
  const a = 10;
  const b = 5;

  return (
    <div>
      <h2>Kết quả các phép tính với a = {a}, b = {b}</h2>
      <p>Cộng: {add(a, b)}</p>
      <p>Trừ: {subtract(a, b)}</p>
      <p>Nhân: {multiply(a, b)}</p>
      <p>Chia: {divide(a, b)}</p>
    </div>
  );
}