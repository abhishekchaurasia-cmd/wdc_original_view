// 'use client';

// import ReactFlow from 'reactflow';
// import 'reactflow/dist/style.css';
// import SquareNode from './SquareNode';

// const nodeTypes = { square: SquareNode };

// /* ---------- LABEL ---------- */
// const Label = ({ x, y, title, value }: any) => (
//   <div
//     style={{
//       position: 'absolute',
//       left: x - 60,
//       top: y + 55,
//       width: 170,
//       textAlign: 'center',
//       pointerEvents: 'none',
//       background: '#ffffff',
//       padding: '6px 6px',
//       borderRadius: 5
//     }}
//   >
//     <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>
//       {title}
//     </div>
//     <div style={{ fontSize: 12, color: '#374151' }}>
//       {value}
//     </div>
//   </div>
// );

// export default function SupplyDiagram() {
//   const demand = 100000;

//   /* ---------- CONSTRAINTS ---------- */
//   const constraints = [
//     { id: 'hga', label: 'HGA', value: '1,978,000 HGA', capacity: 1978000, x: 300, y: 70 },
//     { id: 'media', label: 'Media', value: '643,019 Media', capacity: 40000, x: 300, y: 200 }, // ❌ FAIL
//     { id: 'mech', label: 'Mechanical', value: '8 / 8 Mechanical', capacity: 8, x: 300, y: 320 },
//     { id: 'elec', label: 'Electrical', value: '20 / 20 Electrical', capacity: 20, x: 300, y: 440 },
//     { id: 'nonhga', label: 'Non-HGA', value: '3 / 3 Non-HGA', capacity: 3, x: 300, y: 560 }
//   ];

//   const failingConstraint = constraints.find(c => c.capacity < demand);

//   /* ---------- PROCESS ---------- */
// const process = [
//   { id: 'prb',    label: 'PRB / Cleanroom', value: '109,890 HDD', x: 760,  y: 320 },
//   { id: 'betest', label: 'PRB / BE Test',   value: '109,890 HDD', x: 980,  y: 320 },
//   { id: 'output', label: 'Output',          value: '65,000 HDD',  x: 1200, y: 320 }
// ];

//   /* ---------- NODES ---------- */
//   const nodes = [
//     { id: 'demand', type: 'square', data: { status: 'ok' }, position: { x: 5, y: 320 } },

//     ...constraints.map(c => ({
//       id: c.id,
//       type: 'square',
//       data: { status: failingConstraint?.id === c.id ? 'fail' : 'ok' },
//       position: { x: c.x, y: c.y }
//     })),

//     ...process.map(p => ({
//       id: p.id,
//       type: 'square',
//       data: { status: failingConstraint ? 'fail' : 'ok' },
//       position: { x: p.x, y: p.y }
//     }))
//   ];

//   /* ---------- EDGES ---------- */
//   const edges = [
//     // Demand → constraints
//     ...constraints.map(c => ({
//       id: `d-${c.id}`,
//       source: 'demand',
//       target: c.id,
//       type: 'smoothstep',
//       style: { stroke: '#16a34a', strokeWidth: 1.5 }
//     })),

//     // Constraints → PRB
//     ...constraints.map(c => ({
//       id: `${c.id}-prb`,
//       source: c.id,
//       target: 'prb',
//       type: 'smoothstep',
//       style: {
//         stroke:
//           failingConstraint && c.id === failingConstraint.id
//             ? '#dc2626'
//             : '#16a34a',
//         strokeWidth: 1.5
//       }
//     })),

//     // PRB → BE Test → Output
//     ...['prb', 'betest'].map((id, i) => ({
//       id: `${id}-${['betest', 'output'][i]}`,
//       source: id,
//       target: ['betest', 'output'][i],
//       type: 'smoothstep',
//       style: {
//         stroke: failingConstraint ? '#dc2626' : '#16a34a',
//         strokeWidth: 1.5
//       }
//     }))
//   ];

