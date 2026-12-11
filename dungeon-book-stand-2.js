// Asset: dungeon_book_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_book_stand',
  name: 'Dungeon Book Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'readable_lore', 'customizable_colorway'],
  sceneTags: ['dungeon', 'lectern', 'book_stand', 'grimoire', 'arcane', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Secret velvet-lined compartment beneath the hinged reading board for scrolls or relics',
    top_stack: 'Center of the angled reading board for placing spellbooks, maps, or codices',
    slot_1: 'Side wrought-iron sconce mount for candle flames or arcane wisp effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crypt',
      options: ['obsidian_crypt', 'royal_sanctum', 'blood_archive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.98,
      max: 1.38,
      step: 0.05
    },
    hasGrimoire: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideSconce: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Crypt Lectern',
      values: { colorway: 'obsidian_crypt', accentColor: '', standHeight: 1.18, hasGrimoire: true, hasSideSconce: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Bare Apprentice Stand',
      values: { colorway: 'royal_sanctum', accentColor: '', standHeight: 0.98, hasGrimoire: false, hasSideSconce: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Archmage Podium',
      values: { colorway: 'royal_sanctum', accentColor: '#FF9E2C', standHeight: 1.38, hasGrimoire: true, hasSideSconce: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Ritual Lectern',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', standHeight: 1.23, hasGrimoire: true, hasSideSconce: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Blood Archive Empty Stand',
      values: { colorway: 'blood_archive', accentColor: '#FF3B6B', standHeight: 1.13, hasGrimoire: false, hasSideSconce: true, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'arcane_spell_tome',
    'dungeon_candelabra',
    'stone_ritual_altar',
    'scroll_rack_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeCurvedPatch,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crypt', 'royal_sanctum', 'blood_archive'], 'obsidian_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.98, 1.38, 1.18);
  const hasGrimoire = options.hasGrimoire !== undefined ? Boolean(options.hasGrimoire) : true;
  const hasSideSconce = options.hasSideSconce !== undefined ? Boolean(options.hasSideSconce) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasGrimoire, hasSideSconce, openAmount, nightMode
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
    obsidian_crypt: {
      stone: '#5E6673', wood: '#5A3E2B', iron: '#353C46', brass: '#D4A24C',
      cloth: '#4F2D6B', leather: '#4B283A', parchment: '#EFE3C8', rune: '#00E5FF'
    },
    royal_sanctum: {
      stone: '#7A828E', wood: '#8B5A32', iron: '#434B57', brass: '#E2B254',
      cloth: '#264E8A', leather: '#6B3424', parchment: '#F7ECD5', rune: '#FF9E2C'
    },
    blood_archive: {
      stone: '#544E56', wood: '#4A2C22', iron: '#2D3038', brass: '#C99142',
      cloth: '#8A2232', leather: '#5E1B24', parchment: '#EBD9BE', rune: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = standHeight / 1.18;
  const plinthH1 = 0.078 * S;
  const plinthH2 = 0.068 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const plinthHalfW1 = 0.31 * S;
  const plinthHalfW2 = 0.23 * S;
  const colBotY = plinthTopY - 0.012 * S;
  const colH = 0.72 * S;
  const colTopY = colBotY + colH;
  const deskW = 0.64 * S;
  const deskD = 0.44 * S;
  const boxH = 0.115 * S;
  const lidThick = 0.032 * S;
  const deskTilt = 0.34;
  const lidHingeY = colTopY + 0.105 * S;
  const lidHingeZ = -deskD * 0.48;
  const sconceX = -(deskW * 0.5 + 0.115 * S);
  const sconceY = colTopY - 0.05 * S;
  const sconceZ = -0.02 * S;

  const L = strictLayout({
    S, standHeight, plinthH1, plinthH2, plinthTopY, plinthHalfW1, plinthHalfW2,
    colBotY, colH, colTopY, deskW, deskD, boxH, lidThick, deskTilt,
    lidHingeY, lidHingeZ, sconceX, sconceY, sconceZ
  });

  const matStone = makeMat('mat_stand_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_stand_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_tome_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matParchment = makeMat('mat_tome_parchment', 'primary_surface', {
    color: pal.parchment, roughness: 0.78, metalness: 0.0
  });
  const matRune = makeMat('mat_stand_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#B8E4FA', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crypt;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_stand_stone) matByName.mat_stand_stone.color.set(p.stone);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_cloth) matByName.mat_stand_cloth.color.set(p.cloth);
    if (matByName.mat_tome_leather) matByName.mat_tome_leather.color.set(p.leather);
    if (matByName.mat_tome_parchment) matByName.mat_tome_parchment.color.set(p.parchment);
    if (matByName.mat_stand_rune) {
      matByName.mat_stand_rune.color.set(rCol);
      setDayEmissive(matByName.mat_stand_rune, rCol, 0.22);
      setNightEmissive(matByName.mat_stand_rune, rCol, 1.45);
    }
  });

  const makeOctPts = (hw, hd, ch) => [
    [-hw + ch, -hd], [hw - ch, -hd], [hw, -hd + ch], [hw, hd - ch],
    [hw - ch, hd], [-hw + ch, hd], [-hw, hd - ch], [-hw, -hd + ch]
  ];

  const baseGroup = makeGroup('stand_base_group');
  animGroup.add(baseGroup);

  const plinth1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.plinthHalfW1, L.plinthHalfW1 * 0.90, 0.085 * S),
    L.plinthH1, 0.012 * S, { axis: 'y', bevelSegments: 2 }
  ));
  const plinth1 = markNamedPart(makeMesh('plinth_tier_lower', plinth1Geo, matStone));
  plinth1.position.set(0, L.plinthH1 * 0.5, 0);
  baseGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.plinthHalfW2, L.plinthHalfW2 * 0.90, 0.065 * S),
    L.plinthH2 + 0.012 * S, 0.011 * S, { axis: 'y', bevelSegments: 2 }
  ));
  const plinth2 = markNamedPart(makeMesh('plinth_tier_upper', plinth2Geo, matStone));
  plinth2.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.006 * S, 0);
  baseGroup.add(plinth2);
  plinth2Geo.dispose();

  const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.092 * S, 0.012 * S, 2, 2.35, 0.88));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const ang = Math.atan2(sx, sz);
      const claw = makeMesh(`plinth_claw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clawGeo, matIron);
      claw.position.set(sx * (L.plinthHalfW1 - 0.055 * S), 0.032 * S, sz * (L.plinthHalfW1 * 0.90 - 0.052 * S));
      claw.rotation.y = ang;
      baseGroup.add(claw);

      const stud = makeMesh(`plinth_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      stud.position.set(sx * (L.plinthHalfW1 - 0.042 * S), 0.058 * S, sz * (L.plinthHalfW1 * 0.90 - 0.040 * S));
      baseGroup.add(stud);
    }
  }
  clawGeo.dispose();

  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.026 * S], [0.068 * S, 0.026 * S], [0.052 * S, -0.026 * S], [-0.052 * S, -0.026 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const frontPlaque = makeMesh('plinth_front_plaque', frontPlaqueGeo, matIron);
  frontPlaque.position.set(0, L.plinthH1 + L.plinthH2 * 0.48, L.plinthHalfW2 * 0.90 + 0.004 * S);
  baseGroup.add(frontPlaque);

  const rearPlaque = makeMesh('plinth_rear_plaque', frontPlaqueGeo, matIron);
  rearPlaque.position.set(0, L.plinthH1 + L.plinthH2 * 0.48, -(L.plinthHalfW2 * 0.90 + 0.004 * S));
  baseGroup.add(rearPlaque);
  frontPlaqueGeo.dispose();

  const plinthGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const plinthGem = makeMesh('plinth_rune_gem', plinthGemGeo, matRune, false);
  plinthGem.position.set(0, L.plinthH1 + L.plinthH2 * 0.48, L.plinthHalfW2 * 0.90 + 0.018 * S);
  baseGroup.add(plinthGem);
  plinthGemGeo.dispose();

  const colProfile = [
    [0, 0],
    [0.125 * S, 0],
    [0.132 * S, 0.035 * S],
    [0.095 * S, 0.095 * S],
    [0.074 * S, 0.24 * S],
    [0.096 * S, 0.34 * S],
    [0.104 * S, 0.37 * S],
    [0.094 * S, 0.40 * S],
    [0.068 * S, 0.50 * S],
    [0.082 * S, 0.62 * S],
    [0.135 * S, 0.69 * S],
    [0.145 * S, L.colH],
    [0, L.colH]
  ];
  const colGeo = makeLatheProfile(colProfile, 16, null, 28);
  const colMesh = markNamedPart(makeMesh('pedestal_column', colGeo, matWood));
  colMesh.position.set(0, L.colBotY, 0);
  baseGroup.add(colMesh);
  colGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.108 * S, 0], [0.118 * S, 0.018 * S], [0.118 * S, 0.044 * S], [0.108 * S, 0.062 * S], [0, 0.062 * S]
  ], 16, null, 35));
  const midCollar = markNamedPart(makeMesh('pedestal_mid_collar', collarGeo, matIron));
  midCollar.position.set(0, L.colBotY + 0.338 * S, 0);
  baseGroup.add(midCollar);
  collarGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);
    const rCollarStud = makeMesh(`collar_stud_${i + 1}`, rivetGeo, matBrass);
    rCollarStud.position.set(dx * 0.118 * S, L.colBotY + 0.369 * S, dz * 0.118 * S);
    baseGroup.add(rCollarStud);

    const strut = makeStrutBetween(
      `pedestal_buttress_${i + 1}`,
      [dx * (L.plinthHalfW2 * 0.72), L.plinthTopY - 0.008 * S, dz * (L.plinthHalfW2 * 0.68)],
      [dx * 0.088 * S, L.colBotY + 0.355 * S, dz * 0.088 * S],
      [0.022 * S, 0.016 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: baseGroup }
    );
    strut.castShadow = true;

    const upperCorbel = makeStrutBetween(
      `lectern_corbel_${i + 1}`,
      [dx * 0.095 * S, L.colTopY - 0.12 * S, dz * 0.095 * S],
      [dx * (L.deskW * 0.30), L.colTopY + 0.015 * S, dz * (L.deskD * 0.28)],
      [0.018 * S, 0.016 * S],
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: baseGroup }
    );
    upperCorbel.castShadow = true;
  }

  const runnerGeo = makeSubdividedSheet(0.18 * S, 0.42 * S, 0.012 * S, {
    segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.84,
    curveZ: 0.022 * S, pleatAmp: 0.006 * S, pleatCount: 3, centered: false
  });
  const frontRunner = markNamedPart(makeMesh('lectern_velvet_runner', runnerGeo, matCloth));
  frontRunner.position.set(0, L.colTopY - 0.02 * S, 0.118 * S);
  baseGroup.add(frontRunner);
  runnerGeo.dispose();

  const runnerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  const runnerBar = makeMesh('runner_tassel_bar', runnerBarGeo, matBrass);
  runnerBar.position.set(0, L.colTopY - 0.43 * S, 0.138 * S);
  baseGroup.add(runnerBar);
  runnerBarGeo.dispose();

  const deskGroup = makeGroup('lectern_desk_group');
  animGroup.add(deskGroup);

  const boxPivotOffset = makeOffsetGroup(deskGroup, 'lectern_box_tilt', {
    rot: [L.deskTilt, 0, 0],
    pos: [0, L.lidHingeY, L.lidHingeZ]
  });

  const deskBoxGeo = makeRecessedPanel(L.deskW, L.boxH, L.deskD, 0.044 * S, L.boxH * 0.76, 0.012 * S, { upAxis: '+y' });
  const deskBox = markNamedPart(makeMesh('lectern_cabinet_box', deskBoxGeo, matWood));
  deskBox.position.set(0, -L.boxH * 0.5, L.deskD * 0.5);
  boxPivotOffset.add(deskBox);
  deskBoxGeo.dispose();

  const velvetPadGeo = makeRoundedBox(L.deskW - 0.098 * S, 0.018 * S, L.deskD - 0.098 * S, 0.006 * S, 1, 2.4);
  const velvetPad = makeMesh('cabinet_velvet_lining', velvetPadGeo, matCloth);
  velvetPad.position.set(0, -L.boxH * 0.72, L.deskD * 0.5);
  boxPivotOffset.add(velvetPad);
  velvetPadGeo.dispose();

  const scrollGeo = makeLatheProfile([
    [0, -0.14 * S], [0.026 * S, -0.14 * S], [0.024 * S, 0], [0.026 * S, 0.14 * S], [0, 0.14 * S]
  ], 12, null, 30);
  const secretScroll = markNamedPart(makeMesh('secret_compartment_scroll', scrollGeo, matParchment));
  secretScroll.rotation.set(0, 0.12, Math.PI * 0.5);
  secretScroll.position.set(-0.07 * S, -L.boxH * 0.50, L.deskD * 0.54);
  boxPivotOffset.add(secretScroll);
  scrollGeo.dispose();

  const scrollBandGeo = new THREE.TorusGeometry(0.026 * S, 0.005 * S, 6, 12);
  const scrollBand = makeMesh('secret_scroll_band', scrollBandGeo, matCloth);
  scrollBand.rotation.y = Math.PI * 0.5 + 0.12;
  scrollBand.position.set(-0.07 * S, -L.boxH * 0.50, L.deskD * 0.54);
  boxPivotOffset.add(scrollBand);
  scrollBandGeo.dispose();

  const relicGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const secretRelic = markNamedPart(makeMesh('secret_arcane_relic', relicGeo, matRune, false));
  secretRelic.scale.set(0.85, 1.25, 0.85);
  secretRelic.position.set(0.13 * S, -L.boxH * 0.45, L.deskD * 0.46);
  secretRelic.rotation.set(0.25, 0.55, 0.35);
  boxPivotOffset.add(secretRelic);
  relicGeo.dispose();

  const boxCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.boxH + 0.010 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [0, 1]) {
      const cMesh = makeMesh(`box_corner_${sx > 0 ? 'l' : 'r'}_${sz === 1 ? 'f' : 'b'}`, boxCornerGeo, matIron);
      cMesh.position.set(sx * (L.deskW * 0.5 - 0.008 * S), -L.boxH * 0.5, sz === 1 ? L.deskD - 0.008 * S : 0.008 * S);
      boxPivotOffset.add(cMesh);
    }
  }
  boxCornerGeo.dispose();

  const lockEscutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.036 * S], [0.048 * S, 0.036 * S], [0.036 * S, -0.044 * S], [0, -0.062 * S], [-0.036 * S, -0.044 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const lockEscutcheon = markNamedPart(makeMesh('lectern_lock_plate', lockEscutcheonGeo, matBrass));
  lockEscutcheon.position.set(0, -L.boxH * 0.46, L.deskD + 0.006 * S);
  boxPivotOffset.add(lockEscutcheon);
  lockEscutcheonGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const lockGem = makeMesh('lectern_lock_gem', lockGemGeo, matRune, false);
  lockGem.position.set(0, -L.boxH * 0.44, L.deskD + 0.018 * S);
  boxPivotOffset.add(lockGem);
  lockGemGeo.dispose();

  const matRearCrest = makeCanvasDecal('mat_lectern_rear_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9EA8B8';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2B254';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCHIVE', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.20 });
  mountSurfaceDecal('lectern_rear_crest_decal', deskBox, matRearCrest, [0.28 * S, 0.072 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: boxPivotOffset
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', deskGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [L.deskTilt - openAmount * 1.12, 0, 0]
  });

  const lidBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.deskW + 0.036 * S, L.lidThick, L.deskD + 0.034 * S, 0.010 * S, 2, 2.4
  ));
  const lidBoard = markNamedPart(makeMesh('lectern_reading_board', lidBoardGeo, matWood));
  lidBoard.position.set(0, L.lidThick * 0.5 + 0.002 * S, L.deskD * 0.5 + 0.004 * S);
  lidOffset.add(lidBoard);
  lidBoardGeo.dispose();

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.deskW + 0.022 * S, 0.034 * S, 0.030 * S, 0.008 * S, 2, 2.3
  ));
  const bookLedge = markNamedPart(makeMesh('lectern_book_ledge', ledgeGeo, matBrass));
  bookLedge.position.set(0, L.lidThick + 0.015 * S, L.deskD - 0.004 * S);
  lidOffset.add(bookLedge);
  ledgeGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.088 * S, 0.004 * S, 1, 2.6));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.056 * S, 8);
  for (const [hIdx, hx] of [[1, -L.deskW * 0.32], [2, L.deskW * 0.32]]) {
    const strap = makeMesh(`lid_hinge_strap_${hIdx}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidThick + 0.004 * S, 0.038 * S);
    lidOffset.add(strap);

    const knuckle = makeMesh(`lid_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, 0.004 * S, -0.008 * S);
    lidOffset.add(knuckle);

    const hRivet = makeMesh(`lid_hinge_rivet_${hIdx}`, rivetGeo, matBrass);
    hRivet.position.set(hx, L.lidThick + 0.011 * S, 0.062 * S);
    lidOffset.add(hRivet);
  }
  hingeStrapGeo.dispose();
  hingeKnuckleGeo.dispose();

  if (hasGrimoire) {
    const tomeGroup = makeGroup('arcane_grimoire_group');
    tomeGroup.position.set(0, L.lidThick + 0.004 * S, L.deskD * 0.48);
    lidOffset.add(tomeGroup);

    const coverW = 0.225 * S;
    const coverH = 0.016 * S;
    const coverD = 0.315 * S;
    const pageW = 0.205 * S;
    const pageH = 0.034 * S;
    const pageD = 0.290 * S;

    const spineGeo = makeTaperedTube(
      [[0, 0.012 * S, -coverD * 0.49], [0, 0.012 * S, coverD * 0.49]],
      0.024 * S, 8, 10, { profile: 'd_trim', aspect: 1.15 }
    );
    const spineMesh = markNamedPart(makeMesh('grimoire_spine', spineGeo, matLeather));
    tomeGroup.add(spineMesh);
    spineGeo.dispose();

    const coverGeo = bakeConvexEdgeHighlight(makeRoundedBox(coverW, coverH, coverD, 0.006 * S, 1, 2.5));
    const pageBlockGeo = makeRoundedBox(pageW, pageH, pageD, 0.005 * S, 1, 2.6);
    const sheetGeo = makeCurvedPatch(pageW * 0.96, pageD * 0.95, 0.006 * S, 0.014 * S, 0.0, { segX: 8, segY: 6 });
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.6));

    const matLeftPage = makeCanvasDecal('mat_grimoire_page_l', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F3E6C8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4C2E';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.strokeStyle = '#2B5B78';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.40, 56, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.40 - 48);
      ctx2d.lineTo(w * 0.5 + 42, h * 0.40 + 28);
      ctx2d.lineTo(w * 0.5 - 42, h * 0.40 + 28);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.fillStyle = '#4A2C1D';
      ctx2d.font = 'bold 20px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CODEX ARCANUM', w * 0.5, h * 0.78, w - 44);
      ctx2d.font = '15px serif';
      ctx2d.fillText('CAPUT IV · SIGIL', w * 0.5, h * 0.86, w - 44);
    }, { width: 256, height: 320, roughness: 0.76, metalness: 0.0 });

    const matRightPage = makeCanvasDecal('mat_grimoire_page_r', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F3E6C8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4C2E';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#9E2B3B';
      ctx2d.fillRect(26, 28, 52, 52);
      ctx2d.fillStyle = '#F7E7C4';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('A', 52, 54, 44);
      ctx2d.fillStyle = '#3B281E';
      for (let li = 0; li < 9; li++) {
        const lx = li < 3 ? 90 : 28;
        const lw = li < 3 ? w - 118 : w - 56 - (li % 3) * 14;
        ctx2d.fillRect(lx, 36 + li * 26, lw, 6);
      }
    }, { width: 256, height: 320, roughness: 0.76, metalness: 0.0 });

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const wingTilt = -sgn * 0.09;
      const halfGroup = makeGroup(`grimoire_half_${tag}`);
      halfGroup.position.set(sgn * 0.012 * S, 0.008 * S, 0);
      halfGroup.rotation.z = wingTilt;
      tomeGroup.add(halfGroup);

      const coverMesh = markNamedPart(makeMesh(`grimoire_cover_${tag}`, coverGeo, matLeather));
      coverMesh.position.set(sgn * coverW * 0.5, coverH * 0.5, 0);
      halfGroup.add(coverMesh);

      const pageBlock = markNamedPart(makeMesh(`grimoire_pages_${tag}`, pageBlockGeo, matParchment));
      pageBlock.position.set(sgn * (pageW * 0.5 + 0.004 * S), coverH + pageH * 0.5 - 0.003 * S, 0);
      halfGroup.add(pageBlock);

      const topSheet = makeMesh(`grimoire_sheet_${tag}`, sheetGeo, matParchment);
      topSheet.rotation.x = -Math.PI * 0.5;
      topSheet.position.set(sgn * (pageW * 0.5 + 0.004 * S), coverH + pageH + 0.001 * S, 0);
      halfGroup.add(topSheet);

      mountSurfaceDecal(`grimoire_page_decal_${tag}`, pageBlock, sgn > 0 ? matLeftPage : matRightPage, [pageW * 0.88, pageD * 0.88], {
        face: '+y',
        surfaceOffset: 0.011 * S,
        parent: halfGroup
      });

      for (const sz of [-1, 1]) {
        const cap = makeMesh(`grimoire_corner_${tag}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBrass);
        cap.position.set(sgn * (coverW - 0.014 * S), coverH * 0.55, sz * (coverD * 0.5 - 0.014 * S));
        halfGroup.add(cap);
      }
    }

    coverGeo.dispose();
    pageBlockGeo.dispose();
    sheetGeo.dispose();
    cornerCapGeo.dispose();

    const ribbonGeo = makeTaperedTube(
      [
        [0.015 * S, 0.050 * S, 0.02 * S],
        [0.032 * S, 0.048 * S, coverD * 0.48],
        [0.044 * S, 0.036 * S, coverD * 0.58],
        [0.050 * S, -0.025 * S, coverD * 0.64]
      ],
      0.014 * S, 12, 6, { profile: 'ribbon', aspect: 0.25 }
    );
    const bookmark = makeMesh('grimoire_bookmark_ribbon', ribbonGeo, matCloth);
    tomeGroup.add(bookmark);
    ribbonGeo.dispose();
  }

  if (hasSideSconce) {
    const sconceGroup = makeGroup('side_sconce_group');
    animGroup.add(sconceGroup);

    const armPts = [
      [-0.072 * S, L.sconceY - 0.14 * S, L.sconceZ],
      [-0.18 * S, L.sconceY - 0.16 * S, L.sconceZ],
      [L.sconceX + 0.06 * S, L.sconceY - 0.08 * S, L.sconceZ],
      [L.sconceX, L.sconceY - 0.01 * S, L.sconceZ]
    ];
    const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.011 * S], 16, 8, { profile: 'strap', aspect: 0.55 });
    const sconceArm = markNamedPart(makeMesh('sconce_scroll_arm', armGeo, matIron));
    sconceGroup.add(sconceArm);
    armGeo.dispose();

    const sconceBrace = makeStrutBetween(
      'sconce_upper_brace',
      [-0.078 * S, L.sconceY - 0.01 * S, L.sconceZ],
      [L.sconceX + 0.08 * S, L.sconceY - 0.085 * S, L.sconceZ],
      0.009 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: sconceGroup }
    );
    sconceBrace.castShadow = true;

    const saucerGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.068 * S, 0.016 * S], [0.074 * S, 0.028 * S], [0.056 * S, 0.028 * S], [0, 0.018 * S]
    ], 14, null, 30);
    const saucer = markNamedPart(makeMesh('sconce_lantern_tray', saucerGeo, matIron));
    saucer.position.set(L.sconceX, L.sconceY - 0.018 * S, L.sconceZ);
    sconceGroup.add(saucer);
    saucerGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.052 * S, 0.055 * S], [0.042 * S, 0.125 * S], [0, 0.125 * S]
    ], 12, null, 25);
    const glassChimney = markNamedPart(makeMesh('sconce_glass_chimney', glassGeo, matGlass, false));
    glassChimney.position.set(L.sconceX, L.sconceY + 0.006 * S, L.sconceZ);
    sconceGroup.add(glassChimney);
    glassGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [0.062 * S, 0], [0.048 * S, 0.028 * S], [0.016 * S, 0.052 * S], [0, 0.058 * S]
    ], 12, null, 30);
    const lanternCap = makeMesh('sconce_lantern_cap', capGeo, matBrass);
    lanternCap.position.set(L.sconceX, L.sconceY + 0.128 * S, L.sconceZ);
    sconceGroup.add(lanternCap);
    capGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const a = (ci * Math.PI) / 2 + Math.PI * 0.25;
      const cx = L.sconceX + Math.cos(a) * 0.054 * S;
      const cz = L.sconceZ + Math.sin(a) * 0.054 * S;
      makeStrutBetween(
        `sconce_cage_bar_${ci + 1}`,
        [cx, L.sconceY + 0.008 * S, cz],
        [L.sconceX + Math.cos(a) * 0.048 * S, L.sconceY + 0.132 * S, L.sconceZ + Math.sin(a) * 0.048 * S],
        0.005 * S,
        matIron,
        { embed: 0.006 * S, radialSeg: 6, parent: sconceGroup }
      );
    }

    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    const flameCore = markNamedPart(makeMesh('sconce_flame_core', flameGeo, matRune, false));
    flameCore.scale.set(0.75, 1.45, 0.75);
    flameCore.position.set(L.sconceX, L.sconceY + 0.066 * S, L.sconceZ);
    sconceGroup.add(flameCore);
    flameGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('interior_socket', boxPivotOffset, [0, -L.boxH * 0.45, L.deskD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'tome', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.02 * S, L.deskD * 0.5], [0, 0, 0], {
    accepts: ['tome', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.sconceX, L.sconceY + 0.09 * S, L.sconceZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(baseGroup, {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(deskGroup, {
    name: 'col_lectern_desk',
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