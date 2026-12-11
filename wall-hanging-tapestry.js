// Asset: wall_hanging_tapestry | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Ornate wall-mounted woven tapestry with forged scroll brackets, turned finial rod, skinned cloth sheet, heraldic medallion, and weighted tassel fringe.
// Rig: static_diorama (wall-back pivot, optional cloth sway chain flag_1..4_bone).

export const meta = {
  id: 'wall_hanging_tapestry',
  name: 'Wall Hanging Tapestry',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'decorative_prop', 'swayable_cloth', 'customizable_colorway'],
  sceneTags: ['dungeon', 'tapestry', 'banner', 'wall_decor', 'medieval', 'royal', 'cloth', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall anchor centered behind the top mounting brackets (+Z outward)',
    crest_slot: 'Upper-center medallion mount on the tapestry header for clan crests or relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'emerald_court', 'arcane_indigo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tapestryWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.80,
      max: 1.55,
      step: 0.05
    },
    tapestryHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.20,
      max: 2.15,
      step: 0.05
    },
    hasTasselFringe: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCrestMedallion: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crimson Hall Tapestry',
      values: { colorway: 'royal_crimson', accentColor: '', tapestryWidth: 1.15, tapestryHeight: 1.65, hasTasselFringe: true, hasCrestMedallion: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Corridor Pennant',
      values: { colorway: 'emerald_court', accentColor: '', tapestryWidth: 0.80, tapestryHeight: 1.20, hasTasselFringe: false, hasCrestMedallion: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Throne Room Banner',
      values: { colorway: 'royal_crimson', accentColor: '#F2B83B', tapestryWidth: 1.55, tapestryHeight: 2.15, hasTasselFringe: true, hasCrestMedallion: true, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Sanctum Tapestry',
      values: { colorway: 'arcane_indigo', accentColor: '#00E5FF', tapestryWidth: 1.20, tapestryHeight: 1.75, hasTasselFringe: true, hasCrestMedallion: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Court Gallery Weave',
      values: { colorway: 'emerald_court', accentColor: '#FF9E2C', tapestryWidth: 1.40, tapestryHeight: 1.35, hasTasselFringe: true, hasCrestMedallion: false, nightMode: false }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'medieval_banner_stand',
    'wooden_dungeon_crate',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeBonePivot, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'emerald_court', 'arcane_indigo'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tapestryWidth = clamp(options.tapestryWidth, 0.80, 1.55, 1.15);
  const tapestryHeight = clamp(options.tapestryHeight, 1.20, 2.15, 1.65);
  const hasTasselFringe = options.hasTasselFringe !== undefined ? Boolean(options.hasTasselFringe) : true;
  const hasCrestMedallion = options.hasCrestMedallion !== undefined ? Boolean(options.hasCrestMedallion) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, tapestryWidth, tapestryHeight, hasTasselFringe, hasCrestMedallion, nightMode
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
    royal_crimson: {
      cloth: '#8E1F2F', clothDark: '#5A121E', trim: '#D4A24C', gold: '#F2C14E',
      wood: '#7A4B2A', iron: '#3A414A', gem: '#FF3B6B', motif: 'medieval_heraldry'
    },
    emerald_court: {
      cloth: '#215E42', clothDark: '#133A28', trim: '#CFA052', gold: '#E8C468',
      wood: '#6E4726', iron: '#38424A', gem: '#FF9E2C', motif: 'elven_filigree'
    },
    arcane_indigo: {
      cloth: '#27346B', clothDark: '#161E42', trim: '#B8C4D0', gold: '#D8E2EC',
      wood: '#4B3A4E', iron: '#2E3440', gem: '#00E5FF', motif: 'desert_sunburst'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const clothW = tapestryWidth;
  const clothH = tapestryHeight;
  const clothThick = 0.014;
  const clothBottomY = hasTasselFringe ? 0.13 : 0.04;
  const clothTopY = clothBottomY + clothH;
  const rodY = clothTopY + 0.072;
  const hookY = rodY + 0.165;
  const rodZ = 0.095;
  const plateD = 0.022;
  const bracketX = clothW * 0.42;
  const rodHalfL = clothW * 0.5 + 0.14;
  const rRod = 0.022;
  const rFinial = 0.044;
  const rRing = 0.036;
  const rCord = 0.0085;
  const rBottomDowel = 0.017;
  const rRivet = 0.010;
  const ringCount = clothW >= 1.35 ? 7 : 5;
  const tasselCount = clothW >= 1.35 ? 9 : (clothW >= 1.05 ? 7 : 5);

  const L = strictLayout({
    clothW, clothH, clothThick, clothBottomY, clothTopY, rodY, hookY, rodZ, plateD,
    bracketX, rodHalfL, rRod, rFinial, rRing, rCord, rBottomDowel, rRivet, ringCount, tasselCount
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matCloth = makeMat('mat_tapestry_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matTassel = makeMat('mat_tapestry_tassel', 'cloth_accent', {
    color: pal.gold, roughness: 0.82, metalness: 0.04, microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_tapestry_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matIron = makeMat('mat_tapestry_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_tapestry_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGem = makeMat('mat_tapestry_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matTapestryWeave = makeCanvasDecal('mat_tapestry_weave', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cloth;
    ctx2d.fillRect(0, 0, w, h);

    for (let y = 0; y < h; y += 4) {
      ctx2d.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.055)';
      ctx2d.fillRect(0, y, w, 2);
    }
    for (let x = 0; x < w; x += 6) {
      ctx2d.fillStyle = 'rgba(0,0,0,0.03)';
      ctx2d.fillRect(x, 0, 2, h);
    }

    ctx2d.fillStyle = pal.clothDark;
    ctx2d.fillRect(0, 0, w, 24);
    ctx2d.fillRect(0, h - 24, w, 24);
    ctx2d.fillRect(0, 0, 22, h);
    ctx2d.fillRect(w - 22, 0, 22, h);

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.strokeStyle = pal.gold;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(42, 42, w - 84, h - 84);

    ctx2d.fillStyle = pal.gold;
    const corners = [[42, 42], [w - 42, 42], [42, h - 42], [w - 42, h - 42]];
    for (const [cx, cy] of corners) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - 16);
      ctx2d.lineTo(cx + 16, cy);
      ctx2d.lineTo(cx, cy + 16);
      ctx2d.lineTo(cx - 16, cy);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 4;
    for (const bandY of [88, h - 88]) {
      ctx2d.beginPath();
      ctx2d.moveTo(54, bandY);
      ctx2d.lineTo(w - 54, bandY);
      ctx2d.stroke();
      for (let bx = 70; bx <= w - 70; bx += 32) {
        ctx2d.fillStyle = pal.gold;
        ctx2d.beginPath();
        ctx2d.arc(bx, bandY, 4.5, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }

    ctx2d.save();
    ctx2d.translate(w * 0.14, h * 0.21);
    ctx2d.scale(0.72, 0.58);
    drawCivilizationMotif(ctx2d, w, h, pal.motif, {
      bgColor: pal.cloth,
      primaryColor: pal.trim,
      accentColor: pal.gold,
      transparentBg: true
    });
    ctx2d.restore();
  }, {
    width: 512,
    height: 512,
    roughness: 0.86,
    metalness: 0.02,
    transparent: false,
    doubleSide: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tapestry_cloth) matByName.mat_tapestry_cloth.color.set(p.cloth);
    if (matByName.mat_tapestry_tassel) matByName.mat_tapestry_tassel.color.set(p.gold);
    if (matByName.mat_tapestry_wood) matByName.mat_tapestry_wood.color.set(p.wood);
    if (matByName.mat_tapestry_iron) matByName.mat_tapestry_iron.color.set(p.iron);
    if (matByName.mat_tapestry_brass) matByName.mat_tapestry_brass.color.set(p.trim);
    if (matByName.mat_tapestry_gem) {
      matByName.mat_tapestry_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tapestry_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_tapestry_gem, gHex, 1.40);
    }
  });

  // 1. Rear wall cleat & twin forged iron mounting brackets (flush at z = 0)
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bracketX * 2.0 + 0.04, 0.044, 0.016, 0.005, 1, smoothVal));
  const wallCleat = markNamedPart(makeMesh('wall_cleat_bar', cleatGeo, matIron));
  wallCleat.position.set(0, L.rodY, 0.008);
  animGroup.add(wallCleat);
  cleatGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.095], [0.038, 0.055], [0.032, -0.085], [0, -0.125], [-0.032, -0.085], [-0.038, 0.055]],
    L.plateD, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 }
  ));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.052, 0.050, 0.008, 2, smoothVal));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const bx = sx * L.bracketX;

    const plate = markNamedPart(makeMesh(`bracket_plate_${side}`, plateGeo, matIron));
    plate.position.set(bx, L.rodY - 0.015, L.plateD * 0.5);
    animGroup.add(plate);

    for (const [rTag, ry] of [['top', L.rodY + 0.052], ['bot', L.rodY - 0.092]]) {
      const rivet = makeMesh(`bracket_rivet_${side}_${rTag}`, rivetGeo, matBrass);
      rivet.position.set(bx, ry, L.plateD + 0.002);
      animGroup.add(rivet);
    }

    const armGeo = makeTaperedTube(
      [
        [bx, L.rodY + 0.004, 0.008],
        [bx, L.rodY + 0.016, L.rodZ * 0.45],
        [bx, L.rodY - 0.004, L.rodZ * 0.85],
        [bx, L.rodY, L.rodZ + 0.004]
      ],
      [0.016, 0.013, 0.012, 0.014],
      10, 8, { profile: 'rect', aspect: 1.25 }
    );
    const arm = markNamedPart(makeMesh(`bracket_arm_${side}`, armGeo, matIron));
    animGroup.add(arm);
    armGeo.dispose();

    makeStrutBetween(
      `bracket_brace_${side}`,
      [bx, L.rodY - 0.095, 0.012],
      [bx, L.rodY - 0.008, L.rodZ - 0.014],
      [0.009, 0.008],
      matIron,
      { embed: 0.014, radialSeg: 8, parent: animGroup }
    );

    const cradle = makeMesh(`rod_cradle_${side}`, cradleGeo, matBrass);
    cradle.position.set(bx, L.rodY, L.rodZ);
    animGroup.add(cradle);
  }
  plateGeo.dispose();
  rivetGeo.dispose();
  cradleGeo.dispose();

  // 2. Top central wall hook & braided hanging cord
  const hookPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.042], [0.034, 0.014], [0.024, -0.036], [-0.024, -0.036], [-0.034, 0.014]],
    0.018, 0.004, { axis: 'z', cornerRadius: 0.005, bevelSegments: 2 }
  ));
  const hookPlate = markNamedPart(makeMesh('wall_hook_plate', hookPlateGeo, matIron));
  hookPlate.position.set(0, L.hookY, 0.009);
  animGroup.add(hookPlate);
  hookPlateGeo.dispose();

  const hookPegGeo = makeTaperedTube(
    [[0, L.hookY, 0.006], [0, L.hookY - 0.002, 0.026], [0, L.hookY + 0.016, 0.040]],
    [0.011, 0.009, 0.007], 8, 8
  );
  const hookPeg = markNamedPart(makeMesh('wall_hook_peg', hookPegGeo, matBrass));
  animGroup.add(hookPeg);
  hookPegGeo.dispose();

  const cordGeo = makeTaperedTube(
    [
      [-L.bracketX, L.rodY + L.rRod * 0.55, L.rodZ],
      [-L.bracketX * 0.52, L.rodY + 0.095, L.rodZ * 0.62],
      [0, L.hookY, 0.026],
      [L.bracketX * 0.52, L.rodY + 0.095, L.rodZ * 0.62],
      [L.bracketX, L.rodY + L.rRod * 0.55, L.rodZ]
    ],
    L.rCord, 20, 8
  );
  const hangingCord = markNamedPart(makeMesh('hanging_cord', cordGeo, matTassel));
  animGroup.add(hangingCord);
  cordGeo.dispose();

  // 3. Turned hanging rod & ornate sculpted finials with localized night gems
  const rodGeo = makeLatheProfile([
    [0, -L.rodHalfL],
    [L.rRod * 0.95, -L.rodHalfL],
    [L.rRod, -L.rodHalfL + 0.012],
    [L.rRod * 1.18, -L.bracketX - 0.024],
    [L.rRod * 1.18, -L.bracketX + 0.024],
    [L.rRod, -L.bracketX + 0.032],
    [L.rRod, L.bracketX - 0.032],
    [L.rRod * 1.18, L.bracketX - 0.024],
    [L.rRod * 1.18, L.bracketX + 0.024],
    [L.rRod, L.rodHalfL - 0.012],
    [L.rRod * 0.95, L.rodHalfL],
    [0, L.rodHalfL]
  ], 14);
  const hangingRod = markNamedPart(makeMesh('hanging_rod', rodGeo, matWood));
  hangingRod.rotation.z = -Math.PI * 0.5;
  hangingRod.position.set(0, L.rodY, L.rodZ);
  animGroup.add(hangingRod);
  rodGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rRod * 1.32, 0.004],
    [L.rRod * 1.32, 0.018],
    [L.rRod * 0.85, 0.026],
    [L.rFinial, 0.056],
    [L.rFinial * 0.92, 0.080],
    [L.rFinial * 0.42, 0.104],
    [L.rFinial * 0.20, 0.126],
    [0, 0.140]
  ], 14);
  const collarGeo = new THREE.TorusGeometry(L.rRod * 1.16, 0.008, 8, 14);
  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016, 0)));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const finial = markNamedPart(makeMesh(`finial_${side}`, finialGeo, matBrass));
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.rodHalfL - 0.008), L.rodY, L.rodZ);
    animGroup.add(finial);

    const collar = makeMesh(`finial_collar_${side}`, collarGeo, matIron);
    collar.rotation.y = Math.PI * 0.5;
    collar.position.set(sx * (L.rodHalfL - 0.014), L.rodY, L.rodZ);
    animGroup.add(collar);

    const fGem = makeMesh(`finial_gem_${side}`, finialGemGeo, matGem, false);
    fGem.position.set(sx * (L.rodHalfL + 0.058), L.rodY, L.rodZ + L.rFinial * 0.72);
    animGroup.add(fGem);
  }
  finialGeo.dispose();
  collarGeo.dispose();
  finialGemGeo.dispose();

  // 4. Forged hanging rings & stitched fabric loops bridging rod to tapestry header
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0075, 8, 16);
  const tabGeo = makeRoundedBox(0.044, 0.072, 0.022, 0.006, 2, smoothVal);

  for (let i = 0; i < L.ringCount; i++) {
    const frac = L.ringCount > 1 ? i / (L.ringCount - 1) : 0.5;
    const rx = (frac - 0.5) * (L.clothW * 0.86);

    const ring = makeMesh(`hanging_ring_${i}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, L.rodY - 0.004, L.rodZ);
    animGroup.add(ring);

    const tab = makeMesh(`fabric_tab_${i}`, tabGeo, matCloth);
    tab.position.set(rx, L.clothTopY + 0.018, L.rodZ);
    tab.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(tab);
  }
  ringGeo.dispose();
  tabGeo.dispose();

  // 5. Skinned woven tapestry cloth & pinned gilded header bar
  const tapestryPivot = markNamedPart(makeBonePivot('tapestry_pivot', animGroup, [0, L.clothTopY, L.rodZ], {
    role: 'cloth_root',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 18], z: [-10, 10] }
  }));

  const headerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clothW + 0.024, 0.046, 0.028, 0.008, 2, smoothVal));
  const headerBar = markNamedPart(makeMesh('tapestry_header_bar', headerBarGeo, matBrass));
  headerBar.position.set(0, -0.012, 0);
  tapestryPivot.add(headerBar);
  headerBarGeo.dispose();

  const clothGeo = makeSubdividedSheet(L.clothW, L.clothH, L.clothThick, {
    segX: 16,
    segY: 20,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.96,
    curveZ: 0.018,
    slopeZ: -0.006,
    pleatAmp: 0.011,
    pleatCount: 4,
    centered: false
  });
  const clothRig = bindAutoSkinByAxis('tapestry_cloth', clothGeo, matTapestryWeave, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: tapestryPivot,
    shadow: true
  });
  markNamedPart(clothRig.mesh);
  clothGeo.dispose();

  // 6. Optional upper-center heraldic crest medallion
  if (hasCrestMedallion) {
    const crestBackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.092], [0.074, 0.054], [0.068, -0.042], [0, -0.098], [-0.068, -0.042], [-0.074, 0.054]],
      0.024, 0.006, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 }
    ));
    const crestBack = markNamedPart(makeMesh('crest_backing_plate', crestBackGeo, matIron));
    crestBack.position.set(0, -0.022, 0.016);
    tapestryPivot.add(crestBack);
    crestBackGeo.dispose();

    const crestBezelGeo = new THREE.TorusGeometry(0.052, 0.012, 8, 18);
    const crestBezel = markNamedPart(makeMesh('crest_bezel_ring', crestBezelGeo, matBrass));
    crestBezel.position.set(0, -0.022, 0.030);
    tapestryPivot.add(crestBezel);
    crestBezelGeo.dispose();

    const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
    const crestGem = markNamedPart(makeMesh('crest_gem', crestGemGeo, matGem, false));
    crestGem.scale.set(0.92, 1.18, 0.65);
    crestGem.position.set(0, -0.022, 0.034);
    tapestryPivot.add(crestGem);
    crestGemGeo.dispose();

    const wingPts = [[0, 0.028], [0.088, 0.038], [0.118, 0.008], [0.082, -0.024], [0, -0.020]];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.016, 0.004, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const flank = makeMesh(`crest_flank_${sx > 0 ? 'l' : 'r'}`, wingGeo, matBrass);
      flank.position.set(sx * 0.058, -0.016, 0.018);
      if (sx < 0) flank.rotation.y = Math.PI;
      tapestryPivot.add(flank);
    }
    wingGeo.dispose();
  }

  // 7. Optional weighted bottom dowel & braided tassel fringe (mounted on clothRig.tipBone)
  if (hasTasselFringe && clothRig.tipBone) {
    const tipY = clothRig.tipLocalPos[1];
    const tipZ = clothRig.tipLocalPos[2];
    const dowelHalfL = L.clothW * 0.49 + 0.04;

    const dowelGeo = makeLatheProfile([
      [0, -dowelHalfL],
      [L.rBottomDowel, -dowelHalfL + 0.006],
      [L.rBottomDowel, dowelHalfL - 0.006],
      [0, dowelHalfL]
    ], 12);
    const bottomDowel = markNamedPart(makeMesh('bottom_dowel', dowelGeo, matWood));
    bottomDowel.rotation.z = -Math.PI * 0.5;
    bottomDowel.position.set(0, tipY + 0.008, tipZ);
    clothRig.tipBone.add(bottomDowel);
    dowelGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rBottomDowel * 1.24, 0.004],
      [L.rBottomDowel * 1.24, 0.022],
      [L.rBottomDowel * 0.72, 0.038],
      [0, 0.046]
    ], 10);
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`bottom_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
      cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(sx * (dowelHalfL - 0.006), tipY + 0.008, tipZ);
      clothRig.tipBone.add(cap);
    }
    capGeo.dispose();

    const knotGeo = new THREE.SphereGeometry(0.014, 8, 6);
    const skirtGeo = makeLatheProfile([
      [0, 0.010],
      [0.010, 0.008],
      [0.013, -0.006],
      [0.019, -0.036],
      [0.023, -0.068],
      [0.018, -0.076],
      [0, -0.078]
    ], 10);

    for (let i = 0; i < L.tasselCount; i++) {
      const frac = L.tasselCount > 1 ? i / (L.tasselCount - 1) : 0.5;
      const tx = (frac - 0.5) * (L.clothW * 0.88);
      const jitterZ = (rand() - 0.5) * 0.06;

      const knot = makeMesh(`tassel_knot_${i}`, knotGeo, matBrass);
      knot.position.set(tx, tipY - L.rBottomDowel * 0.65, tipZ);
      clothRig.tipBone.add(knot);

      const skirt = makeMesh(`tassel_skirt_${i}`, skirtGeo, matTassel);
      skirt.position.set(tx, tipY - L.rBottomDowel * 0.95, tipZ);
      skirt.rotation.z = jitterZ;
      clothRig.tipBone.add(skirt);
    }
    knotGeo.dispose();
    skirtGeo.dispose();
  }

  // 8. Sockets & Analytical Physics Collider
  addSocket('wall_mount', animGroup, [0, L.rodY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('crest_slot', tapestryPivot, [0, -0.022, 0.034], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_tapestry_body',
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