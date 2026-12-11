// Asset: urban_billboard | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Pivot: bottom-center
// Stylized chunky monopole urban billboard with recessed 512px poster, gooseneck floodlights, catwalk & rear truss

export const meta = {
  id: 'urban_billboard',
  name: 'Urban Highway Billboard',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['billboard', 'signage', 'city', 'street', 'urban', 'highway', 'neon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of billboard cornice for rooftop toppers, mascots, or beacons',
    wall_mount: 'Front lower monopole collar for auxiliary street signs or junction boxes',
    vfx_emitter: 'Tip of the rooftop beacon mast for aviation blink or spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_steel',
      options: ['metro_steel', 'sunset_retro', 'cyber_neon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.4,
      step: 0.1
    },
    lampCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasCatwalk: {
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
      min: 0.75,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Highway Billboard',
      values: { colorway: 'metro_steel', accentColor: '', boardWidth: 2.8, lampCount: 3, hasCatwalk: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Roadside Sign',
      values: { colorway: 'sunset_retro', accentColor: '', boardWidth: 2.2, lampCount: 2, hasCatwalk: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Expressway Hoarding',
      values: { colorway: 'metro_steel', accentColor: '', boardWidth: 3.4, lampCount: 4, hasCatwalk: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Cyber Night Billboard',
      values: { colorway: 'cyber_neon', accentColor: '#00E5FF', boardWidth: 3.0, lampCount: 4, hasCatwalk: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Amber Diner Sign',
      values: { colorway: 'sunset_retro', accentColor: '#FF9E2C', boardWidth: 2.5, lampCount: 2, hasCatwalk: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_neon_sign',
    'bus_stop_shelter',
    'highway_traffic_gantry',
    'sidewalk_poster_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_steel', 'sunset_retro', 'cyber_neon'], 'metro_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 2.2, 3.4, 2.8);
  const lampCount = clampInt(options.lampCount, 2, 4, 3);
  const hasCatwalk = options.hasCatwalk !== undefined ? Boolean(options.hasCatwalk) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, lampCount, hasCatwalk, nightMode, scale: scaleVal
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
    metro_steel: {
      concrete: '#828A94',
      frame: '#495464',
      darkSteel: '#2E3540',
      trim: '#E8A838',
      brass: '#D4A24C',
      lamp: '#FFF2CC',
      beacon: '#FF3B6B',
      posterBg: '#1C3B6E',
      posterBand: '#F2B83B',
      posterAccent: '#FF5A5F',
      posterHeadline: 'METRO EXPRESS',
      posterSub: 'OPENPOLY CITY · 24H'
    },
    sunset_retro: {
      concrete: '#8E8479',
      frame: '#C94A3E',
      darkSteel: '#3B3436',
      trim: '#F4C95D',
      brass: '#D8A24A',
      lamp: '#FFE3A8',
      beacon: '#FF9E2C',
      posterBg: '#2C2340',
      posterBand: '#FF7E47',
      posterAccent: '#FFD166',
      posterHeadline: 'SUNSET DRIVE',
      posterSub: 'CLASSIC DINER · EXIT 9'
    },
    cyber_neon: {
      concrete: '#606875',
      frame: '#2C3342',
      darkSteel: '#1E232E',
      trim: '#00E5FF',
      brass: '#9FAAB8',
      lamp: '#D9FBFF',
      beacon: '#FF3B6B',
      posterBg: '#12182B',
      posterBand: '#00E5FF',
      posterAccent: '#FF3B6B',
      posterHeadline: 'NEON PULSE',
      posterSub: 'SECTOR 07 · HYPERLINK'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.metro_steel;
  const trimHex = resolveHex(accentColor, pal.trim);
  const lampHex = resolveHex(accentColor, pal.lamp);
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const S = scaleVal;
  const plinthW = 1.16 * S;
  const plinthH = 0.34 * S;
  const plinthD = 1.04 * S;
  const plinthCapW = plinthW * 0.84;
  const plinthCapH = 0.075 * S;
  const plinthCapD = plinthD * 0.84;
  const basePlateW = 0.62 * S;
  const basePlateH = 0.048 * S;
  const basePlateD = 0.62 * S;
  const poleBaseY = plinthH + plinthCapH - 0.012 * S;
  const rPole = 0.185 * S;
  const poleZ = -0.11 * S;
  const boardW = boardWidth * S;
  const boardH = 1.48 * S;
  const boardD = 0.24 * S;
  const frameBorder = 0.105 * S;
  const recessDepth = 0.068 * S;
  const boardBotY = poleBaseY + 1.54 * S;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const boardCenterZ = 0.14 * S;
  const boardFrontZ = boardCenterZ + boardD * 0.5;
  const boardBackZ = boardCenterZ - boardD * 0.5;
  const poleH = (boardBotY + boardH * 0.62) - poleBaseY;
  const catwalkY = boardBotY - 0.15 * S;
  const catwalkW = boardW * 0.92;
  const catwalkD = 0.42 * S;
  const catwalkH = 0.046 * S;
  const catwalkZ = boardFrontZ + catwalkD * 0.5 + 0.05 * S;
  const railH = 0.46 * S;
  const beaconX = -boardW * 0.38;
  const beaconMastH = 0.56 * S;
  const beaconTipY = boardTopY + beaconMastH + 0.05 * S;

  const L = strictLayout({
    S,
    plinthW, plinthH, plinthD,
    plinthCapW, plinthCapH, plinthCapD,
    basePlateW, basePlateH, basePlateD,
    poleBaseY, rPole, poleZ, poleH,
    boardW, boardH, boardD, frameBorder, recessDepth,
    boardBotY, boardCenterY, boardTopY, boardCenterZ, boardFrontZ, boardBackZ,
    catwalkY, catwalkW, catwalkD, catwalkH, catwalkZ, railH,
    beaconX, beaconMastH, beaconTipY,
    lampCount, hasCatwalk
  });

  const matConcrete = makeMat('mat_billboard_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_billboard_frame', 'primary_surface', {
    color: pal.frame,
    roughness: 0.42,
    metalness: 0.34,
    hdrMetalness: 0.64,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matDarkSteel = makeMat('mat_billboard_dark_steel', 'metal_hardware', {
    color: pal.darkSteel,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matTrim = makeMat('mat_billboard_trim', 'secondary_trim', {
    color: trimHex,
    roughness: 0.36,
    metalness: 0.22,
    hdrMetalness: 0.48
  });
  const matBrass = makeMat('mat_billboard_bolts', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLampGlow = makeMat('mat_billboard_lamp_glow', 'emissive_core', {
    color: lampHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: lampHex,
    emissiveIntensity: nightMode ? 1.60 : 0.14,
    dayEmissive: lampHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });
  const matBeaconGlow = makeMat('mat_billboard_beacon', 'emissive_core', {
    color: pal.beacon,
    roughness: 0.12,
    metalness: 0.12,
    emissive: pal.beacon,
    emissiveIntensity: nightMode ? 1.70 : 0.20,
    dayEmissive: pal.beacon,
    dayEmissiveIntensity: 0.20,
    nightEmissive: pal.beacon,
    nightEmissiveIntensity: 1.70
  });

  const matPosterDecal = makeCanvasDecal('mat_billboard_poster', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.posterBg;
    ctx2d.fillRect(0, 0, w, h);

    // Stylized diagonal color blocks
    ctx2d.fillStyle = pal.posterBand;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.68);
    ctx2d.lineTo(w, h * 0.48);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    // Sunburst badge on left
    ctx2d.fillStyle = pal.posterAccent;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.16, h * 0.46, h * 0.26, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.16, h * 0.46, h * 0.14, 0, Math.PI * 2);
    ctx2d.fill();

    // Inner graphic frame border
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    // Bold headline and subtitle with explicit maxWidth
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.posterHeadline, w * 0.30, h * 0.38, w * 0.62);

    ctx2d.fillStyle = '#181E29';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText(pal.posterSub, w * 0.30, h * 0.72, w * 0.62);
  }, {
    width: 512,
    height: 256,
    roughness: 0.36,
    metalness: 0.04,
    transparent: false,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFF2DC',
    nightEmissiveIntensity: 0.26
  });

  const matHazardDecal = makeCanvasDecal('mat_billboard_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8A838';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#242933';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + 18, h);
      ctx2d.lineTo(sx + 18 + h * 0.7, 0);
      ctx2d.lineTo(sx + h * 0.7, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1E232E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);
  }, {
    width: 256,
    height: 64,
    roughness: 0.56,
    metalness: 0.04,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_steel;
    const tHex = rHex(applied.accentColor, p.trim);
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_billboard_concrete) matByName.mat_billboard_concrete.color.set(p.concrete);
    if (matByName.mat_billboard_frame) matByName.mat_billboard_frame.color.set(p.frame);
    if (matByName.mat_billboard_dark_steel) matByName.mat_billboard_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_billboard_trim) matByName.mat_billboard_trim.color.set(tHex);
    if (matByName.mat_billboard_bolts) matByName.mat_billboard_bolts.color.set(p.brass);
    if (matByName.mat_billboard_lamp_glow) {
      matByName.mat_billboard_lamp_glow.color.set(lHex);
      setDayEmissive(matByName.mat_billboard_lamp_glow, lHex, 0.14);
      setNightEmissive(matByName.mat_billboard_lamp_glow, lHex, 1.60);
    }
    if (matByName.mat_billboard_beacon) {
      matByName.mat_billboard_beacon.color.set(p.beacon);
      setDayEmissive(matByName.mat_billboard_beacon, p.beacon, 0.20);
      setNightEmissive(matByName.mat_billboard_beacon, p.beacon, 1.70);
    }
    if (matByName.mat_billboard_poster) {
      setDayEmissive(matByName.mat_billboard_poster, '#000000', 0.0);
      setNightEmissive(matByName.mat_billboard_poster, '#FFF2DC', 0.26);
    }
  });

  // ---- 1. Concrete Foundation Plinth & Anchor Baseplate ----
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.92, taperAnchor: 'bottom'
  });
  const plinthMesh = markNamedPart(makeMesh('billboard_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, L.poleZ * 0.45);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  mountSurfaceDecal('billboard_plinth_hazard', plinthMesh, matHazardDecal, [L.plinthW * 0.72, L.plinthH * 0.34], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const capGeo = makeRoundedBox(L.plinthCapW, L.plinthCapH, L.plinthCapD, 0.020 * S, {
    segments: 2, smoothness: smoothVal
  });
  const capMesh = makeMesh('billboard_plinth_cap', capGeo, matConcrete);
  capMesh.position.set(0, L.plinthH + L.plinthCapH * 0.5 - 0.010 * S, L.poleZ * 0.65);
  animGroup.add(capMesh);
  capGeo.dispose();

  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateD, 0.012 * S, {
    segments: 2, smoothness: 2.5
  }));
  const basePlate = markNamedPart(makeMesh('billboard_base_plate', basePlateGeo, matDarkSteel));
  basePlate.position.set(0, L.poleBaseY + L.basePlateH * 0.5 - 0.006 * S, L.poleZ);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.042 * S, 6);
  const gussetPts = [
    [0, 0],
    [0.14 * S, 0],
    [0.14 * S, 0.04 * S],
    [0.03 * S, 0.24 * S],
    [0, 0.24 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.036 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`base_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * L.basePlateW * 0.36, L.poleBaseY + L.basePlateH + 0.008 * S, L.poleZ + sz * L.basePlateD * 0.36);
      animGroup.add(bolt);
    }
    const gusset = makeMesh(`base_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matDarkSteel);
    gusset.position.set(sx * (L.rPole * 0.85), L.poleBaseY + L.basePlateH - 0.01 * S, L.poleZ);
    if (sx < 0) gusset.rotation.y = Math.PI;
    animGroup.add(gusset);
  }
  boltGeo.dispose();
  gussetGeo.dispose();

  // ---- 2. Main Monopole Steel Column & Collar Flanges ----
  const polePts = [
    [0, 0],
    [L.rPole * 1.06, 0],
    [L.rPole * 1.04, L.poleH * 0.10],
    [L.rPole * 0.96, L.poleH * 0.45],
    [L.rPole * 0.92, L.poleH * 0.92],
    [L.rPole * 0.96, L.poleH],
    [0, L.poleH]
  ];
  const poleGeo = makeLatheProfile(polePts, 16, null, 45);
  const poleMesh = markNamedPart(makeMesh('billboard_monopole', poleGeo, matDarkSteel));
  poleMesh.position.set(0, L.poleBaseY, L.poleZ);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032 * S],
    [L.rPole * 1.18, -0.032 * S],
    [L.rPole * 1.22, -0.014 * S],
    [L.rPole * 1.22, 0.014 * S],
    [L.rPole * 1.18, 0.032 * S],
    [0, 0.032 * S]
  ], 16, null, 35));
  for (const [ci, frac] of [0.22, 0.52].entries()) {
    const collar = makeMesh(`monopole_collar_${ci + 1}`, collarGeo, matTrim);
    collar.position.set(0, L.poleBaseY + L.poleH * frac, L.poleZ);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // ---- 3. Rear Service Ladder & Electrical Junction Box (Back-3/4 Polish) ----
  const ladderBotY = L.poleBaseY + 0.18 * S;
  const ladderTopY = L.boardBotY + 0.22 * S;
  const ladderZ = L.poleZ - L.rPole - 0.075 * S;
  const ladderHalfW = 0.135 * S;
  for (const [ri, sx] of [-1, 1].entries()) {
    makeStrutBetween(
      `service_ladder_rail_${ri + 1}`,
      [sx * ladderHalfW, ladderBotY, ladderZ],
      [sx * ladderHalfW, ladderTopY, ladderZ],
      0.016 * S,
      matDarkSteel,
      { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
    );
  }
  const rungCount = 6;
  for (let i = 0; i < rungCount; i++) {
    const ry = ladderBotY + ((i + 0.5) / rungCount) * (ladderTopY - ladderBotY);
    makeStrutBetween(
      `service_ladder_rung_${i + 1}`,
      [-ladderHalfW, ry, ladderZ],
      [ladderHalfW, ry, ladderZ],
      0.012 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
    if (i === 1 || i === 4) {
      for (const sx of [-1, 1]) {
        makeStrutBetween(
          `ladder_standoff_${i}_${sx > 0 ? 'l' : 'r'}`,
          [sx * ladderHalfW, ry, ladderZ],
          [sx * (L.rPole * 0.65), ry, L.poleZ - L.rPole * 0.45],
          0.013 * S,
          matDarkSteel,
          { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
  }

  const breakerGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.28 * S, 0.34 * S, 0.15 * S, 0.028 * S, 0.022 * S, 0.010 * S, { upAxis: '-z' }));
  const breakerBox = markNamedPart(makeMesh('rear_breaker_box', breakerGeo, matFrame));
  breakerBox.position.set(L.rPole + 0.12 * S, L.poleBaseY + 0.92 * S, L.poleZ - 0.02 * S);
  animGroup.add(breakerBox);
  breakerGeo.dispose();

  const breakerLed = makeMesh('breaker_status_led', new THREE.SphereGeometry(0.018 * S, 8, 6), matBeaconGlow, false);
  breakerLed.position.set(L.rPole + 0.18 * S, L.poleBaseY + 1.01 * S, L.poleZ - 0.095 * S);
  animGroup.add(breakerLed);

  const conduitGeo = makeTaperedTube([
    [L.rPole + 0.10 * S, L.poleBaseY + 1.07 * S, L.poleZ],
    [L.rPole + 0.12 * S, L.boardBotY - 0.15 * S, L.poleZ + 0.04 * S],
    [L.rPole + 0.08 * S, L.boardBotY + 0.12 * S, L.boardBackZ + 0.03 * S]
  ], 0.018 * S, 10, 8);
  const conduitMesh = makeMesh('rear_power_conduit', conduitGeo, matDarkSteel);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // ---- 4. Structural Y-Arms & Rear Steel Truss Cross-Bracing ----
  const trussZ = L.boardBackZ - 0.065 * S;
  const trussSpanX = L.boardW * 0.40;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `y_support_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.rPole * 0.60), L.boardBotY - 0.62 * S, L.poleZ],
      [sx * trussSpanX, L.boardBotY + 0.06 * S, L.boardBackZ + 0.04 * S],
      [0.056 * S, 0.044 * S],
      matDarkSteel,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `rear_truss_diag_up_${sx > 0 ? 'l' : 'r'}`,
      [0, L.boardCenterY - 0.12 * S, L.poleZ],
      [sx * trussSpanX, L.boardTopY - 0.14 * S, trussZ],
      0.030 * S,
      matDarkSteel,
      { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `rear_truss_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * trussSpanX, L.boardBotY + 0.12 * S, trussZ],
      [sx * trussSpanX, L.boardTopY - 0.12 * S, trussZ],
      0.034 * S,
      matFrame,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }
  makeStrutBetween(
    'rear_truss_top_bar',
    [-trussSpanX, L.boardTopY - 0.16 * S, trussZ - 0.018 * S],
    [trussSpanX, L.boardTopY - 0.16 * S, trussZ - 0.018 * S],
    0.028 * S,
    matDarkSteel,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rear_truss_bot_bar',
    [-trussSpanX, L.boardBotY + 0.16 * S, trussZ - 0.018 * S],
    [trussSpanX, L.boardBotY + 0.16 * S, trussZ - 0.018 * S],
    0.028 * S,
    matDarkSteel,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  // ---- 5. Recessed Billboard Cabinet, Trim Molding & 512px Poster ----
  const cabinetGeo = makeRecessedPanel(
    L.boardW, L.boardH, L.boardD,
    L.frameBorder, L.recessDepth, 0.020 * S,
    { upAxis: '+z' }
  );
  const cabinetMesh = markNamedPart(makeMesh('billboard_cabinet', cabinetGeo, matFrame));
  cabinetMesh.position.set(0, L.boardCenterY, L.boardCenterZ);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  mountSurfaceDecal(
    'billboard_front_poster',
    cabinetMesh,
    matPosterDecal,
    [L.boardW - L.frameBorder * 2.16, L.boardH - L.frameBorder * 2.16],
    {
      face: '+z',
      insideRecess: true,
      recessDepth: L.recessDepth,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    }
  );

  // Top & bottom accent cornice strips
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.09 * S, 0.068 * S, L.boardD + 0.055 * S, 0.014 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const topCornice = markNamedPart(makeMesh('billboard_top_cornice', corniceGeo, matTrim));
  topCornice.position.set(0, L.boardTopY + 0.020 * S, L.boardCenterZ);
  animGroup.add(topCornice);

  const botCornice = makeMesh('billboard_bottom_cornice', corniceGeo, matTrim);
  botCornice.position.set(0, L.boardBotY - 0.020 * S, L.boardCenterZ);
  animGroup.add(botCornice);
  corniceGeo.dispose();

  // Corner reinforcement plates + chunky 1.5x rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, L.boardD + 0.036 * S, 0.014 * S, {
    segments: 2, smoothness: 2.5
  }));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const corner = makeMesh(`cabinet_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matDarkSteel);
      corner.position.set(sx * (L.boardW * 0.5 - 0.04 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.04 * S), L.boardCenterZ);
      animGroup.add(corner);

      const rivet = makeMesh(`cabinet_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.boardW * 0.5 - 0.045 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.045 * S), L.boardFrontZ + 0.022 * S);
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Subtle localized neon accent tube along lower frame lip
  const neonStripGeo = makeRoundedBox(L.boardW * 0.72, 0.022 * S, 0.022 * S, 0.008 * S, { segments: 1, smoothness: 2.4 });
  const neonStrip = markNamedPart(makeMesh('billboard_neon_strip', neonStripGeo, matLampGlow, false));
  neonStrip.position.set(0, L.boardBotY - 0.020 * S, L.boardFrontZ + 0.034 * S);
  animGroup.add(neonStrip);
  neonStripGeo.dispose();

  // ---- 6. Asymmetric Rooftop Beacon Mast & Crown Fin (Top-Down & Silhouette Interest) ----
  makeStrutBetween(
    'rooftop_beacon_mast',
    [L.beaconX, L.boardTopY - 0.02 * S, L.boardCenterZ],
    [L.beaconX, L.boardTopY + L.beaconMastH, L.boardCenterZ],
    [0.024 * S, 0.014 * S],
    matDarkSteel,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  const beaconHousingGeo = makeLatheProfile([
    [0, 0],
    [0.046 * S, 0],
    [0.042 * S, 0.035 * S],
    [0.028 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 10);
  const beaconHousing = makeMesh('rooftop_beacon_housing', beaconHousingGeo, matDarkSteel);
  beaconHousing.position.set(L.beaconX, L.boardTopY + L.beaconMastH - 0.01 * S, L.boardCenterZ);
  animGroup.add(beaconHousing);
  beaconHousingGeo.dispose();

  const beaconBulb = markNamedPart(makeMesh('rooftop_beacon_bulb', new THREE.SphereGeometry(0.034 * S, 10, 8), matBeaconGlow, false));
  beaconBulb.position.set(L.beaconX, L.beaconTipY, L.boardCenterZ);
  animGroup.add(beaconBulb);

  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.26 * S, 0], [0.26 * S, 0], [0.18 * S, 0.16 * S], [-0.14 * S, 0.19 * S]],
    0.052 * S, 0.010 * S,
    { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const topperFin = makeMesh('rooftop_crown_fin', finGeo, matTrim);
  topperFin.position.set(L.boardW * 0.24, L.boardTopY + 0.042 * S, L.boardCenterZ);
  animGroup.add(topperFin);
  finGeo.dispose();

  // ---- 7. Overhead Gooseneck Floodlight Array (Structure Knob: lampCount) ----
  const hoodGeo = makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.054 * S, 0.045 * S],
    [0.105 * S, 0.135 * S],
    [0.092 * S, 0.145 * S],
    [0, 0.090 * S]
  ], 12, null, 40);
  const bulbGeo = new THREE.SphereGeometry(0.056 * S, 10, 8);
  const lampSpan = L.boardW * 0.72;

  for (let i = 0; i < L.lampCount; i++) {
    const t = L.lampCount === 1 ? 0.5 : i / (L.lampCount - 1);
    const lx = -lampSpan * 0.5 + t * lampSpan;
    const armPts = [
      [lx, L.boardTopY - 0.02 * S, L.boardCenterZ + 0.02 * S],
      [lx, L.boardTopY + 0.26 * S, L.boardFrontZ + 0.14 * S],
      [lx, L.boardTopY + 0.30 * S, L.boardFrontZ + 0.42 * S],
      [lx, L.boardTopY + 0.18 * S, L.boardFrontZ + 0.52 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.024 * S, 0.020 * S, 0.018 * S], 12, 8);
    const armMesh = makeMesh(`floodlight_arm_${i + 1}`, armGeo, matDarkSteel);
    animGroup.add(armMesh);
    armGeo.dispose();

    const hood = markNamedPart(makeMesh(`floodlight_hood_${i + 1}`, hoodGeo, matFrame));
    hood.position.set(lx, L.boardTopY + 0.18 * S, L.boardFrontZ + 0.52 * S);
    hood.rotation.x = Math.PI - 0.58;
    animGroup.add(hood);

    const bulb = makeMesh(`floodlight_bulb_${i + 1}`, bulbGeo, matLampGlow, false);
    bulb.position.set(lx, L.boardTopY + 0.085 * S, L.boardFrontZ + 0.465 * S);
    animGroup.add(bulb);
  }
  hoodGeo.dispose();
  bulbGeo.dispose();

  // ---- 8. Optional Service Catwalk & Safety Guardrail (Structure Knob: hasCatwalk) ----
  if (L.hasCatwalk) {
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.catwalkW, L.catwalkH, L.catwalkD, 0.010 * S, {
      segments: 1, smoothness: 2.4
    }));
    const deckMesh = markNamedPart(makeMesh('service_catwalk_deck', deckGeo, matDarkSteel));
    deckMesh.position.set(0, L.catwalkY, L.catwalkZ);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const ribGeo = makeRoundedBox(L.catwalkW * 0.94, 0.014 * S, 0.022 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
    for (const [ri, rzOff] of [-0.12 * S, 0, 0.12 * S].entries()) {
      const rib = makeMesh(`catwalk_tread_rib_${ri + 1}`, ribGeo, matFrame);
      rib.position.set(0, L.catwalkY + L.catwalkH * 0.5 + 0.004 * S, L.catwalkZ + rzOff);
      animGroup.add(rib);
    }
    ribGeo.dispose();

    // Support brackets connecting catwalk back to board & pole
    const bracketXs = [-L.catwalkW * 0.38, 0, L.catwalkW * 0.38];
    for (const [bi, bx] of bracketXs.entries()) {
      makeStrutBetween(
        `catwalk_tie_beam_${bi + 1}`,
        [bx, L.catwalkY - 0.01 * S, L.boardCenterZ],
        [bx, L.catwalkY - 0.01 * S, L.catwalkZ + L.catwalkD * 0.36],
        0.022 * S,
        matDarkSteel,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `catwalk_brace_${bi + 1}`,
        [bx, L.boardBotY - 0.01 * S, L.boardCenterZ + 0.04 * S],
        [bx, L.catwalkY - 0.01 * S, L.catwalkZ + L.catwalkD * 0.30],
        0.018 * S,
        matDarkSteel,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Front & side safety guardrail posts + top/mid rails
    const frontRailZ = L.catwalkZ + L.catwalkD * 0.44;
    const postXs = [-L.catwalkW * 0.48, -L.catwalkW * 0.16, L.catwalkW * 0.16, L.catwalkW * 0.48];
    for (const [pi, px] of postXs.entries()) {
      makeStrutBetween(
        `catwalk_post_${pi + 1}`,
        [px, L.catwalkY + L.catwalkH * 0.4, frontRailZ],
        [px, L.catwalkY + L.railH, frontRailZ],
        0.015 * S,
        matTrim,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }
    for (const [ri, yFrac] of [0.55, 1.0].entries()) {
      const ry = L.catwalkY + L.railH * yFrac;
      makeStrutBetween(
        `catwalk_front_rail_${ri + 1}`,
        [-L.catwalkW * 0.48, ry, frontRailZ],
        [L.catwalkW * 0.48, ry, frontRailZ],
        0.013 * S,
        matTrim,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
      for (const sx of [-1, 1]) {
        makeStrutBetween(
          `catwalk_side_rail_${ri + 1}_${sx > 0 ? 'l' : 'r'}`,
          [sx * L.catwalkW * 0.48, ry - 0.010 * S, L.boardFrontZ],
          [sx * L.catwalkW * 0.48, ry - 0.010 * S, frontRailZ],
          0.012 * S,
          matTrim,
          { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
  }

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.boardTopY + 0.055 * S, L.boardCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.poleBaseY + 0.85 * S, L.poleZ + L.rPole + 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_emitter', animGroup, [L.beaconX, L.beaconTipY + 0.03 * S, L.boardCenterZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, poleMesh], {
    name: 'col_billboard_column',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([cabinetMesh, topCornice, botCornice], {
    name: 'col_billboard_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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