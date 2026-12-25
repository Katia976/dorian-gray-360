(function () {
  "use strict";

  // ------------------------------------------------------------------
  // 8 BESPOKE 3D ARTIFACT DEFINITIONS (one iconic 3D object per scene)
  // ------------------------------------------------------------------
  const ARTIFACT_META = {
    scene1: {
      id: "obj_portrait",
      name: "Basil's Masterpiece Portrait",
      tag: "3D Artifact · Scene 1",
      yaw: 0,
      pitch: 11,
      symbolism: "Rotate this gilded oil painting 360°—even look at the wooden stretcher frame behind the canvas. In the novel, this physical object absorbs every sin and wrinkle of Dorian's soul while his real body stays forever twenty.",
      b1Note: "Key B1 concept: Appearance vs. Reality — art freezes beauty, while human life changes."
    },
    scene2: {
      id: "obj_opera_glasses",
      name: "Victorian Opera Glasses",
      tag: "3D Artifact · Scene 2",
      yaw: -84,
      pitch: 4,
      symbolism: "Dorian, Lord Henry, and Basil watch Sibyl Vane from a gilded private balcony box through brass opera glasses—symbolizing how Dorian looks at Sibyl from a distance as an artistic performance rather than a real human being.",
      b1Note: "Key B1 concept: Illusion — Dorian falls in love with Shakespeare's heroines, not the real girl."
    },
    scene3: {
      id: "obj_yellow_book",
      name: "The Yellow French Novel",
      tag: "3D Artifact · Scene 3",
      yaw: 100,
      pitch: -32,
      symbolism: "Sent to Dorian by Lord Henry right after Sibyl's tragic death, this mysterious yellow-bound Parisian novel teaches Dorian to treat life as a hunt for new sensations and pleasure without guilt.",
      b1Note: "Key B1 concept: Corrupting Influence — ideas and books can reshape a young person's character."
    },
    scene4: {
      id: "obj_attic_key",
      name: "The Brass Attic Key",
      tag: "3D Artifact · Scene 4",
      yaw: 32,
      pitch: -14,
      symbolism: "Dorian locks the changing portrait inside his childhood schoolroom at the top of the house and keeps this single brass key hidden on his body for eighteen years—locking away his own conscience.",
      b1Note: "Key B1 concept: Double Life — hiding a secret monster behind a locked door."
    },
    scene5: {
      id: "obj_steel_knife",
      name: "The Attic Carving Knife",
      tag: "3D Artifact · Scene 5",
      yaw: 79,
      pitch: -14,
      symbolism: "Resting on the dusty wooden table beside the unveiled portrait, this steel knife marks Dorian's point of no return: in sudden blind rage, he murders his oldest friend Basil Hallward—and later uses the exact same blade on the canvas.",
      b1Note: "Key B1 concept: Blame & Betrayal — refusing responsibility leads to irreversible violence."
    },
    scene6: {
      id: "obj_gas_lantern",
      name: "East End Gas Streetlamp",
      tag: "3D Artifact · Scene 6",
      yaw: 137,
      pitch: 22,
      symbolism: "Under the amber glow of this dockside gas lantern, Dorian saves his life from James Vane's pistol: the warm light reveals a face that looks barely twenty, tricking James into believing Dorian cannot be the man who ruined Sibyl eighteen years earlier.",
      b1Note: "Key B1 concept: Deception — Dorian's youthful face becomes his ultimate disguise."
    },
    scene7: {
      id: "obj_pocket_watch",
      name: "Dorian's Gold Pocket Watch",
      tag: "3D Artifact · Scene 7",
      yaw: 46,
      pitch: -2,
      symbolism: "At Selby Royal, nearly twenty years have passed since Basil painted the portrait. While this Victorian pocket watch ticks steadily forward for everyone else, Dorian lives in paranoia—fearing time and justice will finally catch up with him.",
      b1Note: "Key B1 concept: Time & Paranoia — escaping age does not bring peace of mind."
    },
    scene8: {
      id: "obj_signet_ring",
      name: "Dorian's Gold Signet Ring",
      tag: "3D Artifact · Scene 8",
      yaw: 20,
      pitch: -28,
      symbolism: "When Dorian stabs the portrait to destroy his past, the spell reverses instantly: the canvas returns to dazzling youth, while the servants can only recognize the withered, wrinkled old man on the floor by examining the engraved gold rings on his fingers.",
      b1Note: "Key B1 concept: Fate & Conscience — you cannot destroy your conscience without destroying yourself."
    }
  };

  // ------------------------------------------------------------------
  // TINY 4x4 MATRIX & VECTOR MATH (Zero External Dependencies)
  // ------------------------------------------------------------------
  function mat4Identity() {
    return new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);
  }

  function mat4Mul(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        o[c*4 + r] =
          a[0*4 + r] * b[c*4 + 0] +
          a[1*4 + r] * b[c*4 + 1] +
          a[2*4 + r] * b[c*4 + 2] +
          a[3*4 + r] * b[c*4 + 3];
      }
    }
    return o;
  }

  function mat4Perspective(fovRad, aspect, near, far) {
    const f = 1.0 / Math.tan(fovRad * 0.5);
    const nf = 1 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, (2 * far * near) * nf, 0
    ]);
  }

  function mat4Translate(x, y, z) {
    return new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, x,y,z,1]);
  }

  function mat4Scale(x, y, z) {
    return new Float32Array([x,0,0,0, 0,y,0,0, 0,0,z,0, 0,0,0,1]);
  }

  function mat4RotX(rad) {
    const c = Math.cos(rad), s = Math.sin(rad);
    return new Float32Array([1,0,0,0, 0,c,s,0, 0,-s,c,0, 0,0,0,1]);
  }

  function mat4RotY(rad) {
    const c = Math.cos(rad), s = Math.sin(rad);
    return new Float32Array([c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1]);
  }

  function mat4RotZ(rad) {
    const c = Math.cos(rad), s = Math.sin(rad);
    return new Float32Array([c,s,0,0, -s,c,0,0, 0,0,1,0, 0,0,0,1]);
  }

  // ------------------------------------------------------------------
  // PROCEDURAL 3D GEOMETRY PRIMITIVES (pos + normal + uv + indices)
  // ------------------------------------------------------------------
  function makeBox(w, h, d) {
    const x = w / 2, y = h / 2, z = d / 2;
    const faces = [
      // front (+z)
      { n:[0,0,1],  v:[[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]] },
      // back (-z)
      { n:[0,0,-1], v:[[x,-y,-z],[-x,-y,-z],[-x,y,-z],[x,y,-z]] },
      // top (+y)
      { n:[0,1,0],  v:[[-x,y,z],[x,y,z],[x,y,-z],[-x,y,-z]] },
      // bottom (-y)
      { n:[0,-1,0], v:[[-x,-y,-z],[x,-y,-z],[x,-y,z],[-x,-y,z]] },
      // right (+x)
      { n:[1,0,0],  v:[[x,-y,z],[x,-y,-z],[x,y,-z],[x,y,z]] },
      // left (-x)
      { n:[-1,0,0], v:[[-x,-y,-z],[-x,-y,z],[-x,y,z],[-x,y,-z]] }
    ];
    const pos = [], norm = [], uv = [], idx = [];
    let base = 0;
    faces.forEach((f) => {
      const uvs = [[0,1],[1,1],[1,0],[0,0]];
      f.v.forEach((p, i) => {
        pos.push(p[0], p[1], p[2]);
        norm.push(f.n[0], f.n[1], f.n[2]);
        uv.push(uvs[i][0], uvs[i][1]);
      });
      idx.push(base, base+1, base+2, base, base+2, base+3);
      base += 4;
    });
    return { pos, norm, uv, idx };
  }

  function makeCylinder(rTop, rBot, h, segs = 28, capped = true) {
    const pos = [], norm = [], uv = [], idx = [];
    const half = h / 2;
    const slope = (rBot - rTop) / h;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const a = t * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      const len = Math.hypot(ca, slope, sa) || 1;
      const nx = ca / len, ny = slope / len, nz = sa / len;
      // bottom
      pos.push(rBot * ca, -half, rBot * sa);
      norm.push(nx, ny, nz);
      uv.push(t, 1);
      // top
      pos.push(rTop * ca, half, rTop * sa);
      norm.push(nx, ny, nz);
      uv.push(t, 0);
    }
    for (let i = 0; i < segs; i++) {
      const b = i * 2;
      idx.push(b, b+2, b+3, b, b+3, b+1);
    }
    if (capped) {
      // top cap
      if (rTop > 0.0001) {
        const cIdx = pos.length / 3;
        pos.push(0, half, 0); norm.push(0, 1, 0); uv.push(0.5, 0.5);
        for (let i = 0; i <= segs; i++) {
          const a = (i / segs) * Math.PI * 2;
          const ca = Math.cos(a), sa = Math.sin(a);
          pos.push(rTop * ca, half, rTop * sa);
          norm.push(0, 1, 0);
          uv.push(0.5 + 0.5 * ca, 0.5 + 0.5 * sa);
        }
        for (let i = 0; i < segs; i++) idx.push(cIdx, cIdx + 1 + i + 1, cIdx + 1 + i);
      }
      // bottom cap
      if (rBot > 0.0001) {
        const cIdx = pos.length / 3;
        pos.push(0, -half, 0); norm.push(0, -1, 0); uv.push(0.5, 0.5);
        for (let i = 0; i <= segs; i++) {
          const a = (i / segs) * Math.PI * 2;
          const ca = Math.cos(a), sa = Math.sin(a);
          pos.push(rBot * ca, -half, rBot * sa);
          norm.push(0, -1, 0);
          uv.push(0.5 + 0.5 * ca, 0.5 - 0.5 * sa);
        }
        for (let i = 0; i < segs; i++) idx.push(cIdx, cIdx + 1 + i, cIdx + 1 + i + 1);
      }
    }
    return { pos, norm, uv, idx };
  }

  function makeTorus(R, r, segU = 36, segV = 18) {
    const pos = [], norm = [], uv = [], idx = [];
    for (let i = 0; i <= segU; i++) {
      const u = (i / segU) * Math.PI * 2;
      const cu = Math.cos(u), su = Math.sin(u);
      for (let j = 0; j <= segV; j++) {
        const v = (j / segV) * Math.PI * 2;
        const cv = Math.cos(v), sv = Math.sin(v);
        const px = (R + r * cv) * cu;
        const py = r * sv;
        const pz = (R + r * cv) * su;
        pos.push(px, py, pz);
        norm.push(cv * cu, sv, cv * su);
        uv.push(i / segU, j / segV);
      }
    }
    const stride = segV + 1;
    for (let i = 0; i < segU; i++) {
      for (let j = 0; j < segV; j++) {
        const a = i * stride + j;
        const b = (i + 1) * stride + j;
        idx.push(a, b, b + 1, a, b + 1, a + 1);
      }
    }
    return { pos, norm, uv, idx };
  }

  function makeSphere(r, segW = 24, segH = 16) {
    const pos = [], norm = [], uv = [], idx = [];
    for (let y = 0; y <= segH; y++) {
      const v = y / segH;
      const phi = v * Math.PI;
      const sp = Math.sin(phi), cp = Math.cos(phi);
      for (let x = 0; x <= segW; x++) {
        const u = x / segW;
        const th = u * Math.PI * 2;
        const nx = sp * Math.cos(th), ny = cp, nz = sp * Math.sin(th);
        pos.push(r * nx, r * ny, r * nz);
        norm.push(nx, ny, nz);
        uv.push(u, v);
      }
    }
    const stride = segW + 1;
    for (let y = 0; y < segH; y++) {
      for (let x = 0; x < segW; x++) {
        const a = y * stride + x;
        const b = (y + 1) * stride + x;
        idx.push(a, b, b + 1, a, b + 1, a + 1);
      }
    }
    return { pos, norm, uv, idx };
  }

  function makePlane(w, h) {
    const x = w / 2, y = h / 2;
    return {
      pos:  [-x,-y,0,  x,-y,0,  x,y,0,  -x,y,0],
      norm: [0,0,1,    0,0,1,   0,0,1,   0,0,1],
      uv:   [0,1,      1,1,     1,0,     0,0],
      idx:  [0,1,2, 0,2,3]
    };
  }

  // ------------------------------------------------------------------
  // PROCEDURAL 2D CANVAS TEXTURES FOR 3D ARTIFACTS (Book, Watch, Ring, Portrait)
  // ------------------------------------------------------------------
  function makeYellowBookTexture() {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, 512, 512);
    g.addColorStop(0, "#d9ae38");
    g.addColorStop(0.5, "#c99624");
    g.addColorStop(1, "#a77718");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    // Subtle cloth weave
    ctx.fillStyle = "rgba(0,0,0,0.04)";
    for (let y = 0; y < 512; y += 4) ctx.fillRect(0, y, 512, 1);
    for (let x = 0; x < 512; x += 4) ctx.fillRect(x, 0, 1, 512);
    // Double gilded Victorian border
    ctx.strokeStyle = "#f7dc88";
    ctx.lineWidth = 6;
    ctx.strokeRect(28, 28, 456, 456);
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 42, 428, 428);
    // Ornate center medallion
    ctx.beginPath();
    ctx.arc(256, 230, 88, 0, Math.PI * 2);
    ctx.strokeStyle = "#f7dc88";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#fce7a4";
    ctx.font = "italic bold 36px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("À REBOURS", 256, 224);
    ctx.font = "18px Georgia, serif";
    ctx.fillText("PARIS · 1884", 256, 258);
    ctx.font = "italic 16px Georgia, serif";
    ctx.fillStyle = "rgba(48, 30, 6, 0.72)";
    ctx.fillText("“The Poisonous Yellow Book”", 256, 424);
    return c;
  }

  function makeWatchDialTexture() {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#f5ecd7";
    ctx.fillRect(0, 0, 512, 512);
    const rg = ctx.createRadialGradient(256, 256, 40, 256, 256, 250);
    rg.addColorStop(0, "#fdf8eb");
    rg.addColorStop(0.85, "#e8d9b5");
    rg.addColorStop(1, "#b89f6b");
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(256, 256, 248, 0, Math.PI * 2);
    ctx.fill();
    // Minute track
    ctx.strokeStyle = "#2b2114";
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(256, 256, 224, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(256, 256, 210, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
      const r1 = i % 5 === 0 ? 196 : 210;
      ctx.lineWidth = i % 5 === 0 ? 4 : 1.5;
      ctx.beginPath();
      ctx.moveTo(256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1);
      ctx.lineTo(256 + Math.cos(a) * 224, 256 + Math.sin(a) * 224);
      ctx.stroke();
    }
    const numerals = ["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];
    ctx.fillStyle = "#1f170d";
    ctx.font = "bold 34px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    numerals.forEach((n, i) => {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      ctx.fillText(n, 256 + Math.cos(a) * 165, 256 + Math.sin(a) * 165);
    });
    ctx.font = "italic 20px Georgia, serif";
    ctx.fillStyle = "#5c4727";
    ctx.fillText("LONDON · 1890", 256, 336);
    // Watch hands (midnight minus 5)
    ctx.strokeStyle = "#1c1610";
    ctx.lineCap = "round";
    ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(256, 256); ctx.lineTo(240, 148); ctx.stroke();
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(256, 256); ctx.lineTo(298, 120); ctx.stroke();
    ctx.fillStyle = "#b88a32";
    ctx.beginPath(); ctx.arc(256, 256, 13, 0, Math.PI * 2); ctx.fill();
    return c;
  }

  function makeSignetCrestTexture() {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(220, 210, 30, 256, 256, 256);
    g.addColorStop(0, "#f7dc8d");
    g.addColorStop(0.6, "#c99638");
    g.addColorStop(1, "#7c5718");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = "#5a3d0e";
    ctx.lineWidth = 10;
    ctx.beginPath(); ctx.ellipse(256, 256, 196, 196, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#fce7a2";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(256, 256, 178, 178, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#4c3209";
    ctx.font = "bold 170px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("DG", 256, 266);
    return c;
  }

  // ------------------------------------------------------------------
  // 8 SCENE 3D ARTIFACT BUILDERS (Returns array of sub-meshes)
  // ------------------------------------------------------------------
  function buildArtifactParts(sceneId) {
    const GOLD     = [0.85, 0.67, 0.28];
    const GOLD_DK  = [0.56, 0.41, 0.16];
    const BRASS    = [0.79, 0.61, 0.27];
    const PEARL    = [0.91, 0.89, 0.84];
    const WOOD     = [0.34, 0.21, 0.12];
    const EBONY    = [0.13, 0.10, 0.09];
    const STEEL    = [0.80, 0.84, 0.88];
    const IRON     = [0.16, 0.17, 0.19];
    const GLASS    = [0.22, 0.28, 0.34];
    const AMBER    = [0.98, 0.72, 0.26];
    const PAGES    = [0.91, 0.86, 0.74];
    const CRIMSON  = [0.62, 0.14, 0.18];
    const YELLOW   = [0.82, 0.62, 0.16];

    const parts = [];
    const add = (geom, mat, color, spec = 0.6, shininess = 32, emissive = [0,0,0], texKey = null) => {
      parts.push({ geom, mat, color, spec, shininess, emissive, texKey });
    };

    if (sceneId === "scene1") {
      // 1. Basil's Gilded Masterpiece Portrait (3D ornate frame + Dorian oil canvas + wooden back)
      const fw = 1.42, fh = 2.02, fd = 0.14, bar = 0.16;
      // Outer gilded rails
      add(makeBox(fw, bar, fd), mat4Translate(0, fh/2 - bar/2, 0), GOLD, 0.9, 48);
      add(makeBox(fw, bar, fd), mat4Translate(0, -fh/2 + bar/2, 0), GOLD, 0.9, 48);
      add(makeBox(bar, fh - bar*2, fd), mat4Translate(-fw/2 + bar/2, 0, 0), GOLD, 0.9, 48);
      add(makeBox(bar, fh - bar*2, fd), mat4Translate(fw/2 - bar/2, 0, 0), GOLD, 0.9, 48);
      // Inner gilded bevel trim
      const ib = 0.05;
      add(makeBox(fw - bar*1.7, ib, fd*0.75), mat4Translate(0, fh/2 - bar - ib/2, 0.015), GOLD_DK, 0.8, 36);
      add(makeBox(fw - bar*1.7, ib, fd*0.75), mat4Translate(0, -fh/2 + bar + ib/2, 0.015), GOLD_DK, 0.8, 36);
      add(makeBox(ib, fh - bar*2, fd*0.75), mat4Translate(-fw/2 + bar + ib/2, 0, 0.015), GOLD_DK, 0.8, 36);
      add(makeBox(ib, fh - bar*2, fd*0.75), mat4Translate(fw/2 - bar - ib/2, 0, 0.015), GOLD_DK, 0.8, 36);
      // Corner Baroque ornaments
      [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([sx, sy]) => {
        add(makeSphere(0.095, 16, 12), mat4Translate(sx*(fw/2 - 0.08), sy*(fh/2 - 0.08), 0.05), GOLD, 1.0, 56);
      });
      // Top crown crest
      add(makeBox(0.36, 0.14, 0.1), mat4Translate(0, fh/2 + 0.05, 0.02), GOLD, 0.95, 52);
      // Painted Dorian Gray canvas (front)
      add(makePlane(fw - bar*2 - 0.06, fh - bar*2 - 0.06), mat4Translate(0, 0, 0.022), [1,1,1], 0.22, 16, [0.05,0.04,0.03], "dorian_portrait");
      // Wooden canvas backing & stretcher bars (visible when student rotates 180° behind the painting!)
      add(makeBox(fw - bar*1.9, fh - bar*1.9, 0.03), mat4Translate(0, 0, -0.02), [0.46, 0.35, 0.23], 0.15, 10);
      add(makeBox(fw - bar*2, 0.08, 0.05), mat4Translate(0, 0, -0.05), WOOD, 0.2, 12);
      add(makeBox(0.08, fh - bar*2, 0.05), mat4Translate(0, 0, -0.05), WOOD, 0.2, 12);
      // Brass exhibition plaque at bottom
      add(makeBox(0.46, 0.08, 0.03), mat4Translate(0, -fh/2 + 0.08, fd/2 + 0.012), BRASS, 0.95, 64);

    } else if (sceneId === "scene2") {
      // 2. Victorian Brass & Mother-of-Pearl Opera Glasses
      const rx = mat4RotX(Math.PI / 2);
      [-0.44, 0.44].forEach((ox) => {
        // Tapered pearl barrel
        add(makeCylinder(0.24, 0.34, 1.05, 32), mat4Mul(mat4Translate(ox, 0, 0), rx), PEARL, 0.75, 48);
        // Front brass hood ring
        add(makeCylinder(0.36, 0.36, 0.14, 32), mat4Mul(mat4Translate(ox, 0, 0.52), rx), GOLD, 0.95, 64);
        // Rear eyepiece brass cup
        add(makeCylinder(0.22, 0.26, 0.24, 28), mat4Mul(mat4Translate(ox, 0, -0.58), rx), BRASS, 0.9, 54);
        // Dark reflective objective glass lens
        add(makeCylinder(0.30, 0.30, 0.04, 28), mat4Mul(mat4Translate(ox, 0, 0.56), rx), GLASS, 1.0, 96, [0.04, 0.08, 0.14]);
        // Eyepiece lens
        add(makeCylinder(0.16, 0.16, 0.04, 24), mat4Mul(mat4Translate(ox, 0, -0.68), rx), GLASS, 1.0, 96, [0.03, 0.06, 0.11]);
      });
      // Central brass bridge & focus wheel
      add(makeBox(0.92, 0.09, 0.18), mat4Translate(0, 0, 0.22), GOLD, 0.95, 60);
      add(makeBox(0.86, 0.08, 0.14), mat4Translate(0, 0, -0.36), GOLD, 0.95, 60);
      add(makeCylinder(0.06, 0.06, 0.85, 20), mat4Mul(mat4Translate(0, 0, -0.08), rx), BRASS, 0.9, 52);
      add(makeCylinder(0.14, 0.14, 0.14, 24), mat4Mul(mat4Translate(0, 0, -0.14), rx), GOLD, 1.0, 72);
      // Side ornate folding lorgnette handle
      add(makeCylinder(0.055, 0.045, 1.35, 20), mat4Mul(mat4Translate(0.82, -0.58, 0.12), mat4RotZ(0.22)), GOLD, 0.95, 64);
      add(makeSphere(0.09, 18, 12), mat4Translate(0.96, -1.22, 0.12), GOLD, 1.0, 72);

    } else if (sceneId === "scene3") {
      // 3. The Poisonous Yellow French Novel
      const bw = 1.36, bh = 1.88, bd = 0.34;
      // Front textured cover
      add(makePlane(bw - 0.04, bh - 0.04), mat4Translate(0.02, 0, bd/2 + 0.026), [1,1,1], 0.35, 24, [0.05,0.04,0.01], "yellow_book");
      // Front & back hardcover boards
      add(makeBox(bw, bh, 0.045), mat4Translate(0.02, 0, bd/2), YELLOW, 0.35, 24);
      add(makeBox(bw, bh, 0.045), mat4Translate(0.02, 0, -bd/2), YELLOW, 0.35, 24);
      // Rounded spine
      add(makeCylinder(bd/2 + 0.022, bd/2 + 0.022, bh, 24), mat4Translate(-bw/2 + 0.02, 0, 0), YELLOW, 0.4, 28);
      // 5 Raised gold spine ribs
      [-0.65, -0.32, 0, 0.32, 0.65].forEach((ry) => {
        add(makeCylinder(bd/2 + 0.036, bd/2 + 0.036, 0.045, 24), mat4Translate(-bw/2 + 0.02, ry, 0), GOLD, 0.95, 64);
      });
      // Cream paper page block
      add(makeBox(bw - 0.10, bh - 0.10, bd - 0.04), mat4Translate(0.04, 0, 0), PAGES, 0.15, 8);
      // Crimson silk ribbon bookmark trailing at bottom
      add(makeBox(0.09, 0.42, 0.015), mat4Mul(mat4Translate(0.18, -bh/2 - 0.14, 0.04), mat4RotZ(0.16)), CRIMSON, 0.3, 18);

    } else if (sceneId === "scene4") {
      // 4. The Antique Brass Attic Skeleton Key
      // Ornate trefoil Victorian bow (top rings)
      const rz = mat4RotX(Math.PI / 2);
      add(makeTorus(0.28, 0.055, 32, 16), mat4Mul(mat4Translate(0, 0.94, 0), rz), GOLD, 0.95, 64);
      add(makeTorus(0.18, 0.045, 28, 14), mat4Mul(mat4Translate(-0.24, 0.80, 0), rz), GOLD, 0.95, 64);
      add(makeTorus(0.18, 0.045, 28, 14), mat4Mul(mat4Translate(0.24, 0.80, 0), rz), GOLD, 0.95, 64);
      add(makeSphere(0.085, 18, 12), mat4Translate(0, 1.24, 0), GOLD, 1.0, 72);
      // Turned decorative collar rings
      add(makeCylinder(0.14, 0.11, 0.10, 24), mat4Translate(0, 0.56, 0), BRASS, 0.95, 60);
      add(makeCylinder(0.11, 0.09, 0.08, 24), mat4Translate(0, 0.44, 0), GOLD_DK, 0.9, 48);
      // Long cylindrical brass shaft
      add(makeCylinder(0.068, 0.062, 1.65, 24), mat4Translate(0, -0.34, 0), BRASS, 0.92, 58);
      add(makeSphere(0.072, 18, 12), mat4Translate(0, -1.16, 0), GOLD, 0.95, 64);
      // Intricate warded key bit teeth
      add(makeBox(0.42, 0.42, 0.055), mat4Translate(0.23, -0.84, 0), GOLD, 0.92, 58);
      add(makeBox(0.12, 0.16, 0.075), mat4Translate(0.39, -0.70, 0), GOLD_DK, 0.9, 52);
      add(makeBox(0.12, 0.18, 0.075), mat4Translate(0.39, -0.97, 0), GOLD_DK, 0.9, 52);
      add(makeBox(0.14, 0.10, 0.07), mat4Translate(0.18, -0.84, 0), GOLD_DK, 0.9, 52);

    } else if (sceneId === "scene5") {
      // 5. The Attic Steel Carving Knife (angled diagonally for sleek silhouette)
      const tilt = mat4RotZ(-0.32);
      // Tapered beveled steel blade (layered prisms/boxes)
      add(makeBox(0.22, 1.25, 0.032), mat4Mul(tilt, mat4Translate(0, 0.55, 0)), STEEL, 1.0, 96);
      add(makeCylinder(0.004, 0.125, 0.46, 4), mat4Mul(tilt, mat4Mul(mat4Translate(0, 1.38, 0), mat4Scale(1.0, 1.0, 0.16))), STEEL, 1.0, 108);
      // Brass bolster & finger guard
      add(makeBox(0.44, 0.08, 0.13), mat4Mul(tilt, mat4Translate(0, -0.09, 0)), GOLD, 0.95, 64);
      add(makeCylinder(0.09, 0.10, 0.12, 20), mat4Mul(tilt, mat4Translate(0, -0.18, 0)), BRASS, 0.9, 52);
      // Contoured dark ebony wood handle
      add(makeCylinder(0.095, 0.115, 0.86, 22), mat4Mul(tilt, mat4Mul(mat4Translate(0, -0.64, 0), mat4Scale(1.15, 1.0, 0.72))), EBONY, 0.45, 24);
      // Pommel brass cap
      add(makeSphere(0.105, 18, 12), mat4Mul(tilt, mat4Mul(mat4Translate(0, -1.08, 0), mat4Scale(1.12, 0.85, 0.75))), GOLD, 0.95, 64);
      // 3 Brass handle rivets
      [-0.38, -0.62, -0.86].forEach((ry) => {
        add(makeCylinder(0.026, 0.026, 0.175, 16), mat4Mul(tilt, mat4Mul(mat4Translate(0, ry, 0), mat4RotX(Math.PI/2))), GOLD, 1.0, 72);
      });

    } else if (sceneId === "scene6") {
      // 6. East End Victorian Gas Streetlamp Lantern
      // Top wrought-iron finial & hexagonal roof pyramid
      add(makeSphere(0.09, 16, 12), mat4Translate(0, 1.18, 0), IRON, 0.7, 36);
      add(makeCylinder(0.06, 0.24, 0.22, 6), mat4Translate(0, 1.02, 0), IRON, 0.65, 32);
      add(makeCylinder(0.24, 0.68, 0.42, 6), mat4Translate(0, 0.70, 0), IRON, 0.6, 28);
      // Rim rings
      add(makeCylinder(0.70, 0.66, 0.07, 6), mat4Translate(0, 0.48, 0), IRON, 0.7, 36);
      add(makeCylinder(0.50, 0.46, 0.08, 6), mat4Translate(0, -0.52, 0), IRON, 0.7, 36);
      // 6 Wrought-iron corner struts
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const x = Math.cos(a) * 0.56, z = Math.sin(a) * 0.56;
        const lean = mat4Mul(mat4RotY(-a), mat4RotZ(0.18));
        add(makeCylinder(0.032, 0.032, 1.04, 10), mat4Mul(mat4Translate(x, -0.02, z), lean), IRON, 0.7, 36);
      }
      // Warm glowing translucent glass core + inner amber gas mantle flame
      add(makeCylinder(0.56, 0.40, 0.94, 6), mat4Translate(0, -0.02, 0), [0.95, 0.78, 0.42], 0.9, 64, [0.42, 0.26, 0.06]);
      add(makeSphere(0.16, 18, 12), mat4Mul(mat4Translate(0, -0.04, 0), mat4Scale(0.75, 1.45, 0.75)), AMBER, 0.2, 8, [0.95, 0.68, 0.22]);
      // Iron mounting collar & post top
      add(makeCylinder(0.36, 0.18, 0.26, 12), mat4Translate(0, -0.68, 0), IRON, 0.65, 32);
      add(makeCylinder(0.14, 0.16, 0.42, 16), mat4Translate(0, -0.98, 0), IRON, 0.65, 32);

    } else if (sceneId === "scene7") {
      // 7. Dorian's Gold Victorian Pocket Watch
      const rx = mat4RotX(Math.PI / 2);
      // Gold outer case cylinder & rounded bezel rim
      add(makeCylinder(0.86, 0.86, 0.24, 40), rx, GOLD, 1.0, 72);
      add(makeTorus(0.84, 0.10, 40, 18), rx, GOLD, 1.0, 80);
      // Roman numeral watch face dial (front)
      add(makeCylinder(0.78, 0.78, 0.02, 40), mat4Mul(mat4Translate(0, 0, 0.125), rx), [1,1,1], 0.4, 32, [0.06, 0.05, 0.03], "watch_dial");
      // Ornate engraved gold back medallion
      add(makeCylinder(0.76, 0.76, 0.03, 40), mat4Mul(mat4Translate(0, 0, -0.125), rx), GOLD_DK, 0.95, 64);
      add(makeTorus(0.54, 0.025, 36, 12), mat4Mul(mat4Translate(0, 0, -0.14), rx), GOLD, 1.0, 72);
      // Winding stem, crown & bow ring at top
      add(makeCylinder(0.08, 0.10, 0.26, 20), mat4Translate(0, 0.96, 0), GOLD, 1.0, 72);
      add(makeCylinder(0.14, 0.14, 0.10, 24), mat4Translate(0, 1.12, 0), BRASS, 1.0, 72);
      add(makeTorus(0.24, 0.038, 32, 14), mat4Mul(mat4Translate(0, 1.24, 0), rx), GOLD, 1.0, 72);

    } else if (sceneId === "scene8") {
      // 8. Dorian's Engraved Gold Signet Ring ("DG")
      const tilt = mat4RotX(0.38);
      // Heavy sculpted gold ring shank
      add(makeTorus(0.72, 0.15, 44, 22), tilt, GOLD, 1.0, 80);
      // Flared shoulders
      [-0.56, 0.56].forEach((sx) => {
        add(makeSphere(0.22, 20, 14), mat4Mul(tilt, mat4Mul(mat4Translate(sx, 0.0, 0.48), mat4Scale(1.1, 0.95, 0.85))), GOLD, 1.0, 72);
      });
      // Beveled oval signet bezel at front
      add(makeCylinder(0.46, 0.52, 0.24, 36), mat4Mul(tilt, mat4Mul(mat4Translate(0, 0, 0.74), mat4RotX(Math.PI / 2))), GOLD, 1.0, 84);
      // Engraved "DG" crest top face
      add(makeCylinder(0.42, 0.42, 0.02, 36), mat4Mul(tilt, mat4Mul(mat4Translate(0, 0, 0.862), mat4RotX(Math.PI / 2))), [1,1,1], 0.85, 64, [0.06, 0.04, 0.01], "signet_crest");
    }

    return parts;
  }

  // ------------------------------------------------------------------
  // WEBGL 3D OBJECT INSPECTOR CONTROLLER
  // ------------------------------------------------------------------
  class Object3DViewer {
    constructor(canvas) {
      this.canvas = canvas;
      this.gl = canvas.getContext("webgl", { antialias: true, alpha: true })
             || canvas.getContext("experimental-webgl", { antialias: true, alpha: true });
      this.parts = [];
      this.textures = new Map();
      this.rotY = 0.45;
      this.rotX = 0.22;
      this.zoom = 3.55;
      this.velY = 0;
      this.velX = 0;
      this.dragging = false;
      this.autoSpin = true;
      this.running = false;
      this.rafId = null;
      this.lastX = 0;
      this.lastY = 0;
      this.activeSceneId = null;

      if (this.gl) this._initGL();
      this._bindControls();
    }

    _initGL() {
      const gl = this.gl;
      const vsSrc = `
        attribute vec3 aPos;
        attribute vec3 aNorm;
        attribute vec2 aUv;
        uniform mat4 uProj;
        uniform mat4 uModelView;
        uniform mat4 uNormalMat;
        varying vec3 vNorm;
        varying vec3 vViewPos;
        varying vec2 vUv;
        void main() {
          vec4 mv = uModelView * vec4(aPos, 1.0);
          vViewPos = -mv.xyz;
          vNorm = normalize((uNormalMat * vec4(aNorm, 0.0)).xyz);
          vUv = aUv;
          gl_Position = uProj * mv;
        }
      `;
      const fsSrc = `
        precision highp float;
        varying vec3 vNorm;
        varying vec3 vViewPos;
        varying vec2 vUv;
        uniform vec3 uColor;
        uniform float uSpec;
        uniform float uShininess;
        uniform vec3 uEmissive;
        uniform float uUseTex;
        uniform sampler2D uTex;

        void main() {
          vec3 N = normalize(vNorm);
          vec3 V = normalize(vViewPos);
          vec3 base = uColor;
          if (uUseTex > 0.5) {
            base *= texture2D(uTex, vUv).rgb;
          }

          // Warm museum key light (front-top-right)
          vec3 L1 = normalize(vec3(0.65, 0.85, 0.95));
          float diff1 = max(dot(N, L1), 0.0);
          vec3 H1 = normalize(L1 + V);
          float spec1 = pow(max(dot(N, H1), 0.0), uShininess) * uSpec;

          // Cool fill light (left)
          vec3 L2 = normalize(vec3(-0.85, 0.25, 0.45));
          float diff2 = max(dot(N, L2), 0.0);

          // Golden rim backlight for 3D sculptural silhouette
          float rim = pow(1.0 - max(dot(N, V), 0.0), 2.6) * 0.42;

          vec3 col = base * (0.26 + diff1 * 0.78 + diff2 * 0.28 * vec3(0.76, 0.84, 1.0))
                   + vec3(1.0, 0.93, 0.78) * spec1 * 0.72
                   + vec3(0.95, 0.78, 0.46) * rim
                   + uEmissive;

          gl_FragColor = vec4(col, 1.0);
        }
      `;

      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
          console.error("3D Shader Error:", gl.getShaderInfoLog(s));
          return null;
        }
        return s;
      };

      const vs = compile(gl.VERTEX_SHADER, vsSrc);
      const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
      this.prog = gl.createProgram();
      gl.attachShader(this.prog, vs);
      gl.attachShader(this.prog, fs);
      gl.linkProgram(this.prog);
      gl.useProgram(this.prog);

      this.att = {
        aPos: gl.getAttribLocation(this.prog, "aPos"),
        aNorm: gl.getAttribLocation(this.prog, "aNorm"),
        aUv: gl.getAttribLocation(this.prog, "aUv")
      };
      this.uni = {
        uProj: gl.getUniformLocation(this.prog, "uProj"),
        uModelView: gl.getUniformLocation(this.prog, "uModelView"),
        uNormalMat: gl.getUniformLocation(this.prog, "uNormalMat"),
        uColor: gl.getUniformLocation(this.prog, "uColor"),
        uSpec: gl.getUniformLocation(this.prog, "uSpec"),
        uShininess: gl.getUniformLocation(this.prog, "uShininess"),
        uEmissive: gl.getUniformLocation(this.prog, "uEmissive"),
        uUseTex: gl.getUniformLocation(this.prog, "uUseTex"),
        uTex: gl.getUniformLocation(this.prog, "uTex")
      };

      // Upload procedural canvas textures
      this._uploadCanvasTex("yellow_book", makeYellowBookTexture());
      this._uploadCanvasTex("watch_dial", makeWatchDialTexture());
      this._uploadCanvasTex("signet_crest", makeSignetCrestTexture());

      // Fallback 1x1 white texture
      const wTex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, wTex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255,255,255,255]));
      this.whiteTex = wTex;

      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
    }

    _uploadCanvasTex(key, sourceEl) {
      const gl = this.gl;
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sourceEl);
      this.textures.set(key, tex);
    }

    setPortraitFromScene1Image(img) {
      if (!this.gl || !img || this.textures.has("dorian_portrait")) return;
      // Crop exact inner portrait of Dorian from Scene 1 equirectangular image (2048x1024 -> exact center canvas)
      const c = document.createElement("canvas");
      c.width = 512; c.height = 512;
      const ctx = c.getContext("2d");
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      // Scene 1 inner canvas normalized bounds: x=[0.451..0.549], y=[0.385..0.636]
      const sx = iw * 0.451, sy = ih * 0.385, sw = iw * 0.098, sh = ih * 0.251;
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, 512, 512);
      this._uploadCanvasTex("dorian_portrait", c);
    }

    loadSceneArtifact(sceneId, scene1Img) {
      if (scene1Img) this.setPortraitFromScene1Image(scene1Img);
      this.activeSceneId = sceneId;
      this.rotY = 0.42;
      this.rotX = 0.20;
      this.zoom = 3.55;
      this.velX = 0;
      this.velY = 0;
      this.autoSpin = true;

      if (!this.gl) return;
      const gl = this.gl;
      // Dispose previous GPU buffers cleanly
      this.parts.forEach((p) => {
        gl.deleteBuffer(p.vboPos);
        gl.deleteBuffer(p.vboNorm);
        gl.deleteBuffer(p.vboUv);
        gl.deleteBuffer(p.ibo);
      });
      this.parts = buildArtifactParts(sceneId).map((spec) => {
        const vboPos = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, vboPos);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(spec.geom.pos), gl.STATIC_DRAW);

        const vboNorm = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, vboNorm);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(spec.geom.norm), gl.STATIC_DRAW);

        const vboUv = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, vboUv);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(spec.geom.uv), gl.STATIC_DRAW);

        const ibo = gl.createBuffer();
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(spec.geom.idx), gl.STATIC_DRAW);

        return {
          vboPos, vboNorm, vboUv, ibo,
          count: spec.geom.idx.length,
          mat: spec.mat,
          color: spec.color,
          spec: spec.spec,
          shininess: spec.shininess,
          emissive: spec.emissive,
          texKey: spec.texKey
        };
      });
    }

    resetView() {
      this.rotY = 0.42;
      this.rotX = 0.20;
      this.zoom = 3.55;
      this.velX = 0;
      this.velY = 0;
      this.autoSpin = true;
    }

    start() {
      if (this.running) return;
      this.running = true;
      let prev = performance.now();
      const loop = (now) => {
        if (!this.running) return;
        const dt = Math.min((now - prev) / 1000 || 0.016, 0.05);
        prev = now;
        this._render(dt);
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }

    stop() {
      this.running = false;
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    _render(dt) {
      const gl = this.gl;
      if (!gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(this.canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(this.canvas.clientHeight * dpr));
      if (this.canvas.width !== w || this.canvas.height !== h) {
        this.canvas.width = w;
        this.canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      if (!this.dragging) {
        if (Math.abs(this.velY) > 0.0005 || Math.abs(this.velX) > 0.0005) {
          this.rotY += this.velY;
          this.rotX = Math.max(-1.35, Math.min(1.35, this.rotX + this.velX));
          this.velY *= 0.92;
          this.velX *= 0.92;
        } else if (this.autoSpin) {
          this.rotY += dt * 0.55;
        }
      }

      gl.useProgram(this.prog);
      const proj = mat4Perspective(42 * Math.PI / 180, w / h, 0.1, 30.0);
      const view = mat4Mul(mat4Translate(0, 0, -this.zoom), mat4Mul(mat4RotX(this.rotX), mat4RotY(this.rotY)));
      gl.uniformMatrix4fv(this.uni.uProj, false, proj);

      this.parts.forEach((p) => {
        const mv = mat4Mul(view, p.mat);
        gl.uniformMatrix4fv(this.uni.uModelView, false, mv);
        gl.uniformMatrix4fv(this.uni.uNormalMat, false, mv);
        gl.uniform3fv(this.uni.uColor, p.color);
        gl.uniform1f(this.uni.uSpec, p.spec);
        gl.uniform1f(this.uni.uShininess, p.shininess);
        gl.uniform3fv(this.uni.uEmissive, p.emissive);

        const tex = p.texKey && this.textures.has(p.texKey) ? this.textures.get(p.texKey) : null;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex || this.whiteTex);
        gl.uniform1i(this.uni.uTex, 0);
        gl.uniform1f(this.uni.uUseTex, tex ? 1.0 : 0.0);

        gl.bindBuffer(gl.ARRAY_BUFFER, p.vboPos);
        gl.enableVertexAttribArray(this.att.aPos);
        gl.vertexAttribPointer(this.att.aPos, 3, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, p.vboNorm);
        gl.enableVertexAttribArray(this.att.aNorm);
        gl.vertexAttribPointer(this.att.aNorm, 3, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, p.vboUv);
        gl.enableVertexAttribArray(this.att.aUv);
        gl.vertexAttribPointer(this.att.aUv, 2, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, p.ibo);
        gl.drawElements(gl.TRIANGLES, p.count, gl.UNSIGNED_SHORT, 0);
      });
    }

    _bindControls() {
      const el = this.canvas;
      el.addEventListener("pointerdown", (e) => {
        el.setPointerCapture(e.pointerId);
        this.dragging = true;
        this.autoSpin = false;
        this.velX = 0;
        this.velY = 0;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
      });
      el.addEventListener("pointermove", (e) => {
        if (!this.dragging) return;
        const dx = e.clientX - this.lastX;
        const dy = e.clientY - this.lastY;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        this.rotY += dx * 0.011;
        this.rotX = Math.max(-1.35, Math.min(1.35, this.rotX + dy * 0.011));
        this.velY = dx * 0.005;
        this.velX = dy * 0.005;
      });
      const stopDrag = () => { this.dragging = false; };
      el.addEventListener("pointerup", stopDrag);
      el.addEventListener("pointercancel", stopDrag);
      el.addEventListener("wheel", (e) => {
        e.preventDefault();
        this.zoom = Math.max(2.1, Math.min(5.6, this.zoom + e.deltaY * 0.003));
      }, { passive: false });
    }
  }

  window.DORIAN_3D = {
    ARTIFACTS: ARTIFACT_META,
    Object3DViewer
  };
})();
