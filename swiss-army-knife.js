// Asset: swiss_army_knife | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'swiss_army_knife',
  name: 'Swiss Army Multi-Tool',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_mechanism', 'camping_tool', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'swiss_knife', 'multitool', 'pocket_knife', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center tool channel inside the handle liners for status VFX or tool inserts',
    top_stack: 'Top spine of the handle for resting small camp items or tags',
    slot_1: 'Steel split-ring loop at the left bolster for charms, whistles, or carabiners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_red',
      options: ['alpine_red', 'forest_ranger', 'midnight_carbon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.46,
      max: 0.72,
      step: 0.02
    },
    toolLayerCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Red Camper',
      values: { colorway: 'alpine_red', accentColor: '', handleLength: 0.58, toolLayerCount: 2, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Folded Classic',
      values: { colorway: 'forest_ranger', accentColor: '', handleLength: 0.46, toolLayerCount: 1, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Expedition Full Deploy',
      values: { colorway: 'alpine_red', accentColor: '', handleLength: 0.72, toolLayerCount: 3, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Carbon Lume',
      values: { colorway: 'midnight_carbon', accentColor: '#00E5FF', handleLength: 0.60, toolLayerCount: 3, openAmount: 0.80, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Ranger Pocket',
      values: { colorway: 'forest_ranger', accentColor: '#FF9E2C', handleLength: 0.52, toolLayerCount: 1, openAmount: 0.90, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'camp_lantern',
    'hiking_backpack',
    'pocket_compass',
    'camping_canteen'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_red', 'forest_ranger', 'midnight_carbon'], 'alpine_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.46, 0.72, 0.58);
  const toolLayerCount = clampInt(options.toolLayerCount, 1, 3, 2);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, toolLayerCount, openAmount, nightMode, scale: scaleVal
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
    alpine_red:      { scale: '#C92A38', steel: '#C8D3DE', liner: '#95A2B0', brass: '#D8A648', cord: '#3E4752', lume: '#66FFAA', groove: '#2D343E' },
    forest_ranger:   { scale: '#2E6F46', steel: '#C2CDD8', liner: '#8B98A6', brass: '#D4A24C', cord: '#6E4C2E', lume: '#FF9E2C', groove: '#273038' },
    midnight_carbon: { scale: '#333A44', steel: '#B8C4D0', liner: '#6E7885', brass: '#C49A45', cord: '#C93B4B', lume: '#00E5FF', groove: '#1E232A' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_red;
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = scaleVal;
  const handleLen = handleLength * S;
  const halfL = handleLen * 0.5;
  const handleH = 0.145 * S;
  const halfH = handleH * 0.5;
  const scaleThick = 0.028 * S;
  const linerThick = 0.010 * S;
  const slotPitch = 0.024 * S;
  const innerSpan = toolLayerCount * slotPitch + (toolLayerCount + 1) * linerThick;
  const totalDepth = innerSpan + scaleThick * 2;
  const halfD = totalDepth * 0.5;
  const pivotX = halfL - 0.068 * S;
  const pivotY = halfH;
  const bladeLen = handleLen * 0.78;
  const smallBladeLen = handleLen * 0.50;
  const sawLen = handleLen * 0.72;
  const openerLen = handleLen * 0.44;
  const scissorsLen = handleLen * 0.62;
  const rPin = 0.015 * S;
  const rRing = 0.040 * S;
  const rCord = 0.009 * S;
  const rBead = 0.022 * S;
  const rHelix = 0.016 * S;

  const L = strictLayout({
    S, handleLen, halfL, handleH, halfH, scaleThick, linerThick, slotPitch,
    innerSpan, totalDepth, halfD, pivotX, pivotY, bladeLen, smallBladeLen,
    sawLen, openerLen, scissorsLen, rPin, rRing, rCord, rBead, rHelix,
    toolLayerCount
  });

  const isCarbon = colorway === 'midnight_carbon';
  const matScale = makeMat('mat_knife_scale', 'primary_surface', {
    color: pal.scale,
    roughness: isCarbon ? 0.46 : 0.30,
    metalness: 0.04,
    clearcoat: isCarbon ? 0.25 : 0.52,
    clearcoatRoughness: isCarbon ? 0.35 : 0.18,
    hdrClearcoat: isCarbon ? 0.35 : 0.76,
    microTexture: isCarbon,
    microKind: isCarbon ? 'carbon_weave' : 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_knife_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    weathering: 'subtle'
  });
  const matLiner = makeMat('mat_knife_liner', 'secondary_trim', {
    color: pal.liner,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_knife_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGroove = makeMat('mat_knife_groove', 'metal_hardware', {
    color: pal.groove,
    roughness: 0.42,
    metalness: 0.48,
    hdrMetalness: 0.74
  });
  const matCord = makeMat('mat_knife_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matToothpick = makeMat('mat_knife_toothpick', 'secondary_trim', {
    color: '#F4EBD6',
    roughness: 0.54,
    metalness: 0.02
  });
  const matLume = makeMat('mat_knife_lume', 'emissive_core', {
    color: lumeHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: lumeHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: lumeHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: lumeHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_red;
    const lHex = rHex(applied.accentColor, p.lume);
    const carbon = applied.colorway === 'midnight_carbon';
    if (matByName.mat_knife_scale) {
      matByName.mat_knife_scale.color.set(p.scale);
      setBasePbr(matByName.mat_knife_scale, { roughness: carbon ? 0.46 : 0.30, metalness: 0.04 });
    }
    if (matByName.mat_knife_steel) matByName.mat_knife_steel.color.set(p.steel);
    if (matByName.mat_knife_liner) matByName.mat_knife_liner.color.set(p.liner);
    if (matByName.mat_knife_brass) matByName.mat_knife_brass.color.set(p.brass);
    if (matByName.mat_knife_groove) matByName.mat_knife_groove.color.set(p.groove);
    if (matByName.mat_knife_cord) matByName.mat_knife_cord.color.set(p.cord);
    if (matByName.mat_knife_lume) {
      matByName.mat_knife_lume.color.set(lHex);
      setDayEmissive(matByName.mat_knife_lume, lHex, 0.14);
      setNightEmissive(matByName.mat_knife_lume, lHex, 1.35);
    }
  });

  // Pill-shaped handle contour helper points (centered at [0, 0] in XY)
  const pillPts = (len, h) => {
    const hw = len * 0.5;
    const hh = h * 0.5;
    const r = hh * 0.96;
    const flatX = Math.max(0.01 * S, hw - r);
    const pts = [];
    const seg = 10;
    for (let i = 0; i <= seg; i++) {
      const a = -Math.PI * 0.5 + (i / seg) * Math.PI;
      pts.push([flatX + Math.cos(a) * r, Math.sin(a) * hh]);
    }
    for (let i = 0; i <= seg; i++) {
      const a = Math.PI * 0.5 + (i / seg) * Math.PI;
      pts.push([-flatX + Math.cos(a) * r, Math.sin(a) * hh]);
    }
    return pts;
  };

  const scalePts = pillPts(L.handleLen, L.handleH);
  const scaleGeo = makeBeveledExtrude(scalePts, L.scaleThick, 0.008 * S, {
    axis: 'z',
    bevelDepth: 0.008 * S,
    bevelSegments: 3,
    smoothBevel: true
  });
  const frontScaleZ = L.innerSpan * 0.5 + L.scaleThick * 0.5;
  const frontScale = markNamedPart(makeMesh('knife_scale_front', scaleGeo, matScale));
  frontScale.position.set(0, L.halfH, frontScaleZ);
  animGroup.add(frontScale);

  const backScale = markNamedPart(makeMesh('knife_scale_back', scaleGeo, matScale));
  backScale.position.set(0, L.halfH, -frontScaleZ);
  animGroup.add(backScale);
  scaleGeo.dispose();

  // Internal brushed steel liners & backspring spine bars
  const linerPts = pillPts(L.handleLen - 0.008 * S, L.handleH - 0.010 * S);
  const linerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(linerPts, L.linerThick, 0.002 * S, {
    axis: 'z',
    bevelDepth: 0.002 * S,
    bevelSegments: 1
  }), 0.10);
  const linerCount = L.toolLayerCount + 1;
  for (let i = 0; i < linerCount; i++) {
    const zPos = -L.innerSpan * 0.5 + L.linerThick * 0.5 + i * (L.slotPitch + L.linerThick);
    const liner = makeMesh(`knife_liner_${i + 1}`, linerGeo, matLiner);
    liner.position.set(0, L.halfH, zPos);
    animGroup.add(liner);
  }
  linerGeo.dispose();

  // Bottom backspring bars spanning between liners (leaves top channel open for folding tools)
  const springGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleLen - 0.044 * S, 0.036 * S, L.slotPitch - 0.003 * S, 0.004 * S, 1, 2.6), 0.10);
  for (let i = 0; i < L.toolLayerCount; i++) {
    const zSlot = -L.innerSpan * 0.5 + L.linerThick + L.slotPitch * 0.5 + i * (L.slotPitch + L.linerThick);
    const spring = makeMesh(`knife_backspring_${i + 1}`, springGeo, matGroove);
    spring.position.set(0, 0.026 * S, zSlot);
    animGroup.add(spring);
  }
  springGeo.dispose();

  // Chunky brass pivot pins & center spine rivet on both +Z and -Z scales
  const pinCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPin, 0],
    [L.rPin, 0.004 * S],
    [L.rPin * 0.72, 0.010 * S],
    [0, 0.012 * S]
  ], 14), 0.12);
  for (const [pIdx, px] of [[1, -L.pivotX], [2, 0], [3, L.pivotX]]) {
    const py = px === 0 ? L.halfH - 0.030 * S : L.pivotY;
    for (const sz of [1, -1]) {
      const pin = makeMesh(`knife_brass_pin_${pIdx}_${sz > 0 ? 'f' : 'b'}`, pinCapGeo, matBrass);
      pin.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      pin.position.set(px, py, sz * (L.halfD + 0.004 * S));
      animGroup.add(pin);
    }
  }
  pinCapGeo.dispose();

  // Raised metallic shield bezel + iconic Swiss cross decal on front scale (+Z)
  const shieldPts = [
    [-0.046 * S, 0.042 * S],
    [0.046 * S, 0.042 * S],
    [0.042 * S, -0.016 * S],
    [0, -0.048 * S],
    [-0.042 * S, -0.016 * S]
  ];
  const shieldBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.009 * S, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.006 * S,
    bevelSegments: 2
  }), 0.14);
  const shieldBezel = markNamedPart(makeMesh('knife_shield_bezel', shieldBezelGeo, matSteel));
  shieldBezel.position.set(0, L.halfH + 0.008 * S, L.halfD + 0.006 * S);
  animGroup.add(shieldBezel);
  shieldBezelGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_knife_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#B8202E';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.14, h * 0.14);
    ctx2d.lineTo(w * 0.86, h * 0.14);
    ctx2d.lineTo(w * 0.82, h * 0.64);
    ctx2d.lineTo(w * 0.50, h * 0.88);
    ctx2d.lineTo(w * 0.18, h * 0.64);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8EEF4';
    ctx2d.lineWidth = w * 0.045;
    ctx2d.stroke();
    // Crisp Swiss cross
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(w * 0.41, h * 0.27, w * 0.18, h * 0.42);
    ctx2d.fillRect(w * 0.29, h * 0.39, w * 0.42, h * 0.18);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.15 });
  mountSurfaceDecal('knife_emblem_decal', shieldBezel, matEmblemDecal, [0.078 * S, 0.078 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Rear scale engraved spec plate decal (-Z) for rich back_34 polish
  const matBackPlateDecal = makeCanvasDecal('mat_knife_back_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALPEN-91', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('INOX SWISS', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.30 });
  mountSurfaceDecal('knife_back_plate_decal', backScale, matBackPlateDecal, [0.16 * S, 0.068 * S], {
    face: '-z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Scale-embedded Tweezers & Toothpick pull caps on the -X bolster end
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.8), 0.10);
  const tweezersCap = markNamedPart(makeMesh('knife_tweezers_cap', capGeo, matSteel));
  tweezersCap.position.set(-L.halfL + 0.004 * S, L.halfH + 0.024 * S, frontScaleZ);
  animGroup.add(tweezersCap);

  const toothpickCap = markNamedPart(makeMesh('knife_toothpick_cap', capGeo, matToothpick));
  toothpickCap.position.set(-L.halfL + 0.004 * S, L.halfH + 0.024 * S, -frontScaleZ);
  animGroup.add(toothpickCap);
  capGeo.dispose();

  // Keyring bail, split-ring torus, paracord loop & glowing lume lanyard bead at -X end
  const bailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.8), 0.12);
  const bail = makeMesh('knife_keyring_bail', bailGeo, matSteel);
  bail.position.set(-L.halfL - 0.008 * S, L.halfH - 0.010 * S, 0);
  animGroup.add(bail);
  bailGeo.dispose();

  const keyringGeo = new THREE.TorusGeometry(L.rRing, 0.007 * S, 10, 20);
  const keyring = markNamedPart(makeMesh('knife_keyring', keyringGeo, matSteel));
  keyring.position.set(-L.halfL - L.rRing - 0.010 * S, L.halfH - 0.010 * S, 0);
  animGroup.add(keyring);
  keyringGeo.dispose();

  const cordPts = [
    [-L.halfL - L.rRing * 1.92 - 0.010 * S, L.halfH - 0.010 * S, 0],
    [-L.halfL - L.rRing * 2.55 - 0.012 * S, L.halfH - 0.018 * S, 0.012 * S],
    [-L.halfL - L.rRing * 3.15 - 0.012 * S, L.halfH - 0.028 * S, 0.004 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, [L.rCord, L.rCord * 0.95, L.rCord * 0.9], 10, 8, { capEnds: true });
  const cordMesh = makeMesh('knife_lanyard_cord', cordGeo, matCord);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const beadGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.022 * S],
    [L.rBead * 0.72, -0.020 * S],
    [L.rBead, 0],
    [L.rBead * 0.72, 0.020 * S],
    [0, 0.022 * S]
  ], 8)), 0.14);
  const bead = markNamedPart(makeMesh('knife_lanyard_bead', beadGeo, matBrass));
  bead.rotation.z = Math.PI * 0.5;
  bead.position.set(-L.halfL - L.rRing * 3.32 - 0.012 * S, L.halfH - 0.030 * S, 0.004 * S);
  animGroup.add(bead);
  beadGeo.dispose();

  const lumePipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)), 0.12);
  const lumePip = markNamedPart(makeMesh('knife_lume_pip', lumePipGeo, matLume, false));
  lumePip.position.set(-L.halfL - L.rRing * 3.80 - 0.012 * S, L.halfH - 0.030 * S, 0.004 * S);
  animGroup.add(lumePip);
  lumePipGeo.dispose();

  // Helper slot Z coordinate calculator
  const slotZ = (layerIdx) => -L.innerSpan * 0.5 + L.linerThick + L.slotPitch * 0.5 + layerIdx * (L.slotPitch + L.linerThick);
  const nailNickGeo = makeRoundedBox(0.044 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.4);

  // =========================================================================
  // TOOL 1: MAIN DROP-POINT BLADE (Baseline `lever_pivot` for hinge_mechanism)
  // Closed: extends along -X inside slot 0. Opens upward (+Y) & out (+X) via -Z rotation.
  // =========================================================================
  const mainSlotZ = slotZ(0);
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.pivotX, L.pivotY, mainSlotZ], {
    role: 'blade_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-175, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -openAmount * Math.PI * 0.92] });

  const mainBladePts = [
    [0.018 * S, -0.022 * S],
    [0.022 * S, 0.024 * S],
    [-L.bladeLen * 0.18, 0.032 * S],
    [-L.bladeLen * 0.68, 0.030 * S],
    [-L.bladeLen * 0.90, 0.016 * S],
    [-L.bladeLen, -0.008 * S],
    [-L.bladeLen * 0.82, -0.030 * S],
    [-L.bladeLen * 0.18, -0.026 * S]
  ];
  const mainBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mainBladePts, 0.013 * S, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.004 * S,
    bevelDepth: 0.004 * S,
    bevelSegments: 2
  }), 0.16);
  const mainBlade = markNamedPart(makeMesh('knife_main_blade', mainBladeGeo, matSteel));
  leverOffset.add(mainBlade);
  mainBladeGeo.dispose();

  const mainNick = makeMesh('knife_main_nail_nick', nailNickGeo, matGroove);
  mainNick.position.set(-L.bladeLen * 0.46, 0.012 * S, 0.007 * S);
  leverOffset.add(mainNick);

  // =========================================================================
  // TOOL 2: SMALL PEN BLADE / NAIL FILE (`blade_small_pivot`)
  // Closed: extends along +X inside slot 0. Opens upward (+Y) & out (-X) via +Z rotation.
  // =========================================================================
  const smallBladePivot = markNamedPart(mountPivotAtLocal('blade_small_pivot', animGroup, [-L.pivotX, L.pivotY, mainSlotZ], {
    role: 'blade_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 175] },
    defaultOpenRatio: openAmount
  }));
  const smallBladeOffset = makeOffsetGroup(smallBladePivot, 'blade_small_offset', { rot: [0, 0, openAmount * Math.PI * 0.68] });

  const smallBladePts = [
    [-0.016 * S, -0.016 * S],
    [-0.018 * S, 0.018 * S],
    [L.smallBladeLen * 0.25, 0.022 * S],
    [L.smallBladeLen * 0.74, 0.020 * S],
    [L.smallBladeLen, -0.004 * S],
    [L.smallBladeLen * 0.78, -0.020 * S],
    [L.smallBladeLen * 0.20, -0.018 * S]
  ];
  const smallBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(smallBladePts, 0.010 * S, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.003 * S,
    bevelDepth: 0.003 * S,
    bevelSegments: 2
  }), 0.15);
  const smallBlade = markNamedPart(makeMesh('knife_small_blade', smallBladeGeo, matSteel));
  smallBladeOffset.add(smallBlade);
  smallBladeGeo.dispose();

  const smallNick = makeMesh('knife_small_nail_nick', nailNickGeo, matGroove);
  smallNick.position.set(L.smallBladeLen * 0.48, 0.006 * S, 0.006 * S);
  smallBladeOffset.add(smallNick);

  // =========================================================================
  // TOOL LAYER 2 (toolLayerCount >= 2): SERRATED WOOD SAW + BOTTLE/CAN OPENER
  // =========================================================================
  if (L.toolLayerCount >= 2) {
    const zLayer2 = slotZ(1);

    const sawPivot = markNamedPart(mountPivotAtLocal('saw_pivot', animGroup, [L.pivotX, L.pivotY, zLayer2], {
      role: 'tool_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-165, 0] },
      defaultOpenRatio: openAmount
    }));
    const sawOffset = makeOffsetGroup(sawPivot, 'saw_open_offset', { rot: [0, 0, -openAmount * Math.PI * 0.50] });

    const sawPts = [
      [0.016 * S, -0.018 * S],
      [0.018 * S, 0.022 * S],
      [-L.sawLen * 0.96, 0.018 * S],
      [-L.sawLen, -0.008 * S]
    ];
    const teethCount = 8;
    for (let t = teethCount - 1; t >= 0; t--) {
      const u1 = 0.16 + ((t + 0.5) / teethCount) * 0.78;
      const u0 = 0.16 + (t / teethCount) * 0.78;
      sawPts.push([-L.sawLen * u1, -0.030 * S]);
      sawPts.push([-L.sawLen * u0, -0.014 * S]);
    }
    const sawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sawPts, 0.011 * S, 0.0025 * S, {
      axis: 'z',
      bevelDepth: 0.0025 * S,
      bevelSegments: 1
    }), 0.16);
    const sawMesh = markNamedPart(makeMesh('knife_wood_saw', sawGeo, matSteel));
    sawOffset.add(sawMesh);
    sawGeo.dispose();

    const openerPivot = markNamedPart(mountPivotAtLocal('opener_pivot', animGroup, [-L.pivotX, L.pivotY, zLayer2], {
      role: 'tool_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [0, 165] },
      defaultOpenRatio: openAmount
    }));
    const openerOffset = makeOffsetGroup(openerPivot, 'opener_open_offset', { rot: [0, 0, openAmount * Math.PI * 0.34] });

    const openerPts = [
      [-0.016 * S, -0.016 * S],
      [-0.016 * S, 0.018 * S],
      [L.openerLen * 0.58, 0.022 * S],
      [L.openerLen * 0.76, 0.036 * S],
      [L.openerLen, 0.026 * S],
      [L.openerLen, 0.006 * S],
      [L.openerLen * 0.76, 0.008 * S],
      [L.openerLen * 0.72, -0.014 * S],
      [L.openerLen * 0.54, -0.026 * S],
      [L.openerLen * 0.42, -0.016 * S]
    ];
    const openerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(openerPts, 0.011 * S, 0.003 * S, {
      axis: 'z',
      cornerRadius: 0.003 * S,
      bevelDepth: 0.003 * S,
      bevelSegments: 2
    }), 0.15);
    const openerMesh = markNamedPart(makeMesh('knife_bottle_opener', openerGeo, matSteel));
    openerOffset.add(openerMesh);
    openerGeo.dispose();
  }

  // =========================================================================
  // TOOL LAYER 3 (toolLayerCount >= 3): FOLDING SCISSORS + REAR CORKSCREW
  // =========================================================================
  if (L.toolLayerCount >= 3) {
    const zLayer3 = slotZ(2);

    const scissorsPivot = markNamedPart(mountPivotAtLocal('scissors_pivot', animGroup, [L.pivotX, L.pivotY, zLayer3], {
      role: 'tool_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-170, 0] },
      defaultOpenRatio: openAmount
    }));
    const scissorsOffset = makeOffsetGroup(scissorsPivot, 'scissors_open_offset', { rot: [0, 0, -openAmount * Math.PI * 0.70] });

    const jawPts = [
      [0.016 * S, -0.014 * S],
      [0.018 * S, 0.016 * S],
      [-L.scissorsLen * 0.48, 0.018 * S],
      [-L.scissorsLen, 0.004 * S],
      [-L.scissorsLen * 0.50, -0.014 * S]
    ];
    const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawPts, 0.007 * S, 0.002 * S, {
      axis: 'z',
      cornerRadius: 0.002 * S,
      bevelDepth: 0.002 * S,
      bevelSegments: 1
    }), 0.14);
    const jawTop = markNamedPart(makeMesh('knife_scissors_jaw_a', jawGeo, matSteel));
    jawTop.position.set(0, 0, 0.004 * S);
    scissorsOffset.add(jawTop);

    const jawBot = makeMesh('knife_scissors_jaw_b', jawGeo, matLiner);
    jawBot.position.set(0, 0, -0.004 * S);
    jawBot.rotation.z = openAmount * 0.24;
    scissorsOffset.add(jawBot);
    jawGeo.dispose();

    const scisPinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.018 * S, 8);
    const scisPin = makeMesh('knife_scissors_pin', scisPinGeo, matBrass);
    scisPin.rotation.x = Math.PI * 0.5;
    scisPin.position.set(-L.scissorsLen * 0.44, 0, 0);
    scissorsOffset.add(scisPin);
    scisPinGeo.dispose();

    // Rear helical corkscrew pivoting out toward -Z
    const corkPivot = markNamedPart(mountPivotAtLocal('corkscrew_pivot', animGroup, [0, L.halfH - 0.024 * S, -L.halfD + 0.012 * S], {
      role: 'tool_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [0, 95] },
      defaultOpenRatio: openAmount
    }));
    const corkOffset = makeOffsetGroup(corkPivot, 'corkscrew_open_offset', { rot: [0, openAmount * Math.PI * 0.48, 0] });

    const helixPts = [];
    const turns = 3.5;
    const hSteps = 22;
    const hLen = 0.14 * S;
    for (let i = 0; i <= hSteps; i++) {
      const u = i / hSteps;
      const ang = u * turns * Math.PI * 2;
      const rCur = L.rHelix * (1.0 - u * 0.35);
      helixPts.push([
        0.012 * S + u * hLen,
        Math.sin(ang) * rCur,
        Math.cos(ang) * rCur - 0.010 * S
      ]);
    }
    const corkGeo = bakeConvexEdgeHighlight(makeTaperedTube(helixPts, [0.0055 * S, 0.005 * S, 0.003 * S], 24, 6, { capEnds: true }), 0.14);
    const corkMesh = markNamedPart(makeMesh('knife_corkscrew', corkGeo, matSteel));
    corkOffset.add(corkMesh);
    corkGeo.dispose();
  }

  nailNickGeo.dispose();

  // Standard hinge_mechanism sockets
  addSocket('interior_socket', animGroup, [0, L.halfH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.handleH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.halfL - L.rRing * 2.0 - 0.010 * S, L.halfH - 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  // Analytical colliders
  addAutoCollider([frontScale, backScale], {
    name: 'col_knife_handle',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mainBlade, {
    name: 'col_knife_blade',
    type: 'box',
    parentNode: leverOffset,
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