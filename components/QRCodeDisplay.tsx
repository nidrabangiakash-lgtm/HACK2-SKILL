'use client';

import { useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';

interface QRCodeDisplayProps {
  patientId: string;
  patientName?: string;
}

export default function QRCodeDisplay({ patientId, patientName }: QRCodeDisplayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Simple ASCII QR code representation for hackathon prototype
    // In production, you'd use a library like qrcode.js
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    const size = 200;
    canvasRef.current.width = size;
    canvasRef.current.height = size;

    // Create a pattern-based representation (simulated QR)
    const moduleSize = 8;
    const data = `MEDIMITRA:${patientId}:${patientName}`;
    
    // Draw background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);

    // Draw border
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, size, size);

    // Draw simulated QR pattern using the patient ID
    ctx.fillStyle = '#000000';
    let x = moduleSize;
    let y = moduleSize;
    
    // Create pattern from patient ID
    for (let i = 0; i < data.length; i++) {
      const charCode = data.charCodeAt(i);
      for (let bit = 0; bit < 8; bit++) {
        if (charCode & (1 << bit)) {
          ctx.fillRect(x, y, moduleSize - 2, moduleSize - 2);
        }
        x += moduleSize;
        if (x >= size - moduleSize) {
          x = moduleSize;
          y += moduleSize;
          if (y >= size - moduleSize) {
            break;
          }
        }
      }
    }

    // Draw version info at bottom
    ctx.fillStyle = '#666666';
    ctx.font = '10px sans-serif';
    ctx.fillText('SIMULATED QR', 10, size - 5);
  }, [patientId, patientName]);

  return (
    <Card className="border border-border p-4 text-center bg-card">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground mb-2">Patient QR Code</h3>
        <canvas
          ref={canvasRef}
          className="mx-auto bg-white rounded border border-border"
        />
      </div>
      <div className="text-xs text-muted-foreground">
        <p className="font-mono break-all">{patientId}</p>
        {patientName && <p className="mt-1">{patientName}</p>}
      </div>
    </Card>
  );
}
