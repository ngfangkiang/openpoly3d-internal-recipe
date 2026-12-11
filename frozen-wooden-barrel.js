// Asset: frozen_wooden_barrel | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'frozen_wooden_barrel',
  name: 'Frozen Wooden Barrel',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['frozen', 'barrel', 'wooden', 'ice', 'frost', 'winter', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow barrel cavity for frozen loot, potions, or frost VFX',
    top_stack: 'Top center of the barrel lid for stacking lanterns, mugs, or small props',
    tap_spigot: 'Front tap spigot nozzle for frost drip or liquid VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'glacier_oak',
      options: ['glacier_oak', 'nordic_pine', 'abyssal_rime']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.22,
      step: 0.04
    },
    hasIceFormation: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Glacier Oak Barrel',
      values: { colorway: 'glacier_oak', accentColor: '', barrelHeight: 0.96, hasIceFormation: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Thawed Keg',
      values: { colorway: 'nordic_pine', accentColor: '', barrelHeight: 0.76, hasIceFormation: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Rime Cask',
      values: { colorway: 'abyssal_rime', accentColor: '', barrelHeight: 1.22, hasIceFormation: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Frost Cask',
      values: { colorway: 'abyssal_rime', accentColor: '#00E5FF', barrelHeight: 1.00, hasIceFormation: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Thawed Pine Barrel',
      values: { colorway: 'nordic_pine', accentColor: '#7CE8FF', barrelHeight: 1.12, hasIceFormation: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'frosted_wooden_crate',
    'ice_crystal_lantern',
    'winter_camp_brazier',
    'frozen_iron_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['glacier_oak', 'nordic_pine', 'abyssal_rime'], 'glacier_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.76, 1.22, 0.96);
  const hasIceFormation = options.hasIceFormation !== undefined ? Boolean(options.hasIceFormation) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hasIceFormation, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    glacier_oak:  { wood: '#7D5C43', woodDark: '#513A2A', iron: '#434E5B', brass: '#CFA04E', snow: '#EEF5FB', ice: '#9EE2FA', core: '#3CE4FF' },
    nordic_pine:  { wood: '#96714B', woodDark: '#63472D', iron: '#3A414A', brass: '#D8AA52', snow: '#F3F8FC', ice: '#B2EAFC', core: '#63E9FF' },
    abyssal_rime: { wood: '#4F5A66', woodDark: '#323A44', iron: '#2C3542', brass: '#8FA7BD', snow: '#E4F1FA', ice: '#76D3F6', core: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.glacier_oak;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const H = barrelHeight * S;
  const rBase = 0.275 * S;
  const rBelly = 0.345 * S;
  const rTop = 0.282 * S;
  const wallT = 0.036 * S;
  const lidThick = 0.042 * S;
  const lidY = H - 0.018 * S;
  const lidHingeZ = -rTop;
  const hoopThick = 0.014 * S;
  const hoopH = 0.046 * S;
  const spigotU = 0.22;
  const spigotY = H * spigotU;
  const evalBarrelR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    const endR = rBase + (rTop - rBase) * t;
    const bulge = Math.sin(t * Math.PI) * (rBelly - (rBase + rTop) * 0.5);
    return endR + bulge;
  };
  const spigotR = evalBarrelR(spigotU);
  const spigotTipZ = spigotR + 0.135 * S;

  const L = strictLayout({
    S, H, rBase, rBelly, rTop, wallT, lidThick, lidY, lidHingeZ,
    hoopThick, hoopH, spigotU, spigotY, spigotR, spigotTipZ, hasIceFormation
  });

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSnow = makeMat('mat_frost_snow', 'stone_mineral', {
    color: pal.snow,
    roughness: 0.88,
    metalness: 0.0,
    aoMode: 'cool'
  });
  const matIce = makeMat('mat_ice_crystal', 'glass_clear', {
    color: pal.ice,
    roughness: 0.12,
    metalness: 0.14,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    side: THREE.FrontSide,
    clearcoat: 0.9,
    clearcoatRoughness: 0.08
  });
  const matCore = makeMat('mat_frost_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.16,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.glacier_oak;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_frost_snow) matByName.mat_frost_snow.color.set(p.snow);
    if (matByName.mat_ice_crystal) matByName.mat_ice_crystal.color.set(p.ice);
    if (matByName.mat_frost_core) {
      matByName.mat_frost_core.color.set(cHex);
      setDayEmissive(matByName.mat_frost_core, cHex, 0.22);
      setNightEmissive(matByName.mat_frost_core, cHex, 1.35);
    }
  });

  const radialSeg = lodSeg(24, 14);
  const hullPairs = [[0, 0], [L.rBase - 0.012 * S, 0]];
  const hullSteps = 10;
  for (let i = 0; i <= hullSteps; i++) {
    const u = i / hullSteps;
    hullPairs.push([evalBarrelR(u), u * L.H]);
  }
  hullPairs.push([L.rTop - L.wallT * 0.45, L.H]);
  hullPairs.push([L.rTop - L.wallT, L.H - 0.014 * S]);
  hullPairs.push([L.rBelly - L.wallT, L.H * 0.52]);
  hullPairs.push([L.rBase - L.wallT, L.H * 0.24]);
  hullPairs.push([0, L.H * 0.24]);

  const barrelGeo = makeLatheProfile(hullPairs, radialSeg, null, 38);
  const barrelMesh = markNamedPart(makeMesh('barrel_body', barrelGeo, matWood));
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  const staveCount = 12;
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2 + Math.PI / staveCount;
    const jitter = (rand() - 0.5) * 0.0025 * S;
    const pts = [];
    for (let k = 0; k <= 6; k++) {
      const u = 0.03 + (k / 6) * 0.94;
      const r = evalBarrelR(u) + 0.0035 * S + jitter;
      pts.push([Math.sin(ang) * r, u * L.H, Math.cos(ang) * r]);
    }
    const staveGeo = makeTaperedTube(pts, 0.0075 * S, 6, 5, {
      profile: 'd_trim',
      normalHint: [Math.sin(ang), 0, Math.cos(ang)]
    });
    const staveMat = i % 3 === 0 ? matWoodDark : matWood;
    const staveMesh = makeMesh(`barrel_stave_${i + 1}`, staveGeo, staveMat);
    animGroup.add(staveMesh);
    staveGeo.dispose();
  }

  const hoopUs = [0.11, 0.34, 0.72, 0.90];
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 6, 5);
  for (const [idx, u] of hoopUs.entries()) {
    const yMid = u * L.H;
    const y0 = yMid - L.hoopH * 0.5;
    const y1 = yMid + L.hoopH * 0.5;
    const r0 = evalBarrelR(Math.max(0.02, u - 0.025));
    const r1 = evalBarrelR(Math.min(0.98, u + 0.025));
    const hoopPairs = [
      [r0 - 0.006 * S, y0],
      [r0 + L.hoopThick, y0 + 0.005 * S],
      [r1 + L.hoopThick, y1 - 0.005 * S],
      [r1 - 0.006 * S, y1],
      [r0 - 0.006 * S, y0]
    ];
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopPairs, radialSeg, null, 45));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${idx + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rRiv = (r0 + r1) * 0.5 + L.hoopThick + 0.004 * S;
    for (let ri = 0; ri < 4; ri++) {
      const a = (ri * Math.PI * 0.5) + Math.PI * 0.25;
      const riv = makeMesh(`barrel_hoop_${idx + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.sin(a) * rRiv, yMid, Math.cos(a) * rRiv);
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, 0.014 * S], [0.044 * S, 0.024 * S], [0, 0.024 * S]
  ], 12));
  const flange = markNamedPart(makeMesh('barrel_spigot_flange', flangeGeo, matIron));
  flange.rotation.x = Math.PI * 0.5;
  flange.position.set(0, L.spigotY, L.spigotR - 0.008 * S);
  animGroup.add(flange);
  flangeGeo.dispose();

  const spigotPipeGeo = makeTaperedTube([
    [0, L.spigotY, L.spigotR - 0.012 * S],
    [0, L.spigotY, L.spigotR + 0.072 * S],
    [0, L.spigotY - 0.008 * S, L.spigotR + 0.120 * S],
    [0, L.spigotY - 0.036 * S, L.spigotTipZ]
  ], [0.024 * S, 0.022 * S, 0.018 * S, 0.016 * S], 10, 8, { capEnds: true });
  const spigotPipe = markNamedPart(makeMesh('barrel_spigot_pipe', spigotPipeGeo, matBrass));
  animGroup.add(spigotPipe);
  spigotPipeGeo.dispose();

  const valveStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const valveStem = makeMesh('barrel_spigot_stem', valveStemGeo, matIron);
  valveStem.position.set(0, L.spigotY + 0.032 * S, L.spigotR + 0.088 * S);
  animGroup.add(valveStem);
  valveStemGeo.dispose();

  const valveBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  const valveBar = markNamedPart(makeMesh('barrel_spigot_valve', valveBarGeo, matBrass));
  valveBar.position.set(0, L.spigotY + 0.056 * S, L.spigotR + 0.088 * S);
  animGroup.add(valveBar);
  valveBarGeo.dispose();

  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.064 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const handleRingGeo = new THREE.TorusGeometry(0.052 * S, 0.011 * S, 8, 14);
  const rHandle = evalBarrelR(0.53);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const mount = makeMesh(`barrel_handle_mount_${tag}`, handleMountGeo, matIron);
    mount.position.set(sx * (rHandle - 0.004 * S), L.H * 0.53, 0);
    animGroup.add(mount);

    const ring = markNamedPart(makeMesh(`barrel_handle_ring_${tag}`, handleRingGeo, matIron));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.22;
    ring.position.set(sx * (rHandle + 0.024 * S), L.H * 0.50, 0);
    animGroup.add(ring);
  }
  handleMountGeo.dispose();
  handleRingGeo.dispose();

  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S], [0.020 * S, -0.028 * S], [0.020 * S, 0.028 * S], [0, 0.028 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * 0.105 * S;
    const hz = -Math.sqrt(Math.max(0.01, L.rTop * L.rTop - hx * hx));
    const strap = makeMesh(`barrel_rear_hinge_strap_${tag}`, rearStrapGeo, matIron);
    strap.position.set(hx, L.lidY - 0.075 * S, hz - 0.004 * S);
    animGroup.add(strap);

    const knuckle = makeMesh(`barrel_rear_hinge_knuckle_${tag}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);
  }
  rearStrapGeo.dispose();
  knuckleGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.052 * S, 0.046 * S], [0.052 * S, 0.046 * S], [0.040 * S, -0.052 * S], [0, -0.074 * S], [-0.040 * S, -0.052 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('barrel_lock_plate', lockPlateGeo, matIron));
  lockPlate.position.set(0, L.lidY - 0.048 * S, L.rTop + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const lockGem = markNamedPart(makeMesh('barrel_lock_gem', lockGemGeo, matCore, false));
  lockGem.position.set(0, L.lidY - 0.046 * S, L.rTop + 0.024 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matFrostSeal = makeCanvasDecal('mat_barrel_frost_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#243446';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#9EE2FA';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 7;
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.24, cy + Math.sin(a) * h * 0.24);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FROST', cx, cy + h * 0.26, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.12 });

  mountSurfaceDecal('barrel_front_stencil', barrelMesh, matFrostSeal, [0.19 * S, 0.19 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const iceBedGeo = makeSmoothBlob(L.rTop * 0.72, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.8, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
  });
  const iceBed = markNamedPart(makeMesh('barrel_interior_ice_bed', iceBedGeo, hasIceFormation ? matIce : matWoodDark));
  iceBed.position.set(0, L.H * 0.56, 0);
  animGroup.add(iceBed);
  iceBedGeo.dispose();

  if (hasIceFormation) {
    const shardSpecs = [
      [1, 0.0, 0.0, 0.055 * S, 0.21 * S, 0.05, 0.2, -0.04, true],
      [2, -0.09 * S, 0.06 * S, 0.042 * S, 0.17 * S, 0.22, 0.8, 0.18, false],
      [3, 0.095 * S, 0.04 * S, 0.040 * S, 0.16 * S, -0.16, 1.4, -0.22, false],
      [4, -0.04 * S, -0.09 * S, 0.036 * S, 0.14 * S, -0.20, 2.2, 0.12, true],
      [5, 0.07 * S, -0.08 * S, 0.034 * S, 0.13 * S, 0.18, 2.9, -0.15, false]
    ];
    for (const [si, sx, sz, sr, sh, rx, ry, rz, isCore] of shardSpecs) {
      const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [sr * 0.85, sh * 0.12], [sr, sh * 0.58], [0, sh]
      ], 6)));
      const shard = makeMesh(`barrel_frost_crystal_${si}`, shardGeo, isCore ? matCore : matIce, !isCore);
      shard.position.set(sx, L.H * 0.54, sz);
      shard.rotation.set(rx, ry, rz);
      animGroup.add(shard);
      shardGeo.dispose();
    }
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidDiscGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rTop - L.wallT - 0.006 * S, -0.016 * S],
    [L.rTop - L.wallT - 0.006 * S, 0],
    [L.rTop + 0.006 * S, 0],
    [L.rTop + 0.006 * S, L.lidThick * 0.78],
    [L.rTop - 0.008 * S, L.lidThick],
    [0, L.lidThick]
  ], radialSeg, null, 40);
  const lidMesh = markNamedPart(makeMesh('barrel_lid_disc', lidDiscGeo, matWood));
  lidMesh.position.set(0, 0, L.rTop);
  lidOffset.add(lidMesh);
  lidDiscGeo.dispose();

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTop * 1.42, 0.022 * S, 0.056 * S, 0.006 * S, 1, 2.5));
  for (const [bi, bz] of [[1, L.rTop - 0.10 * S], [2, L.rTop + 0.10 * S]]) {
    const batten = makeMesh(`barrel_lid_batten_${bi}`, battenGeo, matWoodDark);
    batten.position.set(0, L.lidThick + 0.006 * S, bz);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, L.rTop * 1.88, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`barrel_lid_strap_${sx > 0 ? 'l' : 'r'}`, lidStrapGeo, matIron);
    strap.position.set(sx * 0.105 * S, L.lidThick + 0.012 * S, L.rTop);
    lidOffset.add(strap);
  }
  lidStrapGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.088 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const lidHasp = markNamedPart(makeMesh('barrel_lid_hasp', lidHaspGeo, matBrass));
  lidHasp.position.set(0, -0.008 * S, L.rTop * 2.0 + 0.014 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  if (hasIceFormation) {
    const snowCapGeo = makeSmoothBlob(L.rTop * 0.86, {
      wSeg: 14, hSeg: 9, amp: 0.11, freq: 2.6, scaleX: 1.04, scaleY: 0.34, scaleZ: 0.96, seed: 42
    });
    const snowCap = markNamedPart(makeMesh('barrel_snow_cap', snowCapGeo, matSnow));
    snowCap.position.set(0.032 * S, L.lidThick + 0.032 * S, L.rTop - 0.018 * S);
    lidOffset.add(snowCap);
    snowCapGeo.dispose();

    const snowPuffGeo = makeSmoothBlob(L.rTop * 0.44, {
      wSeg: 10, hSeg: 7, amp: 0.09, freq: 3.1, scaleX: 1.12, scaleY: 0.42, scaleZ: 0.92, seed: 88
    });
    const snowPuff = makeMesh('barrel_snow_drift_side', snowPuffGeo, matSnow);
    snowPuff.position.set(-0.125 * S, L.lidThick + 0.022 * S, L.rTop + 0.082 * S);
    lidOffset.add(snowPuff);
    snowPuffGeo.dispose();

    const lidIcicleSpecs = [
      [1, 0.32, 0.026 * S, 0.165 * S],
      [2, 0.88, 0.020 * S, 0.125 * S],
      [3, -0.58, 0.024 * S, 0.150 * S],
      [4, -1.25, 0.019 * S, 0.115 * S],
      [5, 2.15, 0.022 * S, 0.140 * S],
      [6, -2.35, 0.021 * S, 0.130 * S]
    ];
    for (const [ii, ang, ir, ilen] of lidIcicleSpecs) {
      const icGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -ilen], [ir * 0.52, -ilen * 0.45], [ir, 0], [0, 0.014 * S]
      ], 6)));
      const icMesh = makeMesh(`barrel_lid_icicle_${ii}`, icGeo, matIce);
      const rEdge = L.rTop + 0.004 * S;
      icMesh.position.set(Math.sin(ang) * rEdge, 0.006 * S, L.rTop + Math.cos(ang) * rEdge);
      icMesh.rotation.set((rand() - 0.5) * 0.08, ang, (rand() - 0.5) * 0.08);
      lidOffset.add(icMesh);
      icGeo.dispose();
    }

    const hoopIcicleSpecs = [
      [1, 0.65, 0.72, 0.020 * S, 0.125 * S],
      [2, -0.95, 0.72, 0.018 * S, 0.110 * S],
      [3, 2.55, 0.72, 0.022 * S, 0.135 * S]
    ];
    for (const [hi, ang, hu, ir, ilen] of hoopIcicleSpecs) {
      const icGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -ilen], [ir * 0.48, -ilen * 0.42], [ir, 0], [0, 0.012 * S]
      ], 6)));
      const icMesh = makeMesh(`barrel_hoop_icicle_${hi}`, icGeo, matIce);
      const rEdge = evalBarrelR(hu) + L.hoopThick;
      icMesh.position.set(Math.sin(ang) * rEdge, hu * L.H - L.hoopH * 0.35, Math.cos(ang) * rEdge);
      animGroup.add(icMesh);
      icGeo.dispose();
    }

    const spigotIcGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.105 * S], [0.009 * S, -0.048 * S], [0.015 * S, 0], [0, 0.012 * S]
    ], 6)));
    const spigotIc = markNamedPart(makeMesh('barrel_spigot_icicle', spigotIcGeo, matIce));
    spigotIc.position.set(0, L.spigotY - 0.032 * S, L.spigotTipZ);
    animGroup.add(spigotIc);
    spigotIcGeo.dispose();

    const baseCrustSpecs = [
      [1, 0.42, 0.145 * S, 0.055 * S],
      [2, -1.15, 0.125 * S, 0.048 * S],
      [3, 2.48, 0.135 * S, 0.052 * S]
    ];
    for (const [ci, ang, cr, ch] of baseCrustSpecs) {
      const crustGeo = makeSmoothBlob(cr, {
        wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.9, scaleX: 1.25, scaleY: ch / cr, scaleZ: 0.95, seed: 60 + ci * 13
      });
      const crust = makeMesh(`barrel_base_snow_crust_${ci}`, crustGeo, ci === 2 ? matIce : matSnow);
      const rCrust = L.rBase + 0.018 * S;
      crust.position.set(Math.sin(ang) * rCrust, ch * 0.65, Math.cos(ang) * rCrust);
      crust.rotation.y = ang;
      animGroup.add(crust);
      crustGeo.dispose();
    }
  }

  addSocket('interior_socket', animGroup, [0, L.H * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + (hasIceFormation ? 0.068 * S : 0.016 * S), L.rTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tap_spigot', animGroup, [0, L.spigotY - 0.036 * S, L.spigotTipZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrel_body',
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