//   return (
//     <div
//       style={{
//         minHeight: '100vh',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         background: '#f9fafb'
//       }}
//     >
//       <div
//         style={{
//           position: 'relative',
//           width: 1400,   // ✅ increased
//           height: 1000,   // ✅ increased
//           background: '#ffffff',
//           border: '1px solid #e5e7eb'
//         }}
//       >
//         <ReactFlow
//           nodes={nodes}
//           edges={edges}
//           nodeTypes={nodeTypes}

//           /* 🔒 STATIC */
//           nodesDraggable={false}
//           nodesConnectable={false}
//           elementsSelectable={false}
//           panOnDrag={false}
//           zoomOnScroll={false}
//           zoomOnPinch={false}
//           zoomOnDoubleClick={false}

//           fitView={false}
//         />

//         {/* Labels */}
//         <Label x={40} y={320} title="Demand Request" value="100,000" />
//         {constraints.map(c => (
//           <Label key={c.id} x={c.x} y={c.y} title={c.label} value={c.value} />
//         ))}
//         {process.map(p => (
//           <Label key={p.id} x={p.x} y={p.y} title={p.label} value={p.value} />
//         ))}
//       </div>
//     </div>
//   );
// }








//working code

// 'use client';

// import ReactFlow from 'reactflow';
// import 'reactflow/dist/style.css';
// import SquareNode from './SquareNode';

// const nodeTypes = { square: SquareNode };

// /* ---------- LABEL ---------- */
// const Label = ({ x, y, title, value }: any) => (
//   <div
//     style={{
//       position: 'absolute',
//       left: x - 60,
//       top: y + 55,
//       width: 170,
//       textAlign: 'center',
//       pointerEvents: 'none',
//       background: '#ffffff',
//       padding: '6px 6px',
//       borderRadius: 5
//     }}
//   >
//     <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>
//       {title}
//     </div>
//     <div style={{ fontSize: 12, color: '#374151' }}>
//       {value}
//     </div>
//   </div>
// );

// export default function SupplyDiagram() {
//   const demand = 100000;

//   /* ---------- CONSTRAINTS (CENTER-LEFT, EQUAL SPACING) ---------- */
//   const constraints = [
//     { id: 'hga', label: 'HGA', value: '1,978,000 HGA', capacity: 1978000, x: 450, y: 70 },
//     { id: 'media', label: 'Media', value: '643,019 Media', capacity: 40000, x: 450, y: 200 }, // ❌ FAIL
//     { id: 'mech', label: 'Mechanical', value: '8 / 8 Mechanical', capacity: 8, x: 450, y: 320 },
//     { id: 'elec', label: 'Electrical', value: '20 / 20 Electrical', capacity: 20, x: 450, y: 440 },
//     { id: 'nonhga', label: 'Non-HGA', value: '3 / 3 Non-HGA', capacity: 3, x: 450, y: 560 }
//   ];

//   const failingConstraint = constraints.find(c => c.capacity < demand);

//   /* ---------- PROCESS (CENTER-RIGHT, EQUAL SPACING) ---------- */
//   const process = [
//     { id: 'prb',    label: 'PRB / Cleanroom', value: '109,890 HDD', x: 700,  y: 320 },
//     { id: 'betest', label: 'PRB / BE Test',   value: '109,890 HDD', x: 950,  y: 320 },
//     { id: 'output', label: 'Output',          value: '65,000 HDD',  x: 1200, y: 320 }
//   ];

//   /* ---------- NODES ---------- */
//   const nodes = [
//     {
//       id: 'demand',
//       type: 'square',
//       data: { status: 'ok' },
//       position: { x: 200, y: 320 }   // ✅ symmetric with right side
//     },

//     ...constraints.map(c => ({
//       id: c.id,
//       type: 'square',
//       data: { status: failingConstraint?.id === c.id ? 'fail' : 'ok' },
//       position: { x: c.x, y: c.y }
//     })),

