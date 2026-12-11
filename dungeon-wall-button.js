// Asset: dungeon_wall_button | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal carved stone escutcheon (wall-back), recessed iron collar, prismatic_slide rune plunger, optional forged iron guard cage.

export const meta = {
  id: 'dungeon_wall_button',
  name: 'Dungeon Wall Button',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.38,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'pressable_trigger', 'puzzle_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'button', 'switch', 'trap', 'trigger', 'rune', 'wall', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front center of pressable plunger cap for trigger impact or arcane status VFX',
    top_stack: 'Upper rim of wall plinth for hanging moss, small candles, or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_basalt',
      options: ['crypt_basalt', 'runic_moss', 'gilded_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthSize: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    hasIronCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressedAmount: {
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
      label: 'Crypt Basalt Switch',
      values: { colorway: 'crypt_basalt', accentColor: '', plinthSize: 0.48, hasIronCage: true, pressedAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mossy Stone Medallion',
      values: { colorway: 'runic_moss', accentColor: '', plinthSize: 0.36, hasIronCage: false, pressedAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Gilded Vault Trigger',
      values: { colorway: 'gilded_sanctum', accentColor: '', plinthSize: 0.62, hasIronCage: true, pressedAmount: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Activated Arcane Switch',
      values: { colorway: 'crypt_basalt', accentColor: '#00E5FF', plinthSize: 0.50, hasIronCage: true, pressedAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sanctum Seal Button',
      values: { colorway: 'gilded_sanctum', accentColor: '#FF9E2C', plinthSize: 0.54, hasIronCage: false, pressedAmount: 0.6, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'dungeon_floor_pressure_plate',
    'dungeon_wall_lever',
    'dungeon_iron_portcullis',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_basalt', 'runic_moss', 'gilded_sanctum'], 'crypt_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthSize = clamp(options.plinthSize, 0.36, 0.62, 0.48);
  const hasIronCage = options.hasIronCage !== undefined ? Boolean(options.hasIronCage) : true;
  const pressedAmount = clamp(options.pressedAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthSize, hasIronCage, pressedAmount, nightMode, scale: scaleVal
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
    crypt_basalt:   { stone: '#68707C', trimStone: '#4B525E', plunger: '#858E9C', iron: '#353C46', brass: '#CFA049', rune: '#00E5FF' },
    runic_moss:     { stone: '#626E64', trimStone: '#465249', plunger: '#7B8A7D', iron: '#3B4240', brass: '#B8964B', rune: '#56E39F' },
    gilded_sanctum: { stone: '#8B8376', trimStone: '#655D52', plunger: '#A89F90', iron: '#443E3A', brass: '#E2B44B', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_basalt;
  const runeHex = resolveHex(accentColor, pal.rune);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const S = scaleVal;
  const plateW = plinthSize * S;
  const plateH = plinthSize * 1.12 * S;
  const backD = 0.042 * S;
  const escW = plateW * 0.80;
  const escH = plateH * 0.78;
  const escD = 0.064 * S;
  const escBorder = Math.max(0.038 * S, plateW * 0.095);
  const recessDepth = 0.034 * S;
  const escCenterZ = backD + escD * 0.5 - 0.010 * S;
  const escFrontZ = escCenterZ + escD * 0.5;
  const recessFloorZ = escFrontZ - recessDepth;
  const rBtn = Math.min(escW, escH) * 0.27;
  const rCollarOut = rBtn + 0.032 * S;
  const rShaft = rBtn * 0.82;
  const pressTravel = 0.032 * S;
  const plungerBaseZ = recessFloorZ;
  const plungerCapFrontLocalZ = 0.088 * S;
  const L = strictLayout({
    S, plateW, plateH, backD, escW, escH, escD, escBorder, recessDepth,
    escCenterZ, escFrontZ, recessFloorZ, rBtn, rCollarOut, rShaft,
    pressTravel, plungerBaseZ, plungerCapFrontLocalZ, hasIronCage
  });

  const dayEmissiveLevel = 0.22 + pressedAmount * 0.24;
  const nightEmissiveLevel = 1.35 + pressedAmount * 0.35;

  const matStone = makeMat('mat_btn_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle', microKind: 'stone'
  });
  const matStoneTrim = makeMat('mat_btn_stone_trim', 'secondary_trim', {
    color: pal.trimStone, roughness: 0.82, metalness: 0.04, weathering: 'subtle', microKind: 'stone'
  });
  const matPlunger = makeMat('mat_btn_plunger', 'primary_surface', {
    color: pal.plunger, roughness: 0.56, metalness: 0.06, weathering: 'subtle', microKind: 'stone'
  });
  const matIron = makeMat('mat_btn_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matBrass = makeMat('mat_btn_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matRuneGlow = makeMat('mat_btn_rune_glow', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? nightEmissiveLevel : dayEmissiveLevel,
    dayEmissive: runeHex, dayEmissiveIntensity: dayEmissiveLevel,
    nightEmissive: runeHex, nightEmissiveIntensity: nightEmissiveLevel,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_btn_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#CFA049';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.33, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const r0 = w * 0.14;
      const r1 = i % 2 === 0 ? w * 0.33 : w * 0.25;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.26);
    ctx2d.lineTo(cx + w * 0.20, cy);
    ctx2d.lineTo(cx, cy + w * 0.26);
    ctx2d.lineTo(cx - w * 0.20, cy);
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.32,
    metalness: 0.22,
    emissive: runeHex,
    emissiveIntensity: nightMode ? nightEmissiveLevel * 0.75 : dayEmissiveLevel * 0.8,
    dayEmissive: runeHex,
    dayEmissiveIntensity: dayEmissiveLevel * 0.8,
    nightEmissive: runeHex,
    nightEmissiveIntensity: nightEmissiveLevel * 0.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_basalt;
    const gHex = rHex(applied.accentColor, p.rune);
    const pAmt = clamp(applied.pressedAmount, 0.0, 1.0, 0.0);
    const dInt = 0.22 + pAmt * 0.24;
    const nInt = 1.35 + pAmt * 0.35;
    if (matByName.mat_btn_stone) matByName.mat_btn_stone.color.set(p.stone);
    if (matByName.mat_btn_stone_trim) matByName.mat_btn_stone_trim.color.set(p.trimStone);
    if (matByName.mat_btn_plunger) matByName.mat_btn_plunger.color.set(p.plunger);
    if (matByName.mat_btn_iron) matByName.mat_btn_iron.color.set(p.iron);
    if (matByName.mat_btn_brass) matByName.mat_btn_brass.color.set(p.brass);
    if (matByName.mat_btn_rune_glow) {
      matByName.mat_btn_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_btn_rune_glow, gHex, dInt);
      setNightEmissive(matByName.mat_btn_rune_glow, gHex, nInt);
    }
    if (matByName.mat_btn_rune_decal) {
      setDayEmissive(matByName.mat_btn_rune_decal, gHex, dInt * 0.8);
      setNightEmissive(matByName.mat_btn_rune_decal, gHex, nInt * 0.75);
    }
  });

  // Primary: Octagonal carved stone backplate flush at z = 0
  const hw = L.plateW * 0.5;
  const hh = L.plateH * 0.5;
  const ch = Math.min(hw, hh) * 0.26;
  const octPts = [
    [-hw + ch, -hh], [hw - ch, -hh], [hw, -hh + ch], [hw, hh - ch],
    [hw - ch, hh], [-hw + ch, hh], [-hw, hh - ch], [-hw, -hh + ch]
  ];
  const backGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.backD, 0.011 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, creaseDeg: 38
  }));
  const backMesh = markNamedPart(makeMesh('wall_backplate', backGeo, matStone));
  backMesh.position.set(0, 0, L.backD * 0.5);
  animGroup.add(backMesh);
  backGeo.dispose();

  // Back-3/4 detail: Forged iron wall-anchor plate & mortise lugs
  const backBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.54, L.plateH * 0.54, 0.012 * S, 0.004 * S, 1, 2.8));
  const backBrace = makeMesh('wall_mount_brace', backBraceGeo, matIron);
  backBrace.position.set(0, 0, 0.007 * S);
  animGroup.add(backBrace);
  backBraceGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.016 * S, 0.006 * S, 1, 2.6));
  for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
    const lug = makeMesh(`back_lug_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, lugGeo, matStoneTrim);
    lug.position.set(sx * (hw * 0.56), sy * (hh * 0.56), 0.008 * S);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // Secondary: Recessed stone escutcheon housing the mechanism
  const escGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.escW, L.escH, L.escD, L.escBorder, L.recessDepth, 0.014 * S, { upAxis: '+z' }
  ));
  const escMesh = markNamedPart(makeMesh('stone_escutcheon', escGeo, matStoneTrim));
  escMesh.position.set(0, 0, L.escCenterZ);
  animGroup.add(escMesh);
  escGeo.dispose();

  // Secondary: Forged iron collar & brass trim ring framing the plunger
  const collarH = (L.escFrontZ - L.recessFloorZ) + 0.024 * S;
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollarOut, 0],
    [L.rCollarOut, collarH * 0.72],
    [L.rCollarOut - 0.008 * S, collarH],
    [L.rBtn + 0.006 * S, collarH],
    [L.rBtn + 0.006 * S, 0.006 * S],
    [0, 0.006 * S]
  ], lodSeg(24, 14)));
  const collarMesh = markNamedPart(makeMesh('button_collar', collarGeo, matIron));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, 0, L.recessFloorZ - 0.006 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(L.rBtn + 0.019 * S, 0.0085 * S, lodSeg(10, 6), lodSeg(24, 14));
  const collarRing = makeMesh('collar_brass_ring', collarRingGeo, matBrass);
  collarRing.position.set(0, 0, L.recessFloorZ - 0.006 * S + collarH - 0.004 * S);
  animGroup.add(collarRing);
  collarRingGeo.dispose();

  // Tertiary: 4 corner bosses + domed brass anchor bolts
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.024 * S, 0.009 * S, 2, smooth));
  const boltGeo = new THREE.SphereGeometry(0.013 * S, lodSeg(10, 6), lodSeg(8, 5));
  const cxCorner = hw - ch * 0.76;
  const cyCorner = hh - ch * 0.76;
  for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
    const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
    const boss = makeMesh(`corner_boss_${tag}`, bossGeo, matStone);
    boss.position.set(sx * cxCorner, sy * cyCorner, L.backD + 0.006 * S);
    boss.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(boss);

    const bolt = makeMesh(`corner_bolt_${tag}`, boltGeo, matBrass);
    bolt.position.set(sx * cxCorner, sy * cyCorner, L.backD + 0.019 * S);
    animGroup.add(bolt);
  }
  bossGeo.dispose();
  boltGeo.dispose();

  // Secondary/Focal: Top arcane status bezel & glowing indicator gem
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.026 * S], [0.044 * S, 0.026 * S], [0.032 * S, -0.026 * S], [-0.032 * S, -0.026 * S]],
    0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const statusBezel = markNamedPart(makeMesh('status_bezel', bezelGeo, matBrass));
  statusBezel.position.set(0, L.escH * 0.5 + 0.006 * S, L.escFrontZ - 0.006 * S);
  animGroup.add(statusBezel);
  bezelGeo.dispose();

  const statusGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const statusGem = markNamedPart(makeMesh('status_gem', statusGemGeo, matRuneGlow, false));
  statusGem.scale.set(1.15, 0.85, 0.75);
  statusGem.position.set(0, L.escH * 0.5 + 0.006 * S, L.escFrontZ + 0.011 * S);
  animGroup.add(statusGem);
  statusGemGeo.dispose();

  // Secondary: Bottom chiseled stone keystone & iron stud
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.056 * S, 0.028 * S], [0.056 * S, 0.028 * S], [0.038 * S, -0.032 * S], [-0.038 * S, -0.032 * S]],
    0.032 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const keystone = markNamedPart(makeMesh('bottom_keystone', keystoneGeo, matStone));
  keystone.position.set(0, -L.escH * 0.5 - 0.006 * S, L.escFrontZ - 0.008 * S);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  const bottomRivetGeo = new THREE.SphereGeometry(0.012 * S, lodSeg(10, 6), lodSeg(8, 5));
  const bottomRivet = makeMesh('bottom_rivet', bottomRivetGeo, matIron);
  bottomRivet.position.set(0, -L.escH * 0.5 - 0.008 * S, L.escFrontZ + 0.010 * S);
  animGroup.add(bottomRivet);
  bottomRivetGeo.dispose();

  // Kinetic Mechanism: Zeroed prismatic_slide plunger pivot + offset sink
  const plungerPivot = markNamedPart(mountPivotAtLocal('button_plunger_pivot', animGroup, [0, 0, L.plungerBaseZ], {
    role: 'button_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [-L.pressTravel, 0] },
    slideAxis: [0, 0, -1],
    defaultOpenRatio: pressedAmount
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'button_plunger_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, -pressedAmount * L.pressTravel]
  });

  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rShaft, 0],
    [L.rShaft, 0.052 * S],
    [L.rShaft * 0.90, 0.056 * S],
    [0, 0.056 * S]
  ], lodSeg(20, 12)));
  const plungerShaft = markNamedPart(makeMesh('plunger_shaft', shaftGeo, matIron));
  plungerShaft.rotation.x = Math.PI * 0.5;
  plungerShaft.position.set(0, 0, 0.004 * S);
  plungerOffset.add(plungerShaft);
  shaftGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBtn * 0.92, 0],
    [L.rBtn, 0.010 * S],
    [L.rBtn, 0.032 * S],
    [L.rBtn * 0.84, 0.044 * S],
    [0, 0.044 * S]
  ], lodSeg(24, 14)));
  const plungerCap = markNamedPart(makeMesh('plunger_cap', capGeo, matPlunger));
  plungerCap.rotation.x = Math.PI * 0.5;
  plungerCap.position.set(0, 0, L.plungerCapFrontLocalZ - 0.044 * S);
  plungerOffset.add(plungerCap);
  capGeo.dispose();

  const capBandGeo = new THREE.TorusGeometry(L.rBtn * 0.985, 0.0075 * S, lodSeg(10, 6), lodSeg(24, 14));
  const capBand = makeMesh('plunger_brass_band', capBandGeo, matBrass);
  capBand.position.set(0, 0, L.plungerCapFrontLocalZ - 0.022 * S);
  plungerOffset.add(capBand);
  capBandGeo.dispose();

  const decalDiam = L.rBtn * 1.46;
  mountSurfaceDecal('plunger_rune_decal', plungerCap, matRuneDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: plungerOffset
  });

  const centerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const centerGem = makeMesh('plunger_center_gem', centerGemGeo, matRuneGlow, false);
  centerGem.scale.set(1.0, 1.0, 0.55);
  centerGem.position.set(0, 0, L.plungerCapFrontLocalZ + 0.006 * S);
  plungerOffset.add(centerGem);
  centerGemGeo.dispose();

  // Structure Knob: Optional forged iron brow guard cage, corner straps & side rings
  if (L.hasIronCage) {
    const rArch = L.rCollarOut + 0.026 * S;
    const archPts = [];
    const archSteps = 9;
    for (let i = 0; i <= archSteps; i++) {
      const a = Math.PI * 0.08 + (i / archSteps) * (Math.PI * 0.84);
      archPts.push([
        Math.cos(a) * rArch,
        Math.sin(a) * rArch * 0.96,
        L.escFrontZ + 0.056 * S - Math.abs(Math.cos(a)) * 0.022 * S
      ]);
    }
    const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, 0.015 * S, lodSeg(18, 10), lodSeg(8, 6), {
      profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1]
    }));
    const cageArch = markNamedPart(makeMesh('cage_brow_arch', archGeo, matIron));
    animGroup.add(cageArch);
    archGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.052 * S, 0.072 * S, 0.006 * S, 1, 2.8));
    const cageRivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const sideLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.032 * S, 0.006 * S, 1, 2.6));
    const sideRingGeo = new THREE.TorusGeometry(0.034 * S, 0.008 * S, 8, lodSeg(16, 10));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const bx = sx * (rArch * Math.cos(Math.PI * 0.08));
      const by = rArch * Math.sin(Math.PI * 0.08) * 0.96;

      const bracket = makeMesh(`cage_bracket_${side}`, bracketGeo, matIron);
      bracket.position.set(bx, by, L.escFrontZ + 0.018 * S);
      animGroup.add(bracket);

      for (const ry of [-0.014 * S, 0.014 * S]) {
        const cr = makeMesh(`cage_rivet_${side}_${ry > 0 ? 't' : 'b'}`, cageRivetGeo, matBrass);
        cr.position.set(bx, by + ry, L.escFrontZ + 0.054 * S);
        animGroup.add(cr);
      }

      const sideLug = makeMesh(`side_lug_${side}`, sideLugGeo, matIron);
      sideLug.position.set(sx * (hw - 0.004 * S), -0.02 * S, L.backD * 0.62);
      animGroup.add(sideLug);

      const sideRing = makeMesh(`side_ring_${side}`, sideRingGeo, matBrass);
      sideRing.rotation.y = Math.PI * 0.5;
      sideRing.position.set(sx * (hw + 0.018 * S), -0.038 * S, L.backD * 0.62);
      animGroup.add(sideRing);
    }
    bracketGeo.dispose();
    cageRivetGeo.dispose();
    sideLugGeo.dispose();
    sideRingGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.048 * S, 0.005 * S, 1, 2.8));
    for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
      const strap = makeMesh(`iron_strap_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, strapGeo, matIron);
      strap.position.set(sx * (hw - ch * 0.42), sy * (hh - ch * 0.42), L.backD * 0.56);
      strap.rotation.z = sx * sy * -Math.PI * 0.25;
      animGroup.add(strap);
    }
    strapGeo.dispose();
  }

  addSocket('slot_1', plungerOffset, [0, 0, L.plungerCapFrontLocalZ + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, hh, L.backD * 0.6], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([backMesh, escMesh], {
    name: 'col_wall_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(plungerOffset, {
    name: 'col_button_plunger',
    type: 'box',
    parentNode: plungerOffset,
    layer: 'mechanism'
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