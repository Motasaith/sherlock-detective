import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ReactFlow, Controls, Background, useNodesState, useEdgesState, addEdge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Send, Upload, Activity } from 'lucide-react';

const SOCKET_URL = 'ws://localhost:8000/ws';

function useWebSocket(url) {
  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const ws = useRef(null);

  useEffect(() => {
    ws.current = new WebSocket(url);

    ws.current.onopen = () => {
      setIsConnected(true);
      console.log('Connected to WebSocket');
    };

    ws.current.onclose = () => {
      setIsConnected(false);
      console.log('Disconnected from WebSocket');
    };

    ws.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        setMessages((prev) => [...prev, data]);
      } catch (e) {
        setMessages((prev) => [...prev, { type: 'text', content: event.data }]);
      }
    };

    return () => {
      ws.current.close();
    };
  }, [url]);

  const sendMessage = useCallback((msg) => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify(msg));
    }
  }, []);

  return { messages, isConnected, sendMessage };
}

const initialNodes = [
  { id: '1', position: { x: 0, y: 0 }, data: { label: 'Start Investigation' } },
];
const initialEdges = [];

function App() {
  const { messages, isConnected, sendMessage } = useWebSocket(SOCKET_URL);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  const fileInputRef = useRef(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:8000/upload', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const data = await response.json();
      console.log('Upload response:', data);
      
      sendMessage({ 
        type: 'action', 
        content: `File Uploaded: ${data.filename} (${data.size} bytes)` 
      });
    } catch (error) {
      console.error('Upload failed:', error);
      sendMessage({ 
        type: 'error', 
        content: `Upload failed: ${error.message}` 
      });
    }
    
    // Reset input
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-900 text-white font-sans">
      {/* Sidebar / Logs */}
      <div className="w-80 flex flex-col border-r border-slate-700 bg-slate-800">
        <div className="p-4 border-b border-slate-700 flex items-center justify-between">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Activity className="text-blue-400" />
            Sherlock
          </h1>
          <span className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {messages.map((msg, idx) => (
             <div key={idx} className="bg-slate-700 p-2 rounded text-sm break-words">
                <pre className="whitespace-pre-wrap">{JSON.stringify(msg, null, 2)}</pre>
             </div>
          ))}
          {messages.length === 0 && (
            <div className="text-slate-500 text-center mt-10">No activity yet...</div>
          )}
        </div>

        <div className="p-4 border-t border-slate-700">
           <input 
             type="file" 
             ref={fileInputRef} 
             onChange={handleFileChange} 
             className="hidden" 
           />
           <button 
             onClick={handleUploadClick}
             className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition"
           >
             <Upload size={18} />
             Upload File
           </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 h-full relative">
        <div className="absolute top-4 left-4 z-10 bg-slate-800/80 p-2 rounded backdrop-blur border border-slate-700">
          <h2 className="text-sm font-semibold text-slate-300">Investigation Board</h2>
        </div>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          colorMode="dark"
          fitView
        >
          <Background color="#334155" gap={16} />
          <Controls className="!bg-slate-700 !border-slate-600 [&>button]:!fill-slate-300 [&>button:hover]:!bg-slate-600" />
        </ReactFlow>
      </div>
    </div>
  );
}

export default App;