//     ...process.map(p => ({
//       id: p.id,
//       type: 'square',
//       data: { status: failingConstraint ? 'fail' : 'ok' },
//       position: { x: p.x, y: p.y }
//     }))
//   ];

//   /* ---------- EDGES ---------- */
//   const edges = [
//     // Demand → constraints
//     ...constraints.map(c => ({
//       id: `d-${c.id}`,
//       source: 'demand',
//       target: c.id,
//       type: 'smoothstep',
//       style: { stroke: '#16a34a', strokeWidth: 1.5 }
//     })),

//     // Constraints → PRB
//     ...constraints.map(c => ({
//       id: `${c.id}-prb`,
//       source: c.id,
//       target: 'prb',
//       type: 'smoothstep',
//       style: {
//         stroke:
//           failingConstraint && c.id === failingConstraint.id
//             ? '#dc2626'
//             : '#16a34a',
//         strokeWidth: 1.5
//       }
//     })),

//     // PRB → BE Test → Output
//     ...['prb', 'betest'].map((id, i) => ({
//       id: `${id}-${['betest', 'output'][i]}`,
//       source: id,
//       target: ['betest', 'output'][i],
//       type: 'smoothstep',
//       style: {
//         stroke: failingConstraint ? '#dc2626' : '#16a34a',
//         strokeWidth: 1.5
//       }
//     }))
//   ];

//   return (
//     <div
//       style={{
//         minHeight: '100vh',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         background: '#f9fafb'
//       }}
//     >
//       <div
//         style={{
//           position: 'relative',
//           width: 1400,
//           height: 1000,
//           background: '#ffffff',
//           border: '1px solid #e5e7eb'
//         }}
//       >
//         <ReactFlow
//           nodes={nodes}
//           edges={edges}
//           nodeTypes={nodeTypes}

//           /* 🔒 STATIC */
//           nodesDraggable={false}
//           nodesConnectable={false}
//           elementsSelectable={false}
//           panOnDrag={false}
//           zoomOnScroll={false}
//           zoomOnPinch={false}
//           zoomOnDoubleClick={false}

//           fitView={false}
//         />

//         {/* Labels */}
//         <Label x={200} y={320} title="Demand Request" value="100,000" />
//         {constraints.map(c => (
//           <Label key={c.id} x={c.x} y={c.y} title={c.label} value={c.value} />
//         ))}
//         {process.map(p => (
//           <Label key={p.id} x={p.x} y={p.y} title={p.label} value={p.value} />
//         ))}
//       </div>
//     </div>
//   );
// }








'use client';

import ReactFlow from 'reactflow';
import 'reactflow/dist/style.css';
import SquareNode from './SquareNode';

const nodeTypes = { square: SquareNode };

/* ---------- LABEL ---------- */
type LabelProps = {
  x: number;
  y: number;
  title: string;
  value: string;
};

const Label = ({ x, y, title, value }: LabelProps) => (
  <div
    style={{
      position: 'absolute',
      left: x - 60,
      top: y + 55,
      width: 170,
      textAlign: 'center',
      pointerEvents: 'none',
      background: '#ffffff',
      padding: '6px 6px',
      borderRadius: 5
    }}
  >
    <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>
      {title}
    </div>
    <div style={{ fontSize: 12, color: '#374151' }}>
      {value}
    </div>
  </div>
);

