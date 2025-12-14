"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { Student, GraphNode, GraphLink } from "@/lib/types";
import { ensureStudentIds, StudentWithId } from "@/lib/utils";

interface InteractiveGraphProps {
  students: Student[];
}

export default function InteractiveGraph({ students }: InteractiveGraphProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current || students.length === 0) return;
    
    // Ensure all students have IDs
    const studentsWithIds = ensureStudentIds(students);

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.35;

    // Clear previous render
    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height);

    // Create nodes
    const nodes: GraphNode[] = [
      // Central node (Ohio State)
      {
        id: "center",
        name: "OHIO STATE",
        year: 0,
        url: "",
        x: centerX,
        y: centerY,
        fx: centerX,
        fy: centerY, // Fixed position
      },
      // Student nodes arranged in a circle
      ...studentsWithIds.map((student, i) => {
        const angle = (i / studentsWithIds.length) * 2 * Math.PI - Math.PI / 2;
        return {
          ...student,
          x: centerX + radius * Math.cos(angle),
          y: centerY + radius * Math.sin(angle),
        };
      }),
    ];

    // Create links
    const links: GraphLink[] = [];
    
    // Connect each student to center
    studentsWithIds.forEach((student) => {
      links.push({
        source: "center",
        target: student.id,
      });
    });

    // Connect adjacent students (ring structure)
    studentsWithIds.forEach((student, i) => {
      const nextIndex = (i + 1) % studentsWithIds.length;
      links.push({
        source: student.id,
        target: studentsWithIds[nextIndex].id,
      });
    });

    // Create force simulation
    const simulation = d3
      .forceSimulation(nodes as any)
      .force(
        "link",
        d3
          .forceLink(links)
          .id((d: any) => d.id)
          .distance(radius * 0.8)
          .strength(0.5)
      )
      .force("charge", d3.forceManyBody().strength(-300))
      .force("center", d3.forceCenter(centerX, centerY).strength(0.1))
      .force(
        "collision",
        d3.forceCollide().radius(25)
      );

    // Draw links
    const link = svg
      .append("g")
      .attr("class", "links")
      .selectAll("line")
      .data(links)
      .enter()
      .append("line")
      .attr("stroke", "hsl(0, 100%, 36%)")
      .attr("stroke-width", 1)
      .attr("stroke-dasharray", "3,3")
      .attr("opacity", 0.4);

    // Draw nodes
    const node = svg
      .append("g")
      .attr("class", "nodes")
      .selectAll("g")
      .data(nodes)
      .enter()
      .append("g")
      .attr("class", "node")
      .call(
        d3
          .drag<SVGGElement, GraphNode>()
          .on("start", (event, d) => {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
            
            // Increase link strength for connected nodes (string effect)
            const connectedNodeIds = new Set<string>();
            links.forEach((l) => {
              const sourceId = typeof l.source === "string" ? l.source : (l.source as GraphNode).id;
              const targetId = typeof l.target === "string" ? l.target : (l.target as GraphNode).id;
              if (sourceId && targetId && d.id) {
                if (sourceId === d.id) connectedNodeIds.add(targetId);
                if (targetId === d.id) connectedNodeIds.add(sourceId);
              }
            });
            
            // Temporarily fix connected nodes to follow
            nodes.forEach((n) => {
              if (n.id && connectedNodeIds.has(n.id) && n.id !== "center") {
                n.fx = n.x;
                n.fy = n.y;
              }
            });
          })
          .on("drag", (event, d) => {
            d.fx = event.x;
            d.fy = event.y;
            
            // Update connected nodes to follow (string effect)
            const connectedNodeIds = new Set<string>();
            links.forEach((l) => {
              const sourceId = typeof l.source === "string" ? l.source : (l.source as GraphNode).id;
              const targetId = typeof l.target === "string" ? l.target : (l.target as GraphNode).id;
              if (sourceId && targetId && d.id) {
                if (sourceId === d.id) connectedNodeIds.add(targetId);
                if (targetId === d.id) connectedNodeIds.add(sourceId);
              }
            });
            
            // Calculate offset and move connected nodes
            nodes.forEach((n) => {
              if (n.id && connectedNodeIds.has(n.id) && n.id !== "center") {
                const dx = (d.fx! - d.x!) * 0.3;
                const dy = (d.fy! - d.y!) * 0.3;
                n.fx = (n.fx || n.x || 0) + dx;
                n.fy = (n.fy || n.y || 0) + dy;
              }
            });
          })
          .on("end", (event, d) => {
            if (!event.active) simulation.alphaTarget(0);
            
            // Release fixed positions for connected nodes (except center)
            nodes.forEach((n) => {
              if (n.id && n.id !== "center" && n.id !== d.id) {
                n.fx = null;
                n.fy = null;
              }
            });
            
            // Keep center fixed, release dragged node after a moment
            setTimeout(() => {
              if (d.id !== "center") {
                d.fx = null;
                d.fy = null;
              }
            }, 100);
          })
      );

    // Draw central node (larger, styled like logo)
    node
      .filter((d) => d.id === "center")
      .append("circle")
      .attr("r", 20)
      .attr("fill", "hsl(0, 100%, 36%)")
      .attr("stroke", "hsl(0, 100%, 36%)")
      .attr("stroke-width", 2);

    node
      .filter((d) => d.id === "center")
      .append("circle")
      .attr("r", 12)
      .attr("fill", "hsl(0, 0%, 100%)");

    // Draw student nodes (smaller, red with white center)
    node
      .filter((d) => d.id !== "center")
      .append("circle")
      .attr("r", 8)
      .attr("fill", "hsl(0, 100%, 36%)")
      .attr("stroke", "hsl(0, 100%, 36%)")
      .attr("stroke-width", 1)
      .style("cursor", "grab")
      .style("cursor", "-webkit-grab");

    node
      .filter((d) => d.id !== "center")
      .append("circle")
      .attr("r", 4)
      .attr("fill", "hsl(0, 0%, 100%)");

    // Add text labels for student nodes (portfolio URLs)
    const labels = node
      .filter((d) => d.id !== "center")
      .append("text")
      .attr("text-anchor", "middle")
      .attr("dy", -15)
      .attr("font-size", "11px")
      .attr("fill", "hsl(0, 0%, 55%)")
      .style("pointer-events", "all")
      .style("cursor", "pointer")
      .text((d) => {
        const url = d.url.replace(/^https?:\/\//, "").replace(/^www\./, "");
        return url.length > 20 ? url.substring(0, 17) + "..." : url;
      })
      .on("click", (event, d) => {
        event.stopPropagation();
        window.open(d.url, "_blank", "noopener,noreferrer");
      });

    // Update positions on simulation tick
    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => {
          const source = typeof d.source === "string" 
            ? nodes.find(n => n.id === d.source)
            : (d.source as GraphNode);
          return source?.x || 0;
        })
        .attr("y1", (d: any) => {
          const source = typeof d.source === "string" 
            ? nodes.find(n => n.id === d.source)
            : (d.source as GraphNode);
          return source?.y || 0;
        })
        .attr("x2", (d: any) => {
          const target = typeof d.target === "string" 
            ? nodes.find(n => n.id === d.target)
            : (d.target as GraphNode);
          return target?.x || 0;
        })
        .attr("y2", (d: any) => {
          const target = typeof d.target === "string" 
            ? nodes.find(n => n.id === d.target)
            : (d.target as GraphNode);
          return target?.y || 0;
        });

      node.attr("transform", (d) => `translate(${d.x},${d.y})`);
    });

    // Handle window resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight;
      svg.attr("width", newWidth).attr("height", newHeight);
      
      // Update center node position
      const centerNode = nodes.find((n) => n.id === "center");
      if (centerNode) {
        centerNode.fx = newWidth / 2;
        centerNode.fy = newHeight / 2;
        simulation.alpha(0.3).restart();
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      simulation.stop();
    };
  }, [students]);
  
  // Ensure students have IDs for the count display
  const studentsWithIds = ensureStudentIds(students);

  return (
    <div ref={containerRef} className="w-full h-screen relative">
      <svg
        ref={svgRef}
        className="w-full h-full"
        style={{ background: "radial-gradient(circle, hsla(0, 100%, 36%, 0.02) 0%, transparent 70%)" }}
      />
      <div className="absolute top-4 right-4 bg-secondary text-secondary-foreground px-3 py-1 rounded text-sm">
        Sites: {studentsWithIds.length}
      </div>
    </div>
  );
}

