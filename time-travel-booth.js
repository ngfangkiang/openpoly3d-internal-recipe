// Asset: time_travel_booth | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hollow Interior + Articulated Door + Chrono-Core
// All dimensions derived in strictLayout(L) with day/night decoupled emissives and 4-view detail.

export const meta = {
  id: 'time_travel_booth',
  name: 'Chrono Time Travel Booth',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'teleport_hub', 'light_source', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'time_travel', 'booth', 'chrono', 'scifi', 'teleporter', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of interior teleportation pad for standing passenger, luggage, or chrono-vortex VFX',
    top_stack: 'Top of roof temporal beacon pedestal for signal or portal VFX',
    slot_1: 'Interior chrono-console shelf for handheld temporal scanner or relic'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_chrono',
      options: ['cobalt_chrono', 'crimson_vintage', 'brass_aether']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boothHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.38,
      min: 1.95,
      max: 2.85,
      step: 0.05
    },
    hasChronoCoils: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Chrono Booth',
      values: { colorway: 'cobalt_chrono', accentColor: '', boothHeight: 2.38, hasChronoCoils: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Vintage Booth',
      values: { colorway: 'crimson_vintage', accentColor: '', boothHeight: 1.95, hasChronoCoils: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Aether Chamber',
      values: { colorway: 'brass_aether', accentColor: '', boothHeight: 2.80, hasChronoCoils: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Active Chrono Jump',
      values: { colorway: 'cobalt_chrono', accentColor: '#00E5FF', boothHeight: 2.45, hasChronoCoils: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Transit Box',
      values: { colorway: 'crimson_vintage', accentColor: '#FF9E2C', boothHeight: 2.25, hasChronoCoils: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'chrono_control_console',
    'flux_capacitor_crate',
    'temporal_beacon_lamp',
    'retro_chrono_scanner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_chrono', 'crimson_vintage', 'brass_aether'], 'cobalt_chrono');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boothHeight = clamp(options.boothHeight, 1.95, 2.85, 2.38);
  const hasChronoCoils = options.hasChronoCoils !== undefined ? Boolean(options.hasChronoCoils) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boothHeight, hasChronoCoils, openAmount, nightMode, scale: scaleVal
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
    cobalt_chrono: {
      body: '#264E86',
      trim: '#354152',
      plinth: '#424954',
      brass: '#D4A24C',
      copper: '#B86B43',
      interior: '#6E4C32',
      glass: '#8FD3F4',
      core: '#00E5FF',
      marqueeBg: '#162438',
      marqueeFg: '#FFF6E5'
    },
    crimson_vintage: {
      body: '#A82E3A',
      trim: '#383C45',
      plinth: '#4B4E56',
      brass: '#D9AA4E',
      copper: '#A85C3A',
      interior: '#7A5236',
      glass: '#BCE6F8',
      core: '#FF9E2C',
      marqueeBg: '#2B161A',
      marqueeFg: '#FFF6E5'
    },
    brass_aether: {
      body: '#355E54',
      trim: '#3D352E',
      plinth: '#4A4640',
      brass: '#E2B454',
      copper: '#C77344',
      interior: '#5E3D26',
      glass: '#A4E8D8',
      core: '#FF3B6B',
      marqueeBg: '#1F2D28',
      marqueeFg: '#FFF3D6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_chrono;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const boothW = 1.14 * S;
  const boothD = 1.14 * S;
  const plinthLowerH = 0.085 * S;
  const plinthUpperH = 0.055 * S;
  const plinthH = plinthLowerH + plinthUpperH;
  const marqueeH = 0.165 * S;
  const roofLowerH = 0.11 * S;
  const roofUpperH = 0.095 * S;
  const beaconH = 0.21 * S;
  const cabinH = Math.max(1.32 * S, (boothHeight - 0.72) * S);
  const postW = 0.125 * S;
  const wallT = 0.072 * S;
  const innerSpan = boothW - postW * 1.48;
  const wallCenterOff = boothW * 0.5 - postW * 0.44;
  const postCenterOff = boothW * 0.5 - postW * 0.38;
  const lowerWallH = cabinH * 0.43;
  const midRailH = 0.055 * S;
  const upperWallH = cabinH - lowerWallH - midRailH;
  const marqueeY = plinthH + cabinH + marqueeH * 0.5;
  const roofBaseY = plinthH + cabinH + marqueeH;
  const roofTopY = roofBaseY + roofLowerH + roofUpperH;
  const doorW = innerSpan - 0.012 * S;
  const doorH = cabinH - 0.024 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeY = plinthH + 0.012 * S;
  const doorHingeZ = wallCenterOff + wallT * 0.12;
  const rBeacon = 0.092 * S;
  const rPad = 0.34 * S;
  const rCoil = 0.072 * S;
  const rGauge = 0.052 * S;

  const L = strictLayout({
    S, boothW, boothD, plinthLowerH, plinthUpperH, plinthH,
    marqueeH, roofLowerH, roofUpperH, beaconH, cabinH,
    postW, wallT, innerSpan, wallCenterOff, postCenterOff,
    lowerWallH, midRailH, upperWallH, marqueeY, roofBaseY, roofTopY,
    doorW, doorH, doorHingeX, doorHingeY, doorHingeZ,
    rBeacon, rPad, rCoil, rGauge, hasChronoCoils
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const matBody = makeMat('mat_booth_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.25,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_booth_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matPlinth = makeMat('mat_booth_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_booth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_booth_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matInterior = makeMat('mat_booth_interior', 'wood_natural', {
    color: pal.interior, roughness: 0.74, metalness: 0.02
  });
  const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_chrono_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.25] });

  const matMarqueeDecal = makeCanvasDecal('mat_booth_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.marqueeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.marqueeFg;
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHRONO TRANSIT', w * 0.5, h * 0.52, w - 48);
  }, {
    width: 512, height: 128, roughness: 0.26, metalness: 0.08,
    transparent: false,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.14,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matConsoleDecal = makeCanvasDecal('mat_chrono_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334862';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    const rows = [
      { y: 54, label: 'DEST', val: 'OCT 21 2085', col: '#00E5FF' },
      { y: 128, label: 'PRES', val: 'DEC 08 2026', col: '#56E37A' },
      { y: 202, label: 'LAST', val: 'NOV 05 1955', col: '#FF9E2C' }
    ];
    for (const row of rows) {
      ctx2d.fillStyle = '#142030';
      ctx2d.fillRect(22, row.y - 24, w - 44, 48);
      ctx2d.fillStyle = '#9FB4CC';
      ctx2d.font = 'bold 22px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(row.label, 32, row.y, 82);
      ctx2d.fillStyle = row.col;
      ctx2d.font = 'bold 30px monospace';
      ctx2d.textAlign = 'right';
      ctx2d.fillText(row.val, w - 32, row.y, w - 150);
    }
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.08,
    transparent: false,
    dayEmissive: '#6CE8FF', dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_chrono_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r * 0.72, cy + Math.sin(ang) * r * 0.72);
      ctx2d.lineTo(cx + Math.cos(ang) * r * 0.90, cy + Math.sin(ang) * r * 0.90);
      ctx2d.lineWidth = i % 3 === 0 ? 6 : 3;
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.56, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.22, metalness: 0.05,
    clipCircle: true
  });

  const matPlateDecal = makeCanvasDecal('mat_rear_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHRONO MK-IV', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('1.21 GW FLUX', w * 0.5, h * 0.68, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.38, metalness: 0.30,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_chrono;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_booth_body) matByName.mat_booth_body.color.set(p.body);
    if (matByName.mat_booth_trim) matByName.mat_booth_trim.color.set(p.trim);
    if (matByName.mat_booth_plinth) matByName.mat_booth_plinth.color.set(p.plinth);
    if (matByName.mat_booth_brass) matByName.mat_booth_brass.color.set(p.brass);
    if (matByName.mat_booth_copper) matByName.mat_booth_copper.color.set(p.copper);
    if (matByName.mat_booth_interior) matByName.mat_booth_interior.color.set(p.interior);
    if (matByName.mat_booth_glass) matByName.mat_booth_glass.color.set(p.glass);
    if (matByName.mat_chrono_core) {
      matByName.mat_chrono_core.color.set(cHex);
      setDayEmissive(matByName.mat_chrono_core, cHex, 0.28);
      setNightEmissive(matByName.mat_chrono_core, cHex, 1.55);
    }
    if (matByName.mat_booth_marquee_decal) {
      setDayEmissive(matByName.mat_booth_marquee_decal, '#FFF6E5', 0.14);
      setNightEmissive(matByName.mat_booth_marquee_decal, cHex, 0.95);
    }
    if (matByName.mat_chrono_console_decal) {
      setDayEmissive(matByName.mat_chrono_console_decal, '#6CE8FF', 0.24);
      setNightEmissive(matByName.mat_chrono_console_decal, cHex, 1.15);
    }
  });

  // --- 1. Stepped Plinth Base & Interior Teleportation Floor Pad ---
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.14 * S, L.plinthLowerH, L.boothD + 0.14 * S, 0.018 * S, 2, smoothVal, 0.97));
  const plinthLower = markNamedPart(makeMesh('booth_plinth_lower', plinthLowerGeo, matPlinth));
  plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.04 * S, L.plinthUpperH, L.boothD + 0.04 * S, 0.014 * S, 2, smoothVal));
  const plinthUpper = markNamedPart(makeMesh('booth_plinth_upper', plinthUpperGeo, matTrim));
  plinthUpper.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const padGeo = makeLatheProfile([
    [0, 0], [L.rPad, 0], [L.rPad, 0.016 * S], [L.rPad * 0.86, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(24, 14));
  const floorPad = markNamedPart(makeMesh('chrono_floor_pad', padGeo, matBrass));
  floorPad.position.set(0, L.plinthH - 0.004 * S, 0.04 * S);
  floorPad.userData.aoOccluder = false;
  animGroup.add(floorPad);
  padGeo.dispose();

  const padRingGeo = new THREE.TorusGeometry(L.rPad * 0.72, 0.012 * S, 8, lodSeg(24, 14));
  const padRing = makeMesh('chrono_floor_ring', padRingGeo, matCore, false);
  padRing.rotation.x = Math.PI * 0.5;
  padRing.position.set(0, L.plinthH + 0.021 * S, 0.04 * S);
  animGroup.add(padRing);
  padRingGeo.dispose();

  // --- 2. Four Chunky Corner Pillars with Base Plinth Caps & Rivets ---
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.cabinH + 0.02 * S, L.postW, 0.022 * S, 2, smoothVal));
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.045 * S, L.postW + 0.022 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.postCenterOff;
      const pz = sz * L.postCenterOff;
      const post = markNamedPart(makeMesh(`booth_post_${tag}`, postGeo, matBody));
      post.position.set(px, L.plinthH + L.cabinH * 0.5, pz);
      post.userData.aoOccluder = false;
      animGroup.add(post);

      const capBot = makeMesh(`post_cap_bot_${tag}`, postCapGeo, matBrass);
      capBot.position.set(px, L.plinthH + 0.022 * S, pz);
      animGroup.add(capBot);

      const capTop = makeMesh(`post_cap_top_${tag}`, postCapGeo, matBrass);
      capTop.position.set(px, L.plinthH + L.cabinH - 0.022 * S, pz);
      animGroup.add(capTop);

      const rivet = makeMesh(`post_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(px + sx * (L.postW * 0.44), L.plinthH + L.lowerWallH + L.midRailH * 0.5, pz + sz * (L.postW * 0.44));
      animGroup.add(rivet);
    }
  }
  postGeo.dispose();
  postCapGeo.dispose();

  // --- 3. Hollow Side & Rear Walls (Wainscot + Glazed Window Bays + Interior Lining) ---
  const lowerPanelGeo = makeRecessedPanel(L.innerSpan, L.lowerWallH, L.wallT, 0.068 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' });
  const midRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.012 * S, L.midRailH, L.wallT + 0.016 * S, 0.010 * S, 1, 2.8));
  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan, 0.048 * S, L.wallT + 0.008 * S, 0.008 * S, 1, 2.8));
  const winGlassGeo = makeRoundedBox(L.innerSpan - 0.024 * S, L.upperWallH - 0.056 * S, 0.012 * S, 0.003 * S, 1, 2.0);
  const mullionVGeo = makeRoundedBox(0.024 * S, L.upperWallH - 0.048 * S, 0.032 * S, 0.005 * S, 1, 2.4);
  const mullionHGeo = makeRoundedBox(L.innerSpan - 0.016 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.4);

  const wallDefs = [
    { name: 'left', pos: [L.wallCenterOff, 0, 0], rotY: Math.PI * 0.5 },
    { name: 'right', pos: [-L.wallCenterOff, 0, 0], rotY: -Math.PI * 0.5 },
    { name: 'back', pos: [0, 0, -L.wallCenterOff], rotY: Math.PI }
  ];

  for (const wd of wallDefs) {
    const wGrp = K.makeGroup(`wall_${wd.name}_grp`);
    wGrp.position.set(wd.pos[0], L.plinthH, wd.pos[2]);
    wGrp.rotation.y = wd.rotY;
    animGroup.add(wGrp);

    const low = markNamedPart(makeMesh(`wall_lower_${wd.name}`, lowerPanelGeo, matBody));
    low.position.set(0, L.lowerWallH * 0.5, 0);
    low.userData.aoOccluder = false;
    wGrp.add(low);

    const mid = makeMesh(`wall_midrail_${wd.name}`, midRailGeo, matTrim);
    mid.position.set(0, L.lowerWallH + L.midRailH * 0.5, 0);
    mid.userData.aoOccluder = false;
    wGrp.add(mid);

    const topR = makeMesh(`wall_toprail_${wd.name}`, topRailGeo, matBody);
    topR.position.set(0, L.cabinH - 0.024 * S, 0);
    topR.userData.aoOccluder = false;
    wGrp.add(topR);

    const glassY = L.lowerWallH + L.midRailH + (L.upperWallH - 0.048 * S) * 0.5;
    const glass = makeMesh(`wall_glass_${wd.name}`, winGlassGeo, matGlass, false);
    glass.position.set(0, glassY, 0);
    wGrp.add(glass);

    for (const mx of [-L.innerSpan * 0.17, L.innerSpan * 0.17]) {
      const mv = makeMesh(`wall_mullion_v_${wd.name}_${mx > 0 ? 'l' : 'r'}`, mullionVGeo, matBody);
      mv.position.set(mx, glassY, 0);
      mv.userData.aoOccluder = false;
      wGrp.add(mv);
    }
    const mh = makeMesh(`wall_mullion_h_${wd.name}`, mullionHGeo, matBody);
    mh.position.set(0, glassY, 0);
    mh.userData.aoOccluder = false;
    wGrp.add(mh);
  }
  lowerPanelGeo.dispose();
  midRailGeo.dispose();
  topRailGeo.dispose();
  winGlassGeo.dispose();
  mullionVGeo.dispose();
  mullionHGeo.dispose();

  // Interior ceiling bulkhead & recessed portal ring
  const ceilingGeo = makeRoundedBox(L.boothW - 0.14 * S, 0.045 * S, L.boothD - 0.14 * S, 0.008 * S, 1, 2.4);
  const ceilingMesh = makeMesh('booth_interior_ceiling', ceilingGeo, matInterior);
  ceilingMesh.position.set(0, L.plinthH + L.cabinH - 0.024 * S, 0);
  ceilingMesh.userData.aoOccluder = false;
  animGroup.add(ceilingMesh);
  ceilingGeo.dispose();

  const ceilingEmitterGeo = new THREE.TorusGeometry(0.24 * S, 0.016 * S, 8, lodSeg(20, 12));
  const ceilingEmitter = makeMesh('interior_ceiling_emitter', ceilingEmitterGeo, matCore, false);
  ceilingEmitter.rotation.x = Math.PI * 0.5;
  ceilingEmitter.position.set(0, L.plinthH + L.cabinH - 0.052 * S, 0);
  animGroup.add(ceilingEmitter);
  ceilingEmitterGeo.dispose();

  // --- 4. Articulated Front Door (Zeroed Rest Pose `door_l_pivot` on -X Jamb) ---
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const stileW = 0.068 * S;
  const doorThick = L.wallT * 0.82;
  const doorInnerW = L.doorW - stileW * 2;
  const doorLowerH = L.lowerWallH - 0.012 * S;
  const doorUpperH = L.doorH - doorLowerH - L.midRailH - 0.055 * S;

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, doorThick, 0.010 * S, 1, 2.6));
  const stileL = markNamedPart(makeMesh('door_stile_hinge', stileGeo, matBody));
  stileL.position.set(stileW * 0.5, L.doorH * 0.5, 0);
  stileL.userData.aoOccluder = false;
  doorOffset.add(stileL);

  const stileR = makeMesh('door_stile_latch', stileGeo, matBody);
  stileR.position.set(L.doorW - stileW * 0.5, L.doorH * 0.5, 0);
  stileR.userData.aoOccluder = false;
  doorOffset.add(stileR);
  stileGeo.dispose();

  const doorLowerGeo = makeRecessedPanel(doorInnerW + 0.008 * S, doorLowerH, doorThick - 0.008 * S, 0.055 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const doorLower = markNamedPart(makeMesh('door_lower_panel', doorLowerGeo, matBody));
  doorLower.position.set(L.doorW * 0.5, doorLowerH * 0.5, 0);
  doorLower.userData.aoOccluder = false;
  doorOffset.add(doorLower);
  doorLowerGeo.dispose();

  const doorMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorInnerW + 0.014 * S, L.midRailH, doorThick + 0.010 * S, 0.008 * S, 1, 2.6));
  const doorMid = makeMesh('door_mid_rail', doorMidGeo, matTrim);
  doorMid.position.set(L.doorW * 0.5, doorLowerH + L.midRailH * 0.5, 0);
  doorMid.userData.aoOccluder = false;
  doorOffset.add(doorMid);
  doorMidGeo.dispose();

  const doorTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorInnerW + 0.008 * S, 0.055 * S, doorThick - 0.004 * S, 0.008 * S, 1, 2.6));
  const doorTop = makeMesh('door_top_rail', doorTopGeo, matBody);
  doorTop.position.set(L.doorW * 0.5, L.doorH - 0.0275 * S, 0);
  doorTop.userData.aoOccluder = false;
  doorOffset.add(doorTop);
  doorTopGeo.dispose();

  const doorGlassY = doorLowerH + L.midRailH + doorUpperH * 0.5;
  const doorGlassGeo = makeRoundedBox(doorInnerW - 0.008 * S, doorUpperH - 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.0);
  const doorGlass = makeMesh('door_window_glass', doorGlassGeo, matGlass, false);
  doorGlass.position.set(L.doorW * 0.5, doorGlassY, 0);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorMulVGeo = makeRoundedBox(0.022 * S, doorUpperH, 0.028 * S, 0.004 * S, 1, 2.4);
  const doorMulHGeo = makeRoundedBox(doorInnerW, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  for (const mx of [-doorInnerW * 0.18, doorInnerW * 0.18]) {
    const dmv = makeMesh(`door_mullion_v_${mx > 0 ? 'r' : 'l'}`, doorMulVGeo, matBody);
    dmv.position.set(L.doorW * 0.5 + mx, doorGlassY, 0);
    dmv.userData.aoOccluder = false;
    doorOffset.add(dmv);
  }
  const dmh = makeMesh('door_mullion_h', doorMulHGeo, matBody);
  dmh.position.set(L.doorW * 0.5, doorGlassY, 0);
  dmh.userData.aoOccluder = false;
  doorOffset.add(dmh);
  doorMulVGeo.dispose();
  doorMulHGeo.dispose();

  // Door brass handle, escutcheon, status gem & barrel hinges
  const handleBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.16 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const handleBack = makeMesh('door_handle_plate', handleBackGeo, matBrass);
  handleBack.position.set(L.doorW - stileW * 0.55, doorLowerH + L.midRailH * 0.5, doorThick * 0.5 + 0.008 * S);
  doorOffset.add(handleBack);
  handleBackGeo.dispose();

  const handleGripGeo = makeTaperedTube([
    [0, -0.055 * S, 0],
    [0, -0.048 * S, 0.042 * S],
    [0, 0.048 * S, 0.042 * S],
    [0, 0.055 * S, 0]
  ], 0.011 * S, 12, 8);
  const handleGrip = markNamedPart(makeMesh('door_brass_handle', handleGripGeo, matBrass));
  handleGrip.position.set(L.doorW - stileW * 0.55, doorLowerH + L.midRailH * 0.5, doorThick * 0.5 + 0.014 * S);
  doorOffset.add(handleGrip);
  handleGripGeo.dispose();

  const statusGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const statusGem = makeMesh('door_status_gem', statusGemGeo, matCore, false);
  statusGem.position.set(L.doorW - stileW * 0.55, doorLowerH + L.midRailH * 0.5 + 0.095 * S, doorThick * 0.5 + 0.014 * S);
  doorOffset.add(statusGem);
  statusGemGeo.dispose();

  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.038 * S], [0.015 * S, -0.038 * S], [0.015 * S, 0.038 * S], [0, 0.038 * S]
  ], 10);
  for (const [hi, hy] of [L.doorH * 0.22, L.doorH * 0.78].entries()) {
    const hMesh = makeMesh(`door_hinge_barrel_${hi + 1}`, hingeBarrelGeo, matBrass);
    hMesh.position.set(0, hy, doorThick * 0.42);
    doorOffset.add(hMesh);
  }
  hingeBarrelGeo.dispose();

  // --- 5. Interior Chrono-Console, Flux Dial & Spinning Energy Core (`core_pivot`) ---
  const consoleZ = -L.wallCenterOff + L.wallT * 0.5 + 0.16 * S;
  const consoleBaseH = 0.76 * S;
  const consolePedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, consoleBaseH, 0.26 * S, 0.018 * S, 2, smoothVal, 0.92));
  const consolePed = markNamedPart(makeMesh('interior_console_pedestal', consolePedGeo, matInterior));
  consolePed.position.set(0, L.plinthH + consoleBaseH * 0.5, consoleZ);
  consolePed.userData.aoOccluder = false;
  animGroup.add(consolePed);
  consolePedGeo.dispose();

  const consoleTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.055 * S, 0.30 * S, 0.012 * S, 1, 2.6));
  const consoleTop = makeMesh('interior_console_deck', consoleTopGeo, matTrim);
  consoleTop.position.set(0, L.plinthH + consoleBaseH + 0.024 * S, consoleZ + 0.01 * S);
  consoleTop.userData.aoOccluder = false;
  animGroup.add(consoleTop);
  consoleTopGeo.dispose();

  const screenBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.095 * S, 0.012 * S, 1, 2.6));
  const screenBox = markNamedPart(makeMesh('interior_time_circuit_box', screenBoxGeo, matTrim));
  screenBox.position.set(0, L.plinthH + consoleBaseH + 0.165 * S, consoleZ - 0.055 * S);
  screenBox.rotation.x = -0.22;
  screenBox.userData.aoOccluder = false;
  animGroup.add(screenBox);
  screenBoxGeo.dispose();

  mountSurfaceDecal('interior_time_circuit_screen', screenBox, matConsoleDecal, [0.40 * S, 0.19 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Circular Brass Flux Dial Gauge on left side of console deck
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge, 0.026 * S], [L.rGauge * 0.88, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const gaugeBezel = makeMesh('console_flux_gauge_bezel', gaugeBezelGeo, matBrass);
  gaugeBezel.position.set(-0.18 * S, L.plinthH + consoleBaseH + 0.048 * S, consoleZ + 0.065 * S);
  gaugeBezel.rotation.x = 0.42;
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('console_flux_gauge_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Tactile Chrono Lever on right side of console deck
  const leverStick = makeStrutBetween(
    'console_chrono_lever',
    [0.18 * S, L.plinthH + consoleBaseH + 0.04 * S, consoleZ + 0.06 * S],
    [0.18 * S, L.plinthH + consoleBaseH + 0.155 * S, consoleZ + 0.115 * S],
    0.009 * S, matBrass, { embed: 0.015 * S, parent: animGroup }
  );
  leverStick.userData.aoOccluder = false;
  const leverKnobGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const leverKnob = makeMesh('console_lever_knob', leverKnobGeo, matCore, false);
  leverKnob.position.set(0.18 * S, L.plinthH + consoleBaseH + 0.16 * S, consoleZ + 0.118 * S);
  animGroup.add(leverKnob);
  leverKnobGeo.dispose();

  // Spinning Chrono-Core Crystal mounted in brass cage above console (`core_pivot`)
  const corePivotY = L.plinthH + consoleBaseH + 0.44 * S;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, corePivotY, consoleZ - 0.04 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.015, bobHz: 0.9 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072 * S, 0)));
  coreCrystalGeo.scale(0.85, 1.45, 0.85);
  const coreCrystal = markNamedPart(makeMesh('chrono_core_crystal', coreCrystalGeo, matCore, false));
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreOrbitGeo = new THREE.TorusGeometry(0.105 * S, 0.009 * S, 8, 18);
  const coreOrbit = makeMesh('chrono_core_ring', coreOrbitGeo, matBrass, false);
  coreOrbit.rotation.x = 0.65;
  corePivot.add(coreOrbit);
  coreOrbitGeo.dispose();

  // Brass cradle struts linking console box to core cage
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `core_cage_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.12 * S, L.plinthH + consoleBaseH + 0.25 * S, consoleZ - 0.04 * S],
      [sx * 0.10 * S, corePivotY + 0.13 * S, consoleZ - 0.04 * S],
      0.010 * S, matBrass, { embed: 0.015 * S, parent: animGroup }
    );
  }

  // --- 6. Illuminated Marquee Sign Box, Tiered Crown Roof & Temporal Beacon ---
  const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.07 * S, L.marqueeH, L.boothD + 0.07 * S, 0.016 * S, 2, smoothVal));
  const marqueeBox = markNamedPart(makeMesh('booth_marquee_box', marqueeGeo, matTrim));
  marqueeBox.position.set(0, L.marqueeY, 0);
  animGroup.add(marqueeBox);
  marqueeGeo.dispose();

  mountSurfaceDecal('marquee_sign_front', marqueeBox, matMarqueeDecal, [L.boothW * 0.84, L.marqueeH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('marquee_sign_back', marqueeBox, matMarqueeDecal, [L.boothW * 0.84, L.marqueeH * 0.72], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const roofLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.12 * S, L.roofLowerH, L.boothD + 0.12 * S, 0.018 * S, 2, smoothVal, 0.84));
  const roofLower = markNamedPart(makeMesh('booth_roof_lower', roofLowerGeo, matBody));
  roofLower.position.set(0, L.roofBaseY + L.roofLowerH * 0.5, 0);
  animGroup.add(roofLower);
  roofLowerGeo.dispose();

  const roofUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW * 0.80, L.roofUpperH, L.boothD * 0.80, 0.016 * S, 2, smoothVal, 0.66));
  const roofUpper = markNamedPart(makeMesh('booth_roof_upper', roofUpperGeo, matBody));
  roofUpper.position.set(0, L.roofBaseY + L.roofLowerH + L.roofUpperH * 0.5 - 0.006 * S, 0);
  animGroup.add(roofUpper);
  roofUpperGeo.dispose();

  // Roof Temporal Beacon Lantern
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.38, 0], [L.rBeacon * 1.28, 0.036 * S], [L.rBeacon * 1.05, 0.048 * S], [0, 0.048 * S]
  ], lodSeg(18, 12));
  const beaconBase = makeMesh('roof_beacon_base', beaconBaseGeo, matBrass);
  beaconBase.position.set(0, L.roofTopY - 0.012 * S, 0);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.58, 0.01 * S], [L.rBeacon * 0.64, L.beaconH * 0.42], [L.rBeacon * 0.42, L.beaconH * 0.68], [0, L.beaconH * 0.74]
  ], lodSeg(14, 10));
  const beaconCore = markNamedPart(makeMesh('roof_beacon_core', beaconCoreGeo, matCore, false));
  beaconCore.position.set(0, L.roofTopY + 0.028 * S, 0);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconGlassGeo = makeLatheProfile([
    [0, 0], [L.rBeacon, 0], [L.rBeacon * 1.04, L.beaconH * 0.45], [L.rBeacon * 0.86, L.beaconH * 0.76], [0, L.beaconH * 0.82]
  ], lodSeg(18, 12));
  const beaconGlass = makeMesh('roof_beacon_glass', beaconGlassGeo, matGlass, false);
  beaconGlass.position.set(0, L.roofTopY + 0.028 * S, 0);
  animGroup.add(beaconGlass);
  beaconGlassGeo.dispose();

  const beaconCapGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.16, 0], [L.rBeacon * 0.88, 0.032 * S], [0.024 * S, 0.068 * S], [0.012 * S, 0.125 * S], [0, 0.145 * S]
  ], lodSeg(16, 10));
  const beaconCap = markNamedPart(makeMesh('roof_beacon_finial', beaconCapGeo, matBrass));
  beaconCap.position.set(0, L.roofTopY + L.beaconH * 0.76 + 0.022 * S, 0);
  animGroup.add(beaconCap);
  beaconCapGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const rx = Math.cos(ang) * (L.rBeacon * 1.08);
    const rz = Math.sin(ang) * (L.rBeacon * 1.08);
    makeStrutBetween(
      `beacon_cage_rib_${i + 1}`,
      [rx, L.roofTopY + 0.022 * S, rz],
      [rx * 0.92, L.roofTopY + L.beaconH * 0.78 + 0.025 * S, rz * 0.92],
      0.008 * S, matBrass, { embed: 0.012 * S, parent: animGroup }
    );
  }

  // --- 7. Rear Chrono-Exhaust Manifold & Maintenance Junction (`back_34` Hero Detail) ---
  const juncW = 0.42 * S;
  const juncH = 0.48 * S;
  const juncD = 0.095 * S;
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(juncW, juncH, juncD, 0.042 * S, 0.024 * S, 0.010 * S, { upAxis: '-z' }));
  const rearBox = markNamedPart(makeMesh('rear_chrono_junction_box', rearBoxGeo, matTrim));
  rearBox.position.set(0, L.plinthH + L.lowerWallH * 0.54, -L.wallCenterOff - L.wallT * 0.5 - juncD * 0.42);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  mountSurfaceDecal('rear_serial_plate', rearBox, matPlateDecal, [0.26 * S, 0.125 * S], {
    face: '-z',
    offsetUV: [0, 0.06 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearPipeGeo = makeTaperedTube([
    [-0.24 * S, L.plinthH + 0.16 * S, -L.wallCenterOff - L.wallT * 0.5 - 0.03 * S],
    [-0.28 * S, L.plinthH + 0.28 * S, -L.wallCenterOff - L.wallT * 0.5 - 0.08 * S],
    [-0.28 * S, L.plinthH + L.cabinH - 0.06 * S, -L.wallCenterOff - L.wallT * 0.5 - 0.08 * S],
    [-0.20 * S, L.marqueeY, -L.wallCenterOff - L.wallT * 0.35]
  ], 0.022 * S, 16, 10);
  const rearPipe = markNamedPart(makeMesh('rear_flux_conduit', rearPipeGeo, matCopper));
  animGroup.add(rearPipe);
  rearPipeGeo.dispose();

  const ventLouverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.4));
  for (let vi = 0; vi < 3; vi++) {
    const vl = makeMesh(`rear_vent_louver_${vi + 1}`, ventLouverGeo, matBrass);
    vl.position.set(0, L.plinthH + L.lowerWallH * 0.30 + vi * 0.042 * S, -L.wallCenterOff - L.wallT * 0.5 - juncD * 0.88);
    vl.rotation.x = 0.32;
    animGroup.add(vl);
  }
  ventLouverGeo.dispose();

  // --- 8. Optional External Chrono-Coils, Harmonic Roof Rings & Asymmetric Dish (`hasChronoCoils`) ---
  if (L.hasChronoCoils) {
    const coilGeo = makeLatheProfile([
      [0, -0.22 * S], [L.rCoil * 0.72, -0.22 * S], [L.rCoil * 0.88, -0.17 * S],
      [L.rCoil * 0.65, -0.13 * S], [L.rCoil * 1.05, -0.09 * S], [L.rCoil * 0.65, -0.05 * S],
      [L.rCoil * 1.05, 0], [L.rCoil * 0.65, 0.05 * S], [L.rCoil * 1.05, 0.09 * S],
      [L.rCoil * 0.65, 0.13 * S], [L.rCoil * 0.88, 0.17 * S], [L.rCoil * 0.55, 0.22 * S], [0, 0.22 * S]
    ], lodSeg(16, 10));
    const coilGlowGeo = new THREE.TorusGeometry(L.rCoil * 0.86, 0.011 * S, 8, 16);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const coilX = sx * (L.wallCenterOff + L.wallT * 0.5 + L.rCoil + 0.045 * S);
      const coilY = L.plinthH + L.lowerWallH + 0.18 * S;
      const coil = markNamedPart(makeMesh(`chrono_side_coil_${sideTag}`, coilGeo, matCopper));
      coil.position.set(coilX, coilY, 0);
      animGroup.add(coil);

      for (const [gi, gy] of [-0.05 * S, 0.05 * S].entries()) {
        const cg = makeMesh(`coil_glow_ring_${sideTag}_${gi + 1}`, coilGlowGeo, matCore, false);
        cg.rotation.x = Math.PI * 0.5;
        cg.position.set(coilX, coilY + gy, 0);
        animGroup.add(cg);
      }

      for (const [bi, by] of [-0.15 * S, 0.15 * S].entries()) {
        makeStrutBetween(
          `coil_bracket_${sideTag}_${bi + 1}`,
          [sx * L.wallCenterOff, coilY + by, 0],
          [coilX, coilY + by, 0],
          0.018 * S, matBrass, { embed: 0.02 * S, parent: animGroup }
        );
      }

      const conduitGeo = makeTaperedTube([
        [coilX, coilY + 0.20 * S, 0],
        [coilX, L.plinthH + L.cabinH - 0.04 * S, -0.06 * S],
        [sx * (L.boothW * 0.46), L.marqueeY, -0.06 * S]
      ], 0.016 * S, 12, 8);
      const conduit = makeMesh(`coil_conduit_${sideTag}`, conduitGeo, matBrass);
      animGroup.add(conduit);
      conduitGeo.dispose();
    }
    coilGeo.dispose();
    coilGlowGeo.dispose();

    // Twin Harmonic Roof Rings around Temporal Beacon
    const rRingOuter = L.rBeacon * 2.45;
    const roofRingGeo = new THREE.TorusGeometry(rRingOuter, 0.016 * S, 8, lodSeg(26, 16));
    const roofRing = markNamedPart(makeMesh('roof_harmonic_ring_outer', roofRingGeo, matBrass));
    roofRing.rotation.x = Math.PI * 0.5;
    roofRing.position.set(0, L.roofTopY + 0.095 * S, 0);
    animGroup.add(roofRing);
    roofRingGeo.dispose();

    const roofRingGlowGeo = new THREE.TorusGeometry(L.rBeacon * 1.85, 0.011 * S, 8, lodSeg(22, 14));
    const roofRingGlow = makeMesh('roof_harmonic_ring_glow', roofRingGlowGeo, matCore, false);
    roofRingGlow.rotation.x = Math.PI * 0.5;
    roofRingGlow.position.set(0, L.roofTopY + 0.145 * S, 0);
    animGroup.add(roofRingGlow);
    roofRingGlowGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5;
      makeStrutBetween(
        `roof_ring_strut_${i + 1}`,
        [Math.cos(ang) * (L.boothW * 0.26), L.roofTopY - 0.015 * S, Math.sin(ang) * (L.boothW * 0.26)],
        [Math.cos(ang) * rRingOuter, L.roofTopY + 0.095 * S, Math.sin(ang) * rRingOuter],
        0.011 * S, matTrim, { embed: 0.014 * S, parent: animGroup }
      );
    }

    // Macro Asymmetric Focal Accent: +X Upper Chrono-Dish Antenna
    const dishBaseX = L.boothW * 0.44;
    const dishBaseY = L.roofBaseY + L.roofLowerH * 0.65;
    const dishBaseZ = -L.boothD * 0.26;
    makeStrutBetween(
      'chrono_dish_mast',
      [dishBaseX - 0.04 * S, dishBaseY, dishBaseZ],
      [dishBaseX + 0.14 * S, dishBaseY + 0.24 * S, dishBaseZ - 0.04 * S],
      0.014 * S, matBrass, { embed: 0.018 * S, parent: animGroup }
    );
    const dishGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0.025 * S], [0.135 * S, 0.062 * S], [0.125 * S, 0.068 * S], [0, 0.012 * S]
    ], 16);
    const dishMesh = markNamedPart(makeMesh('chrono_asymmetric_dish', dishGeo, matBrass));
    dishMesh.position.set(dishBaseX + 0.14 * S, dishBaseY + 0.24 * S, dishBaseZ - 0.04 * S);
    dishMesh.rotation.set(0.35, 0.45, -0.68);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const dishTipGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const dishTip = makeMesh('chrono_dish_tip', dishTipGeo, matCore, false);
    dishTip.position.set(dishBaseX + 0.19 * S, dishBaseY + 0.29 * S, dishBaseZ - 0.01 * S);
    animGroup.add(dishTip);
    dishTipGeo.dispose();
  }

  rivetGeo.dispose();

  // --- 9. Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.024 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofTopY + L.beaconH + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH + consoleBaseH + 0.052 * S, consoleZ + 0.065 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_booth_body',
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