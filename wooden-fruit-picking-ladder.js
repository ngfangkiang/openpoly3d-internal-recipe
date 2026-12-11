// Asset: wooden_fruit_picking_ladder | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Orchard 3-legged wooden fruit picking ladder with hinged top caddy, brass lantern, and harvest basket.
// Rig: hinge_mechanism (lid_pivot at upper-rear rim of top caddy, zeroed rest pose, bottom-only align).

export const meta = {
  id: 'wooden_fruit_picking_ladder',
  name: 'Wooden Fruit Picking Ladder',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'harvest_station', 'customizable_colorway'],
  sceneTags: ['orchard', 'farm', 'ladder', 'wood', 'fruit', 'harvest', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top wooden caddy cavity for pruning tools, twine, or picked fruit',
    top_stack: 'Top center of closed caddy lid for placing a small basket or lantern',
    slot_1: 'Right rail iron hook mount for hanging a fruit basket or harvest satchel'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orchard_oak',
      options: ['orchard_oak', 'weathered_cedar', 'painted_barn']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ladderHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.65,
      max: 2.55,
      step: 0.10
    },
    rungCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 5,
      max: 8,
      step: 1
    },
    hasHarvestGear: {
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
      label: 'Orchard Oak Ladder',
      values: { colorway: 'orchard_oak', accentColor: '', ladderHeight: 2.10, rungCount: 6, hasHarvestGear: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Short Bare Cedar Ladder',
      values: { colorway: 'weathered_cedar', accentColor: '', ladderHeight: 1.65, rungCount: 5, hasHarvestGear: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Painted Harvest Ladder',
      values: { colorway: 'painted_barn', accentColor: '', ladderHeight: 2.55, rungCount: 8, hasHarvestGear: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Lantern Harvest',
      values: { colorway: 'orchard_oak', accentColor: '#FF9E2C', ladderHeight: 2.15, rungCount: 6, hasHarvestGear: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Bare Pruning Ladder',
      values: { colorway: 'weathered_cedar', accentColor: '#56A846', ladderHeight: 2.35, rungCount: 7, hasHarvestGear: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'woven_apple_harvest_basket',
    'wooden_orchard_fruit_crate',
    'orchard_pruning_shears_rack',
    'rustic_farm_wheelbarrow'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orchard_oak', 'weathered_cedar', 'painted_barn'], 'orchard_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ladderHeight = clamp(options.ladderHeight, 1.65, 2.55, 2.10);
  const rungCount = clampInt(options.rungCount, 5, 8, 6);
  const hasHarvestGear = options.hasHarvestGear !== undefined ? Boolean(options.hasHarvestGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ladderHeight, rungCount, hasHarvestGear, openAmount, nightMode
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
    orchard_oak: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      wicker: '#C89B5C',
      leather: '#5A3A22',
      fruit: '#D93B3B',
      leaf: '#4E9A44',
      glow: '#FF9E2C'
    },
    weathered_cedar: {
      wood: '#A87C56',
      woodDark: '#634D3C',
      iron: '#323842',
      brass: '#C87A4B',
      wicker: '#BA986C',
      leather: '#523B2A',
      fruit: '#E5B53A',
      leaf: '#5B8A4E',
      glow: '#FFB347'
    },
    painted_barn: {
      wood: '#B83B3B',
      woodDark: '#D9BE96',
      iron: '#2E343D',
      brass: '#DFB054',
      wicker: '#D4B27A',
      leather: '#4E3422',
      fruit: '#68B844',
      leaf: '#36783C',
      glow: '#FFAE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orchard_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const ladderH = ladderHeight * S;
  const footH = 0.042 * S;
  const botHalfW = (0.31 + (ladderHeight - 1.65) * 0.055) * S;
  const topHalfW = 0.175 * S;
  const frontBotZ = (0.28 + (ladderHeight - 1.65) * 0.075) * S;
  const topZ = -0.02 * S;
  const rearBotZ = -(0.56 + (ladderHeight - 1.65) * 0.18) * S;
  const topCapW = topHalfW * 2 + 0.11 * S;
  const topCapD = 0.25 * S;
  const topCapH = 0.115 * S;
  const topCapCenterY = ladderH + topCapH * 0.5 - 0.016 * S;
  const topCapCenterZ = topZ + 0.01 * S;
  const lidHingeY = topCapCenterY + topCapH * 0.5;
  const lidHingeZ = topCapCenterZ - topCapD * 0.5;
  const rBasket = 0.135 * S;
  const rFruit = 0.036 * S;
  const rLantern = 0.052 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, ladderH, footH, botHalfW, topHalfW, frontBotZ, topZ, rearBotZ,
    topCapW, topCapD, topCapH, topCapCenterY, topCapCenterZ,
    lidHingeY, lidHingeZ, rBasket, rFruit, rLantern, smoothness,
    rungCount, hasHarvestGear
  });

  const matWood = makeMat('mat_ladder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_ladder_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_ladder_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_ladder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWicker = makeMat('mat_ladder_wicker', 'secondary_trim', {
    color: pal.wicker, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_ladder_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matFruit = makeMat('mat_ladder_fruit', 'organic_skin', {
    color: pal.fruit, roughness: 0.24, metalness: 0.04
  });
  const matLeaf = makeMat('mat_ladder_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.56, metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.40, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orchard_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ladder_wood) matByName.mat_ladder_wood.color.set(p.wood);
    if (matByName.mat_ladder_wood_dark) matByName.mat_ladder_wood_dark.color.set(p.woodDark);
    if (matByName.mat_ladder_iron) matByName.mat_ladder_iron.color.set(p.iron);
    if (matByName.mat_ladder_brass) matByName.mat_ladder_brass.color.set(p.brass);
    if (matByName.mat_ladder_wicker) matByName.mat_ladder_wicker.color.set(p.wicker);
    if (matByName.mat_ladder_leather) matByName.mat_ladder_leather.color.set(p.leather);
    if (matByName.mat_ladder_fruit) matByName.mat_ladder_fruit.color.set(p.fruit);
    if (matByName.mat_ladder_leaf) matByName.mat_ladder_leaf.color.set(p.leaf);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  const evalRailHalfW = (y) => {
    const u = Math.max(0, Math.min(1, y / L.ladderH));
    return L.botHalfW + (L.topHalfW - L.botHalfW) * u;
  };
  const evalRailZ = (y) => {
    const u = Math.max(0, Math.min(1, y / L.ladderH));
    return L.frontBotZ + (L.topZ - L.frontBotZ) * u;
  };
  const evalRearPoleZ = (y) => {
    const u = Math.max(0, Math.min(1, y / (L.ladderH - 0.04 * S)));
    return L.rearBotZ + ((L.topZ - 0.055 * S) - L.rearBotZ) * u;
  };

  // Front A-frame wooden rails + iron ground shoes
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH, 0.092 * S, 0.010 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const railPts = [
      [sx * L.botHalfW, L.footH * 0.55, L.frontBotZ],
      [sx * evalRailHalfW(L.ladderH * 0.5), L.ladderH * 0.5, evalRailZ(L.ladderH * 0.5)],
      [sx * L.topHalfW, L.ladderH, L.topZ]
    ];
    const railGeo = makeTaperedTube(railPts, [0.025 * S, 0.023 * S, 0.021 * S], 12, 10, {
      profile: 'rect', aspect: 1.55, squareness: 0.72, normalHint: [0, 0, 1]
    });
    const railMesh = markNamedPart(makeMesh(`ladder_rail_${tag}`, railGeo, matWood));
    animGroup.add(railMesh);
    railGeo.dispose();

    const shoe = markNamedPart(makeMesh(`ladder_foot_shoe_${tag}`, footShoeGeo, matIron));
    shoe.position.set(sx * L.botHalfW, L.footH * 0.5, L.frontBotZ);
    animGroup.add(shoe);

    const shoeRivet = makeMesh(`foot_rivet_${tag}`, rivetGeo, matBrass);
    shoeRivet.position.set(sx * (L.botHalfW + 0.032 * S), L.footH * 0.65, L.frontBotZ + 0.018 * S);
    animGroup.add(shoeRivet);
  }
  footShoeGeo.dispose();

  // Rear tripod support pole + forged iron ground shoe + top clevis hinge
  const rearPolePts = [
    [0, L.footH * 0.55, L.rearBotZ],
    [0, L.ladderH * 0.48, evalRearPoleZ(L.ladderH * 0.48)],
    [0, L.ladderH - 0.04 * S, L.topZ - 0.055 * S]
  ];
  const rearPoleGeo = makeTaperedTube(rearPolePts, [0.028 * S, 0.025 * S, 0.022 * S], 14, 12, {
    profile: 'round'
  });
  const rearPole = markNamedPart(makeMesh('rear_tripod_pole', rearPoleGeo, matWoodDark));
  animGroup.add(rearPole);
  rearPoleGeo.dispose();

  const rearShoeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.040 * S, 0.016 * S], [0.032 * S, L.footH], [0, L.footH]
  ], 12));
  const rearShoe = markNamedPart(makeMesh('rear_foot_shoe', rearShoeGeo, matIron));
  rearShoe.position.set(0, 0, L.rearBotZ);
  animGroup.add(rearShoe);
  rearShoeGeo.dispose();

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, 0.082 * S, 0.010 * S, 2, L.smoothness));
  const clevis = markNamedPart(makeMesh('rear_hinge_clevis', clevisGeo, matIron));
  clevis.position.set(0, L.ladderH - 0.036 * S, L.topZ - 0.052 * S);
  animGroup.add(clevis);
  clevisGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.108 * S, 8);
  const hingePin = makeMesh('rear_hinge_pin', pinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.ladderH - 0.036 * S, L.topZ - 0.052 * S);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // Spreader safety braces connecting front rails to rear tripod pole
  const yBraceFront = L.ladderH * 0.42;
  const yBraceRear = L.ladderH * 0.39;
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.048 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pFront = [sx * evalRailHalfW(yBraceFront), yBraceFront, evalRailZ(yBraceFront)];
    const pRear = [0, yBraceRear, evalRearPoleZ(yBraceRear)];
    const brace = makeStrutBetween(`spreader_strap_${tag}`, pFront, pRear, [0.011 * S, 0.011 * S], matLeather, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });
    markNamedPart(brace);

    const cFront = makeMesh(`spreader_collar_${tag}`, collarGeo, matIron);
    cFront.position.set(pFront[0], pFront[1], pFront[2]);
    animGroup.add(cFront);
  }
  const cRear = makeMesh('spreader_collar_rear', collarGeo, matIron);
  cRear.position.set(0, yBraceRear, evalRearPoleZ(yBraceRear));
  animGroup.add(cRear);
  collarGeo.dispose();

  // Dynamic wooden rungs with anti-slip treads and iron mortise brackets
  const rungYMin = 0.27 * S;
  const rungYMax = L.ladderH - 0.23 * S;
  const rungBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.036 * S, 0.068 * S, 0.006 * S, 1, 2.6));

  for (let i = 0; i < L.rungCount; i++) {
    const t = L.rungCount > 1 ? i / (L.rungCount - 1) : 0.5;
    const ry = rungYMin + (rungYMax - rungYMin) * t;
    const halfW = evalRailHalfW(ry);
    const rz = evalRailZ(ry);
    const spanW = halfW * 2 + 0.022 * S;
    const microTilt = (rand() - 0.5) * 0.028;

    const rungGeo = makeRoundedBox(spanW, 0.030 * S, 0.068 * S, 0.008 * S, 2, L.smoothness);
    const rungMesh = makeMesh(`ladder_rung_${i + 1}`, rungGeo, i % 2 === 0 ? matWoodDark : matWood);
    rungMesh.position.set(0, ry, rz);
    rungMesh.rotation.z = microTilt;
    if (i === 0 || i === L.rungCount - 1) markNamedPart(rungMesh);
    animGroup.add(rungMesh);
    rungGeo.dispose();

    const treadGeo = makeRoundedBox(spanW - 0.072 * S, 0.009 * S, 0.032 * S, 0.003 * S, 1, 2.4);
    const tread = makeMesh(`rung_tread_${i + 1}`, treadGeo, matWood);
    tread.position.set(0, ry + 0.017 * S, rz + 0.004 * S);
    tread.rotation.z = microTilt;
    animGroup.add(tread);
    treadGeo.dispose();

    for (const sx of [-1, 1]) {
      const brk = makeMesh(`rung_bracket_${i + 1}_${sx > 0 ? 'l' : 'r'}`, rungBracketGeo, matIron);
      brk.position.set(sx * (halfW - 0.018 * S), ry - 0.016 * S, rz);
      animGroup.add(brk);
    }
  }
  rungBracketGeo.dispose();

  // Top hollow wooden orchard caddy box + brass corners + front orchard plaque decal
  const caddyGeo = makeRecessedPanel(L.topCapW, L.topCapH, L.topCapD, 0.030 * S, L.topCapH * 0.72, 0.010 * S, { upAxis: '+y' });
  const caddyMesh = markNamedPart(makeMesh('top_caddy_box', caddyGeo, matWood));
  caddyMesh.position.set(0, L.topCapCenterY, L.topCapCenterZ);
  animGroup.add(caddyMesh);
  caddyGeo.dispose();

  const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.topCapH + 0.008 * S, 0.038 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cp = makeMesh(`caddy_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPlateGeo, matBrass);
      cp.position.set(
        sx * (L.topCapW * 0.5 - 0.012 * S),
        L.topCapCenterY,
        L.topCapCenterZ + sz * (L.topCapD * 0.5 - 0.012 * S)
      );
      animGroup.add(cp);

      const rv = makeMesh(`caddy_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      rv.position.set(
        sx * (L.topCapW * 0.5 - 0.012 * S),
        L.topCapCenterY + L.topCapH * 0.25,
        L.topCapCenterZ + sz * (L.topCapD * 0.5 + 0.008 * S)
      );
      animGroup.add(rv);
    }
  }
  cornerPlateGeo.dispose();

  const matOrchardDecal = makeCanvasDecal('mat_orchard_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B311B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORCHARD NO. 7', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 80, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('caddy_front_plaque', caddyMesh, matOrchardDecal, [L.topCapW * 0.56, L.topCapH * 0.56], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior caddy items (twine spool + 2 freshly picked fruits)
  const spoolGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.010 * S], [0.024 * S, 0.014 * S],
    [0.024 * S, 0.044 * S], [0.032 * S, 0.048 * S], [0.032 * S, 0.058 * S], [0, 0.058 * S]
  ], 12);
  const twineSpool = makeMesh('caddy_twine_spool', spoolGeo, matWicker);
  twineSpool.position.set(-0.08 * S, L.topCapCenterY - L.topCapH * 0.22, L.topCapCenterZ);
  animGroup.add(twineSpool);
  spoolGeo.dispose();

  const fruitGeo = makeSmoothBlob(L.rFruit, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.6, scaleX: 1.05, scaleY: 0.94, scaleZ: 1.02, seed: 11
  });
  for (const [fi, fx, fz] of [[1, 0.055 * S, 0.015 * S], [2, 0.115 * S, -0.020 * S]]) {
    const fMesh = makeMesh(`caddy_fruit_${fi}`, fruitGeo, matFruit);
    fMesh.position.set(fx, L.topCapCenterY - L.topCapH * 0.20 + L.rFruit * 0.85, L.topCapCenterZ + fz);
    animGroup.add(fMesh);
  }

  // Mandatory zeroed lid_pivot at upper-rear rim of top caddy
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeRoundedBox(L.topCapW + 0.016 * S, 0.028 * S, L.topCapD + 0.016 * S, 0.008 * S, 2, L.smoothness);
  const lidMesh = markNamedPart(makeMesh('top_caddy_lid', lidGeo, matWoodDark));
  lidMesh.position.set(0, 0.014 * S, L.topCapD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const strapHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.082 * S, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const sh = makeMesh(`lid_strap_hinge_${sx > 0 ? 'l' : 'r'}`, strapHingeGeo, matIron);
    sh.position.set(sx * (L.topCapW * 0.30), 0.028 * S, 0.044 * S);
    lidOffset.add(sh);
  }
  strapHingeGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const latch = makeMesh('lid_brass_latch', latchGeo, matBrass);
  latch.position.set(0, 0.002 * S, L.topCapD + 0.012 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // Permanent brass orchard lantern on upper-left rail (clean nightMode roundtrip in all presets)
  const yLanternMount = L.ladderH - 0.20 * S;
  const xLanternRail = evalRailHalfW(yLanternMount);
  const zLanternRail = evalRailZ(yLanternMount);
  const xLantern = xLanternRail + 0.145 * S;

  const armPts = [
    [xLanternRail - 0.012 * S, yLanternMount, zLanternRail],
    [xLanternRail + 0.08 * S, yLanternMount + 0.055 * S, zLanternRail],
    [xLantern, yLanternMount + 0.025 * S, zLanternRail]
  ];
  const armGeo = makeTaperedTube(armPts, [0.010 * S, 0.009 * S, 0.008 * S], 10, 8, { profile: 'round' });
  const lanternArm = markNamedPart(makeMesh('lantern_hook_arm', armGeo, matIron));
  animGroup.add(lanternArm);
  armGeo.dispose();

  const lanternTopY = yLanternMount + 0.010 * S;
  const capGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.82, 0.028 * S], [0.016 * S, 0.052 * S], [0, 0.056 * S]
  ], 12);
  const lanternCap = markNamedPart(makeMesh('orchard_lantern_cap', capGeo, matBrass));
  lanternCap.position.set(xLantern, lanternTopY - 0.056 * S, zLanternRail);
  animGroup.add(lanternCap);
  capGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 0.78, 0], [L.rLantern * 0.94, 0.055 * S], [L.rLantern * 0.82, 0.112 * S], [0, 0.112 * S]
  ], 12);
  const lanternGlass = makeMesh('orchard_lantern_glass', glassGeo, matGlass, false);
  lanternGlass.position.set(xLantern, lanternTopY - 0.166 * S, zLanternRail);
  animGroup.add(lanternGlass);
  glassGeo.dispose();

  const coreGeo = makeSmoothBlob(L.rLantern * 0.44, {
    wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 3
  });
  const lanternCore = markNamedPart(makeMesh('orchard_lantern_core', coreGeo, matGlow, false));
  lanternCore.position.set(xLantern, lanternTopY - 0.112 * S, zLanternRail);
  animGroup.add(lanternCore);
  coreGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 0.85, 0], [L.rLantern * 1.05, 0.018 * S], [L.rLantern * 0.92, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const lanternBase = makeMesh('orchard_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(xLantern, lanternTopY - 0.198 * S, zLanternRail);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  // Right rail hook anchor position (used by slot_1 socket and optional harvest basket)
  const yBasketMount = L.ladderH * 0.62;
  const xBasketRail = -evalRailHalfW(yBasketMount);
  const zBasketRail = evalRailZ(yBasketMount);
  const xBasketCenter = xBasketRail - 0.165 * S;

  // Optional harvest gear: hanging wicker fruit basket, pruning holster, and rear rope coil
  if (L.hasHarvestGear) {
    const hookPts = [
      [xBasketRail + 0.012 * S, yBasketMount + 0.02 * S, zBasketRail],
      [xBasketRail - 0.095 * S, yBasketMount + 0.055 * S, zBasketRail],
      [xBasketCenter, yBasketMount + 0.018 * S, zBasketRail]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.010 * S, 0.009 * S, 0.008 * S], 10, 8, { profile: 'round' });
    const basketHook = markNamedPart(makeMesh('basket_iron_hook', hookGeo, matIron));
    animGroup.add(basketHook);
    hookGeo.dispose();

    const basketH = 0.21 * S;
    const basketBotY = yBasketMount - 0.30 * S;
    const basketGeo = makeLatheProfile([
      [0, 0],
      [L.rBasket * 0.72, 0],
      [L.rBasket * 0.92, basketH * 0.45],
      [L.rBasket, basketH * 0.92],
      [L.rBasket * 0.96, basketH],
      [L.rBasket * 0.84, basketH],
      [L.rBasket * 0.78, basketH * 0.55],
      [0, basketH * 0.52]
    ], 16);
    const basketMesh = markNamedPart(makeMesh('harvest_wicker_basket', basketGeo, matWicker));
    basketMesh.position.set(xBasketCenter, basketBotY, zBasketRail);
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rBasket * 0.94, 0.015 * S, 8, 18);
    const basketRim = makeMesh('basket_woven_rim', rimGeo, matWicker);
    basketRim.rotation.x = Math.PI * 0.5;
    basketRim.position.set(xBasketCenter, basketBotY + basketH, zBasketRail);
    animGroup.add(basketRim);
    rimGeo.dispose();

    const handlePts = [
      [xBasketCenter, basketBotY + basketH - 0.01 * S, zBasketRail - L.rBasket * 0.88],
      [xBasketCenter, yBasketMount + 0.022 * S, zBasketRail],
      [xBasketCenter, basketBotY + basketH - 0.01 * S, zBasketRail + L.rBasket * 0.88]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 12, 8, { profile: 'round' });
    const basketHandle = makeMesh('basket_arch_handle', handleGeo, matWicker);
    animGroup.add(basketHandle);
    handleGeo.dispose();

    // Picked fruit mound + stylized leaves inside basket
    const fruitOffsets = [
      [0, 0.025, 0],
      [-0.052, 0.012, 0.038],
      [0.054, 0.014, 0.032],
      [-0.044, 0.010, -0.045],
      [0.048, 0.015, -0.040]
    ];
    const leafGeo = makeCurvedPatch(0.052 * S, 0.028 * S, 0.005 * S, 0.14, 0.08, { segX: 4, segY: 3, oval: 0.9 });
    for (const [idx, [fx, fy, fz]] of fruitOffsets.entries()) {
      const f = makeMesh(`basket_fruit_${idx + 1}`, fruitGeo, matFruit);
      f.position.set(xBasketCenter + fx * S, basketBotY + basketH - 0.012 * S + fy * S, zBasketRail + fz * S);
      f.rotation.set(0.2 * idx, 0.8 * idx, 0.15 * idx);
      animGroup.add(f);

      if (idx < 4) {
        const lf = makeMesh(`basket_leaf_${idx + 1}`, leafGeo, matLeaf);
        lf.position.set(xBasketCenter + fx * 1.15 * S, basketBotY + basketH + 0.020 * S + fy * S, zBasketRail + fz * 1.15 * S);
        lf.rotation.set(-0.55, idx * 1.55, 0.25);
        animGroup.add(lf);
      }
    }
    leafGeo.dispose();

    // Left rail leather pruning-shears holster + brass shears handle
    const yHolster = L.ladderH * 0.50;
    const xHolster = evalRailHalfW(yHolster) + 0.032 * S;
    const zHolster = evalRailZ(yHolster);
    const holsterGeo = makeRoundedBox(0.048 * S, 0.155 * S, 0.072 * S, 0.012 * S, 2, 2.2, 1.18);
    const holster = markNamedPart(makeMesh('pruning_leather_holster', holsterGeo, matLeather));
    holster.position.set(xHolster, yHolster, zHolster);
    animGroup.add(holster);
    holsterGeo.dispose();

    const shearGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.088 * S, 0.044 * S, 0.006 * S, 1, 2.6));
    const shears = makeMesh('pruning_shears_grip', shearGeo, matBrass);
    shears.position.set(xHolster, yHolster + 0.095 * S, zHolster);
    shears.rotation.x = 0.14;
    animGroup.add(shears);
    shearGeo.dispose();

    // Rear tripod pole cleat + coiled orchard rope (back_34 silhouette detail)
    const yRope = L.ladderH * 0.56;
    const zRope = evalRearPoleZ(yRope);
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.068 * S, 0.006 * S, 1, 2.5));
    const cleat = makeMesh('rear_rope_cleat', cleatGeo, matIron);
    cleat.position.set(0, yRope, zRope - 0.036 * S);
    animGroup.add(cleat);
    cleatGeo.dispose();

    const ropeGeo = new THREE.TorusGeometry(0.082 * S, 0.016 * S, 8, 16);
    const ropeCoil = markNamedPart(makeMesh('rear_coiled_rope', ropeGeo, matWicker));
    ropeCoil.position.set(0, yRope - 0.072 * S, zRope - 0.056 * S);
    ropeCoil.rotation.x = 0.22;
    animGroup.add(ropeCoil);
    ropeGeo.dispose();
  }

  fruitGeo.dispose();
  rivetGeo.dispose();

  // Strongly-bound sockets + analytical collider
  addSocket('interior_socket', animGroup, [0, L.topCapCenterY, L.topCapCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.030 * S, L.topCapD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [xBasketCenter, yBasketMount + 0.015 * S, zBasketRail], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addAutoCollider(animGroup, {
    name: 'col_ladder_frame',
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