export default function SupplyDiagram() {
  const demand = 100000;

  /* ---------- CONSTRAINTS ---------- */
  const constraints = [
    { id: 'hga', label: 'HGA', value: '1,978,000 HGA', capacity: 1978000, x: 450, y: 100 },
    { id: 'media', label: 'Media', value: '643,019 Media', capacity: 40000, x: 450, y: 230 }, // ❌ FAIL
    { id: 'mech', label: 'Mechanical', value: '8 / 8 Mechanical', capacity: 8, x: 450, y: 350 },
    { id: 'elec', label: 'Electrical', value: '20 / 20 Electrical', capacity: 20, x: 450, y: 470 },
    { id: 'nonhga', label: 'Non-HGA', value: '3 / 3 Non-HGA', capacity: 3, x: 450, y: 590 }
  ];

  const failingConstraint = constraints.find(c => c.capacity < demand);

  /* ---------- PROCESS ---------- */
  const process = [
    { id: 'prb', label: 'PRB / Cleanroom', value: '109,890 HDD', x: 700, y: 350 },
    { id: 'betest', label: 'PRB / BE Test', value: '109,890 HDD', x: 950, y: 350 },
    { id: 'output', label: 'Output', value: '65,000 HDD', x: 1200, y: 350 }
  ];

  /* ---------- NODES ---------- */
  const nodes = [
    {
      id: 'demand',
      type: 'square',
      data: {
        status: 'ok',
        label: 'Demand Request',
        capacity: '100,000',
        showTooltip: false  // Disable tooltip for demand node
      },
      position: { x: 200, y: 350 }
    },

    ...constraints.map(c => ({
      id: c.id,
      type: 'square',
      data: {
        status: failingConstraint?.id === c.id ? 'fail' : 'ok',
        label: c.label,
        capacity: c.capacity,
        showTooltip: true,  // Enable tooltip for constraint nodes
        tooltipContent: {
          title: `${c.label} Constraint`,
          statusText: `Status: ${failingConstraint?.id === c.id ? 'Not Feasible' : 'OK'}`,
          capacityText: `Capacity: ${typeof c.capacity === 'number' ? c.capacity.toLocaleString() : c.capacity}`,
          demandText: 'Demand: 100,000'
        }
      },
      position: { x: c.x, y: c.y }
    })),

    ...process.map(p => ({
      id: p.id,
      type: 'square',
      data: {
        status: failingConstraint ? 'fail' : 'ok',
        label: p.label,
        capacity: p.value,
        showTooltip: false  // Disable tooltip for process nodes
      },
      position: { x: p.x, y: p.y }
    }))
  ];

  /* ---------- EDGES ---------- */
  const edges = [
    ...constraints.map(c => ({
      id: `d-${c.id}`,
      source: 'demand',
      target: c.id,
      type: 'smoothstep',
      style: { stroke: '#16a34a', strokeWidth: 1.5 }
    })),

    ...constraints.map(c => ({
      id: `${c.id}-prb`,
      source: c.id,
      target: 'prb',
      type: 'smoothstep',
      style: {
        stroke:
          failingConstraint && c.id === failingConstraint.id
            ? '#dc2626'
            : '#16a34a',
        strokeWidth: 1.5
      }
    })),

    ...['prb', 'betest'].map((id, i) => ({
      id: `${id}-${['betest', 'output'][i]}`,
      source: id,
      target: ['betest', 'output'][i],
      type: 'smoothstep',
      style: {
        stroke: failingConstraint ? '#dc2626' : '#16a34a',
        strokeWidth: 1.5
      }
    }))
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f9fafb'
      }}
    >
      <div
        style={
          {
            position: 'relative',
            width: '100vw',
            height: '95vh',
            maxWidth: 1400,
            maxHeight: 1000,
            background: '#ffffff',
            border: '1px solid #e5e7eb',
            overflow: 'hidden',
            marginTop: '10px',
          
          }
        }
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          panOnDrag={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
          fitView={false}
        />

        {/* Labels */}
        <Label x={200} y={350} title="Demand Request" value="100,000" />
        {constraints.map(c => (
          <Label key={c.id} x={c.x} y={c.y} title={c.label} value={c.value} />
        ))}
        {process.map(p => (
          <Label key={p.id} x={p.x} y={p.y} title={p.label} value={p.value} />
        ))}
      </div>
    </div>
  );
}
