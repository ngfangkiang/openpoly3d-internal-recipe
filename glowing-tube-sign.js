// Asset: glowing_tube_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized neon/glowing glass tube sign with recessed enamel bay,
// ceramic standoffs, side transformer conduit, optional rain hood, and day/night emissives.

export const meta = {
  id: 'glowing_tube_sign',
  name: 'Glowing Tube Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'illuminated_signage', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['sign', 'neon', 'glowing', 'tube', 'storefront', 'billboard', 'night', 'urban'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of sign housing for rooftop beacons, antennas, or pigeons',
    slot_1: 'Right-side transformer conduit port for external power cables or status FX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_magenta',
      options: ['cyber_magenta', 'retro_diner', 'arcade_cyan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.60,
      max: 3.00,
      step: 0.20
    },
    tubeMotif: {
      type: 'select',
      group: 'structure',
      default: 'bolt_pulse',
      options: ['bolt_pulse', 'star_burst', 'arrow_beacon']
    },
    hasRainHood: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cyber Magenta Hero',
      values: { colorway: 'cyber_magenta', accentColor: '', signWidth: 2.40, tubeMotif: 'bolt_pulse', hasRainHood: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arrow Sign',
      values: { colorway: 'arcade_cyan', accentColor: '', signWidth: 1.60, tubeMotif: 'arrow_beacon', hasRainHood: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Diner Star',
      values: { colorway: 'retro_diner', accentColor: '', signWidth: 3.00, tubeMotif: 'star_burst', hasRainHood: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'cyber_magenta', accentColor: '#00E5FF', signWidth: 2.40, tubeMotif: 'bolt_pulse', hasRainHood: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hooded Diner Arrow',
      values: { colorway: 'retro_diner', accentColor: '#FF9E2C', signWidth: 2.20, tubeMotif: 'arrow_beacon', hasRainHood: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hanging_blade_sign',
    'rooftop_billboard_frame',
    'street_wayfinding_totem',
    'retro_marquee_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_magenta', 'retro_diner', 'arcade_cyan'], 'cyber_magenta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 1.60, 3.00, 2.40);
  const tubeMotif = pick(options.tubeMotif, ['bolt_pulse', 'star_burst', 'arrow_beacon'], 'bolt_pulse');
  const hasRainHood = options.hasRainHood !== undefined ? Boolean(options.hasRainHood) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, tubeMotif, hasRainHood, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    cyber_magenta: {
      housing: '#2B313C',
      backplate: '#1A1F2B',
      hardware: '#B4C0CE',
      rubber: '#23272F',
      ceramic: '#E8EDF2',
      tubeA: '#FF3B6B',
      tubeB: '#00E5FF',
      decalBg: '#161B26',
      decalTrim: '#3B4A62',
      label: 'OPEN 24H'
    },
    retro_diner: {
      housing: '#8F2D36',
      backplate: '#231D24',
      hardware: '#D4A24C',
      rubber: '#2B2524',
      ceramic: '#F5EFE2',
      tubeA: '#FF9E2C',
      tubeB: '#3FE0D0',
      decalBg: '#1E1920',
      decalTrim: '#B5893D',
      label: 'DINER'
    },
    arcade_cyan: {
      housing: '#263852',
      backplate: '#141B29',
      hardware: '#C2CDD8',
      rubber: '#1E242E',
      ceramic: '#EBF2F7',
      tubeA: '#00E5FF',
      tubeB: '#FF5A92',
      decalBg: '#111827',
      decalTrim: '#395A82',
      label: 'ARCADE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_magenta;
  const tubeAHex = resolveHex(accentColor, pal.tubeA);
  const tubeBHex = pal.tubeB;

  const S = scaleVal;
  const signW = signWidth * S;
  const signH = 1.06 * S;
  const signD = 0.24 * S;
  const frameBorder = 0.088 * S;
  const recessDepth = 0.095 * S;
  const mountPlateD = 0.024 * S;
  const standoffLen = 0.082 * S;
  const housingBackZ = mountPlateD + standoffLen;
  const housingZ = housingBackZ + signD * 0.5;
  const housingFrontZ = housingBackZ + signD;
  const recessBackZ = housingFrontZ - recessDepth;
  const backplateD = 0.014 * S;
  const backplateZ = recessBackZ + backplateD * 0.5 + 0.005 * S;
  const backplateFrontZ = backplateZ + backplateD * 0.5;
  const tubeZ = backplateFrontZ + 0.046 * S;
  const centerY = signH * 0.5 + 0.04 * S;
  const innerW = signW - frameBorder * 2 - 0.024 * S;
  const innerH = signH - frameBorder * 2 - 0.024 * S;
  const rTube = 0.019 * S;
  const rTubeSub = 0.015 * S;
  const rStandoff = 0.008 * S;
  const rRivet = 0.014 * S;
  const rConduit = 0.020 * S;
  const transW = 0.14 * S;
  const transH = 0.28 * S;
  const transD = 0.14 * S;
  const transX = -signW * 0.5 - transW * 0.5 + 0.018 * S;
  const hoodDepth = 0.26 * S;
  const hoodThick = 0.028 * S;

  const L = strictLayout({
    S, signW, signH, signD, frameBorder, recessDepth,
    mountPlateD, standoffLen, housingBackZ, housingZ, housingFrontZ,
    recessBackZ, backplateD, backplateZ, backplateFrontZ, tubeZ,
    centerY, innerW, innerH, rTube, rTubeSub, rStandoff, rRivet, rConduit,
    transW, transH, transD, transX, hoodDepth, hoodThick, hasRainHood
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
  const matHousing = makeMat('mat_sign_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.46,
    metalness: 0.28,
    hdrMetalness: 0.55,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matBackplate = makeMat('mat_sign_backplate', 'primary_surface', {
    color: pal.backplate,
    roughness: 0.64,
    metalness: 0.14,
    hdrMetalness: 0.30
  });
  const matHardware = makeMat('mat_sign_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_sign_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCeramic = makeMat('mat_sign_ceramic', 'stone_mineral', {
    color: pal.ceramic,
    roughness: 0.36,
    metalness: 0.04
  });
  const matTubeA = makeMat('mat_tube_primary', 'emissive_core', {
    color: tubeAHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: tubeAHex,
    emissiveIntensity: nightMode ? 1.85 : 0.38,
    dayEmissive: tubeAHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: tubeAHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matTubeB = makeMat('mat_tube_secondary', 'emissive_core', {
    color: tubeBHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: tubeBHex,
    emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: tubeBHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: tubeBHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: false
  });
  const matPilotGlass = makeMat('mat_pilot_glass', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });

  const matFaceDecal = makeCanvasDecal('mat_sign_face_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.decalTrim;
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 14);
      ctx2d.lineTo(gx, h - 14);
      ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(14, gy);
      ctx2d.lineTo(w - 14, gy);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = pal.hardware;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = pal.ceramic;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, w * 0.5, h * 0.80, w - 80);

    ctx2d.fillStyle = pal.decalTrim;
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('HV-440V  SERIES 09', w * 0.5, h * 0.16, w - 100);
  }, {
    width: 512,
    height: 256,
    roughness: 0.62,
    metalness: 0.10,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_magenta;
    const tAHex = rHex(applied.accentColor, p.tubeA);
    if (matByName.mat_sign_housing) matByName.mat_sign_housing.color.set(p.housing);
    if (matByName.mat_sign_backplate) matByName.mat_sign_backplate.color.set(p.backplate);
    if (matByName.mat_sign_hardware) matByName.mat_sign_hardware.color.set(p.hardware);
    if (matByName.mat_sign_rubber) matByName.mat_sign_rubber.color.set(p.rubber);
    if (matByName.mat_sign_ceramic) matByName.mat_sign_ceramic.color.set(p.ceramic);
    if (matByName.mat_tube_primary) {
      matByName.mat_tube_primary.color.set(tAHex);
      setDayEmissive(matByName.mat_tube_primary, tAHex, 0.38);
      setNightEmissive(matByName.mat_tube_primary, tAHex, 1.85);
    }
    if (matByName.mat_tube_secondary) {
      matByName.mat_tube_secondary.color.set(p.tubeB);
      setDayEmissive(matByName.mat_tube_secondary, p.tubeB, 0.32);
      setNightEmissive(matByName.mat_tube_secondary, p.tubeB, 1.65);
    }
  });

  // 1. Primary Signboard Housing (True Recessed Front Bay)
  const housingGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.signW, L.signH, L.signD, L.frameBorder, L.recessDepth, 0.022 * S, { upAxis: '+z' })
  );
  const housingMesh = markNamedPart(makeMesh('sign_housing', housingGeo, matHousing));
  housingMesh.position.set(0, L.centerY, L.housingZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // Inner Enameled Backplate + Crisp Signage Decal
  const backplateGeo = makeRoundedBox(L.innerW, L.innerH, L.backplateD, 0.006 * S, 1, 3.0);
  const backplateMesh = markNamedPart(makeMesh('sign_backplate', backplateGeo, matBackplate));
  backplateMesh.position.set(0, L.centerY, L.backplateZ);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  mountSurfaceDecal('sign_face_decal', backplateMesh, matFaceDecal, [L.innerW * 0.94, L.innerH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Corner Bumper Brackets & 1.5x Domed Rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, L.signD + 0.022 * S, 0.018 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const corner = makeMesh(`sign_corner_${tag}`, cornerGeo, matHardware);
      corner.position.set(sx * (L.signW * 0.5 - 0.036 * S), L.centerY + sy * (L.signH * 0.5 - 0.036 * S), L.housingZ);
      animGroup.add(corner);

      const rivet = makeMesh(`sign_rivet_${tag}`, rivetGeo, matHardware);
      rivet.position.set(sx * (L.signW * 0.5 - 0.044 * S), L.centerY + sy * (L.signH * 0.5 - 0.044 * S), L.housingFrontZ + 0.014 * S);
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Helper geometry for rubber electrode boot caps (watertight lathe)
  const capGeo = makeLatheProfile([
    [0, -0.020 * S],
    [L.rTube * 1.32, -0.020 * S],
    [L.rTube * 1.42, 0.0],
    [L.rTube * 1.28, 0.020 * S],
    [0, 0.020 * S]
  ], 10);

  const addStandoff = (name, x, y) => {
    const post = makeStrutBetween(
      name,
      [x, y, L.backplateFrontZ - 0.008 * S],
      [x, y, L.tubeZ],
      L.rStandoff,
      matCeramic,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
    return post;
  };

  const addElectrodeCap = (name, x, y, rotZ = 0) => {
    const cap = makeMesh(name, capGeo, matRubber);
    cap.position.set(x, y, L.tubeZ);
    cap.rotation.set(0, 0, rotZ);
    animGroup.add(cap);
    return cap;
  };

  // 3. Outer Perimeter Glowing Glass Tube (Rounded Rectangle Loop)
  const perimHW = L.innerW * 0.455;
  const perimHH = L.innerH * 0.425;
  const perimR = 0.085 * S;
  const perimPts = [];
  const corners = [
    [perimHW - perimR, perimHH - perimR, 0, Math.PI * 0.5],
    [-perimHW + perimR, perimHH - perimR, Math.PI * 0.5, Math.PI],
    [-perimHW + perimR, -perimHH + perimR, Math.PI, Math.PI * 1.5],
    [perimHW - perimR, -perimHH + perimR, Math.PI * 1.5, Math.PI * 2]
  ];
  for (const [cx, cy, a0, a1] of corners) {
    for (let i = 0; i <= 4; i++) {
      const a = a0 + (a1 - a0) * (i / 4);
      perimPts.push([cx + Math.cos(a) * perimR, L.centerY + cy + Math.sin(a) * perimR, L.tubeZ]);
    }
  }
  const perimGeo = makeTaperedTube(perimPts, L.rTube, 56, 10, { closed: true, normalHint: [0, 0, 1] });
  const perimMesh = markNamedPart(makeMesh('tube_outer_border', perimGeo, matTubeA, false));
  animGroup.add(perimMesh);
  perimGeo.dispose();

  for (const [idx, sx] of [-0.62, 0, 0.62].entries()) {
    addStandoff(`standoff_perim_t_${idx + 1}`, sx * perimHW, L.centerY + perimHH);
    addStandoff(`standoff_perim_b_${idx + 1}`, sx * perimHW, L.centerY - perimHH);
  }
  addStandoff('standoff_perim_l', perimHW, L.centerY);
  addStandoff('standoff_perim_r', -perimHW, L.centerY);

  // 4. Sculpted Central Glowing Tube Motif (Structure Knob Driven)
  const motifY = L.centerY + 0.055 * S;
  if (tubeMotif === 'bolt_pulse') {
    const boltPts = [
      [0.10 * S, motifY + 0.24 * S, L.tubeZ],
      [-0.12 * S, motifY + 0.02 * S, L.tubeZ],
      [0.06 * S, motifY + 0.02 * S, L.tubeZ],
      [-0.10 * S, motifY - 0.22 * S, L.tubeZ]
    ];
    const boltGeo = makeTaperedTube(boltPts, L.rTube * 1.12, 28, 10, { capEnds: true, normalHint: [0, 0, 1] });
    const boltMesh = markNamedPart(makeMesh('tube_motif_bolt', boltGeo, matTubeB, false));
    animGroup.add(boltMesh);
    boltGeo.dispose();

    addElectrodeCap('cap_bolt_top', boltPts[0][0], boltPts[0][1], 0.55);
    addElectrodeCap('cap_bolt_bot', boltPts[3][0], boltPts[3][1], 0.55);
    addStandoff('standoff_bolt_1', -0.08 * S, motifY + 0.04 * S);
    addStandoff('standoff_bolt_2', 0.04 * S, motifY + 0.02 * S);

    const wingSpan = Math.max(0.20 * S, L.innerW * 0.24);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const xIn = sx * 0.24 * S;
      const xOut = sx * (0.24 * S + wingSpan);
      const barPts = [
        [xIn, motifY + 0.06 * S, L.tubeZ],
        [(xIn + xOut) * 0.5, motifY + 0.06 * S, L.tubeZ],
        [xOut, motifY + 0.06 * S, L.tubeZ]
      ];
      const barGeo = makeTaperedTube(barPts, L.rTubeSub, 14, 8, { capEnds: true, normalHint: [0, 0, 1] });
      animGroup.add(makeMesh(`tube_pulse_wing_${tag}`, barGeo, matTubeA, false));
      barGeo.dispose();

      addElectrodeCap(`cap_wing_${tag}_in`, xIn, motifY + 0.06 * S, Math.PI * 0.5);
      addElectrodeCap(`cap_wing_${tag}_out`, xOut, motifY + 0.06 * S, Math.PI * 0.5);
      addStandoff(`standoff_wing_${tag}`, (xIn + xOut) * 0.5, motifY + 0.06 * S);
    }
  } else if (tubeMotif === 'star_burst') {
    const starPts = [];
    const rOuter = 0.23 * S;
    const rInner = 0.105 * S;
    for (let i = 0; i < 10; i++) {
      const ang = Math.PI * 0.5 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? rOuter : rInner;
      starPts.push([Math.cos(ang) * rad, motifY + Math.sin(ang) * rad, L.tubeZ]);
    }
    const starGeo = makeTaperedTube(starPts, L.rTube * 1.05, 44, 10, { closed: true, normalHint: [0, 0, 1] });
    const starMesh = markNamedPart(makeMesh('tube_motif_star', starGeo, matTubeB, false));
    animGroup.add(starMesh);
    starGeo.dispose();

    addStandoff('standoff_star_t', 0, motifY + rOuter * 0.85);
    addStandoff('standoff_star_l', rOuter * 0.72, motifY - rOuter * 0.45);
    addStandoff('standoff_star_r', -rOuter * 0.72, motifY - rOuter * 0.45);

    const arcOff = Math.max(0.36 * S, L.innerW * 0.28);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const arcPts = [
        [sx * (arcOff - 0.06 * S), motifY + 0.15 * S, L.tubeZ],
        [sx * (arcOff + 0.04 * S), motifY + 0.02 * S, L.tubeZ],
        [sx * (arcOff - 0.06 * S), motifY - 0.12 * S, L.tubeZ]
      ];
      const arcGeo = makeTaperedTube(arcPts, L.rTubeSub, 16, 8, { capEnds: true, normalHint: [0, 0, 1] });
      animGroup.add(makeMesh(`tube_star_arc_${tag}`, arcGeo, matTubeA, false));
      arcGeo.dispose();
      addElectrodeCap(`cap_arc_${tag}_t`, arcPts[0][0], arcPts[0][1], 0);
      addElectrodeCap(`cap_arc_${tag}_b`, arcPts[2][0], arcPts[2][1], 0);
      addStandoff(`standoff_arc_${tag}`, arcPts[1][0], arcPts[1][1]);
    }
  } else {
    const shaftHalf = Math.min(0.42 * S, L.innerW * 0.30);
    const shaftPts = [
      [-shaftHalf, motifY + 0.03 * S, L.tubeZ],
      [0, motifY + 0.03 * S, L.tubeZ],
      [shaftHalf, motifY + 0.03 * S, L.tubeZ]
    ];
    const shaftGeo = makeTaperedTube(shaftPts, L.rTube * 1.12, 18, 10, { capEnds: true, normalHint: [0, 0, 1] });
    const shaftMesh = markNamedPart(makeMesh('tube_motif_arrow_shaft', shaftGeo, matTubeB, false));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const headPts = [
      [shaftHalf - 0.18 * S, motifY + 0.19 * S, L.tubeZ],
      [shaftHalf + 0.04 * S, motifY + 0.03 * S, L.tubeZ],
      [shaftHalf - 0.18 * S, motifY - 0.13 * S, L.tubeZ]
    ];
    const headGeo = makeTaperedTube(headPts, L.rTube * 1.12, 20, 10, { capEnds: true, normalHint: [0, 0, 1] });
    animGroup.add(makeMesh('tube_motif_arrow_head', headGeo, matTubeB, false));
    headGeo.dispose();

    addElectrodeCap('cap_arrow_tail', shaftPts[0][0], shaftPts[0][1], Math.PI * 0.5);
    addElectrodeCap('cap_arrow_tip_t', headPts[0][0], headPts[0][1], -0.7);
    addElectrodeCap('cap_arrow_tip_b', headPts[2][0], headPts[2][1], 0.7);
    addStandoff('standoff_arrow_1', -shaftHalf * 0.5, motifY + 0.03 * S);
    addStandoff('standoff_arrow_2', shaftHalf * 0.5, motifY + 0.03 * S);
  }

  // Lower Glowing Accent Bar under Motif
  const underHalf = L.innerW * 0.32;
  const underY = L.centerY - L.innerH * 0.24;
  const underGeo = makeTaperedTube(
    [[-underHalf, underY, L.tubeZ], [0, underY, L.tubeZ], [underHalf, underY, L.tubeZ]],
    L.rTubeSub, 16, 8, { capEnds: true, normalHint: [0, 0, 1] }
  );
  animGroup.add(makeMesh('tube_accent_underline', underGeo, matTubeA, false));
  underGeo.dispose();
  addElectrodeCap('cap_under_l', underHalf, underY, Math.PI * 0.5);
  addElectrodeCap('cap_under_r', -underHalf, underY, Math.PI * 0.5);
  addStandoff('standoff_under_l', underHalf * 0.55, underY);
  addStandoff('standoff_under_r', -underHalf * 0.55, underY);
  capGeo.dispose();

  // 5. Side High-Voltage Transformer Box, Conduit & Pilot Lamp (Hero Asymmetry)
  const transGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.transW, L.transH, L.transD, 0.016 * S, 2, smoothVal));
  const transMesh = markNamedPart(makeMesh('side_transformer_box', transGeo, matHousing));
  transMesh.position.set(L.transX, L.centerY - 0.14 * S, L.housingZ);
  animGroup.add(transMesh);
  transGeo.dispose();

  const conduitPts = [
    [L.transX, L.centerY - 0.14 * S + L.transH * 0.5 - 0.014 * S, L.housingZ],
    [L.transX, L.centerY + 0.14 * S, L.housingZ],
    [-L.signW * 0.5 + 0.020 * S, L.centerY + 0.16 * S, L.housingZ]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 18, 10, { capEnds: true, normalHint: [0, 0, 1] });
  animGroup.add(makeMesh('side_power_conduit', conduitGeo, matHardware));
  conduitGeo.dispose();

  const pilotY = L.centerY - 0.14 * S + L.transH * 0.22;
  const pilotZ = L.housingZ + L.transD * 0.5;
  const pilotCollarGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.028 * S, -0.012 * S],
    [0.028 * S, 0.014 * S],
    [0.020 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const pilotCollar = makeMesh('transformer_pilot_collar', pilotCollarGeo, matHardware);
  pilotCollar.rotation.x = Math.PI * 0.5;
  pilotCollar.position.set(L.transX, pilotY, pilotZ);
  animGroup.add(pilotCollar);
  pilotCollarGeo.dispose();

  const pilotCore = makeMesh('transformer_pilot_core', new THREE.SphereGeometry(0.014 * S, 10, 8), matTubeB, false);
  pilotCore.position.set(L.transX, pilotY, pilotZ + 0.016 * S);
  animGroup.add(pilotCore);

  const pilotDome = makeMesh('transformer_pilot_glass', new THREE.SphereGeometry(0.022 * S, 12, 8), matPilotGlass, false);
  pilotDome.position.set(L.transX, pilotY, pilotZ + 0.016 * S);
  animGroup.add(pilotDome);

  // 6. Rear Wall-Mounting Rails, Standoff Struts & Service Hatch (Back-3/4 Polish)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.signH * 0.78, L.mountPlateD, 0.008 * S, 1, 3.0));
  const railSpanX = L.signW * 0.34;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`wall_mount_rail_${tag}`, railGeo, matHardware));
    rail.position.set(sx * railSpanX, L.centerY, L.mountPlateD * 0.5);
    animGroup.add(rail);

    for (const sy of [-1, 1]) {
      const py = L.centerY + sy * (L.signH * 0.27);
      makeStrutBetween(
        `wall_standoff_${tag}_${sy > 0 ? 't' : 'b'}`,
        [sx * railSpanX, py, L.mountPlateD - 0.010 * S],
        [sx * railSpanX, py, L.housingBackZ + 0.015 * S],
        0.020 * S,
        matHardware,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  railGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.32, L.signH * 0.44, 0.024 * S, 0.010 * S, 1, 2.8));
  const hatchMesh = markNamedPart(makeMesh('rear_service_hatch', hatchGeo, matBackplate));
  hatchMesh.position.set(0, L.centerY, L.housingBackZ - 0.008 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const louverGeo = makeRoundedBox(L.signW * 0.22, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.8);
  for (let i = -1; i <= 1; i++) {
    const louver = makeMesh(`rear_vent_louver_${i + 2}`, louverGeo, matRubber);
    louver.position.set(0, L.centerY + i * 0.075 * S, L.housingBackZ - 0.022 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 7. Optional Cantilevered Top Rain Hood + Side Gussets + Tie-Rods (Structure Knob)
  let hoodMesh = null;
  if (hasRainHood) {
    const hoodTopY = L.centerY + L.signH * 0.5 + 0.012 * S;
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.08 * S, L.hoodThick, L.signD + L.hoodDepth, 0.012 * S, 2, smoothVal));
    hoodMesh = markNamedPart(makeMesh('sign_rain_hood', hoodGeo, matHousing));
    hoodMesh.position.set(0, hoodTopY + 0.010 * S, L.housingZ + L.hoodDepth * 0.44);
    hoodMesh.rotation.x = 0.09;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [0, 0],
        [L.hoodDepth * 0.85, 0],
        [0, -0.14 * S]
      ],
      0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const gusset = makeMesh(`hood_gusset_${tag}`, gussetGeo, matHardware);
      gusset.position.set(sx * (L.signW * 0.5 - 0.04 * S), hoodTopY - 0.006 * S, L.housingFrontZ - 0.018 * S);
      animGroup.add(gusset);

      makeStrutBetween(
        `hood_tierod_${tag}`,
        [sx * (L.signW * 0.42), L.centerY + L.signH * 0.36, L.housingFrontZ - 0.010 * S],
        [sx * (L.signW * 0.42), hoodTopY - 0.008 * S, L.housingFrontZ + L.hoodDepth * 0.72],
        0.009 * S,
        matHardware,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }
    gussetGeo.dispose();
  }

  // 8. Standard Hardware Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.centerY + L.signH * 0.5 + (hasRainHood ? 0.042 * S : 0), L.housingZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.transX - L.transW * 0.5, L.centerY - 0.14 * S, L.housingZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(housingMesh, {
    name: 'col_sign_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hoodMesh) {
    addAutoCollider(hoodMesh, {
      name: 'col_sign_hood',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}