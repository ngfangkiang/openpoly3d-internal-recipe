// Asset: down_mummy_sleeping_bag | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'down_mummy_sleeping_bag',
  name: 'Down Mummy Sleeping Bag',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rest_point', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'sleeping_bag', 'down', 'mummy', 'expedition', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the quilted sleeping bag torso cavity for small camp items or rest signifiers',
    top_stack: 'Top center of the lofted chest baffle flap for stacking small gear or trail maps',
    seat_point: 'Resting anchor inside the contoured mummy sleeping bag'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_ember',
      options: ['alpine_ember', 'forest_sage', 'glacier_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagLength: {
      type: 'number',
      group: 'proportion',
      default: 1.88,
      min: 1.55,
      max: 2.15,
      step: 0.05
    },
    hasSleepingPad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Ember Expedition',
      values: { colorway: 'alpine_ember', accentColor: '', bagLength: 1.88, hasSleepingPad: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Bivy Bag',
      values: { colorway: 'forest_sage', accentColor: '', bagLength: 1.60, hasSleepingPad: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Basecamp Winter Loft',
      values: { colorway: 'glacier_cobalt', accentColor: '', bagLength: 2.10, hasSleepingPad: true, openAmount: 0.55, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Starlight Night Camp',
      values: { colorway: 'glacier_cobalt', accentColor: '#00E5FF', bagLength: 1.90, hasSleepingPad: true, openAmount: 0.40, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Trail Solo Bag',
      values: { colorway: 'forest_sage', accentColor: '#FF9E2C', bagLength: 1.80, hasSleepingPad: false, openAmount: 0.75, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'insulated_sleeping_pad',
    'camping_dome_tent',
    'camp_brass_lantern',
    'hiking_expedition_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
    makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_ember', 'forest_sage', 'glacier_cobalt'], 'alpine_ember');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagLength = clamp(options.bagLength, 1.55, 2.15, 1.88);
  const hasSleepingPad = options.hasSleepingPad !== undefined ? Boolean(options.hasSleepingPad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagLength, hasSleepingPad, openAmount, nightMode, scale: scaleVal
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
    alpine_ember: {
      shell: '#D65A31',
      shellAlt: '#B84523',
      base: '#343B44',
      lining: '#F4E6CE',
      pad: '#4D594A',
      webbing: '#2E343C',
      hardware: '#D4A24C',
      glow: '#FF9E2C'
    },
    forest_sage: {
      shell: '#3B8C5A',
      shellAlt: '#2D6F46',
      base: '#303840',
      lining: '#EDE0C8',
      pad: '#8C563B',
      webbing: '#2B3138',
      hardware: '#D4A24C',
      glow: '#FF9E2C'
    },
    glacier_cobalt: {
      shell: '#2F6FD6',
      shellAlt: '#2356AB',
      base: '#252F3F',
      lining: '#EEF5FB',
      pad: '#3F4A59',
      webbing: '#232A34',
      hardware: '#B8C4D0',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_ember;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bagLen = bagLength * S;
  const halfL = bagLen * 0.5;
  const shoulderW = 0.78 * S;
  const waistW = 0.68 * S;
  const footW = 0.44 * S;
  const hoodW = 0.56 * S;
  const padH = hasSleepingPad ? 0.044 * S : 0;
  const padW = shoulderW + 0.14 * S;
  const padLen = bagLen + 0.12 * S;
  const bagBottomY = hasSleepingPad ? padH - 0.004 * S : 0;
  const tubH = 0.105 * S;
  const floorY = bagBottomY + tubH;
  const hingeZ = -0.04 * S;
  const hingeY = floorY + 0.052 * S;
  const flapEndZ = halfL * 0.62;
  const flapLen = flapEndZ - hingeZ;
  const rBolster = 0.054 * S;
  const rBaffle = 0.056 * S;
  const rSack = 0.105 * S;
  const sackLen = 0.36 * S;

  const L = strictLayout({
    S, bagLen, halfL, shoulderW, waistW, footW, hoodW,
    padH, padW, padLen, bagBottomY, tubH, floorY,
    hingeZ, hingeY, flapEndZ, flapLen,
    rBolster, rBaffle, rSack, sackLen
  });

  const smoothVal = roleProfile.smoothness || 2.25;

  const matShell = makeMat('mat_bag_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.46,
    metalness: 0.04,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.45,
    aoMode: 'warm'
  });
  const matShellAlt = makeMat('mat_bag_shell_alt', 'primary_surface', {
    color: pal.shellAlt,
    roughness: 0.50,
    metalness: 0.04,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.48,
    aoMode: 'warm'
  });
  const matBase = makeMat('mat_bag_base', 'secondary_trim', {
    color: pal.base,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'cloth',
    normalScale: 0.4
  });
  const matLining = makeMat('mat_bag_lining', 'cloth_accent', {
    color: pal.lining,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.35,
    aoMode: 'warm'
  });
  const matPad = makeMat('mat_pad_foam', 'secondary_trim', {
    color: pal.pad,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.42
  });
  const matWebbing = makeMat('mat_webbing', 'secondary_trim', {
    color: pal.webbing,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth',
    normalScale: 0.35
  });
  const matHardware = makeMat('mat_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_glow_pull', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_ember;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bag_shell) matByName.mat_bag_shell.color.set(p.shell);
    if (matByName.mat_bag_shell_alt) matByName.mat_bag_shell_alt.color.set(p.shellAlt);
    if (matByName.mat_bag_base) matByName.mat_bag_base.color.set(p.base);
    if (matByName.mat_bag_lining) matByName.mat_bag_lining.color.set(p.lining);
    if (matByName.mat_pad_foam) matByName.mat_pad_foam.color.set(p.pad);
    if (matByName.mat_webbing) matByName.mat_webbing.color.set(p.webbing);
    if (matByName.mat_hardware) matByName.mat_hardware.color.set(p.hardware);
    if (matByName.mat_glow_pull) {
      matByName.mat_glow_pull.color.set(gHex);
      setDayEmissive(matByName.mat_glow_pull, gHex, 0.14);
      setNightEmissive(matByName.mat_glow_pull, gHex, 1.45);
    }
  });

  const evalMummyHalfW = (z) => {
    const u = Math.max(0, Math.min(1, (z + L.halfL) / L.bagLen));
    if (u < 0.08) {
      const t = u / 0.08;
      return L.footW * (0.34 + 0.16 * Math.sin(t * Math.PI * 0.5));
    }
    if (u < 0.48) {
      const t = (u - 0.08) / 0.40;
      return (L.footW * 0.50) * (1 - t) + (L.waistW * 0.50) * t;
    }
    if (u < 0.72) {
      const t = (u - 0.48) / 0.24;
      const s = t * t * (3 - 2 * t);
      return (L.waistW * 0.50) * (1 - s) + (L.shoulderW * 0.50) * s;
    }
    if (u < 0.88) {
      const t = (u - 0.72) / 0.16;
      const s = t * t * (3 - 2 * t);
      return (L.shoulderW * 0.50) * (1 - s) + (L.hoodW * 0.48) * s;
    }
    const t = (u - 0.88) / 0.12;
    return Math.max(0.06 * S, L.hoodW * 0.48 * Math.cos(t * Math.PI * 0.44));
  };

  if (hasSleepingPad) {
    const padGeo = makeRoundedBox(L.padW, L.padH, L.padLen, 0.018 * S, {
      segments: 2,
      smoothness: smoothVal
    });
    const padMesh = markNamedPart(makeMesh('insulated_sleeping_pad', padGeo, matPad));
    padMesh.position.set(0, L.padH * 0.5, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    const ribCount = 8;
    const ribGeo = makeRoundedBox(L.padW - 0.05 * S, 0.014 * S, 0.065 * S, 0.006 * S, {
      segments: 1,
      smoothness: 2.1
    });
    for (let i = 0; i < ribCount; i++) {
      const rz = -L.padLen * 0.42 + (i / (ribCount - 1)) * (L.padLen * 0.84);
      const rib = makeMesh(`pad_foam_rib_${i + 1}`, ribGeo, matPad);
      rib.position.set(0, L.padH - 0.002 * S, rz);
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const valveGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.016 * S, 0.014 * S],
      [0.020 * S, 0.018 * S],
      [0.020 * S, 0.026 * S],
      [0.012 * S, 0.030 * S],
      [0, 0.030 * S]
    ], lodSeg(12, 8));
    const valve = markNamedPart(makeMesh('pad_inflation_valve', valveGeo, matHardware));
    valve.position.set(L.padW * 0.5 - 0.055 * S, L.padH - 0.004 * S, L.padLen * 0.5 - 0.065 * S);
    animGroup.add(valve);
    valveGeo.dispose();

    const sackX = -(L.padW * 0.5 + L.rSack + 0.025 * S);
    const sackZ = -L.halfL * 0.45;
    const sackGeo = makeLatheProfile([
      [0, -L.sackLen * 0.5],
      [L.rSack * 0.72, -L.sackLen * 0.49],
      [L.rSack * 0.98, -L.sackLen * 0.36],
      [L.rSack * 1.02, 0],
      [L.rSack * 0.96, L.sackLen * 0.36],
      [L.rSack * 0.68, L.sackLen * 0.48],
      [L.rSack * 0.32, L.sackLen * 0.50],
      [0, L.sackLen * 0.48]
    ], lodSeg(14, 10));
    const sackMesh = markNamedPart(makeMesh('compression_stuff_sack', sackGeo, matShellAlt));
    sackMesh.rotation.x = Math.PI * 0.5;
    sackMesh.rotation.z = (rand() - 0.5) * 0.06;
    sackMesh.position.set(sackX, L.rSack, sackZ);
    animGroup.add(sackMesh);
    sackGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.044 * S, 0.004 * S, 1, 2.8));
    for (const [si, szOff] of [[1, -L.sackLen * 0.22], [2, L.sackLen * 0.22]]) {
      const strapPts = [];
      const rLoop = L.rSack + 0.005 * S;
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        strapPts.push([sackX + Math.cos(a) * rLoop, L.rSack + Math.sin(a) * rLoop, sackZ + szOff]);
      }
      const strapGeo = makeTaperedTube(strapPts, 0.008 * S, {
        closed: true,
        profile: 'strap',
        aspect: 1.8,
        tubularSeg: lodSeg(16, 12),
        radialSeg: 6
      });
      animGroup.add(makeMesh(`stuff_sack_strap_${si}`, strapGeo, matWebbing));
      strapGeo.dispose();

      const buckle = makeMesh(`stuff_sack_buckle_${si}`, buckleGeo, matHardware);
      buckle.position.set(sackX, L.rSack * 2.0 + 0.004 * S, sackZ + szOff);
      animGroup.add(buckle);
    }
    buckleGeo.dispose();
  }

  const tubProfile = [];
  const profPts = 12;
  for (let i = 0; i < profPts; i++) {
    const a = (i / profPts) * Math.PI * 2;
    const px = Math.cos(a);
    let py = Math.sin(a) * 0.5;
    if (py < -0.35) py = -0.48;
    tubProfile.push([px, py]);
  }
  const tubStationT = [0.0, 0.08, 0.24, 0.44, 0.62, 0.76, 0.88, 0.95, 1.0];
  const tubPath = tubStationT.map((t) => [0, L.bagBottomY + L.tubH * 0.5, -L.halfL + t * L.bagLen]);
  const tubStations = tubStationT.map((t) => {
    const z = -L.halfL + t * L.bagLen;
    const hw = evalMummyHalfW(z);
    const hScale = t > 0.92 ? L.tubH * 0.82 : L.tubH;
    return { t, profile: tubProfile, scaleX: hw, scaleY: hScale };
  });
  const tubGeo = makeLoftSurface(tubPath, tubStations, {
    tubularSeg: lodSeg(18, 12),
    radialSeg: lodSeg(12, 8),
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const tubMesh = markNamedPart(makeMesh('sleeping_bag_lower_tub', tubGeo, matBase));
  animGroup.add(tubMesh);
  tubGeo.dispose();

  const floorCenterZ = (L.hingeZ + L.halfL * 0.72) * 0.5;
  const floorLen = (L.halfL * 0.72) - L.hingeZ + 0.04 * S;
  const floorGeo = makeRoundedBox(L.shoulderW * 0.74, 0.024 * S, floorLen, 0.010 * S, {
    segments: 2,
    smoothness: 2.2
  });
  const floorMesh = markNamedPart(makeMesh('interior_fleece_floor', floorGeo, matLining));
  floorMesh.position.set(0, L.floorY + 0.002 * S, floorCenterZ);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const bolsterPts = [];
  const sideSteps = 5;
  for (let i = 0; i <= sideSteps; i++) {
    const z = L.hingeZ - 0.02 * S + (i / sideSteps) * (L.halfL * 0.76 - (L.hingeZ - 0.02 * S));
    const hw = evalMummyHalfW(z) - L.rBolster * 0.55;
    bolsterPts.push([-hw, L.floorY + L.rBolster * 0.55, z]);
  }
  const hoodArcSteps = 8;
  const zHoodStart = L.halfL * 0.76;
  const zHoodTip = L.halfL * 0.96;
  for (let i = 1; i < hoodArcSteps; i++) {
    const a = (i / hoodArcSteps) * Math.PI;
    const z = zHoodStart + Math.sin(a) * (zHoodTip - zHoodStart);
    const hw = evalMummyHalfW(z) - L.rBolster * 0.45;
    const x = -Math.cos(a) * hw;
    const yLift = Math.sin(a) * 0.035 * S;
    bolsterPts.push([x, L.floorY + L.rBolster * 0.58 + yLift, z]);
  }
  for (let i = sideSteps; i >= 0; i--) {
    const z = L.hingeZ - 0.02 * S + (i / sideSteps) * (L.halfL * 0.76 - (L.hingeZ - 0.02 * S));
    const hw = evalMummyHalfW(z) - L.rBolster * 0.55;
    bolsterPts.push([hw, L.floorY + L.rBolster * 0.55, z]);
  }
  const bolsterGeo = makeTaperedTube(bolsterPts, L.rBolster, {
    profile: 'round',
    aspect: 0.82,
    normalHint: [0, 1, 0],
    tubularSeg: lodSeg(26, 18),
    radialSeg: lodSeg(10, 8)
  });
  const bolsterMesh = markNamedPart(makeMesh('mummy_shoulder_hood_bolster', bolsterGeo, matShellAlt));
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  const hoodBaffleZ = [L.halfL * 0.78, L.halfL * 0.87, L.halfL * 0.94];
  for (let hi = 0; hi < hoodBaffleZ.length; hi++) {
    const hz = hoodBaffleZ[hi];
    const hw = Math.max(0.11 * S, evalMummyHalfW(hz) - 0.02 * S);
    const archLift = (0.125 - hi * 0.018) * S;
    const hPts = [
      [-hw, L.floorY + 0.035 * S, hz],
      [-hw * 0.62, L.floorY + archLift * 0.82, hz + 0.015 * S],
      [0, L.floorY + archLift, hz + 0.022 * S],
      [hw * 0.62, L.floorY + archLift * 0.82, hz + 0.015 * S],
      [hw, L.floorY + 0.035 * S, hz]
    ];
    const rHood = (0.048 - hi * 0.005) * S;
    const hGeo = makeTaperedTube(hPts, [rHood * 0.78, rHood, rHood * 1.05, rHood, rHood * 0.78], {
      profile: 'round',
      aspect: 0.78,
      normalHint: [0, 1, 0],
      tubularSeg: lodSeg(12, 8),
      radialSeg: lodSeg(8, 6)
    });
    animGroup.add(makeMesh(`mummy_hood_baffle_${hi + 1}`, hGeo, hi % 2 === 0 ? matShell : matShellAlt));
    hGeo.dispose();
  }

  const collarZ = L.halfL * 0.68;
  const collarHW = evalMummyHalfW(collarZ) * 0.76;
  const collarPts = [
    [-collarHW, L.floorY + 0.048 * S, collarZ],
    [-collarHW * 0.55, L.floorY + 0.118 * S, collarZ + 0.055 * S],
    [0, L.floorY + 0.135 * S, collarZ + 0.085 * S],
    [collarHW * 0.55, L.floorY + 0.118 * S, collarZ + 0.055 * S],
    [collarHW, L.floorY + 0.048 * S, collarZ]
  ];
  const collarGeo = makeTaperedTube(collarPts, 0.032 * S, {
    profile: 'round',
    aspect: 0.86,
    normalHint: [0, 1, 0],
    tubularSeg: lodSeg(14, 10),
    radialSeg: 8
  });
  const collarMesh = markNamedPart(makeMesh('hood_draft_collar', collarGeo, matLining));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const pillowGeo = makeSmoothBlob(0.115 * S, {
    wSeg: lodSeg(14, 10),
    hSeg: lodSeg(10, 8),
    amp: 0.04,
    freq: 2.2,
    scaleX: 1.55,
    scaleY: 0.42,
    scaleZ: 0.96,
    seed: 19
  });
  const pillowMesh = markNamedPart(makeMesh('contoured_camp_pillow', pillowGeo, matLining));
  pillowMesh.position.set(0, L.floorY + 0.042 * S, L.halfL * 0.68);
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  const lowerBaffleCount = 5;
  const lowerStartZ = -L.halfL * 0.84;
  const lowerEndZ = L.hingeZ - 0.04 * S;
  for (let i = 0; i < lowerBaffleCount; i++) {
    const t = i / (lowerBaffleCount - 1);
    const bz = lowerStartZ + t * (lowerEndZ - lowerStartZ);
    const hw = evalMummyHalfW(bz) - 0.016 * S;
    const crownY = L.floorY + (0.095 + 0.028 * t) * S + (rand() - 0.5) * 0.005 * S;
    const edgeY = L.floorY + 0.020 * S;
    const bPts = [
      [-hw, edgeY, bz],
      [-hw * 0.55, edgeY + (crownY - edgeY) * 0.84, bz],
      [0, crownY, bz],
      [hw * 0.55, edgeY + (crownY - edgeY) * 0.84, bz],
      [hw, edgeY, bz]
    ];
    const rChamber = L.rBaffle * (0.94 + 0.12 * t);
    const bGeo = makeTaperedTube(bPts, [rChamber * 0.72, rChamber, rChamber * 1.06, rChamber, rChamber * 0.72], {
      profile: 'round',
      aspect: 0.70,
      normalHint: [0, 1, 0],
      tubularSeg: lodSeg(12, 8),
      radialSeg: lodSeg(8, 6)
    });
    const bMesh = makeMesh(`lower_down_baffle_${i + 1}`, bGeo, i % 2 === 0 ? matShell : matShellAlt);
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  const footCapGeo = makeRoundedBox(L.footW * 0.84, 0.145 * S, 0.13 * S, 0.036 * S, {
    segments: 2,
    smoothness: smoothVal,
    taper: 0.88
  });
  const footCapMesh = markNamedPart(makeMesh('insulated_footbox_cap', footCapGeo, matShellAlt));
  footCapMesh.position.set(0, L.floorY + 0.048 * S, -L.halfL * 0.88);
  animGroup.add(footCapMesh);
  footCapGeo.dispose();

  const loopRingGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 12);
  for (const [li, lx] of [[1, -L.footW * 0.24], [2, L.footW * 0.24]]) {
    const loopPts = [
      [lx, L.floorY + 0.022 * S, -L.halfL * 0.92],
      [lx, L.floorY + 0.018 * S, -L.halfL * 0.99],
      [lx, L.floorY + 0.006 * S, -L.halfL * 0.95]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.006 * S, {
      profile: 'strap',
      aspect: 1.6,
      tubularSeg: 8,
      radialSeg: 6
    });
    animGroup.add(makeMesh(`footbox_hang_loop_${li}`, loopGeo, matWebbing));
    loopGeo.dispose();

    const dRing = makeMesh(`footbox_dring_${li}`, loopRingGeo, matHardware);
    dRing.rotation.x = Math.PI * 0.5;
    dRing.position.set(lx, L.floorY + 0.014 * S, -L.halfL * 0.995);
    animGroup.add(dRing);
  }
  loopRingGeo.dispose();

  const zipWeltPts = [];
  for (let i = 0; i <= 8; i++) {
    const z = -L.halfL * 0.72 + (i / 8) * (L.halfL * 0.68 - (-L.halfL * 0.72));
    const hw = evalMummyHalfW(z) + 0.006 * S;
    zipWeltPts.push([hw, L.floorY + 0.036 * S, z]);
  }
  const zipWeltGeo = makeTaperedTube(zipWeltPts, 0.011 * S, {
    profile: 'd_trim',
    aspect: 1.1,
    normalHint: [1, 0, 0],
    tubularSeg: lodSeg(16, 10),
    radialSeg: 6
  });
  const zipWeltMesh = markNamedPart(makeMesh('side_zipper_welt', zipWeltGeo, matWebbing));
  animGroup.add(zipWeltMesh);
  zipWeltGeo.dispose();

  const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.034 * S, 0.004 * S, 1, 2.8));
  const footZipZ = -L.halfL * 0.62;
  const footSlider = markNamedPart(makeMesh('footbox_zipper_slider', sliderGeo, matHardware));
  footSlider.position.set(evalMummyHalfW(footZipZ) + 0.014 * S, L.floorY + 0.038 * S, footZipZ);
  animGroup.add(footSlider);

  const cordPts = [
    [-collarHW * 0.78, L.floorY + 0.088 * S, collarZ + 0.018 * S],
    [-collarHW * 0.94, L.floorY + 0.072 * S, collarZ + 0.068 * S],
    [-collarHW * 0.88, L.floorY + 0.044 * S, collarZ + 0.135 * S],
    [-collarHW * 0.74, L.floorY + 0.030 * S, collarZ + 0.175 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.005 * S, {
    profile: 'round',
    tubularSeg: 10,
    radialSeg: 6
  });
  const cordMesh = markNamedPart(makeMesh('hood_drawstring_cord', cordGeo, matWebbing));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.030 * S, 0.006 * S, 1, 2.6));
  const toggleMesh = markNamedPart(makeMesh('hood_cord_lock_toggle', toggleGeo, matHardware));
  toggleMesh.position.set(-collarHW * 0.92, L.floorY + 0.066 * S, collarZ + 0.082 * S);
  animGroup.add(toggleMesh);
  toggleGeo.dispose();

  const beaconGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.032 * S, 0.005 * S, 1, 2.4);
  const beaconMesh = markNamedPart(makeMesh('hood_night_beacon_clip', beaconGeo, matGlow, false));
  beaconMesh.position.set(-collarHW * 0.76, L.floorY + 0.032 * S, collarZ + 0.170 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const flapLiningGeo = makeRoundedBox(L.shoulderW * 0.76, 0.022 * S, L.flapLen * 0.88, 0.009 * S, {
    segments: 2,
    smoothness: 2.2
  });
  const flapLiningMesh = markNamedPart(makeMesh('chest_flap_fleece_lining', flapLiningGeo, matLining));
  flapLiningMesh.position.set(0, 0.016 * S, L.flapLen * 0.48);
  lidOffset.add(flapLiningMesh);
  flapLiningGeo.dispose();

  const chestBaffleCount = 4;
  let decalHostBaffle = null;
  for (let i = 0; i < chestBaffleCount; i++) {
    const t = i / (chestBaffleCount - 1);
    const localZ = 0.055 * S + t * (L.flapLen - 0.11 * S);
    const worldZ = L.hingeZ + localZ;
    const hw = evalMummyHalfW(worldZ) - 0.018 * S;
    const crownY = 0.072 * S + (1 - t * 0.18) * 0.012 * S;
    const edgeY = 0.002 * S;
    const cPts = [
      [-hw, edgeY, localZ],
      [-hw * 0.56, edgeY + (crownY - edgeY) * 0.84, localZ],
      [0, crownY, localZ],
      [hw * 0.56, edgeY + (crownY - edgeY) * 0.84, localZ],
      [hw, edgeY, localZ]
    ];
    const rChest = L.rBaffle * 1.02;
    const cGeo = makeTaperedTube(cPts, [rChest * 0.72, rChest, rChest * 1.06, rChest, rChest * 0.72], {
      profile: 'round',
      aspect: 0.68,
      normalHint: [0, 1, 0],
      tubularSeg: lodSeg(12, 8),
      radialSeg: lodSeg(8, 6)
    });
    const cMesh = makeMesh(`chest_down_baffle_${i + 1}`, cGeo, i % 2 === 0 ? matShell : matShellAlt);
    lidOffset.add(cMesh);
    if (i === 2) decalHostBaffle = cMesh;
    cGeo.dispose();
  }

  const topCollarHW = evalMummyHalfW(L.flapEndZ) - 0.03 * S;
  const topCollarPts = [
    [-topCollarHW, 0.012 * S, L.flapLen - 0.01 * S],
    [-topCollarHW * 0.5, 0.068 * S, L.flapLen + 0.014 * S],
    [0, 0.080 * S, L.flapLen + 0.022 * S],
    [topCollarHW * 0.5, 0.068 * S, L.flapLen + 0.014 * S],
    [topCollarHW, 0.012 * S, L.flapLen - 0.01 * S]
  ];
  const topCollarGeo = makeTaperedTube(topCollarPts, 0.034 * S, {
    profile: 'round',
    aspect: 0.82,
    normalHint: [0, 1, 0],
    tubularSeg: lodSeg(12, 8),
    radialSeg: 8
  });
  const topCollarMesh = markNamedPart(makeMesh('chest_draft_collar', topCollarGeo, matLining));
  lidOffset.add(topCollarMesh);
  topCollarGeo.dispose();

  const pocketGeo = makeRoundedBox(0.13 * S, 0.024 * S, 0.15 * S, 0.008 * S, {
    segments: 1,
    smoothness: 2.2
  });
  const pocketMesh = markNamedPart(makeMesh('chest_stash_pocket', pocketGeo, matBase));
  pocketMesh.position.set(L.shoulderW * 0.22, 0.098 * S, L.flapLen * 0.44);
  pocketMesh.rotation.z = -0.18;
  lidOffset.add(pocketMesh);
  pocketGeo.dispose();

  const pocketPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.008 * S, 0.034 * S, 0.003 * S, 1, 2.5));
  const pocketPull = makeMesh('chest_pocket_zip_pull', pocketPullGeo, matHardware);
  pocketPull.position.set(L.shoulderW * 0.22 + 0.045 * S, 0.104 * S, L.flapLen * 0.44 + 0.055 * S);
  lidOffset.add(pocketPull);
  pocketPullGeo.dispose();

  const mainSlider = markNamedPart(makeMesh('main_zipper_slider', sliderGeo, matHardware));
  const mainSliderX = evalMummyHalfW(L.flapEndZ - 0.06 * S) + 0.004 * S;
  mainSlider.position.set(mainSliderX, 0.018 * S, L.flapLen - 0.06 * S);
  lidOffset.add(mainSlider);
  sliderGeo.dispose();

  const glowTabGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.048 * S, 0.004 * S, 1, 2.4);
  const glowTab = markNamedPart(makeMesh('glow_zipper_pull_tab', glowTabGeo, matGlow, false));
  glowTab.position.set(mainSliderX + 0.014 * S, 0.022 * S, L.flapLen - 0.022 * S);
  glowTab.rotation.y = 0.25;
  lidOffset.add(glowTab);
  glowTabGeo.dispose();

  const matPatchDecal = makeCanvasDecal('mat_expedition_patch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.72);
    ctx2d.lineTo(54, h * 0.26);
    ctx2d.lineTo(78, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('-18C', 94, h * 0.48, w - 110);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('800FP DOWN', 94, h * 0.78, w - 110);
  }, {
    width: 256,
    height: 128,
    roughness: 0.56,
    metalness: 0.05,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.32,
    nightUseAccent: true
  });

  if (decalHostBaffle) {
    mountSurfaceDecal('expedition_temp_patch', decalHostBaffle, matPatchDecal, [0.16 * S, 0.078 * S], {
      face: '+y',
      offsetUV: [-0.08 * S, 0],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: lidOffset
    });
  }

  addSocket('interior_socket', animGroup, [0, L.floorY + 0.045 * S, L.bagLen * 0.14], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('seat_point', animGroup, [0, L.floorY + 0.045 * S, L.bagLen * 0.10], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.118 * S, L.flapLen * 0.50], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_sleeping_bag_body',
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