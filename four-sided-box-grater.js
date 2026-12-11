// Asset: four_sided_box_grater | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Four-sided tapered stainless steel box grater with coarse/fine/slicer/zester faces,
// arched soft-touch handle, optional snap-on measuring catch container, and side grip ribs.

export const meta = {
  id: 'four_sided_box_grater',
  name: 'Four-Sided Box Grater',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'kitchen_utensil', 'removable_catch_base', 'customizable_colorway'],
  sceneTags: ['kitchen', 'grater', 'cookware', 'culinary', 'product', 'ecommerce', 'stainless_steel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the top handle for product callouts, badges, or floating UI labels',
    interior_socket: 'Inside the lower base cavity for grated ingredients or catch tray inserts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'matte_obsidian', 'copper_chef']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    graterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.18,
      step: 0.04
    },
    hasCatchContainer: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideGrips: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Chef Stainless Grater',
      values: { colorway: 'brushed_steel', accentColor: '', graterHeight: 0.96, hasCatchContainer: true, hasSideGrips: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mini Grater',
      values: { colorway: 'matte_obsidian', accentColor: '', graterHeight: 0.78, hasCatchContainer: false, hasSideGrips: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Pro Kitchen Grater',
      values: { colorway: 'copper_chef', accentColor: '', graterHeight: 1.18, hasCatchContainer: true, hasSideGrips: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Studio Showcase Mode',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', graterHeight: 1.00, hasCatchContainer: true, hasSideGrips: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Heritage Box',
      values: { colorway: 'copper_chef', accentColor: '#FF9E2C', graterHeight: 0.92, hasCatchContainer: false, hasSideGrips: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'chef_santoku_knife',
    'wooden_cutting_board',
    'stainless_mixing_bowl',
    'rotary_cheese_grater'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'matte_obsidian', 'copper_chef'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const graterHeight = clamp(options.graterHeight, 0.78, 1.18, 0.96);
  const hasCatchContainer = options.hasCatchContainer !== undefined ? Boolean(options.hasCatchContainer) : true;
  const hasSideGrips = options.hasSideGrips !== undefined ? Boolean(options.hasSideGrips) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, graterHeight, hasCatchContainer, hasSideGrips, nightMode, scale: S
  });

  const PALETTES = {
    brushed_steel: {
      steel: '#C4CDD6', blade: '#DCE4EC', rubber: '#262B33',
      accent: '#C93B4B', glass: '#A8D8EE', glow: '#00E5FF'
    },
    matte_obsidian: {
      steel: '#464D58', blade: '#AEB8C4', rubber: '#1A1E24',
      accent: '#2F6FD6', glass: '#8FD3F4', glow: '#00E5FF'
    },
    copper_chef: {
      steel: '#C97B56', blade: '#D8E0E8', rubber: '#322620',
      accent: '#D4A24C', glass: '#E6D6C2', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const taper = 0.74;
  const catchH = hasCatchContainer ? 0.16 * S : 0;
  const rubberBaseH = 0.058 * S;
  const footH = 0.018 * S;
  const bodyW = 0.44 * S;
  const bodyD = 0.36 * S;
  const bodyH = (graterHeight - 0.24) * S;
  const bodyBotY = footH + catchH + rubberBaseH * 0.65;
  const bodyTopY = bodyBotY + bodyH;
  const topW = bodyW * taper;
  const topD = bodyD * taper;
  const collarH = 0.044 * S;
  const handleH = 0.17 * S;
  const slopeZ = Math.atan2(bodyD * 0.5 * (1 - taper), bodyH);
  const slopeX = Math.atan2(bodyW * 0.5 * (1 - taper), bodyH);

  const L = strictLayout({
    S, taper, catchH, rubberBaseH, footH,
    bodyW, bodyD, bodyH, bodyBotY, bodyTopY,
    topW, topD, collarH, handleH, slopeZ, slopeX
  });

  const matSteel = makeMat('mat_grater_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matBlade = makeMat('mat_grater_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matRubber = makeMat('mat_grater_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_grater_accent', 'primary_surface', {
    color: pal.accent, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.55
  });
  const matCatchGlass = makeMat('mat_grater_catch_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_grater_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_grater_steel) matByName.mat_grater_steel.color.set(p.steel);
    if (matByName.mat_grater_blade) matByName.mat_grater_blade.color.set(p.blade);
    if (matByName.mat_grater_rubber) matByName.mat_grater_rubber.color.set(p.rubber);
    if (matByName.mat_grater_accent) matByName.mat_grater_accent.color.set(p.accent);
    if (matByName.mat_grater_catch_glass) matByName.mat_grater_catch_glass.color.set(p.glass);
    if (matByName.mat_grater_glow) {
      matByName.mat_grater_glow.color.set(gHex);
      setDayEmissive(matByName.mat_grater_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_grater_glow, gHex, 1.35);
    }
  });

  // 1. Optional Snap-On Measuring Catch Container + Non-Slip Feet
  const baseFootGeo = makeRoundedBox(0.068 * S, L.footH, 0.068 * S, 0.008 * S, 1, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`grater_base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, baseFootGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.42), L.footH * 0.5, sz * (L.bodyD * 0.40));
      animGroup.add(foot);
    }
  }
  baseFootGeo.dispose();

  if (hasCatchContainer) {
    const catchFloorGeo = makeRoundedBox(L.bodyW * 1.02, 0.022 * S, L.bodyD * 1.02, 0.010 * S, 2, 2.4);
    const catchFloor = markNamedPart(makeMesh('grater_catch_floor', catchFloorGeo, matRubber));
    catchFloor.position.set(0, L.footH + 0.011 * S, 0);
    animGroup.add(catchFloor);
    catchFloorGeo.dispose();

    const catchTubGeo = makeRoundedBox(L.bodyW * 0.98, L.catchH, L.bodyD * 0.98, 0.022 * S, 2, 2.5);
    const catchTub = markNamedPart(makeMesh('grater_catch_container', catchTubGeo, matCatchGlass, false));
    catchTub.position.set(0, L.footH + L.catchH * 0.5 + 0.008 * S, 0);
    animGroup.add(catchTub);
    catchTubGeo.dispose();

    const matMeasureDecal = makeCanvasDecal('mat_grater_measure_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(255,255,255,0.88)';
      ctx2d.fillStyle = 'rgba(255,255,255,0.92)';
      ctx2d.lineWidth = 4;
      const ticks = [
        { y: h * 0.25, label: '300 ml' },
        { y: h * 0.52, label: '200 ml' },
        { y: h * 0.78, label: '100 ml' }
      ];
      ctx2d.font = 'bold 26px sans-serif';
      for (const tk of ticks) {
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, tk.y);
        ctx2d.lineTo(w * 0.44, tk.y);
        ctx2d.stroke();
        ctx2d.fillText(tk.label, w * 0.48, tk.y + 9, w * 0.44);
      }
    }, { width: 256, height: 160, roughness: 0.25, metalness: 0.05 });
    mountSurfaceDecal('grater_measure_scale', catchTub, matMeasureDecal, [L.bodyW * 0.54, L.catchH * 0.72], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.072 * S, 0.088 * S, 0.008 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const latch = makeMesh(`grater_catch_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matAccent);
      latch.position.set(sx * (L.bodyW * 0.505), L.footH + L.catchH + 0.005 * S, 0);
      animGroup.add(latch);
    }
    latchGeo.dispose();
  }

  // 2. Non-Slip Silicone Base Rim
  const rubberBaseGeo = makeRoundedBox(L.bodyW * 1.05, L.rubberBaseH, L.bodyD * 1.05, 0.018 * S, 2, 2.5);
  const rubberBase = markNamedPart(makeMesh('grater_rubber_base', rubberBaseGeo, matRubber));
  rubberBase.position.set(0, L.footH + L.catchH + L.rubberBaseH * 0.5, 0);
  animGroup.add(rubberBase);
  rubberBaseGeo.dispose();

  // 3. Main Four-Sided Tapered Stainless Steel Tower
  const bodyGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.026 * S, 2, 2.5, L.taper)
  );
  const bodyMesh = markNamedPart(makeMesh('grater_body', bodyGeo, matSteel));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 4. Four Distinct Grating Faces (+Z Coarse, -Z Fine, +X Slicer, -X Zester)
  const midY = L.bodyBotY + L.bodyH * 0.49;
  const midScale = 1 - 0.49 * (1 - L.taper);
  const midHalfW = L.bodyW * 0.5 * midScale;
  const midHalfD = L.bodyD * 0.5 * midScale;
  const plateH = L.bodyH * 0.72;
  const plateWFront = L.bodyW * midScale * 0.74;
  const plateWSide = L.bodyD * midScale * 0.72;
  const plateThick = 0.014 * S;

  // 4A. Front (+Z): Coarse Teardrop Shredder
  const frontGroup = makeGroup('grate_face_coarse_group');
  frontGroup.position.set(0, midY, midHalfD);
  frontGroup.rotation.x = -L.slopeZ;
  animGroup.add(frontGroup);

  const frontPlateGeo = makeRoundedBox(plateWFront, plateH, plateThick, 0.006 * S, 1, 2.4);
  const frontPlate = markNamedPart(makeMesh('grate_plate_coarse', frontPlateGeo, matBlade));
  frontGroup.add(frontPlate);
  frontPlateGeo.dispose();

  const matCoarseDecal = makeCanvasDecal('mat_grater_coarse_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6A7684';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    const cols = 4;
    const rows = 5;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = ((c + 0.5) / cols) * (w - 48) + 24;
        const cy = ((r + 0.5) / rows) * (h - 56) + 28;
        ctx2d.fillStyle = '#1E242C';
        ctx2d.beginPath();
        ctx2d.ellipse(cx, cy + 6, 20, 28, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - 6, 18, Math.PI * 1.1, Math.PI * 1.9);
        ctx2d.stroke();
      }
    }
  }, { width: 256, height: 384, roughness: 0.26, metalness: 0.45 });
  mountSurfaceDecal('grate_decal_coarse', frontPlate, matCoarseDecal, [plateWFront * 0.90, plateH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: frontGroup
  });

  const coarseToothGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      const tx = (c - 1) * (plateWFront * 0.27);
      const ty = (r - 1.5) * (plateH * 0.21);
      const tooth = makeMesh(`grate_coarse_tooth_${r}_${c}`, coarseToothGeo, matBlade);
      tooth.position.set(tx, ty, plateThick * 0.5 + 0.004 * S);
      tooth.rotation.x = 0.42;
      frontGroup.add(tooth);
    }
  }
  coarseToothGeo.dispose();

  // 4B. Back (-Z): Fine Grater
  const backGroup = makeGroup('grate_face_fine_group');
  backGroup.position.set(0, midY, -midHalfD);
  backGroup.rotation.x = L.slopeZ;
  animGroup.add(backGroup);

  const backPlateGeo = makeRoundedBox(plateWFront, plateH, plateThick, 0.006 * S, 1, 2.4);
  const backPlate = markNamedPart(makeMesh('grate_plate_fine', backPlateGeo, matBlade));
  backGroup.add(backPlate);
  backPlateGeo.dispose();

  const matFineDecal = makeCanvasDecal('mat_grater_fine_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6A7684';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    const cols = 6;
    const rows = 8;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = ((c + 0.5) / cols) * (w - 40) + 20;
        const cy = ((r + 0.5) / rows) * (h - 48) + 24;
        ctx2d.fillStyle = '#1E242C';
        ctx2d.beginPath();
        ctx2d.ellipse(cx, cy + 3, 10, 14, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - 3, 9, Math.PI * 1.1, Math.PI * 1.9);
        ctx2d.stroke();
      }
    }
  }, { width: 256, height: 384, roughness: 0.26, metalness: 0.45 });
  mountSurfaceDecal('grate_decal_fine', backPlate, matFineDecal, [plateWFront * 0.90, plateH * 0.92], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: backGroup
  });

  const fineToothGeo = makeRoundedBox(0.022 * S, 0.015 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      const tx = (c - 1) * (plateWFront * 0.26);
      const ty = (r - 1.5) * (plateH * 0.20);
      const tooth = makeMesh(`grate_fine_tooth_${r}_${c}`, fineToothGeo, matBlade);
      tooth.position.set(tx, ty, -(plateThick * 0.5 + 0.003 * S));
      tooth.rotation.x = -0.40;
      backGroup.add(tooth);
    }
  }
  fineToothGeo.dispose();

  // 4C. Right (+X): Mandoline Slicer
  const rightGroup = makeGroup('grate_face_slicer_group');
  rightGroup.position.set(midHalfW, midY, 0);
  rightGroup.rotation.z = L.slopeX;
  animGroup.add(rightGroup);

  const rightPlateGeo = makeRoundedBox(plateThick, plateH, plateWSide, 0.006 * S, 1, 2.4);
  const rightPlate = markNamedPart(makeMesh('grate_plate_slicer', rightPlateGeo, matBlade));
  rightGroup.add(rightPlate);
  rightPlateGeo.dispose();

  const matSlicerDecal = makeCanvasDecal('mat_grater_slicer_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6A7684';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    for (let i = 0; i < 3; i++) {
      const sy = h * (0.24 + i * 0.26);
      ctx2d.fillStyle = '#191E25';
      ctx2d.fillRect(w * 0.14, sy - 14, w * 0.72, 26);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.fillRect(w * 0.14, sy - 18, w * 0.72, 6);
    }
  }, { width: 256, height: 384, roughness: 0.24, metalness: 0.48 });
  mountSurfaceDecal('grate_decal_slicer', rightPlate, matSlicerDecal, [plateWSide * 0.88, plateH * 0.90], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: rightGroup
  });

  const slicerBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, plateWSide * 0.72, 0.003 * S, 1, 2.2));
  for (let i = 0; i < 3; i++) {
    const sy = (1 - i) * (plateH * 0.24);
    const blade = makeMesh(`grate_slicer_blade_${i + 1}`, slicerBladeGeo, matBlade);
    blade.position.set(plateThick * 0.5 + 0.004 * S, sy, 0);
    blade.rotation.z = -0.35;
    rightGroup.add(blade);
  }
  slicerBladeGeo.dispose();

  // 4D. Left (-X): Star-Crown Citrus Zester
  const leftGroup = makeGroup('grate_face_zester_group');
  leftGroup.position.set(-midHalfW, midY, 0);
  leftGroup.rotation.z = -L.slopeX;
  animGroup.add(leftGroup);

  const leftPlateGeo = makeRoundedBox(plateThick, plateH, plateWSide, 0.006 * S, 1, 2.4);
  const leftPlate = markNamedPart(makeMesh('grate_plate_zester', leftPlateGeo, matBlade));
  leftGroup.add(leftPlate);
  leftPlateGeo.dispose();

  const matZesterDecal = makeCanvasDecal('mat_grater_zester_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6A7684';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    const cols = 5;
    const rows = 7;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = ((c + 0.5) / cols) * (w - 40) + 20;
        const cy = ((r + 0.5) / rows) * (h - 48) + 24;
        ctx2d.fillStyle = '#20262E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 2.5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 11, 0, Math.PI * 2);
        ctx2d.stroke();
      }
    }
  }, { width: 256, height: 384, roughness: 0.28, metalness: 0.42 });
  mountSurfaceDecal('grate_decal_zester', leftPlate, matZesterDecal, [plateWSide * 0.88, plateH * 0.90], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: leftGroup
  });

  const zesterStudGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      const tz = (c - 1) * (plateWSide * 0.25);
      const ty = (r - 1.5) * (plateH * 0.21);
      const stud = makeMesh(`grate_zester_crown_${r}_${c}`, zesterStudGeo, matBlade);
      stud.position.set(-(plateThick * 0.5 + 0.004 * S), ty, tz);
      leftGroup.add(stud);
    }
  }
  zesterStudGeo.dispose();

  // 5. Front Upper Brand Plaque
  const plaqueY = L.bodyTopY - 0.055 * S;
  const plaqueU = (plaqueY - L.bodyBotY) / L.bodyH;
  const plaqueZ = L.bodyD * 0.5 * (1 - plaqueU * (1 - L.taper));
  const plaqueGroup = makeGroup('grater_brand_plaque_group');
  plaqueGroup.position.set(0, plaqueY, plaqueZ);
  plaqueGroup.rotation.x = -L.slopeZ;
  animGroup.add(plaqueGroup);

  const plaqueBezelGeo = makeRoundedBox(0.145 * S, 0.044 * S, 0.014 * S, 0.006 * S, 1, 2.5);
  const plaqueBezel = markNamedPart(makeMesh('grater_brand_plaque', plaqueBezelGeo, matRubber));
  plaqueGroup.add(plaqueBezel);
  plaqueBezelGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_grater_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CHEF PRO 4X', w * 0.5, h * 0.64, w - 36);
  }, {
    width: 256, height: 80, roughness: 0.24, metalness: 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('grater_brand_face', plaqueBezel, matBrandDecal, [0.125 * S, 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plaqueGroup
  });

  // 6. Optional Ergonomic Corner Guard Ribs & Upper Side Finger Grips
  if (hasSideGrips) {
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pBot = [sx * (L.bodyW * 0.485), L.bodyBotY + 0.018 * S, sz * (L.bodyD * 0.485)];
        const pTop = [sx * (L.topW * 0.485), L.bodyTopY - 0.012 * S, sz * (L.topD * 0.485)];
        makeStrutBetween(
          `grater_corner_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          pBot, pTop, [0.015 * S, 0.013 * S], matRubber,
          { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }

    const sideGripGeo = makeRoundedBox(0.026 * S, 0.048 * S, L.topD * 0.62, 0.010 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      const grip = makeMesh(`grater_side_grip_${sx > 0 ? 'l' : 'r'}`, sideGripGeo, matAccent);
      grip.position.set(sx * (L.topW * 0.525), L.bodyTopY + L.collarH * 0.42, 0);
      animGroup.add(grip);
    }
    sideGripGeo.dispose();
  }

  // 7. Rolled Top Shoulder Collar, Crown Pad & Ergonomic Arched Handle
  const topCollarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.topW * 1.05, L.collarH, L.topD * 1.05, 0.018 * S, 2, 2.6)
  );
  const topCollar = markNamedPart(makeMesh('grater_top_collar', topCollarGeo, matSteel));
  topCollar.position.set(0, L.bodyTopY + L.collarH * 0.42, 0);
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  const crownPadGeo = makeRoundedBox(L.topW * 0.78, 0.018 * S, L.topD * 0.72, 0.008 * S, 2, 2.5);
  const crownPad = makeMesh('grater_top_crown_pad', crownPadGeo, matRubber);
  crownPad.position.set(0, L.bodyTopY + L.collarH * 0.88, 0);
  animGroup.add(crownPad);
  crownPadGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(0.052 * S, 0.007 * S, 8, 20);
  const glowRing = makeMesh('grater_top_accent_ring', glowRingGeo, matGlow, false);
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.bodyTopY + L.collarH * 0.96, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const handleSpanX = L.topW * 0.36;
  const handleBaseY = L.bodyTopY + L.collarH * 0.72;
  const handlePts = [
    [-handleSpanX, handleBaseY, 0],
    [-handleSpanX * 1.02, handleBaseY + L.handleH * 0.58, 0],
    [-handleSpanX * 0.55, handleBaseY + L.handleH * 0.98, 0],
    [0, handleBaseY + L.handleH * 1.04, 0],
    [handleSpanX * 0.55, handleBaseY + L.handleH * 0.98, 0],
    [handleSpanX * 1.02, handleBaseY + L.handleH * 0.58, 0],
    [handleSpanX, handleBaseY, 0]
  ];
  const handleRadii = [0.024 * S, 0.028 * S, 0.032 * S, 0.034 * S, 0.032 * S, 0.028 * S, 0.024 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 20, 10, {
    profile: 'strap',
    aspect: 1.65,
    widthHint: [0, 0, 1]
  });
  const handleMesh = markNamedPart(makeMesh('grater_handle_arch', handleGeo, matRubber));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const handleAccentGeo = makeRoundedBox(handleSpanX * 0.92, 0.016 * S, 0.052 * S, 0.007 * S, 2, 2.5);
  const handleAccent = makeMesh('grater_handle_top_inlay', handleAccentGeo, matAccent);
  handleAccent.position.set(0, handleBaseY + L.handleH * 1.05 + 0.014 * S, 0);
  animGroup.add(handleAccent);
  handleAccentGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.092 * S, 0.012 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const ferrule = markNamedPart(makeMesh(`handle_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matSteel));
    ferrule.position.set(sx * handleSpanX, handleBaseY + 0.016 * S, 0);
    animGroup.add(ferrule);

    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`handle_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
      rivet.position.set(sx * handleSpanX, handleBaseY + 0.018 * S, sz * 0.044 * S);
      animGroup.add(rivet);
    }
  }
  ferruleGeo.dispose();
  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, handleBaseY + L.handleH + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.footH + (hasCatchContainer ? L.catchH * 0.5 : 0.08 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_grater_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}