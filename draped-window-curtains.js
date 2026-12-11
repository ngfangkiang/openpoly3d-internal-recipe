// Asset: draped_window_curtains | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan floor-length draped curtains with sliding prismatic panels, turned rod, finials, tieback tassels & optional carved valance
export const meta = {
  id: 'draped_window_curtains',
  name: 'Draped Window Curtains',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted_decor', 'sliding_curtains', 'interior_window_dressing', 'customizable_colorway'],
  sceneTags: ['curtains', 'drapes', 'window', 'interior', 'fabric', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    window_sill: 'Center lower window opening for potted plants, candles, or tabletop props',
    wall_mount: 'Rear upper mounting rail anchor facing -Z for flush wall attachment',
    top_stack: 'Top center of valance or curtain rod for seasonal garlands or hanging decor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'velvet_burgundy',
      options: ['velvet_burgundy', 'linen_sage', 'royal_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    curtainWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.30,
      max: 2.40,
      step: 0.10
    },
    hasValance: {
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
      label: 'Velvet Burgundy Drapes',
      values: { colorway: 'velvet_burgundy', accentColor: '', curtainWidth: 1.80, hasValance: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Linen',
      values: { colorway: 'linen_sage', accentColor: '', curtainWidth: 1.30, hasValance: false, openAmount: 0.10, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Royal Bay Drapes',
      values: { colorway: 'royal_navy', accentColor: '', curtainWidth: 2.40, hasValance: true, openAmount: 0.75, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Cove Glow',
      values: { colorway: 'velvet_burgundy', accentColor: '#FF9E2C', curtainWidth: 1.90, hasValance: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Minimalist Rod',
      values: { colorway: 'linen_sage', accentColor: '#FFD166', curtainWidth: 2.10, hasValance: false, openAmount: 0.90, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_wooden_window_frame',
    'tufted_velvet_armchair',
    'brass_floor_reading_lamp',
    'woven_tassel_area_rug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['velvet_burgundy', 'linen_sage', 'royal_navy'], 'velvet_burgundy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const curtainWidth = clamp(options.curtainWidth, 1.30, 2.40, 1.80);
  const hasValance = options.hasValance !== undefined ? Boolean(options.hasValance) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, curtainWidth, hasValance, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    velvet_burgundy: { fabric: '#8F2D3C', trim: '#E0B866', sheer: '#F6EFE2', wood: '#6E4726', brass: '#D4A24C', glow: '#FFAE42' },
    linen_sage:      { fabric: '#6D8B74', trim: '#EADBC8', sheer: '#F9F6EE', wood: '#A67C52', brass: '#C9A45C', glow: '#FFE08A' },
    royal_navy:      { fabric: '#26426B', trim: '#D8B45A', sheer: '#EEF2F7', wood: '#4E3524', brass: '#DFB15B', glow: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.velvet_burgundy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalW = curtainWidth * S;
  const panelW = totalW * 0.34;
  const bracketX = totalW * 0.5 - 0.06 * S;
  const xClosed = panelW * 0.5 + 0.015 * S;
  const xOpen = Math.max(xClosed + 0.06 * S, bracketX - panelW * 0.5 - 0.02 * S);
  const slideStroke = Math.max(0.06 * S, xOpen - xClosed);

  const L = strictLayout({
    S,
    totalW,
    panelW,
    bracketX,
    xClosed,
    slideStroke,
    rodY: 2.08 * S,
    rodZ: 0.11 * S,
    sheerZ: 0.048 * S,
    backZ: -0.024 * S,
    rRod: 0.021 * S,
    rInnerTrack: 0.010 * S,
    rRing: 0.030 * S,
    rRingTube: 0.0065 * S,
    tieY: 0.86 * S,
    headerH: 0.075 * S,
    hemY: 0.016 * S,
    railH: 0.085 * S,
    railD: 0.036 * S,
    valanceH: 0.19 * S,
    valanceD: 0.21 * S,
    valanceTopY: 2.08 * S + 0.135 * S,
    smooth: roleProfile.smoothness || 2.35
  });

  const matFabric = makeMat('mat_curtain_fabric', 'primary_surface', {
    color: pal.fabric, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matTrim = makeMat('mat_curtain_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'cloth', aoMode: 'warm'
  });
  const matSheer = makeMat('mat_curtain_sheer', 'secondary_trim', {
    color: pal.sheer, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matWood = makeMat('mat_curtain_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02
  });
  const matBrass = makeMat('mat_curtain_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_curtain_cove_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.velvet_burgundy;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_curtain_fabric) matByName.mat_curtain_fabric.color.set(p.fabric);
    if (matByName.mat_curtain_trim) matByName.mat_curtain_trim.color.set(p.trim);
    if (matByName.mat_curtain_sheer) matByName.mat_curtain_sheer.color.set(p.sheer);
    if (matByName.mat_curtain_wood) matByName.mat_curtain_wood.color.set(p.wood);
    if (matByName.mat_curtain_brass) matByName.mat_curtain_brass.color.set(p.brass);
    if (matByName.mat_curtain_cove_glow) {
      matByName.mat_curtain_cove_glow.color.set(gHex);
      setDayEmissive(matByName.mat_curtain_cove_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_curtain_cove_glow, gHex, 1.45);
    }
  });

  // 1. Rear wall-mounting batten rail & back-view keyhole plates
  const railW = L.totalW + 0.08 * S;
  const wallRail = markNamedPart(makeMesh(
    'curtain_wall_rail',
    makeRoundedBox(railW, L.railH, L.railD, 0.008 * S, 2, L.smooth),
    matWood
  ));
  wallRail.position.set(0, L.rodY, L.backZ);
  animGroup.add(wallRail);

  const rearPlateGeo = makeRecessedPanel(0.11 * S, 0.056 * S, 0.012 * S, 0.012 * S, 0.005 * S, 0.003 * S, { upAxis: '-z' });
  const screwGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.010 * S, 8);
  for (const [idx, rx] of [[1, -L.bracketX], [2, 0], [3, L.bracketX]]) {
    const plate = makeMesh(`rear_mount_plate_${idx}`, rearPlateGeo, matBrass);
    plate.position.set(rx, L.rodY, L.backZ - L.railD * 0.5 - 0.003 * S);
    animGroup.add(plate);
    for (const sx of [-0.032 * S, 0.032 * S]) {
      const screw = makeMesh(`rear_mount_screw_${idx}_${sx > 0 ? 'l' : 'r'}`, screwGeo, matBrass);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(rx + sx, L.rodY, L.backZ - L.railD * 0.5 - 0.006 * S);
      animGroup.add(screw);
    }
  }
  rearPlateGeo.dispose();
  screwGeo.dispose();

  // 2. Sculpted wall brackets, turned main rod, finials, inner sheer track & cove LED strip
  const roseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.032 * S, 0.012 * S], [0.022 * S, 0.020 * S], [0, 0.020 * S]
  ], 12));
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S], [L.rRod * 1.48, -0.026 * S], [L.rRod * 1.62, 0], [L.rRod * 1.48, 0.026 * S], [0, 0.026 * S]
  ], 12));

  for (const [bName, bx] of [['l', L.bracketX], ['c', 0], ['r', -L.bracketX]]) {
    const rose = makeMesh(`bracket_rose_${bName}`, roseGeo, matBrass);
    rose.rotation.x = Math.PI * 0.5;
    rose.position.set(bx, L.rodY, L.backZ + L.railD * 0.5 - 0.005 * S);
    animGroup.add(rose);

    makeStrutBetween(
      `bracket_arm_${bName}`,
      [bx, L.rodY, L.backZ + L.railD * 0.5 - 0.008 * S],
      [bx, L.rodY, L.rodZ],
      [0.012 * S, 0.009 * S],
      matBrass,
      { parent: animGroup, embed: 0.010 * S }
    );
    makeStrutBetween(
      `bracket_brace_${bName}`,
      [bx, L.rodY - 0.034 * S, L.backZ + L.railD * 0.5 - 0.008 * S],
      [bx, L.rodY - 0.004 * S, L.rodZ - 0.024 * S],
      0.007 * S,
      matBrass,
      { parent: animGroup, embed: 0.008 * S }
    );

    const collar = markNamedPart(makeMesh(`bracket_collar_${bName}`, collarGeo, matBrass));
    collar.rotation.z = -Math.PI * 0.5;
    collar.position.set(bx, L.rodY, L.rodZ);
    animGroup.add(collar);
  }
  roseGeo.dispose();
  collarGeo.dispose();

  const rodLen = L.totalW + 0.14 * S;
  const rodGeo = makeLatheProfile([
    [0, -rodLen * 0.5], [L.rRod, -rodLen * 0.5], [L.rRod, rodLen * 0.5], [0, rodLen * 0.5]
  ], 14);
  const rodMesh = markNamedPart(makeMesh('curtain_rod', rodGeo, matWood));
  rodMesh.rotation.z = -Math.PI * 0.5;
  rodMesh.position.set(0, L.rodY, L.rodZ);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rRod * 1.15, 0], [L.rRod * 1.45, 0.018 * S], [L.rRod * 0.85, 0.036 * S],
    [L.rRod * 1.85, 0.068 * S], [L.rRod * 1.92, 0.095 * S], [L.rRod * 1.20, 0.126 * S],
    [L.rRod * 0.48, 0.145 * S], [0, 0.156 * S]
  ], 14));
  for (const sgn of [-1, 1]) {
    const finial = markNamedPart(makeMesh(`curtain_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass));
    finial.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sgn * (rodLen * 0.5 - 0.008 * S), L.rodY, L.rodZ);
    animGroup.add(finial);
  }
  finialGeo.dispose();

  const trackLen = L.totalW - 0.06 * S;
  const trackGeo = makeLatheProfile([
    [0, -trackLen * 0.5], [L.rInnerTrack, -trackLen * 0.5], [L.rInnerTrack, trackLen * 0.5], [0, trackLen * 0.5]
  ], 10);
  const innerTrack = makeMesh('inner_sheer_track', trackGeo, matBrass);
  innerTrack.rotation.z = -Math.PI * 0.5;
  innerTrack.position.set(0, L.rodY - 0.008 * S, L.sheerZ);
  animGroup.add(innerTrack);
  trackGeo.dispose();

  const coveStrip = makeMesh(
    'curtain_cove_light_strip',
    makeRoundedBox(L.totalW * 0.82, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4),
    matGlow,
    false
  );
  coveStrip.position.set(0, L.rodY - L.railH * 0.5 - 0.003 * S, L.backZ + L.railD * 0.5 + 0.010 * S);
  animGroup.add(coveStrip);

  // 3. Inner pleated sheer voile under-curtain panels
  const sheerH = L.rodY - 0.036 * S;
  const sheerW = (L.totalW - 0.16 * S) * 0.5;
  const sheerGeo = makeSubdividedSheet(sheerW, sheerH, 0.009 * S, {
    segX: 16, segY: 10, topWidthRatio: 0.98, bottomWidthRatio: 1.02,
    pleatAmp: 0.014 * S, pleatCount: 7, centered: true
  });
  for (const sgn of [-1, 1]) {
    const sheer = markNamedPart(makeMesh(`sheer_panel_${sgn > 0 ? 'l' : 'r'}`, sheerGeo, matSheer));
    sheer.position.set(sgn * (sheerW * 0.5 + 0.008 * S), sheerH * 0.5 + 0.028 * S, L.sheerZ);
    animGroup.add(sheer);
  }
  sheerGeo.dispose();

  // 4. Sliding left & right draped curtain panels (Zeroed prismatic_slide pivots + tiebacks & tassels)
  const upperH = L.rodY - L.tieY - 0.015 * S;
  const lowerH = L.tieY + 0.018 * S;
  const ringGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 8, 12);
  const headerGeo = makeRoundedBox(L.panelW * 0.96, L.headerH, 0.040 * S, 0.012 * S, 2, 2.3);
  const upperDrapeGeo = makeSubdividedSheet(L.panelW, upperH, 0.022 * S, {
    segX: 16, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 0.68,
    curveZ: 0.018 * S, pleatAmp: 0.030 * S, pleatCount: 5, centered: true
  });
  const lowerDrapeGeo = makeSubdividedSheet(L.panelW, lowerH, 0.022 * S, {
    segX: 16, segY: 12, topWidthRatio: 0.68, bottomWidthRatio: 1.12,
    curveZ: 0.022 * S, pleatAmp: 0.036 * S, pleatCount: 5, centered: true
  });
  const hemTrimGeo = makeSubdividedSheet(L.panelW * 1.12, 0.044 * S, 0.028 * S, {
    segX: 16, segY: 3, topWidthRatio: 0.99, bottomWidthRatio: 1.01,
    pleatAmp: 0.036 * S, pleatCount: 5, centered: true
  });

  const tieHalfW = L.panelW * 0.34 + 0.012 * S;
  const tieHalfD = 0.048 * S;
  const tiePts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    tiePts.push([Math.cos(a) * tieHalfW, Math.sin(a * 2) * 0.004 * S, Math.sin(a) * tieHalfD]);
  }
  const tieCordGeo = makeTaperedTube(tiePts, 0.013 * S, 20, 8, { closed: true, profile: 'round' });
  const tieClaspGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S], [0.020 * S, -0.026 * S], [0.028 * S, 0], [0.020 * S, 0.026 * S], [0, 0.026 * S]
  ], 12));
  const tasselCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.018 * S, -0.008 * S], [0.024 * S, -0.036 * S], [0.014 * S, -0.052 * S], [0, -0.052 * S]
  ], 12));
  const tasselSkirtGeo = makeLatheProfile([
    [0, -0.048 * S], [0.016 * S, -0.048 * S], [0.030 * S, -0.115 * S], [0.034 * S, -0.178 * S], [0, -0.184 * S]
  ], 12);

  const ringCount = 5;
  const sideOffsets = [];

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pivotName = `curtain_${tag}_pivot`;
    const limitsX = sgn > 0 ? [0, L.slideStroke] : [-L.slideStroke, 0];

    const cPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.xClosed, L.rodY, L.rodZ], {
      role: 'curtain_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: limitsX },
      defaultOpenRatio: openAmount
    }));
    const cOff = makeOffsetGroup(cPivot, `curtain_${tag}_slide_offset`, {
      pos: [sgn * openAmount * L.slideStroke, 0, 0]
    });
    sideOffsets.push({ tag, node: cOff });

    // Grommet rings riding directly on curtain_rod
    for (let ri = 0; ri < ringCount; ri++) {
      const frac = ringCount > 1 ? ri / (ringCount - 1) - 0.5 : 0;
      const rx = frac * (L.panelW * 0.84);
      const ring = makeMesh(`curtain_${tag}_ring_${ri + 1}`, ringGeo, matBrass);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(rx, 0, 0);
      cOff.add(ring);
    }

    const header = makeMesh(`curtain_${tag}_header`, headerGeo, matFabric);
    header.position.set(0, -L.rRing - L.headerH * 0.32, 0);
    cOff.add(header);

    const upperLocalY = -upperH * 0.5 - 0.015 * S;
    const upperDrape = markNamedPart(makeMesh(`curtain_${tag}_upper`, upperDrapeGeo, matFabric));
    upperDrape.position.set(0, upperLocalY, 0.006 * S);
    cOff.add(upperDrape);

    const tieLocalY = L.tieY - L.rodY;
    const lowerLocalY = tieLocalY - lowerH * 0.5 + 0.018 * S;
    const lowerDrape = markNamedPart(makeMesh(`curtain_${tag}_lower`, lowerDrapeGeo, matFabric));
    lowerDrape.position.set(0, lowerLocalY, 0.008 * S);
    cOff.add(lowerDrape);

    const hemTrim = makeMesh(`curtain_${tag}_hem_trim`, hemTrimGeo, matTrim);
    hemTrim.position.set(0, -L.rodY + 0.024 * S, 0.010 * S);
    cOff.add(hemTrim);

    // Braided tieback cord, brass clasp & hanging silk tassel at pinched waist
    const tieCord = markNamedPart(makeMesh(`curtain_${tag}_tieback_cord`, tieCordGeo, matTrim));
    tieCord.position.set(0, tieLocalY, 0.010 * S);
    cOff.add(tieCord);

    const claspX = -sgn * (tieHalfW * 0.85);
    const tieClasp = makeMesh(`curtain_${tag}_tieback_clasp`, tieClaspGeo, matBrass);
    tieClasp.position.set(claspX, tieLocalY, tieHalfD * 0.72 + 0.010 * S);
    cOff.add(tieClasp);

    const tasselCap = makeMesh(`curtain_${tag}_tassel_cap`, tasselCapGeo, matBrass);
    tasselCap.position.set(claspX, tieLocalY - 0.018 * S, tieHalfD * 0.72 + 0.012 * S);
    const tasselSkirt = markNamedPart(makeMesh(`curtain_${tag}_tassel_skirt`, tasselSkirtGeo, matTrim));
    tasselSkirt.position.set(claspX, tieLocalY - 0.018 * S, tieHalfD * 0.72 + 0.012 * S);
    cOff.add(tasselCap, tasselSkirt);
  }

  ringGeo.dispose(); headerGeo.dispose(); upperDrapeGeo.dispose(); lowerDrapeGeo.dispose();
  hemTrimGeo.dispose(); tieCordGeo.dispose(); tieClaspGeo.dispose(); tasselCapGeo.dispose(); tasselSkirtGeo.dispose();

  // 5. Optional carved wooden valance pelmet, scalloped swag & embossed crest medallion
  if (hasValance) {
    const valW = L.totalW + 0.12 * S;
    const valY = L.rodY + 0.032 * S;
    const valZ = L.backZ + L.valanceD * 0.5 - 0.008 * S;

    const pelmetBox = markNamedPart(makeMesh(
      'valance_pelmet_box',
      makeRecessedPanel(valW, L.valanceH, L.valanceD, 0.030 * S, L.valanceD * 0.78, 0.010 * S, { upAxis: '-y' }),
      matWood
    ));
    pelmetBox.position.set(0, valY, valZ);
    animGroup.add(pelmetBox);

    const crownMesh = makeMesh(
      'valance_crown_molding',
      bakeConvexEdgeHighlight(makeRoundedBox(valW + 0.056 * S, 0.038 * S, L.valanceD + 0.044 * S, 0.012 * S, 2, L.smooth)),
      matWood
    );
    crownMesh.position.set(0, valY + L.valanceH * 0.5 + 0.014 * S, valZ + 0.008 * S);
    animGroup.add(crownMesh);

    const lipTrim = makeMesh(
      'valance_brass_inlay',
      bakeConvexEdgeHighlight(makeRoundedBox(valW + 0.012 * S, 0.018 * S, L.valanceD + 0.014 * S, 0.005 * S, 1, 2.5)),
      matBrass
    );
    lipTrim.position.set(0, valY - L.valanceH * 0.5 + 0.018 * S, valZ + 0.004 * S);
    animGroup.add(lipTrim);

    const swagW = valW - 0.06 * S;
    const swagPts = [];
    const scallopCount = 5;
    swagPts.push([-swagW * 0.5, 0.042 * S]);
    swagPts.push([swagW * 0.5, 0.042 * S]);
    const steps = scallopCount * 6;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const px = swagW * 0.5 - u * swagW;
      const wave = Math.abs(Math.sin(u * scallopCount * Math.PI));
      const py = -0.020 * S - wave * 0.055 * S;
      swagPts.push([px, py]);
    }
    const swagGeo = makeBeveledExtrude(swagPts, 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 });
    const swagMesh = markNamedPart(makeMesh('valance_fabric_swag', swagGeo, matFabric));
    swagMesh.position.set(0, valY - L.valanceH * 0.5 - 0.014 * S, valZ + L.valanceD * 0.5 - 0.014 * S);
    animGroup.add(swagMesh);
    swagGeo.dispose();

    const plaqueFrame = makeMesh(
      'valance_crest_plaque',
      bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.095 * S, 0.018 * S, 0.006 * S, 2, 2.4)),
      matBrass
    );
    plaqueFrame.position.set(0, valY + 0.008 * S, valZ + L.valanceD * 0.5 + 0.008 * S);
    animGroup.add(plaqueFrame);

    const matCrestDecal = makeCanvasDecal('mat_valance_crest_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#4B2E1A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6C26E';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, 24, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF2CC';
      ctx2d.font = 'bold 26px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ATELIER', w * 0.5, h * 0.5, w - 44);
    }, { width: 256, height: 112, roughness: 0.34, metalness: 0.22 });

    mountSurfaceDecal('valance_crest_decal', plaqueFrame, matCrestDecal, [0.185 * S, 0.072 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('window_sill', animGroup, [0, 0.42 * S, L.rodZ - 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.rodY, L.backZ - L.railD * 0.5], [0, Math.PI, 0], {
    provides: 'wall_mount',
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, hasValance ? L.valanceTopY : L.rodY + L.rRod, L.rodZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_curtain_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  for (const s of sideOffsets) {
    addAutoCollider(s.node, {
      name: `col_curtain_${s.tag}`,
      type: 'box',
      parentNode: s.node,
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