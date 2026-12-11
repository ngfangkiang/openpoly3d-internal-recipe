// Asset: fruit_picking_ladder | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Orchard tripod wooden fruit-picking ladder with hinged top tool caddy, hanging wicker fruit basket, and brass harvest lantern.
// Zeroed Rest Pose on lid_pivot & rear_leg_pivot; day/night decoupled lantern emissive; cozy_artisan_wood vinyl_chibi proportions.

export const meta = {
  id: 'fruit_picking_ladder',
  name: 'Orchard Fruit Picking Ladder',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'harvest_prop', 'customizable_colorway'],
  sceneTags: ['orchard', 'farm', 'ladder', 'harvest', 'fruit', 'wood', 'basket', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top recessed orchard tool caddy for pruning shears, twine, or small pickups',
    top_stack: 'Top center of the hinged ladder cap lid for resting a fruit pail or lantern',
    slot_1: 'Right-rail forged iron utility hook for hanging a harvest basket or satchel'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'autumn_orchard',
      options: ['autumn_orchard', 'cedar_harvest', 'painted_meadow']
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
      min: 1.60,
      max: 2.60,
      step: 0.10
    },
    rungCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 4,
      max: 7,
      step: 1
    },
    hasFruitBasket: {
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
      label: 'Autumn Orchard Ladder',
      values: { colorway: 'autumn_orchard', accentColor: '', ladderHeight: 2.10, rungCount: 5, hasFruitBasket: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cedar Step Ladder',
      values: { colorway: 'cedar_harvest', accentColor: '', ladderHeight: 1.60, rungCount: 4, hasFruitBasket: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Meadow Harvest Ladder',
      values: { colorway: 'painted_meadow', accentColor: '', ladderHeight: 2.60, rungCount: 7, hasFruitBasket: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Twilight Harvest',
      values: { colorway: 'autumn_orchard', accentColor: '#FF9E2C', ladderHeight: 2.20, rungCount: 6, hasFruitBasket: true, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open-Caddy Cedar Ladder',
      values: { colorway: 'cedar_harvest', accentColor: '#00E5FF', ladderHeight: 1.90, rungCount: 5, hasFruitBasket: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'woven_orchard_basket',
    'wooden_harvest_crate',
    'brass_orchard_lantern',
    'wooden_wheelbarrow'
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
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['autumn_orchard', 'cedar_harvest', 'painted_meadow'], 'autumn_orchard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ladderHeight = clamp(options.ladderHeight, 1.60, 2.60, 2.10);
  const rungCount = clampInt(options.rungCount, 4, 7, 5);
  const hasFruitBasket = options.hasFruitBasket !== undefined ? Boolean(options.hasFruitBasket) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ladderHeight, rungCount, hasFruitBasket, openAmount, nightMode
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
    autumn_orchard: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      wicker: '#C99B5B',
      fruit: '#D93B3B',
      leaf: '#4E9A42',
      glow: '#FF9E2C'
    },
    cedar_harvest: {
      wood: '#8A5233',
      darkWood: '#5A341F',
      iron: '#323840',
      brass: '#C9963E',
      wicker: '#BA8B4E',
      fruit: '#E5A93B',
      leaf: '#5B9E44',
      glow: '#FFB24A'
    },
    painted_meadow: {
      wood: '#5E8C6A',
      darkWood: '#7A5434',
      iron: '#3E4652',
      brass: '#E0B254',
      wicker: '#D8B072',
      fruit: '#E04F45',
      leaf: '#3B8C5A',
      glow: '#FFE066'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.autumn_orchard;
  const glowHex = resolveHex(accentColor, pal.glow);

  const H = ladderHeight;
  const baseHalfW = 0.31 + (H - 1.60) * 0.05;
  const topHalfW = 0.185;
  const frontFootZ = 0.22 + H * 0.135;
  const rearFootZ = -(0.26 + H * 0.185);
  const footH = 0.044;
  const boxW = topHalfW * 2 + 0.088;
  const boxH = 0.118;
  const boxD = 0.26;
  const boxY = H - boxH * 0.5;
  const boxZ = 0.0;
  const lidThick = 0.036;
  const lidHingeY = H;
  const lidHingeZ = -boxD * 0.5;
  const railTopY = H - boxH + 0.022;
  const railTopZ = 0.042;
  const rearHingeY = H - boxH * 0.48;
  const rearHingeZ = -boxD * 0.5 - 0.024;
  const L = strictLayout({
    H, baseHalfW, topHalfW, frontFootZ, rearFootZ, footH,
    boxW, boxH, boxD, boxY, boxZ, lidThick, lidHingeY, lidHingeZ,
    railTopY, railTopZ, rearHingeY, rearHingeZ
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_ladder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_ladder_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_ladder_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_ladder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_ladder_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matWicker = makeMat('mat_basket_wicker', 'primary_surface', {
    color: pal.wicker, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
  });
  const matFruit = makeMat('mat_fruit_skin', 'organic_skin', {
    color: pal.fruit, roughness: 0.26, metalness: 0.04
  });
  const matLeaf = makeMat('mat_fruit_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#E8F6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.autumn_orchard;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ladder_wood) matByName.mat_ladder_wood.color.set(p.wood);
    if (matByName.mat_ladder_dark_wood) matByName.mat_ladder_dark_wood.color.set(p.darkWood);
    if (matByName.mat_ladder_iron) matByName.mat_ladder_iron.color.set(p.iron);
    if (matByName.mat_ladder_brass) matByName.mat_ladder_brass.color.set(p.brass);
    if (matByName.mat_basket_wicker) matByName.mat_basket_wicker.color.set(p.wicker);
    if (matByName.mat_fruit_skin) matByName.mat_fruit_skin.color.set(p.fruit);
    if (matByName.mat_fruit_leaf) matByName.mat_fruit_leaf.color.set(p.leaf);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  const evalRailPos = (sx, u) => [
    sx * (L.baseHalfW + (L.topHalfW - L.baseHalfW) * u),
    L.footH * 0.5 + (L.railTopY - L.footH * 0.5) * u,
    L.frontFootZ + (L.railTopZ - L.frontFootZ) * u
  ];

  // Primary: Front tapered wooden side rails + ground shoes
  const footShoeGeo = makeRoundedBox(0.082, L.footH, 0.118, 0.012, 2, smoothVal);
  const footCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.056, 0.092, 0.008, 1, 2.8));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const pBot = evalRailPos(sx, 0);
    const pMid = evalRailPos(sx, 0.5);
    const pTop = evalRailPos(sx, 1);

    const railGeo = makeTaperedTube([pBot, pMid, pTop], [0.028, 0.026, 0.024], 12, 8, {
      profile: 'rect', aspect: 1.55, squareness: 0.74, normalHint: [0, 0, 1]
    });
    const railMesh = markNamedPart(makeMesh(`front_rail_${sideTag}`, railGeo, matWood));
    animGroup.add(railMesh);
    railGeo.dispose();

    const shoe = makeMesh(`front_foot_shoe_${sideTag}`, footShoeGeo, matRubber);
    shoe.position.set(pBot[0], L.footH * 0.5, pBot[2]);
    animGroup.add(shoe);

    const collar = makeMesh(`front_foot_collar_${sideTag}`, footCollarGeo, matIron);
    collar.position.set(pBot[0], L.footH + 0.016, pBot[2] - 0.004);
    animGroup.add(collar);
  }
  footShoeGeo.dispose();
  footCollarGeo.dispose();

  // Primary/Secondary: Wide flat orchard steps, anti-slip strips, and outer brass rivets
  const rRivet = 0.011;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const stepH = 0.032;
  const stepD = 0.098;

  for (let i = 0; i < rungCount; i++) {
    const u = 0.15 + (i / (rungCount - 1)) * 0.70;
    const pL = evalRailPos(1, u);
    const pR = evalRailPos(-1, u);
    const spanW = pL[0] - pR[0];
    const stepW = spanW + 0.014;
    const stepGeo = makeRoundedBox(stepW, stepH, stepD, 0.008, 2, smoothVal);
    const stepMesh = makeMesh(`ladder_step_${i + 1}`, stepGeo, matDarkWood);
    stepMesh.position.set(0, pL[1], pL[2]);
    stepMesh.rotation.z = (rand() - 0.5) * 0.012;
    animGroup.add(stepMesh);
    stepGeo.dispose();

    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepW - 0.068, 0.008, 0.022, 0.003, 1, 2.8));
    const treadMesh = makeMesh(`step_tread_${i + 1}`, treadGeo, matIron);
    treadMesh.position.set(0, pL[1] + stepH * 0.5 + 0.003, pL[2] + stepD * 0.28);
    animGroup.add(treadMesh);
    treadGeo.dispose();

    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`step_rivet_${i + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (spanW * 0.5 + 0.024), pL[1], pL[2]);
      animGroup.add(bolt);
    }

    if (i === 0 || i === Math.floor(rungCount * 0.5)) {
      const braceL = evalRailPos(1, Math.max(0.06, u - 0.09));
      const braceR = evalRailPos(-1, Math.max(0.06, u - 0.09));
      makeStrutBetween(
        `step_brace_l_${i + 1}`,
        [braceL[0] - 0.01, braceL[1], braceL[2]],
        [pL[0] * 0.35, pL[1] - 0.014, pL[2]],
        0.009, matIron, { embed: 0.016, parent: animGroup }
      );
      makeStrutBetween(
        `step_brace_r_${i + 1}`,
        [braceR[0] + 0.01, braceR[1], braceR[2]],
        [pR[0] * 0.35, pR[1] - 0.014, pR[2]],
        0.009, matIron, { embed: 0.016, parent: animGroup }
      );
    }
  }
  rivetGeo.dispose();

  // Primary: Top Recessed Orchard Tool Caddy Box (true hollow upward cavity)
  const topBoxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.032, L.boxH * 0.72, 0.011, { upAxis: '+y' });
  const topBoxMesh = markNamedPart(makeMesh('top_caddy_box', topBoxGeo, matWood));
  topBoxMesh.position.set(0, L.boxY, L.boxZ);
  animGroup.add(topBoxMesh);
  topBoxGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, L.boxH + 0.008, 0.034, 0.006, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`caddy_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matBrass);
      brk.position.set(sx * (L.boxW * 0.5 - 0.008), L.boxY, sz * (L.boxD * 0.5 - 0.008));
      animGroup.add(brk);
    }
  }
  cornerBracketGeo.dispose();

  // Front Maker's Orchard Plaque Decal
  const matOrchardPlaque = makeCanvasDecal('mat_orchard_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2E18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D93B3B';
    ctx2d.beginPath();
    ctx2d.arc(46, h * 0.54, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#4E9A42';
    ctx2d.beginPath();
    ctx2d.ellipse(54, h * 0.28, 12, 6, -0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORCHARD CO.', 82, h * 0.52, w - 98);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('caddy_front_plaque', topBoxMesh, matOrchardPlaque, [0.22, 0.072], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Interior Caddy Tools: Twine Spool & Pruning Shears (strictly below y = L.H - 0.014)
  const twineGeo = makeLatheProfile([
    [0, 0], [0.034, 0], [0.036, 0.008], [0.030, 0.012],
    [0.032, 0.044], [0.036, 0.048], [0.034, 0.056], [0, 0.056]
  ], 14);
  const twineMesh = makeMesh('caddy_twine_spool', twineGeo, matWicker);
  twineMesh.position.set(-0.088, L.boxY - L.boxH * 0.22, 0.005);
  animGroup.add(twineMesh);
  twineGeo.dispose();

  const shearHandleGeo = makeRoundedBox(0.082, 0.016, 0.022, 0.006, 1, 2.5);
  const shearBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074, 0.010, 0.016, 0.003, 1, 2.8));
  const shearH1 = makeMesh('caddy_shears_handle_1', shearHandleGeo, matFruit);
  shearH1.position.set(0.045, L.boxY - L.boxH * 0.18, 0.018);
  shearH1.rotation.y = 0.24;
  animGroup.add(shearH1);
  const shearH2 = makeMesh('caddy_shears_handle_2', shearHandleGeo, matFruit);
  shearH2.position.set(0.045, L.boxY - L.boxH * 0.18, -0.018);
  shearH2.rotation.y = -0.24;
  animGroup.add(shearH2);
  const shearB = makeMesh('caddy_shears_blade', shearBladeGeo, matIron);
  shearB.position.set(0.112, L.boxY - L.boxH * 0.18, 0.0);
  animGroup.add(shearB);
  shearHandleGeo.dispose();
  shearBladeGeo.dispose();

  // Hinged Top Cap Lid (lid_pivot at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCapGeo = makeRoundedBox(L.boxW + 0.032, L.lidThick, L.boxD + 0.032, 0.010, 2, smoothVal);
  const lidCapMesh = markNamedPart(makeMesh('ladder_top_lid', lidCapGeo, matDarkWood));
  lidCapMesh.position.set(0, L.lidThick * 0.5, L.boxD * 0.5);
  lidOffset.add(lidCapMesh);
  lidCapGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.012, 0.095, 0.004, 1, 2.8));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`lid_hinge_strap_${sx > 0 ? 'l' : 'r'}`, hingeStrapGeo, matBrass);
    strap.position.set(sx * (L.boxW * 0.30), L.lidThick + 0.003, 0.042);
    lidOffset.add(strap);
  }
  hingeStrapGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.056, 0.018, 0.005, 1, 2.8));
  const claspMesh = makeMesh('lid_front_clasp', claspGeo, matBrass);
  claspMesh.position.set(0, 0.004, L.boxD + 0.016);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  // Hinged Rear Tripod Prop Leg (rear_leg_pivot at rear iron yoke)
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118, 0.072, 0.064, 0.010, 1, 2.8));
  const yokeMesh = markNamedPart(makeMesh('rear_hinge_yoke', yokeGeo, matIron));
  yokeMesh.position.set(0, L.rearHingeY, L.rearHingeZ + 0.016);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const rearLegPivot = markNamedPart(mountPivotAtLocal('rear_leg_pivot', animGroup, [0, L.rearHingeY, L.rearHingeZ], {
    role: 'tripod_leg_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 15] }
  }));

  const rearFootLocalY = L.footH * 0.5 - L.rearHingeY;
  const rearFootLocalZ = L.rearFootZ - L.rearHingeZ;
  const rearLegGeo = makeTaperedTube(
    [[0, 0, 0], [0, rearFootLocalY * 0.5, rearFootLocalZ * 0.5], [0, rearFootLocalY, rearFootLocalZ]],
    [0.032, 0.029, 0.025], 12, 10, { profile: 'round' }
  );
  const rearLegMesh = markNamedPart(makeMesh('rear_tripod_leg', rearLegGeo, matWood));
  rearLegPivot.add(rearLegMesh);
  rearLegGeo.dispose();

  const rearShoeGeo = makeLatheProfile([
    [0, 0], [0.056, 0], [0.052, L.footH * 0.55], [0.036, L.footH], [0.032, L.footH + 0.036], [0, L.footH + 0.036]
  ], 14);
  const rearShoe = makeMesh('rear_tripod_foot', rearShoeGeo, matRubber);
  rearShoe.position.set(0, -L.rearHingeY, rearFootLocalZ);
  rearLegPivot.add(rearShoe);
  rearShoeGeo.dispose();

  const rearCollarGeo = new THREE.TorusGeometry(0.031, 0.008, 8, 14);
  for (const [ci, frac] of [[1, 0.34], [2, 0.68]]) {
    const band = makeMesh(`rear_leg_collar_${ci}`, rearCollarGeo, matBrass);
    band.position.set(0, rearFootLocalY * frac, rearFootLocalZ * frac);
    band.rotation.x = Math.PI * 0.5 + Math.atan2(rearFootLocalZ, -rearFootLocalY);
    rearLegPivot.add(band);
  }
  rearCollarGeo.dispose();

  // Twin Forged-Iron Spreader Tie-Rods connecting front rails to rear tripod leg
  const spreadU = 0.44;
  const spreadRearWorldY = L.rearHingeY + rearFootLocalY * (1 - spreadU);
  const spreadRearWorldZ = L.rearHingeZ + rearFootLocalZ * (1 - spreadU);
  for (const sx of [-1, 1]) {
    const pFront = evalRailPos(sx, spreadU);
    makeStrutBetween(
      `spreader_rod_${sx > 0 ? 'l' : 'r'}`,
      [pFront[0], pFront[1], pFront[2] - 0.012],
      [0, spreadRearWorldY, spreadRearWorldZ],
      0.010, matIron, { embed: 0.018, parent: animGroup }
    );
  }

  // Asymmetric Left-Rail Accent: Forged Iron Bracket + Brass Orchard Harvest Lantern
  const pLanternRail = evalRailPos(1, 0.72);
  const lanternTip = [pLanternRail[0] + 0.145, pLanternRail[1] + 0.025, pLanternRail[2] + 0.032];
  const bracketGeo = makeTaperedTube([
    [pLanternRail[0] - 0.012, pLanternRail[1] - 0.02, pLanternRail[2]],
    [pLanternRail[0] + 0.065, pLanternRail[1] + 0.045, pLanternRail[2] + 0.016],
    lanternTip
  ], [0.012, 0.010, 0.008], 10, 8, { profile: 'round' });
  const bracketMesh = makeMesh('lantern_bracket_arm', bracketGeo, matIron);
  animGroup.add(bracketMesh);
  bracketGeo.dispose();

  const lanternTopY = lanternTip[1] - 0.028;
  const lanternRingGeo = new THREE.TorusGeometry(0.018, 0.005, 8, 12);
  const lanternRing = makeMesh('lantern_bail_ring', lanternRingGeo, matBrass);
  lanternRing.position.set(lanternTip[0], lanternTopY + 0.016, lanternTip[2]);
  animGroup.add(lanternRing);
  lanternRingGeo.dispose();

  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.072, 0], [0.066, 0.018], [0.044, 0.042], [0.022, 0.056], [0, 0.058]
  ], 16);
  const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternTip[0], lanternTopY - 0.052, lanternTip[2]);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlassH = 0.105;
  const lanternGlassY = lanternTopY - 0.052 - lanternGlassH * 0.5;
  const lanternGlassGeo = makeLatheProfile([
    [0.046, -lanternGlassH * 0.5],
    [0.056, -lanternGlassH * 0.15],
    [0.056, lanternGlassH * 0.18],
    [0.048, lanternGlassH * 0.5]
  ], 16);
  const lanternGlass = makeMesh('lantern_glass_globe', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternTip[0], lanternGlassY, lanternTip[2]);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = makeLatheProfile([
    [0, -0.026], [0.018, -0.016], [0.022, 0.006], [0.012, 0.028], [0, 0.042]
  ], 12);
  const lanternCore = markNamedPart(makeMesh('lantern_flame_core', lanternCoreGeo, matLanternCore, false));
  lanternCore.position.set(lanternTip[0], lanternGlassY - 0.006, lanternTip[2]);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.062, 0], [0.068, 0.020], [0.054, 0.044], [0, 0.046]
  ], 16);
  const lanternBase = makeMesh('lantern_brass_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternTip[0], lanternGlassY - lanternGlassH * 0.5 - 0.042, lanternTip[2]);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  for (let gi = 0; gi < 4; gi++) {
    const ang = (gi / 4) * Math.PI * 2 + Math.PI * 0.25;
    const gx = lanternTip[0] + Math.cos(ang) * 0.058;
    const gz = lanternTip[2] + Math.sin(ang) * 0.058;
    makeStrutBetween(
      `lantern_guard_${gi + 1}`,
      [gx, lanternGlassY - lanternGlassH * 0.5 - 0.012, gz],
      [gx, lanternGlassY + lanternGlassH * 0.5 + 0.012, gz],
      0.0045, matIron, { embed: 0.010, parent: animGroup }
    );
  }

  // Asymmetric Right-Rail Structure Toggle: Hanging Woven Wicker Fruit Basket + Apples
  const pHookRail = evalRailPos(-1, 0.64);
  const hookEyePos = [pHookRail[0] - 0.145, pHookRail[1] - 0.022, pHookRail[2] + 0.025];
  const sHookGeo = makeTaperedTube([
    [pHookRail[0] + 0.012, pHookRail[1] + 0.014, pHookRail[2]],
    [pHookRail[0] - 0.075, pHookRail[1] + 0.026, pHookRail[2] + 0.014],
    hookEyePos,
    [hookEyePos[0] - 0.024, hookEyePos[1] + 0.018, hookEyePos[2]]
  ], [0.011, 0.009, 0.008, 0.007], 12, 8, { profile: 'round' });
  const sHookMesh = makeMesh('right_utility_hook', sHookGeo, matIron);
  animGroup.add(sHookMesh);
  sHookGeo.dispose();

  if (hasFruitBasket) {
    const basketRimY = hookEyePos[1] - 0.135;
    const basketH = 0.24;
    const rBasketTop = 0.138;
    const rBasketBot = 0.092;
    const bx = hookEyePos[0];
    const bz = hookEyePos[2];

    const bailGeo = makeTaperedTube([
      [bx, basketRimY - 0.012, bz - rBasketTop + 0.012],
      [bx, hookEyePos[1] - 0.045, bz - rBasketTop * 0.72],
      [bx, hookEyePos[1] + 0.004, bz],
      [bx, hookEyePos[1] - 0.045, bz + rBasketTop * 0.72],
      [bx, basketRimY - 0.012, bz + rBasketTop - 0.012]
    ], 0.008, 14, 8, { profile: 'round' });
    const bailMesh = makeMesh('basket_bail_handle', bailGeo, matIron);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const basketGeo = makeLatheProfile([
      [0, 0],
      [rBasketBot, 0],
      [rBasketBot * 1.16, basketH * 0.35],
      [rBasketTop, basketH],
      [rBasketTop - 0.018, basketH],
      [rBasketBot * 0.96, basketH * 0.35],
      [rBasketBot - 0.022, 0.022],
      [0, 0.022]
    ], 18);
    const basketMesh = markNamedPart(makeMesh('hanging_fruit_basket', basketGeo, matWicker));
    basketMesh.position.set(bx, basketRimY - basketH, bz);
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(rBasketTop - 0.006, 0.016, 8, 18);
    const rimMesh = makeMesh('basket_woven_rim', rimGeo, matDarkWood);
    rimMesh.rotation.x = Math.PI * 0.5;
    rimMesh.position.set(bx, basketRimY, bz);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const rApple = 0.044;
    const appleGeo = makeSmoothBlob(rApple, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.04, scaleY: 0.92, scaleZ: 1.04, seed: 19
    });
    const stemGeo = new THREE.CylinderGeometry(0.0035, 0.0045, 0.024, 6);
    const leafGeo = makeSmoothBlob(0.018, {
      wSeg: 6, hSeg: 5, amp: 0.05, freq: 2.0, scaleX: 1.45, scaleY: 0.28, scaleZ: 0.72, seed: 31
    });

    const appleOffsets = [
      [1, -0.052, -0.012, -0.042],
      [2, 0.048, -0.010, -0.046],
      [3, -0.044, -0.008, 0.050],
      [4, 0.050, -0.012, 0.044],
      [5, 0.002, 0.032, 0.004]
    ];
    for (const [ai, ox, oy, oz] of appleOffsets) {
      const apple = makeMesh(`basket_fruit_${ai}`, appleGeo, matFruit);
      apple.position.set(bx + ox, basketRimY + oy, bz + oz);
      apple.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
      animGroup.add(apple);

      const stem = makeMesh(`basket_fruit_stem_${ai}`, stemGeo, matDarkWood);
      stem.position.set(bx + ox, basketRimY + oy + rApple * 0.92, bz + oz);
      animGroup.add(stem);

      const leaf = makeMesh(`basket_fruit_leaf_${ai}`, leafGeo, matLeaf);
      leaf.position.set(bx + ox + 0.016, basketRimY + oy + rApple * 0.96, bz + oz + 0.008);
      leaf.rotation.set(0.2, ai * 1.1, -0.35);
      animGroup.add(leaf);
    }
    appleGeo.dispose();
    stemGeo.dispose();
    leafGeo.dispose();
  }

  // Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.boxY, L.boxZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, hookEyePos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_fruit_picking_ladder',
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