// Asset: cozy_metal_lure | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi metallic jigging lure with 3D eyes, foil decals, treble hook, optional willow spinner & feather tail.

export const meta = {
  id: 'cozy_metal_lure',
  name: 'Cozy Metal Fishing Lure',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'collectible_tackle', 'fishing_bait', 'customizable_colorway'],
  sceneTags: ['fishing', 'lure', 'metal', 'jig', 'spoon', 'tackle', 'cozy', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of gravity anchor for pickup or tackle-box placement',
    top_stack: 'Dorsal ridge anchor for small status markers or fishing line floats',
    custom_line_tie: 'Front nose split-ring anchor for fishing line or water trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_sardine',
      options: ['silver_sardine', 'gold_perch', 'crimson_minnow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lureLength: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    hasSpinnerBlade: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFeatherTail: {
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
      label: 'Silver Sardine Jig',
      values: { colorway: 'silver_sardine', accentColor: '', lureLength: 0.48, hasSpinnerBlade: true, hasFeatherTail: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Micro Spoon Lure',
      values: { colorway: 'gold_perch', accentColor: '', lureLength: 0.36, hasSpinnerBlade: false, hasFeatherTail: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Trophy Deep-Sea Jig',
      values: { colorway: 'crimson_minnow', accentColor: '', lureLength: 0.62, hasSpinnerBlade: true, hasFeatherTail: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Bioluminescent Night Lure',
      values: { colorway: 'silver_sardine', accentColor: '#00E5FF', lureLength: 0.50, hasSpinnerBlade: true, hasFeatherTail: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Golden Bucktail Minnow',
      values: { colorway: 'gold_perch', accentColor: '#FF9E2C', lureLength: 0.54, hasSpinnerBlade: false, hasFeatherTail: true, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'wooden_tackle_box',
    'bamboo_fishing_rod',
    'cork_fishing_bobber',
    'wicker_fish_creel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeLoftSurface, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeCurvedPatch, makeFeatherGeo,
    makeFaceted, bakeConvexEdgeHighlight, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_sardine', 'gold_perch', 'crimson_minnow'], 'silver_sardine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lureLength = clamp(options.lureLength, 0.36, 0.62, 0.48);
  const hasSpinnerBlade = options.hasSpinnerBlade !== undefined ? Boolean(options.hasSpinnerBlade) : true;
  const hasFeatherTail = options.hasFeatherTail !== undefined ? Boolean(options.hasFeatherTail) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lureLength, hasSpinnerBlade, hasFeatherTail, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    silver_sardine: {
      body: '#B8C8D8', dorsal: '#2F6FD6', brass: '#D4A24C', steel: '#C6D2DE',
      wrap: '#C93B4B', feather: '#FFF6E5', bead: '#FF3B6B', iris: '#FF9E2C', glow: '#00E5FF'
    },
    gold_perch: {
      body: '#E2B650', dorsal: '#3B8C5A', brass: '#D49A3A', steel: '#B8C4D0',
      wrap: '#C93B4B', feather: '#FF9E2C', bead: '#C93B4B', iris: '#FF3B6B', glow: '#FF9E2C'
    },
    crimson_minnow: {
      body: '#D4525E', dorsal: '#3A414A', brass: '#E0B24C', steel: '#C2CEDB',
      wrap: '#2F6FD6', feather: '#FFF6E5', bead: '#FFCA3A', iris: '#00E5FF', glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_sardine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyLen = lureLength * S;
  const halfL = bodyLen * 0.5;
  const bodyH = 0.148 * S;
  const bodyW = 0.092 * S;
  const keelH = 0.024 * S;
  const bodyCenterY = keelH + bodyH * 0.44;
  const rEye = 0.019 * S;
  const rNoseRing = 0.017 * S;
  const rTailRing = 0.016 * S;
  const rWire = 0.0042 * S;
  const rShank = 0.0055 * S;
  const rHookBend = 0.034 * S;
  const hookOriginZ = -halfL - 0.028 * S;
  const shankLen = 0.092 * S;

  const L = strictLayout({
    S, bodyLen, halfL, bodyH, bodyW, keelH, bodyCenterY,
    rEye, rNoseRing, rTailRing, rWire, rShank, rHookBend, hookOriginZ, shankLen
  });

  const matBody = makeMat('mat_lure_body', 'primary_surface', {
    color: pal.body, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.14, weathering: roleProfile.weatheringPreset
  });
  const matDorsal = makeMat('mat_lure_dorsal', 'secondary_trim', {
    color: pal.dorsal, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.80,
    hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.18
  });
  const matBrass = makeMat('mat_lure_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_lure_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.27, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWrap = makeMat('mat_lure_wrap', 'cloth_accent', {
    color: pal.wrap, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matFeather = makeMat('mat_lure_feather', 'cloth_accent', {
    color: pal.feather, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBead = makeMat('mat_lure_bead', 'secondary_trim', {
    color: pal.bead, roughness: 0.14, metalness: 0.12
  });
  const matGlow = makeMat('mat_lure_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_sardine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lure_body) matByName.mat_lure_body.color.set(p.body);
    if (matByName.mat_lure_dorsal) matByName.mat_lure_dorsal.color.set(p.dorsal);
    if (matByName.mat_lure_brass) matByName.mat_lure_brass.color.set(p.brass);
    if (matByName.mat_lure_steel) matByName.mat_lure_steel.color.set(p.steel);
    if (matByName.mat_lure_wrap) matByName.mat_lure_wrap.color.set(p.wrap);
    if (matByName.mat_lure_feather) matByName.mat_lure_feather.color.set(p.feather);
    if (matByName.mat_lure_bead) matByName.mat_lure_bead.color.set(p.bead);
    if (matByName.mat_lure_glow) {
      matByName.mat_lure_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lure_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_lure_glow, gHex, 1.45);
    }
  });

  const bodyProfile = [];
  const profSeg = 14;
  for (let i = 0; i < profSeg; i++) {
    const ang = (i / profSeg) * Math.PI * 2;
    const cx = Math.cos(ang);
    const cy = Math.sin(ang);
    const pinch = 1.0 - 0.22 * Math.pow(Math.abs(cy), 1.5);
    bodyProfile.push([cx * pinch, cy]);
  }

  const bodyPath = [
    [0, L.bodyCenterY + 0.002 * S, -L.halfL],
    [0, L.bodyCenterY + 0.007 * S, -L.halfL * 0.25],
    [0, L.bodyCenterY + 0.005 * S, L.halfL * 0.30],
    [0, L.bodyCenterY - 0.003 * S, L.halfL]
  ];
  const bodyStations = [
    { t: 0.00, profile: bodyProfile, scaleX: 0.009 * S, scaleY: 0.011 * S },
    { t: 0.14, profile: bodyProfile, scaleX: L.bodyW * 0.24, scaleY: L.bodyH * 0.27 },
    { t: 0.36, profile: bodyProfile, scaleX: L.bodyW * 0.44, scaleY: L.bodyH * 0.45 },
    { t: 0.62, profile: bodyProfile, scaleX: L.bodyW * 0.50, scaleY: L.bodyH * 0.50 },
    { t: 0.84, profile: bodyProfile, scaleX: L.bodyW * 0.41, scaleY: L.bodyH * 0.42 },
    { t: 0.95, profile: bodyProfile, scaleX: L.bodyW * 0.20, scaleY: L.bodyH * 0.23 },
    { t: 1.00, profile: bodyProfile, scaleX: 0.008 * S, scaleY: 0.010 * S }
  ];

  const bodyGeo = bakeConvexEdgeHighlight(makeLoftSurface(bodyPath, bodyStations, {
    tubularSeg: 22, radialSeg: profSeg, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  }));
  const bodyMesh = markNamedPart(makeMesh('lure_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const keelGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW * 0.58, L.keelH, L.bodyLen * 0.48, 0.006 * S, 2, 2.35, 0.88
  ));
  const keelMesh = markNamedPart(makeMesh('lure_belly_keel', keelGeo, matBrass));
  keelMesh.position.set(0, L.keelH * 0.5, L.bodyLen * 0.04);
  animGroup.add(keelMesh);
  keelGeo.dispose();

  const dorsalFinPts = [
    [-L.halfL * 0.42, 0],
    [-L.halfL * 0.18, L.bodyH * 0.28],
    [L.halfL * 0.24, L.bodyH * 0.22],
    [L.halfL * 0.44, 0]
  ];
  const dorsalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dorsalFinPts, 0.018 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const dorsalMesh = markNamedPart(makeMesh('lure_dorsal_ridge', dorsalGeo, matDorsal));
  dorsalMesh.position.set(0, L.bodyCenterY + L.bodyH * 0.42, 0);
  animGroup.add(dorsalMesh);
  dorsalGeo.dispose();

  const bellyEyeletGeo = new THREE.TorusGeometry(0.011 * S, L.rWire * 0.85, 8, 14);
  const bellyEyelet = makeMesh('lure_belly_eyelet', bellyEyeletGeo, matSteel);
  bellyEyelet.rotation.y = Math.PI * 0.5;
  bellyEyelet.position.set(0, L.keelH * 0.55, -L.bodyLen * 0.22);
  animGroup.add(bellyEyelet);
  bellyEyeletGeo.dispose();

  const noseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S], [0.016 * S, -0.010 * S], [0.018 * S, 0.004 * S],
    [0.013 * S, 0.014 * S], [0, 0.014 * S]
  ], 14));
  const noseCollar = makeMesh('lure_nose_collar', noseCollarGeo, matBrass);
  noseCollar.rotation.x = Math.PI * 0.5;
  noseCollar.position.set(0, L.bodyCenterY - 0.003 * S, L.halfL - 0.006 * S);
  animGroup.add(noseCollar);
  noseCollarGeo.dispose();

  const noseEyeletGeo = new THREE.TorusGeometry(0.013 * S, L.rWire, 8, 16);
  const noseEyelet = markNamedPart(makeMesh('lure_nose_eyelet', noseEyeletGeo, matSteel));
  noseEyelet.rotation.y = Math.PI * 0.5;
  noseEyelet.position.set(0, L.bodyCenterY - 0.003 * S, L.halfL + 0.009 * S);
  animGroup.add(noseEyelet);
  noseEyeletGeo.dispose();

  const noseSplitGeo = new THREE.TorusGeometry(L.rNoseRing, L.rWire * 0.88, 8, 18);
  const noseSplit = markNamedPart(makeMesh('lure_nose_split_ring', noseSplitGeo, matSteel));
  noseSplit.position.set(0, L.bodyCenterY - 0.003 * S, L.halfL + 0.024 * S);
  animGroup.add(noseSplit);
  noseSplitGeo.dispose();

  const tailCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S], [0.015 * S, -0.010 * S], [0.017 * S, 0.004 * S],
    [0.012 * S, 0.013 * S], [0, 0.013 * S]
  ], 14));
  const tailCollar = makeMesh('lure_tail_collar', tailCollarGeo, matBrass);
  tailCollar.rotation.x = -Math.PI * 0.5;
  tailCollar.position.set(0, L.bodyCenterY + 0.002 * S, -L.halfL + 0.006 * S);
  animGroup.add(tailCollar);
  tailCollarGeo.dispose();

  const tailEyeletGeo = new THREE.TorusGeometry(0.012 * S, L.rWire, 8, 16);
  const tailEyelet = makeMesh('lure_tail_eyelet', tailEyeletGeo, matSteel);
  tailEyelet.rotation.y = Math.PI * 0.5;
  tailEyelet.position.set(0, L.bodyCenterY + 0.002 * S, -L.halfL - 0.008 * S);
  animGroup.add(tailEyelet);
  tailEyeletGeo.dispose();

  const tailSplitGeo = new THREE.TorusGeometry(L.rTailRing, L.rWire * 0.85, 8, 18);
  const tailSplit = markNamedPart(makeMesh('lure_tail_split_ring', tailSplitGeo, matSteel));
  tailSplit.position.set(0, L.bodyCenterY + 0.002 * S, -L.halfL - 0.021 * S);
  animGroup.add(tailSplit);
  tailSplitGeo.dispose();

  const eyeBezelGeo = new THREE.TorusGeometry(L.rEye * 1.12, 0.0048 * S, 8, 18);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';

    const gillPts = [
      [sx * L.bodyW * 0.44, L.bodyCenterY + L.bodyH * 0.25, L.halfL * 0.30],
      [sx * L.bodyW * 0.49, L.bodyCenterY + L.bodyH * 0.02, L.halfL * 0.22],
      [sx * L.bodyW * 0.44, L.bodyCenterY - L.bodyH * 0.22, L.halfL * 0.30]
    ];
    const gillGeo = makeTaperedTube(gillPts, [0.0045 * S, 0.0068 * S, 0.0045 * S], 10, 6, { profile: 'd_trim' });
    animGroup.add(makeMesh(`lure_gill_plate_${tag}`, gillGeo, matBrass));
    gillGeo.dispose();

    const glowPts = [
      [sx * L.bodyW * 0.26, L.bodyCenterY - L.bodyH * 0.16, -L.halfL * 0.55],
      [sx * L.bodyW * 0.44, L.bodyCenterY - L.bodyH * 0.21, -L.halfL * 0.04],
      [sx * L.bodyW * 0.43, L.bodyCenterY - L.bodyH * 0.18, L.halfL * 0.36]
    ];
    const glowGeo = makeTaperedTube(glowPts, [0.004 * S, 0.0065 * S, 0.0045 * S], 12, 6, { profile: 'strap' });
    animGroup.add(makeMesh(`lure_glow_stripe_${tag}`, glowGeo, matGlow, false));
    glowGeo.dispose();

    const bezel = makeMesh(`lure_eye_bezel_${tag}`, eyeBezelGeo, matBrass);
    bezel.position.set(sx * L.bodyW * 0.39, L.bodyCenterY + L.bodyH * 0.07, L.halfL * 0.58);
    bezel.rotation.y = sx * Math.PI * 0.45;
    animGroup.add(bezel);

    const eyeRes = buildStylizedEye(`lure_eye_${tag}`, {
      radius: L.rEye,
      irisColor: pal.iris,
      scleraColor: '#FFF6E5',
      pupilShape: 'round',
      highlightStyle: 'single',
      depthScale: 0.55,
      showLash: false,
      showEyelid: false
    });
    eyeRes.group.position.set(sx * L.bodyW * 0.38, L.bodyCenterY + L.bodyH * 0.07, L.halfL * 0.58);
    eyeRes.group.rotation.y = sx * Math.PI * 0.45;
    animGroup.add(markNamedPart(eyeRes.group));
  }
  eyeBezelGeo.dispose();

  const matFlankDecal = makeCanvasDecal('mat_lure_flank_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(47, 111, 214, 0.72)');
    grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.45)');
    grad.addColorStop(1, 'rgba(212, 162, 76, 0.25)');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.46, h * 0.42, 0, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx2d.lineWidth = 3;
    for (let x = 28; x < w - 28; x += 26) {
      for (let y = 26; y < h - 26; y += 22) {
        ctx2d.beginPath();
        ctx2d.arc(x, y + ((x / 26) % 2) * 10, 11, -Math.PI * 0.42, Math.PI * 0.42);
        ctx2d.stroke();
      }
    }

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.14, h * 0.50);
    ctx2d.lineTo(w * 0.86, h * 0.50);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('JIG 40G', w * 0.52, h * 0.68, w * 0.56);
  }, { width: 256, height: 128, roughness: 0.22, metalness: 0.45 });

  for (const [face, tag] of [['+x', 'l'], ['-x', 'r']]) {
    mountSurfaceDecal(`lure_flank_decal_${tag}`, bodyMesh, matFlankDecal, [L.bodyLen * 0.46, L.bodyH * 0.52], {
      face,
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  const hookPivot = markNamedPart(mountPivotAtLocal('hook_pivot', animGroup, [0, L.bodyCenterY + 0.002 * S, L.hookOriginZ], {
    role: 'hook_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-30, 30], y: [-45, 45] }
  }));

  const shankGeo = makeTaperedTube([[0, 0, 0.006 * S], [0, 0, -L.shankLen]], [L.rShank, L.rShank * 0.92], 8, 8);
  hookPivot.add(markNamedPart(makeMesh('lure_hook_shank', shankGeo, matSteel)));
  shankGeo.dispose();

  const wrapCollarGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rShank * 1.95, -0.014 * S], [L.rShank * 2.15, -0.032 * S],
    [L.rShank * 1.85, -0.050 * S], [0, -0.052 * S]
  ], 12);
  const wrapCollar = markNamedPart(makeMesh('lure_hook_wrap_collar', wrapCollarGeo, matWrap));
  wrapCollar.rotation.x = Math.PI * 0.5;
  hookPivot.add(wrapCollar);
  wrapCollarGeo.dispose();

  const barbGeo = makeBeveledExtrude([[0, 0], [0.009 * S, -0.004 * S], [0.002 * S, -0.014 * S]], 0.004 * S, 0.001 * S, {
    axis: 'z', bevelSegments: 1
  });
  const prongAngles = [Math.PI * 0.5, Math.PI * (7 / 6), Math.PI * (11 / 6)];
  for (let i = 0; i < 3; i++) {
    const ang = prongAngles[i];
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rB = L.rHookBend;
    const zEnd = -L.shankLen;
    const prongPts = [
      [0, 0, zEnd + 0.010 * S],
      [ca * rB * 0.26, sa * rB * 0.26, zEnd - rB * 0.42],
      [ca * rB * 0.72, sa * rB * 0.72, zEnd - rB * 0.46],
      [ca * rB * 1.02, sa * rB * 1.02, zEnd - rB * 0.12],
      [ca * rB * 0.96, sa * rB * 0.96, zEnd + rB * 0.34]
    ];
    const prongGeo = makeTaperedTube(prongPts, [L.rShank * 0.90, L.rShank * 0.84, L.rShank * 0.76, L.rShank * 0.60, 0.0016 * S], 14, 6);
    hookPivot.add(makeMesh(`lure_hook_bend_${i + 1}`, prongGeo, matSteel));
    prongGeo.dispose();

    const barb = makeMesh(`lure_hook_barb_${i + 1}`, barbGeo, matSteel);
    barb.position.set(ca * rB * 0.90, sa * rB * 0.90, zEnd + rB * 0.18);
    barb.rotation.z = ang;
    hookPivot.add(barb);
  }
  barbGeo.dispose();

  if (hasFeatherTail) {
    const featherCount = 5;
    for (let i = 0; i < featherCount; i++) {
      const ang = (i / featherCount) * Math.PI * 2 + 0.25;
      const fGeo = makeFeatherGeo(0.115 * S, 0.026 * S, 0.004 * S, {
        segL: 5, ringPts: 6, droop: 0.012 * S, side: i % 2 === 0 ? 'l' : 'r', style: 'plume_phoenix'
      });
      const fMesh = makeMesh(`lure_feather_${i + 1}`, fGeo, i % 2 === 0 ? matFeather : matWrap);
      fMesh.position.set(Math.cos(ang) * 0.008 * S, Math.sin(ang) * 0.008 * S, -0.026 * S);
      fMesh.rotation.order = 'ZYX';
      fMesh.rotation.set(0.18, Math.PI, ang);
      hookPivot.add(fMesh);
      fGeo.dispose();
    }
  }

  if (hasSpinnerBlade) {
    const armStart = [0, L.bodyCenterY + L.bodyH * 0.38, -L.halfL * 0.26];
    const armMid = [0, L.bodyCenterY + L.bodyH * 0.66, -L.halfL * 0.72];
    const armEnd = [0, L.bodyCenterY + L.bodyH * 0.62, -L.halfL - 0.048 * S];
    const wireGeo = makeTaperedTube([armStart, armMid, armEnd], L.rWire * 0.85, 14, 6);
    animGroup.add(markNamedPart(makeMesh('lure_spinner_wire', wireGeo, matSteel)));
    wireGeo.dispose();

    const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    for (const [bi, bz] of [[1, -L.halfL * 0.88], [2, -L.halfL - 0.018 * S]]) {
      const bead = makeMesh(`lure_spinner_bead_${bi}`, beadGeo, bi === 1 ? matBead : matBrass);
      bead.position.set(0, L.bodyCenterY + L.bodyH * 0.64, bz);
      animGroup.add(bead);
    }
    beadGeo.dispose();

    const spinnerPivot = markNamedPart(mountPivotAtLocal('spinner_pivot', animGroup, armEnd, {
      role: 'spinner_blade',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z', 'y'],
      limitsDeg: { z: [-180, 180], y: [-35, 35] },
      idleMotion: { spinRpm: 48, spinAxis: 'z' }
    }));

    const clevisGeo = new THREE.TorusGeometry(0.010 * S, L.rWire * 0.75, 6, 12);
    const clevis = makeMesh('lure_spinner_clevis', clevisGeo, matBrass);
    clevis.rotation.y = Math.PI * 0.5;
    spinnerPivot.add(clevis);
    clevisGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.048 * S, 0.096 * S, 0.005 * S, 0.42, 0.22, {
      segX: 8, segY: 10, oval: 0.94
    }));
    const bladeMesh = markNamedPart(makeMesh('lure_spinner_blade', bladeGeo, matBrass));
    bladeMesh.rotation.x = Math.PI * 0.5 - 0.26;
    bladeMesh.position.set(0, -0.012 * S, -0.052 * S);
    spinnerPivot.add(bladeMesh);
    bladeGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('top_stack', animGroup, [0, L.bodyCenterY + L.bodyH * 0.52, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('custom_line_tie', animGroup, [0, L.bodyCenterY - 0.003 * S, L.halfL + 0.036 * S], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

  addAutoCollider(animGroup, {
    name: 'col_metal_lure_main',
    type: 'capsule',
    axis: 'z',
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