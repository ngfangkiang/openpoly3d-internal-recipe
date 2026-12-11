// Asset: cheese_grater_box | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Culinary Box Grater with Catch Tray & Cheese Wedge
// 4-sided tapered stainless tower, ergonomic top handle, snap-on measurement catch tray, and sculpted cheddar garnish.

export const meta = {
  id: 'cheese_grater_box',
  name: 'Cheese Grater Box',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_tool', 'customizable_colorway'],
  sceneTags: ['kitchen', 'culinary', 'food', 'cheese', 'grater', 'utensil', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip/pickup anchor for culinary tool handling and inventory display'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_steel',
      options: ['classic_steel', 'retro_mint', 'copper_artisan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasCheeseGarnish: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCatchTray: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Steel Grater',
      values: { colorway: 'classic_steel', accentColor: '', towerHeight: 0.30, hasCheeseGarnish: true, hasCatchTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Grater',
      values: { colorway: 'retro_mint', accentColor: '', towerHeight: 0.24, hasCheeseGarnish: false, hasCatchTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Artisan Copper Chef Grater',
      values: { colorway: 'copper_artisan', accentColor: '', towerHeight: 0.38, hasCheeseGarnish: true, hasCatchTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Kitchen Night',
      values: { colorway: 'classic_steel', accentColor: '#FF9E2C', towerHeight: 0.32, hasCheeseGarnish: true, hasCatchTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Base Mint with Cheese',
      values: { colorway: 'retro_mint', accentColor: '#00E5FF', towerHeight: 0.30, hasCheeseGarnish: true, hasCatchTray: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_cutting_board',
    'aged_cheddar_wheel',
    'stainless_chef_knife',
    'ceramic_butter_dish'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_steel', 'retro_mint', 'copper_artisan'], 'classic_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 0.24, 0.38, 0.30);
  const hasCheeseGarnish = options.hasCheeseGarnish !== undefined ? Boolean(options.hasCheeseGarnish) : true;
  const hasCatchTray = options.hasCatchTray !== undefined ? Boolean(options.hasCatchTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, towerHeight, hasCheeseGarnish, hasCatchTray, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_steel:  { body: '#C4CDD6', hardware: '#D4A24C', handle: '#825232', rubber: '#323842', cheese: '#F5B83D', rind: '#C97A2B', trayTint: '#DFF2FA', glow: '#FF9E2C' },
    retro_mint:     { body: '#CCD5DD', hardware: '#DCE4EC', handle: '#56B49E', rubber: '#E6DCC8', cheese: '#F2AE30', rind: '#C87D28', trayTint: '#D8F5EE', glow: '#00E5FF' },
    copper_artisan: { body: '#C77B4C', hardware: '#E2B44F', handle: '#54341F', rubber: '#353A44', cheese: '#F2CF78', rind: '#B87A35', trayTint: '#F5E7D6', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const towerTaper = 0.72;
  const towerW = 0.165 * S;
  const towerD = 0.135 * S;
  const towerH = towerHeight * S;
  const topW = towerW * towerTaper;
  const topD = towerD * towerTaper;
  const footH = 0.014 * S;
  const trayH = hasCatchTray ? 0.072 * S : 0;
  const collarH = 0.022 * S;
  const towerBotY = footH + trayH + collarH * 0.65;
  const towerTopY = towerBotY + towerH;
  const crownH = 0.020 * S;
  const handleRise = 0.068 * S;
  const handleSpan = topW * 0.78;
  const rHandle = 0.017 * S;
  const tiltZ = Math.atan2((towerD - topD) * 0.5, towerH);
  const tiltX = Math.atan2((towerW - topW) * 0.5, towerH);

  const L = strictLayout({
    S, towerTaper, towerW, towerD, towerH, topW, topD,
    footH, trayH, collarH, towerBotY, towerTopY, crownH,
    handleRise, handleSpan, rHandle, tiltZ, tiltX,
    hasCatchTray, hasCheeseGarnish
  });

  const matBody = makeMat('mat_grater_steel', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matHardware = makeMat('mat_grater_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHandle = makeMat('mat_grater_handle', 'wood_natural', {
    color: pal.handle, roughness: colorway === 'retro_mint' ? 0.42 : 0.72, metalness: 0.03,
    microKind: colorway === 'retro_mint' ? 'panel_lines' : 'wood'
  });
  const matRubber = makeMat('mat_grater_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matTrayGlass = makeMat('mat_grater_tray_glass', 'glass_clear', {
    color: pal.trayTint, roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
  });
  const matCheese = makeMat('mat_cheese_body', 'organic_skin', {
    color: pal.cheese, roughness: 0.44, metalness: 0.02
  });
  const matRind = makeMat('mat_cheese_rind', 'organic_skin', {
    color: pal.rind, roughness: 0.76, metalness: 0.02
  });
  const matBadgeGlow = makeMat('mat_grater_badge_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_grater_steel) matByName.mat_grater_steel.color.set(p.body);
    if (matByName.mat_grater_hardware) matByName.mat_grater_hardware.color.set(p.hardware);
    if (matByName.mat_grater_handle) matByName.mat_grater_handle.color.set(p.handle);
    if (matByName.mat_grater_rubber) matByName.mat_grater_rubber.color.set(p.rubber);
    if (matByName.mat_grater_tray_glass) matByName.mat_grater_tray_glass.color.set(p.trayTint);
    if (matByName.mat_cheese_body) matByName.mat_cheese_body.color.set(p.cheese);
    if (matByName.mat_cheese_rind) matByName.mat_cheese_rind.color.set(p.rind);
    if (matByName.mat_grater_badge_glow) {
      matByName.mat_grater_badge_glow.color.set(gHex);
      setDayEmissive(matByName.mat_grater_badge_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_grater_badge_glow, gHex, 1.35);
    }
  });

  // 1. Base Foot & Optional Snap-On Catch Tray
  const footW = L.towerW + (L.hasCatchTray ? 0.024 * S : 0.016 * S);
  const footD = L.towerD + (L.hasCatchTray ? 0.024 * S : 0.016 * S);
  const footGeo = makeRoundedBox(footW, L.footH, footD, 0.006 * S, 2, 2.35);
  const footMesh = markNamedPart(makeMesh('grater_rubber_foot', footGeo, matRubber));
  footMesh.position.set(0, L.footH * 0.5, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  if (L.hasCatchTray) {
    const trayW = L.towerW + 0.016 * S;
    const trayD = L.towerD + 0.016 * S;
    const trayGeo = makeRoundedBox(trayW, L.trayH + 0.008 * S, trayD, 0.010 * S, 2, 2.35);
    const trayMesh = markNamedPart(makeMesh('grater_catch_tray', trayGeo, matTrayGlass, false));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW + 0.008 * S, 0.012 * S, trayD + 0.008 * S, 0.005 * S, 2, 2.4));
    const trayRim = makeMesh('grater_tray_rim', trayRimGeo, matRubber);
    trayRim.position.set(0, L.footH + L.trayH, 0);
    animGroup.add(trayRim);
    trayRimGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.036 * S, 0.004 * S, 1, 2.4));
    const latch = makeMesh('grater_tray_latch', latchGeo, matHardware);
    latch.position.set(trayW * 0.5 + 0.004 * S, L.footH + L.trayH * 0.72, 0);
    animGroup.add(latch);
    latchGeo.dispose();

    const matMeasureDecal = makeCanvasDecal('mat_grater_measure_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(42, 52, 64, 0.85)';
      ctx2d.fillStyle = 'rgba(42, 52, 64, 0.90)';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.16, h * 0.25); ctx2d.lineTo(w * 0.44, h * 0.25);
      ctx2d.moveTo(w * 0.16, h * 0.52); ctx2d.lineTo(w * 0.36, h * 0.52);
      ctx2d.moveTo(w * 0.16, h * 0.78); ctx2d.lineTo(w * 0.44, h * 0.78);
      ctx2d.stroke();
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('1 CUP', w * 0.50, h * 0.25, w * 0.44);
      ctx2d.fillText('1/2', w * 0.50, h * 0.78, w * 0.44);
    }, { width: 256, height: 128, roughness: 0.35, metalness: 0.10 });
    mountSurfaceDecal('grater_measure_scale', trayMesh, matMeasureDecal, [trayW * 0.62, L.trayH * 0.70], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    if (L.hasCheeseGarnish) {
      const shredGeo = makeSmoothBlob(L.towerW * 0.32, {
        wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.6, scaleX: 1.15, scaleY: 0.46, scaleZ: 0.88, seed: 19
      });
      const shredMesh = markNamedPart(makeMesh('grater_tray_shreds', shredGeo, matCheese));
      shredMesh.position.set(0, L.footH + 0.022 * S, 0);
      animGroup.add(shredMesh);
      shredGeo.dispose();
    }
  }

  // 2. Bottom Rolled Collar & Tapered 4-Sided Box Tower
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.012 * S, L.collarH, L.towerD + 0.012 * S, 0.007 * S, 2, 2.35));
  const collarMesh = markNamedPart(makeMesh('grater_bottom_collar', collarGeo, matBody));
  collarMesh.position.set(0, L.footH + L.trayH + L.collarH * 0.5, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.014 * S, {
    segments: 2, smoothness: 2.35, taper: L.towerTaper, taperAnchor: 'bottom'
  }));
  const towerMesh = markNamedPart(makeMesh('grater_tower_body', towerGeo, matBody));
  towerMesh.position.set(0, L.towerBotY + L.towerH * 0.5, 0);
  animGroup.add(towerMesh);
  towerGeo.dispose();

  const evalHalfDAtU = (u) => L.towerD * 0.5 * (1 - (1 - L.towerTaper) * u);
  const evalHalfWAtU = (u) => L.towerW * 0.5 * (1 - (1 - L.towerTaper) * u);

  // 3. Four Distinct Grating Surface Decals (Coarse +Z, Medium -Z, Slicer +X, Fine Zester -X)
  const matCoarseDecal = makeCanvasDecal('mat_grater_coarse_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cols = 4, rows = 5;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = w * (0.18 + (c + (r % 2) * 0.35) * (0.64 / cols));
        const cy = h * (0.14 + r * (0.74 / (rows - 1)));
        ctx2d.fillStyle = '#252B33';
        ctx2d.beginPath();
        ctx2d.ellipse(cx, cy, 13, 18, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#EEF4F9';
        ctx2d.lineWidth = 3.5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - 3, 13, Math.PI * 1.1, Math.PI * 1.9);
        ctx2d.stroke();
      }
    }
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.45 });

  mountSurfaceDecal('grater_face_coarse_decal', towerMesh, matCoarseDecal, [L.topW * 0.84, L.towerH * 0.68], {
    face: '+z',
    offsetUV: [0, -0.018 * S],
    surfaceOffset: 0.0038 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matMediumDecal = makeCanvasDecal('mat_grater_medium_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cols = 6, rows = 7;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = w * (0.14 + (c + (r % 2) * 0.35) * (0.70 / cols));
        const cy = h * (0.12 + r * (0.76 / (rows - 1)));
        ctx2d.fillStyle = '#262C34';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E8F0F6';
        ctx2d.lineWidth = 2.5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - 1.5, 8, Math.PI * 1.15, Math.PI * 1.85);
        ctx2d.stroke();
      }
    }
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.45 });

  mountSurfaceDecal('grater_face_medium_decal', towerMesh, matMediumDecal, [L.topW * 0.82, L.towerH * 0.72], {
    face: '-z',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0038 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matSlicerDecal = makeCanvasDecal('mat_grater_slicer_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    for (const sy of [0.28, 0.54, 0.78]) {
      ctx2d.fillStyle = '#222830';
      ctx2d.beginPath();
      ctx2d.roundRect(w * 0.14, h * sy - 11, w * 0.72, 22, 10);
      ctx2d.fill();
      ctx2d.strokeStyle = '#F2F7FB';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.18, h * sy - 9);
      ctx2d.lineTo(w * 0.82, h * sy - 9);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.48 });

  mountSurfaceDecal('grater_face_slicer_decal', towerMesh, matSlicerDecal, [L.topD * 0.80, L.towerH * 0.70], {
    face: '+x',
    offsetUV: [0, -0.006 * S],
    surfaceOffset: 0.0038 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matZesterDecal = makeCanvasDecal('mat_grater_zester_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cols = 7, rows = 9;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = w * (0.14 + c * (0.72 / (cols - 1)));
        const cy = h * (0.10 + r * (0.80 / (rows - 1)));
        ctx2d.fillStyle = '#2B323B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 4.5, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.fillRect(cx - 2, cy - 5, 4, 2.5);
      }
    }
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.44 });

  mountSurfaceDecal('grater_face_zester_decal', towerMesh, matZesterDecal, [L.topD * 0.80, L.towerH * 0.72], {
    face: '-x',
    offsetUV: [0, -0.006 * S],
    surfaceOffset: 0.0038 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Sculpted 3D Relief Teeth, Slicer Blades & Corner Reinforcement Ribs
  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.4));
  for (const [rIdx, uRow] of [[1, 0.24], [2, 0.44], [3, 0.64]]) {
    const yRow = L.towerBotY + L.towerH * uRow;
    const zSurf = evalHalfDAtU(uRow);
    const rowSpan = L.topW * 0.62;
    for (const [cIdx, xFrac] of [[1, -0.5], [2, 0], [3, 0.5]]) {
      const toothF = makeMesh(`grater_coarse_tooth_${rIdx}_${cIdx}`, toothGeo, matBody);
      toothF.position.set(xFrac * rowSpan, yRow, zSurf + 0.002 * S);
      toothF.rotation.x = -L.tiltZ - 0.16;
      animGroup.add(toothF);
    }
    const barB = makeMesh(`grater_medium_rib_${rIdx}`, toothGeo, matBody);
    barB.scale.set(2.4, 0.65, 0.80);
    barB.position.set(0, yRow, -zSurf - 0.001 * S);
    barB.rotation.x = L.tiltZ + 0.12;
    animGroup.add(barB);
  }
  toothGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.012 * S, L.topD * 0.68, 0.003 * S, 1, 2.5));
  for (const [bIdx, uRow] of [[1, 0.32], [2, 0.56]]) {
    const blade = makeMesh(`grater_slicer_blade_${bIdx}`, bladeGeo, matHardware);
    blade.position.set(evalHalfWAtU(uRow) + 0.002 * S, L.towerBotY + L.towerH * uRow, 0);
    blade.rotation.z = L.tiltX + 0.18;
    animGroup.add(blade);
  }
  bladeGeo.dispose();

  const zesterBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.towerH * 0.62, 0.010 * S, 0.003 * S, 1, 2.4));
  for (const [zIdx, zSide] of [[1, -1], [2, 1]]) {
    const bar = makeMesh(`grater_zester_rail_${zIdx}`, zesterBarGeo, matBody);
    bar.position.set(-evalHalfWAtU(0.48) - 0.001 * S, L.towerBotY + L.towerH * 0.48, zSide * L.topD * 0.42);
    bar.rotation.z = -L.tiltX;
    animGroup.add(bar);
  }
  zesterBarGeo.dispose();

  // Front Culinary Emblem Badge + Localized Night Glow Indicator
  const badgeU = 0.86;
  const badgeY = L.towerBotY + L.towerH * badgeU;
  const badgeZ = evalHalfDAtU(badgeU);
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.4));
  const badgeMesh = markNamedPart(makeMesh('grater_brand_badge', badgeGeo, matHardware));
  badgeMesh.position.set(0, badgeY, badgeZ + 0.002 * S);
  badgeMesh.rotation.x = -L.tiltZ;
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const badgeGemGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const badgeGem = makeMesh('grater_badge_glow', badgeGemGeo, matBadgeGlow, false);
  badgeGem.position.set(0, badgeY, badgeZ + 0.009 * S);
  animGroup.add(badgeGem);
  badgeGemGeo.dispose();

  // 5. Top Crown Rim, Inset Deck & Ergonomic Arch Handle
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW + 0.016 * S, L.crownH, L.topD + 0.016 * S, 0.007 * S, 2, 2.35));
  const crownMesh = markNamedPart(makeMesh('grater_top_crown', crownGeo, matBody));
  crownMesh.position.set(0, L.towerTopY + L.crownH * 0.35, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const deckGeo = makeRoundedBox(L.topW - 0.012 * S, 0.008 * S, L.topD - 0.012 * S, 0.003 * S, 1, 2.3);
  const deckMesh = makeMesh('grater_top_deck', deckGeo, matHardware);
  deckMesh.position.set(0, L.towerTopY + L.crownH * 0.85, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const handleY = L.towerTopY + L.crownH * 0.85 + L.handleRise;
  const halfSpan = L.handleSpan * 0.5;
  const gripHalfLen = halfSpan * 0.82;
  const rRivet = 0.0055 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [sIdx, sx] of [[1, -1], [2, 1]]) {
    const bracketPts = [
      [sx * halfSpan, L.towerTopY + L.crownH * 0.45, 0],
      [sx * (halfSpan + 0.006 * S), L.towerTopY + L.crownH + L.handleRise * 0.48, 0],
      [sx * (halfSpan - 0.004 * S), handleY - 0.004 * S, 0],
      [sx * gripHalfLen, handleY, 0]
    ];
    const bracketGeo = makeTaperedTube(bracketPts, 0.0075 * S, 10, 6, { profile: 'strap', aspect: 1.45 });
    const bracket = makeMesh(`grater_handle_bracket_${sIdx}`, bracketGeo, matHardware);
    animGroup.add(bracket);
    bracketGeo.dispose();

    for (const [rvIdx, rz] of [[1, -0.012 * S], [2, 0.012 * S]]) {
      const rivet = makeMesh(`grater_crown_rivet_${sIdx}_${rvIdx}`, rivetGeo, matHardware);
      rivet.position.set(sx * halfSpan, L.towerTopY + L.crownH * 0.88, rz);
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -gripHalfLen],
    [L.rHandle * 0.78, -gripHalfLen],
    [L.rHandle * 0.94, -gripHalfLen * 0.55],
    [L.rHandle * 1.12, 0],
    [L.rHandle * 0.94, gripHalfLen * 0.55],
    [L.rHandle * 0.78, gripHalfLen],
    [0, gripHalfLen]
  ], 16);
  const gripMesh = markNamedPart(makeMesh('grater_handle_grip', gripGeo, matHandle));
  gripMesh.rotation.z = -Math.PI * 0.5;
  gripMesh.position.set(0, handleY, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rHandle * 0.92, 0], [L.rHandle * 0.92, 0.014 * S], [L.rHandle * 0.76, 0.016 * S], [0, 0.016 * S]
  ], 12));
  for (const [fIdx, sx] of [[1, -1], [2, 1]]) {
    const fer = makeMesh(`grater_handle_ferrule_${fIdx}`, ferruleGeo, matHardware);
    fer.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    fer.position.set(sx * (gripHalfLen - 0.008 * S), handleY, 0);
    animGroup.add(fer);
  }
  ferruleGeo.dispose();

  // 6. Optional Sculpted Cheese Wedge + Grated Cheese Curls (Asymmetric Culinary Storytelling)
  if (L.hasCheeseGarnish) {
    const wedgeLen = 0.115 * S;
    const wedgeW = 0.072 * S;
    const wedgeH = 0.068 * S;
    const wedgeX = footW * 0.5 + wedgeW * 0.55 + 0.024 * S;
    const wedgeZ = 0.022 * S;

    const wedgeGeo = makeBeveledExtrude(
      [
        [-wedgeW * 0.5, -wedgeLen * 0.5],
        [wedgeW * 0.5, -wedgeLen * 0.36],
        [0, wedgeLen * 0.52]
      ],
      wedgeH, 0.007 * S,
      { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 }
    );
    const wedgeMesh = markNamedPart(makeMesh('cheese_wedge_body', wedgeGeo, matCheese));
    wedgeMesh.position.set(wedgeX, wedgeH * 0.5, wedgeZ);
    wedgeMesh.rotation.y = -0.38;
    animGroup.add(wedgeMesh);
    wedgeGeo.dispose();

    const rindGeo = makeRoundedBox(wedgeW * 0.96, wedgeH * 0.92, 0.012 * S, 0.004 * S, 1, 2.3);
    const rindMesh = makeMesh('cheese_wedge_rind', rindGeo, matRind);
    rindMesh.position.set(wedgeX + Math.sin(-0.38) * (-wedgeLen * 0.44), wedgeH * 0.5, wedgeZ + Math.cos(-0.38) * (-wedgeLen * 0.44));
    rindMesh.rotation.y = -0.38 - 0.14;
    animGroup.add(rindMesh);
    rindGeo.dispose();

    const rHole = 0.009 * S;
    const holeGeo = new THREE.SphereGeometry(rHole, 8, 6);
    for (const [hIdx, hx, hy, hz, hs] of [
      [1, -0.018, 0.036, 0.008, 1.0],
      [2, 0.012, 0.024, -0.012, 0.85],
      [3, -0.006, 0.052, -0.008, 0.72]
    ]) {
      const hole = makeMesh(`cheese_swiss_eye_${hIdx}`, holeGeo, matRind);
      hole.position.set(wedgeX + hx * S, hy * S, wedgeZ + hz * S);
      hole.scale.setScalar(hs);
      animGroup.add(hole);
    }
    holeGeo.dispose();

    for (const [cIdx, cx, cz, yaw] of [
      [1, -0.036 * S, footD * 0.5 + 0.028 * S, 0.4],
      [2, 0.010 * S, footD * 0.5 + 0.040 * S, -0.6],
      [3, 0.044 * S, footD * 0.5 + 0.024 * S, 1.1]
    ]) {
      const curlPts = [
        [-0.016 * S, 0.006 * S, -0.004 * S],
        [0, 0.009 * S, 0.005 * S],
        [0.016 * S, 0.006 * S, -0.003 * S]
      ];
      const curlGeo = makeTaperedTube(curlPts, [0.003 * S, 0.0045 * S, 0.003 * S], 6, 5, { profile: 'ribbon', aspect: 0.45 });
      const curl = makeMesh(`cheese_grated_curl_${cIdx}`, curlGeo, matCheese);
      curl.position.set(cx, 0, cz);
      curl.rotation.y = yaw;
      animGroup.add(curl);
      curlGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.towerBotY + L.towerH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_grater_box',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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