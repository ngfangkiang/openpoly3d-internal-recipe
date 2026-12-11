// Asset: rts_infantry_squad_prop | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical miniature vinyl-chibi RTS infantry squad diorama stand with sandbag cover, comms, and waving banner.

export const meta = {
  id: 'rts_infantry_squad_prop',
  name: 'RTS Infantry Squad Prop',
  pack: 'rts_base',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tactical_unit_marker', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['rts', 'infantry', 'squad', 'military', 'diorama', 'prop', 'sandbag', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front tactical facing anchor outside the sandbag perimeter',
    tile_center: 'Overhead squad status icon or health bar VFX mount',
    top_stack: 'Rear supply point for extra ammo crates or tactical pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vanguard_blue',
      options: ['vanguard_blue', 'crimson_legion', 'ranger_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.85,
      min: 0.72,
      max: 1.05,
      step: 0.05
    },
    squadSize: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasBannerAndComms: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Vanguard Rifle Squad',
      values: { colorway: 'vanguard_blue', accentColor: '', plinthRadius: 0.85, squadSize: 3, hasBannerAndComms: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Recon Pair',
      values: { colorway: 'ranger_olive', accentColor: '', plinthRadius: 0.72, squadSize: 2, hasBannerAndComms: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Assault Platoon',
      values: { colorway: 'crimson_legion', accentColor: '', plinthRadius: 1.05, squadSize: 4, hasBannerAndComms: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Command Squad',
      values: { colorway: 'vanguard_blue', accentColor: '#00E5FF', plinthRadius: 0.88, squadSize: 3, hasBannerAndComms: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Skirmish Line Formation',
      values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', plinthRadius: 0.95, squadSize: 4, hasBannerAndComms: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'rts_command_bunker',
    'rts_supply_depot_crate',
    'rts_sentry_turret',
    'rts_armored_scout_jeep'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeSmoothBlob, makeSubdividedSheet, makeVinylHead, makeHelmetShell,
    makeHelmetVisor, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vanguard_blue', 'crimson_legion', 'ranger_olive'], 'vanguard_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthRadius = clamp(options.plinthRadius, 0.72, 1.05, 0.85);
  const squadSize = clampInt(options.squadSize, 2, 4, 3);
  const hasBannerAndComms = options.hasBannerAndComms !== undefined ? Boolean(options.hasBannerAndComms) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthRadius, squadSize, hasBannerAndComms, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    vanguard_blue: {
      armor: '#2F6FD6', uniform: '#3A4658', trim: '#D4A24C', skin: '#F4C6A8',
      sandbag: '#C9B38A', dirt: '#756652', slate: '#464F5B', steel: '#9BA8B6',
      gunmetal: '#353C45', glow: '#00E5FF', code: 'SQ-01'
    },
    crimson_legion: {
      armor: '#C93B4B', uniform: '#3E363E', trim: '#E6B84C', skin: '#F0BFA0',
      sandbag: '#BCA680', dirt: '#6E5D4E', slate: '#4B454D', steel: '#A2AAB3',
      gunmetal: '#32363E', glow: '#FF9E2C', code: 'SQ-07'
    },
    ranger_olive: {
      armor: '#3B8C5A', uniform: '#4B4536', trim: '#D4A24C', skin: '#EBB99A',
      sandbag: '#C4AF82', dirt: '#6A614A', slate: '#4A514A', steel: '#94A0A8',
      gunmetal: '#383F44', glow: '#39FF88', code: 'SQ-04'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vanguard_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPlinth = plinthRadius * S;
  const plinthH = 0.13 * S;
  const rDirt = rPlinth * 0.89;
  const rWall = rPlinth * 0.64;
  const bagW = 0.19 * S;
  const bagH = 0.088 * S;
  const bagD = 0.115 * S;
  const trooperBaseY = plinthH - 0.012 * S;
  const headH = 0.195 * S;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rPlinth, plinthH, rDirt, rWall, bagW, bagH, bagD,
    trooperBaseY, headH, squadSize, hasBannerAndComms, smoothK
  });

  const matSlate = makeMat('mat_squad_slate', 'stone_mineral', { color: pal.slate, roughness: 0.86, metalness: 0.04 });
  const matDirt = makeMat('mat_squad_dirt', 'stone_mineral', { color: pal.dirt, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
  const matSandbag = makeMat('mat_squad_sandbag', 'cloth_accent', { color: pal.sandbag, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
  const matArmor = makeMat('mat_squad_armor', 'primary_surface', { color: pal.armor, roughness: 0.42, metalness: 0.14 });
  const matUniform = makeMat('mat_squad_uniform', 'cloth_accent', { color: pal.uniform, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
  const matSkin = makeMat('mat_squad_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02 });
  const matLeather = makeMat('mat_squad_leather', 'wood_natural', { color: '#5A3A22', roughness: 0.72, metalness: 0.04, microKind: 'leather' });
  const matCrate = makeMat('mat_squad_crate', 'wood_natural', { color: '#7D5A36', roughness: 0.74, metalness: 0.02 });
  const matSteel = makeMat('mat_squad_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
  const matGun = makeMat('mat_squad_gunmetal', 'metal_hardware', { color: pal.gunmetal, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.86 });
  const matBrass = makeMat('mat_squad_brass', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matBanner = makeMat('mat_squad_banner', 'cloth_accent', {
    color: pal.armor, roughness: 0.76, metalness: 0.02, side: THREE.DoubleSide, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_squad_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vanguard_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_squad_slate) matByName.mat_squad_slate.color.set(p.slate);
    if (matByName.mat_squad_dirt) matByName.mat_squad_dirt.color.set(p.dirt);
    if (matByName.mat_squad_sandbag) matByName.mat_squad_sandbag.color.set(p.sandbag);
    if (matByName.mat_squad_armor) matByName.mat_squad_armor.color.set(p.armor);
    if (matByName.mat_squad_uniform) matByName.mat_squad_uniform.color.set(p.uniform);
    if (matByName.mat_squad_skin) matByName.mat_squad_skin.color.set(p.skin);
    if (matByName.mat_squad_steel) matByName.mat_squad_steel.color.set(p.steel);
    if (matByName.mat_squad_gunmetal) matByName.mat_squad_gunmetal.color.set(p.gunmetal);
    if (matByName.mat_squad_brass) matByName.mat_squad_brass.color.set(p.trim);
    if (matByName.mat_squad_banner) matByName.mat_squad_banner.color.set(p.armor);
    if (matByName.mat_squad_glow) {
      matByName.mat_squad_glow.color.set(gHex);
      setDayEmissive(matByName.mat_squad_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_squad_glow, gHex, 1.45);
    }
  });

  // 1. Tactical Circular RTS Plinth & Sculpted Dirt Deck
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.38],
    [L.rPlinth * 0.96, L.plinthH * 0.85],
    [L.rPlinth * 0.91, L.plinthH],
    [0, L.plinthH]
  ], 28));
  const plinthMesh = markNamedPart(makeMesh('squad_plinth_base', plinthGeo, matSlate));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const dirtGeo = makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [L.rDirt, L.plinthH - 0.01 * S],
    [L.rDirt * 0.97, L.plinthH + 0.008 * S],
    [L.rDirt * 0.55, L.plinthH + 0.022 * S],
    [0, L.plinthH + 0.024 * S]
  ], 24);
  const dirtMesh = markNamedPart(makeMesh('squad_terrain_deck', dirtGeo, matDirt));
  animGroup.add(dirtMesh);
  dirtGeo.dispose();

  // 4 localized tactical selection pips on plinth bevel
  const pipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.032 * S, 0.042 * S, 0.008 * S, 1, 2.5));
  for (const [idx, deg] of [[-40, 1], [40, 2], [-140, 3], [140, 4]].map(([d, i]) => [i, d])) {
    const rad = deg * Math.PI / 180;
    const pip = makeMesh(`plinth_status_pip_${idx}`, pipGeo, matGlow, false);
    pip.position.set(Math.sin(rad) * (L.rPlinth * 0.955), L.plinthH * 0.62, Math.cos(rad) * (L.rPlinth * 0.955));
    pip.rotation.y = rad;
    animGroup.add(pip);
  }
  pipGeo.dispose();

  // Front brass squad plaque + 256px insignia decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.072 * S, 0.038 * S, 0.008 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('squad_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthH * 0.52, L.rPlinth * 0.97);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_squad_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.trim;
    ctx2d.beginPath();
    ctx2d.moveTo(32, h * 0.66);
    ctx2d.lineTo(54, h * 0.34);
    ctx2d.lineTo(76, h * 0.66);
    ctx2d.lineTo(66, h * 0.66);
    ctx2d.lineTo(54, h * 0.48);
    ctx2d.lineTo(42, h * 0.66);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.code, 92, h * 0.53, w - 110);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('squad_plaque_label', plaqueMesh, matPlaqueDecal, [0.23 * S, 0.056 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 2. Curved Front Sandbag Barricade (2 staggered courses)
  const bagGeo = makeRoundedBox(L.bagW, L.bagH, L.bagD, 0.028 * S, 2, 2.2);
  const botAngles = [-44, -22, 0, 22, 44];
  for (let i = 0; i < botAngles.length; i++) {
    const rad = botAngles[i] * Math.PI / 180;
    const bag = makeMesh(`sandbag_bot_${i + 1}`, bagGeo, matSandbag);
    bag.position.set(Math.sin(rad) * L.rWall, L.plinthH + L.bagH * 0.42, Math.cos(rad) * L.rWall);
    bag.rotation.set((rand() - 0.5) * 0.05, rad + (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.05);
    animGroup.add(bag);
  }
  const topAngles = [-33, -11, 11, 33];
  for (let i = 0; i < topAngles.length; i++) {
    const rad = topAngles[i] * Math.PI / 180;
    const bag = makeMesh(`sandbag_top_${i + 1}`, bagGeo, matSandbag);
    bag.position.set(Math.sin(rad) * (L.rWall - 0.008 * S), L.plinthH + L.bagH * 1.18, Math.cos(rad) * (L.rWall - 0.008 * S));
    bag.rotation.set((rand() - 0.5) * 0.06, rad + (rand() - 0.5) * 0.07, (rand() - 0.5) * 0.06);
    animGroup.add(bag);
  }
  bagGeo.dispose();

  // Small ground pebble scatter inside dirt deck
  const rockGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.1, seed: 11 });
  for (const [ri, rx, rz] of [[1, -0.58, 0.24], [2, 0.60, 0.18], [3, -0.54, -0.22]]) {
    const rk = makeMesh(`plinth_pebble_${ri}`, rockGeo, matSlate);
    rk.position.set(rx * L.rPlinth, L.plinthH + 0.012 * S, rz * L.rPlinth);
    rk.rotation.y = ri * 1.1;
    animGroup.add(rk);
  }
  rockGeo.dispose();

  // 3. Stylized Vinyl-Chibi RTS Infantry Troopers (2..4 units)
  const formations = {
    2: [
      { x: -0.26 * L.rPlinth, z: 0.06 * L.rPlinth, yaw: 0.10, isLeader: true },
      { x: 0.26 * L.rPlinth, z: 0.02 * L.rPlinth, yaw: -0.14, isLeader: false }
    ],
    3: [
      { x: 0, z: 0.16 * L.rPlinth, yaw: 0.08, isLeader: true },
      { x: -0.36 * L.rPlinth, z: -0.05 * L.rPlinth, yaw: 0.22, isLeader: false },
      { x: 0.36 * L.rPlinth, z: -0.05 * L.rPlinth, yaw: -0.22, isLeader: false }
    ],
    4: [
      { x: -0.21 * L.rPlinth, z: 0.17 * L.rPlinth, yaw: 0.12, isLeader: true },
      { x: 0.21 * L.rPlinth, z: 0.15 * L.rPlinth, yaw: -0.12, isLeader: false },
      { x: -0.44 * L.rPlinth, z: -0.09 * L.rPlinth, yaw: 0.28, isLeader: false },
      { x: 0.44 * L.rPlinth, z: -0.09 * L.rPlinth, yaw: -0.28, isLeader: false }
    ]
  };
  const squadSlots = formations[L.squadSize] || formations[3];

  const bootGeo = makeRoundedBox(0.056 * S, 0.054 * S, 0.095 * S, 0.014 * S, 1, 2.3);
  const legGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.030 * S, 0.095 * S], [0, 0.095 * S]], 10);
  const torsoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.155 * S, 0.105 * S, 0.022 * S, 2, 2.3, 1.12));
  const beltGeo = makeRoundedBox(0.152 * S, 0.032 * S, 0.114 * S, 0.008 * S, 1, 2.5);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const pauldronGeo = makeRoundedBox(0.064 * S, 0.056 * S, 0.072 * S, 0.018 * S, 1, 2.2);
  const armGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.105 * S], [0, 0.105 * S]], 8);
  const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.135 * S, 0.068 * S, 0.016 * S, 1, 2.4));
  const headGeo = makeVinylHead(L.headH, 10);
  const helmCfg = {
    style: 'combat_helm', expand: 0.11, crownExpand: 0.13, wallThick: 0.014 * S,
    faceOpenHalfWDeg: 56, faceTopElevDeg: 28, faceBotElevDeg: -36, segA: 12, segR: 8
  };
  const helmGeo = makeHelmetShell(L.headH, helmCfg);
  const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', segA: 10, segR: 6 });
  const gunBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.048 * S, 0.175 * S, 0.007 * S, 1, 2.5));
  const gunBarrelGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.009 * S, 0.095 * S], [0, 0.095 * S]], 8);
  const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.034 * S, 0.092 * S, 0.006 * S, 1, 2.5));

  for (let i = 0; i < squadSlots.length; i++) {
    const slot = squadSlots[i];
    const unitGroup = new THREE.Group();
    unitGroup.name = `trooper_unit_${i + 1}`;
    unitGroup.position.set(slot.x, L.trooperBaseY, slot.z);
    unitGroup.rotation.y = slot.yaw;
    animGroup.add(unitGroup);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const boot = makeMesh(`trooper_${i + 1}_boot_${side}`, bootGeo, matLeather);
      boot.position.set(sx * 0.042 * S, 0.027 * S, 0.012 * S);
      unitGroup.add(boot);

      const leg = makeMesh(`trooper_${i + 1}_leg_${side}`, legGeo, matUniform);
      leg.position.set(sx * 0.042 * S, 0.045 * S, 0);
      unitGroup.add(leg);

      const pauldron = makeMesh(`trooper_${i + 1}_pauldron_${side}`, pauldronGeo, matArmor);
      pauldron.position.set(sx * 0.092 * S, 0.252 * S, 0);
      unitGroup.add(pauldron);

      const arm = makeMesh(`trooper_${i + 1}_arm_${side}`, armGeo, matUniform);
      arm.position.set(sx * 0.088 * S, 0.228 * S, 0.012 * S);
      arm.rotation.set(0.95, sx * -0.28, sx * -0.25);
      unitGroup.add(arm);
    }

    const torso = markNamedPart(makeMesh(`trooper_${i + 1}_torso`, torsoGeo, matArmor));
    torso.position.set(0, 0.205 * S, 0);
    unitGroup.add(torso);

    const belt = makeMesh(`trooper_${i + 1}_belt`, beltGeo, matLeather);
    belt.position.set(0, 0.142 * S, 0);
    unitGroup.add(belt);

    const buckle = makeMesh(`trooper_${i + 1}_buckle`, buckleGeo, matBrass);
    buckle.position.set(0, 0.142 * S, 0.058 * S);
    unitGroup.add(buckle);

    const pack = makeMesh(`trooper_${i + 1}_backpack`, packGeo, matUniform);
    pack.position.set(0, 0.215 * S, -0.072 * S);
    unitGroup.add(pack);

    const headCenterY = 0.285 * S + L.headH * 0.46;
    const head = makeMesh(`trooper_${i + 1}_head`, headGeo, matSkin);
    head.position.set(0, headCenterY, 0);
    unitGroup.add(head);

    const helm = makeMesh(`trooper_${i + 1}_helmet`, helmGeo, matArmor);
    helm.position.set(0, headCenterY, 0);
    unitGroup.add(helm);

    const visor = makeMesh(`trooper_${i + 1}_visor`, visorGeo, matGlow, false);
    visor.position.set(0, headCenterY, 0);
    unitGroup.add(visor);

    // Compact tactical pulse carbine held across front
    const gunBody = makeMesh(`trooper_${i + 1}_carbine`, gunBodyGeo, matGun);
    gunBody.position.set(-0.025 * S, 0.188 * S, 0.105 * S);
    gunBody.rotation.set(0.06, 0.28, 0);
    unitGroup.add(gunBody);

    const gunBarrel = makeMesh(`trooper_${i + 1}_barrel`, gunBarrelGeo, matSteel);
    gunBarrel.position.set(-0.002 * S, 0.194 * S, 0.182 * S);
    gunBarrel.rotation.set(Math.PI * 0.5 + 0.06, 0, -0.28);
    unitGroup.add(gunBarrel);

    // Hero Asymmetry on Squad Sergeant: golden helmet crest + shoulder comms whip
    if (slot.isLeader) {
      const crest = makeMesh(`trooper_${i + 1}_sergeant_crest`, crestGeo, matBrass);
      crest.position.set(0, headCenterY + L.headH * 0.56, 0.005 * S);
      unitGroup.add(crest);

      makeStrutBetween(
        `trooper_${i + 1}_pack_whip`,
        [0.042 * S, 0.265 * S, -0.082 * S],
        [0.065 * S, 0.50 * S, -0.105 * S],
        [0.006 * S, 0.003 * S],
        matSteel,
        { parent: unitGroup, embed: 0.015 * S }
      );
    }
  }
  bootGeo.dispose(); legGeo.dispose(); torsoGeo.dispose(); beltGeo.dispose();
  buckleGeo.dispose(); pauldronGeo.dispose(); armGeo.dispose(); packGeo.dispose();
  headGeo.dispose(); helmGeo.dispose(); visorGeo.dispose(); gunBodyGeo.dispose();
  gunBarrelGeo.dispose(); crestGeo.dispose();

  // 4. Optional Rear Squad Banner, Tactical Field Radio & Supply Crate
  if (L.hasBannerAndComms) {
    // Rear-left waving squad pennant banner (skinned cloth chain on flag_pivot)
    const poleX = -0.34 * L.rPlinth;
    const poleZ = -0.42 * L.rPlinth;
    const poleH = 0.88 * S;

    const poleBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.055 * S, 0], [0.042 * S, 0.045 * S], [0.022 * S, 0.065 * S], [0, 0.065 * S]
    ], 12));
    const poleBase = makeMesh('banner_pole_socket', poleBaseGeo, matSteel);
    poleBase.position.set(poleX, L.plinthH - 0.01 * S, poleZ);
    animGroup.add(poleBase);
    poleBaseGeo.dispose();

    const poleGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.013 * S, poleH], [0, poleH]
    ], 10);
    const poleMesh = markNamedPart(makeMesh('squad_banner_pole', poleGeo, matSteel));
    poleMesh.position.set(poleX, L.plinthH + 0.01 * S, poleZ);
    animGroup.add(poleMesh);
    poleGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const finial = makeMesh('squad_banner_finial', finialGeo, matBrass);
    finial.scale.set(0.75, 1.45, 0.75);
    finial.position.set(poleX, L.plinthH + poleH + 0.035 * S, poleZ);
    animGroup.add(finial);
    finialGeo.dispose();

    const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [poleX, L.plinthH + poleH - 0.14 * S, poleZ], {
      role: 'banner_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-25, 25] }
    }));

    const flagW = 0.38 * S;
    const flagH = 0.22 * S;
    const flagGeo = makeSubdividedSheet(flagW, flagH, 0.008 * S, {
      segX: 12, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.92,
      curveZ: 0.035 * S, pleatAmp: 0.014 * S, pleatCount: 2, centered: false
    });
    flagGeo.translate(flagW * 0.5, 0, 0);
    const flagRig = bindAutoSkinByAxis('squad_banner_cloth', flagGeo, matBanner, {
      boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, shadow: true
    });
    if (flagRig && flagRig.mesh) {
      flagRig.mesh.receiveShadow = false;
    }
    if (flagRig && flagRig.bones) {
      for (const b of flagRig.bones) {
        registerJoint(b, {
          role: 'cloth_chain',
          kind: 'skinned_bone',
          order: 'XYZ',
          axes: ['y', 'z'],
          limitsDeg: { y: [-22, 22], z: [-12, 12] }
        });
      }
    }
    flagGeo.dispose();

    // Rear-right Tactical Field Radio + Whip Antenna + Glowing Beacon
    const radioX = 0.34 * L.rPlinth;
    const radioZ = -0.39 * L.rPlinth;
    const radioW = 0.21 * S;
    const radioH = 0.18 * S;
    const radioD = 0.13 * S;
    const radioGeo = makeRecessedPanel(radioW, radioH, radioD, 0.022 * S, 0.024 * S, 0.008 * S);
    const radioMesh = markNamedPart(makeMesh('squad_field_radio', radioGeo, matGun));
    radioMesh.position.set(radioX, L.plinthH + radioH * 0.5 - 0.01 * S, radioZ);
    radioMesh.rotation.y = -0.26;
    animGroup.add(radioMesh);
    radioGeo.dispose();

    const matRadioDial = makeCanvasDecal('mat_radio_screen_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#151E28';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h * 0.45);
      ctx2d.beginPath();
      ctx2d.moveTo(18, h * 0.33);
      for (let x = 18; x <= w - 18; x += 12) {
        ctx2d.lineTo(x, h * 0.33 + Math.sin(x * 0.14) * 14);
      }
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.28, h * 0.76, 16, 0, Math.PI * 2);
      ctx2d.arc(w * 0.72, h * 0.76, 16, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 192, height: 128, roughness: 0.24, metalness: 0.15, transparent: false });
    mountSurfaceDecal('squad_radio_panel', radioMesh, matRadioDial, [radioW * 0.74, radioH * 0.72], {
      face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    makeStrutBetween(
      'radio_whip_antenna',
      [radioX + 0.055 * S, L.plinthH + radioH - 0.02 * S, radioZ - 0.015 * S],
      [radioX + 0.11 * S, L.plinthH + radioH + 0.44 * S, radioZ - 0.05 * S],
      [0.009 * S, 0.004 * S],
      matSteel,
      { parent: animGroup, embed: 0.015 * S }
    );
    const beaconGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const beaconMesh = makeMesh('radio_beacon_tip', beaconGeo, matGlow, false);
    beaconMesh.position.set(radioX + 0.11 * S, L.plinthH + radioH + 0.445 * S, radioZ - 0.05 * S);
    animGroup.add(beaconMesh);
    beaconGeo.dispose();

    // Rear-center Reinforced Supply / Ammo Crate
    const crateX = 0.02 * L.rPlinth;
    const crateZ = -0.48 * L.rPlinth;
    const crateW = 0.25 * S;
    const crateH = 0.14 * S;
    const crateD = 0.16 * S;
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.016 * S, 1, 2.4));
    const crateMesh = markNamedPart(makeMesh('squad_ammo_crate', crateGeo, matCrate));
    crateMesh.position.set(crateX, L.plinthH + crateH * 0.5 - 0.01 * S, crateZ);
    crateMesh.rotation.y = 0.08;
    animGroup.add(crateMesh);
    crateGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, crateH + 0.014 * S, crateD + 0.014 * S, 0.006 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const strap = makeMesh(`ammo_crate_band_${sx > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
      strap.position.set(crateX + sx * 0.072 * S, L.plinthH + crateH * 0.5 - 0.01 * S, crateZ - sx * 0.006 * S);
      strap.rotation.y = 0.08;
      animGroup.add(strap);
    }
    strapGeo.dispose();

    const matCrateDecal = makeCanvasDecal('mat_ammo_crate_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#383F44';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#E6B84C';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('AMMO', w * 0.5, h * 0.52, w - 28);
    }, { width: 160, height: 64, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('ammo_crate_top_stencil', crateMesh, matCrateDecal, [crateW * 0.48, crateD * 0.58], {
      face: '+y', surfaceOffset: 0.004 * S, parent: animGroup
    });
  }

  // 5. Sockets & Analytical Physics Collider
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('tile_center', animGroup, [0, L.plinthH + 0.68 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0.02 * L.rPlinth, L.plinthH + (L.hasBannerAndComms ? 0.14 * S : 0.02 * S), -0.48 * L.rPlinth], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rts_infantry_squad',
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