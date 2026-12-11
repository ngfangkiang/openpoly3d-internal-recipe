// Asset: siege_weapon_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized medieval siege armory rack with hinged front ordnance locker, notched weapon cradles,
// optional pitched timber rain-hood, side shield, and glowing forged-iron camp lantern.

export const meta = {
  id: 'siege_weapon_rack',
  name: 'Siege Weapon Rack',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'weapon_storage', 'customizable_colorway'],
  sceneTags: ['dungeon', 'siege', 'armory', 'weapon_rack', 'medieval', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside front siege supply locker cavity for ammo, fire-pots, or loot pickups',
    top_stack: 'Top center of front supply locker lid for small props or scrolls',
    slot_1: 'Primary weapon cradle slot along upper crossbeam',
    slot_2: 'Left upright forged hook for hanging a siege shield or secondary weapon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironbound_oak',
      options: ['ironbound_oak', 'siege_crimson', 'obsidian_forged']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.05,
      max: 1.65,
      step: 0.10
    },
    weaponCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasCanopyHood: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ironbound Oak Siege Rack',
      values: { colorway: 'ironbound_oak', rackWidth: 1.35, weaponCount: 4, hasCanopyHood: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Rack',
      values: { colorway: 'obsidian_forged', rackWidth: 1.05, weaponCount: 2, hasCanopyHood: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Armory Rack',
      values: { colorway: 'siege_crimson', rackWidth: 1.65, weaponCount: 5, hasCanopyHood: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Watch Siege Rack',
      values: { colorway: 'obsidian_forged', rackWidth: 1.45, weaponCount: 4, hasCanopyHood: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Vanguard Rack',
      values: { colorway: 'siege_crimson', rackWidth: 1.25, weaponCount: 3, hasCanopyHood: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'siege_battering_ram',
    'ironbound_ammo_crate',
    'medieval_shield_stand',
    'war_camp_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeFlaredRoof, evalFlaredRoofY,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeDiamondBlade,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironbound_oak', 'siege_crimson', 'obsidian_forged'], 'ironbound_oak');
  const rackWidth = clamp(options.rackWidth, 1.05, 1.65, 1.35);
  const weaponCount = clampInt(options.weaponCount, 2, 5, 4);
  const hasCanopyHood = options.hasCanopyHood !== undefined ? Boolean(options.hasCanopyHood) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, rackWidth, weaponCount, hasCanopyHood, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });
  const sm = roleProfile.smoothness || 2.45;

  const PALETTES = {
    ironbound_oak:   { wood: '#8B5A32', darkWood: '#5D3B20', iron: '#3A414A', steel: '#B4C0CC', brass: '#D4A24C', leather: '#5A3A22', banner: '#9E323C', glow: '#FF9E2C' },
    siege_crimson:   { wood: '#7D492A', darkWood: '#4E2D1A', iron: '#363C45', steel: '#C2CDD8', brass: '#E0AF4F', leather: '#4B2F1E', banner: '#C93B4B', glow: '#FFB03A' },
    obsidian_forged: { wood: '#5A4A3E', darkWood: '#3B3028', iron: '#2A303A', steel: '#9AA8B8', brass: '#B89552', leather: '#3F2D22', banner: '#3B5C8C', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.ironbound_oak;

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackH = 1.66 * S;
  const baseD = 0.86 * S;
  const skidH = 0.08 * S;
  const skidW = 0.11 * S;
  const deckH = 0.052 * S;
  const deckCenterY = skidH + deckH * 0.5 - 0.010 * S;
  const deckTopY = deckCenterY + deckH * 0.5;
  const postW = 0.105 * S;
  const postD = 0.11 * S;
  const postX = rackW * 0.5 - postW * 0.65;
  const postZ = -0.15 * S;
  const weaponZ = postZ + postD * 0.5 + 0.078 * S;
  const upperRailY = rackH * 0.68;
  const troughH = 0.095 * S;
  const binW = rackW - postW * 2.15;
  const binH = 0.27 * S;
  const binD = 0.26 * S;
  const binCenterZ = 0.26 * S;
  const binBaseY = deckTopY - 0.010 * S;
  const lidH = 0.042 * S;
  const lidArchH = 0.042 * S;
  const lidHingeY = binBaseY + binH;
  const lidHingeZ = binCenterZ - binD * 0.5;

  const L = strictLayout({
    S, rackW, rackH, baseD, skidH, skidW, deckH, deckCenterY, deckTopY,
    postW, postD, postX, postZ, weaponZ, upperRailY, troughH,
    binW, binH, binD, binCenterZ, binBaseY, lidH, lidArchH, lidHingeY, lidHingeZ
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_rack_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_rack_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matBanner = makeMat('mat_rack_banner', 'cloth_accent', {
    color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8ECFF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.16, metalness: 0.08,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironbound_oak;
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_rack_banner) matByName.mat_rack_banner.color.set(p.banner);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.45);
    }
  });

  // 1. Primary Structural Base: Timber Skids & Plinth Deck
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.baseD, 0.016 * S, 2, sm);
  const skidShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, L.skidH * 0.72, 0.095 * S, 0.010 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skidX = sx * (L.rackW * 0.5 - L.skidW * 0.55);
    const skid = markNamedPart(makeMesh(`rack_skid_${tag}`, skidGeo, matDarkWood));
    skid.position.set(skidX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`rack_skid_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, skidShoeGeo, matIron);
      shoe.position.set(skidX, L.skidH * 0.44, sz * (L.baseD * 0.5 - 0.055 * S));
      animGroup.add(shoe);
    }
  }
  skidGeo.dispose();
  skidShoeGeo.dispose();

  const deckGeo = makeRoundedBox(L.rackW - 0.04 * S, L.deckH, L.baseD - 0.08 * S, 0.012 * S, 2, sm);
  const deckMesh = markNamedPart(makeMesh('rack_base_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.deckCenterY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // 2. Main A-Frame Timber Uprights, Crossbeams & Rear Braces
  const uprightH = L.rackH - L.deckTopY + 0.015 * S;
  const uprightGeo = makeRoundedBox(L.postW, uprightH, L.postD, 0.016 * S, 2, sm, 0.94);
  const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.058 * S, L.postD + 0.022 * S, 0.010 * S, 1, 3.0));
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028 * S, 0.048 * S, L.postD + 0.028 * S, 0.012 * S, 1, 3.0));

  let uprightL = null;
  let uprightR = null;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;
    const post = markNamedPart(makeMesh(`rack_upright_${tag}`, uprightGeo, matWood));
    post.position.set(px, L.deckTopY - 0.015 * S + uprightH * 0.5, L.postZ);
    animGroup.add(post);
    if (sx > 0) uprightL = post; else uprightR = post;

    const footCollar = makeMesh(`rack_post_collar_bot_${tag}`, postCollarGeo, matIron);
    footCollar.position.set(px, L.deckTopY + 0.032 * S, L.postZ);
    animGroup.add(footCollar);

    const midCollar = makeMesh(`rack_post_collar_mid_${tag}`, postCollarGeo, matIron);
    midCollar.position.set(px, L.upperRailY, L.postZ);
    animGroup.add(midCollar);

    const cap = makeMesh(`rack_post_cap_${tag}`, postCapGeo, matBrass);
    cap.position.set(px, L.rackH + 0.012 * S, L.postZ);
    animGroup.add(cap);

    const brace = makeStrutBetween(
      `rack_rear_brace_${tag}`,
      [px, L.deckTopY + 0.015 * S, -L.baseD * 0.40],
      [px, L.rackH * 0.58, L.postZ],
      0.038 * S,
      matDarkWood,
      { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(brace);
  }
  uprightGeo.dispose();
  postCollarGeo.dispose();
  postCapGeo.dispose();

  const backRailW = L.postX * 2 - L.postW * 0.6;
  const backRailGeo = makeRoundedBox(backRailW, 0.085 * S, 0.056 * S, 0.012 * S, 2, sm);
  const backRailLow = makeMesh('rack_back_rail_low', backRailGeo, matDarkWood);
  backRailLow.position.set(0, L.deckTopY + 0.36 * S, L.postZ - 0.016 * S);
  animGroup.add(backRailLow);

  const backRailHigh = makeMesh('rack_back_rail_high', backRailGeo, matDarkWood);
  backRailHigh.position.set(0, L.rackH - 0.16 * S, L.postZ - 0.016 * S);
  animGroup.add(backRailHigh);
  backRailGeo.dispose();

  // Rear diagonal iron cross-straps for rich back_34 view silhouette
  makeStrutBetween(
    'rack_back_xbrace_1',
    [-L.postX + 0.04 * S, L.deckTopY + 0.36 * S, L.postZ - 0.048 * S],
    [L.postX - 0.04 * S, L.rackH - 0.16 * S, L.postZ - 0.048 * S],
    0.016 * S,
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rack_back_xbrace_2',
    [L.postX - 0.04 * S, L.deckTopY + 0.36 * S, L.postZ - 0.048 * S],
    [-L.postX + 0.04 * S, L.rackH - 0.16 * S, L.postZ - 0.048 * S],
    0.016 * S,
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  // Upper Weapon Cradle Crossbeam & Lower Recessed Butt Trough
  const upperRailW = L.postX * 2 + L.postW * 0.25;
  const upperRailGeo = makeRoundedBox(upperRailW, 0.095 * S, 0.088 * S, 0.014 * S, 2, sm);
  const upperRail = markNamedPart(makeMesh('rack_upper_cradle_beam', upperRailGeo, matWood));
  upperRail.position.set(0, L.upperRailY, L.postZ + L.postD * 0.5 + 0.036 * S);
  animGroup.add(upperRail);
  upperRailGeo.dispose();

  const troughW = L.postX * 2 - L.postW * 1.15;
  const troughGeo = makeRecessedPanel(troughW, L.troughH, 0.145 * S, 0.024 * S, L.troughH * 0.62, 0.009 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('rack_butt_trough', troughGeo, matDarkWood));
  troughMesh.position.set(0, L.deckTopY + L.troughH * 0.5 - 0.010 * S, L.weaponZ);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  // 3. Front Hinged Siege Supply Locker (Hollow Cavity + Ordnance + Zeroed lid_pivot)
  const binGeo = makeRecessedPanel(L.binW, L.binH, L.binD, 0.034 * S, L.binH * 0.72, 0.012 * S, { upAxis: '+y' });
  const binMesh = markNamedPart(makeMesh('siege_supply_locker', binGeo, matWood));
  binMesh.position.set(0, L.binBaseY + L.binH * 0.5, L.binCenterZ);
  animGroup.add(binMesh);
  binGeo.dispose();

  const binCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.binH + 0.012 * S, 0.038 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bc = makeMesh(`locker_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, binCornerGeo, matIron);
      bc.position.set(sx * (L.binW * 0.5 - 0.010 * S), L.binBaseY + L.binH * 0.5, L.binCenterZ + sz * (L.binD * 0.5 - 0.010 * S));
      animGroup.add(bc);
    }
  }
  binCornerGeo.dispose();

  // Front Lock Plate, Glowing Rune Gem & Armory Crest Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.056 * S, 0.044 * S], [0.056 * S, 0.044 * S], [0.044 * S, -0.052 * S], [0, -0.074 * S], [-0.044 * S, -0.052 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('locker_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.042 * S, L.binCenterZ + L.binD * 0.5 + 0.007 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGem = makeMesh('locker_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matGlow, false);
  lockGem.position.set(0, L.lidHingeY - 0.042 * S, L.binCenterZ + L.binD * 0.5 + 0.022 * S);
  animGroup.add(lockGem);

  const matCrestDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#9E323C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#F2D078';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMORY IV', w * 0.5, h * 0.52, w - 56);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.20 });

  mountSurfaceDecal('locker_front_crest', binMesh, matCrestDecal, [Math.min(0.28 * S, L.binW * 0.38), 0.11 * S], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Interior Siege Ordnance (Iron Cannonballs + Pitch Bombs)
  const rBall = 0.048 * S;
  const ballGeo = new THREE.SphereGeometry(rBall, 12, 10);
  const fuseGeo = new THREE.CylinderGeometry(0.008 * S, 0.010 * S, 0.032 * S, 6);
  const ballCount = Math.max(3, Math.min(5, Math.floor((L.binW - 0.10 * S) / (rBall * 2.25))));
  const ballSpan = (ballCount - 1) * (rBall * 2.22);
  const binFloorY = L.binBaseY + L.binH * 0.28;
  for (let i = 0; i < ballCount; i++) {
    const bx = -ballSpan * 0.5 + i * (rBall * 2.22);
    const bz = L.binCenterZ + (i % 2 === 0 ? -0.018 * S : 0.018 * S);
    const ball = makeMesh(`locker_ordnance_${i + 1}`, ballGeo, i === Math.floor(ballCount / 2) ? matBrass : matIron);
    ball.position.set(bx, binFloorY + rBall * 0.92, bz);
    animGroup.add(ball);

    if (i === Math.floor(ballCount / 2)) {
      const cap = makeMesh('locker_ordnance_fuse', fuseGeo, matGlow, false);
      cap.position.set(bx, binFloorY + rBall * 1.92, bz);
      animGroup.add(cap);
    }
  }
  ballGeo.dispose();
  fuseGeo.dispose();

  // Hinged Lid Pivot (Zeroed Rest Pose + Full-Arc Clearance <= 72 deg)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.binW, L.binW * 1.01, L.lidH, L.binD, L.binD * 1.01, L.lidArchH, {
    hollow: true, wallThickness: 0.022 * S
  });
  const lidMesh = markNamedPart(makeMesh('locker_lid', lidGeo, matDarkWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.binD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.052 * S, 0.056 * S, L.lidH + 0.012 * S, L.binD + 0.018 * S, L.binD + 0.022 * S, L.lidArchH + 0.010 * S,
    { hollow: true, wallThickness: 0.018 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.binW * 0.30], [2, L.binW * 0.30]]) {
    const band = makeMesh(`locker_lid_band_${bIdx}`, lidBandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.binD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.072 * S, 0.018 * S, 0.006 * S, 1, 3.0));
  const hasp = makeMesh('locker_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.008 * S, L.binD + 0.012 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 4. Forged U-Yokes & Siege Weapons Array (weaponCount = 2..5)
  const yokeSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.046 * S, 0.074 * S, 0.006 * S, 1, 3.0));
  const yokeBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.052 * S, 0.022 * S, 0.006 * S, 1, 3.0));
  const weaponSpan = L.postX * 2 - L.postW * 2.2;
  const wBotY = L.deckTopY + 0.036 * S;
  const wMaxY = L.rackH - 0.14 * S;

  for (let i = 0; i < weaponCount; i++) {
    const t = weaponCount === 1 ? 0.5 : i / (weaponCount - 1);
    const wx = -weaponSpan * 0.5 + t * weaponSpan;

    // Forged Iron Cradle Yoke
    const yBack = makeMesh(`yoke_back_${i + 1}`, yokeBackGeo, matIron);
    yBack.position.set(wx, L.upperRailY, L.postZ + L.postD * 0.5 + 0.080 * S);
    animGroup.add(yBack);
    for (const ys of [-1, 1]) {
      const yProng = makeMesh(`yoke_prong_${i + 1}_${ys > 0 ? 'l' : 'r'}`, yokeSideGeo, matIron);
      yProng.position.set(wx + ys * 0.034 * S, L.upperRailY, L.weaponZ + 0.034 * S);
      animGroup.add(yProng);
    }

    const wGroup = makeGroup(`siege_weapon_${i + 1}`);
    wGroup.position.set(wx, wBotY, L.weaponZ);
    animGroup.add(wGroup);

    const wType = i % 5;
    if (wType === 0) {
      // Siege Halberd
      const haftH = (wMaxY - wBotY) * 0.86;
      const haftGeo = makeTaperedTube([[0, 0, 0], [0, haftH * 0.5, 0], [0, haftH, 0]], [0.020 * S, 0.022 * S, 0.019 * S], 10, 8, { capEnds: true });
      wGroup.add(markNamedPart(makeMesh(`halberd_haft_${i + 1}`, haftGeo, matDarkWood)));
      haftGeo.dispose();

      const axePts = [
        [0.016 * S, 0.11 * S], [0.105 * S, 0.135 * S], [0.125 * S, 0.04 * S],
        [0.108 * S, -0.095 * S], [0.016 * S, -0.075 * S]
      ];
      const axeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(axePts, 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
      const axe = makeMesh(`halberd_axe_${i + 1}`, axeGeo, matSteel);
      axe.position.set(0, haftH - 0.11 * S, 0);
      wGroup.add(axe);
      axeGeo.dispose();

      const beakPts = [[-0.014 * S, 0.036 * S], [-0.092 * S, 0.006 * S], [-0.014 * S, -0.026 * S]];
      const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beakPts, 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
      const beak = makeMesh(`halberd_beak_${i + 1}`, beakGeo, matIron);
      beak.position.set(0, haftH - 0.10 * S, 0);
      wGroup.add(beak);
      beakGeo.dispose();

      const spikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.20 * S, 0.032 * S, 0.040 * S, 0.016 * S, 0.25));
      const spike = makeMesh(`halberd_spike_${i + 1}`, spikeGeo, matSteel);
      spike.position.set(0, haftH - 0.015 * S, 0);
      wGroup.add(spike);
      spikeGeo.dispose();

      const collar = makeMesh(`halberd_collar_${i + 1}`, new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.045 * S, 8), matBrass);
      collar.position.set(0, haftH - 0.18 * S, 0);
      wGroup.add(collar);
    } else if (wType === 1) {
      // Breaching Siege Warhammer
      const haftH = (wMaxY - wBotY) * 0.90;
      const haftGeo = makeTaperedTube([[0, 0, 0], [0, haftH * 0.5, 0], [0, haftH, 0]], [0.022 * S, 0.024 * S, 0.023 * S], 10, 8, { capEnds: true });
      wGroup.add(markNamedPart(makeMesh(`maul_haft_${i + 1}`, haftGeo, matWood)));
      haftGeo.dispose();

      const gripGeo = makeRoundedBox(0.056 * S, 0.24 * S, 0.056 * S, 0.018 * S, 1, 2.6);
      const grip = makeMesh(`maul_grip_${i + 1}`, gripGeo, matLeather);
      grip.position.set(0, 0.28 * S, 0);
      wGroup.add(grip);
      gripGeo.dispose();

      const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.115 * S, 0.105 * S, 0.016 * S, 2, 2.8));
      const head = makeMesh(`maul_head_${i + 1}`, headGeo, matIron);
      head.position.set(0.012 * S, haftH - 0.085 * S, 0);
      wGroup.add(head);
      headGeo.dispose();

      const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.128 * S, 0.116 * S, 0.012 * S, 1, 3.0));
      const band = makeMesh(`maul_band_${i + 1}`, bandGeo, matBrass);
      band.position.set(0, haftH - 0.085 * S, 0);
      wGroup.add(band);
      bandGeo.dispose();

      const crownSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.026 * S, 0.11 * S, 6)));
      const crownSpike = makeMesh(`maul_spike_${i + 1}`, crownSpikeGeo, matSteel);
      crownSpike.position.set(0, haftH + 0.02 * S, 0);
      wGroup.add(crownSpike);
      crownSpikeGeo.dispose();
    } else if (wType === 2) {
      // Portable Iron-Capped Battering Pole
      const poleH = (wMaxY - wBotY) * 0.92;
      const poleGeo = makeTaperedTube([[0, 0, 0], [0, poleH * 0.65, 0], [0, poleH, 0]], [0.025 * S, 0.030 * S, 0.034 * S], 10, 10, { capEnds: true });
      wGroup.add(markNamedPart(makeMesh(`ram_pole_${i + 1}`, poleGeo, matDarkWood)));
      poleGeo.dispose();

      const ramCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.052 * S, 0.055 * S], [0.046 * S, 0.135 * S], [0.024 * S, 0.175 * S], [0, 0.185 * S]
      ], 10));
      const ramCap = makeMesh(`ram_head_cap_${i + 1}`, ramCapGeo, matIron);
      ramCap.position.set(0, poleH - 0.045 * S, 0);
      wGroup.add(ramCap);
      ramCapGeo.dispose();

      const ringGeo = new THREE.TorusGeometry(0.034 * S, 0.008 * S, 8, 12);
      for (const ry of [0.36 * S, 0.84 * S]) {
        const ring = makeMesh(`ram_ring_${i + 1}_${ry > 0.5 * S ? 'hi' : 'lo'}`, ringGeo, matBrass);
        ring.position.set(0, ry, 0.034 * S);
        wGroup.add(ring);
      }
      ringGeo.dispose();
    } else if (wType === 3) {
      // Heavy Siege Greatsword
      const gripH = 0.28 * S;
      const gripGeo = makeTaperedTube([[0, 0, 0], [0, gripH, 0]], [0.017 * S, 0.020 * S], 8, 8, { capEnds: true });
      wGroup.add(makeMesh(`sword_grip_${i + 1}`, gripGeo, matLeather));
      gripGeo.dispose();

      const pommel = makeMesh(`sword_pommel_${i + 1}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matBrass);
      pommel.position.set(0, 0.022 * S, 0);
      wGroup.add(pommel);

      const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.125 * S, 0.020 * S], [0.125 * S, 0.020 * S], [0.105 * S, -0.018 * S], [-0.105 * S, -0.018 * S]],
        0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
      ));
      const guard = makeMesh(`sword_guard_${i + 1}`, guardGeo, matIron);
      guard.position.set(0, gripH + 0.01 * S, 0);
      wGroup.add(guard);
      guardGeo.dispose();

      const bladeLen = (wMaxY - wBotY) - gripH - 0.02 * S;
      const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.056 * S, 0.048 * S, 0.018 * S, 0.16));
      const blade = markNamedPart(makeMesh(`sword_blade_${i + 1}`, bladeGeo, matSteel));
      blade.position.set(0, gripH + 0.018 * S, 0);
      wGroup.add(blade);
      bladeGeo.dispose();
    } else {
      // Flanged Siege Mace
      const haftH = (wMaxY - wBotY) * 0.84;
      const haftGeo = makeTaperedTube([[0, 0, 0], [0, haftH, 0]], [0.020 * S, 0.022 * S], 10, 8, { capEnds: true });
      wGroup.add(markNamedPart(makeMesh(`mace_haft_${i + 1}`, haftGeo, matWood)));
      haftGeo.dispose();

      const coreGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.16 * S, 8);
      const core = makeMesh(`mace_core_${i + 1}`, coreGeo, matIron);
      core.position.set(0, haftH + 0.04 * S, 0);
      wGroup.add(core);
      coreGeo.dispose();

      const flangePts = [[0.016 * S, 0.075 * S], [0.068 * S, 0.030 * S], [0.062 * S, -0.045 * S], [0.016 * S, -0.072 * S]];
      const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
      for (let f = 0; f < 4; f++) {
        const fl = makeMesh(`mace_flange_${i + 1}_${f + 1}`, flangeGeo, matSteel);
        fl.position.set(0, haftH + 0.04 * S, 0);
        fl.rotation.y = (f * Math.PI) * 0.5;
        wGroup.add(fl);
      }
      flangeGeo.dispose();
    }
  }
  yokeSideGeo.dispose();
  yokeBackGeo.dispose();

  // 5. Optional Pitched Timber Rain-Hood & Left-Side Siege Shield (Structure Knob)
  if (hasCanopyHood) {
    const hoodW = L.rackW + 0.24 * S;
    const hoodD = 0.58 * S;
    const hoodPitchH = 0.22 * S;
    const hoodBaseY = L.rackH - 0.02 * S;
    const hoodCenterZ = L.postZ + 0.04 * S;

    const hoodGeo = makeFlaredRoof(hoodW, hoodPitchH, hoodD, 0.046 * S, 0.028 * S, { ridgeAxis: 'x' });
    const hoodMesh = markNamedPart(makeMesh('rack_canopy_hood', hoodGeo, matDarkWood));
    hoodMesh.position.set(0, hoodBaseY, hoodCenterZ);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const ridgeLocalY = evalFlaredRoofY(0, 0, hoodW, hoodPitchH, hoodD, 0.028 * S, 'x');
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW + 0.03 * S, 0.042 * S, 0.056 * S, 0.010 * S, 1, 3.0));
    const ridge = makeMesh('rack_hood_ridge', ridgeGeo, matIron);
    ridge.position.set(0, hoodBaseY + ridgeLocalY + 0.016 * S, hoodCenterZ);
    animGroup.add(ridge);
    ridgeGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `rack_hood_corbel_${tag}`,
        [sx * L.postX, L.rackH - 0.26 * S, L.postZ],
        [sx * L.postX, hoodBaseY + 0.02 * S, hoodCenterZ + hoodD * 0.36],
        0.026 * S,
        matWood,
        { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Left-Side Mounted Siege Heater Shield (Hero Asymmetry)
    const shieldPts = [
      [-0.17 * S, 0.24 * S], [0.17 * S, 0.24 * S], [0.18 * S, 0.02 * S],
      [0.11 * S, -0.18 * S], [0, -0.26 * S], [-0.11 * S, -0.18 * S], [-0.18 * S, 0.02 * S]
    ];
    const shieldGeo = makeBeveledExtrude(shieldPts, 0.034 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 });
    const shieldX = L.postX + L.postW * 0.5 + 0.038 * S;
    const shieldY = L.rackH * 0.56;
    const shieldMesh = markNamedPart(makeMesh('rack_side_shield', shieldGeo, matBanner));
    shieldMesh.position.set(shieldX, shieldY, L.postZ + 0.02 * S);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.054 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5));
    const boss = makeMesh('rack_shield_boss', bossGeo, matBrass);
    boss.rotation.z = -Math.PI * 0.5;
    boss.position.set(shieldX + 0.016 * S, shieldY + 0.02 * S, L.postZ + 0.02 * S);
    animGroup.add(boss);
    bossGeo.dispose();

    makeStrutBetween(
      'rack_shield_peg',
      [L.postX, shieldY + 0.06 * S, L.postZ + 0.02 * S],
      [shieldX, shieldY + 0.06 * S, L.postZ + 0.02 * S],
      0.018 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 6. Right-Side Forged Hanging Armory Lantern (Hero Asymmetry + Night Mode Beacon)
  const armY = L.rackH * 0.80;
  const lanternX = -(L.postX + L.postW * 0.5 + 0.16 * S);
  makeStrutBetween(
    'lantern_arm_main',
    [-L.postX, armY, L.postZ],
    [lanternX - 0.03 * S, armY, L.postZ],
    0.018 * S,
    matIron,
    { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_arm_brace',
    [-L.postX, armY - 0.16 * S, L.postZ],
    [lanternX + 0.06 * S, armY, L.postZ],
    0.013 * S,
    matIron,
    { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_chain',
    [lanternX, armY, L.postZ],
    [lanternX, armY - 0.11 * S, L.postZ],
    0.010 * S,
    matIron,
    { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
  );

  const lanternY = armY - 0.21 * S;
  const lCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.088 * S, 0.068 * S, 6)));
  const lCap = markNamedPart(makeMesh('lantern_cap', lCapGeo, matIron));
  lCap.position.set(lanternX, lanternY + 0.095 * S, L.postZ);
  animGroup.add(lCap);
  lCapGeo.dispose();

  const lBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.115 * S, 0.008 * S, 1, 3.0));
  const lBase = makeMesh('lantern_base', lBaseGeo, matIron);
  lBase.position.set(lanternX, lanternY - 0.072 * S, L.postZ);
  animGroup.add(lBase);
  lBaseGeo.dispose();

  const lGlassGeo = makeRoundedBox(0.096 * S, 0.128 * S, 0.096 * S, 0.010 * S, 1, 2.8);
  const lGlass = makeMesh('lantern_glass', lGlassGeo, matGlass, false);
  lGlass.position.set(lanternX, lanternY + 0.008 * S, L.postZ);
  animGroup.add(lGlass);
  lGlassGeo.dispose();

  const lCoreGeo = new THREE.OctahedronGeometry(0.032 * S, 1);
  const lCore = makeMesh('lantern_ember_core', lCoreGeo, matGlow, false);
  lCore.position.set(lanternX, lanternY + 0.006 * S, L.postZ);
  animGroup.add(lCore);
  lCoreGeo.dispose();

  // Domed Brass Rivets on Front Crossbeam
  for (const rx of [-L.postX, 0, L.postX]) {
    const rv = makeMesh(`beam_rivet_${rx === 0 ? 'c' : (rx > 0 ? 'l' : 'r')}`, rivetGeo, matBrass);
    rv.position.set(rx, L.upperRailY, L.postZ + L.postD * 0.5 + 0.082 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.binBaseY + L.binH * 0.56, L.binCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.binD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.upperRailY, L.weaponZ], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool']
  });
  addSocket('slot_2', animGroup, [L.postX + L.postW * 0.5 + 0.05 * S, L.rackH * 0.56, L.postZ + 0.02 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['shield', 'weapon_melee']
  });

  addAutoCollider([deckMesh, uprightL, uprightR, upperRail], {
    name: 'col_rack_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(binMesh, {
    name: 'col_supply_locker',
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