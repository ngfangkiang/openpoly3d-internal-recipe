// Asset: prisoner_transport_cage | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Heavy iron transport cage with hinged gate, hoist rig & lantern

export const meta = {
  id: 'prisoner_transport_cage',
  name: 'Prisoner Transport Cage',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['dungeon', 'prison', 'cage', 'transport', 'iron', 'prop', 'medieval', 'gate'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center floor inside the transport cage for placing a prisoner, crate, or captured creature',
    top_stack: 'Top roof deck of the cage for stacking guard supplies, chains, or lanterns',
    slot_1: 'Front-right lantern bracket mount for hanging lanterns or warning beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'imperial_brass', 'rusted_convoy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cageWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.10,
      max: 1.70,
      step: 0.10
    },
    hasRoofLanternAndShackles: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Iron Transport Cage',
      values: { colorway: 'forged_iron', accentColor: '', cageWidth: 1.35, hasRoofLanternAndShackles: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stripped Cell',
      values: { colorway: 'rusted_convoy', accentColor: '', cageWidth: 1.10, hasRoofLanternAndShackles: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Imperial Heavy Convoy Cage',
      values: { colorway: 'imperial_brass', accentColor: '', cageWidth: 1.70, hasRoofLanternAndShackles: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Watch Transport Cage',
      values: { colorway: 'forged_iron', accentColor: '#FF9E2C', cageWidth: 1.40, hasRoofLanternAndShackles: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Field Cage',
      values: { colorway: 'imperial_brass', accentColor: '#00E5FF', cageWidth: 1.50, hasRoofLanternAndShackles: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'heavy_iron_shackles',
    'guard_hanging_lantern',
    'wooden_prison_wagon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'imperial_brass', 'rusted_convoy'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cageWidth = clamp(options.cageWidth, 1.10, 1.70, 1.35);
  const hasRoofLanternAndShackles = options.hasRoofLanternAndShackles !== undefined ? Boolean(options.hasRoofLanternAndShackles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cageWidth, hasRoofLanternAndShackles, openAmount, nightMode, scale: scaleVal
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
    forged_iron:    { wood: '#7D5433', iron: '#383F48', trim: '#C89B4B', darkIron: '#262B32', glow: '#FF9E2C' },
    imperial_brass: { wood: '#6B4226', iron: '#434B56', trim: '#DDA944', darkIron: '#2B3038', glow: '#00E5FF' },
    rusted_convoy:  { wood: '#644834', iron: '#4F423B', trim: '#A97C4F', darkIron: '#332A26', glow: '#FF7B29' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cageW = cageWidth * S;
  const cageD = 1.22 * S;
  const skidH = 0.092 * S;
  const skidW = 0.115 * S;
  const floorThick = 0.084 * S;
  const floorTopY = skidH + floorThick;
  const cageH = 1.58 * S;
  const roofThick = 0.094 * S;
  const roofBotY = floorTopY + cageH;
  const roofTopY = roofBotY + roofThick;
  const postW = 0.082 * S;
  const postHalf = postW * 0.5;
  const halfW = cageW * 0.5;
  const halfD = cageD * 0.5;
  const rBar = 0.017 * S;
  const rRivet = 0.011 * S;
  const rRing = 0.046 * S;
  const rShackle = 0.036 * S;
  const rLantern = 0.072 * S;
  const doorW = cageW - postW * 2 - 0.020 * S;
  const doorH = cageH - 0.020 * S;
  const doorHingeX = -(halfW - postW);
  const doorHingeY = floorTopY + 0.010 * S;
  const doorHingeZ = halfD - postHalf;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
  const L = strictLayout({
    S, cageW, cageD, skidH, skidW, floorThick, floorTopY, cageH, roofThick,
    roofBotY, roofTopY, postW, postHalf, halfW, halfD, rBar, rRivet, rRing,
    rShackle, rLantern, doorW, doorH, doorHingeX, doorHingeY, doorHingeZ,
    smooth, hasRoofLanternAndShackles
  });

  const matWood = makeMat('mat_cage_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_cage_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matDarkIron = makeMat('mat_cage_dark_iron', 'metal_hardware', {
    color: pal.darkIron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82
  });
  const matTrim = makeMat('mat_cage_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_cage_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
  });
  const matGlow = makeMat('mat_cage_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cage_wood) matByName.mat_cage_wood.color.set(p.wood);
    if (matByName.mat_cage_iron) matByName.mat_cage_iron.color.set(p.iron);
    if (matByName.mat_cage_dark_iron) matByName.mat_cage_dark_iron.color.set(p.darkIron);
    if (matByName.mat_cage_trim) matByName.mat_cage_trim.color.set(p.trim);
    if (matByName.mat_cage_glow) {
      matByName.mat_cage_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cage_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_cage_glow, gHex, 1.55);
    }
  });

  // 1. Heavy transport skids & cross-bolsters
  const skidLen = L.cageD + 0.24 * S;
  const skidHalfL = skidLen * 0.5;
  const skidPts = [
    [-skidHalfL, L.skidH * 0.55],
    [-skidHalfL + 0.09 * S, 0],
    [skidHalfL - 0.09 * S, 0],
    [skidHalfL, L.skidH * 0.55],
    [skidHalfL - 0.03 * S, L.skidH],
    [-skidHalfL + 0.03 * S, L.skidH]
  ];
  const skidGeo = makeBeveledExtrude(skidPts, L.skidW, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 });
  const skidShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.012 * S, 0.022 * S, L.cageD + 0.04 * S, 0.006 * S, 1, L.smooth));
  const skidX = L.halfW - 0.17 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`cage_skid_${tag}`, skidGeo, matWood));
    skid.position.set(sx * skidX, 0, 0);
    animGroup.add(skid);

    const shoe = makeMesh(`cage_skid_shoe_${tag}`, skidShoeGeo, matDarkIron);
    shoe.position.set(sx * skidX, 0.011 * S, 0);
    animGroup.add(shoe);
  }
  skidGeo.dispose(); skidShoeGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageW - 0.08 * S, 0.044 * S, 0.072 * S, 0.008 * S, 1, L.smooth));
  for (const sz of [-1, 1]) {
    const bolster = makeMesh(`cage_bolster_${sz > 0 ? 'f' : 'b'}`, bolsterGeo, matDarkIron);
    bolster.position.set(0, L.skidH - 0.022 * S, sz * (L.halfD - 0.24 * S));
    animGroup.add(bolster);
  }
  bolsterGeo.dispose();

  // 2. Reinforced floor deck, plank strips & tie-down D-rings
  const floorFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageW + 0.028 * S, L.floorThick, L.cageD + 0.028 * S, 0.014 * S, 2, L.smooth));
  const floorFrame = markNamedPart(makeMesh('cage_floor_frame', floorFrameGeo, matIron));
  floorFrame.position.set(0, L.skidH + L.floorThick * 0.5, 0);
  animGroup.add(floorFrame);
  floorFrameGeo.dispose();

  const floorDeckGeo = makeRoundedBox(L.cageW - 0.06 * S, L.floorThick + 0.012 * S, L.cageD - 0.06 * S, 0.010 * S, 1, L.smooth);
  const floorDeck = markNamedPart(makeMesh('cage_floor_deck', floorDeckGeo, matWood));
  floorDeck.position.set(0, L.skidH + L.floorThick * 0.5 + 0.003 * S, 0);
  animGroup.add(floorDeck);
  floorDeckGeo.dispose();

  const plankCount = 5;
  const plankSpanW = (L.cageW - 0.16 * S) / plankCount;
  const plankGeo = makeRoundedBox(plankSpanW - 0.012 * S, 0.014 * S, L.cageD - 0.12 * S, 0.004 * S, 1, 2.3);
  for (let pi = 0; pi < plankCount; pi++) {
    const px = -(L.cageW - 0.16 * S) * 0.5 + plankSpanW * (pi + 0.5);
    const plank = makeMesh(`cage_floor_plank_${pi + 1}`, plankGeo, matWood);
    plank.position.set(px, L.floorTopY + 0.004 * S + (rand() - 0.5) * 0.002 * S, 0);
    animGroup.add(plank);
  }
  plankGeo.dispose();

  const tieRingGeo = new THREE.TorusGeometry(L.rRing, 0.011 * S, 8, 14);
  const tieLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.038 * S, 0.036 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lug = makeMesh(`cage_tie_lug_${tag}`, tieLugGeo, matTrim);
      lug.position.set(sx * (L.halfW + 0.016 * S), L.skidH + L.floorThick * 0.5, sz * (L.halfD - 0.12 * S));
      animGroup.add(lug);

      const ring = makeMesh(`cage_tie_ring_${tag}`, tieRingGeo, matDarkIron);
      ring.rotation.y = Math.PI * 0.5;
      ring.rotation.x = 0.25 * sz;
      ring.position.set(sx * (L.halfW + 0.044 * S), L.skidH + L.floorThick * 0.42, sz * (L.halfD - 0.12 * S));
      animGroup.add(ring);
    }
  }
  tieRingGeo.dispose(); tieLugGeo.dispose();

  // Center floor anchor ring
  const floorAnchorPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.068 * S, 0.016 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]
  ], 12));
  const floorAnchorPlate = makeMesh('cage_floor_anchor_plate', floorAnchorPlateGeo, matDarkIron);
  floorAnchorPlate.position.set(0, L.floorTopY + 0.004 * S, -0.18 * S);
  animGroup.add(floorAnchorPlate);
  floorAnchorPlateGeo.dispose();

  const floorAnchorRing = makeMesh('cage_floor_anchor_ring', new THREE.TorusGeometry(0.038 * S, 0.009 * S, 8, 12), matTrim);
  floorAnchorRing.rotation.x = Math.PI * 0.38;
  floorAnchorRing.position.set(0, L.floorTopY + 0.034 * S, -0.165 * S);
  animGroup.add(floorAnchorRing);

  // 3. Corner pillars, mid-rails, iron bars & rear hero detail
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.cageH + 0.036 * S, L.postW, 0.014 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.halfW - L.postHalf);
      const pz = sz * (L.halfD - L.postHalf);
      const post = markNamedPart(makeMesh(`cage_post_${tag}`, postGeo, matIron));
      post.position.set(px, L.floorTopY + L.cageH * 0.5, pz);
      animGroup.add(post);

      for (const ryFrac of [0.14, 0.50, 0.86]) {
        const riv = makeMesh(`cage_post_rivet_${tag}_${Math.round(ryFrac * 100)}`, rivetGeo, matTrim);
        riv.position.set(px + sx * (L.postHalf + 0.004 * S), L.floorTopY + L.cageH * ryFrac, pz + sz * (L.postHalf * 0.55));
        animGroup.add(riv);
      }
    }
  }
  postGeo.dispose();

  // Horizontal mid-height girth rails (left, right, rear) stepped slightly proud of bars
  const midRailY = L.floorTopY + L.cageH * 0.50;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.072 * S, L.cageD - L.postW * 1.6, 0.010 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const sideRail = markNamedPart(makeMesh(`cage_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matIron));
    sideRail.position.set(sx * (L.halfW - L.postHalf + 0.008 * S), midRailY, 0);
    animGroup.add(sideRail);
  }
  sideRailGeo.dispose();

  const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageW - L.postW * 1.6, 0.072 * S, 0.052 * S, 0.010 * S, 1, L.smooth));
  const rearRail = markNamedPart(makeMesh('cage_rear_rail', rearRailGeo, matIron));
  rearRail.position.set(0, midRailY, -(L.halfD - L.postHalf + 0.008 * S));
  animGroup.add(rearRail);
  rearRailGeo.dispose();

  // Vertical iron bars on Left, Right, Rear walls
  const barLen = L.cageH + 0.044 * S;
  const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, barLen, 8);
  const collarGeo = new THREE.CylinderGeometry(L.rBar * 1.55, L.rBar * 1.55, 0.034 * S, 8);

  const sideBarCount = 4;
  const sideSpanZ = L.cageD - L.postW * 2;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * (L.halfW - L.postHalf);
    for (let bi = 1; bi <= sideBarCount; bi++) {
      const bz = -sideSpanZ * 0.5 + (sideSpanZ * bi) / (sideBarCount + 1);
      const bar = makeMesh(`cage_side_bar_${tag}_${bi}`, barGeo, matDarkIron);
      bar.position.set(bx, L.floorTopY + L.cageH * 0.5, bz);
      animGroup.add(bar);

      const collar = makeMesh(`cage_side_collar_${tag}_${bi}`, collarGeo, matTrim);
      collar.position.set(bx, midRailY, bz);
      animGroup.add(collar);
    }
  }

  const rearBarCount = cageWidth >= 1.5 ? 5 : 4;
  const rearSpanX = L.cageW - L.postW * 2;
  const rearBarZ = -(L.halfD - L.postHalf);
  for (let ri = 1; ri <= rearBarCount; ri++) {
    const rx = -rearSpanX * 0.5 + (rearSpanX * ri) / (rearBarCount + 1);
    const bar = makeMesh(`cage_rear_bar_${ri}`, barGeo, matDarkIron);
    bar.position.set(rx, L.floorTopY + L.cageH * 0.5, rearBarZ);
    animGroup.add(bar);
  }
  barGeo.dispose(); collarGeo.dispose();

  // Rear lower armor kick-plate, diagonal X-braces & transport manifest decal (back-3/4 detail)
  const rearPlateH = L.cageH * 0.34;
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageW - L.postW * 1.7, rearPlateH, 0.028 * S, 0.008 * S, 1, L.smooth));
  const rearPlate = markNamedPart(makeMesh('cage_rear_kickplate', rearPlateGeo, matIron));
  rearPlate.position.set(0, L.floorTopY + rearPlateH * 0.5 + 0.006 * S, -(L.halfD - L.postHalf + 0.016 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const braceZ = -(L.halfD - L.postHalf + 0.024 * S);
  const braceX = L.halfW - L.postW - 0.02 * S;
  makeStrutBetween('cage_rear_xbrace_1', [-braceX, midRailY + 0.02 * S, braceZ], [braceX, L.roofBotY - 0.04 * S, braceZ], 0.013 * S, matDarkIron, { embed: 0.02 * S, parent: animGroup });
  makeStrutBetween('cage_rear_xbrace_2', [braceX, midRailY + 0.02 * S, braceZ], [-braceX, L.roofBotY - 0.04 * S, braceZ], 0.013 * S, matDarkIron, { embed: 0.02 * S, parent: animGroup });

  const matManifestDecal = makeCanvasDecal('mat_cage_manifest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F37';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C89B4B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E5C67E';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WARDEN CONVOY', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 52px monospace';
    ctx2d.fillText('CELL-07', w * 0.5, h * 0.78, w - 48);
  }, { width: 384, height: 192, roughness: 0.42, metalness: 0.20, transparent: false });
  mountSurfaceDecal('cage_rear_manifest', rearPlate, matManifestDecal, [0.46 * S, 0.22 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Reinforced roof frame & overhead crane hoist rig (top-down hero detail)
  const roofFrameGeo = makeRecessedPanel(L.cageW + 0.042 * S, L.roofThick, L.cageD + 0.042 * S, 0.095 * S, L.roofThick * 0.48, 0.014 * S, { upAxis: '+y' });
  const roofFrame = markNamedPart(makeMesh('cage_roof_frame', roofFrameGeo, matIron));
  roofFrame.position.set(0, L.roofBotY + L.roofThick * 0.5, 0);
  animGroup.add(roofFrame);
  roofFrameGeo.dispose();

  const roofRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageW - 0.14 * S, 0.028 * S, 0.046 * S, 0.006 * S, 1, L.smooth));
  for (const rz of [-L.halfD * 0.36, 0, L.halfD * 0.36]) {
    const rib = makeMesh(`cage_roof_rib_${Math.round((rz + 1) * 100)}`, roofRibGeo, matDarkIron);
    rib.position.set(0, L.roofTopY - 0.024 * S, rz);
    animGroup.add(rib);
  }
  roofRibGeo.dispose();

  // Central hoist hub + 4 corner gussets + 4 diagonal hoist rods
  const hoistHubY = L.roofTopY + 0.18 * S;
  const hoistHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.062 * S, 0.042 * S], [0.034 * S, 0.064 * S], [0, 0.064 * S]
  ], 12));
  const hoistHub = markNamedPart(makeMesh('cage_hoist_hub', hoistHubGeo, matTrim));
  hoistHub.position.set(0, hoistHubY - 0.032 * S, 0);
  animGroup.add(hoistHub);
  hoistHubGeo.dispose();

  const hoistRing = markNamedPart(makeMesh('cage_hoist_ring', new THREE.TorusGeometry(0.062 * S, 0.015 * S, 8, 16), matTrim));
  hoistRing.position.set(0, hoistHubY + 0.068 * S, 0);
  animGroup.add(hoistRing);

  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.072 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const gx = sx * (L.halfW - 0.05 * S);
      const gz = sz * (L.halfD - 0.05 * S);
      const gusset = makeMesh(`cage_roof_gusset_${tag}`, gussetGeo, matTrim);
      gusset.position.set(gx, L.roofTopY + 0.016 * S, gz);
      animGroup.add(gusset);

      makeStrutBetween(`cage_hoist_rod_${tag}`, [gx, L.roofTopY + 0.024 * S, gz], [0, hoistHubY, 0], 0.014 * S, matDarkIron, {
        embed: 0.022 * S, parent: animGroup
      });
    }
  }
  gussetGeo.dispose();

  // 5. Hinged front barred gate (door_l_pivot on -X post, swings outward toward +Z via -Y rotation)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'cage_gate_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const stileW = 0.054 * S;
  const gateDepth = 0.044 * S;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, gateDepth, 0.009 * S, 1, L.smooth));
  const stileL = markNamedPart(makeMesh('cage_door_stile_hinge', stileGeo, matIron));
  stileL.position.set(stileW * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(stileL);

  const stileR = markNamedPart(makeMesh('cage_door_stile_latch', stileGeo, matIron));
  stileR.position.set(L.doorW - stileW * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(stileR);
  stileGeo.dispose();

  const gateRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - stileW * 0.6, 0.062 * S, gateDepth + 0.008 * S, 0.009 * S, 1, L.smooth));
  for (const [rTag, ry] of [['bot', 0.042 * S], ['mid', L.doorH * 0.50], ['top', L.doorH - 0.042 * S]]) {
    const rail = makeMesh(`cage_door_rail_${rTag}`, gateRailGeo, matIron);
    rail.position.set(L.doorW * 0.5, ry, 0);
    doorOffset.add(rail);
  }
  gateRailGeo.dispose();

  const gateBarCount = cageWidth >= 1.5 ? 4 : 3;
  const gateInnerSpan = L.doorW - stileW * 2;
  const gateBarGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, L.doorH - 0.06 * S, 8);
  for (let gi = 1; gi <= gateBarCount; gi++) {
    const gx = stileW + (gateInnerSpan * gi) / (gateBarCount + 1);
    const gBar = makeMesh(`cage_door_bar_${gi}`, gateBarGeo, matDarkIron);
    gBar.position.set(gx, L.doorH * 0.5, 0);
    doorOffset.add(gBar);
  }
  gateBarGeo.dispose();

  // Barrel hinges bridging -X post & gate hinge stile
  const hingeGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.11 * S, 10);
  for (const [hTag, hy] of [['bot', L.doorH * 0.22], ['top', L.doorH * 0.78]]) {
    const hinge = makeMesh(`cage_door_hinge_${hTag}`, hingeGeo, matTrim);
    hinge.position.set(0, hy, gateDepth * 0.5 + 0.006 * S);
    doorOffset.add(hinge);
  }
  hingeGeo.dispose();

  // Lock box, heavy padlock & glowing security lock seal affordance on latch stile
  const lockX = L.doorW - stileW * 0.55;
  const lockY = L.doorH * 0.50;
  const lockBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.165 * S, 0.056 * S, 0.010 * S, 1, L.smooth));
  const lockBox = markNamedPart(makeMesh('cage_door_lock_box', lockBoxGeo, matTrim));
  lockBox.position.set(lockX, lockY, gateDepth * 0.5 + 0.012 * S);
  doorOffset.add(lockBox);
  lockBoxGeo.dispose();

  const padlockBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.042 * S], [0.044 * S, 0.042 * S], [0.038 * S, -0.054 * S], [0, -0.068 * S], [-0.038 * S, -0.054 * S]],
    0.034 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const padlockBody = markNamedPart(makeMesh('cage_door_padlock', padlockBodyGeo, matDarkIron));
  padlockBody.position.set(lockX, lockY - 0.068 * S, gateDepth * 0.5 + 0.046 * S);
  doorOffset.add(padlockBody);
  padlockBodyGeo.dispose();

  const padlockShackle = makeMesh('cage_door_padlock_shackle', new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 12, Math.PI), matTrim);
  padlockShackle.position.set(lockX, lockY - 0.024 * S, gateDepth * 0.5 + 0.046 * S);
  doorOffset.add(padlockShackle);

  const lockSealGem = markNamedPart(makeMesh('cage_door_lock_seal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matGlow, false));
  lockSealGem.position.set(lockX, lockY + 0.032 * S, gateDepth * 0.5 + 0.044 * S);
  doorOffset.add(lockSealGem);

  // Front gate identification tag
  const gateSignPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const gateSignPlate = makeMesh('cage_door_sign_plate', gateSignPlateGeo, matDarkIron);
  gateSignPlate.position.set(L.doorW * 0.44, L.doorH * 0.50, gateDepth * 0.5 + 0.008 * S);
  doorOffset.add(gateSignPlate);
  gateSignPlateGeo.dispose();

  const matGateTagDecal = makeCanvasDecal('mat_cage_gate_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5C451';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('UNIT-07', w * 0.5, h * 0.66, w - 32);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25, transparent: false });
  mountSurfaceDecal('cage_door_sign_decal', gateSignPlate, matGateTagDecal, [0.27 * S, 0.078 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 6. Optional interior bench, wall shackles & asymmetric front-right hanging transport lantern
  const lanternAnchorX = L.halfW + 0.22 * S;
  const lanternAnchorY = L.roofBotY - 0.16 * S;
  const lanternAnchorZ = L.halfD - L.postHalf + 0.04 * S;

  if (L.hasRoofLanternAndShackles) {
    // Interior prisoner bench along rear wall
    const benchW = L.cageW - L.postW * 2.6;
    const benchD = 0.26 * S;
    const benchY = L.floorTopY + 0.42 * S;
    const benchZ = -(L.halfD - L.postW - benchD * 0.5 - 0.03 * S);
    const benchTopGeo = makeRoundedBox(benchW, 0.046 * S, benchD, 0.009 * S, 1, L.smooth);
    const benchTop = markNamedPart(makeMesh('cage_interior_bench', benchTopGeo, matWood));
    benchTop.position.set(0, benchY, benchZ);
    animGroup.add(benchTop);
    benchTopGeo.dispose();

    const benchLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.42 * S, benchD - 0.04 * S, 0.008 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const bLeg = makeMesh(`cage_bench_leg_${sx > 0 ? 'l' : 'r'}`, benchLegGeo, matDarkIron);
      bLeg.position.set(sx * (benchW * 0.38), L.floorTopY + 0.21 * S, benchZ);
      animGroup.add(bLeg);
    }
    benchLegGeo.dispose();

    // Hanging wall shackles on rear interior mid-rail
    const shackleRingGeo = new THREE.TorusGeometry(L.rShackle, 0.009 * S, 8, 12);
    const chainLinkGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 10);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const shX = sx * (L.cageW * 0.22);
      const shZ = -(L.halfD - L.postW - 0.02 * S);
      for (let li = 0; li < 3; li++) {
        const link = makeMesh(`cage_shackle_chain_${tag}_${li + 1}`, chainLinkGeo, matDarkIron);
        link.position.set(shX, midRailY - 0.045 * S - li * 0.032 * S, shZ);
        link.rotation.y = (li % 2) * (Math.PI * 0.5);
        animGroup.add(link);
      }
      const cuff = markNamedPart(makeMesh(`cage_shackle_cuff_${tag}`, shackleRingGeo, matTrim));
      cuff.position.set(shX, midRailY - 0.165 * S, shZ);
      cuff.rotation.y = 0.28 * sx;
      animGroup.add(cuff);
    }
    shackleRingGeo.dispose(); chainLinkGeo.dispose();

    // Asymmetric hero accent: Forged hanging transport lantern on +X front post (clear of door sweep!)
    const postMountX = L.halfW - L.postHalf;
    const postMountZ = L.halfD - L.postHalf;
    const armCurve = [
      [postMountX, L.roofBotY - 0.05 * S, postMountZ],
      [L.halfW + 0.12 * S, L.roofBotY - 0.03 * S, postMountZ + 0.02 * S],
      [lanternAnchorX, L.roofBotY - 0.08 * S, lanternAnchorZ]
    ];
    const armGeo = makeTaperedTube(armCurve, [0.018 * S, 0.015 * S, 0.012 * S], 10, 8);
    const lanternArm = markNamedPart(makeMesh('cage_lantern_bracket', armGeo, matDarkIron));
    animGroup.add(lanternArm);
    armGeo.dispose();

    makeStrutBetween('cage_lantern_brace', [postMountX, L.roofBotY - 0.24 * S, postMountZ], [L.halfW + 0.13 * S, L.roofBotY - 0.05 * S, postMountZ + 0.02 * S], 0.011 * S, matDarkIron, {
      embed: 0.018 * S, parent: animGroup
    });

    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.11 * S], [0.032 * S, 0.105 * S], [0.092 * S, 0.045 * S], [0.098 * S, 0.022 * S], [0.078 * S, 0.018 * S], [0, 0.018 * S]
    ], 10));
    const lanternCap = markNamedPart(makeMesh('cage_lantern_cap', lanternCapGeo, matTrim));
    lanternCap.position.set(lanternAnchorX, lanternAnchorY + 0.05 * S, lanternAnchorZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.055 * S], [0.058 * S, -0.048 * S], [0.084 * S, -0.015 * S], [0.072 * S, 0], [0, 0]
    ], 10));
    const lanternBase = makeMesh('cage_lantern_base', lanternBaseGeo, matDarkIron);
    lanternBase.position.set(lanternAnchorX, lanternAnchorY - 0.11 * S, lanternAnchorZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.92, L.rLantern * 0.78, 0.165 * S, 8);
    const lanternGlass = makeMesh('cage_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(lanternAnchorX, lanternAnchorY - 0.028 * S, lanternAnchorZ);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0));
    const lanternCore = markNamedPart(makeMesh('cage_lantern_flame', lanternCoreGeo, matGlow, false));
    lanternCore.position.set(lanternAnchorX, lanternAnchorY - 0.032 * S, lanternAnchorZ);
    animGroup.add(lanternCore);
    lanternCoreGeo.dispose();
  }
  rivetGeo.dispose();

  // Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.01 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [lanternAnchorX, lanternAnchorY - 0.02 * S, lanternAnchorZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_cage_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_cage_door',
    type: 'box',
    parentNode: doorOffset,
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