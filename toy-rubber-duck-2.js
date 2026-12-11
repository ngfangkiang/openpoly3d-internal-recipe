// Asset: toy_rubber_duck | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | RigClass: handheld_showcase | Style: vinyl_chibi
// Primary: lofted boat-hull duck body + vinyl head + sculpted spoon bill + wings + swappable toy accessories

export const meta = {
  id: 'toy_rubber_duck',
  name: 'Toy Rubber Duck',
  pack: 'powerup_pickup_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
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
  affordances: ['collectible_pickup', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['toy', 'rubber_duck', 'bath', 'duck', 'collectible', 'pickup', 'cute', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center-of-mass pickup grip point for collecting or holding the toy rubber duck',
    top_stack: 'Crown top anchor on the duck head for tiny hats, status VFX, or mini props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_yellow',
      options: ['classic_yellow', 'pastel_mint', 'royal_cobalt', 'strawberry_pink']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyPlumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    accessoryStyle: {
      type: 'select',
      group: 'structure',
      default: 'classic_bandana',
      options: ['classic_bandana', 'sailor_hat', 'rubber_ring', 'none']
    },
    hasBathBubbles: {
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
      label: 'Classic Bath Ducky',
      values: {
        colorway: 'classic_yellow',
        accentColor: '',
        bodyPlumpness: 1.0,
        accessoryStyle: 'classic_bandana',
        hasBathBubbles: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Mini Bare Ducky',
      values: {
        colorway: 'pastel_mint',
        accentColor: '',
        bodyPlumpness: 0.85,
        accessoryStyle: 'none',
        hasBathBubbles: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Captain Ducky',
      values: {
        colorway: 'royal_cobalt',
        accentColor: '',
        bodyPlumpness: 1.15,
        accessoryStyle: 'sailor_hat',
        hasBathBubbles: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Glow-in-Dark Bath Ducky',
      values: {
        colorway: 'classic_yellow',
        accentColor: '#00E5FF',
        bodyPlumpness: 1.05,
        accessoryStyle: 'rubber_ring',
        hasBathBubbles: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Strawberry Swim-Ring Ducky',
      values: {
        colorway: 'strawberry_pink',
        accentColor: '#FF9E2C',
        bodyPlumpness: 1.20,
        accessoryStyle: 'rubber_ring',
        hasBathBubbles: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'bath_soap_bar',
    'striped_beach_ball',
    'toy_windup_boat',
    'foam_bath_sponge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_yellow', 'pastel_mint', 'royal_cobalt', 'strawberry_pink'], 'classic_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyPlumpness = clamp(options.bodyPlumpness, 0.85, 1.20, 1.0);
  const accessoryStyle = pick(options.accessoryStyle, ['classic_bandana', 'sailor_hat', 'rubber_ring', 'none'], 'classic_bandana');
  const hasBathBubbles = options.hasBathBubbles !== undefined ? Boolean(options.hasBathBubbles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyPlumpness, accessoryStyle, hasBathBubbles, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_yellow:  { body: '#FFD426', beak: '#FF7A1A', cloth: '#D93B4B', clothTrim: '#FFF6E5', hardware: '#D4A24C', blush: '#FF8A80', glow: '#FF9E2C', iris: '#1E242E' },
    pastel_mint:     { body: '#7CE0C3', beak: '#FF8C42', cloth: '#2F6FD6', clothTrim: '#FFF6E5', hardware: '#C8D4E0', blush: '#FFA0A8', glow: '#00E5FF', iris: '#1E2A38' },
    royal_cobalt:    { body: '#3B78E7', beak: '#FFA024', cloth: '#FFF6E5', clothTrim: '#1F3A68', hardware: '#E6B84C', blush: '#FF8E9E', glow: '#00E5FF', iris: '#1A2030' },
    strawberry_pink: { body: '#FF85A1', beak: '#FFB347', cloth: '#FFF6E5', clothTrim: '#FF5C8A', hardware: '#E6B84C', blush: '#FF5E7E', glow: '#FF3B6B', iris: '#261C2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyL = 0.36 * S;
  const bodyW = 0.25 * S * bodyPlumpness;
  const bodyH = 0.175 * S * (0.94 + 0.06 * bodyPlumpness);
  const baseRimH = 0.014 * S;
  const bodyBaseY = baseRimH * 0.5;
  const bodyCenterY = bodyBaseY + bodyH * 0.52;
  const neckZ = bodyL * 0.20;
  const neckBaseY = bodyBaseY + bodyH * 0.80;
  const neckH = 0.056 * S;
  const rNeck = 0.052 * S;
  const rHead = 0.112 * S;
  const headPivotY = neckBaseY + neckH * 0.72;
  const headCenterLocalY = rHead * 0.88;
  const rEye = 0.022 * S;
  const wingLen = bodyL * 0.44;
  const wingH = bodyH * 0.52;
  const rRingTube = 0.044 * S;

  const L = strictLayout({
    S, bodyPlumpness, bodyL, bodyW, bodyH, baseRimH, bodyBaseY, bodyCenterY,
    neckZ, neckBaseY, neckH, rNeck, rHead, headPivotY, headCenterLocalY,
    rEye, wingLen, wingH, rRingTube
  });

  const makeBoatOval = (rx, ry, flatBot = 0.68, segs = 16) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const cx = Math.cos(a) * rx;
      let cy = Math.sin(a) * ry;
      if (cy < 0) cy *= flatBot;
      pts.push([cx, cy]);
    }
    return pts;
  };

  const sTailTip = makeBoatOval(L.bodyW * 0.10, L.bodyH * 0.10, 0.85);
  const sTailMid = makeBoatOval(L.bodyW * 0.34, L.bodyH * 0.34, 0.76);
  const sRear    = makeBoatOval(L.bodyW * 0.48, L.bodyH * 0.48, 0.66);
  const sMid     = makeBoatOval(L.bodyW * 0.52, L.bodyH * 0.52, 0.62);
  const sChest   = makeBoatOval(L.bodyW * 0.44, L.bodyH * 0.47, 0.70);
  const sFront   = makeBoatOval(L.bodyW * 0.18, L.bodyH * 0.20, 0.82);

  const matBody = makeMat('mat_duck_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.02, aoMode: 'warm', microKind: 'rubber'
  });
  const matBeak = makeMat('mat_duck_beak', 'secondary_trim', {
    color: pal.beak, roughness: 0.36, metalness: 0.03, aoMode: 'warm', microKind: 'rubber'
  });
  const matCloth = makeMat('mat_duck_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matClothTrim = makeMat('mat_duck_cloth_trim', 'cloth_accent', {
    color: pal.clothTrim, roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matHardware = makeMat('mat_duck_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlush = makeMat('mat_duck_blush', 'organic_skin', {
    color: pal.blush, roughness: 0.54, metalness: 0.0, aoMode: 'warm'
  });
  const matDark = makeMat('mat_duck_dark', 'secondary_trim', {
    color: '#2B303A', roughness: 0.38, metalness: 0.06
  });
  const matCoreGlow = makeMat('mat_duck_core_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });
  const matBubble = makeMat('mat_duck_bubble', 'glass_clear', {
    color: '#DFF6FF', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_duck_body) matByName.mat_duck_body.color.set(p.body);
    if (matByName.mat_duck_beak) matByName.mat_duck_beak.color.set(p.beak);
    if (matByName.mat_duck_cloth) matByName.mat_duck_cloth.color.set(p.cloth);
    if (matByName.mat_duck_cloth_trim) matByName.mat_duck_cloth_trim.color.set(p.clothTrim);
    if (matByName.mat_duck_hardware) matByName.mat_duck_hardware.color.set(p.hardware);
    if (matByName.mat_duck_blush) matByName.mat_duck_blush.color.set(p.blush);
    if (matByName.mat_duck_core_glow) {
      matByName.mat_duck_core_glow.color.set(gHex);
      setDayEmissive(matByName.mat_duck_core_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_duck_core_glow, gHex, 1.38);
    }
  });

  // 1. Primary Body Hull (Flat-bottom boat torso + upturned rubber duck tail)
  const bodyPath = [
    [0, L.bodyBaseY + L.bodyH * 0.92, -L.bodyL * 0.56],
    [0, L.bodyBaseY + L.bodyH * 0.62, -L.bodyL * 0.42],
    [0, L.bodyBaseY + L.bodyH * 0.44, -L.bodyL * 0.20],
    [0, L.bodyBaseY + L.bodyH * 0.42,  L.bodyL * 0.04],
    [0, L.bodyBaseY + L.bodyH * 0.48,  L.bodyL * 0.30],
    [0, L.bodyBaseY + L.bodyH * 0.52,  L.bodyL * 0.50]
  ];
  const bodyGeo = makeLoftSurface(bodyPath, [
    { t: 0.00, profile: sTailTip },
    { t: 0.16, profile: sTailMid },
    { t: 0.36, profile: sRear },
    { t: 0.58, profile: sMid },
    { t: 0.84, profile: sChest },
    { t: 1.00, profile: sFront }
  ], { tubularSeg: 22, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
  const bodyMesh = markNamedPart(makeMesh('duck_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Upturned Tail Feather Curl (back_34 focal silhouette)
  const tailTuftGeo = makeTaperedTube([
    [0, L.bodyBaseY + L.bodyH * 0.72, -L.bodyL * 0.43],
    [0, L.bodyBaseY + L.bodyH * 0.94, -L.bodyL * 0.55],
    [0, L.bodyBaseY + L.bodyH * 1.06, -L.bodyL * 0.61]
  ], [0.028 * S, 0.020 * S, 0.008 * S], 10, 8, { profile: 'ribbon', aspect: 1.35, normalHint: [1, 0, 0] });
  const tailTuft = markNamedPart(makeMesh('duck_tail_tuft', tailTuftGeo, matBody));
  animGroup.add(tailTuft);
  tailTuftGeo.dispose();

  // Molded Waterline Foot Plinth & Rear Squeaker Valve
  const bottomRingGeo = makeLatheProfile([
    [0, 0],
    [L.bodyW * 0.39, 0],
    [L.bodyW * 0.42, L.baseRimH * 0.55],
    [L.bodyW * 0.36, L.baseRimH * 1.45],
    [0, L.baseRimH * 1.45]
  ], 18, [1.0, 1.0, 1.24]);
  const bottomRing = markNamedPart(makeMesh('duck_bottom_ring', bottomRingGeo, matBody));
  bottomRing.position.set(0, 0, -L.bodyL * 0.02);
  animGroup.add(bottomRing);
  bottomRingGeo.dispose();

  const valveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.010 * S], [0.016 * S, 0.014 * S], [0, 0.014 * S]
  ], 14));
  const valveMesh = markNamedPart(makeMesh('duck_squeaker_valve', valveGeo, matHardware));
  valveMesh.rotation.x = -Math.PI * 0.36;
  valveMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.28, -L.bodyL * 0.39);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  // Core Pivot (Localized Night-Glow Bath Star Emblem / Squeaker Core)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyBaseY + L.bodyH * 0.54, L.bodyL * 0.465], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0.0, bobHz: 0 }
  }));
  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI * 0.5;
    const rad = (i % 2 === 0 ? 0.024 : 0.011) * S;
    starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const starBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S], [0.028 * S, -0.008 * S], [0.030 * S, 0.006 * S], [0.022 * S, 0.010 * S], [0, 0.010 * S]
  ], 14));
  const starBezel = makeMesh('duck_chest_bezel', starBezelGeo, matHardware);
  starBezel.rotation.x = Math.PI * 0.5;
  corePivot.add(starBezel);
  starBezelGeo.dispose();

  const starCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.010 * S, 0.003 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const starCore = markNamedPart(makeMesh('duck_chest_star_core', starCoreGeo, matCoreGlow, false));
  starCore.position.set(0, 0, 0.008 * S);
  corePivot.add(starCore);
  starCoreGeo.dispose();

  // 2. Sculpted Flank Wings + Layered Feather Scallops (Left & Right)
  const wingOutline = [
    [-L.wingLen * 0.46,  0.004 * S],
    [-L.wingLen * 0.26,  L.wingH * 0.46],
    [ L.wingLen * 0.14,  L.wingH * 0.52],
    [ L.wingLen * 0.48,  L.wingH * 0.16],
    [ L.wingLen * 0.34, -L.wingH * 0.34],
    [-L.wingLen * 0.12, -L.wingH * 0.48],
    [-L.wingLen * 0.42, -L.wingH * 0.24]
  ];
  const wingGeo = makeBeveledExtrude(wingOutline, 0.026 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  });
  const featherGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.056 * S, 0.008 * S, 2, 2.3);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wing = markNamedPart(makeMesh(`duck_wing_${tag}`, wingGeo, matBody));
    wing.position.set(sx * (L.bodyW * 0.46), L.bodyBaseY + L.bodyH * 0.50, -L.bodyL * 0.04);
    wing.rotation.set(0.14, sx * -0.14, sx * 0.18);
    animGroup.add(wing);

    for (const [fi, fy, fz, fPitch] of [[1, 0.016, -0.068, 0.24], [2, -0.014, -0.062, 0.12]]) {
      const fMesh = makeMesh(`duck_wing_feather_${tag}_${fi}`, featherGeo, matBody);
      fMesh.position.set(sx * (L.bodyW * 0.48), L.bodyBaseY + L.bodyH * 0.50 + fy * S, -L.bodyL * 0.04 + fz * S);
      fMesh.rotation.set(fPitch, sx * -0.18, sx * 0.16);
      animGroup.add(fMesh);
    }
  }
  wingGeo.dispose();
  featherGeo.dispose();

  // Back-3/4 Collector Medallion Stamp Decal (Unobstructed Rear Upper Croup)
  const matStampDecal = makeCanvasDecal('mat_duck_stamp_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D93B4B';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO.01', w * 0.5, h * 0.52, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.10 });
  mountSurfaceDecal('duck_back_medallion', bodyMesh, matStampDecal, [0.062 * S, 0.062 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0.075 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Neck Bridge & Zeroed Head Pivot
  const neckGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rNeck * 1.24, -0.022 * S],
    [L.rNeck * 1.04, L.neckH * 0.45],
    [L.rNeck * 1.12, L.neckH + 0.018 * S],
    [0, L.neckH + 0.018 * S]
  ], 16);
  const neckMesh = markNamedPart(makeMesh('duck_neck', neckGeo, matBody));
  neckMesh.position.set(0, L.neckBaseY, L.neckZ);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, L.headPivotY, L.neckZ], {
    role: 'head_look',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-18, 18] }
  }));

  // Plump Vinyl Duck Head (Watertight Lathe Profile)
  const headPairs = [[0, -L.rHead * 0.88]];
  const hSegs = 12;
  for (let i = 1; i < hSegs; i++) {
    const t = i / hSegs;
    const theta = -Math.PI * 0.5 + t * Math.PI;
    const cheekBoost = 1.0 + 0.06 * Math.exp(-Math.pow((t - 0.38) / 0.22, 2));
    const rad = Math.cos(theta) * L.rHead * cheekBoost;
    const yy = Math.sin(theta) * L.rHead * 0.94;
    headPairs.push([Math.max(0.001, rad), yy]);
  }
  headPairs.push([0, L.rHead * 0.94]);
  const headGeo = makeLatheProfile(headPairs, 22, [1.04, 1.0, 1.02]);
  const headMesh = markNamedPart(makeMesh('duck_head', headGeo, matBody));
  headMesh.position.set(0, L.headCenterLocalY, 0);
  headPivot.add(headMesh);
  headGeo.dispose();

  // Playful Crown Feather Tufts (2 asymmetric curved curls)
  const tuft1Geo = makeTaperedTube([
    [0, L.headCenterLocalY + L.rHead * 0.78, 0.004 * S],
    [0.004 * S, L.headCenterLocalY + L.rHead * 1.06, -0.010 * S],
    [0.008 * S, L.headCenterLocalY + L.rHead * 1.15, -0.036 * S]
  ], [0.017 * S, 0.013 * S, 0.005 * S], 10, 8, { profile: 'round' });
  headPivot.add(markNamedPart(makeMesh('duck_head_tuft_1', tuft1Geo, matBody)));
  tuft1Geo.dispose();

  const tuft2Geo = makeTaperedTube([
    [-0.010 * S, L.headCenterLocalY + L.rHead * 0.76, -0.012 * S],
    [-0.014 * S, L.headCenterLocalY + L.rHead * 0.98, -0.028 * S],
    [-0.016 * S, L.headCenterLocalY + L.rHead * 1.04, -0.048 * S]
  ], [0.013 * S, 0.010 * S, 0.004 * S], 8, 8, { profile: 'round' });
  headPivot.add(makeMesh('duck_head_tuft_2', tuft2Geo, matBody));
  tuft2Geo.dispose();

  // 4. Sculpted Wide Spoon Bill (Upper + Lower Smile + Nostrils)
  const makeBillSlice = (rx, ry) => {
    const pts = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      pts.push([Math.cos(a) * rx, Math.sin(a) * ry * (Math.sin(a) < 0 ? 0.55 : 1.0)]);
    }
    return pts;
  };
  const upperBillGeo = makeLoftSurface([
    [0, L.headCenterLocalY - L.rHead * 0.14, L.rHead * 0.72],
    [0, L.headCenterLocalY - L.rHead * 0.18, L.rHead * 1.08],
    [0, L.headCenterLocalY - L.rHead * 0.16, L.rHead * 1.42],
    [0, L.headCenterLocalY - L.rHead * 0.11, L.rHead * 1.62]
  ], [
    { t: 0.00, profile: makeBillSlice(L.rHead * 0.44, L.rHead * 0.22) },
    { t: 0.40, profile: makeBillSlice(L.rHead * 0.52, L.rHead * 0.19) },
    { t: 0.82, profile: makeBillSlice(L.rHead * 0.46, L.rHead * 0.13) },
    { t: 1.00, profile: makeBillSlice(L.rHead * 0.20, L.rHead * 0.07) }
  ], { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
  headPivot.add(markNamedPart(makeMesh('duck_beak_upper', upperBillGeo, matBeak)));
  upperBillGeo.dispose();

  const lowerBillGeo = makeLoftSurface([
    [0, L.headCenterLocalY - L.rHead * 0.25, L.rHead * 0.70],
    [0, L.headCenterLocalY - L.rHead * 0.29, L.rHead * 1.06],
    [0, L.headCenterLocalY - L.rHead * 0.25, L.rHead * 1.44]
  ], [
    { t: 0.00, profile: makeBillSlice(L.rHead * 0.36, L.rHead * 0.14) },
    { t: 0.55, profile: makeBillSlice(L.rHead * 0.38, L.rHead * 0.12) },
    { t: 1.00, profile: makeBillSlice(L.rHead * 0.18, L.rHead * 0.06) }
  ], { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
  headPivot.add(markNamedPart(makeMesh('duck_beak_lower', lowerBillGeo, matBeak)));
  lowerBillGeo.dispose();

  const nostrilGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  const blushGeo = makeSmoothBlob(0.019 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.42, seed: 3 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';

    const nostril = makeMesh(`duck_nostril_${tag}`, nostrilGeo, matDark, false);
    nostril.position.set(sx * L.rHead * 0.15, L.headCenterLocalY - L.rHead * 0.035, L.rHead * 1.15);
    nostril.scale.set(0.85, 0.65, 1.35);
    headPivot.add(nostril);

    // Expressive Glossy Vinyl Eyes
    const eyeRes = buildStylizedEye(`duck_eye_${tag}`, {
      radius: L.rEye,
      irisColor: pal.iris,
      scleraColor: '#FFFDF8',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      depthScale: 0.65,
      showLash: true
    });
    eyeRes.group.position.set(sx * L.rHead * 0.50, L.headCenterLocalY + L.rHead * 0.16, L.rHead * 0.80);
    eyeRes.group.rotation.set(-0.08, sx * 0.42, 0);
    headPivot.add(eyeRes.group);

    // Cheerful Curved Eyebrow
    const browGeo = makeTaperedTube([
      [sx * L.rHead * 0.34, L.headCenterLocalY + L.rHead * 0.39, L.rHead * 0.84],
      [sx * L.rHead * 0.50, L.headCenterLocalY + L.rHead * 0.44, L.rHead * 0.78],
      [sx * L.rHead * 0.64, L.headCenterLocalY + L.rHead * 0.37, L.rHead * 0.67]
    ], [0.0045 * S, 0.0055 * S, 0.0035 * S], 8, 6);
    headPivot.add(makeMesh(`duck_brow_${tag}`, browGeo, matBeak, false));
    browGeo.dispose();

    // Soft Rosy Cheek Blush
    const blush = makeMesh(`duck_blush_${tag}`, blushGeo, matBlush, false);
    blush.position.set(sx * L.rHead * 0.68, L.headCenterLocalY - L.rHead * 0.06, L.rHead * 0.66);
    blush.rotation.set(0.06, sx * 0.66, 0);
    headPivot.add(blush);
  }
  nostrilGeo.dispose();
  blushGeo.dispose();

  // 5. Swappable Structural Accessories (Hero Asymmetry & Silhouette Variety)
  if (accessoryStyle === 'classic_bandana') {
    const collarPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const rx = L.rNeck * 1.18;
      const rz = L.rNeck * 1.24;
      collarPts.push([Math.cos(a) * rx, L.neckBaseY + L.neckH * 0.34, L.neckZ + Math.sin(a) * rz]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 18, 8, { closed: true, profile: 'strap', aspect: 1.4 });
    animGroup.add(markNamedPart(makeMesh('duck_bandana_collar', collarGeo, matCloth)));
    collarGeo.dispose();

    const bibGeo = makeBeveledExtrude([
      [-0.056 * S, 0.022 * S],
      [ 0.056 * S, 0.022 * S],
      [ 0.000 * S, -0.062 * S]
    ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });
    const bib = markNamedPart(makeMesh('duck_bandana_bib', bibGeo, matCloth));
    bib.position.set(0, L.neckBaseY + L.neckH * 0.16, L.neckZ + L.rNeck * 1.24);
    bib.rotation.x = -0.34;
    animGroup.add(bib);
    bibGeo.dispose();

    // Asymmetric Side Knot + Trailing Ribbon Tails (-X side)
    const knotGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.06, seed: 5 });
    const knot = makeMesh('duck_bandana_knot', knotGeo, matClothTrim);
    knot.position.set(-L.rNeck * 1.26, L.neckBaseY + L.neckH * 0.32, L.neckZ - 0.012 * S);
    animGroup.add(knot);
    knotGeo.dispose();

    const tail1Geo = makeTaperedTube([
      [-L.rNeck * 1.24, L.neckBaseY + L.neckH * 0.30, L.neckZ - 0.014 * S],
      [-L.rNeck * 1.56, L.neckBaseY + L.neckH * 0.18, L.neckZ - 0.032 * S],
      [-L.rNeck * 1.78, L.neckBaseY + L.neckH * 0.04, L.neckZ - 0.046 * S]
    ], [0.009 * S, 0.012 * S, 0.006 * S], 8, 6, { profile: 'ribbon', aspect: 1.8 });
    animGroup.add(makeMesh('duck_bandana_tail_1', tail1Geo, matCloth));
    tail1Geo.dispose();

    // Chunky Brass Collar Bell
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.016 * S], [0.014 * S, -0.012 * S], [0.016 * S, 0], [0.012 * S, 0.014 * S], [0, 0.016 * S]
    ], 12));
    const bell = markNamedPart(makeMesh('duck_collar_bell', bellGeo, matHardware));
    bell.position.set(0, L.neckBaseY + L.neckH * 0.14, L.neckZ + L.rNeck * 1.44);
    animGroup.add(bell);
    bellGeo.dispose();
  } else if (accessoryStyle === 'sailor_hat') {
    const hatOffset = makeOffsetGroup(headPivot, 'duck_sailor_hat_offset', {
      rot: [-0.10, 0.08, -0.16],
      pos: [0.010 * S, L.headCenterLocalY + L.rHead * 0.84, -0.008 * S]
    });
    const brimGeo = makeLatheProfile([
      [0, -0.012 * S],
      [L.rHead * 0.62, -0.012 * S],
      [L.rHead * 0.72, 0.016 * S],
      [L.rHead * 0.64, 0.038 * S],
      [L.rHead * 0.50, 0.032 * S],
      [0, 0.022 * S]
    ], 18);
    hatOffset.add(markNamedPart(makeMesh('duck_sailor_brim', brimGeo, matCloth)));
    brimGeo.dispose();

    const crownGeo = makeLatheProfile([
      [0, 0.018 * S],
      [L.rHead * 0.56, 0.018 * S],
      [L.rHead * 0.66, 0.056 * S],
      [L.rHead * 0.44, 0.078 * S],
      [0, 0.082 * S]
    ], 18);
    hatOffset.add(markNamedPart(makeMesh('duck_sailor_crown', crownGeo, matCloth)));
    crownGeo.dispose();

    const ribbonGeo = makeLatheProfile([
      [L.rHead * 0.58, 0.024 * S],
      [L.rHead * 0.64, 0.024 * S],
      [L.rHead * 0.64, 0.042 * S],
      [L.rHead * 0.58, 0.042 * S]
    ], 18);
    hatOffset.add(makeMesh('duck_sailor_ribbon', ribbonGeo, matClothTrim));
    ribbonGeo.dispose();

    const anchorBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.008 * S, 0.004 * S, 1, 2.4));
    const anchorBadge = makeMesh('duck_sailor_badge', anchorBadgeGeo, matHardware);
    anchorBadge.position.set(0.008 * S, 0.036 * S, L.rHead * 0.64);
    hatOffset.add(anchorBadge);
    anchorBadgeGeo.dispose();
  } else if (accessoryStyle === 'rubber_ring') {
    const rRingMajor = L.bodyW * 0.54;
    const ringGeo = new THREE.TorusGeometry(rRingMajor, L.rRingTube, 12, 24);
    const ringMesh = markNamedPart(makeMesh('duck_swim_ring', ringGeo, matCloth));
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.scale.set(1.0, 1.24, 0.92);
    ringMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.30, -L.bodyL * 0.02);
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const stripeGeo = new THREE.TorusGeometry(L.rRingTube + 0.0035 * S, 0.008 * S, 8, 16);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const sx = Math.cos(a) * rRingMajor;
      const sz = Math.sin(a) * rRingMajor * 1.24 - L.bodyL * 0.02;
      const stripe = makeMesh(`duck_ring_stripe_${i + 1}`, stripeGeo, matClothTrim);
      stripe.position.set(sx, L.bodyBaseY + L.bodyH * 0.30, sz);
      stripe.rotation.y = -a;
      animGroup.add(stripe);
    }
    stripeGeo.dispose();

    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.009 * S, 0], [0.011 * S, 0.018 * S], [0.007 * S, 0.022 * S], [0, 0.022 * S]
    ], 10));
    const nozzle = makeMesh('duck_ring_valve', nozzleGeo, matHardware);
    nozzle.position.set(rRingMajor * 0.72, L.bodyBaseY + L.bodyH * 0.30 + L.rRingTube * 0.80, -L.bodyL * 0.02 + rRingMajor * 0.82);
    nozzle.rotation.set(0.20, 0, -0.22);
    animGroup.add(nozzle);
    nozzleGeo.dispose();
  }

  // 6. Optional Playful Soap Bubble Cluster (Snugly Embedded on Tail & Flank Base — Zero Float)
  if (hasBathBubbles) {
    const bubbleSpecs = [
      [1,  L.bodyW * 0.42, L.bodyBaseY + 0.032 * S,  L.bodyL * 0.24, 0.032 * S],
      [2,  L.bodyW * 0.48, L.bodyBaseY + 0.056 * S,  L.bodyL * 0.16, 0.021 * S],
      [3, -L.bodyW * 0.36, L.bodyBaseY + 0.034 * S, -L.bodyL * 0.28, 0.028 * S],
      [4, -L.bodyW * 0.22, L.bodyBaseY + L.bodyH * 0.80, -L.bodyL * 0.38, 0.024 * S],
      [5,  L.bodyW * 0.16, L.bodyBaseY + L.bodyH * 0.86, -L.bodyL * 0.44, 0.017 * S]
    ];
    for (const [bi, bx, by, bz, rBub] of bubbleSpecs) {
      const bGeo = new THREE.SphereGeometry(rBub, 12, 10);
      const bMesh = makeMesh(`duck_bath_bubble_${bi}`, bGeo, matBubble, false);
      bMesh.position.set(bx + (rand() - 0.5) * 0.004 * S, by, bz + (rand() - 0.5) * 0.004 * S);
      animGroup.add(bMesh);
      bGeo.dispose();
    }

    const foamBeadGeo = makeFaceted(new THREE.IcosahedronGeometry(0.012 * S, 0));
    const foamSpark = makeMesh('duck_bubble_spark', foamBeadGeo, matCoreGlow, false);
    foamSpark.position.set(-L.bodyW * 0.34, L.bodyBaseY + 0.038 * S, -L.bodyL * 0.26);
    animGroup.add(foamSpark);
    foamBeadGeo.dispose();
  }

  // Sockets & Analytical Physics Collider
  addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', headPivot, [0, L.headCenterLocalY + L.rHead * 0.94, 0], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_rubber_duck',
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