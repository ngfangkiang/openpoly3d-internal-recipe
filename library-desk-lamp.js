// Asset: library_desk_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Classic cased-glass banker's library desk lamp with articulated shade hinge, toggle switch, and optional pen tray & pull chain.

export const meta = {
  id: 'library_desk_lamp',
  name: 'Library Desk Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'light_source', 'adjustable_shade', 'toggle_switch', 'customizable_colorway'],
  sceneTags: ['library', 'lamp', 'desk', 'banker', 'lighting', 'study', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front desk tray zone for small stationery or tabletop pickups',
    vfx_emitter: 'Centered on the Edison bulb filament for warm light motes or glow VFX',
    top_stack: 'Top brass crest of the tilting lamp shade'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_brass',
      options: ['emerald_brass', 'amber_bronze', 'cobalt_nickel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.56,
      step: 0.02
    },
    hasPenTrayAndPullChain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    shadeTilt: {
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
      min: 0.75,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Emerald Banker Lamp',
      values: { colorway: 'emerald_brass', accentColor: '', lampHeight: 0.44, hasPenTrayAndPullChain: true, shadeTilt: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cobalt Study Lamp',
      values: { colorway: 'cobalt_nickel', accentColor: '', lampHeight: 0.36, hasPenTrayAndPullChain: false, shadeTilt: 0.10, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Amber Reading Lamp',
      values: { colorway: 'amber_bronze', accentColor: '', lampHeight: 0.56, hasPenTrayAndPullChain: true, shadeTilt: 0.55, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Library Glow',
      values: { colorway: 'emerald_brass', accentColor: '#FFB347', lampHeight: 0.46, hasPenTrayAndPullChain: true, shadeTilt: 0.35, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'High-Tilt Archival Lamp',
      values: { colorway: 'amber_bronze', accentColor: '#FF9E2C', lampHeight: 0.50, hasPenTrayAndPullChain: false, shadeTilt: 0.85, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'antique_brass_globe',
    'leather_bound_book_stack',
    'vintage_inkwell_quill',
    'library_reading_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_brass', 'amber_bronze', 'cobalt_nickel'], 'emerald_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.36, 0.56, 0.44);
  const hasPenTrayAndPullChain = options.hasPenTrayAndPullChain !== undefined ? Boolean(options.hasPenTrayAndPullChain) : true;
  const shadeTilt = clamp(options.shadeTilt, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, hasPenTrayAndPullChain, shadeTilt, nightMode, scale: scaleVal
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
    emerald_brass: {
      wood: '#6E4726',
      felt: '#264A36',
      metal: '#D4A24C',
      darkMetal: '#4A3C2C',
      shade: '#1F7A4C',
      shadeGlow: '#39B873',
      liner: '#FFF4DC',
      bulb: '#FFB84D',
      cord: '#3D3026',
      pen: '#233B2E'
    },
    amber_bronze: {
      wood: '#56321C',
      felt: '#4E2424',
      metal: '#B88446',
      darkMetal: '#3B2D24',
      shade: '#C87324',
      shadeGlow: '#FF9E2C',
      liner: '#FFF1D6',
      bulb: '#FFA83B',
      cord: '#2F2520',
      pen: '#4F241C'
    },
    cobalt_nickel: {
      wood: '#4E545E',
      felt: '#23324A',
      metal: '#B8C4D0',
      darkMetal: '#3A414A',
      shade: '#2659A8',
      shadeGlow: '#4C90F0',
      liner: '#F2F6FC',
      bulb: '#FFE1A8',
      cord: '#2B3038',
      pen: '#1F2F4A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_brass;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const feltH = 0.008 * S;
  const plinthW = 0.24 * S;
  const plinthH = 0.030 * S;
  const plinthD = 0.18 * S;
  const deckW = 0.205 * S;
  const deckH = 0.022 * S;
  const deckD = 0.148 * S;
  const deckTopY = feltH + plinthH + deckH;
  const colZ = -0.026 * S;
  const shadeW = 0.255 * S;
  const shadeR = 0.068 * S;
  const shadeThick = 0.008 * S;
  const shadePivotY = totalH - shadeR - 0.018 * S;
  const shadePivotZ = 0.026 * S;
  const yokeHalfW = shadeW * 0.5 + 0.015 * S;
  const yokeHubY = shadePivotY - 0.048 * S;
  const yokeHubZ = -0.014 * S;
  const switchX = -0.068 * S;
  const switchZ = 0.036 * S;
  const rStem = 0.011 * S;
  const rCord = 0.0045 * S;
  const rFoot = 0.014 * S;
  const rKnob = 0.013 * S;
  const rBulb = 0.024 * S;
  const rBead = 0.0042 * S;
  const rPen = 0.0055 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, feltH, plinthW, plinthH, plinthD,
    deckW, deckH, deckD, deckTopY, colZ,
    shadeW, shadeR, shadeThick, shadePivotY, shadePivotZ,
    yokeHalfW, yokeHubY, yokeHubZ, switchX, switchZ,
    rStem, rCord, rFoot, rKnob, rBulb, rBead, rPen, smooth
  });

  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matFelt = makeMat('mat_lamp_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_lamp_dark_metal', 'secondary_trim', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matShadeGlass = makeMat('mat_lamp_shade_glass', 'glass_clear', {
    color: pal.shade, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.86, depthWrite: false, side: THREE.FrontSide,
    emissive: pal.shadeGlow, emissiveIntensity: nightMode ? 0.42 : 0.0,
    dayEmissive: pal.shadeGlow, dayEmissiveIntensity: 0.0,
    nightEmissive: pal.shadeGlow, nightEmissiveIntensity: 0.42
  });
  const matShadeLiner = makeMat('mat_lamp_shade_liner', 'primary_surface', {
    color: pal.liner, roughness: 0.44, metalness: 0.03,
    emissive: bulbHex, emissiveIntensity: nightMode ? 0.55 : 0.0,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.0,
    nightEmissive: bulbHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const matBulbCore = makeMat('mat_lamp_bulb_core', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matCord = makeMat('mat_lamp_cord', 'secondary_trim', {
    color: pal.cord, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matPen = makeMat('mat_lamp_pen', 'primary_surface', {
    color: pal.pen, roughness: 0.34, metalness: 0.14
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_brass;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_felt) matByName.mat_lamp_felt.color.set(p.felt);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.metal);
    if (matByName.mat_lamp_dark_metal) matByName.mat_lamp_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_pen) matByName.mat_lamp_pen.color.set(p.pen);
    if (matByName.mat_lamp_shade_glass) {
      matByName.mat_lamp_shade_glass.color.set(p.shade);
      setDayEmissive(matByName.mat_lamp_shade_glass, p.shadeGlow, 0.0);
      setNightEmissive(matByName.mat_lamp_shade_glass, p.shadeGlow, 0.42);
    }
    if (matByName.mat_lamp_shade_liner) {
      matByName.mat_lamp_shade_liner.color.set(p.liner);
      setDayEmissive(matByName.mat_lamp_shade_liner, bHex, 0.0);
      setNightEmissive(matByName.mat_lamp_shade_liner, bHex, 0.55);
    }
    if (matByName.mat_lamp_bulb_core) {
      matByName.mat_lamp_bulb_core.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_bulb_core, bHex, 0.22);
      setNightEmissive(matByName.mat_lamp_bulb_core, bHex, 1.65);
    }
  });

  // 1. Stepped Plinth Base & Felt Pad
  const feltGeo = makeRoundedBox(L.plinthW - 0.012 * S, L.feltH, L.plinthD - 0.012 * S, 0.004 * S, 1, L.smooth);
  const feltMesh = makeMesh('lamp_felt_pad', feltGeo, matFelt);
  feltMesh.position.set(0, L.feltH * 0.5, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.010 * S, 2, L.smooth, 0.94);
  const plinthMesh = markNamedPart(makeMesh('lamp_wood_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.feltH + L.plinthH * 0.5 - 0.002 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.008 * S, 2, L.smooth, 0.96));
  const deckMesh = markNamedPart(makeMesh('lamp_brass_deck', deckGeo, matBrass));
  deckMesh.position.set(0, L.feltH + L.plinthH + L.deckH * 0.5 - 0.004 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Four turned brass bun feet tucked under plinth corners
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.72, 0],
    [L.rFoot, L.feltH * 0.65],
    [L.rFoot * 0.85, L.feltH * 1.45],
    [0, L.feltH * 1.45]
  ], lodSeg(10, 6)));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`lamp_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkMetal);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.022 * S), 0, sz * (L.plinthD * 0.5 - 0.022 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Engraved Maker's Plaque on front plinth face
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.020 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const plaqueFrame = makeMesh('lamp_plaque_frame', plaqueFrameGeo, matBrass);
  plaqueFrame.position.set(0, L.feltH + L.plinthH * 0.48, L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#382914';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5D27A';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EX LIBRIS 1924', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('lamp_makers_plaque', plaqueFrame, matPlaqueDecal, [0.078 * S, 0.015 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Back-3/4 Detail: Rear Brass Cord Grommet & Braided Textile Power Cord
  const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.006 * S],
    [0.0085 * S, 0.010 * S],
    [0.0075 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(10, 6)));
  const grommet = makeMesh('lamp_rear_grommet', grommetGeo, matDarkMetal);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0, L.feltH + L.plinthH * 0.52, -L.plinthD * 0.5 + 0.006 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordPts = [
    [0, L.feltH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.012 * S],
    [0.004 * S, L.feltH + 0.014 * S, -L.plinthD * 0.5 - 0.036 * S],
    [0.026 * S, L.rCord + 0.002 * S, -L.plinthD * 0.5 - 0.056 * S],
    [0.068 * S, L.rCord + 0.002 * S, -L.plinthD * 0.5 - 0.044 * S],
    [0.095 * S, L.rCord + 0.002 * S, -L.plinthD * 0.5 - 0.012 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, lodSeg(16, 10), lodSeg(8, 6), { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('lamp_braided_cord', cordGeo, matCord));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 2. Toggle Power Switch (hinge_mechanism mandatory lever_pivot)
  const switchPlateGeo = makeRecessedPanel(0.038 * S, 0.010 * S, 0.046 * S, 0.006 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' });
  const switchPlate = makeMesh('lamp_switch_plate', switchPlateGeo, matDarkMetal);
  switchPlate.position.set(L.switchX, L.deckTopY - 0.001 * S, L.switchZ);
  animGroup.add(switchPlate);
  switchPlateGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.switchX, L.deckTopY + 0.002 * S, L.switchZ], {
    role: 'power_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [nightMode ? 0.36 : -0.36, 0, 0] });
  const leverBatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.003 * S],
    [0.0045 * S, -0.003 * S],
    [0.0032 * S, 0.008 * S],
    [0.0062 * S, 0.022 * S],
    [0.0042 * S, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(10, 6)));
  const leverBat = markNamedPart(makeMesh('lamp_toggle_lever', leverBatGeo, matBrass));
  leverOffset.add(leverBat);
  leverBatGeo.dispose();

  const indicatorGem = makeMesh('lamp_power_indicator', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0))), matBulbCore, false);
  indicatorGem.position.set(L.switchX, L.deckTopY + 0.005 * S, L.switchZ - 0.030 * S);
  animGroup.add(indicatorGem);

  // 3. Optional Structure: Recessed Pen Tray & Fountain Pen
  if (hasPenTrayAndPullChain) {
    const trayGeo = makeRecessedPanel(0.118 * S, 0.011 * S, 0.034 * S, 0.007 * S, 0.007 * S, 0.0025 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('lamp_pen_tray', trayGeo, matDarkMetal));
    trayMesh.position.set(0.026 * S, L.deckTopY - 0.001 * S, 0.044 * S);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayFeltGeo = makeRoundedBox(0.100 * S, 0.003 * S, 0.018 * S, 0.001 * S, 1, 2.2);
    const trayFelt = makeMesh('lamp_pen_tray_felt', trayFeltGeo, matFelt);
    trayFelt.position.set(0.026 * S, L.deckTopY - 0.0015 * S, 0.044 * S);
    animGroup.add(trayFelt);
    trayFeltGeo.dispose();

    const penBarrelGeo = makeLatheProfile([
      [0, -0.046 * S],
      [L.rPen * 0.55, -0.044 * S],
      [L.rPen, -0.028 * S],
      [L.rPen * 1.05, 0.014 * S],
      [L.rPen * 0.78, 0.032 * S],
      [0, 0.034 * S]
    ], lodSeg(10, 6));
    const penBarrel = markNamedPart(makeMesh('lamp_fountain_pen', penBarrelGeo, matPen));
    penBarrel.rotation.z = -Math.PI * 0.5;
    penBarrel.rotation.y = (rand() - 0.5) * 0.06;
    penBarrel.position.set(0.022 * S, L.deckTopY + L.rPen + 0.001 * S, 0.044 * S);
    animGroup.add(penBarrel);
    penBarrelGeo.dispose();

    const penNibGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPen * 0.72, 0],
      [L.rPen * 0.48, 0.010 * S],
      [0, 0.018 * S]
    ], lodSeg(8, 6)));
    const penNib = makeMesh('lamp_fountain_pen_nib', penNibGeo, matBrass);
    penNib.rotation.z = -Math.PI * 0.5;
    penNib.position.set(0.055 * S, L.deckTopY + L.rPen + 0.001 * S, 0.044 * S);
    animGroup.add(penNib);
    penNibGeo.dispose();
  }

  // 4. Turned Baluster Column, Swan-Neck Stem & Yoke Arms
  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.036 * S, 0.010 * S],
    [0.024 * S, 0.018 * S],
    [0.028 * S, 0.028 * S],
    [0.018 * S, 0.044 * S],
    [0.022 * S, 0.056 * S],
    [L.rStem * 1.15, 0.068 * S],
    [0, 0.068 * S]
  ], lodSeg(16, 10)));
  const colMesh = markNamedPart(makeMesh('lamp_column_pedestal', colGeo, matBrass));
  colMesh.position.set(0, L.deckTopY - 0.006 * S, L.colZ);
  animGroup.add(colMesh);
  colGeo.dispose();

  const stemStartY = L.deckTopY + 0.052 * S;
  const stemMidY = stemStartY + (L.yokeHubY - stemStartY) * 0.52;
  const stemPts = [
    [0, stemStartY, L.colZ],
    [0, stemMidY, L.colZ - 0.026 * S],
    [0, L.yokeHubY - 0.018 * S, L.yokeHubZ - 0.010 * S],
    [0, L.yokeHubY + 0.004 * S, L.yokeHubZ]
  ];
  const stemGeo = makeTaperedTube(stemPts, [L.rStem * 1.08, L.rStem, L.rStem * 0.94, L.rStem * 0.90], lodSeg(18, 10), lodSeg(12, 8), { capEnds: true });
  const stemMesh = markNamedPart(makeMesh('lamp_swan_neck_stem', stemGeo, matBrass));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const midRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [L.rStem * 1.45, -0.010 * S],
    [L.rStem * 1.72, 0],
    [L.rStem * 1.45, 0.010 * S],
    [0, 0.012 * S]
  ], lodSeg(14, 8)));
  const midRing = makeMesh('lamp_stem_collar', midRingGeo, matDarkMetal);
  midRing.position.set(0, stemMidY, L.colZ - 0.022 * S);
  animGroup.add(midRing);
  midRingGeo.dispose();

  const yokeHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.032 * S, 0.008 * S, 2, 2.4));
  const yokeHub = markNamedPart(makeMesh('lamp_yoke_hub', yokeHubGeo, matDarkMetal));
  yokeHub.position.set(0, L.yokeHubY, L.yokeHubZ);
  animGroup.add(yokeHub);
  yokeHubGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.72, 0],
    [L.rKnob * 0.72, 0.008 * S],
    [L.rKnob, 0.010 * S],
    [L.rKnob, 0.018 * S],
    [L.rKnob * 0.65, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(12, 8)));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * 0.010 * S, L.yokeHubY, L.yokeHubZ],
      [sx * (L.yokeHalfW * 0.68), L.yokeHubY + 0.008 * S, L.yokeHubZ + 0.014 * S],
      [sx * L.yokeHalfW, L.yokeHubY + 0.022 * S, L.shadePivotZ - 0.004 * S],
      [sx * L.yokeHalfW, L.shadePivotY, L.shadePivotZ]
    ];
    const armGeo = makeTaperedTube(armPts, 0.0068 * S, lodSeg(14, 8), lodSeg(8, 6), { capEnds: true });
    const armMesh = markNamedPart(makeMesh(`lamp_yoke_arm_${tag}`, armGeo, matBrass));
    animGroup.add(armMesh);
    armGeo.dispose();

    const knob = makeMesh(`lamp_knuckle_screw_${tag}`, knobGeo, matDarkMetal);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (L.yokeHalfW - 0.002 * S), L.shadePivotY, L.shadePivotZ);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  // 5. Articulated Cased-Glass Banker's Shade (Zeroed Rest Pose via shade_pivot + shade_tilt_offset)
  const shadePivot = markNamedPart(mountPivotAtLocal('shade_pivot', animGroup, [0, L.shadePivotY, L.shadePivotZ], {
    role: 'shade_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 55] },
    defaultOpenRatio: shadeTilt
  }));
  const tiltRad = -0.22 + shadeTilt * 0.88;
  const shadeOffset = makeOffsetGroup(shadePivot, 'shade_tilt_offset', { rot: [tiltRad, 0, 0] });

  // Build hollow crescent-arch cross-section for outer glass hood (u -> +Z, v -> +Y via axis: 'x')
  const buildHoodShell2D = (rOut, rIn, startDeg, endDeg, segs) => {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const a = THREE.MathUtils.degToRad(startDeg + (endDeg - startDeg) * (i / segs));
      pts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
    }
    for (let i = segs; i >= 0; i--) {
      const a = THREE.MathUtils.degToRad(startDeg + (endDeg - startDeg) * (i / segs));
      pts.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
    }
    return pts;
  };

  const arcSegs = lodSeg(18, 10);
  const outerGlassPts = buildHoodShell2D(L.shadeR, L.shadeR - L.shadeThick, -16, 196, arcSegs);
  const shadeGlassGeo = makeBeveledExtrude(outerGlassPts, L.shadeW, 0.003 * S, {
    axis: 'x', bevelSegments: 2, smoothBevel: true
  });
  const shadeGlass = markNamedPart(makeMesh('lamp_glass_shade', shadeGlassGeo, matShadeGlass));
  shadeOffset.add(shadeGlass);
  shadeGlassGeo.dispose();

  // Inner warm-opal reflective liner inset cleanly from outer glass (zero Z-fighting)
  const linerOuterR = L.shadeR - L.shadeThick - 0.003 * S;
  const linerInnerR = linerOuterR - 0.0045 * S;
  const linerPts = buildHoodShell2D(linerOuterR, linerInnerR, -12, 192, arcSegs);
  const linerGeo = makeBeveledExtrude(linerPts, L.shadeW - 0.012 * S, 0.0015 * S, {
    axis: 'x', bevelSegments: 1
  });
  const linerMesh = markNamedPart(makeMesh('lamp_shade_liner', linerGeo, matShadeLiner));
  shadeOffset.add(linerMesh);
  linerGeo.dispose();

  // Sculpted brass end-plates & top-down crest spine
  const endCapPts = buildHoodShell2D(L.shadeR + 0.003 * S, L.shadeR - 0.014 * S, -18, 198, arcSegs);
  const endCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(endCapPts, 0.010 * S, 0.002 * S, {
    axis: 'x', bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`lamp_shade_endcap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
    cap.position.set(sx * (L.shadeW * 0.5 + 0.002 * S), 0, 0);
    shadeOffset.add(cap);
  }
  endCapGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shadeW + 0.008 * S, 0.010 * S, 0.018 * S, 0.0035 * S, 2, 2.5));
  const crestMesh = markNamedPart(makeMesh('lamp_shade_crest', crestGeo, matBrass));
  crestMesh.position.set(0, L.shadeR + 0.003 * S, 0);
  shadeOffset.add(crestMesh);
  crestGeo.dispose();

  // Internal Brass Bulb Socket & Edison Filament Core
  const socketHolderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.017 * S, 0.012 * S],
    [0.014 * S, 0.024 * S],
    [0.016 * S, 0.030 * S],
    [0, 0.030 * S]
  ], lodSeg(12, 8)));
  const socketHolder = makeMesh('lamp_bulb_socket', socketHolderGeo, matBrass);
  socketHolder.position.set(0, L.shadeR - 0.036 * S, 0);
  shadeOffset.add(socketHolder);
  socketHolderGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shadeOffset, [0, L.shadeR - 0.056 * S, 0.004 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const bulbGeo = makeLatheProfile([
    [0, 0.022 * S],
    [0.012 * S, 0.022 * S],
    [0.016 * S, 0.010 * S],
    [L.rBulb, -0.004 * S],
    [L.rBulb * 0.88, -0.018 * S],
    [L.rBulb * 0.42, -0.027 * S],
    [0, -0.030 * S]
  ], lodSeg(14, 8));
  const bulbMesh = markNamedPart(makeMesh('lamp_edison_bulb', bulbGeo, matBulbCore, false));
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  // 6. Optional Structure: Beaded Brass Pull-Chain & Acorn Finial
  if (hasPenTrayAndPullChain) {
    const chainX = -0.044 * S;
    const chainTopY = L.shadeR - 0.026 * S;
    const chainLen = 0.125 * S;
    const chainBotY = chainTopY - chainLen;

    makeStrutBetween(
      'lamp_pull_chain_wire',
      [chainX, chainTopY, 0.006 * S],
      [chainX, chainBotY + 0.016 * S, 0.006 * S],
      0.0018 * S,
      matBrass,
      { embed: 0.004 * S, radialSeg: 6, parent: shadeOffset }
    );

    const beadGeo = new THREE.SphereGeometry(L.rBead, 8, 6);
    for (let i = 0; i < 5; i++) {
      const by = chainTopY - (0.018 + i * 0.019) * S;
      const bead = makeMesh(`lamp_pull_bead_${i + 1}`, beadGeo, matBrass);
      bead.position.set(chainX, by, 0.006 * S);
      shadeOffset.add(bead);
    }
    beadGeo.dispose();

    const acornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.004 * S, 0.004 * S],
      [0.0085 * S, 0.012 * S],
      [0.0095 * S, 0.020 * S],
      [0.0065 * S, 0.026 * S],
      [0, 0.028 * S]
    ], lodSeg(10, 6)));
    const acorn = markNamedPart(makeMesh('lamp_pull_finial', acornGeo, matDarkMetal));
    acorn.position.set(chainX, chainBotY - 0.010 * S, 0.006 * S);
    shadeOffset.add(acorn);
    acornGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0.026 * S, L.deckTopY + 0.004 * S, 0.044 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_emitter', corePivot, [0, -0.006 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', shadeOffset, [0, L.shadeR + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, deckMesh], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shadeGlass, {
    name: 'col_lamp_shade',
    type: 'box',
    parentNode: shadePivot,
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