    (function () {
      "use strict";

      /**
       * Specialist outer-ring nodes configuration.
       * Angles in degrees (0° = right, -90° = top) ensure balanced radial spacing.
       */
      const SPECIALIST_NODES = [
        {
          id: "digital",
          label: "Digital & Marketing",
          angleDeg: -90,
          summary: "Digital transformation programs and marketing"
        },
        {
          id: "systems",
          label: "Enterprise Systems",
          angleDeg: -45,
          summary: "Management systems and enterprise solutions"
        },
        {
          id: "software",
          label: "Software",
          angleDeg: 0,
          summary: "Custom software engineered around real operations"
        },
        {
          id: "web",
          label: "Websites",
          angleDeg: 45,
          summary: "Corporate sites and web platforms"
        },
        {
          id: "mobile",
          label: "Mobile Apps",
          angleDeg: 90,
          summary: "Mobile applications for business use"
        },
        {
          id: "ai",
          label: "AI Systems",
          angleDeg: 135,
          summary: "Artificial intelligence and intelligent systems"
        },
        {
          id: "rnd",
          label: "R&D",
          angleDeg: 180,
          summary: "Applied research and technical prototyping"
        },
        {
          id: "cloud",
          label: "Cloud & Integration",
          angleDeg: 225,
          summary: "Cloud, infrastructure and technology integration"
        }
      ];

      const arena = document.getElementById("orbitalArena");
      const canvas = document.getElementById("orbitalCanvas");
      const ctx = canvas.getContext("2d");
      const outerNodesLayer = document.getElementById("outerNodesLayer");
      const logoStage = document.getElementById("logoMotionStage");
      const logoTiltCard = document.getElementById("logoTiltCard");
      const logoImg = document.getElementById("intelligenceLogoImg");
      const activeNodeTitle = document.getElementById("activeNodeTitle");
      const activeNodeDetail = document.getElementById("activeNodeDetail");
      const pixelRatioCap = window.matchMedia("(max-width: 760px), (pointer: coarse)").matches ? 1.5 : 2;

      // Arena geometry & responsive radii state
      const geometry = {
        width: 920,
        height: 740,
        cx: 460,
        cy: 370,
        innerRadius: 122,
        midRadius: 210,
        outerRadius: 298,
        dpr: Math.min(window.devicePixelRatio || 1, pixelRatioCap)
      };

      // Selection & playback state
      let activeNodeId = null;
      let hoveredNodeId = null;
      const isMotionPaused = false;
      const nodeButtonMap = new Map();

      // Data packets & ambient silver grains state
      const couriers = [];
      const pulses = [];
      const grains = [];
      const COURIER_COUNT = 3;
      const GRAIN_COUNT = 56;
      const WORKER_COUNT = 8; // extra couriers that pick their next spoke at random

      function initParticles() {
        couriers.length = 0;
        for (let i = 0; i < COURIER_COUNT; i++) {
          // Spread waiters evenly around the ring so they never serve the same table
          const startNode = Math.round((i * SPECIALIST_NODES.length) / COURIER_COUNT) % SPECIALIST_NODES.length;
          couriers.push({
            node: startNode,
            targetIdx: startNode,
            state: "pickup",
            t: -i * 450,
            dur: 0,
            fromAngle: 0,
            toAngle: 0,
            carrying: false,
            trail: [],
            random: false,
            mul: 1
          });
        }

        // 8 more couriers: same up / down / walk-to-next cycle as the waiters, but the next spoke is random
        for (let i = 0; i < WORKER_COUNT; i++) {
          const startNode = i % SPECIALIST_NODES.length;
          couriers.push({
            node: startNode,
            targetIdx: startNode,
            state: "pickup",
            t: -(i * 260 + Math.random() * 300),
            dur: 0,
            fromAngle: 0,
            toAngle: 0,
            carrying: false,
            trail: [],
            random: true,
            mul: 0.85 + Math.random() * 0.3 // slightly different speed each, so they drift out of step
          });
        }

        grains.length = 0;
        for (let i = 0; i < GRAIN_COUNT; i++) {
          grains.push({
            angle: (Math.PI * 2 * i) / GRAIN_COUNT + (i % 7) * 0.09,
            radiusFactor: 0.25 + ((i * 37) % 100) / 135,
            driftSpeed: (0.00007 + (i % 6) * 0.000016) * (i % 3 === 0 ? -1 : 1),
            size: 0.7 + (i % 3) * 0.45,
            alpha: 0.14 + (i % 5) * 0.06
          });
        }
      }

      function updateArenaMetrics() {
        const rect = arena.getBoundingClientRect();
        const width = Math.max(120, rect.width);
        const height = Math.max(120, rect.height);
        const dpr = Math.min(window.devicePixelRatio || 1, pixelRatioCap);
        const minDim = Math.min(width, height);

        geometry.width = width;
        geometry.height = height;
        geometry.cx = width * 0.5;
        geometry.cy = height * 0.5;
        geometry.dpr = dpr;

        geometry.innerRadius = Math.max(68, minDim * 0.176);
        geometry.midRadius = Math.max(118, minDim * 0.298);
        geometry.outerRadius = Math.min(width * 0.42, minDim * 0.418);
        // Fit the rings to the real label widths so nothing is clipped at any screen size
        const labelGap = width < 640 ? 16 : 22;
        let fitted = geometry.outerRadius;
        SPECIALIST_NODES.forEach((node) => {
          const btn = nodeButtonMap.get(node.id);
          if (!btn) return;
          const rad = (node.angleDeg * Math.PI) / 180;
          const cos = Math.abs(Math.cos(rad));
          const sin = Math.abs(Math.sin(rad));
          if (cos > 0.05) {
            const roomX = geometry.cx - btn.offsetWidth / 2 - 4; // horizontal room for the label centre
            fitted = Math.min(fitted, roomX / cos - labelGap);
          }
          if (sin > 0.05) {
            const roomY = geometry.cy - btn.offsetHeight / 2 - 4; // vertical room for the label centre
            fitted = Math.min(fitted, roomY / sin - labelGap);
          }
        });
        geometry.outerRadius = Math.max(50, fitted);
        geometry.midRadius = Math.min(geometry.midRadius, geometry.outerRadius - 18);
        geometry.innerRadius = Math.min(geometry.innerRadius, geometry.midRadius - 12);

        // Scale the logo and caption to the space inside the inner ring so nothing collides on small arenas
        const phoneCss = window.matchMedia("(max-width: 767px)").matches;
        const haloRadius = phoneCss ? 73 : 108;
        const captionBase = phoneCss ? 110 : 142;
        const logoScale = Math.max(0.45, Math.min(1, (geometry.innerRadius * 0.92) / haloRadius));
        arena.style.setProperty("--logo-scale", logoScale.toFixed(3));
        arena.style.setProperty("--caption-y", Math.round(Math.min(captionBase * logoScale + 4, geometry.outerRadius * 0.88)) + "px");

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        positionOuterNodes();
      }

      function createOuterNodes() {
        outerNodesLayer.innerHTML = "";
        nodeButtonMap.clear();

        SPECIALIST_NODES.forEach((node) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "outer-role-label";
          btn.dataset.nodeId = node.id;
          btn.setAttribute("aria-pressed", "false");

          const dot = document.createElement("span");
          dot.className = "node-dot";
          dot.setAttribute("aria-hidden", "true");

          const text = document.createElement("span");
          text.textContent = node.label;

          btn.appendChild(dot);
          btn.appendChild(text);

          btn.addEventListener("mouseenter", () => {
            hoveredNodeId = node.id;
            updateInspectorDisplay();
          });

          btn.addEventListener("mouseleave", () => {
            if (hoveredNodeId === node.id) {
              hoveredNodeId = null;
              updateInspectorDisplay();
            }
          });

          btn.addEventListener("focus", () => {
            hoveredNodeId = node.id;
            updateInspectorDisplay();
          });

          btn.addEventListener("blur", () => {
            if (hoveredNodeId === node.id) {
              hoveredNodeId = null;
              updateInspectorDisplay();
            }
          });

          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            activeNodeId = activeNodeId === node.id ? null : node.id;
            syncActiveClasses();
            updateInspectorDisplay();
          });

          outerNodesLayer.appendChild(btn);
          nodeButtonMap.set(node.id, btn);
        });
      }

      function positionOuterNodes() {
        const isMobile = geometry.width < 640;
        const labelRadius = geometry.outerRadius + (isMobile ? 16 : 22);

        SPECIALIST_NODES.forEach((node) => {
          const btn = nodeButtonMap.get(node.id);
          if (!btn) return;
          const rad = (node.angleDeg * Math.PI) / 180;
          const x = geometry.cx + Math.cos(rad) * labelRadius;
          const y = geometry.cy + Math.sin(rad) * labelRadius;

          btn.style.left = `${x}px`;
          btn.style.top = `${y}px`;
        });
      }

      function syncActiveClasses() {
        nodeButtonMap.forEach((btn, id) => {
          const isSelected = id === activeNodeId;
          btn.classList.toggle("is-active", isSelected);
          btn.setAttribute("aria-pressed", String(isSelected));
        });
      }

      function updateInspectorDisplay() {
        const focusId = hoveredNodeId || activeNodeId;
        if (!focusId) {
          activeNodeTitle.textContent = "Solensa Core";
          activeNodeDetail.textContent = "— Connecting business, technology and engineering across 8 divisions";
          return;
        }
        const matched = SPECIALIST_NODES.find((n) => n.id === focusId);
        if (matched) {
          activeNodeTitle.textContent = matched.label;
          activeNodeDetail.textContent = `— ${matched.summary}`;
        }
      }

      arena.addEventListener("click", () => {
        if (activeNodeId !== null) {
          activeNodeId = null;
          syncActiveClasses();
          updateInspectorDisplay();
        }
      });

      // Interactive 3D Tilt & Drag Physics for #logoMotionStage
      let tiltTargetX = 0;
      let tiltTargetY = 0;
      let tiltCurrentX = 0;
      let tiltCurrentY = 0;
      let dragOffsetX = 0;
      let dragOffsetY = 0;
      let isDragging = false;
      let dragStartX = 0;
      let dragStartY = 0;

      function handlePointerMove(clientX, clientY) {
        const rect = logoStage.getBoundingClientRect();
        const centerX = rect.left + rect.width * 0.5;
        const centerY = rect.top + rect.height * 0.5;
        const normX = Math.max(-1, Math.min(1, (clientX - centerX) / Math.max(40, rect.width * 0.7)));
        const normY = Math.max(-1, Math.min(1, (clientY - centerY) / Math.max(40, rect.height * 0.7)));

        tiltTargetY = normX * 20;
        tiltTargetX = -normY * 20;
      }

      logoStage.addEventListener("pointermove", (e) => {
        if (isDragging) {
          const dx = e.clientX - dragStartX;
          const dy = e.clientY - dragStartY;
          const maxShift = 28;
          dragOffsetX = Math.max(-maxShift, Math.min(maxShift, dx * 0.45));
          dragOffsetY = Math.max(-maxShift, Math.min(maxShift, dy * 0.45));
          tiltTargetY = (dragOffsetX / maxShift) * 24;
          tiltTargetX = -(dragOffsetY / maxShift) * 24;
        } else {
          handlePointerMove(e.clientX, e.clientY);
        }
      });

      logoStage.addEventListener("pointerdown", (e) => {
        isDragging = true;
        dragStartX = e.clientX - dragOffsetX / 0.45;
        dragStartY = e.clientY - dragOffsetY / 0.45;
        logoStage.classList.add("is-dragging");
        try {
          logoStage.setPointerCapture(e.pointerId);
        } catch (_) {
          // Ignore if synthetic pointer event
        }
      });

      function endLogoDrag(e) {
        if (!isDragging) return;
        isDragging = false;
        logoStage.classList.remove("is-dragging");
        dragOffsetX = 0;
        dragOffsetY = 0;
        tiltTargetX = 0;
        tiltTargetY = 0;
        if (e && e.pointerId !== undefined) {
          try {
            logoStage.releasePointerCapture(e.pointerId);
          } catch (_) {
            // Ignore
          }
        }
      }

      logoStage.addEventListener("pointerup", endLogoDrag);
      logoStage.addEventListener("pointercancel", endLogoDrag);
      logoStage.addEventListener("pointerleave", () => {
        if (!isDragging) {
          tiltTargetX = 0;
          tiltTargetY = 0;
        }
      });

      // ---- Waiter-style couriers: pick up at the core -> deliver to a division -> return -> walk to the next one
      const PICKUP_MS = 520;
      const DROP_MS = 480;
      const SPEED_RADIAL = 0.17; // px per ms along a spoke
      const SPEED_ARC = 0.2;     // px per ms along the inner ring
      const easeInOut = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
      const nodeAngle = (idx) => (SPECIALIST_NODES[idx].angleDeg * Math.PI) / 180;

      function addPulse(x, y, maxR, ice) {
        pulses.push({ x, y, maxR, ice, age: 0 });
      }

      function flashNodeButton(idx) {
        const btn = nodeButtonMap.get(SPECIALIST_NODES[idx].id);
        if (!btn) return;
        btn.classList.add("is-delivered");
        setTimeout(() => btn.classList.remove("is-delivered"), 650);
      }

      function pickNextNode(c) {
        if (c.random) {
          // prefer a spoke nobody else is using; never the one it just served
          const total = SPECIALIST_NODES.length;
          const taken = new Set();
          couriers.forEach((o) => {
            if (o !== c) taken.add(o.state === "walk" ? o.targetIdx : o.node);
          });
          const free = [];
          const others = [];
          for (let i = 0; i < total; i++) {
            if (i === c.node) continue;
            others.push(i);
            if (!taken.has(i)) free.push(i);
          }
          const pool = free.length ? free : others;
          return pool[Math.floor(Math.random() * pool.length)];
        }
        const focusId = hoveredNodeId || activeNodeId;
        if (focusId) {
          const fi = SPECIALIST_NODES.findIndex((n) => n.id === focusId);
          if (fi >= 0) return fi;
        }
        return (c.node + 1) % SPECIALIST_NODES.length;
      }

      function stepCourier(c, dtm) {
        const { cx, cy, innerRadius, outerRadius } = geometry;
        c.t += dtm;
        if (c.t < 0) return;

        if (c.state === "pickup") {
          if (!c.pickedFlag) {
            c.pickedFlag = true;
            const a = nodeAngle(c.node);
            addPulse(cx + Math.cos(a) * innerRadius, cy + Math.sin(a) * innerRadius, 16, true);
          }
          if (c.t >= PICKUP_MS) {
            c.state = "out"; c.t = 0; c.carrying = true; c.pickedFlag = false;
            c.dur = (outerRadius - innerRadius) / (SPEED_RADIAL * c.mul);
          }
        } else if (c.state === "out") {
          if (c.t >= c.dur) {
            c.state = "drop"; c.t = 0; c.carrying = false;
            const a = nodeAngle(c.node);
            addPulse(cx + Math.cos(a) * outerRadius, cy + Math.sin(a) * outerRadius, 26, true);
            flashNodeButton(c.node);
          }
        } else if (c.state === "drop") {
          if (c.t >= DROP_MS) {
            c.state = "back"; c.t = 0;
            c.dur = (outerRadius - innerRadius) / (SPEED_RADIAL * c.mul);
          }
        } else if (c.state === "back") {
          if (c.t >= c.dur) {
            const next = pickNextNode(c);
            c.fromAngle = nodeAngle(c.node);
            let delta = nodeAngle(next) - c.fromAngle;
            delta = Math.atan2(Math.sin(delta), Math.cos(delta)); // shortest way round the ring
            c.targetIdx = next;
            c.toAngle = c.fromAngle + delta;
            c.t = 0;
            if (Math.abs(delta) < 0.001) {
              c.state = "pickup";
            } else {
              c.state = "walk";
              c.dur = (Math.abs(delta) * innerRadius) / (SPEED_ARC * c.mul);
            }
          }
        } else if (c.state === "walk") {
          if (c.t >= c.dur) {
            c.node = c.targetIdx;
            c.state = "pickup"; c.t = 0; c.pickedFlag = false;
          }
        }
      }

      function courierPosition(c) {
        const { cx, cy, innerRadius, outerRadius } = geometry;
        const p = c.dur > 0 ? Math.min(1, Math.max(0, c.t / c.dur)) : 0;
        let angle = nodeAngle(c.node);
        let r = innerRadius;
        if (c.state === "out") r = innerRadius + (outerRadius - innerRadius) * easeInOut(p);
        else if (c.state === "drop") r = outerRadius;
        else if (c.state === "back") r = outerRadius - (outerRadius - innerRadius) * easeInOut(p);
        else if (c.state === "walk") angle = c.fromAngle + (c.toAngle - c.fromAngle) * easeInOut(p);
        return { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r };
      }

      // Canvas Render Loop: Concentric Rings, Radial Spokes, Specular Sweep & Data Grains
      let lastTime = performance.now();
      let rafId = 0;
      let isVisible = true;
      let isPageVisible = !document.hidden;
      let sweepAngle = 0;

      function renderFrame(now) {
        rafId = 0;
        if (!isVisible || !isPageVisible) return;
        const dt = Math.min(50, now - lastTime);
        lastTime = now;
        const motionFactor = isMotionPaused ? 0 : dt / 16.667;
        const springFactor = dt / 16.667;

        // Smooth 3D tilt interpolation even while orbit motion is paused
        tiltCurrentX += (tiltTargetX - tiltCurrentX) * 0.05 * springFactor;
        tiltCurrentY += (tiltTargetY - tiltCurrentY) * 0.05 * springFactor;
        logoTiltCard.style.transform =
          `translate3d(${dragOffsetX.toFixed(2)}px, ${dragOffsetY.toFixed(2)}px, 0) ` +
          `rotateX(${tiltCurrentX.toFixed(2)}deg) rotateY(${tiltCurrentY.toFixed(2)}deg)`;

        ctx.clearRect(0, 0, geometry.width, geometry.height);

        const { cx, cy, innerRadius, midRadius, outerRadius } = geometry;
        const focusId = hoveredNodeId || activeNodeId;
        const activeSpokeIndex = focusId
          ? SPECIALIST_NODES.findIndex((n) => n.id === focusId)
          : -1;

        // 1. Subtle radial ambient glow
        const coreGlow = ctx.createRadialGradient(cx, cy, 8, cx, cy, outerRadius * 1.15);
        coreGlow.addColorStop(0, "rgba(143, 200, 248, 0.095)");
        coreGlow.addColorStop(0.45, "rgba(180, 202, 230, 0.032)");
        coreGlow.addColorStop(1, "rgba(4, 5, 7, 0)");
        ctx.fillStyle = coreGlow;
        ctx.beginPath();
        ctx.arc(cx, cy, outerRadius * 1.15, 0, Math.PI * 2);
        ctx.fill();

        // 2. Concentric orbital rings
        const rings = [
          { r: innerRadius, stroke: "rgba(215, 226, 240, 0.18)", width: 1.1, dash: [] },
          { r: midRadius, stroke: "rgba(215, 226, 240, 0.11)", width: 1, dash: [4, 6] },
          { r: outerRadius, stroke: "rgba(215, 226, 240, 0.17)", width: 1.15, dash: [] }
        ];

        rings.forEach((ring) => {
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, ring.r, 0, Math.PI * 2);
          ctx.strokeStyle = ring.stroke;
          ctx.lineWidth = ring.width;
          ctx.setLineDash(ring.dash);
          ctx.stroke();
          ctx.restore();
        });

        // 3. Specular radar-like silver sweep across outer orbit
        sweepAngle = (sweepAngle + 0.003 * motionFactor) % (Math.PI * 2);
        ctx.save();
        const sweepGrad = ctx.createConicGradient(sweepAngle - 0.55, cx, cy);
        sweepGrad.addColorStop(0, "rgba(143, 200, 248, 0)");
        sweepGrad.addColorStop(0.06, "rgba(143, 200, 248, 0.05)");
        sweepGrad.addColorStop(0.11, "rgba(232, 242, 255, 0.14)");
        sweepGrad.addColorStop(0.13, "rgba(143, 200, 248, 0)");
        sweepGrad.addColorStop(1, "rgba(143, 200, 248, 0)");

        ctx.beginPath();
        ctx.arc(cx, cy, outerRadius, 0, Math.PI * 2);
        ctx.arc(cx, cy, innerRadius * 0.65, 0, Math.PI * 2, true);
        ctx.fillStyle = sweepGrad;
        ctx.fill();
        ctx.restore();

        // 4. Radial spokes connecting inner ring to outer specialist nodes
        SPECIALIST_NODES.forEach((node, idx) => {
          const rad = (node.angleDeg * Math.PI) / 180;
          const cos = Math.cos(rad);
          const sin = Math.sin(rad);
          const isHighlighted = idx === activeSpokeIndex;

          const x1 = cx + cos * innerRadius;
          const y1 = cy + sin * innerRadius;
          const x2 = cx + cos * outerRadius;
          const y2 = cy + sin * outerRadius;

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = isHighlighted
            ? "rgba(143, 200, 248, 0.72)"
            : "rgba(215, 226, 240, 0.085)";
          ctx.lineWidth = isHighlighted ? 1.8 : 1;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(x2, y2, isHighlighted ? 4 : 2.5, 0, Math.PI * 2);
          ctx.fillStyle = isHighlighted ? "#8fc8f8" : "rgba(215, 226, 240, 0.42)";
          ctx.fill();
          ctx.restore();
        });

        // 5. Silver data grains drifting gently in the field
        grains.forEach((g) => {
          g.angle += g.driftSpeed * motionFactor;
          const r = outerRadius * g.radiusFactor;
          const gx = cx + Math.cos(g.angle) * r;
          const gy = cy + Math.sin(g.angle) * r;

          ctx.beginPath();
          ctx.arc(gx, gy, g.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(218, 229, 243, ${g.alpha})`;
          ctx.fill();
        });

        // 6. Waiter couriers: carry an "order" out to a division, drop it, come back, move to the next
        const dtm = motionFactor > 0 ? dt : 0;
        couriers.forEach((c) => {
          stepCourier(c, dtm);
          c.pos = courierPosition(c);
          if (c.t >= 0 && dtm > 0) {
            c.trail.push(c.pos);
            if (c.trail.length > 18) c.trail.shift();
          }
        });

        // faint links between couriers that pass close to each other
        const linkDist = Math.max(80, outerRadius * 0.52);
        ctx.lineWidth = 1;
        for (let a = 0; a < couriers.length; a++) {
          for (let b = a + 1; b < couriers.length; b++) {
            if (couriers[a].t < 0 || couriers[b].t < 0) continue;
            const pa = couriers[a].pos;
            const pb = couriers[b].pos;
            const d = Math.hypot(pa.x - pb.x, pa.y - pb.y);
            if (d < linkDist) {
              ctx.beginPath();
              ctx.moveTo(pa.x, pa.y);
              ctx.lineTo(pb.x, pb.y);
              ctx.strokeStyle = `rgba(143, 200, 248, ${0.26 * (1 - d / linkDist)})`;
              ctx.stroke();
            }
          }
        }

        couriers.forEach((c) => {
          const pos = c.pos;
          const ice = c.carrying;
          // fading tail
          for (let i = 0; i < c.trail.length; i++) {
            const f = (i + 1) / c.trail.length;
            ctx.beginPath();
            ctx.arc(c.trail[i].x, c.trail[i].y, (ice ? 2.6 : 1.8) * f, 0, Math.PI * 2);
            ctx.fillStyle = ice
              ? `rgba(143, 200, 248, ${0.28 * f})`
              : `rgba(215, 226, 240, ${0.18 * f})`;
            ctx.fill();
          }

          ctx.save();
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, ice ? 3.8 : 2.6, 0, Math.PI * 2);
          ctx.fillStyle = ice ? "rgba(190, 228, 255, 0.98)" : "rgba(226, 234, 245, 0.8)";
          ctx.shadowColor = ice ? "#8fc8f8" : "#c8d6e8";
          ctx.shadowBlur = ice ? 14 : 6;
          ctx.fill();
          ctx.restore();

          if (ice) {
            // the "tray" the waiter is carrying
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, 7.5, 0, Math.PI * 2);
            ctx.strokeStyle = "rgba(143, 200, 248, 0.55)";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });

        // pickup / delivery pulses
        for (let i = pulses.length - 1; i >= 0; i--) {
          const pl = pulses[i];
          pl.age += dt;
          const k = pl.age / 650;
          if (k >= 1) { pulses.splice(i, 1); continue; }
          ctx.beginPath();
          ctx.arc(pl.x, pl.y, 3 + pl.maxR * k, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(143, 200, 248, ${0.7 * (1 - k)})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        rafId = requestAnimationFrame(renderFrame);
      }

      // Initialize & attach resize listeners
      initParticles();
      createOuterNodes();
      updateArenaMetrics();
      updateInspectorDisplay();

      const resizeObserver = new ResizeObserver(() => {
        updateArenaMetrics();
      });
      resizeObserver.observe(arena);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateArenaMetrics);
      window.addEventListener("resize", updateArenaMetrics);

      // Only animate while the arena is on screen (saves battery/CPU on long pages)
      function syncAnimationVisibility() {
        isPageVisible = !document.hidden;
        if (!isPageVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        } else if (isPageVisible && isVisible && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(renderFrame);
        }
      }

      document.addEventListener("visibilitychange", syncAnimationVisibility);
      if ("IntersectionObserver" in window) {
        new IntersectionObserver((entries) => {
          isVisible = entries[entries.length - 1].isIntersecting;
          if (!isVisible && rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          } else if (isVisible && isPageVisible && !rafId) {
            lastTime = performance.now();
            rafId = requestAnimationFrame(renderFrame);
          }
        }).observe(arena);
      }

      rafId = requestAnimationFrame(renderFrame);
    })();
