// Asset: extendable_piston | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Two-stage telescopic hydraulic piston with zeroed prismatic slide pivots, articulated control lever, and recessed hazard decals.
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'extendable_piston',
  name: 'Extendable Hydraulic Piston',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'prismatic_actuator', 'kinetic_trigger', 'customizable_colorway'],
  sceneTags: ['piston', 'hydraulic', 'actuator', 'trigger', 'mechanism', 'industrial', 'puzzle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the extendable pusher plate for lifting crates, props, or pickups',
    pipe_inlet: 'Rear hydraulic manifold inlet port for connecting pressurized hoses or pipes',
    vfx_exhaust: 'Side pressure-relief valve nozzle for steam puffs or energy discharge VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'factory_crimson', 'arcane_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pistonWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.54,
      max: 0.94,
      step: 0.04
    },
    hasSideManifold: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extendAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Hydraulic Piston',
      values: { colorway: 'hazard_yellow', accentColor: '', pistonWidth: 0.72, hasSideManifold: true, extendAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Retracted Ram',
      values: { colorway: 'factory_crimson', accentColor: '', pistonWidth: 0.56, hasSideManifold: false, extendAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Full-Stroke Heavy Lifter',
      values: { colorway: 'hazard_yellow', accentColor: '', pistonWidth: 0.90, hasSideManifold: true, extendAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Overcharged Arcane Piston',
      values: { colorway: 'arcane_brass', accentColor: '#00E5FF', pistonWidth: 0.76, hasSideManifold: true, extendAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Standalone Bumper',
      values: { colorway: 'arcane_brass', accentColor: '#FF9E2C', pistonWidth: 0.84, hasSideManifold: false, extendAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'heavy_pressure_plate',
    'wall_toggle_lever',
    'hydraulic_pipe_junction',
    'reinforced_spring_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'factory_crimson', 'arcane_brass'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pistonWidth = clamp(options.pistonWidth, 0.54, 0.94, 0.72);
  const hasSideManifold = options.hasSideManifold !== undefined ? Boolean(options.hasSideManifold) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pistonWidth, hasSideManifold, extendAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    hazard_yellow:   { body: '#E0A328', frame: '#3A414A', brass: '#D4A24C', chrome: '#CBD6E2', rubber: '#2B3038', glow: '#00E5FF', grip: '#C93B4B' },
    factory_crimson: { body: '#C93B4B', frame: '#343B46', brass: '#C4964A', chrome: '#C5D1DD', rubber: '#262B33', glow: '#FF9E2C', grip: '#E0A328' },
    arcane_brass:    { body: '#465B7A', frame: '#2E3543', brass: '#E2B44C', chrome: '#D6C8A8', rubber: '#332C28', glow: '#00E5FF', grip: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = pistonWidth * S;
  const baseD = pistonWidth * S;
  const plinthH = 0.13 * S;
  const barrelH = 0.48 * S;
  const barrelTopY = plinthH + barrelH;
  const rBarrel = baseW * 0.30;
  const rMidRod = rBarrel * 0.62;
  const rInnerRod = rBarrel * 0.40;
  const collarH = 0.068 * S;
  const maxStroke = 0.56 * S;
  const midStroke = maxStroke * 0.5;
  const headH = 0.11 * S;
  const headW = baseW * 0.94;
  const headD = baseD * 0.94;
  const ramBaseY = barrelTopY + collarH * 0.65;
  const headTopLocalY = 0.055 * S + headH;
  const rearPortY = plinthH + barrelH * 0.42;
  const rearPortZ = -(baseD * 0.44 + 0.065 * S);
  const rGauge = 0.072 * S;
  const rBolt = 0.022 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.42);

  const L = strictLayout({
    S, baseW, baseD, plinthH, barrelH, barrelTopY, rBarrel, rMidRod, rInnerRod,
    collarH, maxStroke, midStroke, headH, headW, headD, ramBaseY, headTopLocalY,
    rearPortY, rearPortZ, rGauge, rBolt, smoothVal, hasSideManifold
  });

  const matBody = makeMat('mat_piston_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_piston_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.62, metalness: 0.38, hdrMetalness: 0.72,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_piston_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_piston_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_piston_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_piston_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.42, metalness: 0.08
  });
  const matGlow = makeMat('mat_piston_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  const matFrontDecal = makeCanvasDecal('mat_piston_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let i = -h; i < w + h; i += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 14, 0);
      ctx2d.lineTo(i + 14 - 16, 20);
      ctx2d.lineTo(i - 16, 20);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#9BA7B6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HYD-01', w * 0.5, h * 0.62, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });

  const matTopDecal = makeCanvasDecal('mat_piston_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0A328';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#CBD6E2';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E0A328';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.32);
    ctx2d.lineTo(w * 0.64, h * 0.56);
    ctx2d.lineTo(w * 0.36, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#EEF3F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIFT', w * 0.5, h * 0.67, w - 64);
  }, { width: 256, height: 256, roughness: 0.58, metalness: 0.08 });

  const matGaugeDecal = makeCanvasDecal('mat_piston_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#F3EFE4';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2F3640';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D94040';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -0.55, 0.45);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#262C34';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 7; i++) {
      const a = -2.4 + (i / 6) * 2.9;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.62, cy + Math.sin(a) * rad * 0.62);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2F3640';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.12,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE8B0', nightEmissiveIntensity: 0.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_piston_body) matByName.mat_piston_body.color.set(p.body);
    if (matByName.mat_piston_frame) matByName.mat_piston_frame.color.set(p.frame);
    if (matByName.mat_piston_brass) matByName.mat_piston_brass.color.set(p.brass);
    if (matByName.mat_piston_chrome) matByName.mat_piston_chrome.color.set(p.chrome);
    if (matByName.mat_piston_rubber) matByName.mat_piston_rubber.color.set(p.rubber);
    if (matByName.mat_piston_grip) matByName.mat_piston_grip.color.set(p.grip);
    if (matByName.mat_piston_glow) {
      matByName.mat_piston_glow.color.set(gHex);
      setDayEmissive(matByName.mat_piston_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_piston_glow, gHex, 1.4);
    }
    if (matByName.mat_piston_gauge_decal) {
      setDayEmissive(matByName.mat_piston_gauge_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_piston_gauge_decal, '#FFE8B0', 0.45);
    }
  });

  // --- 1. Base Plinth & Anchors ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.024 * S, 2, L.smoothVal, 0.93));
  const plinthMesh = markNamedPart(makeMesh('piston_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const lowerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.84, 0.042 * S, L.baseD * 0.84, 0.014 * S, 2, L.smoothVal));
  const lowerPlate = makeMesh('piston_lower_flange', lowerPlateGeo, matBody);
  lowerPlate.position.set(0, L.plinthH + 0.015 * S, 0);
  animGroup.add(lowerPlate);
  lowerPlateGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.056 * S, 0.14 * S, 0.014 * S, 1, 2.5));
  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.028 * S, 6)));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.5 - 0.052 * S);
      const fz = sz * (L.baseD * 0.5 - 0.052 * S);
      const foot = makeMesh(`piston_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0.028 * S, fz);
      animGroup.add(foot);

      const bolt = makeMesh(`piston_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.36), L.plinthH + 0.042 * S, sz * (L.baseD * 0.36));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  // --- 2. Main Hydraulic Cylinder Barrel & Upper Flange ---
  const segRad = lodSeg(20, 14);
  const barrelProfile = [
    [0, -0.02 * S],
    [L.rBarrel * 1.12, -0.02 * S],
    [L.rBarrel * 1.12, 0.05 * S],
    [L.rBarrel * 1.02, 0.075 * S],
    [L.rBarrel * 1.02, L.barrelH * 0.24],
    [L.rBarrel * 1.08, L.barrelH * 0.27],
    [L.rBarrel * 1.08, L.barrelH * 0.34],
    [L.rBarrel * 1.01, L.barrelH * 0.37],
    [L.rBarrel * 1.01, L.barrelH * 0.62],
    [L.rBarrel * 1.08, L.barrelH * 0.65],
    [L.rBarrel * 1.08, L.barrelH * 0.72],
    [L.rBarrel * 1.01, L.barrelH * 0.75],
    [L.rBarrel * 1.01, L.barrelH * 0.90],
    [L.rBarrel * 1.14, L.barrelH * 0.93],
    [L.rBarrel * 1.14, L.barrelH],
    [0, L.barrelH]
  ];
  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, segRad));
  const barrelMesh = markNamedPart(makeMesh('piston_barrel', barrelGeo, matBody));
  barrelMesh.position.set(0, L.plinthH, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  const upperFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.76, 0.048 * S, L.baseD * 0.76, 0.015 * S, 2, L.smoothVal));
  const upperFlange = markNamedPart(makeMesh('piston_upper_flange', upperFlangeGeo, matFrame));
  upperFlange.position.set(0, L.barrelTopY - 0.016 * S, 0);
  animGroup.add(upperFlange);
  upperFlangeGeo.dispose();

  const glandProfile = [
    [0, -0.015 * S],
    [L.rMidRod * 1.38, -0.015 * S],
    [L.rMidRod * 1.38, L.collarH * 0.45],
    [L.rMidRod * 1.24, L.collarH * 0.78],
    [L.rMidRod * 1.16, L.collarH],
    [0, L.collarH]
  ];
  const glandGeo = bakeConvexEdgeHighlight(makeLatheProfile(glandProfile, segRad));
  const glandMesh = markNamedPart(makeMesh('piston_gland_collar', glandGeo, matBrass));
  glandMesh.position.set(0, L.barrelTopY + 0.004 * S, 0);
  animGroup.add(glandMesh);
  glandGeo.dispose();

  const nutGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBolt * 1.05, L.rBolt * 1.05, 0.032 * S, 6)));
  for (const [idx, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
    const tx = sx * (L.baseW * 0.31);
    const tz = sz * (L.baseD * 0.31);
    makeStrutBetween(
      `piston_tierod_${idx}`,
      [tx, L.plinthH + 0.02 * S, tz],
      [tx, L.barrelTopY - 0.01 * S, tz],
      0.016 * S,
      matChrome,
      { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    );
    const topNut = makeMesh(`piston_tierod_nut_${idx}`, nutGeo, matBrass);
    topNut.position.set(tx, L.barrelTopY + 0.018 * S, tz);
    animGroup.add(topNut);
  }
  nutGeo.dispose();

  // --- 3. Front Recessed Control Panel, Decal & Status LED ---
  const frontPanelW = L.baseW * 0.48;
  const frontPanelH = L.barrelH * 0.48;
  const frontPanelD = 0.056 * S;
  const frontPanelZ = L.rBarrel + 0.016 * S;
  const frontPanelGeo = makeRecessedPanel(frontPanelW, frontPanelH, frontPanelD, 0.022 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
  const frontPanel = markNamedPart(makeMesh('piston_front_panel', frontPanelGeo, matFrame));
  frontPanel.position.set(0, L.plinthH + L.barrelH * 0.50, frontPanelZ);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  mountSurfaceDecal('piston_front_decal', frontPanel, matFrontDecal, [frontPanelW * 0.78, frontPanelH * 0.52], {
    face: '+z',
    offsetUV: [0, -0.024 * S],
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledGeo = makeRoundedBox(frontPanelW * 0.56, 0.026 * S, 0.018 * S, 0.006 * S, 1, 2.2);
  const statusLed = markNamedPart(makeMesh('piston_status_led', ledGeo, matGlow, false));
  statusLed.position.set(0, L.plinthH + L.barrelH * 0.64, frontPanelZ + frontPanelD * 0.5 - 0.010 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // --- 4. Rear Hydraulic Accumulator & Pipe Port (Back 3/4 Detail) ---
  const rearBlockW = L.baseW * 0.46;
  const rearBlockH = L.barrelH * 0.54;
  const rearBlockD = 0.11 * S;
  const rearBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearBlockW, rearBlockH, rearBlockD, 0.016 * S, 2, L.smoothVal));
  const rearBlock = markNamedPart(makeMesh('piston_rear_manifold', rearBlockGeo, matFrame));
  rearBlock.position.set(0, L.plinthH + L.barrelH * 0.46, -(L.rBarrel + rearBlockD * 0.32));
  animGroup.add(rearBlock);
  rearBlockGeo.dispose();

  const portProfile = [
    [0, 0],
    [0.044 * S, 0],
    [0.044 * S, 0.026 * S],
    [0.032 * S, 0.034 * S],
    [0.032 * S, 0.058 * S],
    [0.038 * S, 0.064 * S],
    [0.038 * S, 0.078 * S],
    [0, 0.078 * S]
  ];
  const portGeo = bakeConvexEdgeHighlight(makeLatheProfile(portProfile, 14));
  const rearPort = markNamedPart(makeMesh('piston_rear_port', portGeo, matBrass));
  rearPort.rotation.x = -Math.PI * 0.5;
  rearPort.position.set(0, L.rearPortY, -(L.rBarrel + rearBlockD * 0.68));
  animGroup.add(rearPort);
  portGeo.dispose();

  const ventNozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.026 * S, 0.048 * S],
    [0.034 * S, 0.064 * S],
    [0, 0.064 * S]
  ], 12));
  const ventNozzle = makeMesh('piston_relief_valve', ventNozzleGeo, matBrass);
  ventNozzle.rotation.z = Math.PI * 0.5;
  ventNozzle.position.set(-(L.rBarrel + 0.008 * S), L.plinthH + L.barrelH * 0.72, -0.04 * S);
  animGroup.add(ventNozzle);
  ventNozzleGeo.dispose();

  // --- 5. Articulated Side Control Lever (Zeroed Hinge Pivot) ---
  const valveBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.14 * S, 0.12 * S, 0.014 * S, 1, 2.4));
  const valveBox = makeMesh('piston_valve_box', valveBoxGeo, matFrame);
  valveBox.position.set(-(L.rBarrel + 0.032 * S), L.plinthH + L.barrelH * 0.36, 0.02 * S);
  animGroup.add(valveBox);
  valveBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.rBarrel + 0.074 * S), L.plinthH + L.barrelH * 0.36, 0.02 * S], {
    role: 'control_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: extendAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(extendAmount - 0.5) * 1.15, 0, 0] });

  const leverHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [0.034 * S, -0.018 * S],
    [0.030 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 12));
  const leverHub = makeMesh('piston_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('piston_lever_arm', [-0.018 * S, 0, 0], [-0.048 * S, 0.19 * S, 0], [0.013 * S, 0.011 * S], matChrome, {
    embed: 0.012 * S, radialSeg: 10, parent: leverOffset
  });
  const knobGeo = makeLatheProfile([
    [0, -0.030 * S],
    [0.028 * S, -0.018 * S],
    [0.034 * S, 0.0],
    [0.028 * S, 0.022 * S],
    [0, 0.032 * S]
  ], 14);
  const leverKnob = markNamedPart(makeMesh('piston_lever_knob', knobGeo, matGrip));
  leverKnob.position.set(-0.048 * S, 0.205 * S, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // --- 6. Optional Asymmetric Side Hydraulic Reservoir & Pressure Gauge ---
  if (L.hasSideManifold) {
    const tankX = L.rBarrel + 0.115 * S;
    const tankZ = 0.02 * S;
    const tankProfile = [
      [0, 0],
      [0.068 * S, 0],
      [0.078 * S, 0.022 * S],
      [0.078 * S, 0.28 * S],
      [0.066 * S, 0.31 * S],
      [0.042 * S, 0.33 * S],
      [0, 0.33 * S]
    ];
    const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile(tankProfile, 16));
    const tankMesh = markNamedPart(makeMesh('piston_side_reservoir', tankGeo, matBrass));
    tankMesh.position.set(tankX, L.plinthH + 0.03 * S, tankZ);
    animGroup.add(tankMesh);
    tankGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.072 * S, 0.008 * S, 1, 2.4));
    for (const [bIdx, by] of [[1, L.plinthH + 0.09 * S], [2, L.plinthH + 0.27 * S]]) {
      const br = makeMesh(`piston_tank_bracket_${bIdx}`, bracketGeo, matFrame);
      br.position.set(L.rBarrel + 0.045 * S, by, tankZ);
      animGroup.add(br);
    }
    bracketGeo.dispose();

    const hoseUpperGeo = makeTaperedTube(
      [
        [tankX, L.plinthH + 0.31 * S, tankZ],
        [tankX + 0.012 * S, L.plinthH + 0.41 * S, tankZ - 0.02 * S],
        [L.rBarrel + 0.03 * S, L.plinthH + 0.42 * S, tankZ - 0.01 * S],
        [L.rBarrel - 0.02 * S, L.plinthH + 0.39 * S, tankZ]
      ],
      0.017 * S, 14, 10
    );
    const hoseUpper = makeMesh('piston_hose_upper', hoseUpperGeo, matRubber);
    animGroup.add(hoseUpper);
    hoseUpperGeo.dispose();

    const hoseLowerGeo = makeTaperedTube(
      [
        [tankX, L.plinthH + 0.05 * S, tankZ + 0.035 * S],
        [tankX + 0.015 * S, L.plinthH + 0.02 * S, tankZ + 0.065 * S],
        [L.rBarrel + 0.02 * S, L.plinthH + 0.045 * S, tankZ + 0.05 * S],
        [L.rBarrel - 0.02 * S, L.plinthH + 0.065 * S, tankZ + 0.02 * S]
      ],
      0.015 * S, 12, 10
    );
    const hoseLower = makeMesh('piston_hose_lower', hoseLowerGeo, matRubber);
    animGroup.add(hoseLower);
    hoseLowerGeo.dispose();

    const gaugeProfile = [
      [0, -0.024 * S],
      [L.rGauge, -0.024 * S],
      [L.rGauge * 1.04, 0.012 * S],
      [L.rGauge * 0.92, 0.026 * S],
      [0, 0.026 * S]
    ];
    const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile(gaugeProfile, 16));
    const gaugeMesh = markNamedPart(makeMesh('piston_pressure_gauge', gaugeGeo, matBrass));
    gaugeMesh.rotation.x = Math.PI * 0.5;
    gaugeMesh.position.set(tankX, L.plinthH + 0.21 * S, tankZ + 0.072 * S);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const dialDiam = L.rGauge * 1.66;
    mountSurfaceDecal('piston_gauge_dial', gaugeMesh, matGaugeDecal, [dialDiam, dialDiam], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // --- 7. Two-Stage Telescopic Prismatic Ram (Zeroed Prismatic Slide Pivots) ---
  const stagePivot = markNamedPart(mountPivotAtLocal('piston_stage_pivot', animGroup, [0, L.ramBaseY, 0], {
    role: 'telescopic_stage',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.midStroke] },
    defaultOpenRatio: extendAmount
  }));
  const stageOffset = makeOffsetGroup(stagePivot, 'piston_stage_offset', {
    rot: [0, 0, 0],
    pos: [0, extendAmount * L.midStroke, 0]
  });

  const stageLen = L.midStroke + 0.16 * S;
  const stageProfile = [
    [0, -stageLen + 0.04 * S],
    [L.rMidRod, -stageLen + 0.04 * S],
    [L.rMidRod, 0.012 * S],
    [L.rMidRod * 1.16, 0.022 * S],
    [L.rMidRod * 1.16, 0.052 * S],
    [L.rMidRod * 1.04, 0.062 * S],
    [0, 0.062 * S]
  ];
  const stageGeo = bakeConvexEdgeHighlight(makeLatheProfile(stageProfile, segRad));
  const stageMesh = markNamedPart(makeMesh('piston_mid_sleeve', stageGeo, matChrome));
  stageOffset.add(stageMesh);
  stageGeo.dispose();

  const stageCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.018 * S],
    [L.rMidRod * 1.20, 0.018 * S],
    [L.rMidRod * 1.20, 0.050 * S],
    [0, 0.050 * S]
  ], segRad));
  const stageCollar = makeMesh('piston_stage_ring', stageCollarGeo, matBrass);
  stageOffset.add(stageCollar);
  stageCollarGeo.dispose();

  const ramPivot = markNamedPart(mountPivotAtLocal('piston_ram_pivot', animGroup, [0, L.ramBaseY, 0], {
    role: 'piston_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.maxStroke] },
    defaultOpenRatio: extendAmount
  }));
  const ramOffset = makeOffsetGroup(ramPivot, 'piston_ram_offset', {
    rot: [0, 0, 0],
    pos: [0, extendAmount * L.maxStroke, 0]
  });

  const rodDrop = L.midStroke + 0.16 * S;
  const rodProfile = [
    [0, -rodDrop],
    [L.rInnerRod, -rodDrop],
    [L.rInnerRod, 0.042 * S],
    [L.rInnerRod * 1.48, 0.058 * S],
    [L.rInnerRod * 1.48, 0.088 * S],
    [0, 0.088 * S]
  ];
  const rodGeo = bakeConvexEdgeHighlight(makeLatheProfile(rodProfile, segRad));
  const rodMesh = markNamedPart(makeMesh('piston_inner_rod', rodGeo, matChrome));
  ramOffset.add(rodMesh);
  rodGeo.dispose();

  const headPlateGeo = makeRecessedPanel(L.headW, L.headH, L.headD, 0.058 * S, 0.022 * S, 0.016 * S, { upAxis: '+y' });
  const headPlate = markNamedPart(makeMesh('piston_head_plate', headPlateGeo, matBody));
  headPlate.position.set(0, 0.055 * S + L.headH * 0.5, 0);
  ramOffset.add(headPlate);
  headPlateGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.headH * 0.84, 0.115 * S, 0.016 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`piston_head_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.headW * 0.5 - 0.036 * S), 0.055 * S + L.headH * 0.52, sz * (L.headD * 0.5 - 0.036 * S));
      ramOffset.add(bumper);
    }
  }
  bumperGeo.dispose();

  const headRingGeo = makeRoundedBox(L.headW * 0.54, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.2);
  const headGlowFront = makeMesh('piston_head_accent_f', headRingGeo, matGlow, false);
  headGlowFront.position.set(0, 0.055 * S + L.headH * 0.48, L.headD * 0.5 + 0.004 * S);
  ramOffset.add(headGlowFront);
  const headGlowBack = makeMesh('piston_head_accent_b', headRingGeo, matGlow, false);
  headGlowBack.position.set(0, 0.055 * S + L.headH * 0.48, -(L.headD * 0.5 + 0.004 * S));
  ramOffset.add(headGlowBack);
  headRingGeo.dispose();

  mountSurfaceDecal('piston_top_decal', headPlate, matTopDecal, [L.headW * 0.72, L.headD * 0.72], {
    face: '+y',
    insideRecess: true,
    recessDepth: 0.022 * S,
    surfaceOffset: 0.0045 * S,
    parent: ramOffset
  });

  // --- 8. Sockets & Analytical Colliders ---
  addSocket('top_stack', ramOffset, [0, L.headTopLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('pipe_inlet', animGroup, [0, L.rearPortY, L.rearPortZ], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_exhaust', animGroup, [-(L.rBarrel + 0.072 * S), L.plinthH + L.barrelH * 0.72, -0.04 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['vfx_thruster', 'vfx_status']
  });

  addAutoCollider([plinthMesh, barrelMesh, upperFlange], {
    name: 'col_piston_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(headPlate, {
    name: 'col_piston_head',
    type: 'box',
    parentNode: ramOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}