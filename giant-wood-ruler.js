// Asset: giant_wood_ruler | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Stylized Giant Draftsman's Wood Ruler

export const meta = {
  id: 'giant_wood_ruler',
  name: 'Giant Wood Ruler',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'walkable_prop', 'customizable_colorway'],
  sceneTags: ['ruler', 'wood', 'giant', 'stationery', 'minigame', 'drafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left deck surface anchor for stacking small props, miniatures, or pickups',
    slot_2: 'Right deck surface anchor for stacking small props, miniatures, or pickups',
    top_stack: 'Top center of sliding brass caliper carriage for markers or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_maple',
      options: ['classic_maple', 'walnut_draftsman', 'classroom_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rulerLength: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.60,
      max: 3.40,
      step: 0.20
    },
    hasDraftingTrim: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Maple Giant Ruler',
      values: { colorway: 'classic_maple', accentColor: '', rulerLength: 2.40, hasDraftingTrim: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Classroom Ruler',
      values: { colorway: 'classroom_yellow', accentColor: '', rulerLength: 1.60, hasDraftingTrim: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Walnut Yardstick',
      values: { colorway: 'walnut_draftsman', accentColor: '', rulerLength: 3.40, hasDraftingTrim: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Vernier Drafting Ruler',
      values: { colorway: 'walnut_draftsman', accentColor: '#00E5FF', rulerLength: 2.60, hasDraftingTrim: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Extended Sighting Ruler',
      values: { colorway: 'classroom_yellow', accentColor: '#FF9E2C', rulerLength: 2.80, hasDraftingTrim: false, openAmount: 0.90, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'giant_carpenter_pencil',
    'giant_pink_rubber_eraser',
    'giant_brass_protractor',
    'giant_wooden_set_square'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_maple', 'walnut_draftsman', 'classroom_yellow'], 'classic_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rulerLength = clamp(options.rulerLength, 1.60, 3.40, 2.40);
  const hasDraftingTrim = options.hasDraftingTrim !== undefined ? Boolean(options.hasDraftingTrim) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, rulerLength, hasDraftingTrim, openAmount, nightMode, scale: scaleVal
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
    classic_maple: {
      wood: '#C8965A',
      woodDark: '#8C5E32',
      brass: '#D8A64A',
      steel: '#8C97A4',
      rubber: '#343942',
      glass: '#9EE0FA',
      glow: '#FF9E2C',
      ink: '#3A2312',
      pencil: '#E2A634',
      eraser: '#E87A88'
    },
    walnut_draftsman: {
      wood: '#7B4E2D',
      woodDark: '#4D2F1B',
      brass: '#E0B252',
      steel: '#A6B2BF',
      rubber: '#282C34',
      glass: '#8FD3F4',
      glow: '#00E5FF',
      ink: '#F2E2C4',
      pencil: '#C93B4B',
      eraser: '#F09098'
    },
    classroom_yellow: {
      wood: '#DDA944',
      woodDark: '#9A6B22',
      brass: '#C9963B',
      steel: '#7B8794',
      rubber: '#2E333B',
      glass: '#A8E4FF',
      glow: '#FF5A36',
      ink: '#2A1D0E',
      pencil: '#2F6FD6',
      eraser: '#F28B96'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_maple;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const len = rulerLength * S;
  const halfLen = len * 0.5;
  const depth = 0.52 * S;
  const halfD = depth * 0.5;
  const thick = 0.11 * S;
  const bevelEdgeH = 0.036 * S;
  const footH = 0.024 * S;
  const bodyBotY = footH;
  const bodyTopY = footH + thick;
  const bevelStartZ = halfD * 0.18;
  const flatDeckW = halfD + bevelStartZ;
  const flatDeckCenterZ = (-halfD + bevelStartZ) * 0.5;
  const ferruleLen = 0.11 * S;
  const slideRange = Math.max(0.28 * S, halfLen * 0.42);
  const caliperW = 0.24 * S;
  const caliperBridgeH = 0.034 * S;
  const caliperClearY = 0.012 * S;
  const bevelSlopeRad = Math.atan2(thick - bevelEdgeH, halfD - bevelStartZ);

  const L = strictLayout({
    S, len, halfLen, depth, halfD, thick, bevelEdgeH, footH,
    bodyBotY, bodyTopY, bevelStartZ, flatDeckW, flatDeckCenterZ,
    ferruleLen, slideRange, caliperW, caliperBridgeH, caliperClearY, bevelSlopeRad
  });

  const matWood = makeMat('mat_ruler_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_ruler_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRubber = makeMat('mat_ruler_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_ruler_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_ruler_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_ruler_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_ruler_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matPencil = makeMat('mat_ruler_pencil', 'cloth_accent', {
    color: pal.pencil, roughness: 0.48, metalness: 0.04
  });
  const matEraser = makeMat('mat_ruler_eraser', 'organic_skin', {
    color: pal.eraser, roughness: 0.74, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_maple;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ruler_wood) matByName.mat_ruler_wood.color.set(p.wood);
    if (matByName.mat_ruler_wood_dark) matByName.mat_ruler_wood_dark.color.set(p.woodDark);
    if (matByName.mat_ruler_brass) matByName.mat_ruler_brass.color.set(p.brass);
    if (matByName.mat_ruler_steel) matByName.mat_ruler_steel.color.set(p.steel);
    if (matByName.mat_ruler_rubber) matByName.mat_ruler_rubber.color.set(p.rubber);
    if (matByName.mat_ruler_glass) matByName.mat_ruler_glass.color.set(p.glass);
    if (matByName.mat_ruler_pencil) matByName.mat_ruler_pencil.color.set(p.pencil);
    if (matByName.mat_ruler_eraser) matByName.mat_ruler_eraser.color.set(p.eraser);
    if (matByName.mat_ruler_glow) {
      matByName.mat_ruler_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ruler_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_ruler_glow, gHex, 1.35);
    }
  });

  const rulerProfile = [
    [-L.halfD, 0],
    [L.halfD, 0],
    [L.halfD, L.bevelEdgeH],
    [L.bevelStartZ, L.thick],
    [-L.halfD, L.thick]
  ];
  const bodyGeo = makeBeveledExtrude(rulerProfile, L.len - 0.036 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  });
  const rulerBody = markNamedPart(makeMesh('ruler_wood_body', bodyGeo, matWood));
  rulerBody.position.set(0, L.bodyBotY, 0);
  animGroup.add(rulerBody);
  bodyGeo.dispose();

  const edgeBarLen = L.len - L.ferruleLen * 2 - 0.016 * S;
  const edgeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(edgeBarLen, L.bevelEdgeH * 0.72, 0.026 * S, 0.005 * S, 2, 2.4));
  const edgeBar = markNamedPart(makeMesh('ruler_brass_edge', edgeBarGeo, matBrass));
  edgeBar.position.set(0, L.bodyBotY + L.bevelEdgeH * 0.52, L.halfD - 0.002 * S);
  animGroup.add(edgeBar);
  edgeBarGeo.dispose();

  const padGeo = makeRoundedBox(0.16 * S, L.footH + 0.008 * S, L.depth * 0.72, 0.008 * S, 1, 2.4);
  const padXs = [-L.halfLen * 0.74, -L.halfLen * 0.25, L.halfLen * 0.25, L.halfLen * 0.74];
  for (const [pi, px] of padXs.entries()) {
    const pad = makeMesh(`ruler_pad_${pi}`, padGeo, matRubber);
    pad.position.set(px, (L.footH + 0.008 * S) * 0.5, -0.02 * S);
    animGroup.add(pad);
  }
  padGeo.dispose();

  const padOut = 0.012 * S;
  const ferruleProfile = [
    [-L.halfD - padOut, -padOut * 0.4],
    [L.halfD + padOut, -padOut * 0.4],
    [L.halfD + padOut, L.bevelEdgeH + padOut],
    [L.bevelStartZ + padOut * 0.4, L.thick + padOut],
    [-L.halfD - padOut, L.thick + padOut]
  ];
  const ferruleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ferruleProfile, L.ferruleLen, 0.006 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'r' : 'l';
    const fx = sx * (L.halfLen - L.ferruleLen * 0.5);
    const ferrule = markNamedPart(makeMesh(`ruler_ferrule_${tag}`, ferruleGeo, matBrass));
    ferrule.position.set(fx, L.bodyBotY, 0);
    animGroup.add(ferrule);

    for (const [ri, rz] of [-L.halfD * 0.65, L.bevelStartZ * 0.35].entries()) {
      const topRivet = makeMesh(`ruler_rivet_top_${tag}_${ri}`, rivetGeo, matSteel);
      topRivet.position.set(fx, L.bodyTopY + padOut + rRivet * 0.35, rz);
      animGroup.add(topRivet);
    }
    const backRivet = makeMesh(`ruler_rivet_back_${tag}`, rivetGeo, matSteel);
    backRivet.position.set(fx, L.bodyBotY + L.thick * 0.5, -L.halfD - padOut - rRivet * 0.35);
    animGroup.add(backRivet);
  }
  ferruleGeo.dispose();
  rivetGeo.dispose();

  const rearRailLen = L.len * 0.26;
  const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearRailLen, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`ruler_rear_rail_${sx > 0 ? 'r' : 'l'}`, rearRailGeo, matWoodDark);
    rail.position.set(sx * (L.halfLen * 0.58), L.bodyBotY + L.thick * 0.5, -L.halfD - 0.004 * S);
    animGroup.add(rail);
  }
  rearRailGeo.dispose();

  const tickCount = 12;
  const tickSpan = L.len - L.ferruleLen * 2 - 0.16 * S;
  const tickMajorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.008 * S, (L.halfD - L.bevelStartZ) * 0.62, 0.003 * S, 1, 2.4));
  const tickMidZ = (L.bevelStartZ + L.halfD) * 0.52;
  const tickMidY = L.bodyBotY + L.thick - (tickMidZ - L.bevelStartZ) * Math.tan(L.bevelSlopeRad) + 0.002 * S;
  for (let i = 0; i <= tickCount; i++) {
    const tx = -tickSpan * 0.5 + (i / tickCount) * tickSpan;
    const tick = makeMesh(`ruler_bevel_tick_${i}`, tickMajorGeo, i % 3 === 0 ? matBrass : matWoodDark);
    tick.position.set(tx, tickMidY, tickMidZ);
    tick.rotation.x = L.bevelSlopeRad;
    animGroup.add(tick);
  }
  tickMajorGeo.dispose();

  const matScaleDecal = makeCanvasDecal('mat_ruler_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.fillStyle = pal.ink;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    const padX = 28;
    const innerW = w - padX * 2;
    const step = innerW / 12;
    for (let i = 0; i <= 48; i++) {
      const x = padX + (i / 48) * innerW;
      const isMajor = i % 4 === 0;
      const isHalf = i % 2 === 0 && !isMajor;
      const tickH = isMajor ? h * 0.42 : (isHalf ? h * 0.28 : h * 0.16);
      ctx2d.lineWidth = isMajor ? 4 : (isHalf ? 2.5 : 1.5);
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 10);
      ctx2d.lineTo(x, h - 10 - tickH);
      ctx2d.stroke();
      if (isMajor) {
        const num = i / 4;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'bottom';
        ctx2d.fillText(String(num), x, h - 14 - tickH, step * 0.85);
      }
    }
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'top';
    ctx2d.fillText('OPENPOLY STANDARD · 12 UNITS', w * 0.5, 16, w * 0.72);
  }, { width: 512, height: 128, roughness: 0.56, metalness: 0.05 });

  mountSurfaceDecal('ruler_top_scale_decal', rulerBody, matScaleDecal, [tickSpan + 0.08 * S, L.flatDeckW * 0.82], {
    face: '+y',
    offsetUV: [0, -L.flatDeckCenterZ],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackPlaque = makeCanvasDecal('mat_ruler_back_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2614';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A64A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7E7C6';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1 IN = 2.54 CM  |  12 IN = 30.48 CM', w * 0.5, h * 0.5, w - 32);
  }, { width: 512, height: 96, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('ruler_back_plaque_decal', rulerBody, matBackPlaque, [Math.min(0.86 * S, L.len * 0.36), L.thick * 0.58], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasDraftingTrim) {
    const rLoop = 0.068 * S;
    const loopCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.052 * S, 0.072 * S, 0.008 * S, 1, 2.6));
    const loopCollar = makeMesh('ruler_hang_collar', loopCollarGeo, matBrass);
    loopCollar.position.set(-L.halfLen - 0.012 * S, L.bodyBotY + L.thick * 0.5, -L.halfD * 0.15);
    animGroup.add(loopCollar);
    loopCollarGeo.dispose();

    const loopRing = markNamedPart(makeMesh('ruler_hang_loop', new THREE.TorusGeometry(rLoop, 0.014 * S, 10, 18), matBrass));
    loopRing.rotation.x = Math.PI * 0.5;
    loopRing.position.set(-L.halfLen - rLoop - 0.010 * S, L.bodyBotY + L.thick * 0.5, -L.halfD * 0.15);
    animGroup.add(loopRing);

    const rGrommet = 0.036 * S;
    const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rGrommet * 0.62, 0],
      [rGrommet, 0],
      [rGrommet, 0.012 * S],
      [rGrommet * 0.68, 0.016 * S],
      [rGrommet * 0.62, 0.012 * S],
      [rGrommet * 0.62, 0]
    ], 16));
    const holeCapGeo = makeLatheProfile([
      [0, 0],
      [rGrommet * 0.64, 0],
      [rGrommet * 0.64, 0.007 * S],
      [0, 0.007 * S]
    ], 14);
    const grommetXs = [-L.halfLen * 0.68, 0, L.halfLen * 0.68];
    for (const [gi, gx] of grommetXs.entries()) {
      const grom = makeMesh(`ruler_grommet_${gi}`, grommetGeo, matBrass);
      grom.position.set(gx, L.bodyTopY - 0.002 * S, -L.halfD + 0.068 * S);
      animGroup.add(grom);
      const holeCap = makeMesh(`ruler_grommet_well_${gi}`, holeCapGeo, matRubber);
      holeCap.position.set(gx, L.bodyTopY - 0.001 * S, -L.halfD + 0.068 * S);
      animGroup.add(holeCap);
    }
    grommetGeo.dispose();
    holeCapGeo.dispose();

    const cradleX = L.halfLen * 0.62;
    const cradleZ = -L.halfD - 0.034 * S;
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.072 * S, 0.007 * S, 1, 2.5));
    for (const [ci, dx] of [-0.14 * S, 0.14 * S].entries()) {
      const clip = makeMesh(`ruler_pencil_clip_${ci}`, cradleGeo, matBrass);
      clip.position.set(cradleX + dx, L.bodyBotY + L.thick * 0.68, cradleZ + 0.016 * S);
      animGroup.add(clip);
    }
    cradleGeo.dispose();

    const pLen = 0.44 * S;
    const rPencil = 0.022 * S;
    const pencilShaftGeo = makeFaceted(makeLatheProfile([
      [0, -pLen * 0.5],
      [rPencil, -pLen * 0.5],
      [rPencil, pLen * 0.5],
      [0, pLen * 0.5]
    ], 6));
    const pencilShaft = markNamedPart(makeMesh('ruler_mini_pencil_shaft', pencilShaftGeo, matPencil));
    pencilShaft.rotation.z = -Math.PI * 0.5;
    pencilShaft.position.set(cradleX, L.bodyBotY + L.thick * 0.88, cradleZ);
    animGroup.add(pencilShaft);
    pencilShaftGeo.dispose();

    const pencilTipGeo = makeLatheProfile([
      [0, 0],
      [rPencil, 0],
      [rPencil * 0.24, 0.068 * S],
      [0, 0.088 * S]
    ], 10);
    const pencilTip = makeMesh('ruler_mini_pencil_tip', pencilTipGeo, matWood);
    pencilTip.rotation.z = -Math.PI * 0.5;
    pencilTip.position.set(cradleX + pLen * 0.5 - 0.004 * S, L.bodyBotY + L.thick * 0.88, cradleZ);
    animGroup.add(pencilTip);
    pencilTipGeo.dispose();

    const pencilFerruleGeo = makeLatheProfile([
      [0, 0],
      [rPencil * 1.06, 0],
      [rPencil * 1.06, 0.046 * S],
      [0, 0.046 * S]
    ], 12);
    const pencilFerrule = makeMesh('ruler_mini_pencil_ferrule', pencilFerruleGeo, matBrass);
    pencilFerrule.rotation.z = Math.PI * 0.5;
    pencilFerrule.position.set(cradleX - pLen * 0.5 + 0.004 * S, L.bodyBotY + L.thick * 0.88, cradleZ);
    animGroup.add(pencilFerrule);
    pencilFerruleGeo.dispose();

    const pencilEraserGeo = makeLatheProfile([
      [0, 0],
      [rPencil * 0.98, 0],
      [rPencil * 0.98, 0.036 * S],
      [rPencil * 0.72, 0.048 * S],
      [0, 0.050 * S]
    ], 12);
    const pencilEraser = makeMesh('ruler_mini_pencil_eraser', pencilEraserGeo, matEraser);
    pencilEraser.rotation.z = Math.PI * 0.5;
    pencilEraser.position.set(cradleX - pLen * 0.5 - 0.038 * S, L.bodyBotY + L.thick * 0.88, cradleZ);
    animGroup.add(pencilEraser);
    pencilEraserGeo.dispose();
  }

  const cursorPivot = markNamedPart(mountPivotAtLocal('drawer_cursor_pivot', animGroup, [0, L.bodyBotY + L.thick * 0.5, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.slideRange, L.slideRange] },
    defaultOpenRatio: openAmount
  }));
  const slideX = (openAmount - 0.5) * 2 * L.slideRange * 0.65;
  const cursorOffset = makeOffsetGroup(cursorPivot, 'cursor_slide_offset', { rot: [0, 0, 0], pos: [slideX, 0, 0] });

  const bridgeY = L.thick * 0.5 + L.caliperClearY + L.caliperBridgeH * 0.5;
  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caliperW, L.caliperBridgeH, L.depth + 0.048 * S, 0.008 * S, 2, 2.4));
  const cursorBridge = markNamedPart(makeMesh('cursor_brass_bridge', bridgeGeo, matBrass));
  cursorBridge.position.set(0, bridgeY, 0);
  cursorOffset.add(cursorBridge);
  bridgeGeo.dispose();

  const cheekH = L.thick + L.caliperClearY + L.caliperBridgeH * 0.8;
  const rearCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caliperW * 0.94, cheekH, 0.028 * S, 0.007 * S, 1, 2.5));
  const rearCheek = makeMesh('cursor_rear_cheek', rearCheekGeo, matBrass);
  rearCheek.position.set(0, L.caliperClearY * 0.5 + 0.012 * S, -L.halfD - 0.024 * S);
  cursorOffset.add(rearCheek);
  rearCheekGeo.dispose();

  const frontCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caliperW * 0.82, L.thick * 0.85, 0.026 * S, 0.007 * S, 1, 2.5));
  const frontCheek = makeMesh('cursor_front_cheek', frontCheekGeo, matBrass);
  frontCheek.position.set(0, L.thick * 0.14, L.halfD + 0.022 * S);
  cursorOffset.add(frontCheek);
  frontCheekGeo.dispose();

  const rThumb = 0.028 * S;
  const thumbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rThumb * 0.42, 0],
    [rThumb * 0.42, 0.026 * S],
    [rThumb, 0.030 * S],
    [rThumb, 0.052 * S],
    [rThumb * 0.78, 0.058 * S],
    [0, 0.058 * S]
  ], 14));
  for (const sx of [-1, 1]) {
    const knob = makeMesh(`cursor_thumbscrew_${sx > 0 ? 'r' : 'l'}`, thumbGeo, matSteel);
    knob.rotation.x = -Math.PI * 0.5;
    knob.position.set(sx * (L.caliperW * 0.30), 0.01 * S, -L.halfD - 0.032 * S);
    cursorOffset.add(knob);
  }
  thumbGeo.dispose();

  const rLens = 0.072 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rLens * 0.84, 0],
    [rLens * 1.14, 0],
    [rLens * 1.14, 0.022 * S],
    [rLens * 0.90, 0.028 * S],
    [rLens * 0.84, 0.022 * S],
    [rLens * 0.84, 0]
  ], 18));
  const lensBezel = markNamedPart(makeMesh('cursor_lens_bezel', bezelGeo, matSteel));
  lensBezel.position.set(0, bridgeY + L.caliperBridgeH * 0.42, L.halfD * 0.34);
  cursorOffset.add(lensBezel);
  bezelGeo.dispose();

  const lensGlassGeo = makeLatheProfile([
    [0, 0.004 * S],
    [rLens * 0.86, 0.008 * S],
    [rLens * 0.86, 0.016 * S],
    [rLens * 0.45, 0.026 * S],
    [0, 0.029 * S]
  ], 16);
  const lensGlass = makeMesh('cursor_lens_glass', lensGlassGeo, matGlass, false);
  lensGlass.position.set(0, bridgeY + L.caliperBridgeH * 0.42, L.halfD * 0.34);
  cursorOffset.add(lensGlass);
  lensGlassGeo.dispose();

  const pointerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0], [0.022 * S, 0], [0, -0.068 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const glowPointer = markNamedPart(makeMesh('cursor_vernier_pointer', pointerGeo, matGlow, false));
  glowPointer.position.set(0, L.thick * 0.28, L.halfD + 0.036 * S);
  cursorOffset.add(glowPointer);
  pointerGeo.dispose();

  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  for (const sx of [-1, 1]) {
    const pip = makeMesh(`cursor_glow_pip_${sx > 0 ? 'r' : 'l'}`, pipGeo, matGlow, false);
    pip.position.set(sx * (L.caliperW * 0.36), bridgeY + L.caliperBridgeH * 0.56, L.halfD * 0.34);
    cursorOffset.add(pip);
  }
  pipGeo.dispose();

  const leverHingeY = bridgeY + L.caliperBridgeH * 0.5 + 0.012 * S;
  const leverHingeZ = -L.halfD * 0.42;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', cursorOffset, [0, leverHingeY, leverHingeZ], {
    role: 'sighting_vane_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const hingePinGeo = makeLatheProfile([
    [0, -L.caliperW * 0.36],
    [0.014 * S, -L.caliperW * 0.36],
    [0.014 * S, L.caliperW * 0.36],
    [0, L.caliperW * 0.36]
  ], 12);
  const hingePin = makeMesh('lever_hinge_pin', hingePinGeo, matSteel);
  hingePin.rotation.z = Math.PI * 0.5;
  leverOffset.add(hingePin);
  hingePinGeo.dispose();

  const vaneLen = 0.16 * S;
  const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.052 * S, 0],
      [0.052 * S, 0],
      [0.036 * S, vaneLen],
      [0.012 * S, vaneLen],
      [0, vaneLen * 0.84],
      [-0.012 * S, vaneLen],
      [-0.036 * S, vaneLen]
    ],
    0.016 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const vaneMesh = markNamedPart(makeMesh('lever_sighting_vane', vaneGeo, matBrass));
  vaneMesh.position.set(0, 0.008 * S, 0);
  leverOffset.add(vaneMesh);
  vaneGeo.dispose();

  const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const sightBead = makeMesh('lever_sight_bead', beadGeo, matGlow, false);
  sightBead.position.set(0, 0.014 * S, vaneLen * 0.84);
  leverOffset.add(sightBead);
  beadGeo.dispose();

  addSocket('slot_1', animGroup, [-L.halfLen * 0.56, L.bodyTopY, L.flatDeckCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.halfLen * 0.56, L.bodyTopY, L.flatDeckCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', cursorOffset, [0, bridgeY + L.caliperBridgeH * 0.5 + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(rulerBody, {
    name: 'col_ruler_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cursorBridge, {
    name: 'col_ruler_caliper',
    type: 'box',
    parentNode: cursorOffset,
    layer: 'mechanism'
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