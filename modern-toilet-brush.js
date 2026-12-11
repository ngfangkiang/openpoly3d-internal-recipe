// Asset: modern_toilet_brush | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted ceramic toilet brush & weighted caddy with liftable brush, slide-out drip tray, and optional hinged cleaner pod.
// Zeroed rest pose with prismatic_slide brush/tray kinematics, rear ventilation louvers, and night-mode UV-C collar glow.

export const meta = {
  id: 'modern_toilet_brush',
  name: 'Modern Toilet Brush Set',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'liftable_tool', 'customizable_colorway'],
  sceneTags: ['bathroom', 'toilet_brush', 'interior', 'ceramic', 'hygiene', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow caddy vessel for brush head resting or hygiene tablet placement',
    top_stack: 'Top handle pommel eyelet for hanging hook or status marker'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_ceramic',
      options: ['nordic_ceramic', 'matte_obsidian', 'sage_spa']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caddyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.36,
      max: 0.50,
      step: 0.02
    },
    hasCleanerPod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Nordic Ceramic Set',
      values: { colorway: 'nordic_ceramic', accentColor: '', caddyHeight: 0.42, hasCleanerPod: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Obsidian Caddy',
      values: { colorway: 'matte_obsidian', accentColor: '', caddyHeight: 0.36, hasCleanerPod: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Spa Set (Lifted)',
      values: { colorway: 'sage_spa', accentColor: '', caddyHeight: 0.50, hasCleanerPod: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'UV-C Sanitizer Night Mode',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', caddyHeight: 0.44, hasCleanerPod: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solo Sage Brush (Open)',
      values: { colorway: 'sage_spa', accentColor: '#FF9E2C', caddyHeight: 0.46, hasCleanerPod: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_toilet_plunger',
    'bathroom_pedal_trash_bin',
    'wall_toilet_paper_holder',
    'countertop_soap_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_ceramic', 'matte_obsidian', 'sage_spa'], 'nordic_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caddyHeight = clamp(options.caddyHeight, 0.36, 0.50, 0.42);
  const hasCleanerPod = options.hasCleanerPod !== undefined ? Boolean(options.hasCleanerPod) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, caddyHeight, hasCleanerPod, openAmount, nightMode, scale: scaleVal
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
    nordic_ceramic: { ceramic: '#F2EFE9', rubber: '#3A414A', metal: '#D4A24C', bristle: '#D8E3E7', glow: '#00E5FF' },
    matte_obsidian: { ceramic: '#2E333B', rubber: '#1F2329', metal: '#B8C4D0', bristle: '#525964', glow: '#00E5FF' },
    sage_spa:       { ceramic: '#7D9B8A', rubber: '#3D4843', metal: '#D4A24C', bristle: '#EDE8DC', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_ceramic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = caddyHeight * S;
  const basePadH = 0.016 * S;
  const caddyH = totalH * 0.46;
  const rBase = 0.075 * S;
  const rCaddyBot = 0.078 * S;
  const rCaddyBelly = 0.084 * S;
  const rCaddyTop = 0.074 * S;
  const wallThick = 0.011 * S;
  const trayW = 0.092 * S;
  const trayH = 0.024 * S;
  const trayD = 0.096 * S;
  const trayStroke = 0.068 * S;
  const liftStroke = caddyH * 0.92;
  const shaftDown = caddyH - basePadH - 0.076 * S;
  const handleStartY = 0.098 * S;
  const handleTopY = totalH - caddyH;
  const rShaft = 0.0085 * S;
  const rCore = 0.022 * S;
  const rPod = 0.044 * S;
  const podH = caddyH * 0.62;
  const podX = rCaddyBelly + rPod + 0.010 * S;
  const podZ = -0.010 * S;

  const L = strictLayout({
    S, totalH, basePadH, caddyH, rBase, rCaddyBot, rCaddyBelly, rCaddyTop, wallThick,
    trayW, trayH, trayD, trayStroke, liftStroke, shaftDown, handleStartY, handleTopY,
    rShaft, rCore, rPod, podH, podX, podZ, hasCleanerPod
  });

  const matCeramic = makeMat('mat_tb_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.30,
    clearcoatRoughness: 0.20,
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_tb_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_tb_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBristle = makeMat('mat_tb_bristle', 'cloth_accent', {
    color: pal.bristle,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth'
  });
  const matGlow = makeMat('mat_tb_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_ceramic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tb_ceramic) matByName.mat_tb_ceramic.color.set(p.ceramic);
    if (matByName.mat_tb_rubber) matByName.mat_tb_rubber.color.set(p.rubber);
    if (matByName.mat_tb_metal) matByName.mat_tb_metal.color.set(p.metal);
    if (matByName.mat_tb_bristle) matByName.mat_tb_bristle.color.set(p.bristle);
    if (matByName.mat_tb_glow) {
      matByName.mat_tb_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tb_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_tb_glow, gHex, 1.45);
    }
  });

  const basePadGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, L.basePadH * 0.35],
    [L.rBase * 0.98, L.basePadH],
    [0, L.basePadH]
  ], 18);
  const basePad = markNamedPart(makeMesh('caddy_base_pad', basePadGeo, matRubber));
  animGroup.add(basePad);
  basePadGeo.dispose();

  const caddyVesselGeo = makeLatheProfile([
    [0, L.basePadH - 0.002 * S],
    [L.rCaddyBot, L.basePadH - 0.002 * S],
    [L.rCaddyBelly, L.basePadH + (L.caddyH - L.basePadH) * 0.38],
    [L.rCaddyBelly * 0.98, L.basePadH + (L.caddyH - L.basePadH) * 0.68],
    [L.rCaddyTop, L.caddyH - 0.006 * S],
    [L.rCaddyTop - 0.003 * S, L.caddyH],
    [L.rCaddyTop - L.wallThick, L.caddyH],
    [L.rCaddyTop - L.wallThick - 0.002 * S, L.caddyH - 0.014 * S],
    [L.rCaddyBot - L.wallThick - 0.006 * S, L.basePadH + 0.032 * S],
    [0, L.basePadH + 0.032 * S]
  ], 22);
  const caddyVessel = markNamedPart(makeMesh('caddy_vessel', caddyVesselGeo, matCeramic));
  animGroup.add(caddyVessel);
  caddyVesselGeo.dispose();

  const collarGeo = makeLatheProfile([
    [L.rCaddyTop - 0.001 * S, L.caddyH - 0.016 * S],
    [L.rCaddyTop + 0.0035 * S, L.caddyH - 0.015 * S],
    [L.rCaddyTop + 0.004 * S, L.caddyH - 0.003 * S],
    [L.rCaddyTop + 0.001 * S, L.caddyH + 0.003 * S],
    [L.rCaddyTop - L.wallThick + 0.001 * S, L.caddyH + 0.003 * S],
    [L.rCaddyTop - L.wallThick, L.caddyH - 0.004 * S],
    [L.rCaddyTop - 0.001 * S, L.caddyH - 0.016 * S]
  ], 22);
  const collarRing = markNamedPart(makeMesh('caddy_collar_ring', collarGeo, matMetal));
  animGroup.add(collarRing);
  collarGeo.dispose();

  const uvRingGeo = makeLatheProfile([
    [L.rCaddyTop, L.caddyH - 0.025 * S],
    [L.rCaddyTop + 0.0042 * S, L.caddyH - 0.024 * S],
    [L.rCaddyTop + 0.0042 * S, L.caddyH - 0.018 * S],
    [L.rCaddyTop, L.caddyH - 0.017 * S],
    [L.rCaddyTop, L.caddyH - 0.025 * S]
  ], 22);
  const uvRing = markNamedPart(makeMesh('caddy_uv_ring', uvRingGeo, matGlow, false));
  animGroup.add(uvRing);
  uvRingGeo.dispose();

  const fluteGeo = makeRoundedBox(0.012 * S, (L.caddyH - L.basePadH) * 0.62, 0.012 * S, 0.005 * S, 1, 2.3);
  const fluteAngles = [0.68, 2.38, -2.38, -0.68];
  for (let i = 0; i < fluteAngles.length; i++) {
    const ang = fluteAngles[i];
    const flute = makeMesh(`caddy_flute_${i + 1}`, fluteGeo, matCeramic);
    flute.position.set(
      Math.sin(ang) * (L.rCaddyBelly - 0.002 * S),
      L.basePadH + (L.caddyH - L.basePadH) * 0.46,
      Math.cos(ang) * (L.rCaddyBelly - 0.002 * S)
    );
    flute.rotation.y = ang;
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  for (let v = 0; v < 3; v++) {
    const vent = makeMesh(`caddy_rear_vent_${v + 1}`, ventGeo, matRubber);
    vent.position.set(0, L.basePadH + 0.055 * S + v * 0.024 * S, -(L.rCaddyBelly - 0.001 * S));
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const matEmblem = makeCanvasDecal('mat_tb_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3A42';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.56, w * 0.5, h * 0.74);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.56, w * 0.5, h * 0.22);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PURE', w * 0.5, h * 0.87, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.20 });
  mountSurfaceDecal('caddy_front_emblem', caddyVessel, matEmblem, [0.044 * S, 0.044 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.022 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const dripPivot = markNamedPart(mountPivotAtLocal('drawer_drip_pivot', animGroup, [0, L.basePadH + L.trayH * 0.52, L.rCaddyBot * 0.48], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount * 0.65
  }));
  const dripOff = makeOffsetGroup(dripPivot, 'drawer_drip_offset', { pos: [0, 0, openAmount * 0.65 * L.trayStroke] });

  const trayBoxGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.009 * S, L.trayH * 0.70, 0.004 * S, { upAxis: '+y' });
  const trayBox = markNamedPart(makeMesh('drip_tray_box', trayBoxGeo, matRubber));
  trayBox.position.set(0, 0, -L.trayD * 0.16);
  const trayGrate = makeMesh('drip_tray_grate', makeRoundedBox(L.trayW * 0.72, 0.005 * S, L.trayD * 0.66, 0.002 * S, 1, 2.5), matMetal);
  trayGrate.position.set(0, -L.trayH * 0.08, -L.trayD * 0.16);
  const trayPull = markNamedPart(makeMesh('drip_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.011 * S, 0.016 * S, 0.004 * S, 1, 2.5)), matMetal));
  trayPull.position.set(0, 0, L.trayD * 0.36);
  dripOff.add(trayBox, trayGrate, trayPull);
  trayBoxGeo.dispose();

  const brushPivot = markNamedPart(mountPivotAtLocal('brush_lift_pivot', animGroup, [0, L.caddyH, 0], {
    role: 'brush_lift',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.liftStroke] },
    defaultOpenRatio: openAmount
  }));
  const brushOff = makeOffsetGroup(brushPivot, 'brush_lift_offset', { pos: [0, openAmount * L.liftStroke, 0] });

  const splashLidGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rCaddyTop - L.wallThick - 0.003 * S, -0.004 * S],
    [L.rCaddyTop + 0.002 * S, 0.003 * S],
    [L.rCaddyTop * 0.88, 0.015 * S],
    [0.022 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 22);
  const splashLid = markNamedPart(makeMesh('brush_splash_lid', splashLidGeo, matCeramic));
  brushOff.add(splashLid);
  splashLidGeo.dispose();

  const shaftGeo = makeLatheProfile([
    [0, -L.shaftDown],
    [L.rShaft, -L.shaftDown],
    [L.rShaft, L.handleStartY + 0.010 * S],
    [0, L.handleStartY + 0.010 * S]
  ], 14);
  const shaft = markNamedPart(makeMesh('brush_shaft', shaftGeo, matMetal));
  brushOff.add(shaft);
  shaftGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0.020 * S],
    [0.018 * S, 0.020 * S],
    [0.014 * S, 0.036 * S],
    [0.011 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 16);
  const ferrule = makeMesh('brush_shaft_ferrule', ferruleGeo, matMetal);
  brushOff.add(ferrule);
  ferruleGeo.dispose();

  const hLen = Math.max(0.08 * S, L.handleTopY - L.handleStartY);
  const handleGeo = makeLatheProfile([
    [0, L.handleStartY],
    [0.011 * S, L.handleStartY],
    [0.018 * S, L.handleStartY + hLen * 0.28],
    [0.021 * S, L.handleStartY + hLen * 0.62],
    [0.019 * S, L.handleStartY + hLen * 0.88],
    [0.012 * S, L.handleTopY - 0.004 * S],
    [0, L.handleTopY]
  ], 18);
  const handleBody = markNamedPart(makeMesh('brush_handle_body', handleGeo, matCeramic));
  brushOff.add(handleBody);
  handleGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0.017 * S, L.handleStartY + hLen * 0.24],
    [0.0215 * S, L.handleStartY + hLen * 0.34],
    [0.0228 * S, L.handleStartY + hLen * 0.60],
    [0.0205 * S, L.handleStartY + hLen * 0.78],
    [0.017 * S, L.handleStartY + hLen * 0.80]
  ], 18);
  const gripSleeve = markNamedPart(makeMesh('brush_grip_sleeve', gripGeo, matRubber));
  brushOff.add(gripSleeve);
  gripGeo.dispose();

  const gripRingGeo = new THREE.TorusGeometry(0.0218 * S, 0.0024 * S, 6, 16);
  for (let r = 0; r < 3; r++) {
    const gRing = makeMesh(`brush_grip_ring_${r + 1}`, gripRingGeo, matMetal);
    gRing.rotation.x = Math.PI * 0.5;
    gRing.position.set(0, L.handleStartY + hLen * (0.36 + r * 0.14), 0);
    brushOff.add(gRing);
  }
  gripRingGeo.dispose();

  const pommelGeo = makeLatheProfile([
    [0, L.handleTopY - 0.014 * S],
    [0.017 * S, L.handleTopY - 0.014 * S],
    [0.015 * S, L.handleTopY - 0.002 * S],
    [0.009 * S, L.handleTopY + 0.004 * S],
    [0, L.handleTopY + 0.005 * S]
  ], 16);
  const pommelCap = markNamedPart(makeMesh('brush_pommel_cap', pommelGeo, matMetal));
  brushOff.add(pommelCap);
  pommelGeo.dispose();

  const hangLoopGeo = new THREE.TorusGeometry(0.012 * S, 0.0028 * S, 8, 16);
  const hangLoop = makeMesh('brush_hang_loop', hangLoopGeo, matMetal);
  hangLoop.position.set(0, L.handleTopY + 0.012 * S, 0);
  brushOff.add(hangLoop);
  hangLoopGeo.dispose();

  const headCenterY = -L.shaftDown - 0.024 * S;
  const headCoreGeo = makeLatheProfile([
    [0, headCenterY - 0.032 * S],
    [L.rCore * 0.72, headCenterY - 0.028 * S],
    [L.rCore, headCenterY - 0.008 * S],
    [L.rCore * 0.92, headCenterY + 0.024 * S],
    [L.rShaft + 0.003 * S, headCenterY + 0.034 * S],
    [0, headCenterY + 0.034 * S]
  ], 16);
  const headCore = markNamedPart(makeMesh('brush_head_core', headCoreGeo, matRubber));
  brushOff.add(headCore);
  headCoreGeo.dispose();

  const tipTuftGeo = makeSmoothBlob(0.026 * S, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 4.2, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 11
  });
  const tipTuft = makeMesh('brush_bristle_tip', tipTuftGeo, matBristle);
  tipTuft.position.set(0, headCenterY - 0.026 * S, 0);
  brushOff.add(tipTuft);
  tipTuftGeo.dispose();

  const tuftGeo = makeSmoothBlob(0.020 * S, {
    wSeg: 10, hSeg: 7, amp: 0.11, freq: 4.5, scaleX: 1.12, scaleY: 0.78, scaleZ: 1.12, seed: 19
  });
  let tuftIdx = 1;
  for (let tier = 0; tier < 2; tier++) {
    const ty = headCenterY - 0.010 * S + tier * 0.022 * S;
    const baseAng = tier * (Math.PI * 0.25);
    for (let k = 0; k < 4; k++) {
      const ang = baseAng + k * (Math.PI * 0.5);
      const tuft = makeMesh(`brush_bristle_tuft_${tuftIdx++}`, tuftGeo, matBristle);
      tuft.position.set(Math.sin(ang) * 0.024 * S, ty, Math.cos(ang) * 0.024 * S);
      tuft.rotation.set(0.18 * Math.cos(ang), ang, -0.18 * Math.sin(ang));
      brushOff.add(tuft);
    }
  }
  tuftGeo.dispose();

  if (L.hasCleanerPod) {
    const rimArm = makeMesh('brush_rim_arm', makeRoundedBox(0.010 * S, 0.022 * S, 0.022 * S, 0.003 * S, 1, 2.5), matRubber);
    rimArm.position.set(0, headCenterY + 0.020 * S, -0.022 * S);
    rimArm.rotation.x = 0.45;
    const rimPadGeo = makeSmoothBlob(0.015 * S, {
      wSeg: 8, hSeg: 6, amp: 0.09, freq: 4.0, scaleX: 1.1, scaleY: 0.6, scaleZ: 0.9, seed: 31
    });
    const rimPad = makeMesh('brush_rim_pad', rimPadGeo, matBristle);
    rimPad.position.set(0, headCenterY + 0.028 * S, -0.032 * S);
    brushOff.add(rimArm, rimPad);
    rimPadGeo.dispose();

    const podBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rPod * 0.94, 0],
      [L.rPod * 0.96, L.basePadH],
      [0, L.basePadH]
    ], 16);
    const podBase = makeMesh('pod_base_pad', podBaseGeo, matRubber);
    podBase.position.set(L.podX, 0, L.podZ);
    animGroup.add(podBase);
    podBaseGeo.dispose();

    const podVesselGeo = makeLatheProfile([
      [0, L.basePadH - 0.002 * S],
      [L.rPod, L.basePadH - 0.002 * S],
      [L.rPod * 1.03, L.podH * 0.52],
      [L.rPod * 0.96, L.podH],
      [L.rPod * 0.80, L.podH],
      [L.rPod * 0.78, L.basePadH + 0.018 * S],
      [0, L.basePadH + 0.018 * S]
    ], 18);
    const podVessel = markNamedPart(makeMesh('pod_vessel', podVesselGeo, matCeramic));
    podVessel.position.set(L.podX, 0, L.podZ);
    animGroup.add(podVessel);
    podVesselGeo.dispose();

    const podBridge = makeMesh('pod_bridge_strut', makeRoundedBox(0.042 * S, 0.032 * S, 0.038 * S, 0.008 * S, 1, 2.4), matMetal);
    podBridge.position.set(L.rCaddyBelly + 0.006 * S, L.basePadH + L.podH * 0.44, L.podZ);
    animGroup.add(podBridge);

    const gelCoreGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.0, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 42
    });
    const gelCore = markNamedPart(makeMesh('pod_gel_core', gelCoreGeo, matGlow, false));
    gelCore.position.set(L.podX, L.basePadH + 0.042 * S, L.podZ);
    animGroup.add(gelCore);
    gelCoreGeo.dispose();

    const podLidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.podX, L.podH, L.podZ - L.rPod * 0.90], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-100, 0] },
      defaultOpenRatio: openAmount
    }));
    const podLidOff = makeOffsetGroup(podLidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

    const podLidGeo = makeLatheProfile([
      [0, 0],
      [L.rPod * 0.98, 0],
      [L.rPod * 0.94, 0.011 * S],
      [L.rPod * 0.55, 0.016 * S],
      [0, 0.018 * S]
    ], 18);
    const podLidCap = markNamedPart(makeMesh('pod_lid_cap', podLidGeo, matCeramic));
    podLidCap.position.set(0, 0, L.rPod * 0.90);
    const podLidTab = makeMesh('pod_lid_tab', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5)), matMetal);
    podLidTab.position.set(0, 0.006 * S, L.rPod * 1.88);
    const podHinge = makeMesh('pod_hinge_knuckle', makeRoundedBox(0.024 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5), matMetal);
    podHinge.position.set(0, 0, 0);
    podLidOff.add(podLidCap, podLidTab, podHinge);
    podLidGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.basePadH + L.caddyH * 0.35, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', brushOff, [0, L.handleTopY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_toilet_brush_caddy',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}