// Asset: stylized_window_curtain | Pack: interior | OpenPoly3D V1.0 Recipe
// Dual-panel pleated floor-length window curtain with prismatic slide hardware, turned finials, optional pelmet valance, inner sheer voile, braided tiebacks, and warm cove fairy lights.

export const meta = {
  id: 'stylized_window_curtain',
  name: 'Stylized Window Curtain',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['window_treatment', 'sliding_drape', 'customizable_colorway', 'ambient_lighting'],
  sceneTags: ['curtain', 'drape', 'window', 'interior', 'fabric', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear upper wall-mounting anchor behind the curtain rod brackets',
    window_sill: 'Centered lower window sill zone behind the parted drapes for potted plants or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'velvet_crimson',
      options: ['velvet_crimson', 'linen_sage', 'royal_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    curtainWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.20,
      max: 2.20,
      step: 0.10
    },
    hasValanceAndTiebacks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Velvet Crimson Drapes',
      values: { colorway: 'velvet_crimson', accentColor: '', curtainWidth: 1.60, hasValanceAndTiebacks: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Sage Curtain',
      values: { colorway: 'linen_sage', accentColor: '', curtainWidth: 1.20, hasValanceAndTiebacks: false, openAmount: 0.15, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Royal Navy Bay',
      values: { colorway: 'royal_navy', accentColor: '', curtainWidth: 2.20, hasValanceAndTiebacks: true, openAmount: 0.75, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Cozy Fairy-Lit Evening',
      values: { colorway: 'velvet_crimson', accentColor: '#FF9E2C', curtainWidth: 1.70, hasValanceAndTiebacks: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Linen Panel',
      values: { colorway: 'linen_sage', accentColor: '#FFF2A6', curtainWidth: 1.80, hasValanceAndTiebacks: false, openAmount: 0.90, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cozy_window_seat',
    'wooden_picture_frame',
    'brass_floor_lamp',
    'ceramic_potted_fern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeSubdividedSheet, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['velvet_crimson', 'linen_sage', 'royal_navy'], 'velvet_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const curtainWidth = clamp(options.curtainWidth, 1.20, 2.20, 1.60);
  const hasValanceAndTiebacks = options.hasValanceAndTiebacks !== undefined ? Boolean(options.hasValanceAndTiebacks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, curtainWidth, hasValanceAndTiebacks, openAmount, nightMode, scale: scaleVal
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
    velvet_crimson: { fabric: '#9E2B3A', trim: '#E0B562', wood: '#6E4726', metal: '#D4A24C', sheer: '#FFF6E8', glow: '#FF9E2C' },
    linen_sage:     { fabric: '#6E8F72', trim: '#EAE2CE', wood: '#9C6B3F', metal: '#B8C4D0', sheer: '#F7FAF5', glow: '#FFF2A6' },
    royal_navy:     { fabric: '#253D66', trim: '#D8B15E', wood: '#4E3422', metal: '#D4A24C', sheer: '#EEF4FA', glow: '#FFD27D' }
  };
  const pal = PALETTES[colorway] || PALETTES.velvet_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rodSpan = curtainWidth * S;
  const rodY = 2.12 * S;
  const rodZ = 0.11 * S;
  const backZ = 0.0;
  const rRod = 0.018 * S;
  const rInnerRod = 0.009 * S;
  const rRing = 0.029 * S;
  const rRingTube = 0.0055 * S;
  const drapeH = rodY - rRing * 0.85;
  const panelW = rodSpan * 0.46 * (1.0 - 0.42 * openAmount);
  const panelThick = 0.022 * S;
  const pleatAmp = (0.028 + 0.014 * openAmount) * S;
  const panelRestX = rodSpan * 0.24;
  const slideStroke = rodSpan * 0.10;
  const bracketX = rodSpan * 0.5 - 0.055 * S;
  const valanceW = rodSpan + 0.16 * S;
  const valanceH = 0.17 * S;
  const valanceD = 0.17 * S;
  const waistY = 0.86 * S;
  const sillY = 0.78 * S;

  const L = strictLayout({
    S, rodSpan, rodY, rodZ, backZ, rRod, rInnerRod, rRing, rRingTube,
    drapeH, panelW, panelThick, pleatAmp, panelRestX, slideStroke,
    bracketX, valanceW, valanceH, valanceD, waistY, sillY
  });

  const matFabric = makeMat('mat_curtain_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_curtain_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.04, microKind: 'cloth'
  });
  const matWood = makeMat('mat_curtain_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02
  });
  const matMetal = makeMat('mat_curtain_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSheer = makeMat('mat_curtain_sheer', 'glass_clear', {
    color: pal.sheer, roughness: 0.42, metalness: 0.0, transparent: true, opacity: 0.46, depthWrite: false
  });
  const matGlow = makeMat('mat_curtain_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.velvet_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_curtain_fabric) matByName.mat_curtain_fabric.color.set(p.fabric);
    if (matByName.mat_curtain_trim) matByName.mat_curtain_trim.color.set(p.trim);
    if (matByName.mat_curtain_wood) matByName.mat_curtain_wood.color.set(p.wood);
    if (matByName.mat_curtain_metal) matByName.mat_curtain_metal.color.set(p.metal);
    if (matByName.mat_curtain_sheer) matByName.mat_curtain_sheer.color.set(p.sheer);
    if (matByName.mat_curtain_glow) {
      matByName.mat_curtain_glow.color.set(gHex);
      setDayEmissive(matByName.mat_curtain_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_curtain_glow, gHex, 1.45);
    }
  });

  const rodGeo = makeLatheProfile([
    [0, -L.rodSpan * 0.5], [L.rRod, -L.rodSpan * 0.5], [L.rRod, L.rodSpan * 0.5], [0, L.rodSpan * 0.5]
  ], 12);
  const rodMesh = markNamedPart(makeMesh('curtain_rod', rodGeo, matMetal));
  rodMesh.rotation.z = -Math.PI * 0.5;
  rodMesh.position.set(0, L.rodY, L.rodZ);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [L.rRod * 1.15, 0], [L.rRod * 1.38, 0.016 * S], [L.rRod * 0.92, 0.032 * S],
    [L.rRod * 1.85, 0.062 * S], [L.rRod * 1.65, 0.088 * S], [L.rRod * 0.55, 0.114 * S], [0, 0.122 * S]
  ], 12);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rRod * 1.42, 0], [L.rRod * 1.42, 0.022 * S], [0, 0.022 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const finial = markNamedPart(makeMesh(`curtain_finial_${tag}`, finialGeo, matMetal));
    finial.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sgn * (L.rodSpan * 0.5 - 0.008 * S), L.rodY, L.rodZ);
    animGroup.add(finial);

    const collar = makeMesh(`curtain_rod_collar_${tag}`, collarGeo, matMetal);
    collar.rotation.z = -Math.PI * 0.5;
    collar.position.set(sgn * L.bracketX - 0.011 * S, L.rodY, L.rodZ);
    animGroup.add(collar);
  }
  finialGeo.dispose();
  collarGeo.dispose();

  const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.115 * S, 0.018 * S, 0.007 * S, 2, 2.4));
  const screwGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const bracketXs = [-L.bracketX, 0, L.bracketX];
  for (const [bIdx, bx] of bracketXs.entries()) {
    const bTag = bIdx === 0 ? 'r' : (bIdx === 1 ? 'c' : 'l');
    const esc = markNamedPart(makeMesh(`curtain_bracket_plate_${bTag}`, escutcheonGeo, matWood));
    esc.position.set(bx, L.rodY, L.backZ + 0.009 * S);
    animGroup.add(esc);

    makeStrutBetween(`curtain_bracket_arm_${bTag}`, [bx, L.rodY, L.backZ + 0.010 * S], [bx, L.rodY, L.rodZ], 0.011 * S, matMetal, {
      parent: animGroup, embed: 0.010 * S, radialSeg: 8
    });

    for (const [sIdx, sy] of [-0.036 * S, 0.036 * S].entries()) {
      const screw = makeMesh(`curtain_bracket_screw_${bTag}_${sIdx + 1}`, screwGeo, matMetal);
      screw.position.set(bx, L.rodY + sy, L.backZ + 0.019 * S);
      animGroup.add(screw);
    }
  }
  escutcheonGeo.dispose();
  screwGeo.dispose();

  const drapeGeo = makeSubdividedSheet(L.panelW, L.drapeH, L.panelThick, {
    segX: 18, segY: 14, topWidthRatio: 0.94, bottomWidthRatio: 1.06,
    curveZ: 0.014 * S, slopeZ: 0.0, pleatAmp: L.pleatAmp, pleatCount: 5, centered: false
  });
  const headerGeo = makeSubdividedSheet(L.panelW * 0.96, 0.085 * S, L.panelThick + 0.010 * S, {
    segX: 14, segY: 3, topWidthRatio: 0.98, bottomWidthRatio: 1.0,
    pleatAmp: L.pleatAmp * 0.92, pleatCount: 5, centered: false
  });
  const hemGeo = makeSubdividedSheet(L.panelW * 1.05, 0.11 * S, L.panelThick + 0.008 * S, {
    segX: 14, segY: 3, topWidthRatio: 0.99, bottomWidthRatio: 1.01,
    pleatAmp: L.pleatAmp * 0.95, pleatCount: 5, centered: false
  });
  const ringGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 8, 14);
  const ringClipGeo = makeRoundedBox(0.012 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const slideLimits = sgn > 0 ? [0, L.slideStroke] : [-L.slideStroke, 0];
    const panelPivot = markNamedPart(mountPivotAtLocal(`curtain_${tag}_pivot`, animGroup, [sgn * L.panelRestX, L.rodY, L.rodZ], {
      role: `curtain_slide_${tag}`,
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: slideLimits },
      defaultOpenRatio: openAmount
    }));
    const panelOffset = makeOffsetGroup(panelPivot, `curtain_${tag}_offset`, {
      pos: [sgn * openAmount * L.slideStroke, 0, 0]
    });

    const drapeMesh = markNamedPart(makeMesh(`curtain_panel_${tag}`, drapeGeo, matFabric));
    drapeMesh.position.set(0, -L.rRing * 0.85, 0);
    panelOffset.add(drapeMesh);

    const headerMesh = makeMesh(`curtain_header_${tag}`, headerGeo, matTrim);
    headerMesh.position.set(0, -L.rRing * 0.82, 0.002 * S);
    panelOffset.add(headerMesh);

    const hemMesh = makeMesh(`curtain_hem_${tag}`, hemGeo, matTrim);
    hemMesh.position.set(0, -L.rRing * 0.85 - L.drapeH + 0.11 * S, 0.002 * S);
    panelOffset.add(hemMesh);

    const ringCount = 5;
    for (let i = 0; i < ringCount; i++) {
      const u = ringCount > 1 ? (i / (ringCount - 1)) - 0.5 : 0;
      const rx = u * (L.panelW * 0.86);
      const ring = makeMesh(`curtain_ring_${tag}_${i + 1}`, ringGeo, matMetal);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(rx, 0, 0);
      panelOffset.add(ring);

      const clip = makeMesh(`curtain_clip_${tag}_${i + 1}`, ringClipGeo, matMetal);
      clip.position.set(rx, -L.rRing * 0.92, 0);
      panelOffset.add(clip);
    }

    if (hasValanceAndTiebacks) {
      const localWaistY = L.waistY - L.rodY;
      const halfW = L.panelW * 0.52;
      const depthBand = L.pleatAmp + L.panelThick * 0.85;
      const cordPts = [
        [sgn * (halfW + 0.025 * S), localWaistY + 0.02 * S, -depthBand * 0.95],
        [0, localWaistY - 0.03 * S, -depthBand * 1.15],
        [-sgn * (halfW + 0.012 * S), localWaistY - 0.01 * S, 0],
        [0, localWaistY - 0.04 * S, depthBand * 1.18],
        [sgn * (halfW + 0.025 * S), localWaistY + 0.02 * S, depthBand * 0.65]
      ];
      const cordGeo = makeTaperedTube(cordPts, 0.011 * S, 14, 8, { closed: true, profile: 'round' });
      const cordMesh = markNamedPart(makeMesh(`curtain_tieback_${tag}`, cordGeo, matTrim));
      panelOffset.add(cordMesh);
      cordGeo.dispose();

      const tasselCapGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0.008 * S], [0.020 * S, 0.028 * S], [0.012 * S, 0.046 * S], [0, 0.050 * S]
      ], 10);
      const tasselSkirtGeo = makeLatheProfile([
        [0, -0.11 * S], [0.026 * S, -0.105 * S], [0.022 * S, -0.04 * S], [0.014 * S, 0], [0, 0]
      ], 10);
      const tasselX = sgn * (halfW + 0.018 * S);
      const tasselCap = makeMesh(`curtain_tassel_cap_${tag}`, tasselCapGeo, matMetal);
      tasselCap.position.set(tasselX, localWaistY - 0.042 * S, depthBand * 0.52);
      const tasselSkirt = makeMesh(`curtain_tassel_skirt_${tag}`, tasselSkirtGeo, matTrim);
      tasselSkirt.position.set(tasselX, localWaistY - 0.038 * S, depthBand * 0.52);
      panelOffset.add(tasselCap, tasselSkirt);
      tasselCapGeo.dispose();
      tasselSkirtGeo.dispose();
    }
  }
  drapeGeo.dispose();
  headerGeo.dispose();
  hemGeo.dispose();
  ringGeo.dispose();
  ringClipGeo.dispose();

  if (hasValanceAndTiebacks) {
    const valY = L.rodY + 0.025 * S;
    const valZ = L.backZ + L.valanceD * 0.5;
    const valanceBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.valanceW, L.valanceH, L.valanceD, 0.026 * S, L.valanceD * 0.80, 0.012 * S, { upAxis: '-y' }));
    const valanceBox = markNamedPart(makeMesh('curtain_valance_box', valanceBoxGeo, matWood));
    valanceBox.position.set(0, valY, valZ);
    animGroup.add(valanceBox);
    valanceBoxGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.valanceW + 0.045 * S, 0.036 * S, L.valanceD + 0.028 * S, 0.010 * S, 2, 2.5));
    const crownMesh = markNamedPart(makeMesh('curtain_valance_crown', crownGeo, matWood));
    crownMesh.position.set(0, valY + L.valanceH * 0.5 + 0.014 * S, valZ + 0.008 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.valanceW - 0.04 * S, 0.020 * S, 0.016 * S, 0.005 * S, 1, 2.6));
    const trimStrip = makeMesh('curtain_valance_trim', trimStripGeo, matMetal);
    trimStrip.position.set(0, valY - L.valanceH * 0.34, L.valanceD + 0.006 * S);
    animGroup.add(trimStrip);
    trimStripGeo.dispose();

    const matMedallion = makeCanvasDecal('mat_curtain_medallion', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#5B391E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E0B562';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, h * 0.24, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F2C974';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, h * 0.11, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.35 });
    mountSurfaceDecal('curtain_valance_medallion', valanceBox, matMedallion, [0.24 * S, 0.072 * S], {
      face: '+z',
      offsetUV: [0, 0.010 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const innerRodGeo = makeLatheProfile([
      [0, -L.rodSpan * 0.48], [L.rInnerRod, -L.rodSpan * 0.48], [L.rInnerRod, L.rodSpan * 0.48], [0, L.rodSpan * 0.48]
    ], 10);
    const innerRod = makeMesh('curtain_sheer_rod', innerRodGeo, matMetal);
    innerRod.rotation.z = -Math.PI * 0.5;
    innerRod.position.set(0, L.rodY - 0.015 * S, L.rodZ - 0.052 * S);
    animGroup.add(innerRod);
    innerRodGeo.dispose();

    const sheerW = L.rodSpan * 0.46;
    const sheerGeo = makeSubdividedSheet(sheerW, L.drapeH - 0.02 * S, 0.008 * S, {
      segX: 12, segY: 10, topWidthRatio: 0.98, bottomWidthRatio: 1.02,
      pleatAmp: 0.012 * S, pleatCount: 6, centered: false
    });
    for (const sgn of [-1, 1]) {
      const sheerMesh = makeMesh(`curtain_sheer_${sgn > 0 ? 'l' : 'r'}`, sheerGeo, matSheer, false);
      sheerMesh.position.set(sgn * (sheerW * 0.5 + 0.006 * S), L.rodY - 0.02 * S, L.rodZ - 0.052 * S);
      animGroup.add(sheerMesh);
    }
    sheerGeo.dispose();

    const holdbackBaseGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.014 * S], [0, 0.016 * S]], 10);
    const holdbackBallGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const hx = sgn * (L.rodSpan * 0.5 + 0.018 * S);
      const hBase = makeMesh(`curtain_holdback_base_${tag}`, holdbackBaseGeo, matMetal);
      hBase.rotation.x = Math.PI * 0.5;
      hBase.position.set(hx, L.waistY, L.backZ + 0.004 * S);
      animGroup.add(hBase);

      makeStrutBetween(`curtain_holdback_arm_${tag}`, [hx, L.waistY, L.backZ + 0.008 * S], [hx, L.waistY, L.rodZ - 0.01 * S], 0.0075 * S, matMetal, {
        parent: animGroup, embed: 0.008 * S, radialSeg: 8
      });

      const hBall = makeMesh(`curtain_holdback_knob_${tag}`, holdbackBallGeo, matMetal);
      hBall.position.set(hx, L.waistY, L.rodZ - 0.004 * S);
      animGroup.add(hBall);
    }
    holdbackBaseGeo.dispose();
    holdbackBallGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const bulbCount = 7;
    for (let i = 0; i < bulbCount; i++) {
      const u = (i / (bulbCount - 1)) - 0.5;
      const bx = u * (L.valanceW * 0.82);
      const bulb = makeMesh(`curtain_cove_bulb_${i + 1}`, bulbGeo, matGlow, false);
      bulb.position.set(bx, valY - L.valanceH * 0.44, L.valanceD - 0.024 * S);
      animGroup.add(bulb);
    }
    bulbGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, L.rodY, L.backZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('window_sill', animGroup, [0, L.sillY, L.rodZ - 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_curtain_body',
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