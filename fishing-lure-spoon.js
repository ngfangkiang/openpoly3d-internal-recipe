// Asset: fishing_lure_spoon | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Sculpted cupped metallic fishing lure spoon with treble hook, optional feather hackle & barrel swivel on a cozy oak-and-cork tackle cradle.
// Rig: static_diorama | Pivot: bottom-center | Align: auto-bottom | Facing: +Z

export const meta = {
  id: 'fishing_lure_spoon',
  name: 'Fishing Lure Spoon',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'collectible_tackle', 'customizable_colorway'],
  sceneTags: ['fishing', 'lure', 'spoon', 'tackle', 'cozy', 'outdoor', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Corner of the cork tackle block for a spare bobber, sinker, or small pickup',
    pickup_center: 'Center of the spoon lure body for showcase or hand-held attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gold_trout',
      options: ['gold_trout', 'silver_salmon', 'copper_pike']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.03
    },
    hasFeatherTassel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSwivelRig: {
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
      label: 'Gold Trout Spoon',
      values: { colorway: 'gold_trout', accentColor: '', bladeLength: 0.36, hasFeatherTassel: true, hasSwivelRig: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Silver Spoon',
      values: { colorway: 'silver_salmon', accentColor: '', bladeLength: 0.28, hasFeatherTassel: false, hasSwivelRig: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Trophy Copper Pike Spoon',
      values: { colorway: 'copper_pike', accentColor: '', bladeLength: 0.46, hasFeatherTassel: true, hasSwivelRig: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Luminous Night Glow Spoon',
      values: { colorway: 'silver_salmon', accentColor: '#00E5FF', bladeLength: 0.38, hasFeatherTassel: true, hasSwivelRig: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Copper Casting Spoon',
      values: { colorway: 'copper_pike', accentColor: '#FF9E2C', bladeLength: 0.40, hasFeatherTassel: false, hasSwivelRig: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_tackle_box',
    'bamboo_fishing_rod',
    'cozy_bobber_float',
    'woven_fish_creel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFeatherGeo,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gold_trout', 'silver_salmon', 'copper_pike'], 'gold_trout');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeLength = clamp(options.bladeLength, 0.28, 0.46, 0.36);
  const hasFeatherTassel = options.hasFeatherTassel !== undefined ? Boolean(options.hasFeatherTassel) : true;
  const hasSwivelRig = options.hasSwivelRig !== undefined ? Boolean(options.hasSwivelRig) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeLength, hasFeatherTassel, hasSwivelRig, nightMode, scale: scaleVal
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
    gold_trout: {
      blade: '#E6B84C',
      stripe: '#C93B4B',
      brass: '#D4A24C',
      iron: '#3A414A',
      oak: '#8B5A32',
      cork: '#C49A6C',
      feather: '#D63B48',
      featherTip: '#FFF6E5',
      glow: '#FF9E2C'
    },
    silver_salmon: {
      blade: '#C8D3E0',
      stripe: '#2F6FD6',
      brass: '#B8C4D0',
      iron: '#353C46',
      oak: '#7A502E',
      cork: '#C9A276',
      feather: '#2B8C82',
      featherTip: '#EEF5FB',
      glow: '#00E5FF'
    },
    copper_pike: {
      blade: '#D47B46',
      stripe: '#5AA838',
      brass: '#C99542',
      iron: '#323840',
      oak: '#6E4726',
      cork: '#BA8E60',
      feather: '#E07024',
      featherTip: '#FFF2D6',
      glow: '#9EFF3B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gold_trout;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = 0.25 * S;
  const baseH = 0.046 * S;
  const baseD = 0.20 * S;
  const bladeH = bladeLength * S;
  const bladeW = bladeH * 0.44;
  const bladeThick = 0.015 * S;
  const cupDepth = 0.024 * S;
  const hookDrop = 0.118 * S;
  const lureBotY = baseH + hookDrop + 0.014 * S;
  const lureCenterY = lureBotY + bladeH * 0.5;
  const lureTopY = lureBotY + bladeH;
  const rRing = 0.018 * S;
  const rWire = 0.0042 * S;
  const rBead = 0.015 * S;
  const rEye = 0.022 * S;
  const rShank = 0.0052 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, bladeH, bladeW, bladeThick, cupDepth,
    hookDrop, lureBotY, lureCenterY, lureTopY,
    rRing, rWire, rBead, rEye, rShank
  });

  const matBlade = makeMat('mat_spoon_blade', 'primary_surface', {
    color: pal.blade,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    hdrClearcoat: 0.35,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matStripe = makeMat('mat_spoon_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.18,
    metalness: 0.12,
    clearcoat: 0.45,
    clearcoatRoughness: 0.14
  });
  const matBrass = makeMat('mat_spoon_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_hook_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matOak = makeMat('mat_tackle_oak', 'wood_natural', {
    color: pal.oak,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matCork = makeMat('mat_tackle_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cork'
  });
  const matFeather = makeMat('mat_tassel_feather', 'cloth_accent', {
    color: pal.feather,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matFeatherTip = makeMat('mat_tassel_tip', 'cloth_accent', {
    color: pal.featherTip,
    roughness: 0.78,
    metalness: 0.02
  });
  const matPupil = makeMat('mat_eye_pupil', 'secondary_trim', {
    color: '#181C24',
    roughness: 0.08,
    metalness: 0.15
  });
  const matGlow = makeMat('mat_lure_glow', 'emissive_core', {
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
    const p = PALETTES[applied.colorway] || PALETTES.gold_trout;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_spoon_blade) matByName.mat_spoon_blade.color.set(p.blade);
    if (matByName.mat_spoon_stripe) matByName.mat_spoon_stripe.color.set(p.stripe);
    if (matByName.mat_spoon_brass) matByName.mat_spoon_brass.color.set(p.brass);
    if (matByName.mat_hook_iron) matByName.mat_hook_iron.color.set(p.iron);
    if (matByName.mat_tackle_oak) matByName.mat_tackle_oak.color.set(p.oak);
    if (matByName.mat_tackle_cork) matByName.mat_tackle_cork.color.set(p.cork);
    if (matByName.mat_tassel_feather) matByName.mat_tassel_feather.color.set(p.feather);
    if (matByName.mat_tassel_tip) matByName.mat_tassel_tip.color.set(p.featherTip);
    if (matByName.mat_lure_glow) {
      matByName.mat_lure_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lure_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lure_glow, gHex, 1.45);
    }
  });

  // 1. Cozy Oak & Cork Tackle Display Base
  const oakGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.022 * S, 0.014 * S, 0.008 * S, { upAxis: '+y' });
  const oakBase = markNamedPart(makeMesh('tackle_oak_base', oakGeo, matOak));
  oakBase.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(oakBase);
  oakGeo.dispose();

  const corkGeo = makeRoundedBox(L.baseW - 0.052 * S, 0.012 * S, L.baseD - 0.052 * S, 0.004 * S, 1, 2.4);
  const corkPad = markNamedPart(makeMesh('tackle_cork_pad', corkGeo, matCork));
  corkPad.position.set(0, L.baseH - 0.008 * S, 0);
  animGroup.add(corkPad);
  corkGeo.dispose();

  const cornerRivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`base_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerRivetGeo, matBrass);
      rv.position.set(sx * (L.baseW * 0.5 - 0.013 * S), L.baseH + 0.001 * S, sz * (L.baseD * 0.5 - 0.013 * S));
      rv.scale.set(1, 0.55, 1);
      animGroup.add(rv);
    }
  }
  cornerRivetGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('tackle_name_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.baseH * 0.50, L.baseD * 0.5 + 0.003 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPOON LURE NO.7', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('tackle_plaque_label', plaqueMesh, matPlaqueDecal, [0.106 * S, 0.019 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // Spare split-ring & glowing bead resting on the cork corner
  const spareRingGeo = new THREE.TorusGeometry(0.013 * S, 0.0032 * S, 8, 14);
  const spareRing = makeMesh('cork_spare_ring', spareRingGeo, matBrass);
  spareRing.rotation.x = Math.PI * 0.5;
  spareRing.position.set(L.baseW * 0.27, L.baseH + 0.0005 * S, L.baseD * 0.19);
  animGroup.add(spareRing);
  spareRingGeo.dispose();

  const spareBeadGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  const spareBead = makeMesh('cork_spare_bead', spareBeadGeo, matStripe);
  spareBead.position.set(-L.baseW * 0.27, L.baseH + 0.005 * S, L.baseD * 0.20);
  animGroup.add(spareBead);
  spareBeadGeo.dispose();

  // 2. Spoon Lure Coordinate Evaluators (S-curve wobble + teardrop width)
  const evalSpoonHalfW = (u) => {
    const shaped = Math.pow(Math.sin(Math.pow(Math.max(0.02, Math.min(0.98, u)), 0.78) * Math.PI), 0.72);
    return L.bladeW * (0.14 + 0.36 * shaped);
  };
  const evalSpoonZ = (u) => L.bladeH * 0.068 * Math.sin((u - 0.34) * Math.PI * 1.15);

  const makeSpoonCupProfile = (halfW, thick, cup) => {
    const pts = [];
    const nSide = 7;
    for (let i = 0; i <= nSide; i++) {
      const t = -1 + (2 * i) / nSide;
      const x = t * halfW;
      const zFront = cup * (t * t - 0.55) + thick * 0.45;
      pts.push([x, zFront]);
    }
    for (let i = nSide; i >= 0; i--) {
      const t = -1 + (2 * i) / nSide;
      const x = t * halfW;
      const zBack = cup * (t * t - 0.55) - thick * 0.55 - thick * 0.22 * (1 - t * t);
      pts.push([x, zBack]);
    }
    return pts;
  };

  const lureGroup = makeGroup('lure_spoon_assembly');
  lureGroup.position.set(0, L.lureCenterY, 0.012 * S);
  lureGroup.rotation.x = -0.10;
  animGroup.add(lureGroup);

  const pathPts = [];
  const stations = [];
  const nStations = 11;
  for (let i = 0; i < nStations; i++) {
    const u = i / (nStations - 1);
    const y = (u - 0.5) * L.bladeH;
    const z = evalSpoonZ(u);
    const hw = evalSpoonHalfW(u);
    const cupScale = 0.35 + 0.65 * Math.sin(u * Math.PI);
    pathPts.push([0, y, z]);
    stations.push({
      t: u,
      profile: makeSpoonCupProfile(hw, L.bladeThick, L.cupDepth * cupScale),
      scaleX: 1,
      scaleY: 1
    });
  }

  const bladeGeo = bakeConvexEdgeHighlight(makeLoftSurface(pathPts, stations, {
    tubularSeg: 24,
    radialSeg: 18,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  }));
  const bladeMesh = markNamedPart(makeMesh('spoon_blade_body', bladeGeo, matBlade));
  lureGroup.add(bladeMesh);
  bladeGeo.dispose();

  // Front painted enamel stripes & scale shimmer decal
  const matFaceDecal = makeCanvasDecal('mat_spoon_face_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.52, w * 0.38, h * 0.42, 0, 0, Math.PI * 2);
    ctx2d.clip();
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 28;
    for (let k = -2; k <= 3; k++) {
      ctx2d.beginPath();
      ctx2d.moveTo(-20, h * (0.28 + k * 0.16));
      ctx2d.lineTo(w + 20, h * (0.12 + k * 0.16));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = 'rgba(255, 246, 229, 0.55)';
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 3; c++) {
        const cx = w * (0.30 + c * 0.20 + (r % 2) * 0.08);
        const cy = h * (0.28 + r * 0.11);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
    ctx2d.restore();
  }, { width: 256, height: 512, roughness: 0.20, metalness: 0.18 });
  mountSurfaceDecal('spoon_enamel_stripes', bladeMesh, matFaceDecal, [L.bladeW * 0.72, L.bladeH * 0.68], {
    face: '+z',
    offsetUV: [0, -L.bladeH * 0.04],
    surfaceOffset: 0.004 * S,
    conformToSurface: 'auto',
    parent: lureGroup
  });

  // Back convex spine rib & hammered dimple studs (back_34 polish)
  const spinePts = [];
  for (let i = 0; i <= 8; i++) {
    const u = 0.16 + (i / 8) * 0.68;
    const y = (u - 0.5) * L.bladeH;
    const cupScale = 0.35 + 0.65 * Math.sin(u * Math.PI);
    const zBack = evalSpoonZ(u) - 0.55 * L.cupDepth * cupScale - L.bladeThick * 0.72;
    spinePts.push([0, y, zBack]);
  }
  const spineGeo = makeTaperedTube(spinePts, [0.004 * S, 0.009 * S, 0.005 * S], 14, 8, { profile: 'd_trim' });
  lureGroup.add(makeMesh('spoon_back_spine', spineGeo, matBrass));
  spineGeo.dispose();

  const dimpleGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  for (const [di, u, sx] of [
    [1, 0.30, -1], [2, 0.30, 1],
    [3, 0.50, -1], [4, 0.50, 1],
    [5, 0.68, -1], [6, 0.68, 1]
  ]) {
    const hw = evalSpoonHalfW(u);
    const cupScale = 0.35 + 0.65 * Math.sin(u * Math.PI);
    const t = 0.48;
    const zBack = evalSpoonZ(u) + L.cupDepth * cupScale * (t * t - 0.55) - L.bladeThick * 0.58;
    const dm = makeMesh(`spoon_back_dimple_${di}`, dimpleGeo, matBrass);
    dm.position.set(sx * hw * t, (u - 0.5) * L.bladeH, zBack);
    dm.scale.set(1.0, 1.25, 0.45);
    lureGroup.add(dm);
  }
  dimpleGeo.dispose();

  // 3. 3D Glossy Lure Fish-Eye (upper-front focal point)
  const eyeU = 0.73;
  const eyeY = (eyeU - 0.5) * L.bladeH;
  const eyeZ = evalSpoonZ(eyeU) - 0.55 * L.cupDepth * (0.35 + 0.65 * Math.sin(eyeU * Math.PI)) + L.bladeThick * 0.45;
  const eyeBezelGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rEye, 0.0048 * S, 8, 16));
  const eyeBezel = markNamedPart(makeMesh('spoon_eye_bezel', eyeBezelGeo, matBrass));
  eyeBezel.position.set(0, eyeY, eyeZ + 0.003 * S);
  lureGroup.add(eyeBezel);
  eyeBezelGeo.dispose();

  const eyeIrisGeo = new THREE.SphereGeometry(L.rEye * 0.88, 12, 8);
  const eyeIris = markNamedPart(makeMesh('spoon_eye_iris', eyeIrisGeo, matGlow, false));
  eyeIris.position.set(0, eyeY, eyeZ + 0.002 * S);
  eyeIris.scale.set(1, 1, 0.42);
  lureGroup.add(eyeIris);
  eyeIrisGeo.dispose();

  const eyePupilGeo = new THREE.SphereGeometry(L.rEye * 0.44, 10, 8);
  const eyePupil = makeMesh('spoon_eye_pupil', eyePupilGeo, matPupil);
  eyePupil.position.set(0, eyeY, eyeZ + 0.009 * S);
  eyePupil.scale.set(1, 1, 0.45);
  lureGroup.add(eyePupil);
  eyePupilGeo.dispose();

  // 4. Nose & Tail Grommets + Chunky Split Rings
  const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.008 * S, -0.011 * S], [0.016 * S, -0.011 * S],
    [0.016 * S, 0.011 * S], [0.008 * S, 0.011 * S]
  ], 12));
  const noseY = L.bladeH * 0.44;
  const noseZ = evalSpoonZ(0.94);
  const tailY = -L.bladeH * 0.44;
  const tailZ = evalSpoonZ(0.06);

  const noseGrommet = makeMesh('spoon_nose_grommet', grommetGeo, matBrass);
  noseGrommet.rotation.x = Math.PI * 0.5;
  noseGrommet.position.set(0, noseY, noseZ);
  lureGroup.add(noseGrommet);

  const tailGrommet = makeMesh('spoon_tail_grommet', grommetGeo, matBrass);
  tailGrommet.rotation.x = Math.PI * 0.5;
  tailGrommet.position.set(0, tailY, tailZ);
  lureGroup.add(tailGrommet);
  grommetGeo.dispose();

  const splitRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing, L.rWire, 8, 18));
  const noseRing = markNamedPart(makeMesh('spoon_nose_split_ring', splitRingGeo, matBrass));
  noseRing.position.set(0, noseY + L.rRing * 1.15, noseZ);
  lureGroup.add(noseRing);

  const tailRing = markNamedPart(makeMesh('spoon_tail_split_ring', splitRingGeo, matBrass));
  tailRing.position.set(0, tailY - L.rRing * 1.15, tailZ);
  lureGroup.add(tailRing);
  splitRingGeo.dispose();

  // 5. Optional Upper Barrel Swivel, Attractor Bead & Snap Clip
  if (hasSwivelRig) {
    const swivelBaseY = noseY + L.rRing * 2.15;
    const swivelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.008 * S, 0], [0.012 * S, 0.010 * S],
      [0.013 * S, 0.022 * S], [0.011 * S, 0.030 * S],
      [0.013 * S, 0.038 * S], [0.012 * S, 0.048 * S],
      [0.008 * S, 0.056 * S], [0, 0.056 * S]
    ], 12));
    const swivelBarrel = markNamedPart(makeMesh('swivel_barrel_body', swivelGeo, matBrass));
    swivelBarrel.position.set(0, swivelBaseY, noseZ);
    lureGroup.add(swivelBarrel);
    swivelGeo.dispose();

    const smallRingGeo = new THREE.TorusGeometry(0.011 * S, 0.0034 * S, 8, 14);
    const swBotRing = makeMesh('swivel_lower_eye', smallRingGeo, matBrass);
    swBotRing.rotation.y = Math.PI * 0.5;
    swBotRing.position.set(0, swivelBaseY - 0.004 * S, noseZ);
    lureGroup.add(swBotRing);

    const swTopRing = makeMesh('swivel_upper_eye', smallRingGeo, matBrass);
    swTopRing.rotation.y = Math.PI * 0.5;
    swTopRing.position.set(0, swivelBaseY + 0.060 * S, noseZ);
    lureGroup.add(swTopRing);
    smallRingGeo.dispose();

    const topBeadGeo = new THREE.SphereGeometry(L.rBead * 0.85, 10, 8);
    const topBead = markNamedPart(makeMesh('swivel_uv_bead', topBeadGeo, matGlow, false));
    topBead.position.set(0, swivelBaseY + 0.028 * S, noseZ);
    topBead.scale.set(1.12, 0.75, 1.12);
    lureGroup.add(topBead);
    topBeadGeo.dispose();

    const snapPts = [
      [0, swivelBaseY + 0.064 * S, noseZ],
      [-0.014 * S, swivelBaseY + 0.082 * S, noseZ],
      [-0.010 * S, swivelBaseY + 0.112 * S, noseZ],
      [0, swivelBaseY + 0.122 * S, noseZ],
      [0.012 * S, swivelBaseY + 0.110 * S, noseZ],
      [0.013 * S, swivelBaseY + 0.080 * S, noseZ],
      [0, swivelBaseY + 0.064 * S, noseZ]
    ];
    const snapGeo = makeTaperedTube(snapPts, 0.0034 * S, 16, 6, { closed: true });
    lureGroup.add(markNamedPart(makeMesh('swivel_snap_clip', snapGeo, matIron)));
    snapGeo.dispose();
  }

  // 6. Forged 3-Prong Treble Hook (Hanging Cleanly Below Tail Split Ring)
  const hookTopY = tailY - L.rRing * 2.0;
  const shankLen = 0.064 * S;
  const shankGeo = makeLatheProfile([
    [0, -shankLen], [L.rShank * 1.15, -shankLen],
    [L.rShank * 1.25, -shankLen * 0.65], [L.rShank, -0.008 * S],
    [L.rShank * 1.4, 0], [0, 0]
  ], 10);
  const hookShank = markNamedPart(makeMesh('treble_hook_shank', shankGeo, matIron));
  hookShank.position.set(0, hookTopY, tailZ);
  lureGroup.add(hookShank);
  shankGeo.dispose();

  const hookEyeGeo = new THREE.TorusGeometry(0.009 * S, 0.0032 * S, 6, 12);
  const hookEye = makeMesh('treble_hook_eye', hookEyeGeo, matIron);
  hookEye.rotation.y = Math.PI * 0.5;
  hookEye.position.set(0, hookTopY + 0.003 * S, tailZ);
  lureGroup.add(hookEye);
  hookEyeGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const ang = (i * 2 * Math.PI) / 3 + Math.PI / 6;
    const c = Math.cos(ang), s = Math.sin(ang);
    const bendY = hookTopY - shankLen;
    const prongPts = [
      [0, bendY + 0.008 * S, tailZ],
      [c * 0.008 * S, bendY - 0.016 * S, tailZ + s * 0.008 * S],
      [c * 0.026 * S, bendY - 0.024 * S, tailZ + s * 0.026 * S],
      [c * 0.038 * S, bendY - 0.006 * S, tailZ + s * 0.038 * S],
      [c * 0.033 * S, bendY + 0.018 * S, tailZ + s * 0.033 * S]
    ];
    const prongGeo = makeTaperedTube(prongPts, [0.0044 * S, 0.0042 * S, 0.0038 * S, 0.0028 * S, 0.0011 * S], 14, 6);
    lureGroup.add(markNamedPart(makeMesh(`treble_hook_prong_${i + 1}`, prongGeo, matIron)));
    prongGeo.dispose();

    const barbPts = [
      [c * 0.034 * S, bendY + 0.012 * S, tailZ + s * 0.034 * S],
      [c * 0.024 * S, bendY + 0.004 * S, tailZ + s * 0.024 * S]
    ];
    const barbGeo = makeTaperedTube(barbPts, [0.0024 * S, 0.0008 * S], 4, 5);
    lureGroup.add(makeMesh(`treble_hook_barb_${i + 1}`, barbGeo, matIron));
    barbGeo.dispose();
  }

  // 7. Optional Feathered Hackle Tassel & Whip-Finish Wrap
  if (hasFeatherTassel) {
    const wrapGeo = makeLatheProfile([
      [0, -0.034 * S], [0.012 * S, -0.034 * S],
      [0.015 * S, -0.022 * S], [0.014 * S, -0.010 * S],
      [0.010 * S, 0], [0, 0]
    ], 12);
    const wrapMesh = markNamedPart(makeMesh('tassel_thread_wrap', wrapGeo, matFeather));
    wrapMesh.position.set(0, hookTopY - 0.006 * S, tailZ);
    lureGroup.add(wrapMesh);
    wrapGeo.dispose();

    const tailBeadGeo = new THREE.SphereGeometry(L.rBead, 10, 8);
    const tailBead = markNamedPart(makeMesh('tassel_glow_bead', tailBeadGeo, matGlow, false));
    tailBead.position.set(0, hookTopY - 0.004 * S, tailZ);
    lureGroup.add(tailBead);
    tailBeadGeo.dispose();

    const featherCount = 5;
    for (let fi = 0; fi < featherCount; fi++) {
      const fAng = (fi * 2 * Math.PI) / featherCount;
      const fLen = (0.072 + (fi % 2) * 0.014) * S;
      const fGeo = makeFeatherGeo(fLen, 0.022 * S, 0.0045 * S, {
        segL: 5,
        ringPts: 6,
        droop: 0.008 * S,
        style: 'avian_organic'
      });
      const fMat = fi % 2 === 0 ? matFeather : matFeatherTip;
      const fMesh = makeMesh(`tassel_hackle_feather_${fi + 1}`, fGeo, fMat);
      fMesh.position.set(Math.cos(fAng) * 0.008 * S, hookTopY - 0.026 * S, tailZ + Math.sin(fAng) * 0.008 * S);
      fMesh.rotation.order = 'YXZ';
      fMesh.rotation.y = -fAng + Math.PI * 0.5;
      fMesh.rotation.x = Math.PI * 0.5 - 0.30;
      lureGroup.add(fMesh);
      fGeo.dispose();
    }
  }

  // 8. Rear Brass Cradle Support Stem & Side Retaining Clips (Zero Floating Guarantee)
  const mountU = 0.40;
  const mountLocalY = (mountU - 0.5) * L.bladeH;
  const mountLocalZ = evalSpoonZ(mountU) - 0.55 * L.cupDepth - L.bladeThick * 0.55;
  const cosT = Math.cos(-0.10), sinT = Math.sin(-0.10);
  const mountWorldY = L.lureCenterY + mountLocalY * cosT - mountLocalZ * sinT;
  const mountWorldZ = 0.012 * S + mountLocalY * sinT + mountLocalZ * cosT;

  const stemPts = [
    [0, L.baseH - 0.016 * S, -L.baseD * 0.24],
    [0, L.baseH + 0.055 * S, -L.baseD * 0.25],
    [0, mountWorldY - 0.045 * S, mountWorldZ - 0.048 * S],
    [0, mountWorldY, mountWorldZ + 0.006 * S]
  ];
  const stemGeo = makeTaperedTube(stemPts, [0.0085 * S, 0.0075 * S, 0.0065 * S, 0.0055 * S], 16, 8);
  animGroup.add(markNamedPart(makeMesh('cradle_support_stem', stemGeo, matBrass)));
  stemGeo.dispose();

  const stemCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseH - 0.008 * S], [0.022 * S, L.baseH - 0.008 * S],
    [0.018 * S, L.baseH + 0.012 * S], [0.011 * S, L.baseH + 0.016 * S],
    [0, L.baseH + 0.016 * S]
  ], 12));
  const stemCollar = makeMesh('cradle_base_collar', stemCollarGeo, matBrass);
  stemCollar.position.set(0, 0, -L.baseD * 0.24);
  animGroup.add(stemCollar);
  stemCollarGeo.dispose();

  const cupMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const cupMount = makeMesh('cradle_back_saddle', cupMountGeo, matBrass);
  cupMount.position.set(0, mountWorldY, mountWorldZ - 0.003 * S);
  cupMount.rotation.x = -0.10;
  animGroup.add(cupMount);
  cupMountGeo.dispose();

  const clipHalfW = evalSpoonHalfW(mountU);
  for (const sx of [-1, 1]) {
    const armPts = [
      [0, mountWorldY, mountWorldZ - 0.004 * S],
      [sx * (clipHalfW * 0.65), mountWorldY, mountWorldZ - 0.002 * S],
      [sx * (clipHalfW + 0.004 * S), mountWorldY, mountWorldZ + 0.010 * S],
      [sx * (clipHalfW - 0.006 * S), mountWorldY, mountWorldZ + 0.022 * S]
    ];
    const armGeo = makeTaperedTube(armPts, 0.0042 * S, 10, 6);
    animGroup.add(makeMesh(`cradle_side_clip_${sx > 0 ? 'l' : 'r'}`, armGeo, matBrass));
    armGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.lureCenterY, 0.012 * S], [0, 0, 0], {
    provides: 'prop_small'
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.27, L.baseH, -L.baseD * 0.16], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_fishing_lure_spoon',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}