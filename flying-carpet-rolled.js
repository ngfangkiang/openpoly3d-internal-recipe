// Asset: flying_carpet_rolled | Pack: arabian_bazaar | OpenPoly3D V1.0 Recipe
// Sculpted rolled Arabian flying carpet with cinch straps, braided tassels, woven tapestry decals, optional carved cedar cradle, and arcane levitation seal.

export const meta = {
  id: 'flying_carpet_rolled',
  name: 'Rolled Flying Carpet',
  pack: 'arabian_bazaar',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bazaar_prop', 'customizable_colorway', 'night_glow_accent'],
  sceneTags: ['arabian', 'bazaar', 'carpet', 'flying_carpet', 'magic', 'rug', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front unfurled fringe edge for arcane dust VFX or small floor props',
    top_stack: 'Top crown of the rolled carpet for stacking scrolls, lamps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sultan_crimson',
      options: ['sultan_crimson', 'midnight_sapphire', 'oasis_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    carpetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasDisplayCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasArcaneSeal: {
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
      label: 'Sultan Crimson Carpet',
      values: { colorway: 'sultan_crimson', accentColor: '', carpetWidth: 0.95, hasDisplayCradle: true, hasArcaneSeal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Floor-Resting Travel Rug',
      values: { colorway: 'oasis_emerald', accentColor: '', carpetWidth: 0.75, hasDisplayCradle: false, hasArcaneSeal: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Vizier Tapestry',
      values: { colorway: 'sultan_crimson', accentColor: '#FFCA3A', carpetWidth: 1.25, hasDisplayCradle: true, hasArcaneSeal: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Enchanted Midnight Carpet',
      values: { colorway: 'midnight_sapphire', accentColor: '#00E5FF', carpetWidth: 1.00, hasDisplayCradle: true, hasArcaneSeal: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sealed Floor Runner',
      values: { colorway: 'midnight_sapphire', accentColor: '#FF9E2C', carpetWidth: 1.10, hasDisplayCradle: false, hasArcaneSeal: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arabian_brass_oil_lamp',
    'bazaar_spice_basket_cluster',
    'carved_sandstone_arch_stall',
    'ornate_bazaar_lantern_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSubdividedSheet, makeStrutBetween, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sultan_crimson', 'midnight_sapphire', 'oasis_emerald'], 'sultan_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const carpetWidth = clamp(options.carpetWidth, 0.75, 1.25, 0.95);
  const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
  const hasArcaneSeal = options.hasArcaneSeal !== undefined ? Boolean(options.hasArcaneSeal) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, carpetWidth, hasDisplayCradle, hasArcaneSeal, nightMode, scale: scaleVal
  });

  inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    sultan_crimson:    { wool: '#A82E3A', border: '#D4A24C', inner: '#6D1D28', leather: '#5A3620', wood: '#7E4E2B', brass: '#D8A648', tassel: '#E8BC52', gem: '#FF9E2C' },
    midnight_sapphire: { wool: '#27497D', border: '#DFB15B', inner: '#192E52', leather: '#4B3222', wood: '#6A4226', brass: '#D4A852', tassel: '#F0C764', gem: '#00E5FF' },
    oasis_emerald:     { wool: '#2B6E52', border: '#DFAF54', inner: '#1A4734', leather: '#5E3A24', wood: '#885630', brass: '#D6A246', tassel: '#ECC25A', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.sultan_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rollW = carpetWidth * S;
  const rCarpet = 0.165 * S;
  const cradleLiftY = hasDisplayCradle ? 0.125 * S : 0;
  const rollCenterY = rCarpet + cradleLiftY;
  const strapX = rollW * 0.27;
  const rStrap = rCarpet * 0.965;
  const lipLen = 0.24 * S;
  const lipFrontZ = rCarpet * 0.42 + lipLen;

  const L = strictLayout({
    S, rollW, rCarpet, cradleLiftY, rollCenterY, strapX, rStrap, lipLen, lipFrontZ,
    hasDisplayCradle, hasArcaneSeal
  });

  const matWool = makeMat('mat_carpet_wool', 'cloth_accent', {
    color: pal.wool, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBorder = makeMat('mat_carpet_border', 'secondary_trim', {
    color: pal.border, roughness: 0.64, metalness: 0.12, microKind: 'cloth_fold'
  });
  const matInner = makeMat('mat_carpet_inner', 'cloth_accent', {
    color: pal.inner, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTassel = makeMat('mat_carpet_tassel', 'secondary_trim', {
    color: pal.tassel, roughness: 0.72, metalness: 0.06, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_carpet_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matWood = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
  });
  const matBrass = makeMat('mat_carpet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matParchment = makeMat('mat_seal_parchment', 'cloth_accent', {
    color: '#EFE1C4', roughness: 0.82, metalness: 0.02
  });
  const matGem = makeMat('mat_arcane_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sultan_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_carpet_wool) matByName.mat_carpet_wool.color.set(p.wool);
    if (matByName.mat_carpet_border) matByName.mat_carpet_border.color.set(p.border);
    if (matByName.mat_carpet_inner) matByName.mat_carpet_inner.color.set(p.inner);
    if (matByName.mat_carpet_tassel) matByName.mat_carpet_tassel.color.set(p.tassel);
    if (matByName.mat_carpet_leather) matByName.mat_carpet_leather.color.set(p.leather);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.wood);
    if (matByName.mat_carpet_brass) matByName.mat_carpet_brass.color.set(p.brass);
    if (matByName.mat_arcane_gem) {
      matByName.mat_arcane_gem.color.set(gHex);
      setDayEmissive(matByName.mat_arcane_gem, gHex, 0.24);
      setNightEmissive(matByName.mat_arcane_gem, gHex, 1.45);
    }
  });

  const halfW = L.rollW * 0.5;
  const sX = L.strapX;
  const rC = L.rCarpet;
  const rPinch = rC * 0.935;
  const rFlare = rC * 1.025;
  const rollProfile = [
    [0, -halfW],
    [rFlare * 0.88, -halfW],
    [rFlare, -halfW + 0.022 * S],
    [rC * 1.01, -sX - 0.055 * S],
    [rPinch, -sX - 0.016 * S],
    [rPinch, -sX + 0.016 * S],
    [rC * 1.015, -sX + 0.065 * S],
    [rC * 1.03, 0],
    [rC * 1.015, sX - 0.065 * S],
    [rPinch, sX - 0.016 * S],
    [rPinch, sX + 0.016 * S],
    [rC * 1.01, sX + 0.055 * S],
    [rFlare, halfW - 0.022 * S],
    [rFlare * 0.88, halfW],
    [0, halfW]
  ];
  const rollGeo = makeLatheProfile(rollProfile, 28, null, 38);
  const carpetRoll = markNamedPart(makeMesh('carpet_roll_body', rollGeo, matWool));
  carpetRoll.rotation.z = -Math.PI * 0.5;
  carpetRoll.position.set(0, L.rollCenterY, 0);
  animGroup.add(carpetRoll);
  rollGeo.dispose();

  const endRingGeo = new THREE.TorusGeometry(rC * 0.84, 0.014 * S, 8, 22);
  const innerCoreGeo = makeLatheProfile([
    [0, -0.012 * S], [rC * 0.42, -0.012 * S], [rC * 0.46, 0.012 * S], [0, 0.012 * S]
  ], 18);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const endRing = makeMesh(`carpet_end_trim_${tag}`, endRingGeo, matBorder);
    endRing.rotation.y = Math.PI * 0.5;
    endRing.position.set(sgn * (halfW - 0.004 * S), L.rollCenterY, 0);
    animGroup.add(endRing);

    const coreCap = makeMesh(`carpet_end_core_${tag}`, innerCoreGeo, matInner);
    coreCap.rotation.z = -Math.PI * 0.5;
    coreCap.position.set(sgn * (halfW - 0.002 * S), L.rollCenterY, 0);
    animGroup.add(coreCap);
  }
  endRingGeo.dispose();
  innerCoreGeo.dispose();

  const matSpiralDecal = makeCanvasDecal('mat_carpet_spiral_end', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.46;
    ctx2d.fillStyle = pal.inner;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();
    for (let ring = 5; ring >= 1; ring--) {
      const rr = rMax * (ring / 5.2);
      ctx2d.strokeStyle = ring % 2 === 0 ? pal.border : pal.wool;
      ctx2d.lineWidth = w * 0.052;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#2B1519';
    ctx2d.lineWidth = w * 0.018;
    ctx2d.beginPath();
    for (let a = 0; a < Math.PI * 7.5; a += 0.14) {
      const t = a / (Math.PI * 7.5);
      const rad = rMax * 0.12 + t * rMax * 0.84;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (a === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.02, clipCircle: true });

  const capDia = rC * 1.72;
  mountSurfaceDecal('carpet_spiral_l', carpetRoll, matSpiralDecal, [capDia, capDia], {
    face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('carpet_spiral_r', carpetRoll, matSpiralDecal, [capDia, capDia], {
    face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const matTapestryDecal = makeCanvasDecal('mat_carpet_tapestry_motif', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.wool;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.border;
    ctx2d.lineWidth = 18;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = pal.tassel;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(42, 42, w - 84, h - 84);
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.inner, primaryColor: pal.border, accentColor: pal.tassel, transparentBg: true
    });
    for (let i = 0; i < 6; i++) {
      const dx = 76 + i * ((w - 152) / 5);
      for (const dy of [54, h - 54]) {
        ctx2d.fillStyle = pal.tassel;
        ctx2d.beginPath();
        ctx2d.moveTo(dx, dy - 10);
        ctx2d.lineTo(dx + 10, dy);
        ctx2d.lineTo(dx, dy + 10);
        ctx2d.lineTo(dx - 10, dy);
        ctx2d.closePath();
        ctx2d.fill();
      }
    }
  }, { width: 512, height: 256, roughness: 0.82, metalness: 0.06 });

  const motifW = L.rollW * 0.44;
  const motifH = rC * 0.86;
  mountSurfaceDecal('carpet_motif_front', carpetRoll, matTapestryDecal, [motifW, motifH], {
    face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('carpet_motif_back', carpetRoll, matTapestryDecal, [motifW, motifH], {
    face: '-z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
  });

  const lipGeo = makeSubdividedSheet(L.rollW * 0.96, L.lipLen, 0.022 * S, {
    segX: 12, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.98,
    curveZ: 0.036 * S, slopeZ: 0, pleatAmp: 0.004 * S, pleatCount: 4, centered: false
  });
  const lipMesh = markNamedPart(makeMesh('carpet_unfurled_lip', lipGeo, matWool));
  lipMesh.rotation.x = -Math.PI * 0.5;
  lipMesh.position.set(0, L.rollCenterY - rC * 0.86, rC * 0.36);
  animGroup.add(lipMesh);
  lipGeo.dispose();

  const lipTrimGeo = makeRoundedBox(L.rollW * 0.97, 0.026 * S, 0.042 * S, 0.008 * S, 2, 2.5);
  const lipTrim = makeMesh('carpet_lip_gold_border', lipTrimGeo, matBorder);
  lipTrim.position.set(0, L.rollCenterY - rC * 0.83 + 0.024 * S, L.lipFrontZ - 0.024 * S);
  animGroup.add(lipTrim);
  lipTrimGeo.dispose();

  const fringeGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0.006 * S], [0.009 * S, 0.038 * S], [0.004 * S, 0.055 * S], [0, 0.058 * S]
  ], 8);
  const fringeCount = 7;
  for (let i = 0; i < fringeCount; i++) {
    const frac = i / (fringeCount - 1);
    const fx = -L.rollW * 0.44 + frac * L.rollW * 0.88;
    const fringe = makeMesh(`carpet_front_fringe_${i + 1}`, fringeGeo, matTassel);
    fringe.rotation.x = Math.PI * 0.5 - 0.16;
    fringe.rotation.z = (rand() - 0.5) * 0.12;
    fringe.position.set(fx, L.rollCenterY - rC * 0.81 + 0.024 * S, L.lipFrontZ - 0.006 * S);
    animGroup.add(fringe);
  }
  fringeGeo.dispose();

  const strapPts = [];
  const strapSegs = 24;
  for (let i = 0; i < strapSegs; i++) {
    const ang = (i / strapSegs) * Math.PI * 2;
    strapPts.push([0, Math.sin(ang) * L.rStrap, Math.cos(ang) * L.rStrap]);
  }
  const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 28, 8, {
    closed: true, profile: 'strap', aspect: 2.6, normalHint: [1, 0, 0]
  });
  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, 0.032 * S], [0.034 * S, 0.032 * S], [0.034 * S, -0.032 * S], [-0.034 * S, -0.032 * S]],
    0.014 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1,
      holes: [[[-0.018 * S, 0.016 * S], [0.018 * S, 0.016 * S], [0.018 * S, -0.016 * S], [-0.018 * S, -0.016 * S]]]
    }
  ));
  const pinGeo = makeRoundedBox(0.008 * S, 0.036 * S, 0.010 * S, 0.002 * S, 1, 2.8);
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.8));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * L.strapX;
    const strap = markNamedPart(makeMesh(`binding_strap_${tag}`, strapGeo, matLeather));
    strap.position.set(sx, L.rollCenterY, 0);
    animGroup.add(strap);

    const buckleAng = 0.58;
    const bY = L.rollCenterY + Math.sin(buckleAng) * (L.rStrap + 0.010 * S);
    const bZ = Math.cos(buckleAng) * (L.rStrap + 0.010 * S);
    const buckle = markNamedPart(makeMesh(`strap_buckle_${tag}`, buckleGeo, matBrass));
    buckle.position.set(sx, bY, bZ);
    buckle.rotation.x = -buckleAng;
    animGroup.add(buckle);

    const pin = makeMesh(`strap_buckle_pin_${tag}`, pinGeo, matBrass);
    pin.position.set(sx, bY, bZ + 0.004 * S);
    pin.rotation.x = -buckleAng;
    animGroup.add(pin);

    for (const rAng of [-0.32, 2.55]) {
      const rv = makeMesh(`strap_rivet_${tag}_${rAng > 0 ? 'b' : 'f'}`, rivetGeo, matBrass);
      rv.position.set(sx, L.rollCenterY + Math.sin(rAng) * (L.rStrap + 0.012 * S), Math.cos(rAng) * (L.rStrap + 0.012 * S));
      animGroup.add(rv);
    }

    const keeper = makeMesh(`handle_anchor_${tag}`, keeperGeo, matBrass);
    keeper.position.set(sx, L.rollCenterY + L.rStrap + 0.008 * S, 0);
    animGroup.add(keeper);

    const dRing = makeMesh(`handle_dring_${tag}`, new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14), matBrass);
    dRing.position.set(sx - sgn * 0.028 * S, L.rollCenterY + L.rStrap + 0.024 * S, 0);
    dRing.rotation.y = Math.PI * 0.5;
    animGroup.add(dRing);
  }
  strapGeo.dispose();
  buckleGeo.dispose();
  pinGeo.dispose();
  rivetGeo.dispose();
  keeperGeo.dispose();

  const handleY0 = L.rollCenterY + L.rStrap + 0.022 * S;
  const handleArchH = 0.095 * S;
  const handlePts = [
    [-L.strapX + 0.022 * S, handleY0, 0],
    [-L.strapX * 0.55, handleY0 + handleArchH * 0.82, 0],
    [0, handleY0 + handleArchH, 0],
    [L.strapX * 0.55, handleY0 + handleArchH * 0.82, 0],
    [L.strapX - 0.022 * S, handleY0, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 20, 8, {
    profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1]
  });
  const handleMesh = markNamedPart(makeMesh('carpet_carry_handle', handleGeo, matLeather));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const handleGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapX * 0.65, 0.030 * S, 0.036 * S, 0.010 * S, 2, 2.4));
  const handleGrip = makeMesh('carpet_handle_grip', handleGripGeo, matLeather);
  handleGrip.position.set(0, handleY0 + handleArchH, 0);
  animGroup.add(handleGrip);
  handleGripGeo.dispose();

  const tasselCapGeo = makeLatheProfile([
    [0, 0.030 * S], [0.014 * S, 0.026 * S], [0.022 * S, 0.006 * S], [0.018 * S, 0], [0, 0]
  ], 12);
  const tasselSkirtGeo = makeLatheProfile([
    [0, -0.088 * S], [0.026 * S, -0.086 * S], [0.021 * S, -0.032 * S], [0.015 * S, 0.004 * S], [0, 0.004 * S]
  ], 12);

  for (const sgnX of [-1, 1]) {
    for (const sgnZ of [-1, 1]) {
      const tTag = `${sgnX > 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'b'}`;
      const ax = sgnX * (halfW - 0.012 * S);
      const ay = L.rollCenterY - 0.028 * S;
      const az = sgnZ * (rC * 0.78);
      const tx = sgnX * (halfW + 0.044 * S);
      const ty = Math.max(0.095 * S, L.rollCenterY - 0.088 * S);
      const tz = sgnZ * (rC * 0.84);

      makeStrutBetween(`tassel_cord_${tTag}`, [ax, ay, az], [tx, ty + 0.026 * S, tz], 0.006 * S, matBorder, {
        parent: animGroup, embed: 0.008 * S, radialSeg: 6
      });

      const cap = makeMesh(`tassel_cap_${tTag}`, tasselCapGeo, matBrass);
      cap.position.set(tx, ty, tz);
      cap.rotation.z = sgnX * -0.10 + (rand() - 0.5) * 0.06;
      animGroup.add(cap);

      const skirt = markNamedPart(makeMesh(`tassel_skirt_${tTag}`, tasselSkirtGeo, matTassel));
      skirt.position.set(tx, ty + 0.002 * S, tz);
      skirt.rotation.z = sgnX * -0.10 + (rand() - 0.5) * 0.06;
      animGroup.add(skirt);
    }
  }
  tasselCapGeo.dispose();
  tasselSkirtGeo.dispose();

  if (L.hasDisplayCradle) {
    const legHalfD = rC * 1.24;
    const saddleY = L.rollCenterY - rC * 0.86;
    const saddleRimY = L.rollCenterY - rC * 0.14;
    const cradlePts = [
      [-legHalfD, 0.016 * S],
      [-legHalfD * 0.92, saddleRimY],
      [-rC * 0.82, saddleRimY],
      [-rC * 0.45, saddleY + 0.018 * S],
      [0, saddleY],
      [rC * 0.45, saddleY + 0.018 * S],
      [rC * 0.82, saddleRimY],
      [legHalfD * 0.92, saddleRimY],
      [legHalfD, 0.016 * S],
      [legHalfD * 0.65, 0.016 * S],
      [legHalfD * 0.36, 0.068 * S],
      [0, 0.084 * S],
      [-legHalfD * 0.36, 0.068 * S],
      [-legHalfD * 0.65, 0.016 * S]
    ];
    const cradleLegGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.048 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.022 * S, 0.068 * S, 0.006 * S, 1, 2.8));
    const cradleX = L.rollW * 0.34;

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const cx = sgn * cradleX;
      const leg = markNamedPart(makeMesh(`cradle_leg_${tag}`, cradleLegGeo, matWood));
      leg.position.set(cx, 0, 0);
      animGroup.add(leg);

      for (const fz of [-legHalfD * 0.82, legHalfD * 0.82]) {
        const ft = makeMesh(`cradle_foot_${tag}_${fz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
        ft.position.set(cx, 0.011 * S, fz);
        animGroup.add(ft);
      }
    }
    cradleLegGeo.dispose();
    footGeo.dispose();

    for (const sz of [-legHalfD * 0.68, legHalfD * 0.68]) {
      makeStrutBetween(`cradle_stretcher_${sz > 0 ? 'f' : 'b'}`, [-cradleX, 0.068 * S, sz], [cradleX, 0.068 * S, sz], 0.016 * S, matWood, {
        parent: animGroup, embed: 0.016 * S, radialSeg: 10
      });
    }
  }

  if (L.hasArcaneSeal) {
    const sealX = L.strapX + 0.056 * S;
    const sealTopY = L.rollCenterY + 0.065 * S;
    const sealZ = L.rStrap + 0.028 * S;
    const gemY = sealTopY - 0.072 * S;

    makeStrutBetween('arcane_seal_cord', [L.strapX + 0.018 * S, L.rollCenterY + 0.095 * S, L.rStrap + 0.012 * S], [sealX, gemY + 0.032 * S, sealZ], 0.005 * S, matBrass, {
      parent: animGroup, embed: 0.008 * S, radialSeg: 6
    });

    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.044 * S], [0.036 * S, 0.016 * S], [0.028 * S, -0.036 * S], [0, -0.052 * S], [-0.028 * S, -0.036 * S], [-0.036 * S, 0.016 * S]],
      0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const bezel = markNamedPart(makeMesh('arcane_seal_bezel', bezelGeo, matBrass));
    bezel.position.set(sealX, gemY, sealZ);
    bezel.rotation.set(-0.22, 0.16, -0.14);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    const gem = markNamedPart(makeMesh('arcane_seal_gem', gemGeo, matGem, false));
    gem.position.set(sealX + 0.002 * S, gemY, sealZ + 0.012 * S);
    gem.scale.set(0.92, 1.25, 0.65);
    gem.rotation.set(-0.22, 0.16, -0.14);
    animGroup.add(gem);
    gemGeo.dispose();

    const scrollGeo = makeLatheProfile([
      [0, -0.075 * S], [0.016 * S, -0.075 * S], [0.015 * S, 0.075 * S], [0, 0.075 * S]
    ], 12);
    const scrollMesh = markNamedPart(makeMesh('bazaar_charm_scroll', scrollGeo, matParchment));
    scrollMesh.rotation.set(0.18, 0.25, -Math.PI * 0.5 + 0.22);
    scrollMesh.position.set(-L.strapX - 0.032 * S, L.rollCenterY + rC * 0.58, L.rStrap * 0.84);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    for (const sgn of [-1, 1]) {
      const stud = makeMesh(`strap_rune_stud_${sgn > 0 ? 'l' : 'r'}`, studGeo, matGem, false);
      stud.position.set(sgn * L.strapX, L.rollCenterY + L.rStrap + 0.020 * S, 0);
      animGroup.add(stud);
    }
    studGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, 0.01 * S, L.lipFrontZ + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.rollCenterY + L.rCarpet + 0.11 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_flying_carpet_rolled',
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