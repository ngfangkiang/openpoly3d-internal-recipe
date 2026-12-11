// Asset: cyberpunk_neon_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Cantilevered cyberpunk street neon marquee pylon with recessed glowing display, 3D neon tubes,
// optional hanging sub-sign & rooftop neon chevron crown, and full rear transformer/conduit detail.

export const meta = {
  id: 'cyberpunk_neon_sign',
  name: 'Cyberpunk Neon Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_emissive_signage', 'customizable_colorway', 'street_landmark'],
  sceneTags: ['cyberpunk', 'neon', 'sign', 'billboard', 'street', 'scifi', 'night', 'marquee'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front street-facing plinth apron for street clutter or puddle decals',
    top_stack: 'Top marquee mount point for status beacons, pigeons, or small roof props',
    slot_1: 'Right-flank accessory bracket for small holo emitters or street sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neo_tokyo',
      options: ['neo_tokyo', 'chrome_amber', 'acid_synth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.10,
      min: 2.50,
      max: 3.80,
      step: 0.10
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.10,
      max: 2.00,
      step: 0.10
    },
    hasSubSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Neo-Tokyo Street Pylon',
      values: { colorway: 'neo_tokyo', accentColor: '', signHeight: 3.10, signWidth: 1.50, hasSubSign: true, hasTopCrown: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Alley Sign',
      values: { colorway: 'chrome_amber', accentColor: '', signHeight: 2.50, signWidth: 1.10, hasSubSign: false, hasTopCrown: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Boulevard Marquee',
      values: { colorway: 'acid_synth', accentColor: '', signHeight: 3.80, signWidth: 2.00, hasSubSign: true, hasTopCrown: true, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'neo_tokyo', accentColor: '#00E5FF', signHeight: 3.20, signWidth: 1.60, hasSubSign: true, hasTopCrown: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Amber Noodle Banner',
      values: { colorway: 'chrome_amber', accentColor: '#FF9E2C', signHeight: 3.40, signWidth: 1.30, hasSubSign: true, hasTopCrown: false, nightMode: false }
    }
  },
  relatedAssets: [
    'cyberpunk_vending_machine',
    'cyberpunk_street_lamp',
    'wall_mounted_holo_poster',
    'neon_alley_junction_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neo_tokyo', 'chrome_amber', 'acid_synth'], 'neo_tokyo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.50, 3.80, 3.10);
  const signWidth = clamp(options.signWidth, 1.10, 2.00, 1.50);
  const hasSubSign = options.hasSubSign !== undefined ? Boolean(options.hasSubSign) : true;
  const hasTopCrown = options.hasTopCrown !== undefined ? Boolean(options.hasTopCrown) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, signHeight, signWidth, hasSubSign, hasTopCrown, nightMode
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
    neo_tokyo:    { chassis: '#2B313C', trim: '#D9436B', concrete: '#6A717D', steel: '#9AA6B5', neonA: '#00E5FF', neonB: '#FF3B6B', bg: '#0E1424' },
    chrome_amber: { chassis: '#32363E', trim: '#D49A3A', concrete: '#72767E', steel: '#B4BFC9', neonA: '#FF9E2C', neonB: '#00E5FF', bg: '#1A130D' },
    acid_synth:   { chassis: '#252B36', trim: '#42B883', concrete: '#626B75', steel: '#95A3B3', neonA: '#39FF88', neonB: '#FF3BF2', bg: '#0D1C18' }
  };
  const pal = PALETTES[colorway] || PALETTES.neo_tokyo;
  const neonAHex = resolveHex(accentColor, pal.neonA);
  const neonBHex = pal.neonB;

  const smooth = roleProfile.smoothness || 2.35;
  const plinthW = Math.max(0.86, signWidth * 0.58);
  const plinthH = 0.34;
  const plinthD = 0.62;
  const plateH = 0.045;
  const rPost = 0.082;
  const postX = -signWidth * 0.34;
  const signCenterX = 0.10;
  const mainSignW = signWidth;
  const mainSignH = clamp(signHeight * 0.30, 0.78, 1.12, 0.92);
  const mainSignD = 0.24;
  const crownReserveH = hasTopCrown ? 0.54 : 0.14;
  const mainSignY = signHeight - crownReserveH - mainSignH * 0.5;
  const postTopY = mainSignY + mainSignH * 0.5 + 0.12;
  const subSignW = mainSignW * 0.66;
  const subSignH = 0.28;
  const subSignD = 0.14;
  const subSignGap = 0.14;
  const subSignY = mainSignY - mainSignH * 0.5 - subSignGap - subSignH * 0.5;
  const rTube = 0.014;
  const rConduit = 0.022;
  const rBeacon = 0.028;

  const L = strictLayout({
    smooth, plinthW, plinthH, plinthD, plateH, rPost, postX, signCenterX,
    mainSignW, mainSignH, mainSignD, crownReserveH, mainSignY, postTopY,
    subSignW, subSignH, subSignD, subSignGap, subSignY,
    rTube, rConduit, rBeacon, hasSubSign, hasTopCrown
  });

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matChassis = makeMat('mat_sign_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.76,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.18, hdrMetalness: 0.42
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matNeonA = makeMat('mat_neon_primary', 'emissive_core', {
    color: neonAHex, roughness: 0.14, metalness: 0.08,
    emissive: neonAHex, emissiveIntensity: nightMode ? 1.85 : 0.38,
    dayEmissive: neonAHex, dayEmissiveIntensity: 0.38,
    nightEmissive: neonAHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matNeonB = makeMat('mat_neon_secondary', 'emissive_core', {
    color: neonBHex, roughness: 0.14, metalness: 0.08,
    emissive: neonBHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: neonBHex, dayEmissiveIntensity: 0.30,
    nightEmissive: neonBHex, nightEmissiveIntensity: 1.55
  });

  const matMainDecal = makeCanvasDecal('mat_sign_display_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
      bgColor: pal.bg, primaryColor: neonAHex, accentColor: neonBHex, transparentBg: false
    });
    ctx2d.strokeStyle = neonAHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = neonBHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = neonBHex;
    ctx2d.fillRect(36, 36, 110, 32);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 09', 91, 52, 98);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CYBER CAFE', w * 0.5, h * 0.50, w - 84);

    ctx2d.fillStyle = neonAHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SYNTH NOODLES · NETDECK · 24H', w * 0.5, h * 0.78, w - 92);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.24, metalness: 0.10,
    emissive: neonAHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: neonAHex, dayEmissiveIntensity: 0.22,
    nightEmissive: neonAHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matSubDecal = makeCanvasDecal('mat_subsign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = neonBHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPEN · 24/7', w * 0.5, h * 0.52, w - 36);
  }, {
    width: 256, height: 96, transparent: false, roughness: 0.26, metalness: 0.10,
    emissive: neonBHex, emissiveIntensity: nightMode ? 1.10 : 0.20,
    dayEmissive: neonBHex, dayEmissiveIntensity: 0.20,
    nightEmissive: neonBHex, nightEmissiveIntensity: 1.10
  });

  const matHazardDecal = makeCanvasDecal('mat_sign_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 18, 0);
      ctx2d.lineTo(sx + 18 - 22, 26);
      ctx2d.lineTo(sx - 22, 26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.56, w - 28);
    ctx2d.fillStyle = '#D0D8E4';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('HV-440V // UNIT 09', w * 0.5, h * 0.80, w - 28);
  }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo;
    const nA = rHex(applied.accentColor, p.neonA);
    const nB = p.neonB;
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_chassis) matByName.mat_sign_chassis.color.set(p.chassis);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.steel);
    if (matByName.mat_neon_primary) {
      matByName.mat_neon_primary.color.set(nA);
      setDayEmissive(matByName.mat_neon_primary, nA, 0.38);
      setNightEmissive(matByName.mat_neon_primary, nA, 1.85);
    }
    if (matByName.mat_neon_secondary) {
      matByName.mat_neon_secondary.color.set(nB);
      setDayEmissive(matByName.mat_neon_secondary, nB, 0.30);
      setNightEmissive(matByName.mat_neon_secondary, nB, 1.55);
    }
    if (matByName.mat_sign_display_decal) {
      setDayEmissive(matByName.mat_sign_display_decal, nA, 0.22);
      setNightEmissive(matByName.mat_sign_display_decal, nA, 1.15);
    }
    if (matByName.mat_subsign_decal) {
      setDayEmissive(matByName.mat_subsign_decal, nB, 0.20);
      setNightEmissive(matByName.mat_subsign_decal, nB, 1.10);
    }
  });

  // 1. Concrete Street Plinth & Bolted Steel Baseplate
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032, {
    segments: 2, smoothness: L.smooth, taper: 0.90
  }));
  const plinthMesh = markNamedPart(makeMesh('sign_plinth_base', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.82, L.plateH, L.plinthD * 0.78, 0.012, 2, 2.6));
  const basePlate = markNamedPart(makeMesh('sign_base_plate', basePlateGeo, matChassis));
  basePlate.position.set(0, L.plinthH + L.plateH * 0.5 - 0.008, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.022, 0], [0.022, 0.024], [0.016, 0.032], [0, 0.032]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.plinthW * 0.33), L.plinthH + L.plateH - 0.012, sz * (L.plinthD * 0.30));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.88, 0.075, 0.055, 0.012, 1, 2.6));
  const frontBumper = makeMesh('plinth_front_bumper', bumperGeo, matTrim);
  frontBumper.position.set(0, 0.065, L.plinthD * 0.48);
  animGroup.add(frontBumper);
  bumperGeo.dispose();

  mountSurfaceDecal('plinth_hazard_plate', plinthMesh, matHazardDecal, [0.34, 0.14], {
    face: '+z',
    offsetUV: [0, 0.04],
    surfaceOffset: 0.006,
    parent: animGroup
  });

  // 2. Main Vertical Stanchion Column, Reinforcement Collars & Cantilever Truss
  const postH = L.postTopY - L.plinthH * 0.6;
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.38, 0],
    [L.rPost * 1.38, 0.12],
    [L.rPost * 1.12, 0.22],
    [L.rPost, 0.28],
    [L.rPost, postH - 0.06],
    [L.rPost * 1.16, postH - 0.04],
    [L.rPost * 1.16, postH],
    [0, postH]
  ], 12);
  const postMesh = markNamedPart(makeMesh('sign_main_stanchion', postGeo, matChassis));
  postMesh.position.set(L.postX, L.plinthH * 0.6, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.55, 0.068, L.rPost * 2.55, 0.012, 2, 2.5));
  for (const [ci, cy] of [[1, L.plinthH + 0.46], [2, L.mainSignY - L.mainSignH * 0.5 - 0.06], [3, L.mainSignY + L.mainSignH * 0.5 - 0.04]]) {
    const collar = makeMesh(`stanchion_collar_${ci}`, collarGeo, matTrim);
    collar.position.set(L.postX, cy, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // Horizontal cantilever arms & diagonal brace struts
  const armTopY = L.mainSignY + L.mainSignH * 0.34;
  const armBotY = L.mainSignY - L.mainSignH * 0.34;
  const armEndX = L.signCenterX + L.mainSignW * 0.36;
  makeStrutBetween('cantilever_arm_top', [L.postX, armTopY, -0.02], [armEndX, armTopY, -0.02], 0.034, matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });
  makeStrutBetween('cantilever_arm_bot', [L.postX, armBotY, -0.02], [armEndX, armBotY, -0.02], 0.034, matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });
  makeStrutBetween('cantilever_diag_brace', [L.postX, L.mainSignY - L.mainSignH * 0.5 - 0.42, 0], [L.signCenterX + L.mainSignW * 0.16, L.mainSignY - L.mainSignH * 0.5 + 0.02, 0], 0.028, matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });
  makeStrutBetween('cantilever_upper_tie', [L.postX, L.postTopY - 0.05, 0], [L.signCenterX + L.mainSignW * 0.24, L.mainSignY + L.mainSignH * 0.5 - 0.02, 0], 0.022, matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });

  // 3. Main Marquee Housing, Recessed Display, Protective Glass & Corner Hardware
  const frameGeo = makeRecessedPanel(L.mainSignW, L.mainSignH, L.mainSignD, 0.075, 0.055, 0.018, { upAxis: '+z' });
  const mainHousing = markNamedPart(makeMesh('sign_main_housing', frameGeo, matChassis));
  mainHousing.position.set(L.signCenterX, L.mainSignY, 0);
  animGroup.add(mainHousing);
  frameGeo.dispose();

  const innerW = L.mainSignW - 0.155;
  const innerH = L.mainSignH - 0.155;
  const backingGeo = makeRoundedBox(innerW, innerH, 0.016, 0.004, 1, 2.4);
  const displayBacking = markNamedPart(makeMesh('sign_display_backing', backingGeo, matChassis));
  displayBacking.position.set(L.signCenterX, L.mainSignY, L.mainSignD * 0.5 - 0.055 + 0.008);
  animGroup.add(displayBacking);
  backingGeo.dispose();

  mountSurfaceDecal('sign_main_graphic', displayBacking, matMainDecal, [innerW * 0.98, innerH * 0.98], {
    face: '+z',
    surfaceOffset: 0.003,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(innerW + 0.01, innerH + 0.01, 0.010, 0.003, 1, 2.4);
  const frontGlass = markNamedPart(makeMesh('sign_front_glass', glassGeo, matGlass, false));
  frontGlass.position.set(L.signCenterX, L.mainSignY, L.mainSignD * 0.5 - 0.016);
  animGroup.add(frontGlass);
  glassGeo.dispose();

  // Corner bumper brackets & chunky rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, L.mainSignD + 0.026, 0.014, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cMesh = makeMesh(`sign_corner_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matTrim);
      cMesh.position.set(L.signCenterX + sx * (L.mainSignW * 0.5 - 0.032), L.mainSignY + sy * (L.mainSignH * 0.5 - 0.032), 0);
      animGroup.add(cMesh);

      const rMesh = makeMesh(`sign_rivet_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
      rMesh.position.set(L.signCenterX + sx * (L.mainSignW * 0.5 - 0.032), L.mainSignY + sy * (L.mainSignH * 0.5 - 0.032), L.mainSignD * 0.5 + 0.015);
      animGroup.add(rMesh);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Top rain-shield hood (top_down & silhouette polish)
  const hoodPts = [
    [-L.mainSignW * 0.52, 0],
    [L.mainSignW * 0.52, 0],
    [L.mainSignW * 0.46, 0.068],
    [-L.mainSignW * 0.46, 0.068]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.mainSignD + 0.09, 0.010, {
    axis: 'z', cornerRadius: 0.012, bevelSegments: 1
  }));
  const rainHood = markNamedPart(makeMesh('sign_rain_hood', hoodGeo, matChassis));
  rainHood.position.set(L.signCenterX, L.mainSignY + L.mainSignH * 0.5 - 0.008, 0.022);
  animGroup.add(rainHood);
  hoodGeo.dispose();

  // 4. Sculpted 3D Neon Tubes & Standoff Clips
  const tubeHalfW = L.mainSignW * 0.5 - 0.036;
  const tubeHalfH = L.mainSignH * 0.5 - 0.036;
  const tubeZ = L.mainSignD * 0.5 + 0.028;
  const borderPts = [
    [L.signCenterX - tubeHalfW, L.mainSignY - tubeHalfH, tubeZ],
    [L.signCenterX + tubeHalfW, L.mainSignY - tubeHalfH, tubeZ],
    [L.signCenterX + tubeHalfW, L.mainSignY + tubeHalfH, tubeZ],
    [L.signCenterX - tubeHalfW, L.mainSignY + tubeHalfH, tubeZ]
  ];
  const borderTubeGeo = makeTaperedTube(borderPts, L.rTube, 36, 8, { closed: true });
  const borderTube = markNamedPart(makeMesh('neon_border_tube', borderTubeGeo, matNeonA, false));
  animGroup.add(borderTube);
  borderTubeGeo.dispose();

  for (const [si, sx, sy] of [
    [1, -tubeHalfW * 0.65, tubeHalfH], [2, tubeHalfW * 0.65, tubeHalfH],
    [3, -tubeHalfW * 0.65, -tubeHalfH], [4, tubeHalfW * 0.65, -tubeHalfH],
    [5, -tubeHalfW, 0], [6, tubeHalfW, 0]
  ]) {
    makeStrutBetween(
      `neon_standoff_${si}`,
      [L.signCenterX + sx, L.mainSignY + sy, L.mainSignD * 0.5 - 0.012],
      [L.signCenterX + sx, L.mainSignY + sy, tubeZ],
      0.009, matSteel, { embed: 0.006, radialSeg: 6, parent: animGroup }
    );
  }

  // Asymmetric +X side wing fin with sculpted neon lightning accent
  const wingX = L.signCenterX + L.mainSignW * 0.5 + 0.095;
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.095, -L.mainSignH * 0.34],
    [0.085, -L.mainSignH * 0.22],
    [0.115, 0],
    [0.085, L.mainSignH * 0.24],
    [-0.095, L.mainSignH * 0.34]
  ], 0.055, 0.008, { axis: 'z', cornerRadius: 0.010, bevelSegments: 1 }));
  const sideWing = markNamedPart(makeMesh('sign_side_wing_fin', wingGeo, matChassis));
  sideWing.position.set(wingX, L.mainSignY, 0);
  animGroup.add(sideWing);
  wingGeo.dispose();

  const boltPts = [
    [wingX - 0.035, L.mainSignY + L.mainSignH * 0.22, 0.044],
    [wingX + 0.045, L.mainSignY + L.mainSignH * 0.04, 0.044],
    [wingX - 0.015, L.mainSignY + L.mainSignH * 0.02, 0.044],
    [wingX + 0.055, L.mainSignY - L.mainSignH * 0.20, 0.044]
  ];
  const boltTubeGeo = makeTaperedTube(boltPts, L.rTube * 0.92, 18, 8);
  const boltTube = markNamedPart(makeMesh('neon_side_lightning', boltTubeGeo, matNeonB, false));
  animGroup.add(boltTube);
  boltTubeGeo.dispose();

  makeStrutBetween('side_neon_clip_top', [wingX - 0.035, L.mainSignY + L.mainSignH * 0.22, 0.015], [wingX - 0.035, L.mainSignY + L.mainSignH * 0.22, 0.044], 0.008, matSteel, { embed: 0.005, radialSeg: 6, parent: animGroup });
  makeStrutBetween('side_neon_clip_bot', [wingX + 0.055, L.mainSignY - L.mainSignH * 0.20, 0.015], [wingX + 0.055, L.mainSignY - L.mainSignH * 0.20, 0.044], 0.008, matSteel, { embed: 0.005, radialSeg: 6, parent: animGroup });

  // 5. Rear Transformer Box, Cooling Fins & Curved Power Conduit (back_34 detail)
  const jBoxW = L.mainSignW * 0.44;
  const jBoxH = L.mainSignH * 0.56;
  const jBoxD = 0.15;
  const jBoxZ = -L.mainSignD * 0.5 - jBoxD * 0.5 + 0.015;
  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(jBoxW, jBoxH, jBoxD, 0.016, 2, 2.5));
  const junctionBox = markNamedPart(makeMesh('rear_transformer_box', jBoxGeo, matChassis));
  junctionBox.position.set(L.signCenterX + 0.04, L.mainSignY - 0.02, jBoxZ);
  animGroup.add(junctionBox);
  jBoxGeo.dispose();

  const finGeo = makeRoundedBox(0.018, jBoxH * 0.72, 0.042, 0.004, 1, 2.6);
  for (let fi = 0; fi < 5; fi++) {
    const fx = L.signCenterX + 0.04 - jBoxW * 0.30 + fi * (jBoxW * 0.15);
    const fin = makeMesh(`rear_cooling_fin_${fi + 1}`, finGeo, matSteel);
    fin.position.set(fx, L.mainSignY - 0.02, jBoxZ - jBoxD * 0.5 - 0.016);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.016, 8, 6);
  const statusLed = makeMesh('rear_status_led', ledGeo, matNeonB, false);
  statusLed.position.set(L.signCenterX + 0.04 + jBoxW * 0.36, L.mainSignY + jBoxH * 0.30, jBoxZ - jBoxD * 0.5 - 0.006);
  animGroup.add(statusLed);
  ledGeo.dispose();

  mountSurfaceDecal('rear_warning_decal', mainHousing, matHazardDecal, [L.mainSignW * 0.24, 0.16], {
    face: '-z',
    offsetUV: [-L.mainSignW * 0.30, -0.02],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  const conduitPts = [
    [L.postX - L.rPost * 0.85, L.plinthH + 0.06, -0.04],
    [L.postX - L.rPost * 1.18, L.plinthH + 0.55, -0.05],
    [L.postX - L.rPost * 1.18, L.mainSignY - 0.18, -0.06],
    [L.postX - 0.02, L.mainSignY - 0.04, jBoxZ],
    [L.signCenterX + 0.04 - jBoxW * 0.44, L.mainSignY - 0.02, jBoxZ]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 24, 8);
  const conduitMesh = markNamedPart(makeMesh('power_conduit_pipe', conduitGeo, matSteel));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 6. Optional Structure 1: Hanging Secondary Neon Sub-Sign
  if (L.hasSubSign) {
    const subFrameGeo = makeRecessedPanel(L.subSignW, L.subSignH, L.subSignD, 0.040, 0.032, 0.012, { upAxis: '+z' });
    const subHousing = markNamedPart(makeMesh('sub_sign_housing', subFrameGeo, matChassis));
    subHousing.position.set(L.signCenterX + 0.04, L.subSignY, 0);
    animGroup.add(subHousing);
    subFrameGeo.dispose();

    const subInnerW = L.subSignW - 0.088;
    const subInnerH = L.subSignH - 0.088;
    const subBackGeo = makeRoundedBox(subInnerW, subInnerH, 0.012, 0.003, 1, 2.4);
    const subBack = makeMesh('sub_sign_backing', subBackGeo, matChassis);
    subBack.position.set(L.signCenterX + 0.04, L.subSignY, L.subSignD * 0.5 - 0.032 + 0.006);
    animGroup.add(subBack);
    subBackGeo.dispose();

    mountSurfaceDecal('sub_sign_graphic', subBack, matSubDecal, [subInnerW * 0.98, subInnerH * 0.98], {
      face: '+z',
      surfaceOffset: 0.003,
      parent: animGroup
    });

    const subGlassGeo = makeRoundedBox(subInnerW + 0.008, subInnerH + 0.008, 0.008, 0.003, 1, 2.4);
    const subGlass = makeMesh('sub_sign_glass', subGlassGeo, matGlass, false);
    subGlass.position.set(L.signCenterX + 0.04, L.subSignY, L.subSignD * 0.5 - 0.010);
    animGroup.add(subGlass);
    subGlassGeo.dispose();

    // Twin suspension hanger rods & collars bridging main marquee underside to sub-sign top
    const chainTopY = L.mainSignY - L.mainSignH * 0.5 + 0.015;
    const chainBotY = L.subSignY + L.subSignH * 0.5 - 0.015;
    for (const [hi, sx] of [[1, -L.subSignW * 0.36], [2, L.subSignW * 0.36]]) {
      const hx = L.signCenterX + 0.04 + sx;
      makeStrutBetween(`sub_sign_hanger_${hi}`, [hx, chainTopY, 0], [hx, chainBotY, 0], 0.014, matSteel, { embed: 0.018, radialSeg: 8, parent: animGroup });
    }

    // Glowing lower neon accent tube with end caps
    const subTubeY = L.subSignY - L.subSignH * 0.5 - 0.024;
    const subTubeGeo = makeTaperedTube([
      [L.signCenterX + 0.04 - L.subSignW * 0.44, subTubeY, 0.022],
      [L.signCenterX + 0.04 + L.subSignW * 0.44, subTubeY, 0.022]
    ], L.rTube * 0.95, 10, 8);
    const subTube = markNamedPart(makeMesh('sub_sign_neon_bar', subTubeGeo, matNeonB, false));
    animGroup.add(subTube);
    subTubeGeo.dispose();

    for (const [ci, sx] of [[1, -L.subSignW * 0.42], [2, L.subSignW * 0.42]]) {
      const cx = L.signCenterX + 0.04 + sx;
      makeStrutBetween(`sub_neon_clip_${ci}`, [cx, L.subSignY - L.subSignH * 0.5 + 0.008, 0.012], [cx, subTubeY, 0.022], 0.009, matSteel, { embed: 0.006, radialSeg: 6, parent: animGroup });
    }
  }

  // 7. Optional Structure 2: Rooftop Neon Chevron Crown & Comms Antenna
  let crownTopY = L.mainSignY + L.mainSignH * 0.5 + 0.068;
  if (L.hasTopCrown) {
    const crownBaseY = L.mainSignY + L.mainSignH * 0.5 + 0.14;
    const crownW = L.mainSignW * 0.56;
    const crownH = 0.34;
    crownTopY = crownBaseY + crownH;

    for (const [ri, rx] of [[1, -crownW * 0.32], [2, crownW * 0.32]]) {
      makeStrutBetween(
        `crown_riser_${ri}`,
        [L.signCenterX + rx, L.mainSignY + L.mainSignH * 0.5 + 0.03, 0],
        [L.signCenterX + rx, crownBaseY + 0.04, 0],
        0.020, matSteel, { embed: 0.022, radialSeg: 8, parent: animGroup }
      );
    }

    const crownPts = [
      [-crownW * 0.50, 0],
      [crownW * 0.34, 0],
      [crownW * 0.52, crownH * 0.50],
      [crownW * 0.34, crownH],
      [-crownW * 0.50, crownH],
      [-crownW * 0.36, crownH * 0.50]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.09, 0.012, {
      axis: 'z', cornerRadius: 0.012, bevelSegments: 1
    }));
    const crownMesh = markNamedPart(makeMesh('sign_top_crown', crownGeo, matTrim));
    crownMesh.position.set(L.signCenterX, crownBaseY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const chevPts = [
      [L.signCenterX - crownW * 0.34, crownBaseY + crownH * 0.22, 0.064],
      [L.signCenterX + crownW * 0.24, crownBaseY + crownH * 0.22, 0.064],
      [L.signCenterX + crownW * 0.40, crownBaseY + crownH * 0.50, 0.064],
      [L.signCenterX + crownW * 0.24, crownBaseY + crownH * 0.78, 0.064],
      [L.signCenterX - crownW * 0.34, crownBaseY + crownH * 0.78, 0.064]
    ];
    const chevTubeGeo = makeTaperedTube(chevPts, L.rTube, 22, 8);
    const chevTube = markNamedPart(makeMesh('neon_crown_chevron', chevTubeGeo, matNeonA, false));
    animGroup.add(chevTube);
    chevTubeGeo.dispose();

    for (const [ci, cx, cy] of [
      [1, -crownW * 0.24, crownH * 0.22],
      [2, crownW * 0.24, crownH * 0.22],
      [3, -crownW * 0.24, crownH * 0.78],
      [4, crownW * 0.24, crownH * 0.78]
    ]) {
      makeStrutBetween(
        `crown_neon_clip_${ci}`,
        [L.signCenterX + cx, crownBaseY + cy, 0.038],
        [L.signCenterX + cx, crownBaseY + cy, 0.064],
        0.008, matSteel, { embed: 0.005, radialSeg: 6, parent: animGroup }
      );
    }

    // Asymmetric comms antenna mast on -X stanchion top
    const antTopY = L.postTopY + 0.48;
    makeStrutBetween('comms_antenna_mast', [L.postX, L.postTopY - 0.02, 0], [L.postX, antTopY, 0], [0.018, 0.008], matSteel, { embed: 0.015, radialSeg: 8, parent: animGroup });
    const beaconGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);
    const beaconMesh = markNamedPart(makeMesh('comms_antenna_beacon', beaconGeo, matNeonB, false));
    beaconMesh.position.set(L.postX, antTopY + L.rBeacon * 0.65, 0);
    animGroup.add(beaconMesh);
    beaconGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.signCenterX, crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [wingX + 0.115, L.mainSignY, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, basePlate, postMesh], {
    name: 'col_sign_plinth_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mainHousing, sideWing, junctionBox], {
    name: 'col_sign_marquee',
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