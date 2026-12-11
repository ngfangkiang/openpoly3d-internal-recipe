// Asset: hanging_wool_stocking | Pack: holiday | OpenPoly3D V1.0 Recipe
// Cozy artisan wall-mounted knit wool stocking with brass hook, braided cuff, pom-poms, holly & tucked gifts.
export const meta = {
  id: 'hanging_wool_stocking',
  name: 'Hanging Wool Stocking',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'festive_decor', 'loot_source', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'stocking', 'wool', 'fireplace', 'winter', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cuff opening for tucked holiday gifts, scrolls, or glowing pickups',
    wall_mount: 'Rear plaque anchor face for snapping flush to mantels or interior walls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_nordic',
      options: ['crimson_nordic', 'pine_cabin', 'frost_cocoa']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stockingLength: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.02
    },
    isStuffedWithGifts: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPomPomsAndHolly: {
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
      label: 'Classic Crimson Stocking',
      values: { colorway: 'crimson_nordic', accentColor: '', stockingLength: 0.56, isStuffedWithGifts: true, hasPomPomsAndHolly: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Knit Sock',
      values: { colorway: 'frost_cocoa', accentColor: '', stockingLength: 0.44, isStuffedWithGifts: false, hasPomPomsAndHolly: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Fireplace Stocking',
      values: { colorway: 'pine_cabin', accentColor: '', stockingLength: 0.70, isStuffedWithGifts: true, hasPomPomsAndHolly: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Fairy-Lit Yuletide Stocking',
      values: { colorway: 'crimson_nordic', accentColor: '#FF9E2C', stockingLength: 0.58, isStuffedWithGifts: true, hasPomPomsAndHolly: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Nordic Minimal Stocking',
      values: { colorway: 'frost_cocoa', accentColor: '#00E5FF', stockingLength: 0.62, isStuffedWithGifts: false, hasPomPomsAndHolly: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'festive_evergreen_wreath',
    'fireplace_hearth_mantel',
    'wrapped_holiday_gift_stack',
    'peppermint_candy_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_nordic', 'pine_cabin', 'frost_cocoa'], 'crimson_nordic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stockingLength = clamp(options.stockingLength, 0.42, 0.72, 0.56);
  const isStuffedWithGifts = options.isStuffedWithGifts !== undefined ? Boolean(options.isStuffedWithGifts) : true;
  const hasPomPomsAndHolly = options.hasPomPomsAndHolly !== undefined ? Boolean(options.hasPomPomsAndHolly) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stockingLength, isStuffedWithGifts, hasPomPomsAndHolly, nightMode, scale: scaleVal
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
    crimson_nordic: {
      wool: '#C4323E',
      cuff: '#F6EFE2',
      patch: '#2E6F40',
      wood: '#8D5B34',
      brass: '#D8A648',
      holly: '#2C7242',
      berry: '#E63946',
      giftBox: '#2F6FD6',
      giftRibbon: '#F2C14E',
      candyBase: '#FFF6E5',
      candyStripe: '#D62839',
      glow: '#FF9E2C'
    },
    pine_cabin: {
      wool: '#2C6B43',
      cuff: '#F4EAD5',
      patch: '#B8333D',
      wood: '#6E4526',
      brass: '#D4A24C',
      holly: '#3C8C52',
      berry: '#E84855',
      giftBox: '#C93B4B',
      giftRibbon: '#F5D061',
      candyBase: '#FFF6E5',
      candyStripe: '#C93B4B',
      glow: '#FFAA33'
    },
    frost_cocoa: {
      wool: '#4A6FA5',
      cuff: '#EEF5FB',
      patch: '#8C5A3C',
      wood: '#9A6C45',
      brass: '#C7D3DF',
      holly: '#3E8268',
      berry: '#FF5C77',
      giftBox: '#D97B48',
      giftRibbon: '#EEF5FB',
      candyBase: '#EEF5FB',
      candyStripe: '#3B82C4',
      glow: '#6BE5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_nordic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = stockingLength * S;
  const plaqueW = 0.135 * S;
  const plaqueH = 0.155 * S;
  const plaqueD = 0.024 * S;
  const hookY = totalH + 0.068 * S;
  const hangY = hookY - 0.028 * S;
  const hangZ = plaqueD + 0.046 * S;
  const loopDrop = 0.064 * S;
  const cuffH = totalH * 0.24;
  const cuffTopY = -loopDrop + 0.014 * S;
  const cuffBotY = cuffTopY - cuffH;
  const cuffCenterY = (cuffTopY + cuffBotY) * 0.5;
  const plumpMul = isStuffedWithGifts ? 1.12 : 0.96;
  const rLeg = totalH * 0.152 * plumpMul;
  const rCuff = rLeg * 1.18;
  const legDrop = totalH * 0.56;
  const footL = totalH * 0.44;
  const rHook = 0.0085 * S;
  const rPom = 0.027 * S;
  const rCane = 0.0135 * S;

  const L = strictLayout({
    S, totalH, plaqueW, plaqueH, plaqueD, hookY, hangY, hangZ,
    loopDrop, cuffH, cuffTopY, cuffBotY, cuffCenterY,
    rLeg, rCuff, legDrop, footL, rHook, rPom, rCane
  });

  const matWool = makeMat('mat_stocking_wool', 'cloth_accent', {
    color: pal.wool, roughness: 0.89, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.55,
    weathering: roleProfile.weatheringPreset
  });
  const matCuff = makeMat('mat_stocking_cuff', 'cloth_accent', {
    color: pal.cuff, roughness: 0.91, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.65
  });
  const matPatch = makeMat('mat_stocking_patch', 'cloth_accent', {
    color: pal.patch, roughness: 0.87, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.50
  });
  const matInnerDark = makeMat('mat_stocking_inner', 'cloth_accent', {
    color: '#2B181C', roughness: 0.92, metalness: 0.0
  });
  const matWood = makeMat('mat_plaque_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.42
  });
  const matBrass = makeMat('mat_hook_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHolly = makeMat('mat_holly_leaf', 'primary_surface', {
    color: pal.holly, roughness: 0.48, metalness: 0.04
  });
  const matBerry = makeMat('mat_holly_berry', 'emissive_core', {
    color: pal.berry, roughness: 0.14, metalness: 0.12,
    emissive: pal.berry, emissiveIntensity: nightMode ? 0.85 : 0.06,
    dayEmissive: pal.berry, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matGiftBox = makeMat('mat_gift_box', 'secondary_trim', {
    color: pal.giftBox, roughness: 0.46, metalness: 0.06
  });
  const matGiftRibbon = makeMat('mat_gift_ribbon', 'secondary_trim', {
    color: pal.giftRibbon, roughness: 0.28, metalness: 0.34, hdrMetalness: 0.55
  });
  const matCandyBase = makeMat('mat_candy_base', 'secondary_trim', {
    color: pal.candyBase, roughness: 0.14, metalness: 0.06
  });
  const matCandyStripe = makeMat('mat_candy_stripe', 'secondary_trim', {
    color: pal.candyStripe, roughness: 0.16, metalness: 0.08
  });
  const matStarGlow = makeMat('mat_star_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matTagDecal = makeCanvasDecal('mat_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EBD5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8333D';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2E6F40';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOEL', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_nordic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stocking_wool) matByName.mat_stocking_wool.color.set(p.wool);
    if (matByName.mat_stocking_cuff) matByName.mat_stocking_cuff.color.set(p.cuff);
    if (matByName.mat_stocking_patch) matByName.mat_stocking_patch.color.set(p.patch);
    if (matByName.mat_plaque_wood) matByName.mat_plaque_wood.color.set(p.wood);
    if (matByName.mat_hook_brass) matByName.mat_hook_brass.color.set(p.brass);
    if (matByName.mat_holly_leaf) matByName.mat_holly_leaf.color.set(p.holly);
    if (matByName.mat_gift_box) matByName.mat_gift_box.color.set(p.giftBox);
    if (matByName.mat_gift_ribbon) matByName.mat_gift_ribbon.color.set(p.giftRibbon);
    if (matByName.mat_candy_base) matByName.mat_candy_base.color.set(p.candyBase);
    if (matByName.mat_candy_stripe) matByName.mat_candy_stripe.color.set(p.candyStripe);
    if (matByName.mat_holly_berry) {
      matByName.mat_holly_berry.color.set(p.berry);
      setDayEmissive(matByName.mat_holly_berry, p.berry, 0.06);
      setNightEmissive(matByName.mat_holly_berry, gHex, 0.95);
    }
    if (matByName.mat_star_glow) {
      matByName.mat_star_glow.color.set(gHex);
      setDayEmissive(matByName.mat_star_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_star_glow, gHex, 1.45);
    }
  });

  // 1. Wall-Mount Oak Plaque & Brass Hook Assembly (fixed on animGroup)
  const plaquePts = [
    [-L.plaqueW * 0.44, -L.plaqueH * 0.46],
    [L.plaqueW * 0.44, -L.plaqueH * 0.46],
    [L.plaqueW * 0.50, L.plaqueH * 0.14],
    [0, L.plaqueH * 0.52],
    [-L.plaqueW * 0.50, L.plaqueH * 0.14]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, L.plaqueD, 0.006 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const plaqueMesh = markNamedPart(makeMesh('wall_plaque_base', plaqueGeo, matWood));
  plaqueMesh.position.set(0, L.hookY, L.plaqueD * 0.5);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const escPts = [
    [-L.plaqueW * 0.28, -L.plaqueH * 0.28],
    [L.plaqueW * 0.28, -L.plaqueH * 0.28],
    [L.plaqueW * 0.32, L.plaqueH * 0.08],
    [0, L.plaqueH * 0.32],
    [-L.plaqueW * 0.32, L.plaqueH * 0.08]
  ];
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(escPts, 0.010 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  const escMesh = markNamedPart(makeMesh('wall_plaque_escutcheon', escGeo, matBrass));
  escMesh.position.set(0, L.hookY, L.plaqueD + 0.004 * S);
  animGroup.add(escMesh);
  escGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rivet = makeMesh(`wall_plaque_rivet_${sideTag}`, rivetGeo, matBrass);
    rivet.position.set(sx * L.plaqueW * 0.20, L.hookY - L.plaqueH * 0.16, L.plaqueD + 0.010 * S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const hookPath = [
    [0, L.hookY - 0.008 * S, L.plaqueD - 0.004 * S],
    [0, L.hookY - 0.014 * S, L.plaqueD + 0.024 * S],
    [0, L.hookY - 0.036 * S, L.plaqueD + 0.044 * S],
    [0, L.hookY - 0.030 * S, L.plaqueD + 0.066 * S],
    [0, L.hookY - 0.006 * S, L.plaqueD + 0.072 * S]
  ];
  const hookGeo = makeTaperedTube(hookPath, [L.rHook * 1.25, L.rHook, L.rHook * 0.95, L.rHook * 0.85, L.rHook * 0.72], 18, 10, {
    capEnds: true
  });
  const hookMesh = markNamedPart(makeMesh('wall_brass_hook', hookGeo, matBrass));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const finialGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  const finialMesh = makeMesh('wall_hook_finial', finialGeo, matBrass);
  finialMesh.position.set(0, L.hookY - 0.003 * S, L.plaqueD + 0.072 * S);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 2. Pendulum Swing Pivot (Zeroed Rest Pose)
  const stockingPivot = markNamedPart(mountPivotAtLocal('stocking_swing_pivot', animGroup, [0, L.hangY, L.hangZ], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z', 'x'],
    limitsDeg: { z: [-18, 18], x: [-10, 14] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
  }));
  const stockingOffset = makeOffsetGroup(stockingPivot, 'stocking_rest_offset', {
    rot: [0.025, 0, -0.02]
  });

  // 3. Braided Wool Hanging Loop
  const loopPath = [
    [-0.028 * S, -L.loopDrop - 0.012 * S, -0.006 * S],
    [-0.026 * S, -L.loopDrop * 0.45, -0.004 * S],
    [-0.011 * S, 0.002 * S, 0.0],
    [0.011 * S, 0.002 * S, 0.0],
    [0.024 * S, -L.loopDrop * 0.45, -0.004 * S],
    [0.022 * S, -L.loopDrop - 0.012 * S, -0.006 * S]
  ];
  const loopGeo = makeTaperedTube(loopPath, 0.0095 * S, 18, 8, { profile: 'strap', aspect: 1.35, capEnds: true });
  const loopMesh = markNamedPart(makeMesh('stocking_hang_loop', loopGeo, matPatch));
  stockingOffset.add(loopMesh);
  loopGeo.dispose();

  // 4. Chunky Knit Stocking Body (Boot Silhouette Loft in XY Plane, normalHint +Z)
  const bodyPath = [
    [0, L.cuffCenterY + 0.012 * S, 0],
    [0.004 * S, L.cuffBotY - L.legDrop * 0.25, 0.004 * S],
    [0.003 * S, L.cuffBotY - L.legDrop * 0.62, 0.006 * S],
    [-0.014 * S, L.cuffBotY - L.legDrop * 0.94, 0.006 * S],
    [L.footL * 0.34, L.cuffBotY - L.legDrop - 0.052 * S, 0.007 * S],
    [L.footL * 0.76, L.cuffBotY - L.legDrop - 0.062 * S, 0.005 * S],
    [L.footL * 1.00, L.cuffBotY - L.legDrop - 0.042 * S, 0.003 * S]
  ];
  const bodyStations = [
    { t: 0.00, profile: 'circle', scaleX: L.rLeg * 0.78, scaleY: L.rLeg * 1.02 },
    { t: 0.18, profile: 'circle', scaleX: L.rLeg * 0.84, scaleY: L.rLeg * 1.08 },
    { t: 0.42, profile: 'circle', scaleX: L.rLeg * 0.86, scaleY: L.rLeg * 1.06 },
    { t: 0.60, profile: 'circle', scaleX: L.rLeg * 0.82, scaleY: L.rLeg * 1.02 },
    { t: 0.78, profile: 'circle', scaleX: L.rLeg * 0.84, scaleY: L.rLeg * 1.04 },
    { t: 0.92, profile: 'circle', scaleX: L.rLeg * 0.66, scaleY: L.rLeg * 0.84 },
    { t: 1.00, profile: 'circle', scaleX: 0.008 * S, scaleY: 0.008 * S }
  ];
  const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
    tubularSeg: 26, radialSeg: 18, normalHint: [0, 0, 1], smoothCapNormals: true
  });
  const bodyMesh = markNamedPart(makeMesh('stocking_body', bodyGeo, matWool));
  stockingOffset.add(bodyMesh);
  bodyGeo.dispose();

  // 5. Folded Shearling / Ribbed Knit Cuff + Recessed Interior Throat
  const cuffProfile = [
    [0, -L.cuffH * 0.50],
    [L.rCuff * 0.90, -L.cuffH * 0.50],
    [L.rCuff * 1.04, -L.cuffH * 0.28],
    [L.rCuff * 1.08, 0.0],
    [L.rCuff * 1.05, L.cuffH * 0.30],
    [L.rCuff * 0.94, L.cuffH * 0.50],
    [L.rLeg * 0.84, L.cuffH * 0.50],
    [L.rLeg * 0.78, L.cuffH * 0.26],
    [0, L.cuffH * 0.22]
  ];
  const cuffGeo = makeLatheProfile(cuffProfile, 22, [1.08, 1.0, 0.84]);
  const cuffMesh = markNamedPart(makeMesh('stocking_cuff', cuffGeo, matCuff));
  cuffMesh.position.set(0, L.cuffCenterY, 0);
  cuffMesh.rotation.z = -0.05;
  stockingOffset.add(cuffMesh);
  cuffGeo.dispose();

  const throatGeo = makeLatheProfile([
    [0, -0.025 * S],
    [L.rLeg * 0.74, -0.022 * S],
    [L.rLeg * 0.78, 0.016 * S],
    [0, 0.016 * S]
  ], 16, [1.05, 1.0, 0.80]);
  const throatMesh = makeMesh('stocking_inner_throat', throatGeo, matInnerDark, false);
  throatMesh.position.set(0, L.cuffTopY - 0.018 * S, 0);
  throatMesh.rotation.z = -0.05;
  stockingOffset.add(throatMesh);
  throatGeo.dispose();

  // Decorative contrast braid ring along cuff lower hem (visible front & back)
  const trimPts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    trimPts.push([
      Math.cos(a) * L.rCuff * 1.05,
      L.cuffBotY + 0.016 * S - Math.cos(a) * L.rCuff * 0.05,
      Math.sin(a) * L.rCuff * 0.83
    ]);
  }
  const trimGeo = makeTaperedTube(trimPts, 0.011 * S, 24, 8, { closed: true });
  const trimMesh = markNamedPart(makeMesh('stocking_cuff_trim_band', trimGeo, matPatch));
  stockingOffset.add(trimMesh);
  trimGeo.dispose();

  // 6. Contrasting Knit Heel Patch & Toe Cap
  const heelGeo = makeSmoothBlob(L.rLeg * 0.86, {
    wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.8, scaleX: 0.96, scaleY: 0.98, scaleZ: 0.90, seed: 11
  });
  const heelMesh = markNamedPart(makeMesh('stocking_heel_patch', heelGeo, matPatch));
  heelMesh.position.set(-0.024 * S, L.cuffBotY - L.legDrop * 0.96, 0.006 * S);
  stockingOffset.add(heelMesh);
  heelGeo.dispose();

  const toeGeo = makeSmoothBlob(L.rLeg * 0.88, {
    wSeg: 14, hSeg: 10, amp: 0.03, freq: 2.6, scaleX: 1.04, scaleY: 0.92, scaleZ: 0.84, seed: 23
  });
  const toeMesh = markNamedPart(makeMesh('stocking_toe_cap', toeGeo, matPatch));
  toeMesh.position.set(L.footL * 0.84, L.cuffBotY - L.legDrop - 0.052 * S, 0.004 * S);
  toeMesh.rotation.z = 0.22;
  stockingOffset.add(toeMesh);
  toeGeo.dispose();

  // 7. Front & Back Raised Cable-Knit Braid Ribs (4-View Detail)
  for (const [faceTag, sz] of [['front', 1], ['back', -1]]) {
    const cablePts = [];
    for (let i = 0; i <= 6; i++) {
      const u = i / 6;
      const cy = L.cuffBotY - 0.01 * S - u * L.legDrop * 0.72;
      const cx = Math.sin(u * Math.PI * 2.5) * 0.012 * S + 0.003 * S;
      const cz = sz * (L.rLeg * 0.80) + 0.004 * S;
      cablePts.push([cx, cy, cz]);
    }
    const cableGeo = makeTaperedTube(cablePts, 0.012 * S, 16, 7, { capEnds: true });
    const cableMesh = markNamedPart(makeMesh(`stocking_cable_rib_${faceTag}`, cableGeo, matCuff));
    stockingOffset.add(cableMesh);
    cableGeo.dispose();
  }

  // 8. Hanging Wooden Gift Name Tag + 256px Decal (Front Left Accent)
  const tagStringPts = [
    [L.rCuff * 0.78, L.cuffBotY + 0.016 * S, L.rCuff * 0.42],
    [L.rCuff * 0.88, L.cuffBotY - 0.018 * S, L.rCuff * 0.56],
    [L.rCuff * 0.92, L.cuffBotY - 0.052 * S, L.rCuff * 0.62]
  ];
  const tagStrGeo = makeTaperedTube(tagStringPts, 0.0035 * S, 8, 6, { capEnds: true });
  stockingOffset.add(makeMesh('stocking_tag_cord', tagStrGeo, matBrass));
  tagStrGeo.dispose();

  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  const tagMesh = markNamedPart(makeMesh('stocking_name_tag', tagGeo, matWood));
  tagMesh.position.set(L.rCuff * 0.92, L.cuffBotY - 0.072 * S, L.rCuff * 0.62);
  tagMesh.rotation.set(0.04, 0.24, -0.14);
  stockingOffset.add(tagMesh);
  tagGeo.dispose();

  mountSurfaceDecal('stocking_tag_label', tagMesh, matTagDecal, [0.078 * S, 0.038 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: stockingOffset
  });

  // 9. Optional Pom-Poms, Holly Sprig & Brass Jingle Bell (Structure Knob)
  if (hasPomPomsAndHolly) {
    const pomSpecs = [
      { tag: 'l', endX: -L.rCuff * 0.82, endY: L.cuffBotY - 0.095 * S, endZ: L.rCuff * 0.52 },
      { tag: 'r', endX: -L.rCuff * 0.56, endY: L.cuffBotY - 0.135 * S, endZ: L.rCuff * 0.64 }
    ];
    for (const ps of pomSpecs) {
      const cordGeo = makeTaperedTube([
        [-L.rCuff * 0.66, L.cuffBotY + 0.014 * S, L.rCuff * 0.52],
        [(ps.endX - L.rCuff * 0.66) * 0.5, (ps.endY + L.cuffBotY) * 0.5, ps.endZ + 0.006 * S],
        [ps.endX, ps.endY, ps.endZ]
      ], 0.0045 * S, 10, 6, { capEnds: true });
      stockingOffset.add(makeMesh(`stocking_pom_cord_${ps.tag}`, cordGeo, matCuff));
      cordGeo.dispose();

      const pomGeo = makeSmoothBlob(L.rPom, {
        wSeg: 12, hSeg: 8, amp: 0.12, freq: 4.2, seed: ps.tag === 'l' ? 31 : 47
      });
      const pomMesh = markNamedPart(makeMesh(`stocking_pom_ball_${ps.tag}`, pomGeo, matCuff));
      pomMesh.position.set(ps.endX, ps.endY - L.rPom * 0.6, ps.endZ);
      stockingOffset.add(pomMesh);
      pomGeo.dispose();
    }

    const leafPts = [
      [0, -0.028 * S],
      [0.015 * S, -0.014 * S],
      [0.022 * S, 0.004 * S],
      [0.012 * S, 0.020 * S],
      [0, 0.036 * S],
      [-0.012 * S, 0.020 * S],
      [-0.022 * S, 0.004 * S],
      [-0.015 * S, -0.014 * S]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.006 * S, 0.002 * S, {
      axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
    }));
    const leafConfigs = [
      { idx: 1, dx: -0.024 * S, dy: 0.014 * S, rz: 0.72, ry: -0.25 },
      { idx: 2, dx: 0.024 * S, dy: 0.016 * S, rz: -0.68, ry: 0.25 },
      { idx: 3, dx: 0.002 * S, dy: -0.020 * S, rz: 3.05 + (rand() - 0.5) * 0.14, ry: 0.10 }
    ];
    const hollyOriginX = -L.rCuff * 0.54;
    const hollyOriginY = L.cuffBotY + 0.034 * S;
    const hollyOriginZ = L.rCuff * 0.76;

    for (const lc of leafConfigs) {
      const leaf = makeMesh(`holly_leaf_${lc.idx}`, leafGeo, matHolly);
      leaf.position.set(hollyOriginX + lc.dx, hollyOriginY + lc.dy, hollyOriginZ);
      leaf.rotation.set(-0.12, lc.ry, lc.rz);
      stockingOffset.add(leaf);
    }
    leafGeo.dispose();

    const berryGeo = new THREE.SphereGeometry(0.0115 * S, 10, 8);
    for (const [bi, bx, by, bz] of [
      [1, -0.009, 0.007, 0.012],
      [2, 0.010, 0.006, 0.012],
      [3, 0.000, -0.008, 0.014]
    ]) {
      const berry = makeMesh(`holly_berry_${bi}`, berryGeo, matBerry, false);
      berry.position.set(hollyOriginX + bx * S, hollyOriginY + by * S, hollyOriginZ + bz * S);
      stockingOffset.add(berry);
    }
    berryGeo.dispose();

    const bellGeo = makeLatheProfile([
      [0, -0.018 * S],
      [0.014 * S, -0.016 * S],
      [0.020 * S, -0.004 * S],
      [0.022 * S, 0.000],
      [0.020 * S, 0.004 * S],
      [0.014 * S, 0.016 * S],
      [0, 0.018 * S]
    ], 14);
    const bellMesh = markNamedPart(makeMesh('cuff_jingle_bell', bellGeo, matBrass));
    bellMesh.position.set(hollyOriginX + 0.004 * S, hollyOriginY - 0.036 * S, hollyOriginZ + 0.010 * S);
    stockingOffset.add(bellMesh);
    bellGeo.dispose();
  }

  // 10. Optional Tucked Holiday Gifts Peeking Out of Cuff (Structure Knob)
  if (isStuffedWithGifts) {
    // Peppermint Candy Cane
    const canePts = [
      [-L.rLeg * 0.42, L.cuffTopY - 0.035 * S, 0.004 * S],
      [-L.rLeg * 0.50, L.cuffTopY + 0.055 * S, 0.010 * S],
      [-L.rLeg * 0.60, L.cuffTopY + 0.125 * S, 0.014 * S],
      [-L.rLeg * 0.88, L.cuffTopY + 0.138 * S, 0.016 * S],
      [-L.rLeg * 1.06, L.cuffTopY + 0.095 * S, 0.016 * S]
    ];
    const caneGeo = makeTaperedTube(canePts, L.rCane, 20, 10, { capEnds: true });
    const caneMesh = markNamedPart(makeMesh('gift_candy_cane', caneGeo, matCandyBase));
    stockingOffset.add(caneMesh);
    caneGeo.dispose();

    const stripeGeo = new THREE.TorusGeometry(L.rCane * 0.94, 0.0038 * S, 6, 12);
    for (const [si, sx, sy, sz, srz] of [
      [1, -L.rLeg * 0.47, L.cuffTopY + 0.025 * S, 0.008 * S, 0.12],
      [2, -L.rLeg * 0.52, L.cuffTopY + 0.068 * S, 0.011 * S, 0.18],
      [3, -L.rLeg * 0.62, L.cuffTopY + 0.116 * S, 0.014 * S, 0.48],
      [4, -L.rLeg * 0.94, L.cuffTopY + 0.128 * S, 0.016 * S, -0.65]
    ]) {
      const stripe = makeMesh(`candy_cane_stripe_${si}`, stripeGeo, matCandyStripe);
      stripe.position.set(sx, sy, sz);
      stripe.rotation.set(Math.PI * 0.5, 0, srz);
      stockingOffset.add(stripe);
    }
    stripeGeo.dispose();

    // Tucked Miniature Gift Box with Silk Ribbon & Bow
    const giftGroup = makeOffsetGroup(stockingOffset, 'gift_box_offset', {
      pos: [L.rLeg * 0.34, L.cuffTopY + 0.032 * S, 0.004 * S],
      rot: [0.10, -0.24, -0.20]
    });
    const boxW = 0.088 * S;
    const boxH = 0.084 * S;
    const boxD = 0.072 * S;
    const boxGeo = makeRoundedBox(boxW, boxH, boxD, 0.010 * S, 2, 2.5);
    const boxMesh = markNamedPart(makeMesh('gift_box_body', boxGeo, matGiftBox));
    giftGroup.add(boxMesh);
    boxGeo.dispose();

    const ribXGeo = makeRoundedBox(boxW + 0.010 * S, boxH + 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.6);
    giftGroup.add(makeMesh('gift_box_ribbon_x', ribXGeo, matGiftRibbon));
    ribXGeo.dispose();

    const ribZGeo = makeRoundedBox(0.018 * S, boxH + 0.012 * S, boxD + 0.010 * S, 0.003 * S, 1, 2.6);
    giftGroup.add(makeMesh('gift_box_ribbon_z', ribZGeo, matGiftRibbon));
    ribZGeo.dispose();

    const bowGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 7, 12);
    for (const [bTag, bsx] of [['l', 1], ['r', -1]]) {
      const bow = makeMesh(`gift_box_bow_${bTag}`, bowGeo, matGiftRibbon);
      bow.position.set(bsx * 0.016 * S, boxH * 0.5 + 0.014 * S, 0);
      bow.rotation.set(0.2, 0, bsx * -0.45);
      giftGroup.add(bow);
    }
    bowGeo.dispose();

    // Glowing Wooden Star Ornament Wand Peeking from Center
    const wandStemGeo = makeTaperedTube([
      [-0.005 * S, L.cuffTopY - 0.025 * S, -0.010 * S],
      [-0.002 * S, L.cuffTopY + 0.092 * S, -0.012 * S]
    ], 0.0045 * S, 8, 6, { capEnds: true });
    stockingOffset.add(makeMesh('gift_star_wand_stem', wandStemGeo, matWood));
    wandStemGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + Math.PI * 0.5;
      const r = i % 2 === 0 ? 0.036 * S : 0.016 * S;
      starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(starPts, 0.012 * S, 0.003 * S, {
      axis: 'z', bevelSegments: 1
    })));
    const starMesh = markNamedPart(makeMesh('gift_star_ornament', starGeo, matStarGlow, false));
    starMesh.position.set(-0.002 * S, L.cuffTopY + 0.112 * S, -0.012 * S);
    starMesh.rotation.z = 0.08;
    stockingOffset.add(starMesh);
    starGeo.dispose();
  }

  // 11. Standard Sockets & Analytical Collider
  addSocket('interior_socket', stockingOffset, [0, L.cuffTopY - 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.hookY, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_stocking_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}