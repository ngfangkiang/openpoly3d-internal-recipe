// Asset: tailor_pin_cushion | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi ribbed tomato pin cushion with turned wood saucer, pearl pins, tethered strawberry emery bag, thread spool, and brass thimble.

export const meta = {
  id: 'tailor_pin_cushion',
  name: 'Tailor Pin Cushion',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.38,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_prop', 'tabletop_decor', 'customizable_colorway'],
  sceneTags: ['crafting', 'sewing', 'tailor', 'pin_cushion', 'cozy', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center dimple above the tuft button for mounting a small craft accent or status marker',
    slot_1: 'Side tabletop craft slot beside the saucer for small sewing tools or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_tomato',
      options: ['vintage_tomato', 'royal_velvet', 'pastel_atelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cushionPlumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    pinCount: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 4,
      max: 10,
      step: 1
    },
    companionSet: {
      type: 'select',
      group: 'structure',
      default: 'full_kit',
      options: ['full_kit', 'emery_only', 'cushion_only']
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
      label: 'Vintage Tomato Atelier',
      values: { colorway: 'vintage_tomato', accentColor: '', cushionPlumpness: 1.0, pinCount: 7, companionSet: 'full_kit', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pastel Cushion',
      values: { colorway: 'pastel_atelier', accentColor: '', cushionPlumpness: 0.80, pinCount: 4, companionSet: 'cushion_only', nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Royal Tailor Kit',
      values: { colorway: 'royal_velvet', accentColor: '', cushionPlumpness: 1.25, pinCount: 10, companionSet: 'full_kit', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Arcane Sewing Kit',
      values: { colorway: 'royal_velvet', accentColor: '#00E5FF', cushionPlumpness: 1.05, pinCount: 8, companionSet: 'emery_only', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Plump Emery Studio Cushion',
      values: { colorway: 'pastel_atelier', accentColor: '#FF9E2C', cushionPlumpness: 1.20, pinCount: 6, companionSet: 'emery_only', nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'tailor_brass_shears',
    'wooden_thread_spool_rack',
    'vintage_measuring_tape',
    'woven_sewing_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_tomato', 'royal_velvet', 'pastel_atelier'], 'vintage_tomato');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cushionPlumpness = clamp(options.cushionPlumpness, 0.75, 1.30, 1.0);
  const pinCount = clampInt(options.pinCount, 4, 10, 7);
  const companionSet = pick(options.companionSet, ['full_kit', 'emery_only', 'cushion_only'], 'full_kit');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cushionPlumpness, pinCount, companionSet, nightMode, scale: scaleVal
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
    vintage_tomato: {
      fabric: '#C93B4B',
      wood: '#8A5630',
      trim: '#FFF2DC',
      brass: '#D4A24C',
      steel: '#C4CFD9',
      pearl: '#FFF7EA',
      leaf: '#3B8C5A',
      spoolThread: '#2F6FD6',
      glow: '#FF9E2C'
    },
    royal_velvet: {
      fabric: '#4A357A',
      wood: '#5E3B24',
      trim: '#E8C97E',
      brass: '#E2B44F',
      steel: '#B8C6D6',
      pearl: '#F2E7FF',
      leaf: '#2E6F52',
      spoolThread: '#C93B4B',
      glow: '#00E5FF'
    },
    pastel_atelier: {
      fabric: '#E07A8B',
      wood: '#B07D50',
      trim: '#FFF8EC',
      brass: '#D9AE62',
      steel: '#CCD6E0',
      pearl: '#FFFDF8',
      leaf: '#56A868',
      spoolThread: '#57A6D4',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_tomato;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBase = 0.178 * S;
  const baseH = 0.068 * S;
  const seatY = 0.052 * S;
  const rCushion = 0.172 * S * (0.94 + 0.06 * cushionPlumpness);
  const cushionH = 0.168 * S * cushionPlumpness;
  const cushionCenterY = seatY + cushionH * 0.44;
  const cushionTopY = seatY + cushionH * 0.92;
  const rButton = 0.026 * S;

  const hasEmery = companionSet === 'full_kit' || companionSet === 'emery_only';
  const hasKitProps = companionSet === 'full_kit';

  const rEmery = 0.044 * S;
  const emeryLen = 0.098 * S;
  const emeryTiltZ = 0.56;
  const emeryX = rBase + rEmery + 0.056 * S;
  const emeryZ = 0.105 * S;
  const emeryBaseY = rEmery * Math.sin(emeryTiltZ) + 0.008 * S;

  const rSpool = 0.052 * S;
  const spoolH = 0.118 * S;
  const spoolX = -(rBase + rSpool + 0.036 * S);
  const spoolZ = -0.078 * S;

  const rThimble = 0.030 * S;
  const thimbleH = 0.054 * S;
  const thimbleX = -(rBase + rThimble + 0.034 * S);
  const thimbleZ = 0.062 * S;

  const L = strictLayout({
    S, rBase, baseH, seatY, rCushion, cushionH, cushionCenterY, cushionTopY, rButton,
    rEmery, emeryLen, emeryTiltZ, emeryX, emeryZ, emeryBaseY,
    rSpool, spoolH, spoolX, spoolZ,
    rThimble, thimbleH, thimbleX, thimbleZ
  });

  const matFabric = makeMat('mat_cushion_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_cushion_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.35,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cushion_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.35
  });
  const matLeaf = makeMat('mat_emery_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.30
  });
  const matSpoolThread = makeMat('mat_spool_thread', 'cloth_accent', {
    color: pal.spoolThread, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.40
  });
  const matBrass = makeMat('mat_cushion_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.18
  });
  const matSteel = makeMat('mat_pin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPearl = makeMat('mat_pin_pearl', 'primary_surface', {
    color: pal.pearl, roughness: 0.14, metalness: 0.12
  });
  const matGlow = makeMat('mat_pin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_tomato;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cushion_fabric) matByName.mat_cushion_fabric.color.set(p.fabric);
    if (matByName.mat_cushion_wood) matByName.mat_cushion_wood.color.set(p.wood);
    if (matByName.mat_cushion_trim) matByName.mat_cushion_trim.color.set(p.trim);
    if (matByName.mat_emery_leaf) matByName.mat_emery_leaf.color.set(p.leaf);
    if (matByName.mat_spool_thread) matByName.mat_spool_thread.color.set(p.spoolThread);
    if (matByName.mat_cushion_brass) matByName.mat_cushion_brass.color.set(p.brass);
    if (matByName.mat_pin_steel) matByName.mat_pin_steel.color.set(p.steel);
    if (matByName.mat_pin_pearl) matByName.mat_pin_pearl.color.set(p.pearl);
    if (matByName.mat_pin_glow) {
      matByName.mat_pin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pin_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_pin_glow, gHex, 1.35);
    }
  });

  // 1. Turned wooden saucer pedestal base (watertight lathe)
  const baseProfile = [
    [0.0, 0.0],
    [L.rBase * 0.86, 0.0],
    [L.rBase * 0.90, 0.012 * S],
    [L.rBase * 0.82, 0.024 * S],
    [L.rBase * 0.94, 0.042 * S],
    [L.rBase * 1.00, 0.056 * S],
    [L.rBase * 0.98, L.baseH],
    [L.rBase * 0.88, L.baseH],
    [L.rBase * 0.84, L.seatY],
    [0.0, L.seatY]
  ];
  const woodBaseGeo = makeLatheProfile(baseProfile, lodSeg(24, 14));
  const woodBase = markNamedPart(makeMesh('cushion_wood_base', woodBaseGeo, matWood));
  animGroup.add(woodBase);
  woodBaseGeo.dispose();

  // Brass collar ring stepped proudly around saucer rim
  const rimRingGeo = new THREE.TorusGeometry(L.rBase * 0.995, 0.0085 * S, 8, lodSeg(24, 14));
  const rimRing = markNamedPart(makeMesh('cushion_brass_rim', rimRingGeo, matBrass));
  rimRing.rotation.x = Math.PI * 0.5;
  rimRing.position.set(0, L.baseH * 0.80, 0);
  animGroup.add(rimRing);
  rimRingGeo.dispose();

  // 8 chunky 1.5x domed brass studs around the wooden waist
  const studGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const stud = makeMesh(`cushion_base_stud_${i}`, studGeo, matBrass);
    stud.position.set(Math.sin(ang) * L.rBase * 0.945, 0.044 * S, Math.cos(ang) * L.rBase * 0.945);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Front brass atelier plaque + canvas decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.030 * S, 0.016 * S, 0.005 * S, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('cushion_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, 0.036 * S, L.rBase * 0.945);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_atelier_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('cushion_plaque_label', plaqueMesh, matPlaqueDecal, [0.074 * S, 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Plump ribbed tomato cushion core + 6 sculpted tuft lobes + twine cords + braided trim
  const cushionProfile = [
    [0.0, L.seatY - 0.010 * S],
    [L.rCushion * 0.78, L.seatY - 0.006 * S],
    [L.rCushion * 0.96, L.seatY + L.cushionH * 0.22],
    [L.rCushion * 0.99, L.seatY + L.cushionH * 0.48],
    [L.rCushion * 0.88, L.seatY + L.cushionH * 0.76],
    [L.rCushion * 0.56, L.seatY + L.cushionH * 0.96],
    [L.rCushion * 0.24, L.seatY + L.cushionH * 0.97],
    [0.0, L.cushionTopY - 0.012 * S]
  ];
  const cushionCoreGeo = makeLatheProfile(cushionProfile, lodSeg(24, 14));
  const cushionCore = markNamedPart(makeMesh('cushion_tomato_core', cushionCoreGeo, matFabric));
  animGroup.add(cushionCore);
  cushionCoreGeo.dispose();

  const lobeCount = 6;
  const lobeGeo = makeSmoothBlob(L.rCushion * 0.46, {
    wSeg: lodSeg(12, 8),
    hSeg: lodSeg(10, 6),
    amp: 0.025,
    freq: 2.2,
    scaleX: 1.08,
    scaleY: 0.82 * cushionPlumpness,
    scaleZ: 1.12,
    seed: 11
  });
  for (let i = 0; i < lobeCount; i++) {
    const ang = (i / lobeCount) * Math.PI * 2;
    const lobe = makeMesh(`cushion_tuft_lobe_${i}`, lobeGeo, matFabric);
    lobe.position.set(
      Math.sin(ang) * L.rCushion * 0.55,
      L.cushionCenterY + 0.012 * S * cushionPlumpness,
      Math.cos(ang) * L.rCushion * 0.55
    );
    lobe.rotation.y = ang;
    animGroup.add(lobe);
  }
  lobeGeo.dispose();

  // 6 taut cinch twine cords nested cleanly into the lobe grooves
  for (let i = 0; i < lobeCount; i++) {
    const ang = ((i + 0.5) / lobeCount) * Math.PI * 2;
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const pts = [
      [sx * L.rCushion * 0.86, L.baseH - 0.004 * S, sz * L.rCushion * 0.86],
      [sx * L.rCushion * 1.005, L.seatY + L.cushionH * 0.34, sz * L.rCushion * 1.005],
      [sx * L.rCushion * 0.95, L.seatY + L.cushionH * 0.68, sz * L.rCushion * 0.95],
      [sx * L.rCushion * 0.52, L.seatY + L.cushionH * 0.955, sz * L.rCushion * 0.52],
      [sx * L.rButton * 0.55, L.cushionTopY - 0.008 * S, sz * L.rButton * 0.55]
    ];
    const cordGeo = makeTaperedTube(pts, 0.0045 * S, lodSeg(12, 8), 6, { profile: 'round' });
    const cordMesh = makeMesh(`cushion_tuft_cord_${i}`, cordGeo, matTrim);
    animGroup.add(cordMesh);
    cordGeo.dispose();
  }

  // Braided rope trim hiding the saucer-to-fabric seam
  const braidPts = [];
  const braidSegs = 20;
  for (let i = 0; i < braidSegs; i++) {
    const a = (i / braidSegs) * Math.PI * 2;
    braidPts.push([Math.sin(a) * L.rBase * 0.90, L.baseH + 0.004 * S, Math.cos(a) * L.rBase * 0.90]);
  }
  const braidGeo = makeTaperedTube(braidPts, 0.011 * S, lodSeg(24, 14), 7, { closed: true, profile: 'round' });
  const braidMesh = markNamedPart(makeMesh('cushion_braid_collar', braidGeo, matTrim));
  animGroup.add(braidMesh);
  braidGeo.dispose();

  // Center top tuft button + crossed silk stitch threads
  const btnProfile = [
    [0.0, 0.0],
    [L.rButton * 0.92, 0.0],
    [L.rButton, 0.005 * S],
    [L.rButton * 0.96, 0.011 * S],
    [L.rButton * 0.62, 0.012 * S],
    [0.0, 0.009 * S]
  ];
  const btnGeo = makeLatheProfile(btnProfile, lodSeg(16, 10));
  const btnMesh = markNamedPart(makeMesh('cushion_top_button', btnGeo, matBrass));
  btnMesh.position.set(0, L.cushionTopY - 0.010 * S, 0);
  animGroup.add(btnMesh);
  btnGeo.dispose();

  for (const [ti, rotY] of [[0, Math.PI * 0.25], [1, -Math.PI * 0.25]]) {
    const stitchPts = [
      [-0.011 * S, L.cushionTopY - 0.003 * S, 0],
      [0, L.cushionTopY + 0.004 * S, 0],
      [0.011 * S, L.cushionTopY - 0.003 * S, 0]
    ];
    const stitchGeo = makeTaperedTube(stitchPts, 0.0028 * S, 6, 6);
    const stitch = makeMesh(`cushion_button_stitch_${ti}`, stitchGeo, matTrim);
    stitch.rotation.y = rotY;
    animGroup.add(stitch);
    stitchGeo.dispose();
  }

  // 3. Sewing pins (4..10 driven by pinCount, including 1 glowing hero enchanter's pin)
  const pinSpecs = [
    { az: 0.42, tilt: 0.34, len: 0.145, rHead: 0.016, kind: 'glow' },
    { az: 1.38, tilt: 0.44, len: 0.128, rHead: 0.014, kind: 'pearl' },
    { az: 2.35, tilt: 0.38, len: 0.132, rHead: 0.014, kind: 'brass' },
    { az: 3.45, tilt: 0.42, len: 0.126, rHead: 0.014, kind: 'pearl' },
    { az: 4.48, tilt: 0.36, len: 0.136, rHead: 0.015, kind: 'brass' },
    { az: 5.52, tilt: 0.46, len: 0.122, rHead: 0.014, kind: 'pearl' },
    { az: 0.92, tilt: 0.58, len: 0.118, rHead: 0.013, kind: 'brass' },
    { az: 2.88, tilt: 0.56, len: 0.120, rHead: 0.013, kind: 'pearl' },
    { az: 4.96, tilt: 0.54, len: 0.124, rHead: 0.013, kind: 'brass' },
    { az: 1.92, tilt: 0.28, len: 0.140, rHead: 0.015, kind: 'pearl' }
  ];

  const heroGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const pearlHeadGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);

  for (let i = 0; i < pinCount; i++) {
    const spec = pinSpecs[i];
    const dirX = Math.sin(spec.az) * Math.sin(spec.tilt);
    const dirY = Math.cos(spec.tilt);
    const dirZ = Math.cos(spec.az) * Math.sin(spec.tilt);

    const anchorR = L.rCushion * (0.28 + 0.48 * Math.sin(spec.tilt));
    const anchorX = Math.sin(spec.az) * anchorR;
    const anchorZ = Math.cos(spec.az) * anchorR;
    const anchorY = L.cushionCenterY + L.cushionH * 0.38 * Math.cos(spec.tilt);

    const embedDepth = 0.036 * S;
    const stickOut = spec.len * S * 0.64;
    const pStart = [anchorX - dirX * embedDepth, anchorY - dirY * embedDepth, anchorZ - dirZ * embedDepth];
    const pEnd = [anchorX + dirX * stickOut, anchorY + dirY * stickOut, anchorZ + dirZ * stickOut];

    const shaftGeo = makeTaperedTube([pStart, pEnd], [0.0022 * S, 0.0034 * S], 4, 6);
    const shaftMesh = makeMesh(`pin_shaft_${i}`, shaftGeo, matSteel);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const headMat = spec.kind === 'glow' ? matGlow : (spec.kind === 'brass' ? matBrass : matPearl);
    const headMesh = makeMesh(
      spec.kind === 'glow' ? 'pin_hero_glow_head' : `pin_head_${i}`,
      spec.kind === 'glow' ? heroGemGeo : pearlHeadGeo,
      headMat,
      spec.kind !== 'glow'
    );
    headMesh.position.set(pEnd[0], pEnd[1], pEnd[2]);
    if (spec.kind === 'glow') {
      markNamedPart(headMesh);
      headMesh.rotation.set(0.3, spec.az, 0.25);
    } else {
      const hScale = spec.rHead / 0.014;
      headMesh.scale.set(hScale, hScale, hScale);
    }
    animGroup.add(headMesh);
  }
  heroGemGeo.dispose();
  pearlHeadGeo.dispose();

  // Threaded tailor's sewing needle with graceful silk thread loop on front-left
  const nStart = [-0.042 * S, L.cushionCenterY + 0.010 * S, 0.068 * S];
  const nEye = [-0.102 * S, L.cushionTopY + 0.056 * S, 0.118 * S];
  const needleShaftGeo = makeTaperedTube([nStart, nEye], [0.0020 * S, 0.0038 * S], 6, 6);
  const needleShaft = markNamedPart(makeMesh('tailor_needle_shaft', needleShaftGeo, matSteel));
  animGroup.add(needleShaft);
  needleShaftGeo.dispose();

  const needleEyeGeo = new THREE.TorusGeometry(0.0075 * S, 0.0024 * S, 6, 12);
  const needleEye = makeMesh('tailor_needle_eye', needleEyeGeo, matBrass);
  needleEye.position.set(nEye[0], nEye[1], nEye[2]);
  needleEye.rotation.set(0.5, 0.65, 0.2);
  animGroup.add(needleEye);
  needleEyeGeo.dispose();

  const silkPts = [
    [nEye[0], nEye[1], nEye[2]],
    [-0.145 * S, L.cushionTopY + 0.025 * S, 0.145 * S],
    [-0.168 * S, L.baseH + 0.045 * S, 0.115 * S],
    [-0.132 * S, L.baseH + 0.006 * S, 0.128 * S]
  ];
  const silkGeo = makeTaperedTube(silkPts, 0.0032 * S, lodSeg(14, 8), 6);
  const silkMesh = markNamedPart(makeMesh('tailor_silk_thread', silkGeo, matSpoolThread));
  animGroup.add(silkMesh);
  silkGeo.dispose();

  // 4. Optional tethered strawberry emery bag (front-right, resting cleanly on y = 0)
  if (hasEmery) {
    const eyeletGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 6, 12);
    const eyelet = makeMesh('saucer_tether_eyelet', eyeletGeo, matBrass);
    eyelet.position.set(L.rBase * 0.94, L.baseH * 0.65, 0.058 * S);
    eyelet.rotation.y = 0.35;
    animGroup.add(eyelet);
    eyeletGeo.dispose();

    const emeryGroup = new THREE.Group();
    emeryGroup.name = 'strawberry_emery_group';
    emeryGroup.position.set(L.emeryX, L.emeryBaseY, L.emeryZ);
    emeryGroup.rotation.set(0.12, -0.45, -L.emeryTiltZ);
    animGroup.add(emeryGroup);

    const berryProfile = [
      [0.0, 0.0],
      [L.rEmery * 0.56, 0.010 * S],
      [L.rEmery * 0.96, 0.032 * S],
      [L.rEmery * 1.00, 0.056 * S],
      [L.rEmery * 0.72, 0.082 * S],
      [L.rEmery * 0.24, L.emeryLen],
      [0.0, L.emeryLen]
    ];
    const berryGeo = makeLatheProfile(berryProfile, lodSeg(16, 10));
    const berryMesh = markNamedPart(makeMesh('emery_strawberry_body', berryGeo, matFabric));
    emeryGroup.add(berryMesh);
    berryGeo.dispose();

    // 5-petal felt calyx star at berry base
    const calyxPts = [];
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const rr = (i % 2 === 0 ? L.rEmery * 0.92 : L.rEmery * 0.40);
      calyxPts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
    }
    const calyxGeo = makeBeveledExtrude(calyxPts, 0.007 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 });
    const calyxMesh = makeMesh('emery_calyx_crown', calyxGeo, matLeaf);
    calyxMesh.position.set(0, 0.003 * S, 0);
    emeryGroup.add(calyxMesh);
    calyxGeo.dispose();

    // Golden seed beads embedded around berry
    const seedGeo = new THREE.SphereGeometry(0.0038 * S, 6, 5);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      const yRow = (i % 2 === 0 ? 0.038 : 0.062) * S;
      const rRow = (i % 2 === 0 ? 0.94 : 0.82) * L.rEmery;
      const seed = makeMesh(`emery_seed_${i}`, seedGeo, matBrass);
      seed.position.set(Math.sin(a) * rRow, yRow, Math.cos(a) * rRow);
      emeryGroup.add(seed);
    }
    seedGeo.dispose();

    // Curved braided tether cord connecting saucer eyelet to berry crown
    const tetherPts = [
      [L.rBase * 0.94, L.baseH * 0.65, 0.058 * S],
      [L.rBase * 1.08, 0.020 * S, 0.088 * S],
      [L.emeryX - 0.018 * S, 0.018 * S, L.emeryZ - 0.008 * S],
      [L.emeryX, L.emeryBaseY + 0.004 * S, L.emeryZ]
    ];
    const tetherGeo = makeTaperedTube(tetherPts, 0.0042 * S, lodSeg(12, 8), 6);
    const tetherMesh = markNamedPart(makeMesh('emery_tether_cord', tetherGeo, matTrim));
    animGroup.add(tetherMesh);
    tetherGeo.dispose();
  }

  // 5. Optional companion wooden thread spool + brass thimble (back-left, sum-of-radii spaced)
  if (hasKitProps) {
    const spoolProfile = [
      [0.0, 0.0],
      [L.rSpool, 0.0],
      [L.rSpool, 0.014 * S],
      [L.rSpool * 0.66, 0.022 * S],
      [L.rSpool * 0.66, L.spoolH - 0.022 * S],
      [L.rSpool, L.spoolH - 0.014 * S],
      [L.rSpool, L.spoolH],
      [0.0, L.spoolH]
    ];
    const spoolWoodGeo = makeLatheProfile(spoolProfile, lodSeg(18, 12));
    const spoolWood = markNamedPart(makeMesh('companion_thread_spool', spoolWoodGeo, matWood));
    spoolWood.position.set(L.spoolX, 0, L.spoolZ);
    animGroup.add(spoolWood);
    spoolWoodGeo.dispose();

    const wrapProfile = [
      [0.0, 0.021 * S],
      [L.rSpool * 0.86, 0.021 * S],
      [L.rSpool * 0.89, L.spoolH * 0.5],
      [L.rSpool * 0.86, L.spoolH - 0.021 * S],
      [0.0, L.spoolH - 0.021 * S]
    ];
    const wrapGeo = makeLatheProfile(wrapProfile, lodSeg(18, 12));
    const spoolWrap = makeMesh('companion_spool_thread', wrapGeo, matSpoolThread);
    spoolWrap.position.set(L.spoolX, 0, L.spoolZ);
    animGroup.add(spoolWrap);
    wrapGeo.dispose();

    const matSpoolLabel = makeCanvasDecal('mat_spool_top_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF5E0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#3B2816';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('NO. 40', w * 0.5, h * 0.34, w * 0.68);
      ctx2d.fillText('SILK', w * 0.5, h * 0.68, w * 0.62);
      ctx2d.fillStyle = '#5A3A22';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.10, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.62, metalness: 0.02 });
    const labelDiam = L.rSpool * 1.72;
    mountSurfaceDecal('companion_spool_label', spoolWood, matSpoolLabel, [labelDiam, labelDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Dimpled brass thimble resting cleanly on y = 0
    const thimbleProfile = [
      [0.0, 0.0],
      [L.rThimble * 1.06, 0.0],
      [L.rThimble * 1.08, 0.008 * S],
      [L.rThimble * 0.96, 0.014 * S],
      [L.rThimble * 0.84, L.thimbleH * 0.78],
      [L.rThimble * 0.62, L.thimbleH * 0.95],
      [0.0, L.thimbleH]
    ];
    const thimbleGeo = makeLatheProfile(thimbleProfile, lodSeg(16, 10));
    const thimbleMesh = markNamedPart(makeMesh('companion_brass_thimble', thimbleGeo, matBrass));
    thimbleMesh.position.set(L.thimbleX, 0, L.thimbleZ);
    animGroup.add(thimbleMesh);
    thimbleGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.cushionTopY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.emeryX, 0.02 * S, L.emeryZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pin_cushion_body',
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