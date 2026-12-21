import { useEffect, useRef, useState } from "react";

export default function LogsViewer({ containerName, onClose }) {
  const [logs, setLogs] = useState([]);
  const terminalRef = useRef(null);

  useEffect(() => {
    const eventSource = new EventSource(
      `https://run.atlas.in.net/logs-stream/${containerName}`
    );

    eventSource.onmessage = (event) => {
      setLogs((prev) => [...prev, event.data]);
    }

    eventSource.onerror = () => {
      eventSource.close();
    };

    return () => eventSource.close();
  }, [containerName]);

  // auto scroll
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  const getColor = (log) => {
    if (log.toLowerCase().includes("error")) return "text-red-400";
    if (log.toLowerCase().includes("warn")) return "text-yellow-400";
    if (log.toLowerCase().includes("success")) return "text-green-400";
    return "text-gray-200";
  };

  return (
    <div className="bg-black rounded-lg p-4 shadow-lg mt-4">
      <div className="flex justify-between mb-3">
        <h3 className="text-white font-semibold">Application Logs</h3>
        <button
          className="text-sm bg-red-500 px-3 py-1 rounded"
          onClick={onClose}
        >
          Close
        </button>
      </div>

      <div
        ref={terminalRef}
        className="h-80 overflow-y-auto font-mono text-sm space-y-1"
      >
        {logs.map((log, i) => (
          <div key={i} className={getColor(log)}>
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}