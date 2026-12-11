// Asset: siege_ember_basket | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'siege_ember_basket',
  name: 'Siege Ember Basket',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['siege', 'medieval', 'brazier', 'ember', 'fire', 'dungeon', 'fortification', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the ember hearth for fire VFX, glowing coals, or heatable siege items',
    top_stack: 'Top crown of the hinged spark-guard lid for flame plumes or signal beacons',
    slot_1: 'Right-flank utility bracket for hanging siege pokers, tongs, or fire-arrow bundles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'royal_bronze', 'obsidian_pyre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasSiegeTools: {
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
      label: 'Forged Iron Siege Brazier',
      values: { colorway: 'forged_iron', accentColor: '', basketHeight: 1.15, ribCount: 8, hasSiegeTools: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Battlement Cinder Pot',
      values: { colorway: 'forged_iron', accentColor: '', basketHeight: 0.90, ribCount: 6, hasSiegeTools: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Citadel War Brazier',
      values: { colorway: 'royal_bronze', accentColor: '', basketHeight: 1.45, ribCount: 10, hasSiegeTools: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Blazing Night Siege Pyre',
      values: { colorway: 'obsidian_pyre', accentColor: '#FF5722', basketHeight: 1.20, ribCount: 8, hasSiegeTools: true, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wildfire Alchemist Basket',
      values: { colorway: 'royal_bronze', accentColor: '#3FB950', basketHeight: 1.05, ribCount: 10, hasSiegeTools: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'siege_pitch_cauldron',
    'fire_arrow_quiver_rack',
    'iron_battlement_shield',
    'fortress_signal_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'royal_bronze', 'obsidian_pyre'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketHeight = clamp(options.basketHeight, 0.90, 1.45, 1.15);
  const ribCount = clampInt(options.ribCount, 6, 10, 8);
  const hasSiegeTools = options.hasSiegeTools !== undefined ? Boolean(options.hasSiegeTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, basketHeight, ribCount, hasSiegeTools, openAmount, nightMode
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
    forged_iron:   { iron: '#3A414A', brass: '#D4A24C', stone: '#6D7480', coal: '#2A2B30', wood: '#7C512E', ember: '#FF9E2C', crestBg: '#3D271E' },
    royal_bronze:  { iron: '#4A3C31', brass: '#E0AE4E', stone: '#7C7870', coal: '#282524', wood: '#8B5A32', ember: '#FF8A2B', crestBg: '#5C2228' },
    obsidian_pyre: { iron: '#2B3038', brass: '#9AA4B2', stone: '#4E545E', coal: '#1F2026', wood: '#5A3E2A', ember: '#FF5722', crestBg: '#232832' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = basketHeight / 1.15;
  const plinthH = 0.13 * S;
  const rPlinthBot = 0.42 * S;
  const rPlinthTop = 0.37 * S;
  const standTopY = basketHeight * 0.56;
  const basketBotY = standTopY - 0.02 * S;
  const basketTopY = basketHeight * 0.88;
  const basketH = basketTopY - basketBotY;
  const rBasketBot = 0.25 * S;
  const rBasketMid = 0.33 * S;
  const rBasketTop = 0.36 * S;
  const lidDomeH = 0.21 * S;
  const ashPanY = plinthH + 0.04 * S;
  const braceY = plinthH + (standTopY - plinthH) * 0.44;
  const rLegBot = rPlinthTop * 0.82;
  const rLegTop = rBasketBot * 0.96;

  const L = strictLayout({
    S, basketHeight, ribCount,
    plinthH, rPlinthBot, rPlinthTop,
    standTopY, basketBotY, basketTopY, basketH,
    rBasketBot, rBasketMid, rBasketTop, lidDomeH,
    ashPanY, braceY, rLegBot, rLegTop
  });

  const matIron = makeMat('mat_siege_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_siege_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_siege_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matCoal = makeMat('mat_siege_coal', 'stone_mineral', {
    color: pal.coal, roughness: 0.90, metalness: 0.02
  });
  const matWood = makeMat('mat_siege_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03
  });
  const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
    color: emberHex, roughness: 0.18, metalness: 0.06,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.38,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
    if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
    if (matByName.mat_siege_stone) matByName.mat_siege_stone.color.set(p.stone);
    if (matByName.mat_siege_coal) matByName.mat_siege_coal.color.set(p.coal);
    if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
    if (matByName.mat_siege_ember) {
      matByName.mat_siege_ember.color.set(eHex);
      setDayEmissive(matByName.mat_siege_ember, eHex, 0.38);
      setNightEmissive(matByName.mat_siege_ember, eHex, 1.55);
    }
  });

  // 1. Primary Base: Beveled Octagonal Stone Plinth, Iron Feet & Ash Pan
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.42],
    [L.rPlinthTop + 0.018 * S, L.plinthH * 0.78],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('siege_stone_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot + 0.012 * S, 0],
    [L.rPlinthBot + 0.012 * S, L.plinthH * 0.24],
    [L.rPlinthBot - 0.008 * S, L.plinthH * 0.28],
    [0, L.plinthH * 0.28]
  ], 8));
  const plinthBand = makeMesh('plinth_iron_band', plinthBandGeo, matIron);
  plinthBand.position.y = L.plinthH * 0.12;
  plinthBand.rotation.y = Math.PI / 8;
  animGroup.add(plinthBand);
  plinthBandGeo.dispose();

  const ashPanGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthTop * 0.62, 0],
    [L.rPlinthTop * 0.74, 0.045 * S],
    [L.rPlinthTop * 0.70, 0.056 * S],
    [L.rPlinthTop * 0.56, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(14, 10)));
  const ashPan = markNamedPart(makeMesh('ember_ash_pan', ashPanGeo, matIron));
  ashPan.position.y = L.plinthH - 0.008 * S;
  animGroup.add(ashPan);
  ashPanGeo.dispose();

  const ashBedGeo = makeSmoothBlob(L.rPlinthTop * 0.48, {
    wSeg: 10, hSeg: 6, amp: 0.09, freq: 3.2, scaleX: 1.0, scaleY: 0.16, scaleZ: 1.0, seed: 19
  });
  const ashBed = makeMesh('fallen_ash_mound', ashBedGeo, matCoal);
  ashBed.position.y = L.plinthH + 0.024 * S;
  animGroup.add(ashBed);
  ashBedGeo.dispose();

  // 2. Four Heavy Forged Iron Legs, Foot Claws & Cross-Braces
  const footClawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.075 * S, 0.135 * S, 0.014 * S, 2, 2.5, 0.84));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];

  const legBotPts = [];
  const legMidPts = [];
  const legTopPts = [];

  for (let i = 0; i < 4; i++) {
    const ang = legAngles[i];
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const claw = makeMesh(`stand_foot_claw_${i + 1}`, footClawGeo, matIron);
    claw.position.set(ca * (L.rPlinthBot - 0.015 * S), 0.038 * S, sa * (L.rPlinthBot - 0.015 * S));
    claw.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(claw);

    const clawRivet = makeMesh(`foot_rivet_${i + 1}`, rivetGeo, matBrass);
    clawRivet.position.set(ca * (L.rPlinthBot + 0.022 * S), 0.052 * S, sa * (L.rPlinthBot + 0.022 * S));
    animGroup.add(clawRivet);

    const pBot = [ca * L.rLegBot, L.plinthH - 0.015 * S, sa * L.rLegBot];
    const pTop = [ca * L.rLegTop, L.basketBotY + 0.045 * S, sa * L.rLegTop];
    const tMid = (L.braceY - pBot[1]) / (pTop[1] - pBot[1]);
    const pMid = [
      pBot[0] + (pTop[0] - pBot[0]) * tMid,
      L.braceY,
      pBot[2] + (pTop[2] - pBot[2]) * tMid
    ];
    legBotPts.push(pBot);
    legMidPts.push(pMid);
    legTopPts.push(pTop);

    const leg = markNamedPart(makeStrutBetween(`stand_leg_${i + 1}`, pBot, pTop, [0.032 * S, 0.028 * S], matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    }));
    leg.castShadow = true;

    const collarGeo = new THREE.CylinderGeometry(0.038 * S, 0.040 * S, 0.036 * S, 8);
    const collar = makeMesh(`leg_brace_collar_${i + 1}`, collarGeo, matBrass);
    collar.position.set(pMid[0], pMid[1], pMid[2]);
    animGroup.add(collar);
    collarGeo.dispose();
  }
  footClawGeo.dispose();

  // Offset diagonal cross-braces slightly in Y to guarantee zero coplanar Z-fighting
  makeStrutBetween('stand_xbrace_a', legMidPts[0], legMidPts[2], 0.018 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('stand_xbrace_b',
    [legMidPts[1][0], legMidPts[1][1] + 0.014 * S, legMidPts[1][2]],
    [legMidPts[3][0], legMidPts[3][1] + 0.014 * S, legMidPts[3][2]],
    0.018 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  // Perimeter stabilizer bars (front, back, left, right)
  for (let i = 0; i < 4; i++) {
    const next = (i + 1) % 4;
    makeStrutBetween(`stand_rail_${i + 1}`,
      [legMidPts[i][0], L.braceY - 0.006 * S, legMidPts[i][2]],
      [legMidPts[next][0], L.braceY - 0.006 * S, legMidPts[next][2]],
      0.016 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const centerBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [0.056 * S, -0.018 * S], [0.062 * S, 0.006 * S], [0.044 * S, 0.032 * S], [0, 0.038 * S]
  ], 10));
  const centerBoss = makeMesh('stand_center_boss', centerBossGeo, matBrass);
  centerBoss.position.set(0, L.braceY + 0.006 * S, 0);
  animGroup.add(centerBoss);
  centerBossGeo.dispose();

  // Front Heraldic Siege Crest Shield + Surface Decal
  const shieldPts = [
    [-0.088 * S, 0.075 * S], [0.088 * S, 0.075 * S],
    [0.082 * S, -0.025 * S], [0, -0.095 * S], [-0.082 * S, -0.025 * S]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.026 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const frontShield = markNamedPart(makeMesh('siege_front_crest_shield', shieldGeo, matBrass));
  const frontRailZ = (legMidPts[0][2] + legMidPts[1][2]) * 0.5;
  frontShield.position.set(0, L.braceY - 0.006 * S, frontRailZ + 0.018 * S);
  animGroup.add(frontShield);
  shieldGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Stylized flame & siege tower emblem
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.44, w * 0.58, h * 0.64);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.72, w * 0.42, h * 0.64);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.44, w * 0.5, h * 0.16);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PYRE IV', w * 0.5, h * 0.80, w - 36);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('siege_crest_decal', frontShield, matCrestDecal, [0.115 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Heavy Forged Iron Ember Basket (Lower Hearth, Rolled Rim, Ribs & Belly Hoop)
  const hearthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.025 * S],
    [L.rBasketBot * 0.88, -0.025 * S],
    [L.rBasketBot + 0.018 * S, 0.008 * S],
    [L.rBasketBot + 0.012 * S, 0.052 * S],
    [L.rBasketBot * 0.84, 0.052 * S],
    [L.rBasketBot * 0.78, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(16, 12)));
  const hearthMesh = markNamedPart(makeMesh('basket_hearth_plate', hearthGeo, matIron));
  hearthMesh.position.y = L.basketBotY;
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  const rimTorusGeo = new THREE.TorusGeometry(L.rBasketTop, 0.026 * S, 10, lodSeg(24, 16));
  const rimTorus = markNamedPart(makeMesh('basket_upper_rim', rimTorusGeo, matIron));
  rimTorus.rotation.x = Math.PI * 0.5;
  rimTorus.position.y = L.basketTopY;
  animGroup.add(rimTorus);
  rimTorusGeo.dispose();

  const midHoopY = L.basketBotY + L.basketH * 0.52;
  const midHoopGeo = new THREE.TorusGeometry(L.rBasketMid + 0.008 * S, 0.017 * S, 8, lodSeg(24, 16));
  const midHoop = markNamedPart(makeMesh('basket_belly_hoop', midHoopGeo, matBrass));
  midHoop.rotation.x = Math.PI * 0.5;
  midHoop.position.y = midHoopY;
  animGroup.add(midHoop);
  midHoopGeo.dispose();

  const lowHoopGeo = new THREE.TorusGeometry(L.rBasketBot + 0.016 * S, 0.016 * S, 8, lodSeg(20, 14));
  const lowHoop = makeMesh('basket_lower_hoop', lowHoopGeo, matBrass);
  lowHoop.rotation.x = Math.PI * 0.5;
  lowHoop.position.y = L.basketBotY + 0.032 * S;
  animGroup.add(lowHoop);
  lowHoopGeo.dispose();

  // Parametric curved iron cage ribs
  for (let i = 0; i < L.ribCount; i++) {
    const ang = (i / L.ribCount) * Math.PI * 2 + Math.PI / L.ribCount;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const pts = [
      [ca * (L.rBasketBot - 0.006 * S), L.basketBotY + 0.010 * S, sa * (L.rBasketBot - 0.006 * S)],
      [ca * (L.rBasketMid + 0.004 * S), L.basketBotY + L.basketH * 0.34, sa * (L.rBasketMid + 0.004 * S)],
      [ca * (L.rBasketMid + 0.014 * S), L.basketBotY + L.basketH * 0.68, sa * (L.rBasketMid + 0.014 * S)],
      [ca * L.rBasketTop, L.basketTopY + 0.006 * S, sa * L.rBasketTop]
    ];
    const ribGeo = makeTaperedTube(pts, [0.017 * S, 0.019 * S, 0.018 * S, 0.016 * S], 10, 6, {
      profile: 'rect', aspect: 1.25
    });
    const rib = makeMesh(`basket_rib_${i + 1}`, ribGeo, matIron);
    animGroup.add(rib);
    ribGeo.dispose();

    const hoopRivet = makeMesh(`belly_rivet_${i + 1}`, rivetGeo, matBrass);
    hoopRivet.position.set(ca * (L.rBasketMid + 0.025 * S), midHoopY, sa * (L.rBasketMid + 0.025 * S));
    animGroup.add(hoopRivet);
  }

  // Twin Side Carry Rings (+X and -X)
  const carryRingGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 14);
  const carryMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.048 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const mount = makeMesh(`carry_bracket_${sideTag}`, carryMountGeo, matBrass);
    mount.position.set(sx * (L.rBasketMid + 0.024 * S), midHoopY, 0);
    animGroup.add(mount);

    const ring = markNamedPart(makeMesh(`carry_ring_${sideTag}`, carryRingGeo, matIron));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = 0.25;
    ring.position.set(sx * (L.rBasketMid + 0.052 * S), midHoopY - 0.042 * S, 0);
    animGroup.add(ring);
  }
  carryRingGeo.dispose();
  carryMountGeo.dispose();

  // 4. Glowing Ember Core & Faceted Charred Coal Mound
  const coalBaseGeo = makeSmoothBlob(L.rBasketBot * 0.94, {
    wSeg: 12, hSeg: 8, amp: 0.11, freq: 3.4, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0, seed: 31
  });
  const coalBase = markNamedPart(makeMesh('charcoal_bed_mound', coalBaseGeo, matCoal));
  coalBase.position.y = L.basketBotY + 0.125 * S;
  animGroup.add(coalBase);
  coalBaseGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBasketBot * 0.62, {
    wSeg: 10, hSeg: 7, amp: 0.16, freq: 3.8, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 47
  })));
  const emberCore = markNamedPart(makeMesh('glowing_ember_core', coreGeo, matEmber, false));
  emberCore.position.y = L.basketBotY + 0.195 * S;
  animGroup.add(emberCore);
  coreGeo.dispose();

  // Scattered outer coal chunks + glowing accent embers
  const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.058 * S, 0)));
  const hotCoalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + (rand() - 0.5) * 0.28;
    const rad = L.rBasketBot * (0.58 + (i % 2) * 0.20);
    const chunk = makeMesh(`coal_chunk_${i + 1}`, chunkGeo, matCoal);
    chunk.position.set(Math.cos(ang) * rad, L.basketBotY + 0.155 * S + (i % 3) * 0.025 * S, Math.sin(ang) * rad);
    chunk.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.2);
    chunk.scale.set(1.1, 0.72, 0.92);
    animGroup.add(chunk);
  }
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2 + 0.35;
    const rad = L.rBasketBot * (0.28 + (i % 2) * 0.26);
    const hot = makeMesh(`ember_nugget_${i + 1}`, hotCoalGeo, matEmber, false);
    hot.position.set(Math.cos(ang) * rad, L.basketBotY + 0.235 * S + (i % 2) * 0.022 * S, Math.sin(ang) * rad);
    hot.rotation.set(0.4 * i, 0.9 * i, 0.25 * i);
    animGroup.add(hot);
  }
  chunkGeo.dispose();
  hotCoalGeo.dispose();

  // 5. Optional Asymmetric Siege Tools Rack (+X flank, safely below rimY so lid opens freely)
  if (hasSiegeTools) {
    const rackX = L.rPlinthTop + 0.055 * S;
    const rackZ = 0.04 * S;

    // Bracket arm bridging from leg/stand rail to tool cup
    makeStrutBetween('tool_rack_arm',
      [L.rLegTop * 0.85, L.braceY, rackZ],
      [rackX, L.braceY, rackZ],
      0.016 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.064 * S, 0],
      [0.078 * S, 0.19 * S],
      [0.064 * S, 0.19 * S],
      [0.052 * S, 0.025 * S],
      [0, 0.025 * S]
    ], 10));
    const toolCup = markNamedPart(makeMesh('siege_tool_quiver_cup', cupGeo, matIron));
    toolCup.position.set(rackX, L.plinthH + 0.01 * S, rackZ);
    animGroup.add(toolCup);
    cupGeo.dispose();

    const cupBandGeo = new THREE.TorusGeometry(0.075 * S, 0.009 * S, 6, 12);
    const cupBand = makeMesh('tool_cup_brass_band', cupBandGeo, matBrass);
    cupBand.rotation.x = Math.PI * 0.5;
    cupBand.position.set(rackX, L.plinthH + 0.165 * S, rackZ);
    animGroup.add(cupBand);
    cupBandGeo.dispose();

    // Iron Ember Poker (stowed angled outward, well clear of hinged lid sweep)
    const pokerPts = [
      [rackX - 0.012 * S, L.plinthH + 0.035 * S, rackZ - 0.012 * S],
      [rackX + 0.045 * S, L.basketBotY + 0.08 * S, rackZ - 0.022 * S],
      [rackX + 0.095 * S, L.basketTopY - 0.04 * S, rackZ - 0.030 * S]
    ];
    const pokerShaftGeo = makeTaperedTube(pokerPts, [0.011 * S, 0.010 * S, 0.013 * S], 10, 6);
    const pokerShaft = markNamedPart(makeMesh('siege_ember_poker', pokerShaftGeo, matIron));
    animGroup.add(pokerShaft);
    pokerShaftGeo.dispose();

    const pokerGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.11 * S, 0.032 * S, 0.010 * S, 2, 2.4));
    const pokerGrip = makeMesh('poker_wood_grip', pokerGripGeo, matWood);
    pokerGrip.position.set(rackX + 0.096 * S, L.basketTopY - 0.045 * S, rackZ - 0.030 * S);
    pokerGrip.rotation.z = -0.15;
    animGroup.add(pokerGrip);
    pokerGripGeo.dispose();

    // Two Pitch-Dipped Fire Arrows stowed in the iron quiver cup
    const arrowShaftGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.44 * S, 6);
    const arrowTipGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.022 * S, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 53
    }));
    for (const [ai, dx, dz, tz] of [[1, 0.020, 0.024, -0.10], [2, -0.016, 0.032, -0.06]]) {
      const aShaft = makeMesh(`fire_arrow_shaft_${ai}`, arrowShaftGeo, matWood);
      aShaft.position.set(rackX + dx * S, L.plinthH + 0.25 * S, rackZ + dz * S);
      aShaft.rotation.z = tz;
      animGroup.add(aShaft);

      const aTip = makeMesh(`fire_arrow_pitch_head_${ai}`, arrowTipGeo, matEmber, false);
      aTip.position.set(rackX + (dx + 0.020) * S, L.plinthH + 0.47 * S, rackZ + dz * S);
      animGroup.add(aTip);
    }
    arrowShaftGeo.dispose();
    arrowTipGeo.dispose();
  }

  // 6. Rear Barrel Hinge Assembly & Hinged Domed Spark-Guard Lid (Zeroed Rest Pose)
  const hingeY = L.basketTopY + 0.018 * S;
  const hingeZ = -L.rBasketTop;

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.18 * S, 10);
  const hingeBarrel = markNamedPart(makeMesh('lid_hinge_barrel', hingeBarrelGeo, matBrass));
  hingeBarrel.rotation.z = Math.PI * 0.5;
  hingeBarrel.position.set(0, hingeY, hingeZ - 0.012 * S);
  animGroup.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.095 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`rear_hinge_strap_${sx > 0 ? 'l' : 'r'}`, hingeStrapGeo, matIron);
    strap.position.set(sx * 0.056 * S, hingeY - 0.042 * S, hingeZ - 0.014 * S);
    animGroup.add(strap);
  }
  hingeStrapGeo.dispose();

  // Front catch bracket on basket rim
  const frontCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const frontCatch = makeMesh('basket_front_catch', frontCatchGeo, matBrass);
  frontCatch.position.set(0, L.basketTopY - 0.016 * S, L.rBasketTop + 0.016 * S);
  animGroup.add(frontCatch);
  frontCatchGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, hingeY, hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidCenterZ = L.rBasketTop;
  const lidBaseRingGeo = new THREE.TorusGeometry(L.rBasketTop * 0.99, 0.020 * S, 8, lodSeg(24, 16));
  const lidBaseRing = markNamedPart(makeMesh('spark_lid_ring', lidBaseRingGeo, matIron));
  lidBaseRing.rotation.x = Math.PI * 0.5;
  lidBaseRing.position.set(0, 0.012 * S, lidCenterZ);
  lidOffset.add(lidBaseRing);
  lidBaseRingGeo.dispose();

  const lidMidRingGeo = new THREE.TorusGeometry(L.rBasketTop * 0.68, 0.013 * S, 8, lodSeg(20, 14));
  const lidMidRing = makeMesh('spark_lid_mid_ring', lidMidRingGeo, matBrass);
  lidMidRing.rotation.x = Math.PI * 0.5;
  lidMidRing.position.set(0, L.lidDomeH * 0.54, lidCenterZ);
  lidOffset.add(lidMidRing);
  lidMidRingGeo.dispose();

  // 4 Arched Dome Cage Ribs converging at the top finial
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const r0 = L.rBasketTop * 0.98;
    const domePts = [
      [ca * r0, 0.012 * S, lidCenterZ + sa * r0],
      [ca * (r0 * 0.78), L.lidDomeH * 0.52, lidCenterZ + sa * (r0 * 0.78)],
      [ca * (r0 * 0.36), L.lidDomeH * 0.92, lidCenterZ + sa * (r0 * 0.36)],
      [0, L.lidDomeH, lidCenterZ]
    ];
    const domeRibGeo = makeTaperedTube(domePts, [0.016 * S, 0.015 * S, 0.014 * S, 0.013 * S], 10, 6, {
      profile: 'rect', aspect: 1.2
    });
    const domeRib = makeMesh(`spark_lid_rib_${i + 1}`, domeRibGeo, matIron);
    lidOffset.add(domeRib);
    domeRibGeo.dispose();
  }

  // Top Crown Cap & Lifting Ring
  const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [0.082 * S, -0.012 * S],
    [0.072 * S, 0.022 * S],
    [0.040 * S, 0.048 * S],
    [0, 0.056 * S]
  ], 10));
  const crownCap = markNamedPart(makeMesh('spark_lid_crown', crownCapGeo, matBrass));
  crownCap.position.set(0, L.lidDomeH - 0.008 * S, lidCenterZ);
  lidOffset.add(crownCap);
  crownCapGeo.dispose();

  const liftRingGeo = new THREE.TorusGeometry(0.042 * S, 0.011 * S, 8, 14);
  const liftRing = makeMesh('spark_lid_lift_ring', liftRingGeo, matIron);
  liftRing.position.set(0, L.lidDomeH + 0.072 * S, lidCenterZ);
  lidOffset.add(liftRing);
  liftRingGeo.dispose();

  // Front Latch Hasp & High-Contrast Heat-Proof Pull Knob (Interactive Affordance)
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.088 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const lidHasp = markNamedPart(makeMesh('spark_lid_hasp', haspGeo, matBrass));
  lidHasp.position.set(0, -0.018 * S, lidCenterZ * 2 + 0.022 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  const pullKnobGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const pullKnob = makeMesh('spark_lid_affordance_knob', pullKnobGeo, matEmber, false);
  pullKnob.position.set(0, -0.012 * S, lidCenterZ * 2 + 0.040 * S);
  lidOffset.add(pullKnob);
  pullKnobGeo.dispose();

  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.basketBotY + 0.24 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.115 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rPlinthTop + 0.055 * S, L.plinthH + 0.20 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_siege_ember_basket',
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