// Asset: retro_ice_shaver | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Countertop cast-iron hand-crank shaved ice machine with spoked flywheel, press screw, drip tray, ice bowl & side syrup caddy.

export const meta = {
  id: 'retro_ice_shaver',
  name: 'Retro Ice Shaver',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_crank', 'removable_tray', 'customizable_colorway'],
  sceneTags: ['retro', 'ice_shaver', 'kakigori', 'ais_kacang', 'kitchen', 'appliance', 'prop', 'dessert'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Centered on the sliding drip tray beneath the shaving chute for a shaved ice bowl or dessert cup',
    top_stack: 'Top center finial of the ice-press handwheel for small signage or decorative toppers',
    slot_1: 'Left counter flank beside the base for an extra syrup bottle or spoon cup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_enamel',
      options: ['mint_enamel', 'cherry_diner', 'cobalt_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hasIceAndBowl: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSyrupRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    crankState: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Enamel Classic',
      values: { colorway: 'mint_enamel', accentColor: '', hasIceAndBowl: true, hasSyrupRack: true, crankState: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Counter Unit',
      values: { colorway: 'cobalt_vintage', accentColor: '', hasIceAndBowl: false, hasSyrupRack: false, crankState: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Diner Shaver',
      values: { colorway: 'cherry_diner', accentColor: '', hasIceAndBowl: true, hasSyrupRack: true, crankState: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Market Shaver',
      values: { colorway: 'cobalt_vintage', accentColor: '#00E5FF', hasIceAndBowl: true, hasSyrupRack: false, crankState: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Cherry Caddy Standby',
      values: { colorway: 'cherry_diner', accentColor: '#FF9E2C', hasIceAndBowl: false, hasSyrupRack: true, crankState: 0.7, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'retro_syrup_bottle_set',
    'shaved_ice_dessert_bowl',
    'vintage_blender_countertop',
    'diner_milkshake_mixer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_enamel', 'cherry_diner', 'cobalt_vintage'], 'mint_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hasIceAndBowl = options.hasIceAndBowl !== undefined ? Boolean(options.hasIceAndBowl) : true;
  const hasSyrupRack = options.hasSyrupRack !== undefined ? Boolean(options.hasSyrupRack) : true;
  const crankState = clamp(options.crankState, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, hasIceAndBowl, hasSyrupRack, crankState, nightMode, scale: scaleVal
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
    mint_enamel:    { body: '#5CB8A5', trim: '#FFF5E1', brass: '#D4A24C', steel: '#C2CDD8', wood: '#9C6B3F', rubber: '#2F353D', syrup: '#E83F6F', lamp: '#FF9E2C', bowl: '#FFF6E5' },
    cherry_diner:   { body: '#C93B4B', trim: '#FFF2DC', brass: '#DCAA50', steel: '#C8D2DC', wood: '#8B5A32', rubber: '#2B2F36', syrup: '#FF9E2C', lamp: '#FFCA3A', bowl: '#F4F7FA' },
    cobalt_vintage: { body: '#2F6FD6', trim: '#EAF2FA', brass: '#CFA04E', steel: '#BCC8D4', wood: '#7D4E28', rubber: '#282E38', syrup: '#00C2E0', lamp: '#00E5FF', bowl: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_enamel;
  const lampHex = resolveHex(accentColor, pal.lamp);
  const syrupHex = resolveHex(accentColor, pal.syrup);

  const S = scaleVal;
  const footH = 0.032 * S;
  const rFoot = 0.030 * S;
  const baseW = 0.38 * S;
  const baseH = 0.068 * S;
  const baseD = 0.34 * S;
  const baseBottomY = footH - 0.006 * S;
  const baseCenterY = baseBottomY + baseH * 0.5;
  const baseTopY = baseBottomY + baseH;
  const recessDepth = 0.024 * S;
  const trayFloorY = baseTopY - recessDepth;
  const pillarX = baseW * 0.5 - 0.046 * S;
  const pillarZ = -0.026 * S;
  const pillarH = 0.44 * S;
  const pillarBaseY = baseTopY - 0.014 * S;
  const bedY = baseTopY + 0.215 * S;
  const bedH = 0.034 * S;
  const bedD = 0.21 * S;
  const bedTopY = bedY + bedH * 0.5;
  const crownW = pillarX * 2 + 0.096 * S;
  const crownH = 0.072 * S;
  const crownD = 0.165 * S;
  const crownCenterY = pillarBaseY + pillarH + crownH * 0.18;
  const crownTopY = crownCenterY + crownH * 0.5;
  const domeH = 0.056 * S;
  const domeTopY = crownTopY + domeH;
  const rWheel = 0.145 * S;
  const wheelX = -(pillarX + 0.082 * S);
  const rTopWheel = 0.086 * S;
  const rBowl = 0.095 * S;
  const rBottle = 0.031 * S;
  const caddyX = baseW * 0.5 + 0.068 * S;

  const L = strictLayout({
    S, footH, rFoot, baseW, baseH, baseD, baseBottomY, baseCenterY, baseTopY,
    recessDepth, trayFloorY, pillarX, pillarZ, pillarH, pillarBaseY,
    bedY, bedH, bedD, bedTopY, crownW, crownH, crownD, crownCenterY, crownTopY,
    domeH, domeTopY, rWheel, wheelX, rTopWheel, rBowl, rBottle, caddyX
  });

  const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.32);

  const matEnamel = makeMat('mat_shaver_enamel', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matTrim = makeMat('mat_shaver_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.06
  });
  const matSteel = makeMat('mat_shaver_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_shaver_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.23, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_shaver_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matRubber = makeMat('mat_shaver_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBowl = makeMat('mat_shaver_bowl', 'primary_surface', {
    color: pal.bowl, roughness: 0.26, metalness: 0.04
  });
  const matSnow = makeMat('mat_shaved_ice_snow', 'stone_mineral', {
    color: '#F2F9FF', roughness: 0.76, metalness: 0.02
  });
  const matSyrupMain = makeMat('mat_shaver_syrup_main', 'cloth_accent', {
    color: syrupHex, roughness: 0.14, metalness: 0.08
  });
  const matSyrupAlt = makeMat('mat_shaver_syrup_alt', 'cloth_accent', {
    color: '#2EB872', roughness: 0.14, metalness: 0.08
  });
  const matIceOuter = makeMat('mat_ice_block_outer', 'glass_clear', {
    color: '#C8EEFF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.46, depthWrite: false
  });
  const matGlassBottle = makeMat('mat_syrup_bottle_glass', 'glass_clear', {
    color: '#E6F5FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matLamp = makeMat('mat_shaver_pilot_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_enamel;
    const lHex = rHex(applied.accentColor, p.lamp);
    const sHex = rHex(applied.accentColor, p.syrup);
    if (matByName.mat_shaver_enamel) matByName.mat_shaver_enamel.color.set(p.body);
    if (matByName.mat_shaver_trim) matByName.mat_shaver_trim.color.set(p.trim);
    if (matByName.mat_shaver_brass) matByName.mat_shaver_brass.color.set(p.brass);
    if (matByName.mat_shaver_steel) matByName.mat_shaver_steel.color.set(p.steel);
    if (matByName.mat_shaver_wood) matByName.mat_shaver_wood.color.set(p.wood);
    if (matByName.mat_shaver_bowl) matByName.mat_shaver_bowl.color.set(p.bowl);
    if (matByName.mat_shaver_syrup_main) matByName.mat_shaver_syrup_main.color.set(sHex);
    if (matByName.mat_shaver_pilot_lamp) {
      matByName.mat_shaver_pilot_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_shaver_pilot_lamp, lHex, 0.22);
      setNightEmissive(matByName.mat_shaver_pilot_lamp, lHex, 1.45);
    }
  });

  // 1. Cast-iron plinth base & 4 rubber leveling feet
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.042 * S, L.recessDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('shaver_base', baseGeo, matEnamel));
  baseMesh.position.set(0, L.baseCenterY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 1.04, L.footH * 0.35],
    [L.rFoot * 0.78, L.footH * 0.72],
    [L.rFoot * 0.86, L.footH],
    [0, L.footH]
  ], 14);
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`shaver_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), 0, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const rivet = makeMesh(`shaver_base_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.022 * S), L.baseTopY + 0.002 * S, sz * (L.baseD * 0.5 - 0.022 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();

  const rearSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.62, L.baseH * 0.65, 0.036 * S, 0.008 * S, 2, smooth));
  const rearSkirt = makeMesh('shaver_rear_counterweight', rearSkirtGeo, matEnamel);
  rearSkirt.position.set(0, L.baseCenterY, -(L.baseD * 0.5 + 0.010 * S));
  animGroup.add(rearSkirt);
  rearSkirtGeo.dispose();

  // 2. Twin sculpted cast-iron arch pillars
  const pillarPts = [
    [-0.078 * S, 0],
    [0.068 * S, 0],
    [0.052 * S, L.pillarH * 0.25],
    [0.046 * S, L.pillarH * 0.62],
    [0.056 * S, L.pillarH],
    [-0.058 * S, L.pillarH],
    [-0.048 * S, L.pillarH * 0.62],
    [-0.056 * S, L.pillarH * 0.25]
  ];
  const pillarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pillarPts, 0.048 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.024 * S, 0.168 * S, 0.008 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pillar = markNamedPart(makeMesh(`shaver_pillar_${tag}`, pillarGeo, matEnamel));
    pillar.position.set(sx * L.pillarX, L.pillarBaseY, L.pillarZ);
    animGroup.add(pillar);

    const flange = makeMesh(`shaver_pillar_flange_${tag}`, flangeGeo, matTrim);
    flange.position.set(sx * L.pillarX, L.baseTopY + 0.008 * S, L.pillarZ);
    animGroup.add(flange);
  }
  pillarGeo.dispose();
  flangeGeo.dispose();

  // Rear structural tie-bar between pillars for back-3/4 visual solidity
  const rearTie = makeStrutBetween(
    'shaver_rear_tie_bar',
    [-L.pillarX, L.bedY + 0.075 * S, L.pillarZ - 0.036 * S],
    [L.pillarX, L.bedY + 0.075 * S, L.pillarZ - 0.036 * S],
    0.015 * S,
    matBrass,
    { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(rearTie);

  // 3. Blade-bed deck, stainless shaving chute, angled blade & brass thumbscrews
  const bedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarX * 2 + 0.028 * S, L.bedH, L.bedD, 0.010 * S, 2, smooth));
  const bedMesh = markNamedPart(makeMesh('shaver_blade_bed', bedGeo, matSteel));
  bedMesh.position.set(0, L.bedY, -0.01 * S);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  const chuteGeo = makeLatheProfile([
    [0, -0.044 * S],
    [0.038 * S, -0.044 * S],
    [0.044 * S, -0.036 * S],
    [0.076 * S, 0],
    [0, 0]
  ], 18);
  const chuteMesh = markNamedPart(makeMesh('shaver_ice_chute', chuteGeo, matSteel));
  chuteMesh.position.set(0, L.bedY - L.bedH * 0.42, -0.005 * S);
  animGroup.add(chuteMesh);
  chuteGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, -0.005 * S], [0.068 * S, -0.005 * S], [0.062 * S, 0.014 * S], [-0.062 * S, 0.014 * S]],
    0.028 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const bladeMesh = makeMesh('shaver_steel_blade', bladeGeo, matSteel);
  bladeMesh.position.set(0, L.bedTopY + 0.003 * S, 0.048 * S);
  bladeMesh.rotation.x = 0.24;
  animGroup.add(bladeMesh);
  bladeGeo.dispose();

  const thumbGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.014 * S], [0.016 * S, 0.016 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const screw = makeMesh(`shaver_blade_screw_${sx > 0 ? 'l' : 'r'}`, thumbGeo, matBrass);
    screw.rotation.x = Math.PI * 0.5;
    screw.position.set(sx * 0.064 * S, L.bedY, L.bedD * 0.5 - 0.016 * S);
    animGroup.add(screw);
  }
  thumbGeo.dispose();

  // 4. Upper crown bridge, bevel-gear dome, pilot lamp & decals
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.018 * S, 2, smooth, 0.96));
  const crownMesh = markNamedPart(makeMesh('shaver_crown_bridge', crownGeo, matEnamel));
  crownMesh.position.set(0, L.crownCenterY, L.pillarZ);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.066 * S, L.domeH * 0.32],
    [0.052 * S, L.domeH * 0.72],
    [0.036 * S, L.domeH],
    [0, L.domeH]
  ], 18);
  const domeMesh = markNamedPart(makeMesh('shaver_gear_dome', domeGeo, matEnamel));
  domeMesh.position.set(0, L.crownTopY - 0.008 * S, -0.01 * S);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.014 * S], [0.032 * S, 0.018 * S], [0, 0.018 * S]
  ], 16);
  const domeCollar = makeMesh('shaver_dome_collar', collarGeo, matBrass);
  domeCollar.position.set(0, L.domeTopY - 0.012 * S, -0.01 * S);
  animGroup.add(domeCollar);
  collarGeo.dispose();

  // Retro pilot indicator lamp on upper-left (+X) crown shoulder
  const lampBezelGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.014 * S], [0.015 * S, 0.020 * S], [0, 0.020 * S]
  ], 14);
  const lampBezel = makeMesh('shaver_lamp_bezel', lampBezelGeo, matBrass);
  lampBezel.position.set(L.pillarX * 0.82, L.crownTopY - 0.004 * S, L.pillarZ + 0.022 * S);
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampLens = markNamedPart(makeMesh('shaver_pilot_lamp', new THREE.SphereGeometry(0.015 * S, 12, 10), matLamp, false));
  lampLens.position.set(L.pillarX * 0.82, L.crownTopY + 0.016 * S, L.pillarZ + 0.022 * S);
  animGroup.add(lampLens);

  // Rear gearbox inspection plate + bolts (back-3/4 detail)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.052 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const rearPlate = makeMesh('shaver_rear_gear_cover', rearPlateGeo, matTrim);
  rearPlate.position.set(0, L.crownCenterY, L.pillarZ - L.crownD * 0.5 - 0.003 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`shaver_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * 0.042 * S, L.crownCenterY + sy * 0.016 * S, L.pillarZ - L.crownD * 0.5 - 0.012 * S);
      animGroup.add(bolt);
    }
  }
  rivetGeo.dispose();

  // Front vintage enamel badge decal
  const matFrontBadge = makeCanvasDecal('mat_shaver_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#243447';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FROST KING', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NO. 1958  SHAVED ICE', w * 0.5, h * 0.76, w - 56);
  }, {
    width: 384, height: 128, roughness: 0.30, metalness: 0.12,
    dayEmissive: '#FFF5E1', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.35
  });
  mountSurfaceDecal('shaver_front_nameplate', crownMesh, matFrontBadge, [0.165 * S, 0.046 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear brass serial plate decal
  const matRearBadge = makeCanvasDecal('mat_shaver_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2F22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAST IRON  PAT. 58', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 80, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('shaver_rear_serial_plate', rearSkirt, matRearBadge, [0.135 * S, 0.032 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Articulated Hand-Crank Flywheel (lever_pivot -> lever_crank_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.wheelX, L.crownCenterY, L.pillarZ], {
    role: 'crank_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: crankState
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_crank_offset', { rot: [crankState * Math.PI * 1.5, 0, 0] });

  // Mechanical axle bridge from flywheel hub into crown gear housing
  makeStrutBetween(
    'shaver_crank_axle',
    [0, 0, 0],
    [Math.abs(L.wheelX) - L.crownW * 0.5 + 0.028 * S, 0, 0],
    0.016 * S,
    matSteel,
    { embed: 0.016 * S, radialSeg: 12, parent: leverOffset }
  );

  const rimMesh = markNamedPart(makeMesh('shaver_flywheel_rim', new THREE.TorusGeometry(L.rWheel, 0.015 * S, 10, 28), matEnamel));
  rimMesh.rotation.y = Math.PI * 0.5;
  leverOffset.add(rimMesh);

  const hubGeo = makeLatheProfile([
    [0, -0.022 * S], [0.030 * S, -0.022 * S], [0.032 * S, 0.016 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const wheelHub = makeMesh('shaver_flywheel_hub', hubGeo, matBrass);
  wheelHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(wheelHub);
  hubGeo.dispose();

  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2;
    const py = Math.cos(ang) * L.rWheel;
    const pz = Math.sin(ang) * L.rWheel;
    makeStrutBetween(
      `shaver_flywheel_spoke_${i + 1}`,
      [0, 0, 0],
      [0, py, pz],
      [0.011 * S, 0.008 * S],
      matTrim,
      { embedA: 0.008 * S, embedB: 0.008 * S, radialSeg: 8, parent: leverOffset }
    );
  }

  // Turned wooden crank handle on flywheel rim
  const handleY = L.rWheel * 0.84;
  makeStrutBetween(
    'shaver_handle_pin',
    [0, handleY, 0],
    [-0.026 * S, handleY, 0],
    0.009 * S,
    matBrass,
    { embed: 0.008 * S, radialSeg: 8, parent: leverOffset }
  );
  const handleGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.015 * S, 0.022 * S],
    [0.021 * S, 0.058 * S],
    [0.017 * S, 0.088 * S],
    [0.010 * S, 0.096 * S],
    [0, 0.096 * S]
  ], 14);
  const crankHandle = markNamedPart(makeMesh('shaver_crank_handle', handleGeo, matWood));
  crankHandle.rotation.z = Math.PI * 0.5;
  crankHandle.position.set(-0.020 * S, handleY, 0);
  leverOffset.add(crankHandle);
  handleGeo.dispose();

  // 6. Articulated Ice-Press Spindle & Top 3-Spoke Wheel (press_screw_pivot -> press_screw_offset)
  const pressPivot = markNamedPart(mountPivotAtLocal('press_screw_pivot', animGroup, [0, L.domeTopY, -0.01 * S], {
    role: 'ice_press_screw',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.065 * S, 0] },
    defaultOpenRatio: crankState
  }));
  const pressOffset = makeOffsetGroup(pressPivot, 'press_screw_offset', { pos: [0, -crankState * 0.022 * S, 0] });

  const gripperLocalY = (L.bedTopY + 0.140 * S) - L.domeTopY;
  const shaftTopLocalY = 0.078 * S;
  makeStrutBetween(
    'shaver_press_spindle',
    [0, gripperLocalY, 0],
    [0, shaftTopLocalY, 0],
    0.012 * S,
    matSteel,
    { embed: 0.010 * S, radialSeg: 12, parent: pressOffset }
  );

  // Spiked brass ice-gripper plate inside the chamber
  const gripperGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.056 * S, 0.014 * S], [0.024 * S, 0.024 * S], [0, 0.024 * S]
  ], 16);
  const gripperMesh = markNamedPart(makeMesh('shaver_ice_gripper', gripperGeo, matBrass));
  gripperMesh.position.set(0, gripperLocalY, 0);
  pressOffset.add(gripperMesh);
  gripperGeo.dispose();

  const spikeGeo = new THREE.ConeGeometry(0.0055 * S, 0.014 * S, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const spike = makeMesh(`shaver_gripper_spike_${i + 1}`, spikeGeo, matSteel);
    spike.rotation.x = Math.PI;
    spike.position.set(Math.cos(a) * 0.040 * S, gripperLocalY - 0.005 * S, Math.sin(a) * 0.040 * S);
    pressOffset.add(spike);
  }
  spikeGeo.dispose();

  // Top 3-spoke press handwheel (rich top-down silhouette)
  const topWheelRim = markNamedPart(makeMesh('shaver_top_wheel_rim', new THREE.TorusGeometry(L.rTopWheel, 0.011 * S, 10, 24), matBrass));
  topWheelRim.rotation.x = Math.PI * 0.5;
  topWheelRim.position.set(0, shaftTopLocalY - 0.006 * S, 0);
  pressOffset.add(topWheelRim);

  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    makeStrutBetween(
      `shaver_top_wheel_spoke_${i + 1}`,
      [0, shaftTopLocalY - 0.006 * S, 0],
      [Math.cos(a) * L.rTopWheel, shaftTopLocalY - 0.006 * S, Math.sin(a) * L.rTopWheel],
      0.008 * S,
      matBrass,
      { embed: 0.006 * S, radialSeg: 8, parent: pressOffset }
    );
  }
  const finialGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.014 * S], [0.014 * S, 0.028 * S], [0, 0.032 * S]
  ], 14);
  const topFinial = makeMesh('shaver_top_finial', finialGeo, matEnamel);
  topFinial.position.set(0, shaftTopLocalY - 0.012 * S, 0);
  pressOffset.add(topFinial);
  finialGeo.dispose();

  // 7. Sliding Front Drip Tray (drawer_tray_pivot -> drawer_tray_offset)
  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.trayFloorY, 0], {
    role: 'drip_tray_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.12 * S] },
    defaultOpenRatio: crankState * 0.35
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, crankState * 0.042 * S] });

  const trayW = L.baseW - 0.098 * S;
  const trayH = 0.026 * S;
  const trayD = L.baseD - 0.098 * S;
  const trayPanGeo = makeRecessedPanel(trayW, trayH, trayD, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' });
  const trayPan = markNamedPart(makeMesh('shaver_drip_tray', trayPanGeo, matSteel));
  trayPan.position.set(0, trayH * 0.5, 0);
  trayOffset.add(trayPan);
  trayPanGeo.dispose();

  const barGeo = makeRoundedBox(trayW - 0.044 * S, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (let i = -3; i <= 3; i++) {
    const bar = makeMesh(`shaver_tray_grate_${i + 4}`, barGeo, matSteel);
    bar.position.set(0, trayH - 0.003 * S, i * 0.026 * S);
    trayOffset.add(bar);
  }
  barGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const trayPull = makeMesh('shaver_tray_pull', pullGeo, matBrass);
  trayPull.position.set(0, trayH * 0.65, trayD * 0.5 + 0.008 * S);
  trayOffset.add(trayPull);
  pullGeo.dispose();

  // 8. Conditional Ice Block + Ceramic Bowl & Shaved Ice Mountain (hasIceAndBowl)
  if (hasIceAndBowl) {
    const iceW = 0.138 * S;
    const iceH = 0.132 * S;
    const iceCoreGeo = makeRoundedBox(iceW * 0.78, iceH * 0.78, iceW * 0.78, 0.016 * S, 2, 2.2);
    const iceCore = makeMesh('shaver_ice_block_core', iceCoreGeo, matSnow);
    iceCore.position.set(0, L.bedTopY + iceH * 0.5, -0.01 * S);
    animGroup.add(iceCore);
    iceCoreGeo.dispose();

    const iceOuterGeo = makeRoundedBox(iceW, iceH, iceW, 0.018 * S, 2, 2.15);
    const iceOuter = markNamedPart(makeMesh('shaver_ice_block', iceOuterGeo, matIceOuter, false));
    iceOuter.position.set(0, L.bedTopY + iceH * 0.5, -0.01 * S);
    animGroup.add(iceOuter);
    iceOuterGeo.dispose();

    const bowlGeo = makeLatheProfile([
      [0, 0],
      [L.rBowl * 0.52, 0],
      [L.rBowl * 0.56, 0.012 * S],
      [L.rBowl * 0.88, 0.036 * S],
      [L.rBowl, 0.072 * S],
      [L.rBowl * 0.90, 0.072 * S],
      [L.rBowl * 0.76, 0.034 * S],
      [L.rBowl * 0.42, 0.016 * S],
      [0, 0.016 * S]
    ], 20);
    const bowlMesh = markNamedPart(makeMesh('shaver_dessert_bowl', bowlGeo, matBowl));
    bowlMesh.position.set(0, trayH, 0.005 * S);
    trayOffset.add(bowlMesh);
    bowlGeo.dispose();

    const snowGeo = makeSmoothBlob(L.rBowl * 0.86, {
      wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.4, scaleX: 1.0, scaleY: 0.84, scaleZ: 1.0, seed: 19
    });
    const snowMound = markNamedPart(makeMesh('shaver_shaved_ice_mound', snowGeo, matSnow));
    snowMound.position.set(0, trayH + 0.064 * S, 0.005 * S);
    trayOffset.add(snowMound);
    snowGeo.dispose();

    const syrupCapGeo = makeSmoothBlob(L.rBowl * 0.64, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 4.0, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0, seed: 31
    });
    const syrupCap = makeMesh('shaver_syrup_drizzle', syrupCapGeo, matSyrupMain);
    syrupCap.position.set(0, trayH + 0.106 * S, 0.005 * S);
    trayOffset.add(syrupCap);
    syrupCapGeo.dispose();

    const spoonGroup = makeGroup('shaver_dessert_spoon');
    spoonGroup.position.set(L.rBowl * 0.62, trayH + 0.078 * S, 0.032 * S);
    spoonGroup.rotation.set(0.28, 0.35, -0.52);
    makeStrutBetween('shaver_spoon_stem', [0, -0.025 * S, 0], [0, 0.065 * S, 0], [0.0045 * S, 0.006 * S], matSteel, { radialSeg: 8, parent: spoonGroup });
    const spoonHead = makeMesh('shaver_spoon_bowl', new THREE.SphereGeometry(0.015 * S, 10, 8), matSteel);
    spoonHead.scale.set(0.85, 1.25, 0.35);
    spoonHead.position.set(0, -0.030 * S, 0);
    spoonGroup.add(spoonHead);
    trayOffset.add(spoonGroup);
  }

  // 9. Conditional Side Syrup Caddy & Twin Retro Bottles (hasSyrupRack — Hero Asymmetry)
  if (hasSyrupRack) {
    const caddyTrayGeo = makeRecessedPanel(0.105 * S, 0.022 * S, 0.195 * S, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' });
    const caddyTray = markNamedPart(makeMesh('shaver_syrup_caddy', caddyTrayGeo, matTrim));
    caddyTray.position.set(L.caddyX, L.baseTopY + 0.024 * S, -0.01 * S);
    animGroup.add(caddyTray);
    caddyTrayGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `shaver_caddy_bracket_${sz > 0 ? 'f' : 'b'}`,
        [L.baseW * 0.5 - 0.016 * S, L.baseCenterY, -0.01 * S + sz * 0.062 * S],
        [L.caddyX - 0.012 * S, L.baseTopY + 0.018 * S, -0.01 * S + sz * 0.062 * S],
        0.009 * S,
        matBrass,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const bottleGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rBottle, 0],
      [L.rBottle * 1.02, 0.095 * S],
      [L.rBottle * 0.56, 0.132 * S],
      [L.rBottle * 0.42, 0.165 * S],
      [L.rBottle * 0.48, 0.174 * S],
      [0, 0.174 * S]
    ], 16);
    const bottleLiquidGeo = makeLatheProfile([
      [0, 0.008 * S],
      [L.rBottle * 0.84, 0.008 * S],
      [L.rBottle * 0.86, 0.092 * S],
      [L.rBottle * 0.62, 0.118 * S],
      [0, 0.118 * S]
    ], 14);
    const spoutGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.015 * S, 0.018 * S], [0.006 * S, 0.044 * S], [0, 0.046 * S]
    ], 12);

    const bottleSpecs = [
      { tag: 'front', z: -0.01 * S + 0.048 * S, matLiq: matSyrupMain },
      { tag: 'rear',  z: -0.01 * S - 0.048 * S, matLiq: matSyrupAlt }
    ];
    for (const b of bottleSpecs) {
      const bY = L.baseTopY + 0.023 * S;
      const liq = makeMesh(`shaver_syrup_liquid_${b.tag}`, bottleLiquidGeo, b.matLiq);
      liq.position.set(L.caddyX, bY, b.z);
      animGroup.add(liq);

      const glass = makeMesh(`shaver_syrup_bottle_${b.tag}`, bottleGlassGeo, matGlassBottle, false);
      glass.position.set(L.caddyX, bY, b.z);
      animGroup.add(glass);

      const spout = makeMesh(`shaver_syrup_spout_${b.tag}`, spoutGeo, matBrass);
      spout.position.set(L.caddyX, bY + 0.170 * S, b.z);
      animGroup.add(spout);
    }
    bottleGlassGeo.dispose();
    bottleLiquidGeo.dispose();
    spoutGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', trayOffset, [0, trayH, 0.005 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', pressOffset, [0, shaftTopLocalY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.caddyX, L.baseTopY + 0.036 * S, -0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_shaver_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_shaver_crank',
    type: 'box',
    parentNode: leverOffset,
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