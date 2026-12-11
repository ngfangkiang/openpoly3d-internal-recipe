// Asset: ration_barrel_open | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Openable iron-hooped oak ration barrel with articulated hinged lid, brass inspection lantern, and packed camp provisions.
// Rig: hinge_mechanism (lid_pivot) | Sockets: interior_socket, slot_1, top_stack

export const meta = {
  id: 'ration_barrel_open',
  name: 'Ration Barrel Open',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'supply_refill', 'customizable_colorway'],
  sceneTags: ['camping', 'barrel', 'ration', 'food', 'supply', 'prop', 'outdoor', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of open barrel cavity for ration pickups, ladle, or status VFX',
    slot_1: 'Secondary interior supply slot for small provisions or flasks',
    top_stack: 'Top center of the barrel lid for stacking lanterns, mugs, or maps when closed'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'camp_oak',
      options: ['camp_oak', 'iron_garrison', 'seafarer_tar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 1
    },
    hasRationPack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Open Camp Ration Barrel',
      values: { colorway: 'camp_oak', accentColor: '', hoopCount: 4, hasRationPack: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Sealed Cask',
      values: { colorway: 'iron_garrison', accentColor: '', hoopCount: 2, hasRationPack: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Expedition Barrel',
      values: { colorway: 'seafarer_tar', accentColor: '', hoopCount: 4, hasRationPack: true, openAmount: 1.0, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Campfire Watch Barrel',
      values: { colorway: 'camp_oak', accentColor: '#FF9E2C', hoopCount: 3, hasRationPack: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Empty Garrison Keg',
      values: { colorway: 'iron_garrison', accentColor: '#00E5FF', hoopCount: 3, hasRationPack: false, openAmount: 0.55, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'camp_ration_crate',
    'wooden_water_canteen',
    'campfire_cooking_pot',
    'canvas_supply_sack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['camp_oak', 'iron_garrison', 'seafarer_tar'], 'camp_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopCount = clampInt(options.hoopCount, 2, 4, 4);
  const hasRationPack = options.hasRationPack !== undefined ? Boolean(options.hasRationPack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopCount, hasRationPack, openAmount, nightMode, scale: scaleVal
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
    camp_oak:      { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', burlap: '#D8BE8C', leather: '#5A3A22', produce: '#C93B4B', glow: '#FF9E2C' },
    iron_garrison: { wood: '#735840', woodDark: '#4D3A2A', iron: '#2F3640', brass: '#B8C4D0', burlap: '#C6B496', leather: '#443226', produce: '#3B8C5A', glow: '#00E5FF' },
    seafarer_tar:  { wood: '#66452E', woodDark: '#422B1C', iron: '#2C313A', brass: '#E2B24E', burlap: '#DFC99B', leather: '#543022', produce: '#D96B27', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.camp_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const barrelH = 0.76 * S;
  const rBot = 0.225 * S;
  const rBelly = 0.285 * S;
  const rTop = 0.238 * S;
  const wallT = 0.032 * S;
  const floorY = 0.14 * S;
  const hoopThick = 0.011 * S;
  const hoopH = 0.044 * S;
  const lidThick = 0.036 * S;
  const lidLipH = 0.016 * S;
  const rLid = rTop + 0.008 * S;
  const rPlug = rTop - wallT - 0.009 * S;
  const lidHingeY = barrelH + 0.006 * S;
  const lidHingeZ = -rTop - 0.006 * S;
  const L = strictLayout({
    S, barrelH, rBot, rBelly, rTop, wallT, floorY,
    hoopThick, hoopH, lidThick, lidLipH, rLid, rPlug, lidHingeY, lidHingeZ
  });

  const evalBarrelR = (y) => {
    const t = Math.max(0, Math.min(1, y / L.barrelH));
    const baseR = L.rBot + (L.rTop - L.rBot) * t;
    const bulge = Math.sin(t * Math.PI) * (L.rBelly - (L.rBot + L.rTop) * 0.5);
    return baseR + bulge;
  };

  const smoothVal = roleProfile.smoothness || 2.35;
  const weathVal = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: weathVal
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: weathVal
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: weathVal
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBurlap = makeMat('mat_ration_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_ration_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matBread = makeMat('mat_ration_bread', 'primary_surface', {
    color: '#D6A15C', roughness: 0.82, metalness: 0.0
  });
  const matCheese = makeMat('mat_ration_cheese', 'primary_surface', {
    color: '#F3C85A', roughness: 0.48, metalness: 0.02
  });
  const matProduce = makeMat('mat_ration_produce', 'primary_surface', {
    color: pal.produce, roughness: 0.42, metalness: 0.04
  });
  const matJerky = makeMat('mat_ration_jerky', 'secondary_trim', {
    color: '#7A3528', roughness: 0.58, metalness: 0.02
  });
  const matCork = makeMat('mat_ration_cork', 'wood_natural', {
    color: '#B88D60', roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cork'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_barrel_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.camp_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_ration_burlap) matByName.mat_ration_burlap.color.set(p.burlap);
    if (matByName.mat_ration_leather) matByName.mat_ration_leather.color.set(p.leather);
    if (matByName.mat_ration_produce) matByName.mat_ration_produce.color.set(p.produce);
    if (matByName.mat_barrel_glow) {
      matByName.mat_barrel_glow.color.set(gHex);
      setDayEmissive(matByName.mat_barrel_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_barrel_glow, gHex, 1.45);
    }
  });

  // 1. Primary Hollow Watertight Oak Barrel Shell
  const barrelProfile = [[0, 0], [L.rBot - 0.012 * S, 0]];
  const profileSteps = 12;
  for (let i = 0; i <= profileSteps; i++) {
    const y = (i / profileSteps) * L.barrelH;
    barrelProfile.push([evalBarrelR(y), y]);
  }
  barrelProfile.push([L.rTop - L.wallT * 0.45, L.barrelH + 0.008 * S]);
  barrelProfile.push([L.rTop - L.wallT, L.barrelH]);
  for (let i = profileSteps - 1; i >= 2; i--) {
    const y = L.floorY + ((i - 2) / (profileSteps - 2)) * (L.barrelH - L.floorY);
    barrelProfile.push([Math.max(0.05 * S, evalBarrelR(y) - L.wallT), y]);
  }
  barrelProfile.push([Math.max(0.05 * S, L.rBot - L.wallT), L.floorY]);
  barrelProfile.push([0, L.floorY]);

  const barrelGeo = makeLatheProfile(barrelProfile, lodSeg(22, 14), null, 38);
  const barrelBody = markNamedPart(makeMesh('barrel_body', barrelGeo, matWood));
  animGroup.add(barrelBody);
  barrelGeo.dispose();

  // Inner dark chime rim lining for visual depth from top-down view
  const innerRimProfile = [
    [L.rTop - L.wallT - 0.004 * S, L.barrelH - 0.055 * S],
    [L.rTop - L.wallT + 0.003 * S, L.barrelH - 0.055 * S],
    [L.rTop - L.wallT + 0.003 * S, L.barrelH - 0.002 * S],
    [L.rTop - L.wallT - 0.004 * S, L.barrelH - 0.002 * S],
    [L.rTop - L.wallT - 0.004 * S, L.barrelH - 0.055 * S]
  ];
  const innerRimGeo = makeLatheProfile(innerRimProfile, lodSeg(20, 12), null, 35);
  const innerRim = makeMesh('barrel_inner_chime', innerRimGeo, matWoodDark);
  animGroup.add(innerRim);
  innerRimGeo.dispose();

  // Bottom oak chime ring for grounded floor contact
  const baseRingProfile = [
    [L.rBot - 0.014 * S, 0],
    [L.rBot + 0.008 * S, 0],
    [L.rBot + 0.010 * S, 0.026 * S],
    [L.rBot - 0.006 * S, 0.032 * S],
    [L.rBot - 0.014 * S, 0.024 * S],
    [L.rBot - 0.014 * S, 0]
  ];
  const baseRingGeo = makeLatheProfile(baseRingProfile, lodSeg(22, 14), null, 35);
  const baseRing = makeMesh('barrel_base_chime', baseRingGeo, matWoodDark);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  // 2. Forged Iron Hoops & Chunky Brass Rivets (controlled by hoopCount)
  const hoopFracsMap = {
    2: [0.13, 0.86],
    3: [0.13, 0.50, 0.86],
    4: [0.12, 0.36, 0.64, 0.87]
  };
  const hoopFracs = hoopFracsMap[hoopCount] || hoopFracsMap[4];
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);

  for (let hi = 0; hi < hoopFracs.length; hi++) {
    const yMid = hoopFracs[hi] * L.barrelH;
    const yLo = yMid - L.hoopH * 0.5;
    const yHi = yMid + L.hoopH * 0.5;
    const rLo = evalBarrelR(yLo);
    const rHi = evalBarrelR(yHi);
    const hoopProfile = [
      [rLo - 0.004 * S, yLo],
      [rLo + L.hoopThick, yLo + 0.004 * S],
      [rHi + L.hoopThick, yHi - 0.004 * S],
      [rHi - 0.004 * S, yHi],
      [rLo - 0.004 * S, yLo]
    ];
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopProfile, lodSeg(22, 14), null, 35));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hi + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rMid = evalBarrelR(yMid) + L.hoopThick - 0.001 * S;
    for (let ri = 0; ri < 6; ri++) {
      const ang = (ri / 6) * Math.PI * 2 + (hi % 2) * (Math.PI / 6);
      const rivet = makeMesh(`barrel_rivet_${hi + 1}_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(ang) * rMid, yMid, Math.cos(ang) * rMid);
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  // 3. Front Stencil Decal ("RATIONS / LOT 04")
  const matStencil = makeCanvasDecal('mat_ration_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3D2716';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#E8D5AE';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#F5E6C4';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RATIONS', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CAMP SUPPLY · 04', w * 0.5, h * 0.74, w - 56);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.04 });
  mountSurfaceDecal('barrel_front_stencil', barrelBody, matStencil, [0.24 * S, 0.12 * S], {
    face: '+z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Front Brass Hasp Catch Plate & Glowing Supply Seal
  const yLatch = L.barrelH - 0.068 * S;
  const rLatch = evalBarrelR(yLatch);
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.046 * S, 0.042 * S], [0.046 * S, 0.042 * S], [0.036 * S, -0.046 * S], [0, -0.064 * S], [-0.036 * S, -0.046 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('barrel_latch_plate', latchPlateGeo, matBrass));
  latchPlate.position.set(0, yLatch, rLatch + 0.004 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const sealGem = makeMesh('barrel_seal_gem', sealGemGeo, matGlow, false);
  sealGem.position.set(0, yLatch - 0.006 * S, rLatch + 0.022 * S);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  // 5. Lower-Front-Right Asymmetric Brass Spigot Tap
  const spigAng = -0.52;
  const ySpig = 0.23 * L.barrelH;
  const rSpig = evalBarrelR(ySpig);
  const spigotGroup = makeGroup('barrel_spigot_group');
  spigotGroup.position.set(Math.sin(spigAng) * (rSpig - 0.012 * S), ySpig, Math.cos(spigAng) * (rSpig - 0.012 * S));
  spigotGroup.rotation.y = spigAng;
  animGroup.add(spigotGroup);

  const spigBaseGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.018 * S], [0.014 * S, 0.024 * S], [0.013 * S, 0.072 * S], [0, 0.074 * S]
  ], 10);
  const spigBase = markNamedPart(makeMesh('barrel_spigot_body', spigBaseGeo, matBrass));
  spigBase.rotation.x = Math.PI * 0.5;
  spigotGroup.add(spigBase);
  spigBaseGeo.dispose();

  const spigNozzleGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.012 * S, 0.032 * S], [0, 0.034 * S]
  ], 8);
  const spigNozzle = makeMesh('barrel_spigot_nozzle', spigNozzleGeo, matBrass);
  spigNozzle.position.set(0, -0.028 * S, 0.064 * S);
  spigotGroup.add(spigNozzle);
  spigNozzleGeo.dispose();

  const spigValveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, smoothVal));
  const spigValve = makeMesh('barrel_spigot_valve', spigValveGeo, matIron);
  spigValve.position.set(0, 0.022 * S, 0.044 * S);
  spigotGroup.add(spigValve);
  spigValveGeo.dispose();

  // 6. Forged Side Carrying Handles (Left & Right)
  const yHandle = 0.53 * L.barrelH;
  const rHandle = evalBarrelR(yHandle);
  const hPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.076 * S, 0.064 * S, 0.006 * S, 1, smoothVal));
  const hRingGeo = new THREE.TorusGeometry(0.042 * S, 0.009 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hPlate = makeMesh(`barrel_handle_plate_${tag}`, hPlateGeo, matIron);
    hPlate.position.set(sx * (rHandle - 0.002 * S), yHandle, 0);
    animGroup.add(hPlate);

    const hRing = markNamedPart(makeMesh(`barrel_handle_${tag}`, hRingGeo, matIron));
    hRing.rotation.y = Math.PI * 0.5;
    hRing.rotation.x = sx * 0.18;
    hRing.position.set(sx * (rHandle + 0.016 * S), yHandle - 0.024 * S, 0);
    animGroup.add(hRing);
  }
  hPlateGeo.dispose();
  hRingGeo.dispose();

  // 7. Back-3/4 Twin Heavy Rear Strap Hinges (bridging barrel rear to lid_pivot)
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.13 * S, 0.018 * S, 0.005 * S, 1, smoothVal));
  const knuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.056 * S, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * 0.095 * S;
    const strap = markNamedPart(makeMesh(`barrel_rear_hinge_${tag}`, rearStrapGeo, matIron));
    strap.position.set(hx, L.barrelH - 0.058 * S, -evalBarrelR(L.barrelH - 0.058 * S) + 0.006 * S);
    strap.rotation.x = -0.14;
    animGroup.add(strap);

    const knuckle = makeMesh(`barrel_hinge_knuckle_${tag}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  rearStrapGeo.dispose();
  knuckleGeo.dispose();

  // 8. Asymmetric Front-Left Camp Inspection Lantern (on forged bracket)
  const lantAng = 0.84;
  const yLantHook = 0.72 * L.barrelH;
  const rLantHook = evalBarrelR(yLantHook);
  const hookBase = [Math.sin(lantAng) * (rLantHook - 0.012 * S), yLantHook, Math.cos(lantAng) * (rLantHook - 0.012 * S)];
  const hookTip = [Math.sin(lantAng) * (rLantHook + 0.072 * S), yLantHook + 0.018 * S, Math.cos(lantAng) * (rLantHook + 0.072 * S)];
  makeStrutBetween('barrel_lantern_hook', hookBase, hookTip, [0.009 * S, 0.007 * S], matIron, { embed: 0.014 * S, parent: animGroup });

  const lantGroup = markNamedPart(makeGroup('barrel_camp_lantern'));
  lantGroup.position.set(hookTip[0], hookTip[1] - 0.088 * S, hookTip[2]);
  animGroup.add(lantGroup);

  const lantCapGeo = makeLatheProfile([
    [0, 0.088 * S], [0.018 * S, 0.082 * S], [0.044 * S, 0.062 * S], [0.046 * S, 0.052 * S], [0, 0.052 * S]
  ], 12);
  const lantCap = makeMesh('lantern_cap', lantCapGeo, matBrass);
  lantGroup.add(lantCap);
  lantCapGeo.dispose();

  const lantBaseGeo = makeLatheProfile([
    [0, -0.042 * S], [0.042 * S, -0.042 * S], [0.046 * S, -0.026 * S], [0.036 * S, -0.018 * S], [0, -0.018 * S]
  ], 12);
  const lantBase = makeMesh('lantern_base', lantBaseGeo, matBrass);
  lantGroup.add(lantBase);
  lantBaseGeo.dispose();

  const lantGlassGeo = new THREE.CylinderGeometry(0.033 * S, 0.030 * S, 0.070 * S, 12, 1, false);
  const lantGlass = makeMesh('lantern_glass', lantGlassGeo, matGlass, false);
  lantGlass.position.set(0, 0.017 * S, 0);
  lantGroup.add(lantGlass);
  lantGlassGeo.dispose();

  const lantCoreGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 0.9, scaleY: 1.45, scaleZ: 0.9, seed: 11 });
  const lantCore = makeMesh('lantern_flame_core', lantCoreGeo, matGlow, false);
  lantCore.position.set(0, 0.014 * S, 0);
  lantGroup.add(lantCore);
  lantCoreGeo.dispose();

  for (let gi = 0; gi < 3; gi++) {
    const ga = (gi / 3) * Math.PI * 2;
    makeStrutBetween(
      `lantern_guard_${gi + 1}`,
      [Math.sin(ga) * 0.038 * S, -0.024 * S, Math.cos(ga) * 0.038 * S],
      [Math.sin(ga) * 0.040 * S, 0.056 * S, Math.cos(ga) * 0.040 * S],
      0.0045 * S, matIron, { embed: 0.006 * S, parent: lantGroup }
    );
  }

  // 9. Articulated Hinged Barrel Lid (Zeroed Rest Pose + makeOffsetGroup)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.72, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidProfile = [
    [0, -L.lidLipH],
    [L.rPlug, -L.lidLipH],
    [L.rPlug + 0.005 * S, 0],
    [L.rLid, 0],
    [L.rLid, L.lidThick - 0.008 * S],
    [L.rLid - 0.012 * S, L.lidThick],
    [0, L.lidThick + 0.006 * S]
  ];
  const lidGeo = makeLatheProfile(lidProfile, lodSeg(22, 14), null, 36);
  const lidMesh = markNamedPart(makeMesh('barrel_lid', lidGeo, matWood));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Underside cross-battens (visible when lid is open!)
  const battenGeo = makeRoundedBox(0.044 * S, 0.018 * S, L.rPlug * 1.62, 0.005 * S, 1, smoothVal);
  for (const sx of [-1, 1]) {
    const batten = makeMesh(`lid_batten_${sx > 0 ? 'l' : 'r'}`, battenGeo, matWoodDark);
    batten.position.set(sx * 0.072 * S, -L.lidLipH - 0.004 * S, lidCenterZ);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  // Top forged hinge straps bridging lid_pivot across the lid
  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.014 * S, L.rLid * 1.38, 0.004 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const lidStrap = makeMesh(`lid_hinge_strap_${sx > 0 ? 'l' : 'r'}`, lidStrapGeo, matIron);
    lidStrap.position.set(sx * 0.095 * S, L.lidThick + 0.005 * S, L.rLid * 0.68);
    lidOffset.add(lidStrap);
  }
  lidStrapGeo.dispose();

  // Top forged pull handle & front hasp tongue
  const lidHandlePts = [
    [-0.056 * S, L.lidThick - 0.004 * S, lidCenterZ + 0.068 * S],
    [-0.048 * S, L.lidThick + 0.036 * S, lidCenterZ + 0.068 * S],
    [0, L.lidThick + 0.044 * S, lidCenterZ + 0.068 * S],
    [0.048 * S, L.lidThick + 0.036 * S, lidCenterZ + 0.068 * S],
    [0.056 * S, L.lidThick - 0.004 * S, lidCenterZ + 0.068 * S]
  ];
  const lidHandleGeo = bakeConvexEdgeHighlight(makeTaperedTube(lidHandlePts, 0.010 * S, 12, 8, { profile: 'round' }));
  const lidHandle = markNamedPart(makeMesh('lid_handle', lidHandleGeo, matIron));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.076 * S, 0.016 * S, 0.005 * S, 1, smoothVal));
  const lidHasp = makeMesh('lid_hasp', lidHaspGeo, matBrass);
  lidHasp.position.set(0, -0.018 * S, lidCenterZ + L.rLid + 0.004 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  // Circular Ration Inspection Stamp Decal on top of lid
  const matLidStamp = makeCanvasDecal('mat_lid_ration_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A2F1B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C9973E';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4A2F1B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DRY', w * 0.5, h * 0.40, w * 0.62);
    ctx2d.fillText('RATIONS', w * 0.5, h * 0.62, w * 0.66);
  }, { width: 192, height: 192, clipCircle: true, roughness: 0.74, metalness: 0.04 });
  mountSurfaceDecal('lid_top_stamp', lidMesh, matLidStamp, [L.rLid * 0.92, L.rLid * 0.92], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 10. Interior Packed Rations & Side Leather Ration Pouch (controlled by hasRationPack)
  if (hasRationPack) {
    const yBed = 0.54 * L.barrelH;
    const bedGeo = makeSmoothBlob(0.185 * S, {
      wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.2, scaleX: 1.06, scaleY: 0.44, scaleZ: 1.06, seed: 5
    });
    const bedMesh = markNamedPart(makeMesh('ration_burlap_bed', bedGeo, matBurlap));
    bedMesh.position.set(0, yBed, 0);
    animGroup.add(bedMesh);
    bedGeo.dispose();

    const linerCuffGeo = new THREE.TorusGeometry(L.rTop - L.wallT - 0.022 * S, 0.024 * S, 8, 18);
    const linerCuff = makeMesh('ration_burlap_cuff', linerCuffGeo, matBurlap);
    linerCuff.rotation.x = Math.PI * 0.5;
    linerCuff.position.set(0, yBed + 0.068 * S, 0);
    animGroup.add(linerCuff);
    linerCuffGeo.dispose();

    // Stacked hardtack ration biscuits (all safely below L.barrelH - 0.03*S)
    const biscuitGeo = makeRoundedBox(0.088 * S, 0.026 * S, 0.068 * S, 0.009 * S, 2, 2.2);
    const biscuitCoords = [
      [-0.072 * S, yBed + 0.086 * S, 0.048 * S, 0.14],
      [-0.068 * S, yBed + 0.114 * S, 0.044 * S, -0.22],
      [-0.064 * S, yBed + 0.142 * S, 0.048 * S, 0.08]
    ];
    for (let bi = 0; bi < biscuitCoords.length; bi++) {
      const [bx, by, bz, rotY] = biscuitCoords[bi];
      const biscuit = makeMesh(`ration_hardtack_${bi + 1}`, biscuitGeo, matBread);
      biscuit.position.set(bx, by, bz);
      biscuit.rotation.set((rand() - 0.5) * 0.06, rotY, (rand() - 0.5) * 0.06);
      animGroup.add(biscuit);
    }
    biscuitGeo.dispose();

    // Waxed camp cheese wheel
    const cheeseGeo = makeLatheProfile([
      [0, 0], [0.064 * S, 0], [0.068 * S, 0.012 * S], [0.068 * S, 0.048 * S], [0.062 * S, 0.056 * S], [0, 0.058 * S]
    ], 14);
    const cheese = markNamedPart(makeMesh('ration_cheese_wheel', cheeseGeo, matCheese));
    cheese.position.set(0.068 * S, yBed + 0.082 * S, -0.054 * S);
    cheese.rotation.set(0.10, 0.4, -0.08);
    animGroup.add(cheese);
    cheeseGeo.dispose();

    // Bundled smoked jerky rolls + perimeter leather tie
    const jerkyGroup = makeGroup('ration_jerky_bundle');
    jerkyGroup.position.set(-0.052 * S, yBed + 0.112 * S, -0.068 * S);
    jerkyGroup.rotation.set(0.08, 0.42, 0.14);
    animGroup.add(jerkyGroup);

    const jerkyOffsets = [[-0.015 * S, 0], [0.015 * S, 0], [0, 0.025 * S]];
    for (let ji = 0; ji < jerkyOffsets.length; ji++) {
      const [jx, jy] = jerkyOffsets[ji];
      const jGeo = makeTaperedTube(
        [[jx, jy, -0.056 * S], [jx, jy, 0], [jx, jy, 0.056 * S]],
        [0.011 * S, 0.015 * S, 0.011 * S], 8, 8, { profile: 'round' }
      );
      const jMesh = makeMesh(`ration_jerky_${ji + 1}`, jGeo, matJerky);
      jerkyGroup.add(jMesh);
      jGeo.dispose();
    }
    const tiePts = [];
    for (let ti = 0; ti < 10; ti++) {
      const ta = (ti / 10) * Math.PI * 2;
      tiePts.push([Math.cos(ta) * 0.032 * S, 0.010 * S + Math.sin(ta) * 0.026 * S, 0]);
    }
    const tieGeo = makeTaperedTube(tiePts, 0.0055 * S, 12, 6, { closed: true, profile: 'strap' });
    const tieMesh = makeMesh('ration_jerky_tie', tieGeo, matLeather);
    jerkyGroup.add(tieMesh);
    tieGeo.dispose();

    // Vinyl-glazed ration apples
    const appleGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.6, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05, seed: 19 });
    const appleCoords = [
      [0.048 * S, yBed + 0.118 * S, 0.072 * S],
      [0.098 * S, yBed + 0.114 * S, 0.032 * S],
      [0.012 * S, yBed + 0.122 * S, 0.096 * S]
    ];
    for (let ai = 0; ai < appleCoords.length; ai++) {
      const [ax, ay, az] = appleCoords[ai];
      const apple = makeMesh(`ration_apple_${ai + 1}`, appleGeo, matProduce);
      apple.position.set(ax, ay, az);
      animGroup.add(apple);
    }
    appleGeo.dispose();

    // Corked water canteen & wooden ration scoop tucked inside rim
    const flaskGroup = makeGroup('ration_canteen_group');
    flaskGroup.position.set(0.076 * S, yBed + 0.118 * S, 0.012 * S);
    flaskGroup.rotation.set(0.38, -0.55, 0.42);
    animGroup.add(flaskGroup);

    const flaskGeo = makeLatheProfile([
      [0, -0.045 * S], [0.034 * S, -0.042 * S], [0.042 * S, -0.010 * S],
      [0.036 * S, 0.024 * S], [0.016 * S, 0.042 * S], [0.018 * S, 0.054 * S], [0, 0.054 * S]
    ], 12);
    const flaskMesh = markNamedPart(makeMesh('ration_canteen', flaskGeo, matLeather));
    flaskGroup.add(flaskMesh);
    flaskGeo.dispose();

    const corkGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.014 * S, 0.018 * S], [0, 0.020 * S]], 8);
    const corkMesh = makeMesh('ration_canteen_cork', corkGeo, matCork);
    corkMesh.position.set(0, 0.048 * S, 0);
    flaskGroup.add(corkMesh);
    corkGeo.dispose();

    const scoopHeadGeo = makeRoundedBox(0.052 * S, 0.026 * S, 0.072 * S, 0.010 * S, 2, 2.2);
    const scoopHead = markNamedPart(makeMesh('ration_scoop_head', scoopHeadGeo, matWoodDark));
    scoopHead.position.set(-0.008 * S, yBed + 0.148 * S, -0.004 * S);
    scoopHead.rotation.set(0.05, 0.65, 0.06);
    animGroup.add(scoopHead);
    scoopHeadGeo.dispose();

    const scoopHandleGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.095 * S, 0.005 * S, 1, smoothVal);
    const scoopHandle = makeMesh('ration_scoop_handle', scoopHandleGeo, matWoodDark);
    scoopHandle.position.set(0.046 * S, yBed + 0.152 * S, -0.056 * S);
    scoopHandle.rotation.set(0.05, 0.65, 0.06);
    animGroup.add(scoopHandle);
    scoopHandleGeo.dispose();

    // Asymmetric hanging leather ration satchel on right-rear flank (-X)
    const pouchAng = -1.92;
    const yPouch = 0.56 * L.barrelH;
    const rPouch = evalBarrelR(yPouch);
    const pouchGroup = makeGroup('barrel_side_pouch_group');
    pouchGroup.position.set(Math.sin(pouchAng) * (rPouch + 0.014 * S), yPouch, Math.cos(pouchAng) * (rPouch + 0.014 * S));
    pouchGroup.rotation.y = pouchAng;
    animGroup.add(pouchGroup);

    const pouchBodyGeo = makeRoundedBox(0.125 * S, 0.135 * S, 0.052 * S, 0.016 * S, 2, 2.25);
    const pouchBody = markNamedPart(makeMesh('ration_side_pouch', pouchBodyGeo, matLeather));
    pouchGroup.add(pouchBody);
    pouchBodyGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.132 * S, 0.064 * S, 0.058 * S, 0.014 * S, 2, 2.25);
    const pouchFlap = makeMesh('ration_side_pouch_flap', pouchFlapGeo, matLeather);
    pouchFlap.position.set(0, 0.042 * S, 0.006 * S);
    pouchGroup.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, smoothVal));
    const pouchBuckle = makeMesh('ration_side_pouch_buckle', pouchBuckleGeo, matBrass);
    pouchBuckle.position.set(0, 0.010 * S, 0.032 * S);
    pouchGroup.add(pouchBuckle);
    pouchBuckleGeo.dispose();
  }

  // 11. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.barrelH * 0.84, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.075 * S, L.barrelH * 0.85, 0.045 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(barrelBody, {
    name: 'col_barrel_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_barrel_lid',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}