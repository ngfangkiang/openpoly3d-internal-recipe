// Asset: mounted_bird_box | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'mounted_bird_box',
  name: 'Mounted Bird Box',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'customizable_colorway', 'night_luminaire'],
  sceneTags: ['birdhouse', 'bird_box', 'garden', 'camping', 'outdoor', 'wood', 'cozy', 'wall_mount'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow nest cavity for tiny collectibles, eggs, or glowing firefly pickups',
    top_stack: 'Atop the hinged gable roof ridge for perched birds, moss, or small garden props',
    slot_1: 'Front wooden perch peg for a perched songbird or hanging charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_cottage',
      options: ['cedar_cottage', 'sage_garden', 'birch_nordic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.42,
      step: 0.02
    },
    hasSeedTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMiniLantern: {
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
      label: 'Cedar Cottage Bird Box',
      values: { colorway: 'cedar_cottage', accentColor: '', boxWidth: 0.30, hasSeedTray: true, hasMiniLantern: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Nordic Nestbox',
      values: { colorway: 'birch_nordic', accentColor: '', boxWidth: 0.24, hasSeedTray: false, hasMiniLantern: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Sage Aviary Box',
      values: { colorway: 'sage_garden', accentColor: '', boxWidth: 0.42, hasSeedTray: true, hasMiniLantern: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Twilight Lantern Nestbox',
      values: { colorway: 'cedar_cottage', accentColor: '#FF9E2C', boxWidth: 0.32, hasSeedTray: true, hasMiniLantern: true, openAmount: 0.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open-Inspect Birch Box',
      values: { colorway: 'birch_nordic', accentColor: '#FFD166', boxWidth: 0.36, hasSeedTray: false, hasMiniLantern: true, openAmount: 0.80, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_garden_signpost',
    'hanging_bird_feeder',
    'camp_brass_lantern',
    'rustic_tree_stump_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_cottage', 'sage_garden', 'birch_nordic'], 'cedar_cottage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.24, 0.42, 0.30);
  const hasSeedTray = options.hasSeedTray !== undefined ? Boolean(options.hasSeedTray) : true;
  const hasMiniLantern = options.hasMiniLantern !== undefined ? Boolean(options.hasMiniLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, boxWidth, hasSeedTray, hasMiniLantern, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    cedar_cottage: { wood: '#9C6B3F', roof: '#5A3A22', trim: '#7A4F2B', brass: '#D4A24C', iron: '#3A414A', straw: '#C9A25B', egg: '#9AD4DE', glow: '#FF9E2C' },
    sage_garden:   { wood: '#6F8F72', roof: '#4A3728', trim: '#DFD6C3', brass: '#D9A74A', iron: '#363D44', straw: '#C8A86B', egg: '#BCE3E8', glow: '#FFB347' },
    birch_nordic:  { wood: '#D9C3A3', roof: '#4E5D6C', trim: '#8F6B48', brass: '#CFA052', iron: '#3C434D', straw: '#C49F5E', egg: '#A3D9CF', glow: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_cottage;
  const glowHex = resolveHex(accentColor, pal.glow);

  const boxW = boxWidth;
  const boxH = 0.34;
  const boxD = 0.25;
  const wallT = 0.026;
  const recessDepth = boxH * 0.78;
  const backThick = 0.024;
  const backW = boxW + 0.08;
  const backBotY = 0.0;
  const bodyBotY = 0.11;
  const bodyCenterY = bodyBotY + boxH * 0.5;
  const bodyTopY = bodyBotY + boxH;
  const backTopY = bodyTopY - 0.008;
  const bodyCenterZ = backThick + boxD * 0.5 - 0.004;
  const bodyFrontZ = bodyCenterZ + boxD * 0.5;
  const roofW = boxW + 0.12;
  const roofD = boxD + 0.095;
  const roofPitchH = 0.092;
  const roofThick = 0.024;
  const roofSag = 0.010;
  const lidHingeY = bodyTopY + 0.004;
  const lidHingeZ = backThick + 0.004;
  const holeY = bodyBotY + boxH * 0.64;
  const rHole = 0.036;
  const perchY = holeY - rHole - 0.030;
  const rPerch = 0.010;
  const perchLen = 0.072;
  const cavityFloorY = bodyTopY - recessDepth;
  const trayW = boxW * 0.90;
  const trayD = 0.115;
  const trayY = bodyBotY + 0.016;

  const L = strictLayout({
    boxW, boxH, boxD, wallT, recessDepth, backThick, backW, backBotY, backTopY,
    bodyBotY, bodyCenterY, bodyTopY, bodyCenterZ, bodyFrontZ,
    roofW, roofD, roofPitchH, roofThick, roofSag,
    lidHingeY, lidHingeZ, holeY, rHole, perchY, rPerch, perchLen,
    cavityFloorY, trayW, trayD, trayY, hasSeedTray, hasMiniLantern
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;
  const matWood = makeMat('mat_box_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
  const matRoof = makeMat('mat_roof_wood', 'secondary_trim', { color: pal.roof, roughness: 0.78, metalness: 0.02, microKind: 'roof_tiles', weathering: 'subtle' });
  const matTrim = makeMat('mat_trim_wood', 'wood_natural', { color: pal.trim, roughness: 0.70, metalness: 0.03 });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
  const matIron = makeMat('mat_iron_bracket', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matStraw = makeMat('mat_nest_straw', 'cloth_accent', { color: pal.straw, roughness: 0.90, metalness: 0.0, microKind: 'woven_basket' });
  const matEgg = makeMat('mat_egg_shell', 'primary_surface', { color: pal.egg, roughness: 0.36, metalness: 0.02 });
  const matHole = makeMat('mat_hole_dark', 'stone_mineral', { color: '#1B130E', roughness: 0.92, metalness: 0.0 });
  const matSeed = makeMat('mat_seed_mix', 'stone_mineral', { color: '#B58B4C', roughness: 0.88, metalness: 0.0 });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_cottage;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_box_wood) matByName.mat_box_wood.color.set(p.wood);
    if (matByName.mat_roof_wood) matByName.mat_roof_wood.color.set(p.roof);
    if (matByName.mat_trim_wood) matByName.mat_trim_wood.color.set(p.trim);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_iron_bracket) matByName.mat_iron_bracket.color.set(p.iron);
    if (matByName.mat_nest_straw) matByName.mat_nest_straw.color.set(p.straw);
    if (matByName.mat_egg_shell) matByName.mat_egg_shell.color.set(p.egg);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  // 1. Rear Wall-Mounting Backplate & Hardware
  const bpH = L.backTopY - L.backBotY;
  const bpHalfW = L.backW * 0.5;
  const bpEarW = bpHalfW + 0.022;
  const backplateGeo = makeBeveledExtrude([
    [-bpHalfW * 0.72, L.backBotY],
    [bpHalfW * 0.72, L.backBotY],
    [bpHalfW, L.backBotY + 0.045],
    [bpHalfW, L.bodyBotY + 0.05],
    [bpEarW, L.bodyBotY + 0.075],
    [bpEarW, L.bodyBotY + 0.175],
    [bpHalfW, L.bodyBotY + 0.20],
    [bpHalfW, L.backTopY],
    [-bpHalfW, L.backTopY],
    [-bpHalfW, L.bodyBotY + 0.20],
    [-bpEarW, L.bodyBotY + 0.175],
    [-bpEarW, L.bodyBotY + 0.075],
    [-bpHalfW, L.bodyBotY + 0.05],
    [-bpHalfW, L.backBotY + 0.045]
  ], L.backThick, 0.005, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 });
  const backplateMesh = markNamedPart(makeMesh('mount_backplate', backplateGeo, matTrim));
  backplateMesh.position.set(0, 0, L.backThick * 0.5);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const boltHeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.014, 0], [0.015, 0.006], [0.010, 0.013], [0, 0.014]
  ], 10));
  const washerGeo = makeLatheProfile([[0, 0], [0.020, 0], [0.020, 0.004], [0, 0.004]], 12);
  const boltCoords = [
    ['ear_l', bpHalfW + 0.002, L.bodyBotY + 0.125],
    ['ear_r', -(bpHalfW + 0.002), L.bodyBotY + 0.125],
    ['bot', 0, L.backBotY + 0.045]
  ];
  for (const [tag, bx, by] of boltCoords) {
    const washer = makeMesh(`mount_washer_${tag}`, washerGeo, matIron);
    washer.rotation.x = Math.PI * 0.5;
    washer.position.set(bx, by, L.backThick);
    animGroup.add(washer);

    const bolt = makeMesh(`mount_bolt_${tag}`, boltHeadGeo, matBrass);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(bx, by, L.backThick + 0.002);
    animGroup.add(bolt);
  }
  boltHeadGeo.dispose();
  washerGeo.dispose();

  const rearCleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backW * 0.72, 0.032, 0.010, 0.004, 1, 2.8));
  for (const [ci, cy] of [[1, L.bodyBotY + 0.055], [2, L.bodyBotY + 0.225]]) {
    const cleat = makeMesh(`mount_rear_cleat_${ci}`, rearCleatGeo, matIron);
    cleat.position.set(0, cy, 0.005);
    animGroup.add(cleat);
  }
  rearCleatGeo.dispose();

  // 2. Main Hollow Nesting Box & Corner Hardware
  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.recessDepth, 0.009, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('birdbox_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.bodyCenterY, L.bodyCenterZ);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const plinthGeo = makeRoundedBox(L.boxW + 0.024, 0.026, L.boxD + 0.020, 0.007, 2, smoothVal);
  const plinthMesh = markNamedPart(makeMesh('birdbox_base_trim', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.bodyBotY + 0.006, L.bodyCenterZ + 0.004);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, L.boxH - 0.022, 0.024, 0.006, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0065, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`box_corner_${cTag}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.boxW * 0.5 - 0.004), L.bodyCenterY + 0.004, L.bodyCenterZ + sz * (L.boxD * 0.5 - 0.004));
      animGroup.add(corner);
    }
    for (const [ri, ry] of [[1, L.bodyBotY + 0.06], [2, L.bodyTopY - 0.045]]) {
      const rivet = makeMesh(`box_rivet_${sx > 0 ? 'l' : 'r'}_${ri}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.boxW * 0.5 - 0.006), ry, L.bodyFrontZ + 0.008);
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 3. Entrance Hole, Brass Predator Guard & Turned Perch Peg
  const holeDiscGeo = makeLatheProfile([
    [0, 0], [L.rHole, 0], [L.rHole, 0.007], [0, 0.007]
  ], 18);
  const holeDisc = markNamedPart(makeMesh('entrance_hole', holeDiscGeo, matHole, false));
  holeDisc.rotation.x = Math.PI * 0.5;
  holeDisc.position.set(0, L.holeY, L.bodyFrontZ - 0.001);
  animGroup.add(holeDisc);
  holeDiscGeo.dispose();

  const guardRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHole + 0.007, 0.0085, 10, 20));
  const guardRing = markNamedPart(makeMesh('entrance_predator_guard', guardRingGeo, matBrass));
  guardRing.position.set(0, L.holeY, L.bodyFrontZ + 0.005);
  animGroup.add(guardRing);
  guardRingGeo.dispose();

  const guardScrewGeo = new THREE.SphereGeometry(0.0042, 6, 5);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const screw = makeMesh(`guard_screw_${i + 1}`, guardScrewGeo, matIron);
    screw.position.set(Math.cos(ang) * (L.rHole + 0.011), L.holeY + Math.sin(ang) * (L.rHole + 0.011), L.bodyFrontZ + 0.012);
    animGroup.add(screw);
  }
  guardScrewGeo.dispose();

  const perchCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPerch * 1.9, 0], [L.rPerch * 1.8, 0.008], [L.rPerch * 1.3, 0.012], [0, 0.012]
  ], 12));
  const perchCollar = makeMesh('perch_collar', perchCollarGeo, matBrass);
  perchCollar.rotation.x = Math.PI * 0.5;
  perchCollar.position.set(0, L.perchY, L.bodyFrontZ - 0.002);
  animGroup.add(perchCollar);
  perchCollarGeo.dispose();

  const perchGeo = makeLatheProfile([
    [0, -0.014],
    [L.rPerch, -0.014],
    [L.rPerch * 0.96, L.perchLen * 0.65],
    [L.rPerch * 1.28, L.perchLen * 0.84],
    [L.rPerch * 1.15, L.perchLen * 0.96],
    [0, L.perchLen]
  ], 12);
  const perchMesh = markNamedPart(makeMesh('perch_peg', perchGeo, matTrim));
  perchMesh.rotation.x = Math.PI * 0.5;
  perchMesh.position.set(0, L.perchY, L.bodyFrontZ);
  animGroup.add(perchMesh);
  perchGeo.dispose();

  // 4. Side Wood Plaque & Engraved Decal (+X side)
  const plaqueGeo = makeRoundedBox(0.014, 0.088, 0.135, 0.004, 1, 2.6);
  const plaqueMesh = markNamedPart(makeMesh('side_plaque_board', plaqueGeo, matTrim));
  plaqueMesh.position.set(L.boxW * 0.5 + 0.005, L.bodyCenterY + 0.012, L.bodyCenterZ);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_birdbox_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#52341D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEST 01', w * 0.5, h * 0.42, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('SANCTUARY', w * 0.5, h * 0.74, w - 44);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12 });
  mountSurfaceDecal('side_plaque_decal', plaqueMesh, matPlaqueDecal, [0.112, 0.068], {
    face: '+x',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 5. Interior Woven Nest & Speckled Eggs (revealed on lid open)
  const rNest = Math.min(L.boxW, L.boxD) * 0.34;
  const nestGeo = makeLatheProfile([
    [0, 0],
    [rNest * 0.85, 0],
    [rNest, 0.022],
    [rNest * 0.96, 0.052],
    [rNest * 0.78, 0.056],
    [rNest * 0.62, 0.026],
    [0, 0.018]
  ], 16);
  const nestMesh = markNamedPart(makeMesh('interior_nest_bowl', nestGeo, matStraw));
  nestMesh.position.set(0, L.cavityFloorY - 0.002, L.bodyCenterZ);
  animGroup.add(nestMesh);
  nestGeo.dispose();

  const eggGeo = makeLatheProfile([
    [0, 0], [0.012, 0.003], [0.017, 0.013], [0.015, 0.026], [0.008, 0.036], [0, 0.039]
  ], 10);
  const eggOffsets = [
    [-0.019, 0.010, 0.25, 0.4],
    [0.018, 0.008, -0.30, 1.8],
    [0.001, -0.018, 0.22, 3.1]
  ];
  for (let i = 0; i < eggOffsets.length; i++) {
    const [ex, ez, tilt, yaw] = eggOffsets[i];
    const egg = makeMesh(`interior_egg_${i + 1}`, eggGeo, matEgg);
    egg.position.set(ex, L.cavityFloorY + 0.018, L.bodyCenterZ + ez);
    egg.rotation.set(tilt + (rand() - 0.5) * 0.12, yaw, (rand() - 0.5) * 0.14);
    animGroup.add(egg);
  }
  eggGeo.dispose();

  // 6. Optional Front Seed Feeder Tray (Structure Knob #1)
  if (L.hasSeedTray) {
    const trayZ = L.bodyFrontZ + L.trayD * 0.5 - 0.008;
    const trayDeckGeo = makeRoundedBox(L.trayW, 0.018, L.trayD, 0.005, 2, smoothVal);
    const trayDeck = markNamedPart(makeMesh('seed_tray_deck', trayDeckGeo, matTrim));
    trayDeck.position.set(0, L.trayY, trayZ);
    animGroup.add(trayDeck);
    trayDeckGeo.dispose();

    const railH = 0.024;
    const railT = 0.014;
    const frontRailGeo = makeRoundedBox(L.trayW, railH, railT, 0.004, 1, 2.6);
    const frontRail = makeMesh('seed_tray_rail_f', frontRailGeo, matWood);
    frontRail.position.set(0, L.trayY + railH * 0.5 + 0.004, trayZ + L.trayD * 0.5 - railT * 0.5);
    animGroup.add(frontRail);
    frontRailGeo.dispose();

    const sideRailGeo = makeRoundedBox(railT, railH, L.trayD - railT * 0.5, 0.004, 1, 2.6);
    for (const sx of [-1, 1]) {
      const sRail = makeMesh(`seed_tray_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matWood);
      sRail.position.set(sx * (L.trayW * 0.5 - railT * 0.5), L.trayY + railH * 0.5 + 0.004, trayZ - railT * 0.25);
      animGroup.add(sRail);

      makeStrutBetween(
        `seed_tray_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.trayW * 0.34), L.trayY - 0.052, L.bodyFrontZ - 0.008],
        [sx * (L.trayW * 0.34), L.trayY - 0.004, trayZ + L.trayD * 0.28],
        0.007,
        matIron,
        { embed: 0.012, radialSeg: 8, parent: animGroup }
      );
    }
    sideRailGeo.dispose();

    const seedGeo = makeSmoothBlob(0.038, {
      wSeg: 10, hSeg: 7, amp: 0.09, freq: 3.4, scaleX: (L.trayW * 0.38) / 0.038, scaleY: 0.42, scaleZ: 0.85, seed: 19
    });
    const seedMound = markNamedPart(makeMesh('seed_tray_mound', seedGeo, matSeed));
    seedMound.position.set(0, L.trayY + 0.014, trayZ - 0.004);
    animGroup.add(seedMound);
    seedGeo.dispose();
  }

  // 7. Optional Asymmetric Side-Hung Brass Mini Lantern (Structure Knob #2)
  if (L.hasMiniLantern) {
    const wallX = -L.boxW * 0.5;
    const hookY = L.bodyCenterY + 0.055;
    const hookZ = L.bodyCenterZ + 0.020;
    const lanternX = wallX - 0.082;

    const bracketPts = [
      [wallX + 0.018, hookY - 0.010, hookZ],
      [wallX - 0.025, hookY + 0.005, hookZ],
      [wallX - 0.062, hookY + 0.020, hookZ],
      [lanternX, hookY + 0.016, hookZ],
      [lanternX, hookY - 0.006, hookZ]
    ];
    const bracketGeo = makeTaperedTube(bracketPts, [0.008, 0.007, 0.0065, 0.006, 0.0055], 14, 8, { capEnds: true });
    const bracketMesh = markNamedPart(makeMesh('lantern_hook_bracket', bracketGeo, matIron));
    animGroup.add(bracketMesh);
    bracketGeo.dispose();

    makeStrutBetween(
      'lantern_hook_brace',
      [wallX + 0.014, hookY - 0.064, hookZ],
      [wallX - 0.048, hookY + 0.008, hookZ],
      0.0055,
      matIron,
      { embed: 0.012, radialSeg: 8, parent: animGroup }
    );

    const ringGeo = new THREE.TorusGeometry(0.011, 0.0032, 6, 12);
    const lanternRing = makeMesh('lantern_bail_ring', ringGeo, matBrass);
    lanternRing.position.set(lanternX, hookY - 0.014, hookZ);
    animGroup.add(lanternRing);
    ringGeo.dispose();

    const lanternTopY = hookY - 0.024;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.036, 0], [0.034, 0.009], [0.020, 0.022], [0.010, 0.028], [0, 0.030]
    ], 12));
    const capMesh = markNamedPart(makeMesh('lantern_cap', capGeo, matBrass));
    capMesh.position.set(lanternX, lanternTopY - 0.026, hookZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    const rLantern = 0.024;
    const coreH = 0.056;
    const coreGeo = makeLatheProfile([
      [0, 0], [rLantern * 0.85, 0], [rLantern, coreH * 0.45], [rLantern * 0.90, coreH], [0, coreH]
    ], 12);
    const coreMesh = markNamedPart(makeMesh('lantern_glow_core', coreGeo, matLanternCore, false));
    coreMesh.position.set(lanternX, lanternTopY - 0.026 - coreH, hookZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.016], [0.012, -0.008], [0.032, 0], [0.032, 0.010], [0, 0.010]
    ], 12));
    const baseMesh = makeMesh('lantern_base', baseGeo, matBrass);
    baseMesh.position.set(lanternX, lanternTopY - 0.026 - coreH - 0.006, hookZ);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
      const sx = lanternX + Math.cos(ang) * (rLantern + 0.004);
      const sz = hookZ + Math.sin(ang) * (rLantern + 0.004);
      makeStrutBetween(
        `lantern_cage_bar_${i + 1}`,
        [sx, lanternTopY - 0.024, sz],
        [sx, lanternTopY - 0.026 - coreH, sz],
        0.0032,
        matIron,
        { embed: 0.006, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 8. Hinged Gable Roof Lid (Zeroed Rest Pose + Full-Arc Clearance)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-68, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const roofCenterZ = L.roofD * 0.5;
  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' });
  const roofMesh = markNamedPart(makeMesh('birdbox_roof', roofGeo, matRoof));
  roofMesh.position.set(0, 0.002, roofCenterZ);
  lidOffset.add(roofMesh);
  roofGeo.dispose();

  const peakY = evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'z') + 0.002;
  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.026, L.roofD + 0.014, 0.007, 2, smoothVal));
  const ridgeMesh = markNamedPart(makeMesh('roof_ridge_cap', ridgeGeo, matTrim));
  ridgeMesh.position.set(0, peakY + 0.006, roofCenterZ);
  lidOffset.add(ridgeMesh);
  ridgeGeo.dispose();

  const gableFillGeo = makeBeveledExtrude([
    [-L.boxW * 0.48, 0],
    [L.boxW * 0.48, 0],
    [0, L.roofPitchH * 0.86]
  ], 0.018, 0.004, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 });
  for (const [gTag, gz] of [['f', L.boxD - 0.014], ['b', 0.016]]) {
    const gable = makeMesh(`roof_gable_infill_${gTag}`, gableFillGeo, matWood);
    gable.position.set(0, 0.002, gz);
    lidOffset.add(gable);
  }
  gableFillGeo.dispose();

  const cleatBarGeo = makeRoundedBox(0.056, 0.010, 0.016, 0.003, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const cz = roofCenterZ + (i - 1) * (L.roofD * 0.28);
    const bar = makeMesh(`roof_ridge_cleat_${i + 1}`, cleatBarGeo, matBrass);
    bar.position.set(0, peakY + 0.016, cz);
    lidOffset.add(bar);
  }
  cleatBarGeo.dispose();

  // Rear Hinge Straps & Front Latch Hardware
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.010, 0.048, 0.003, 1, 2.6));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.0085, 0.0085, 0.038, 10);
  for (const sx of [-1, 1]) {
    const hx = sx * (L.boxW * 0.30);
    const leaf = makeMesh(`lid_hinge_strap_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matIron);
    leaf.position.set(hx, 0.002, 0.024);
    lidOffset.add(leaf);

    const barrel = makeMesh(`lid_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(barrel);
  }
  hingeLeafGeo.dispose();
  hingeBarrelGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.046, 0.012, 0.004, 1, 2.8));
  const haspMesh = makeMesh('lid_front_hasp', haspGeo, matBrass);
  haspMesh.position.set(0, -0.016, L.boxD + 0.008);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  const stapleGeo = new THREE.TorusGeometry(0.009, 0.003, 6, 10);
  const stapleMesh = makeMesh('box_front_staple', stapleGeo, matBrass);
  stapleMesh.rotation.y = Math.PI * 0.5;
  stapleMesh.position.set(0, L.bodyTopY - 0.022, L.bodyFrontZ + 0.006);
  animGroup.add(stapleMesh);
  stapleGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.055, L.bodyCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, peakY + 0.020, roofCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.perchY + L.rPerch + 0.004, L.bodyFrontZ + L.perchLen * 0.65], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([backplateMesh, bodyMesh], {
    name: 'col_birdbox_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(roofMesh, {
    name: 'col_birdbox_roof',
    type: 'box',
    parentNode: lidOffset,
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