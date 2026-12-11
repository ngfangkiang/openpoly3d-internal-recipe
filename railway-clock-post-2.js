// Asset: railway_clock_post | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Heritage cast-iron double-sided railway platform clock post with illuminated dials,
// optional cantilevered platform signboard, and optional crown station lantern.

export const meta = {
  id: 'railway_clock_post',
  name: 'Railway Clock Post',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'timepiece_display', 'light_source', 'wayfinding_sign', 'customizable_colorway'],
  sceneTags: ['railway', 'clock', 'station', 'post', 'signage', 'lamp', 'victorian', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the top lantern or finial for perched birds or status VFX',
    slot_1: 'Mid-column bracket anchor for hanging timetables, floral baskets, or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_green',
      options: ['heritage_green', 'victorian_iron', 'royal_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.15,
      min: 2.45,
      max: 3.95,
      step: 0.15
    },
    hasPlatformSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopLantern: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Heritage Station Clock',
      values: { colorway: 'heritage_green', accentColor: '', postHeight: 3.15, hasPlatformSign: true, hasTopLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Platform Post',
      values: { colorway: 'victorian_iron', accentColor: '', postHeight: 2.50, hasPlatformSign: false, hasTopLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Concourse Clock',
      values: { colorway: 'royal_crimson', accentColor: '', postHeight: 3.85, hasPlatformSign: true, hasTopLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Express Glow',
      values: { colorway: 'heritage_green', accentColor: '#FF9E2C', postHeight: 3.20, hasPlatformSign: true, hasTopLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Lantern-Crowned Beacon',
      values: { colorway: 'victorian_iron', accentColor: '#00E5FF', postHeight: 3.00, hasPlatformSign: false, hasTopLantern: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'railway_platform_bench',
    'station_departure_board',
    'vintage_ticket_kiosk',
    'cast_iron_station_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_green', 'victorian_iron', 'royal_crimson'], 'heritage_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.45, 3.95, 3.15);
  const hasPlatformSign = options.hasPlatformSign !== undefined ? Boolean(options.hasPlatformSign) : true;
  const hasTopLantern = options.hasTopLantern !== undefined ? Boolean(options.hasTopLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasPlatformSign, hasTopLantern, nightMode, scale: scaleVal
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
    heritage_green: {
      post: '#234B3A',
      iron: '#2F3640',
      brass: '#D4A24C',
      stone: '#5D6570',
      cream: '#FAF3E0',
      signBg: '#1D3D30',
      glow: '#FF9E2C'
    },
    victorian_iron: {
      post: '#343C48',
      iron: '#252A33',
      brass: '#C9924A',
      stone: '#6E7580',
      cream: '#F7EFE2',
      signBg: '#232933',
      glow: '#FFB347'
    },
    royal_crimson: {
      post: '#7D2835',
      iron: '#2E333C',
      brass: '#E0B24F',
      stone: '#7A756E',
      cream: '#FFF6E5',
      signBg: '#5C1C27',
      glow: '#FFA73B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthH = 0.22 * S;
  const pedestalH = 0.62 * S;
  const pedestalTopY = plinthH + pedestalH;
  const rPlinth = 0.30 * S;
  const rPedestal = 0.165 * S;
  const rShaftBot = 0.088 * S;
  const rShaftTop = 0.068 * S;
  const rClock = 0.34 * S;
  const drumHalfD = 0.112 * S;
  const rDial = rClock * 0.82;
  const dialD = rDial * 2.0;
  const topCrownH = hasTopLantern ? 0.56 * S : 0.28 * S;
  const clockY = totalH - topCrownH - rClock;
  const yokeBaseY = clockY - rClock - 0.15 * S;
  const shaftH = Math.max(0.32 * S, yokeBaseY - pedestalTopY);
  const signArmY = pedestalTopY + shaftH * 0.72;
  const signArmLen = 0.76 * S;
  const signW = 0.52 * S;
  const signH = 0.21 * S;
  const signD = 0.036 * S;
  const signCenterX = 0.45 * S;
  const signCenterY = signArmY - 0.185 * S;
  const rLantern = 0.125 * S;
  const finialTopY = clockY + rClock + topCrownH;

  const L = strictLayout({
    S, totalH, plinthH, pedestalH, pedestalTopY,
    rPlinth, rPedestal, rShaftBot, rShaftTop,
    rClock, drumHalfD, rDial, dialD,
    topCrownH, clockY, yokeBaseY, shaftH,
    signArmY, signArmLen, signW, signH, signD, signCenterX, signCenterY,
    rLantern, finialTopY, hasPlatformSign, hasTopLantern
  });

  const matStone = makeMat('mat_clock_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matPost = makeMat('mat_clock_post', 'primary_surface', {
    color: pal.post,
    roughness: 0.44,
    metalness: 0.24,
    hdrMetalness: 0.42,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_clock_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDialBase = makeMat('mat_clock_dial_base', 'secondary_trim', {
    color: pal.cream,
    roughness: 0.34,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.45 : 0.0,
    dayEmissive: pal.cream,
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.26,
    depthWrite: false
  });
  const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
    color: '#FFF4D6',
    roughness: 0.16,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.12,
    dayEmissive: '#FFE8B0',
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
    grad.addColorStop(0, '#FFFDF5');
    grad.addColorStop(0.84, '#F4E9CE');
    grad.addColorStop(1, '#DFCFA9');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2C2824';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.93, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#9E7834';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const rIn = isHour ? r * 0.72 : r * 0.84;
      const rOut = r * 0.91;
      ctx2d.strokeStyle = isHour ? '#1E1C1A' : '#58524A';
      ctx2d.lineWidth = isHour ? 9 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
      ctx2d.stroke();
    }

    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = '#1E1B18';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const nr = r * 0.59;
      ctx2d.fillText(numerals[i], cx + Math.cos(ang) * nr, cy + Math.sin(ang) * nr, 56);
    }

    ctx2d.fillStyle = '#52493E';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CENTRAL RAIL', cx, cy - r * 0.24, r * 0.85);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('EST. 1892', cx, cy + r * 0.26, r * 0.70);

    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.15 : 0.04,
    dayEmissive: '#FFF6E0',
    dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_clock_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5C068';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 64px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PLATFORM 1', w * 0.5, h * 0.43, w - 76);

    ctx2d.fillStyle = '#E5C068';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('EXPRESS DEPARTURES', w * 0.5, h * 0.75, w - 90);
  }, {
    width: 512,
    height: 224,
    transparent: false,
    roughness: 0.32,
    metalness: 0.08,
    emissive: '#FFF6E5',
    emissiveIntensity: nightMode ? 0.38 : 0.0,
    dayEmissive: '#FFF6E5',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFF6E5',
    nightEmissiveIntensity: 0.38
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clock_stone) matByName.mat_clock_stone.color.set(p.stone);
    if (matByName.mat_clock_post) matByName.mat_clock_post.color.set(p.post);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.brass);
    if (matByName.mat_clock_dial_base) {
      matByName.mat_clock_dial_base.color.set(p.cream);
      setDayEmissive(matByName.mat_clock_dial_base, p.cream, 0.0);
      setNightEmissive(matByName.mat_clock_dial_base, gHex, 0.45);
    }
    if (matByName.mat_clock_glow) {
      setDayEmissive(matByName.mat_clock_glow, '#FFE8B0', 0.12);
      setNightEmissive(matByName.mat_clock_glow, gHex, 1.55);
    }
    if (matByName.mat_clock_dial_decal) {
      setDayEmissive(matByName.mat_clock_dial_decal, '#FFF6E0', 0.04);
      setNightEmissive(matByName.mat_clock_dial_decal, gHex, 1.15);
    }
    if (matByName.mat_clock_sign_decal) {
      setDayEmissive(matByName.mat_clock_sign_decal, '#FFF6E5', 0.0);
      setNightEmissive(matByName.mat_clock_sign_decal, '#FFF6E5', 0.38);
    }
  });

  const colSeg = lodSeg(16, 10);
  const smoothSeg = lodSeg(24, 14);

  // 1. Octagonal Stone Plinth & Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.56],
    [L.rPlinth * 0.88, L.plinthH * 0.74],
    [L.rPlinth * 0.80, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('clock_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const bx = Math.cos(ang) * L.rPlinth * 0.78;
    const bz = Math.sin(ang) * L.rPlinth * 0.78;
    const bolt = makeMesh(`plinth_anchor_bolt_${i + 1}`, boltGeo, matIron);
    bolt.position.set(bx, L.plinthH * 0.88, bz);
    bolt.rotation.y = -ang;
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Sculpted Cast-Iron Pedestal & Maintenance Doors (Front + Back detail)
  const pedestalGeo = makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [L.rPedestal * 1.18, L.plinthH - 0.015 * S],
    [L.rPedestal * 1.15, L.plinthH + 0.06 * S],
    [L.rPedestal * 0.94, L.plinthH + 0.14 * S],
    [L.rPedestal * 0.86, L.plinthH + L.pedestalH * 0.76],
    [L.rPedestal * 1.02, L.plinthH + L.pedestalH * 0.88],
    [L.rPedestal * 0.72, L.pedestalTopY + 0.015 * S],
    [0, L.pedestalTopY + 0.015 * S]
  ], colSeg);
  const pedestalMesh = markNamedPart(makeMesh('clock_pedestal_base', pedestalGeo, matPost));
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.pedestalH * 0.58, 0.044 * S, 0.008 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rib = makeMesh(`pedestal_rib_${i + 1}`, ribGeo, matIron);
    rib.position.set(Math.cos(ang) * L.rPedestal * 0.86, L.plinthH + L.pedestalH * 0.45, Math.sin(ang) * L.rPedestal * 0.86);
    rib.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.26 * S, 0.026 * S, 0.008 * S, 1, 2.5));
  const keyholeGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const hatch = makeMesh(`pedestal_hatch_${tag}`, hatchGeo, matIron);
    hatch.position.set(0, L.plinthH + L.pedestalH * 0.46, sz * (L.rPedestal * 0.86));
    animGroup.add(hatch);

    const keyhole = makeMesh(`pedestal_keyhole_${tag}`, keyholeGeo, matBrass);
    keyhole.position.set(0, L.plinthH + L.pedestalH * 0.52, sz * (L.rPedestal * 0.86 + 0.016 * S));
    animGroup.add(keyhole);
  }
  hatchGeo.dispose();
  keyholeGeo.dispose();

  // 3. Tapered Column Shaft, Astragal Rings & Capital
  const shaftGeo = makeLatheProfile([
    [0, L.pedestalTopY - 0.02 * S],
    [L.rShaftBot * 1.24, L.pedestalTopY - 0.02 * S],
    [L.rShaftBot * 1.18, L.pedestalTopY + 0.04 * S],
    [L.rShaftBot, L.pedestalTopY + 0.09 * S],
    [L.rShaftTop * 1.06, L.pedestalTopY + L.shaftH * 0.52],
    [L.rShaftTop, L.yokeBaseY - 0.06 * S],
    [L.rShaftTop * 1.48, L.yokeBaseY + 0.02 * S],
    [L.rShaftTop * 1.22, L.yokeBaseY + 0.07 * S],
    [0, L.yokeBaseY + 0.07 * S]
  ], colSeg);
  const shaftMesh = markNamedPart(makeMesh('clock_column_shaft', shaftGeo, matPost));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rShaftBot * 1.22, -0.026 * S],
    [L.rShaftBot * 1.32, 0],
    [L.rShaftBot * 1.22, 0.026 * S],
    [0, 0.026 * S]
  ], colSeg);
  for (const [idx, cy] of [[1, L.pedestalTopY + 0.03 * S], [2, L.pedestalTopY + L.shaftH * 0.45], [3, L.yokeBaseY + 0.01 * S]]) {
    const ring = makeMesh(`column_brass_ring_${idx}`, collarGeo, matBrass);
    ring.position.set(0, cy, 0);
    animGroup.add(ring);
  }
  collarGeo.dispose();

  // 4. Sculpted Yoke Cradle & Double-Sided Clock Drum Housing
  const yokeCenterGeo = makeLatheProfile([
    [0, L.yokeBaseY + 0.02 * S],
    [L.rShaftTop * 1.10, L.yokeBaseY + 0.02 * S],
    [L.rShaftTop * 0.85, L.clockY - L.rClock + 0.04 * S],
    [0, L.clockY - L.rClock + 0.04 * S]
  ], colSeg);
  const yokeCenter = makeMesh('clock_yoke_stem', yokeCenterGeo, matIron);
  animGroup.add(yokeCenter);
  yokeCenterGeo.dispose();

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const yokeCurve = [
      [sx * (L.rShaftTop * 0.72), L.yokeBaseY + 0.02 * S, 0],
      [sx * (L.rClock * 0.62), L.yokeBaseY + 0.09 * S, 0],
      [sx * (L.rClock * 0.94), L.clockY - L.rClock * 0.46, 0],
      [sx * (L.rClock * 0.94), L.clockY - L.rClock * 0.06, 0]
    ];
    const yokeGeo = makeTaperedTube(yokeCurve, [0.028 * S, 0.024 * S, 0.022 * S, 0.020 * S], {
      tubularSeg: 14,
      radialSeg: 8,
      profile: 'd_trim',
      normalHint: [0, 0, 1]
    });
    const yokeArm = makeMesh(`clock_yoke_arm_${sideTag}`, yokeGeo, matIron);
    animGroup.add(yokeArm);
    yokeGeo.dispose();

    const scrollCurve = [
      [sx * (L.rShaftTop * 0.85), L.yokeBaseY - 0.07 * S, 0],
      [sx * (L.rClock * 0.46), L.yokeBaseY - 0.02 * S, 0],
      [sx * (L.rClock * 0.56), L.yokeBaseY + 0.09 * S, 0]
    ];
    const scrollGeo = makeTaperedTube(scrollCurve, 0.015 * S, { tubularSeg: 10, radialSeg: 8 });
    const scrollMesh = makeMesh(`clock_yoke_scroll_${sideTag}`, scrollGeo, matBrass);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();
  }

  const drumGeo = makeLatheProfile([
    [0, -L.drumHalfD],
    [L.rClock * 0.86, -L.drumHalfD],
    [L.rClock * 0.96, -L.drumHalfD * 0.72],
    [L.rClock, -L.drumHalfD * 0.25],
    [L.rClock * 1.03, 0],
    [L.rClock, L.drumHalfD * 0.25],
    [L.rClock * 0.96, L.drumHalfD * 0.72],
    [L.rClock * 0.86, L.drumHalfD],
    [0, L.drumHalfD]
  ], smoothSeg);
  const drumMesh = markNamedPart(makeMesh('clock_drum_housing', drumGeo, matPost));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(0, L.clockY, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const drumBandGeo = new THREE.TorusGeometry(L.rClock * 1.02, 0.016 * S, 8, smoothSeg);
  const drumBand = makeMesh('clock_drum_equator_band', drumBandGeo, matBrass);
  drumBand.position.set(0, L.clockY, 0);
  animGroup.add(drumBand);
  drumBandGeo.dispose();

  // 5. Front (+Z) & Back (-Z) Clock Faces, Bezels, Rivets, Animated Hand Pivots & Domed Glass
  const dialDiscGeo = makeLatheProfile([
    [0, -0.009 * S],
    [L.rDial, -0.009 * S],
    [L.rDial, 0.009 * S],
    [0, 0.009 * S]
  ], smoothSeg);
  const bezelGeo = new THREE.TorusGeometry(L.rClock * 0.86, 0.028 * S, 10, smoothSeg);
  const bezelRivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const hourHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.014 * S, -0.025 * S],
    [0.014 * S, -0.025 * S],
    [0.010 * S, L.rDial * 0.44],
    [0.022 * S, L.rDial * 0.50],
    [0, L.rDial * 0.62],
    [-0.022 * S, L.rDial * 0.50],
    [-0.010 * S, L.rDial * 0.44]
  ], 0.007 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const minHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.010 * S, -0.032 * S],
    [0.010 * S, -0.032 * S],
    [0.006 * S, L.rDial * 0.76],
    [0, L.rDial * 0.86],
    [-0.006 * S, L.rDial * 0.76]
  ], 0.006 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const capNutGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.022 * S, -0.006 * S],
    [0.018 * S, 0.008 * S],
    [0, 0.014 * S]
  ], 10);
  const glassDomeGeo = makeLatheProfile([
    [0, 0.022 * S],
    [L.rDial * 0.45, 0.018 * S],
    [L.rDial * 0.82, 0.009 * S],
    [L.rDial * 0.99, 0],
    [0, 0]
  ], smoothSeg);

  for (const sz of [1, -1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    const dialMesh = markNamedPart(makeMesh(`clock_dial_${faceTag}`, dialDiscGeo, matDialBase));
    dialMesh.rotation.x = Math.PI * 0.5;
    dialMesh.position.set(0, L.clockY, sz * (L.drumHalfD + 0.004 * S));
    animGroup.add(dialMesh);

    mountSurfaceDecal(`clock_dial_face_${faceTag}`, dialMesh, matDialDecal, [L.dialD * 0.90, L.dialD * 0.90], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const bezel = markNamedPart(makeMesh(`clock_bezel_${faceTag}`, bezelGeo, matBrass));
    bezel.position.set(0, L.clockY, sz * (L.drumHalfD + 0.018 * S));
    animGroup.add(bezel);

    for (let rIdx = 0; rIdx < 8; rIdx++) {
      const ang = (rIdx / 8) * Math.PI * 2;
      const riv = makeMesh(`clock_bezel_rivet_${faceTag}_${rIdx + 1}`, bezelRivetGeo, matIron);
      riv.position.set(
        Math.cos(ang) * L.rClock * 0.88,
        L.clockY + Math.sin(ang) * L.rClock * 0.88,
        sz * (L.drumHalfD + 0.036 * S)
      );
      animGroup.add(riv);
    }

    // Zeroed hand pivots with 10:10 preview pose in offset groups
    const handBaseZ = sz * (L.drumHalfD + 0.023 * S);
    const hourPivot = markNamedPart(mountPivotAtLocal(`hand_hour_${faceTag}_pivot`, animGroup, [0, L.clockY, handBaseZ], {
      role: 'clock_hand_hour',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: sz > 0 ? -0.0014 : 0.0014, spinAxis: 'z' }
    }));
    const hourOffset = makeOffsetGroup(hourPivot, `hand_hour_${faceTag}_offset`, { rot: [0, 0, sz * 0.98] });
    const hourMesh = makeMesh(`clock_hand_hour_${faceTag}`, hourHandGeo, matIron);
    hourOffset.add(hourMesh);

    const minPivot = markNamedPart(mountPivotAtLocal(`hand_min_${faceTag}_pivot`, animGroup, [0, L.clockY, handBaseZ + sz * 0.007 * S], {
      role: 'clock_hand_minute',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: sz > 0 ? -0.0167 : 0.0167, spinAxis: 'z' }
    }));
    const minOffset = makeOffsetGroup(minPivot, `hand_min_${faceTag}_offset`, { rot: [0, 0, sz * -0.96] });
    const minMesh = makeMesh(`clock_hand_min_${faceTag}`, minHandGeo, matIron);
    minOffset.add(minMesh);

    const capNut = makeMesh(`clock_center_cap_${faceTag}`, capNutGeo, matBrass);
    capNut.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    capNut.position.set(0, L.clockY, handBaseZ + sz * 0.012 * S);
    animGroup.add(capNut);

    const glassDome = makeMesh(`clock_glass_${faceTag}`, glassDomeGeo, matGlass, false);
    glassDome.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    glassDome.position.set(0, L.clockY, sz * (L.drumHalfD + 0.036 * S));
    animGroup.add(glassDome);
  }
  dialDiscGeo.dispose();
  bezelGeo.dispose();
  bezelRivetGeo.dispose();
  hourHandGeo.dispose();
  minHandGeo.dispose();
  capNutGeo.dispose();
  glassDomeGeo.dispose();

  // 6. Top Crown: Station Lantern OR Cast-Iron Acorn Finial
  const crownBaseY = L.clockY + L.rClock - 0.018 * S;
  const crownCollarGeo = makeLatheProfile([
    [0, 0],
    [0.105 * S, 0],
    [0.092 * S, 0.038 * S],
    [0.068 * S, 0.064 * S],
    [0, 0.064 * S]
  ], colSeg);
  const crownCollar = makeMesh('clock_crown_collar', crownCollarGeo, matBrass);
  crownCollar.position.set(0, crownBaseY, 0);
  animGroup.add(crownCollar);
  crownCollarGeo.dispose();

  if (L.hasTopLantern) {
    const lanBaseY = crownBaseY + 0.056 * S;
    const lanGlassH = 0.24 * S;
    const lanCapY = lanBaseY + lanGlassH;

    const lanGalleryGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.96, 0],
      [L.rLantern * 1.10, 0.025 * S],
      [L.rLantern * 0.98, 0.045 * S],
      [0, 0.045 * S]
    ], 8);
    const lanGallery = markNamedPart(makeMesh('lantern_base_gallery', lanGalleryGeo, matIron));
    lanGallery.position.set(0, lanBaseY, 0);
    animGroup.add(lanGallery);
    lanGalleryGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.048 * S, 0.055 * S],
      [0.054 * S, 0.115 * S],
      [0.032 * S, 0.165 * S],
      [0, 0.180 * S]
    ], 12);
    const bulbMesh = markNamedPart(makeMesh('lantern_glow_bulb', bulbGeo, matGlow, false));
    bulbMesh.position.set(0, lanBaseY + 0.035 * S, 0);
    animGroup.add(bulbMesh);
    bulbGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.80, 0],
      [L.rLantern * 0.96, lanGlassH * 0.82],
      [L.rLantern * 0.88, lanGlassH],
      [0, lanGlassH]
    ], 8);
    const lanGlass = makeMesh('lantern_glass_housing', lanGlassGeo, matGlass, false);
    lanGlass.position.set(0, lanBaseY + 0.02 * S, 0);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    for (let mIdx = 0; mIdx < 4; mIdx++) {
      const ang = (mIdx * Math.PI * 0.5) + Math.PI * 0.25;
      const pBot = [Math.cos(ang) * L.rLantern * 0.88, lanBaseY + 0.028 * S, Math.sin(ang) * L.rLantern * 0.88];
      const pTop = [Math.cos(ang) * L.rLantern * 1.02, lanCapY + 0.018 * S, Math.sin(ang) * L.rLantern * 1.02];
      makeStrutBetween(`lantern_muntin_${mIdx + 1}`, pBot, pTop, 0.011 * S, matBrass, {
        embed: 0.012 * S,
        radialSeg: 6,
        parent: animGroup
      });
    }

    const hoodGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.24, 0],
      [L.rLantern * 1.18, 0.028 * S],
      [L.rLantern * 0.72, 0.105 * S],
      [L.rLantern * 0.36, 0.155 * S],
      [L.rLantern * 0.44, 0.185 * S],
      [0.022 * S, 0.215 * S],
      [0.012 * S, 0.280 * S],
      [0, 0.295 * S]
    ], 8);
    const hoodMesh = markNamedPart(makeMesh('lantern_pagoda_hood', hoodGeo, matPost));
    hoodMesh.position.set(0, lanCapY, 0);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();
  } else {
    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.052 * S, 0.045 * S],
      [0.072 * S, 0.095 * S],
      [0.064 * S, 0.145 * S],
      [0.026 * S, 0.188 * S],
      [0.014 * S, 0.235 * S],
      [0, 0.248 * S]
    ], colSeg);
    const finialMesh = markNamedPart(makeMesh('clock_acorn_finial', finialGeo, matBrass));
    finialMesh.position.set(0, crownBaseY + 0.052 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();
  }

  // 7. Optional Cantilevered Platform Signboard (Hero Asymmetry)
  const signNodes = [];
  if (L.hasPlatformSign) {
    const clampGeo = makeLatheProfile([
      [0, -0.042 * S],
      [L.rShaftTop * 1.38, -0.042 * S],
      [L.rShaftTop * 1.44, 0],
      [L.rShaftTop * 1.38, 0.042 * S],
      [0, 0.042 * S]
    ], colSeg);
    const clampMesh = makeMesh('sign_column_clamp', clampGeo, matIron);
    clampMesh.position.set(0, L.signArmY, 0);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const armGeo = makeTaperedTube([
      [0, L.signArmY, 0],
      [L.signArmLen * 0.55, L.signArmY, 0],
      [L.signArmLen, L.signArmY, 0]
    ], [0.024 * S, 0.020 * S, 0.018 * S], { tubularSeg: 10, radialSeg: 8 });
    const armMesh = markNamedPart(makeMesh('sign_cantilever_arm', armGeo, matIron));
    animGroup.add(armMesh);
    signNodes.push(armMesh);
    armGeo.dispose();

    const armTipGeo = new THREE.SphereGeometry(0.030 * S, 10, 8);
    const armTip = makeMesh('sign_arm_finial', armTipGeo, matBrass);
    armTip.position.set(L.signArmLen + 0.012 * S, L.signArmY, 0);
    animGroup.add(armTip);
    armTipGeo.dispose();

    const braceGeo = makeTaperedTube([
      [L.rShaftTop * 0.72, L.signArmY - 0.34 * S, 0],
      [L.rShaftTop * 2.15, L.signArmY - 0.22 * S, 0],
      [L.signArmLen * 0.36, L.signArmY - 0.08 * S, 0],
      [L.signArmLen * 0.62, L.signArmY - 0.01 * S, 0]
    ], 0.014 * S, { tubularSeg: 14, radialSeg: 8 });
    const braceMesh = makeMesh('sign_scroll_brace', braceGeo, matBrass);
    animGroup.add(braceMesh);
    signNodes.push(braceMesh);
    braceGeo.dispose();

    const signBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.010 * S, 2, 2.5));
    const signBody = markNamedPart(makeMesh('platform_sign_board', signBodyGeo, matPost));
    signBody.position.set(L.signCenterX, L.signCenterY, 0);
    animGroup.add(signBody);
    signNodes.push(signBody);
    signBodyGeo.dispose();

    const trimCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.028 * S, 0.024 * S, L.signD + 0.014 * S, 0.008 * S, 1, 2.8));
    for (const sy of [1, -1]) {
      const cap = makeMesh(`platform_sign_trim_${sy > 0 ? 'top' : 'bot'}`, trimCapGeo, matBrass);
      cap.position.set(L.signCenterX, L.signCenterY + sy * (L.signH * 0.5), 0);
      animGroup.add(cap);
    }
    trimCapGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 10);
    for (const [cIdx, sx] of [[1, -1], [2, 1]]) {
      const cx = L.signCenterX + sx * (L.signW * 0.34);
      makeStrutBetween(`sign_chain_${cIdx}`, [cx, L.signArmY, 0], [cx, L.signCenterY + L.signH * 0.5, 0], 0.008 * S, matBrass, {
        embed: 0.012 * S,
        radialSeg: 6,
        parent: animGroup
      });

      const hangRing = makeMesh(`sign_hang_ring_${cIdx}`, ringGeo, matIron);
      hangRing.position.set(cx, L.signCenterY + L.signH * 0.5 + 0.014 * S, 0);
      animGroup.add(hangRing);
    }
    ringGeo.dispose();

    for (const sz of [1, -1]) {
      mountSurfaceDecal(`platform_sign_decal_${sz > 0 ? 'f' : 'b'}`, signBody, matSignDecal, [L.signW * 0.86, L.signH * 0.74], {
        face: sz > 0 ? '+z' : '-z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    }
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rShaftTop * 1.45, L.signArmY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, pedestalMesh, shaftMesh, drumMesh], {
    name: 'col_clock_post_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasPlatformSign && signNodes.length > 0) {
    addAutoCollider(signNodes, {
      name: 'col_platform_sign',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}