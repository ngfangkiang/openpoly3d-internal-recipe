// Asset: ancient_sundial_puzzle | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Concentric Solar Puzzle Mechanism

export const meta = {
  id: 'ancient_sundial_puzzle',
  name: 'Ancient Sundial Puzzle',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotatable_puzzle_dial', 'trigger_mechanism', 'customizable_colorway'],
  sceneTags: ['ancient', 'sundial', 'puzzle', 'ruins', 'temple', 'trigger', 'mechanism', 'arcane'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the sundial gnomon for solar beam or status signifiers',
    slot_1: 'Front stone offering ledge for puzzle keystones or relic pickups',
    vfx_origin: 'Center of the gnomon solar crystal aperture for activation beam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunlit_sandstone',
      options: ['sunlit_sandstone', 'mossy_basalt', 'gilded_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.25,
      step: 0.05
    },
    hasObeliskPillars: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    puzzleSolved: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Sunlit Temple Sundial',
      values: {
        colorway: 'sunlit_sandstone',
        accentColor: '',
        pedestalHeight: 0.96,
        hasObeliskPillars: true,
        puzzleSolved: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Ruins Dial',
      values: {
        colorway: 'mossy_basalt',
        accentColor: '',
        pedestalHeight: 0.72,
        hasObeliskPillars: false,
        puzzleSolved: 0.2,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Obsidian Astrolabe',
      values: {
        colorway: 'gilded_obsidian',
        accentColor: '',
        pedestalHeight: 1.25,
        hasObeliskPillars: true,
        puzzleSolved: 1.0,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Awakened Solstice Seal',
      values: {
        colorway: 'gilded_obsidian',
        accentColor: '#00E5FF',
        pedestalHeight: 1.05,
        hasObeliskPillars: true,
        puzzleSolved: 1.0,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Tall Bare Pedestal Dial',
      values: {
        colorway: 'mossy_basalt',
        accentColor: '#FF9E2C',
        pedestalHeight: 1.15,
        hasObeliskPillars: false,
        puzzleSolved: 0.5,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'ancient_stone_pressure_plate',
    'temple_mirror_beam_pedestal',
    'carved_sun_keystone_relic',
    'ruined_torch_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunlit_sandstone', 'mossy_basalt', 'gilded_obsidian'], 'sunlit_sandstone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.72, 1.25, 0.96);
  const hasObeliskPillars = options.hasObeliskPillars !== undefined ? Boolean(options.hasObeliskPillars) : true;
  const puzzleSolved = clamp(options.puzzleSolved, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasObeliskPillars, puzzleSolved, nightMode, scale: scaleVal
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
    sunlit_sandstone: { stone: '#C9B18A', stoneDark: '#877256', brass: '#D4A24C', iron: '#4B433B', rune: '#FF9E2C' },
    mossy_basalt:     { stone: '#687378', stoneDark: '#434C52', brass: '#B69454', iron: '#353C42', rune: '#3FE0A8' },
    gilded_obsidian:  { stone: '#383B47', stoneDark: '#232630', brass: '#E2B44F', iron: '#525A6B', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.sunlit_sandstone;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const plinthLowH = 0.11 * S;
  const plinthHighH = 0.09 * S;
  const plinthH = plinthLowH + plinthHighH;
  const rPlinthBot = 0.64 * S;
  const rPlinthTop = 0.50 * S;
  const tableH = 0.14 * S;
  const dialTopY = pedestalHeight * S;
  const dialBaseY = dialTopY - tableH;
  const shaftH = Math.max(0.28 * S, dialBaseY - plinthH);
  const rShaftBase = 0.30 * S;
  const rShaftWaist = 0.22 * S;
  const rShaftCap = 0.36 * S;
  const rTable = 0.56 * S;
  const rRingOuter = 0.44 * S;
  const rRingInner = 0.31 * S;
  const ringOuterThick = 0.042 * S;
  const ringOuterY = dialTopY + 0.012 * S;
  const ringInnerY = dialTopY + 0.022 * S;
  const ringInnerH = 0.048 * S;
  const gnomonBaseY = ringInnerY + ringInnerH;
  const gnomonH = 0.34 * S;
  const rGnomonHub = 0.11 * S;
  const coreLocalY = 0.16 * S;
  const coreLocalZ = 0.045 * S;
  const rObeliskOrbit = rTable * 0.89;
  const obeliskH = 0.22 * S;

  const L = strictLayout({
    S, plinthLowH, plinthHighH, plinthH, rPlinthBot, rPlinthTop,
    tableH, dialTopY, dialBaseY, shaftH, rShaftBase, rShaftWaist, rShaftCap,
    rTable, rRingOuter, rRingInner, ringOuterThick, ringOuterY,
    ringInnerY, ringInnerH, gnomonBaseY, gnomonH, rGnomonHub,
    coreLocalY, coreLocalZ, rObeliskOrbit, obeliskH, hasObeliskPillars
  });

  const dayGlow = 0.22 + puzzleSolved * 0.48;
  const nightGlow = 1.15 + puzzleSolved * 0.55;

  const matStone = makeMat('mat_sundial_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_sundial_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_sundial_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_sundial_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRune = makeMat('mat_sundial_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? nightGlow : dayGlow,
    dayEmissive: runeHex,
    dayEmissiveIntensity: dayGlow,
    nightEmissive: runeHex,
    nightEmissiveIntensity: nightGlow,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunlit_sandstone;
    const gHex = rHex(applied.accentColor, p.rune);
    const solved = clamp(applied.puzzleSolved, 0.0, 1.0, 0.0);
    if (matByName.mat_sundial_stone) matByName.mat_sundial_stone.color.set(p.stone);
    if (matByName.mat_sundial_stone_dark) matByName.mat_sundial_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_sundial_brass) matByName.mat_sundial_brass.color.set(p.brass);
    if (matByName.mat_sundial_iron) matByName.mat_sundial_iron.color.set(p.iron);
    if (matByName.mat_sundial_rune) {
      matByName.mat_sundial_rune.color.set(gHex);
      setDayEmissive(matByName.mat_sundial_rune, gHex, 0.22 + solved * 0.48);
      setNightEmissive(matByName.mat_sundial_rune, gHex, 1.15 + solved * 0.55);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // 1. Stepped Octagonal Stone Plinth & Corner Buttresses
  const plinthLowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthBot), L.plinthLowH, 0.014 * S,
    { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2 }
  ));
  const plinthLowMesh = markNamedPart(makeMesh('sundial_plinth_base', plinthLowGeo, matStoneDark));
  plinthLowMesh.position.set(0, L.plinthLowH * 0.5, 0);
  animGroup.add(plinthLowMesh);
  plinthLowGeo.dispose();

  const plinthHighGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthTop), L.plinthHighH + 0.012 * S, 0.014 * S,
    { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const plinthHighMesh = markNamedPart(makeMesh('sundial_plinth_tier', plinthHighGeo, matStone));
  plinthHighMesh.position.set(0, L.plinthLowH + L.plinthHighH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthHighMesh);
  plinthHighGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthHighH + 0.14 * S, 0.18 * S, 0.014 * S, {
    segments: 2, smoothness: 2.35, taper: 0.68
  }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const buttress = makeMesh(`sundial_buttress_${i + 1}`, buttressGeo, matStoneDark);
    buttress.position.set(Math.sin(ang) * (L.rPlinthTop * 0.72), L.plinthLowH + 0.09 * S, Math.cos(ang) * (L.rPlinthTop * 0.72));
    buttress.rotation.y = ang;
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  // Front Meridian Plaque (+Z) & Back Architectural Keystone (-Z)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.042 * S, 0.010 * S, {
    segments: 2, smoothness: 2.4
  }));
  const plaqueMesh = markNamedPart(makeMesh('sundial_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthLowH + L.plinthHighH * 0.45, L.rPlinthTop * 0.92);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_sundial_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7C96B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.40, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOL · MERIDIAN', w * 0.5, h * 0.76, w - 34);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('sundial_meridian_decal', plaqueMesh, matPlaqueDecal, [0.20 * S, 0.082 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backKeyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.085 * S], [0.085 * S, 0.085 * S], [0.062 * S, -0.075 * S], [0, -0.10 * S], [-0.062 * S, -0.075 * S]],
    0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const backKeyMesh = markNamedPart(makeMesh('sundial_back_keystone', backKeyGeo, matIron));
  backKeyMesh.position.set(0, L.plinthH + L.shaftH * 0.42, -(L.rShaftWaist + 0.018 * S));
  animGroup.add(backKeyMesh);
  backKeyGeo.dispose();

  const backGlyphBarGeo = makeRoundedBox(0.022 * S, 0.095 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  const backGlyphBar = makeMesh('sundial_back_rune_bar', backGlyphBarGeo, matRune, false);
  backGlyphBar.position.set(0, L.plinthH + L.shaftH * 0.42, -(L.rShaftWaist + 0.036 * S));
  animGroup.add(backGlyphBar);
  backGlyphBarGeo.dispose();

  // Asymmetric Ruins Accent: Side Offering Tablet (-X plinth ledge) & Brass Key-Slot (+X shaft)
  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.042 * S, 0.10 * S, 0.009 * S, {
    segments: 2, smoothness: 2.35
  }));
  const tabletMesh = makeMesh('sundial_side_tablet', tabletGeo, matStone);
  tabletMesh.position.set(-L.rPlinthBot * 0.74, L.plinthLowH + 0.015 * S, 0.14 * S);
  tabletMesh.rotation.set(0, 0.28 + (rand() - 0.5) * 0.08, 0);
  animGroup.add(tabletMesh);
  tabletGeo.dispose();

  const keySlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.12 * S, 0.09 * S, 0.008 * S, 2, 2.4));
  const keySlotMesh = makeMesh('sundial_side_keyplate', keySlotGeo, matBrass);
  keySlotMesh.position.set(L.rShaftWaist + 0.016 * S, L.plinthH + L.shaftH * 0.50, 0);
  animGroup.add(keySlotMesh);
  keySlotGeo.dispose();

  // 2. Fluted Pedestal Shaft & Brass Collars
  const shaftProfile = [
    [0, 0],
    [L.rShaftBase * 1.06, 0],
    [L.rShaftBase, L.shaftH * 0.10],
    [L.rShaftWaist * 1.05, L.shaftH * 0.24],
    [L.rShaftWaist, L.shaftH * 0.52],
    [L.rShaftWaist * 1.08, L.shaftH * 0.76],
    [L.rShaftCap * 0.92, L.shaftH * 0.90],
    [L.rShaftCap, L.shaftH],
    [0, L.shaftH]
  ];
  const shaftGeo = makeLatheProfile(shaftProfile, lodSeg(18, 12));
  const shaftMesh = markNamedPart(makeMesh('sundial_pedestal_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.plinthH - 0.015 * S, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.shaftH * 0.86, 0.072 * S, 0.012 * S, {
    segments: 2, smoothness: 2.3, taper: 0.92
  }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const rib = makeMesh(`sundial_column_rib_${i + 1}`, ribGeo, matStoneDark);
    rib.position.set(Math.sin(ang) * (L.rShaftWaist * 0.96), L.plinthH + L.shaftH * 0.48, Math.cos(ang) * (L.rShaftWaist * 0.96));
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rShaftWaist * 1.18, 0],
    [L.rShaftWaist * 1.24, 0.018 * S],
    [L.rShaftWaist * 1.24, 0.044 * S],
    [L.rShaftWaist * 1.18, 0.062 * S],
    [0, 0.062 * S]
  ], lodSeg(18, 12));
  const collarLow = makeMesh('sundial_collar_low', collarGeo, matBrass);
  collarLow.position.set(0, L.plinthH + L.shaftH * 0.16, 0);
  animGroup.add(collarLow);
  const collarHigh = makeMesh('sundial_collar_high', collarGeo, matBrass);
  collarHigh.position.set(0, L.plinthH + L.shaftH * 0.72, 0);
  animGroup.add(collarHigh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const rv = makeMesh(`sundial_collar_rivet_${i + 1}`, rivetGeo, matIron);
    rv.position.set(Math.sin(ang) * (L.rShaftWaist * 1.25), L.plinthH + L.shaftH * 0.72 + 0.031 * S, Math.cos(ang) * (L.rShaftWaist * 1.25));
    animGroup.add(rv);
  }

  // 3. Sculpted Dial Basin Table & Rim Bezel
  const tableProfile = [
    [0, 0],
    [L.rShaftCap * 0.92, 0],
    [L.rTable * 0.92, L.tableH * 0.42],
    [L.rTable, L.tableH * 0.68],
    [L.rTable, L.tableH],
    [L.rRingOuter + 0.038 * S, L.tableH],
    [L.rRingOuter + 0.024 * S, L.tableH * 0.84],
    [0, L.tableH * 0.84]
  ];
  const tableGeo = makeLatheProfile(tableProfile, lodSeg(24, 16));
  const tableMesh = markNamedPart(makeMesh('sundial_table_crown', tableGeo, matStone));
  tableMesh.position.set(0, L.dialBaseY - 0.010 * S, 0);
  animGroup.add(tableMesh);
  tableGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rTable * 0.97, 0.022 * S, 8, lodSeg(24, 16));
  const bezelMesh = markNamedPart(makeMesh('sundial_rim_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI / 2;
  bezelMesh.position.set(0, L.dialTopY - 0.016 * S, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const stud = makeMesh(`sundial_rim_stud_${i + 1}`, rivetGeo, matBrass);
    stud.position.set(Math.sin(ang) * (L.rTable * 0.99), L.dialTopY - 0.016 * S, Math.cos(ang) * (L.rTable * 0.99));
    animGroup.add(stud);
  }
  rivetGeo.dispose();

  // Front Meridian Sighting Notch on Table Rim (+Z)
  const sightNotchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, -0.025 * S], [0.032 * S, -0.025 * S], [0, 0.038 * S]],
    0.028 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const sightNotch = makeMesh('sundial_meridian_notch', sightNotchGeo, matRune, false);
  sightNotch.position.set(0, L.dialTopY + 0.004 * S, L.rRingOuter + 0.055 * S);
  animGroup.add(sightNotch);
  sightNotchGeo.dispose();

  // Optional Structure: 4 Cardinal Sighting Obelisk Pillars & Flanking Brass Arcs
  if (L.hasObeliskPillars) {
    const obShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.obeliskH, 0.085 * S, 0.010 * S, {
      segments: 2, smoothness: 2.4, taper: 0.62
    }));
    const obCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.042 * S, 0.068 * S, 4)));
    const obRingGeo = new THREE.TorusGeometry(0.042 * S, 0.009 * S, 6, 12);
    const obGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));

    const cardinals = [
      ['n', 0],
      ['e', Math.PI * 0.5],
      ['s', Math.PI],
      ['w', -Math.PI * 0.5]
    ];
    for (const [dirTag, ang] of cardinals) {
      const ox = Math.sin(ang) * L.rObeliskOrbit;
      const oz = Math.cos(ang) * L.rObeliskOrbit;

      const obShaft = markNamedPart(makeMesh(`sundial_obelisk_${dirTag}`, obShaftGeo, matStoneDark));
      obShaft.position.set(ox, L.dialTopY + L.obeliskH * 0.45, oz);
      obShaft.rotation.y = ang;
      animGroup.add(obShaft);

      const obCap = makeMesh(`sundial_obelisk_cap_${dirTag}`, obCapGeo, matBrass);
      obCap.position.set(ox, L.dialTopY + L.obeliskH * 0.95 + 0.025 * S, oz);
      obCap.rotation.y = ang + Math.PI / 4;
      animGroup.add(obCap);

      const obRing = makeMesh(`sundial_obelisk_collar_${dirTag}`, obRingGeo, matBrass);
      obRing.rotation.x = Math.PI / 2;
      obRing.position.set(ox, L.dialTopY + L.obeliskH * 0.24, oz);
      animGroup.add(obRing);

      const obGem = makeMesh(`sundial_obelisk_gem_${dirTag}`, obGemGeo, matRune, false);
      obGem.position.set(
        Math.sin(ang) * (L.rObeliskOrbit - 0.044 * S),
        L.dialTopY + L.obeliskH * 0.56,
        Math.cos(ang) * (L.rObeliskOrbit - 0.044 * S)
      );
      animGroup.add(obGem);
    }
    obShaftGeo.dispose(); obCapGeo.dispose(); obRingGeo.dispose(); obGemGeo.dispose();

    // Twin flanking brass solstice arcs connecting E and W obelisks smoothly outside the inner sweep
    for (const [aIdx, sgn] of [[1, 1], [2, -1]]) {
      const arcPts = [
        [sgn * L.rObeliskOrbit, L.dialTopY + L.obeliskH * 0.65, 0],
        [sgn * (L.rObeliskOrbit + 0.045 * S), L.dialTopY + L.obeliskH * 1.12, 0.14 * S],
        [sgn * (L.rObeliskOrbit * 0.68), L.dialTopY + L.obeliskH * 1.48, 0.28 * S],
        [sgn * (L.rObeliskOrbit * 0.68), L.dialTopY + L.obeliskH * 1.48, -0.28 * S],
        [sgn * (L.rObeliskOrbit + 0.045 * S), L.dialTopY + L.obeliskH * 1.12, -0.14 * S],
        [sgn * L.rObeliskOrbit, L.dialTopY + L.obeliskH * 0.65, 0]
      ];
      const arcGeo = makeTaperedTube(arcPts, 0.015 * S, {
        tubularSeg: lodSeg(20, 12), radialSeg: 8, profile: 'strap', aspect: 1.5, closed: false
      });
      const arcMesh = makeMesh(`sundial_solstice_arc_${aIdx}`, arcGeo, matBrass);
      animGroup.add(arcMesh);
      arcGeo.dispose();
    }
  }

  // 4. Rotary Mechanism: Outer Concentric Puzzle Ring (ring_outer_pivot)
  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringOuterY, 0], {
    role: 'dial_ring_outer',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 0, spinAxis: 'y' }
  }));
  const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', {
    rot: [0, (1.0 - puzzleSolved) * 1.18, 0]
  });

  const outerCogPts = makeCogPoints(24, L.rRingOuter, L.rRingOuter - 0.022 * S, 0.46);
  const outerHolePts = [];
  const rOuterHole = L.rRingInner + 0.016 * S;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    outerHolePts.push([Math.cos(a) * rOuterHole, Math.sin(a) * rOuterHole]);
  }
  const outerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    outerCogPts, L.ringOuterThick, 0.006 * S,
    { axis: 'y', bevelSegments: 2, holes: [outerHolePts] }
  ));
  const outerRingMesh = markNamedPart(makeMesh('sundial_ring_outer', outerRingGeo, matIron));
  ringOuterOffset.add(outerRingMesh);
  outerRingGeo.dispose();

  const outerMarkerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.072 * S, 0.005 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const rMid = (L.rRingOuter + rOuterHole) * 0.5;
    const isHero = i === 0;
    const marker = makeMesh(`sundial_outer_marker_${i + 1}`, outerMarkerGeo, isHero ? matBrass : matStone);
    marker.position.set(Math.sin(ang) * rMid, L.ringOuterThick * 0.5 + 0.005 * S, Math.cos(ang) * rMid);
    marker.rotation.y = ang;
    ringOuterOffset.add(marker);
  }
  outerMarkerGeo.dispose();

  const outerRuneGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.056 * S, 0.004 * S, 1, 2.5);
  const outerRune = makeMesh('sundial_outer_pointer_rune', outerRuneGeo, matRune, false);
  outerRune.position.set(0, L.ringOuterThick * 0.5 + 0.012 * S, (L.rRingOuter + rOuterHole) * 0.5);
  ringOuterOffset.add(outerRune);
  outerRuneGeo.dispose();

  // 5. Rotary Mechanism: Inner Celestial Dial Platter (ring_inner_pivot)
  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.ringInnerY, 0], {
    role: 'dial_ring_inner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 0, spinAxis: 'y' }
  }));
  const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', {
    rot: [0, -(1.0 - puzzleSolved) * 1.68, 0]
  });

  const innerDialGeo = makeLatheProfile([
    [0, 0],
    [L.rRingInner * 0.96, 0],
    [L.rRingInner, 0.010 * S],
    [L.rRingInner, L.ringInnerH * 0.80],
    [L.rRingInner * 0.94, L.ringInnerH],
    [0, L.ringInnerH]
  ], lodSeg(24, 16));
  const innerDialMesh = markNamedPart(makeMesh('sundial_ring_inner', innerDialGeo, matStoneDark));
  ringInnerOffset.add(innerDialMesh);
  innerDialGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_sundial_face_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;
    ctx2d.fillStyle = '#2B2F3A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.64, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      ctx2d.strokeStyle = i % 3 === 0 ? '#F7CA63' : '#A98A47';
      ctx2d.lineWidth = i % 3 === 0 ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rMax * 0.34, cy + Math.sin(a) * rMax * 0.34);
      ctx2d.lineTo(cx + Math.cos(a) * rMax * 0.88, cy + Math.sin(a) * rMax * 0.88);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#FFE08A';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XII', cx, cy + rMax * 0.78, 72);
    ctx2d.fillText('VI', cx, cy - rMax * 0.78, 72);
    ctx2d.fillText('III', cx + rMax * 0.78, cy, 72);
    ctx2d.fillText('IX', cx - rMax * 0.78, cy, 72);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + rMax * 0.56);
    ctx2d.lineTo(cx - 16, cy + rMax * 0.36);
    ctx2d.lineTo(cx + 16, cy + rMax * 0.36);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.32 });

  const decalDiam = L.rRingInner * 0.94 * 2 * 0.90;
  mountSurfaceDecal('sundial_dial_decal', innerDialMesh, matDialDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: ringInnerOffset
  });

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.038 * S, 0.006 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const lug = makeMesh(`sundial_inner_lug_${i + 1}`, lugGeo, matBrass);
    lug.position.set(Math.sin(ang) * (L.rRingInner * 0.96), L.ringInnerH * 0.58, Math.cos(ang) * (L.rRingInner * 0.96));
    lug.rotation.y = ang;
    ringInnerOffset.add(lug);
  }
  lugGeo.dispose();

  const innerPtrGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.5);
  const innerPtr = makeMesh('sundial_inner_pointer_rune', innerPtrGeo, matRune, false);
  innerPtr.position.set(0, L.ringInnerH + 0.008 * S, L.rRingInner * 0.88);
  ringInnerOffset.add(innerPtr);
  innerPtrGeo.dispose();

  // 6. Rotary Mechanism: Central Gnomon Pointer (rotor_pivot) & Energy Core (core_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.gnomonBaseY, 0], {
    role: 'gnomon_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 0, spinAxis: 'y' }
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_offset', {
    rot: [0, (1.0 - puzzleSolved) * 0.62, 0]
  });

  const hubGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rGnomonHub * 1.12, -0.008 * S],
    [L.rGnomonHub, 0.018 * S],
    [L.rGnomonHub * 0.78, 0.045 * S],
    [0, 0.045 * S]
  ], lodSeg(16, 12));
  const hubMesh = markNamedPart(makeMesh('sundial_gnomon_hub', hubGeo, matBrass));
  rotorOffset.add(hubMesh);
  hubGeo.dispose();

  const gnomonPts = [
    [-0.14 * S, 0.02 * S],
    [0.19 * S, 0.02 * S],
    [0.21 * S, 0.055 * S],
    [0.15 * S, L.gnomonH],
    [0.095 * S, L.gnomonH * 0.96],
    [-0.08 * S, 0.14 * S],
    [-0.14 * S, 0.06 * S]
  ];
  const solarHole = [];
  const rSolarHole = 0.048 * S;
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    solarHole.push([L.coreLocalZ + Math.cos(a) * rSolarHole, L.coreLocalY + Math.sin(a) * rSolarHole]);
  }
  const gnomonFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    gnomonPts, 0.032 * S, 0.007 * S,
    { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2, holes: [solarHole] }
  ));
  const gnomonFinMesh = markNamedPart(makeMesh('sundial_gnomon_fin', gnomonFinGeo, matBrass));
  rotorOffset.add(gnomonFinMesh);
  gnomonFinGeo.dispose();

  makeStrutBetween(
    'sundial_gnomon_brace',
    [0, 0.035 * S, -0.10 * S],
    [0, 0.19 * S, 0.01 * S],
    [0.018 * S, 0.014 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: rotorOffset }
  );

  const astrolabeRingGeo = new THREE.TorusGeometry(0.064 * S, 0.009 * S, 8, 16);
  const astrolabeRing = makeMesh('sundial_gnomon_astrolabe_ring', astrolabeRingGeo, matIron);
  astrolabeRing.rotation.y = Math.PI / 2;
  astrolabeRing.position.set(0, L.coreLocalY, L.coreLocalZ);
  rotorOffset.add(astrolabeRing);
  astrolabeRingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorOffset, [0, L.coreLocalY, L.coreLocalZ], {
    role: 'energy_core',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-0.02 * S, 0.06 * S] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.8 }
  }));
  const coreOffset = makeOffsetGroup(corePivot, 'core_offset', {
    pos: [0, puzzleSolved * 0.032 * S, 0]
  });

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const crystalMesh = markNamedPart(makeMesh('sundial_sun_crystal', crystalGeo, matRune, false));
  crystalMesh.scale.set(0.85, 1.35, 0.85);
  crystalMesh.userData.allowFloat = true;
  coreOffset.add(crystalMesh);
  crystalGeo.dispose();

  const cradleGeo = new THREE.TorusGeometry(0.028 * S, 0.006 * S, 6, 12);
  const cradleMesh = makeMesh('sundial_crystal_cradle', cradleGeo, matBrass);
  cradleMesh.rotation.x = Math.PI / 2;
  cradleMesh.position.set(0, -0.022 * S, 0);
  cradleMesh.userData.allowFloat = true;
  coreOffset.add(cradleMesh);
  cradleGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', rotorOffset, [0, L.gnomonH + 0.015 * S, 0.14 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthLowH + 0.005 * S, L.rPlinthBot * 0.86], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_origin', coreOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([plinthLowMesh, plinthHighMesh, shaftMesh, tableMesh], {
    name: 'col_sundial_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([outerRingMesh, innerDialMesh, gnomonFinMesh], {
    name: 'col_sundial_dial_mechanism',
    type: 'capsule',
    parentNode: animGroup,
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