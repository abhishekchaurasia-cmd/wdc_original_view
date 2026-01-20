// 'use client';

// import { Handle, Position } from 'reactflow';
// import { Factory, Box } from 'lucide-react';

// export default function SquareNode({ data }: any) {
//   const color = data.status === 'fail' ? '#dc2626' : '#16a34a';

//   return (
//     <div style={{ width: 50, height: 50 }}>
//       <div
//         style={{
//           width: 50,
//           height: 50,
//           border: `2px solid ${color}`,
//           borderRadius: 6,
//           background: '#ffffff',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center'
//         }}
//       >
//         <Box size={20} color={color} />
//         <Handle type="target" position={Position.Left} />
//         <Handle type="source" position={Position.Right} />
//       </div>
//     </div>
//   );
// }










import { Handle, Position } from 'reactflow';
import { useState, useRef, useEffect } from 'react';

type Props = {
  data: {
    status: 'ok' | 'fail';
    label?: string;
    capacity?: number | string;
    showTooltip?: boolean;  // Property to control tooltip visibility
    tooltipContent?: {      // Custom tooltip content
      title?: string;
      statusText?: string;
      capacityText?: string;
      demandText?: string;
    };
  };
};

export default function SquareNode({ data }: Props) {
  const isFail = data.status === 'fail';
  const nodeRef = useRef<HTMLDivElement>(null);
  const [showTooltip, setShowTooltip] = useState(false);

  // Ensure node receives pointer events
  useEffect(() => {
    if (nodeRef.current) {
      nodeRef.current.style.pointerEvents = 'all';
    }
  }, []);

  return (
    <div ref={nodeRef} style={{ position: 'relative', display: 'inline-block', pointerEvents: 'all' }}
      onMouseEnter={() => {
        if (data.showTooltip !== false) {  // Only show if not explicitly disabled
          setShowTooltip(true);
        }
      }}
      onMouseLeave={() => setShowTooltip(false)}>
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 8,
          border: `2px solid ${isFail ? '#dc2626' : '#16a34a'}`,
          background: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          pointerEvents: 'all' // Ensure this node receives events
        }}
      >
        {/* ICON */}
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke={isFail ? '#dc2626' : '#16a34a'}
          strokeWidth="2"
        >
          <path d="M21 16V8a2 2 0 0 0-1-1.73L13 2.27a2 2 0 0 0-2 0L4 6.27A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.73Z" />
        </svg>
      </div>

      {/* CUSTOM TOOLTIP */}
      {showTooltip && (
        <div
          style={{
            position: 'fixed',
            top: '50%',
            right: '100%',
            transform: 'translateY(-50%)',
            backgroundColor: '#1f2937',
            color: 'white',
            padding: '8px 12px',
            borderRadius: '4px',
            fontSize: '12px',
            whiteSpace: 'nowrap',
            zIndex: 999999,
            pointerEvents: 'none',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            marginRight: '20px'
          }}
        >
          <div style={{ fontWeight: 600 }}>{data.tooltipContent?.title || data.label || 'Node'}</div>
          <div>{data.tooltipContent?.statusText || `Status: ${isFail ? 'Not Feasible' : 'OK'}`}</div>
          <div>{data.tooltipContent?.capacityText || `Capacity: ${data.capacity ?? 'N/A'}`}</div>
          <div>{data.tooltipContent?.demandText || 'Demand: 100,000'}</div>
        </div>
      )}

      {/* Handles (hidden but required for edges) */}
      <Handle type="target" position={Position.Left} style={{ opacity: 0 }} />
      <Handle type="source" position={Position.Right} style={{ opacity: 0 }} />
    </div>
  );
}

