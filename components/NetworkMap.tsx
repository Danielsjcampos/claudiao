'use client';

import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { AGENTS, COMMUNICATIONS } from '@/lib/mock-data';

export default function NetworkMap() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 800;
    const height = 600;

    // Clear previous SVG content
    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3.select(svgRef.current)
      .attr("viewBox", [0, 0, width, height])
      .attr("width", "100%")
      .attr("height", "100%");

    const nodes = AGENTS.map(d => ({ ...d }));
    const links = COMMUNICATIONS.map(d => ({
      source: d.origin,
      target: d.dest,
      type: d.type
    }));

    const simulation = d3.forceSimulation(nodes as any)
      .force("link", d3.forceLink(links).id((d: any) => d.id).distance(150))
      .force("charge", d3.forceManyBody().strength(-300))
      .force("center", d3.forceCenter(width / 2, height / 2));

    // Arrowhead marker
    svg.append("defs").append("marker")
      .attr("id", "arrowhead")
      .attr("viewBox", "0 -5 10 10")
      .attr("refX", 25)
      .attr("refY", 0)
      .attr("markerWidth", 6)
      .attr("markerHeight", 6)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,-5L10,0L0,5")
      .attr("fill", "#52525b");

    const link = svg.append("g")
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke", "#27272a")
      .attr("stroke-opacity", 0.6)
      .attr("stroke-width", 2)
      .attr("marker-end", "url(#arrowhead)");

    const node = svg.append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .call(d3.drag<any, any>()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended));

    node.append("circle")
      .attr("r", 12)
      .attr("fill", (d: any) => d.color || "#10b981")
      .attr("stroke", "#09090b")
      .attr("stroke-width", 2);

    node.append("text")
      .attr("x", 16)
      .attr("y", 4)
      .text((d: any) => d.name)
      .attr("fill", "#e4e4e7")
      .attr("font-size", "12px")
      .attr("font-weight", "500")
      .style("pointer-events", "none");

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      node
        .attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }

    function dragged(event: any) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }

    function dragended(event: any) {
      if (!event.active) simulation.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }

    return () => simulation.stop();
  }, []);

  return (
    <div className="p-8 space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-zinc-100">Mapa de Comunicação</h2>
        <p className="text-zinc-500 mt-1">Visualização do fluxo de mensagens entre os agentes do OpenCloud.</p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 h-[600px] relative overflow-hidden">
        <div className="absolute top-6 left-6 z-10 space-y-2">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span>Orquestrador</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span>Sub-agentes</span>
          </div>
        </div>
        
        <svg ref={svgRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
        
        <div className="absolute bottom-6 right-6 bg-zinc-950/80 backdrop-blur border border-zinc-800 rounded-lg p-3 text-[10px] text-zinc-500 space-y-1">
          <p>Dica: Arraste os nós para reorganizar o mapa.</p>
          <p>As setas indicam a direção da comunicação.</p>
        </div>
      </div>
    </div>
  );
}
