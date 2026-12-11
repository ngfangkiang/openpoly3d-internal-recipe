// Asset: armored_saddle_cantle | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Hero medieval war-saddle armored cantle arch with quilted velvet backrest, hollow under-seat tack cavity, hinged seat bolster, and articulated steel flank guards.

export const meta = {
  id: 'armored_saddle_cantle',
  name: 'Armored Saddle Cantle',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'armory_display', 'customizable_colorway'],
  sceneTags: ['medieval', 'knight', 'armor', 'saddle', 'cantle', 'cavalry', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the velvet-lined under-seat tack compartment for relics or small gear',
    top_stack: 'Center of the quilted leather seat cushion for small props or folded tack',
    slot_1: 'Rear-left brass saddle ring for tying pouches, flasks, or heraldic charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_steel',
      options: ['royal_steel', 'obsidian_knight', 'gilded_joust']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cantleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.58,
      max: 0.86,
      step: 0.04
    },
    hasFlankGuards: {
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
      label: 'Royal Steel War Cantle',
      values: { colorway: 'royal_steel', accentColor: '', cantleWidth: 0.72, hasFlankGuards: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Scout Cantle',
      values: { colorway: 'obsidian_knight', accentColor: '', cantleWidth: 0.58, hasFlankGuards: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Jousting Cantle',
      values: { colorway: 'gilded_joust', accentColor: '', cantleWidth: 0.86, hasFlankGuards: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Runed Night Watch Cantle',
      values: { colorway: 'obsidian_knight', accentColor: '#00E5FF', cantleWidth: 0.76, hasFlankGuards: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Tournament Cantle',
      values: { colorway: 'gilded_joust', accentColor: '#FF9E2C', cantleWidth: 0.80, hasFlankGuards: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'armored_saddle_pommel',
    'knight_warhorse_chanfron',
    'wooden_saddlers_trestle',
    'gilded_lance_rest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLoftSurface, makeTaperedTube, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_steel', 'obsidian_knight', 'gilded_joust'], 'royal_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cantleWidth = clamp(options.cantleWidth, 0.58, 0.86, 0.72);
  const hasFlankGuards = options.hasFlankGuards !== undefined ? Boolean(options.hasFlankGuards) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cantleWidth, hasFlankGuards, openAmount, nightMode, scale: scaleVal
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
    royal_steel: {
      steel: '#AEB9C6',
      brass: '#D6A44B',
      iron: '#39414C',
      leather: '#5C3B23',
      velvet: '#9E2A3B',
      oak: '#7C4F2C',
      gem: '#FF3B6B'
    },
    obsidian_knight: {
      steel: '#4B5360',
      brass: '#9AA4B2',
      iron: '#282E36',
      leather: '#3E2B22',
      velvet: '#2D4B7A',
      oak: '#563925',
      gem: '#00E5FF'
    },
    gilded_joust: {
      steel: '#C7CFD9',
      brass: '#E5B94C',
      iron: '#453A31',
      leather: '#6E4224',
      velvet: '#2E6F4E',
      oak: '#8F5D34',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_steel;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const W = cantleWidth * S;
  const halfW = W * 0.5;
  const D = 0.56 * S;
  const runnerH = 0.056 * S;
  const runnerW = 0.064 * S;
  const seatW = W * 0.72;
  const seatH = 0.135 * S;
  const seatD = 0.34 * S;
  const seatCenterZ = 0.055 * S;
  const seatTopY = runnerH + seatH;
  const lidH = 0.052 * S;
  const lidHingeZ = seatCenterZ - seatD * 0.5 + 0.022 * S;
  const archRx = halfW * 0.94;
  const archRz = 0.255 * S;
  const archCenterZ = 0.03 * S;
  const archBaseY = runnerH + 0.045 * S;
  const archPeakH = 0.42 * S;
  const archSideH = 0.17 * S;
  const archThick = 0.042 * S;
  const flankHingeX = archRx * 0.985;
  const flankHingeY = archBaseY + archSideH * 0.54;
  const flankHingeZ = archCenterZ + 0.015 * S;
  const rRivet = 0.0105 * S;
  const rRing = 0.032 * S;
  const L = strictLayout({
    S, W, halfW, D, runnerH, runnerW, seatW, seatH, seatD, seatCenterZ, seatTopY,
    lidH, lidHingeZ, archRx, archRz, archCenterZ, archBaseY, archPeakH, archSideH,
    archThick, flankHingeX, flankHingeY, flankHingeZ, rRivet, rRing
  });

  const matSteel = makeMat('mat_cantle_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_cantle_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_cantle_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matLeather = makeMat('mat_saddle_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matVelvet = makeMat('mat_saddle_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matOak = makeMat('mat_saddle_oak', 'wood_natural', {
    color: pal.oak,
    roughness: 0.76,
    metalness: 0.02
  });
  const matGem = makeMat('mat_cantle_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_cantle_steel) matByName.mat_cantle_steel.color.set(p.steel);
    if (matByName.mat_cantle_brass) matByName.mat_cantle_brass.color.set(p.brass);
    if (matByName.mat_cantle_iron) matByName.mat_cantle_iron.color.set(p.iron);
    if (matByName.mat_saddle_leather) matByName.mat_saddle_leather.color.set(p.leather);
    if (matByName.mat_saddle_velvet) matByName.mat_saddle_velvet.color.set(p.velvet);
    if (matByName.mat_saddle_oak) matByName.mat_saddle_oak.color.set(p.oak);
    if (matByName.mat_cantle_gem) {
      matByName.mat_cantle_gem.color.set(gHex);
      setDayEmissive(matByName.mat_cantle_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_cantle_gem, gHex, 1.40);
    }
  });

  // 1. Saddle-Tree Plinth & Runners (grounded cleanly at y = 0)
  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW, L.runnerH, L.D * 0.88, 0.012 * S, {
    segments: 2, smoothness: 2.35, taper: 0.94
  }));
  const runnerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW + 0.012 * S, L.runnerH + 0.008 * S, 0.052 * S, 0.009 * S, {
    segments: 1, smoothness: 2.5
  }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rxPos = sx * (L.seatW * 0.44);
    const runner = markNamedPart(makeMesh(`saddle_tree_bar_${tag}`, runnerGeo, matOak));
    runner.position.set(rxPos, L.runnerH * 0.5, 0.01 * S);
    animGroup.add(runner);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`saddle_tree_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, runnerCapGeo, matIron);
      cap.position.set(rxPos, L.runnerH * 0.5 + 0.002 * S, 0.01 * S + sz * (L.D * 0.41));
      animGroup.add(cap);
    }
  }
  runnerGeo.dispose();
  runnerCapGeo.dispose();

  // Front and rear arched iron gullet bridges connecting the saddle-tree bars
  const gulletPts = [
    [-L.seatW * 0.48, 0],
    [-L.seatW * 0.48, L.runnerH * 1.15],
    [-L.seatW * 0.28, L.runnerH * 1.65],
    [0, L.runnerH * 1.78],
    [L.seatW * 0.28, L.runnerH * 1.65],
    [L.seatW * 0.48, L.runnerH * 1.15],
    [L.seatW * 0.48, 0],
    [L.seatW * 0.34, 0],
    [L.seatW * 0.22, L.runnerH * 0.92],
    [0, L.runnerH * 1.05],
    [-L.seatW * 0.22, L.runnerH * 0.92],
    [-L.seatW * 0.34, 0]
  ];
  const gulletGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gulletPts, 0.036 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const [gTag, gz] of [['front', L.seatCenterZ + L.seatD * 0.48], ['rear', -L.archRz * 0.72]]) {
    const gullet = makeMesh(`saddle_gullet_${gTag}`, gulletGeo, matIron);
    gullet.position.set(0, 0.004 * S, gz);
    animGroup.add(gullet);
  }
  gulletGeo.dispose();

  // Quilted leather side skirts draping below the seat
  const skirtGeo = makeRoundedBox(0.036 * S, L.seatH * 0.95, L.seatD * 0.96, 0.010 * S, {
    segments: 2, smoothness: 2.3, taper: 0.90
  });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skirt = markNamedPart(makeMesh(`saddle_skirt_${tag}`, skirtGeo, matLeather));
    skirt.position.set(sx * (L.seatW * 0.5 + 0.010 * S), L.runnerH + L.seatH * 0.44, L.seatCenterZ);
    skirt.rotation.z = -sx * 0.14;
    animGroup.add(skirt);
  }
  skirtGeo.dispose();

  // 2. Hollow Under-Seat Tack Compartment Base
  const seatBaseGeo = makeRecessedPanel(L.seatW, L.seatH, L.seatD, 0.044 * S, L.seatH * 0.68, 0.012 * S, {
    upAxis: '+y'
  });
  const seatBase = markNamedPart(makeMesh('saddle_seat_base', seatBaseGeo, matLeather));
  seatBase.position.set(0, L.runnerH + L.seatH * 0.5, L.seatCenterZ);
  animGroup.add(seatBase);
  seatBaseGeo.dispose();

  // Velvet liner & tucked reliquary medallion inside hollow cavity
  const linerGeo = makeRoundedBox(L.seatW - 0.096 * S, 0.022 * S, L.seatD - 0.096 * S, 0.006 * S, {
    segments: 1, smoothness: 2.4
  });
  const liner = makeMesh('saddle_cavity_liner', linerGeo, matVelvet);
  liner.position.set(0, L.runnerH + L.seatH * 0.36, L.seatCenterZ);
  animGroup.add(liner);
  linerGeo.dispose();

  const innerSignetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  const innerSignet = makeMesh('saddle_cavity_gem', innerSignetGeo, matGem, false);
  innerSignet.position.set(0, L.runnerH + L.seatH * 0.56, L.seatCenterZ + 0.01 * S);
  innerSignet.scale.set(1.0, 0.68, 1.0);
  animGroup.add(innerSignet);
  innerSignetGeo.dispose();

  const innerRingGeo = new THREE.TorusGeometry(0.052 * S, 0.010 * S, 8, 16);
  const innerRing = makeMesh('saddle_cavity_ring', innerRingGeo, matBrass);
  innerRing.rotation.x = Math.PI * 0.5;
  innerRing.position.set(0, L.runnerH + L.seatH * 0.50, L.seatCenterZ + 0.01 * S);
  animGroup.add(innerRing);
  innerRingGeo.dispose();

  // 3. Hinged Quilted Leather Seat Lid (lid_pivot at rear of seat <= seatCenterZ)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.seatTopY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-68, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

  const seatLidD = L.seatD - 0.024 * S;
  const seatLidGeo = makeRoundedBox(L.seatW * 0.98, L.lidH, seatLidD, 0.018 * S, {
    segments: 2, smoothness: 2.35, taper: 0.95
  });
  const seatLid = markNamedPart(makeMesh('saddle_seat_cushion', seatLidGeo, matLeather));
  seatLid.position.set(0, L.lidH * 0.5, seatLidD * 0.5);
  lidOffset.add(seatLid);
  seatLidGeo.dispose();

  const seatPadGeo = makeRoundedBox(L.seatW * 0.78, 0.020 * S, seatLidD * 0.76, 0.008 * S, {
    segments: 2, smoothness: 2.3
  });
  const seatPad = makeMesh('saddle_seat_velvet_inlay', seatPadGeo, matVelvet);
  seatPad.position.set(0, L.lidH + 0.006 * S, seatLidD * 0.5);
  lidOffset.add(seatPad);
  seatPadGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 8, 12);
  const pullRing = makeMesh('saddle_seat_pull_ring', pullRingGeo, matBrass);
  pullRing.position.set(0, L.lidH * 0.42, seatLidD + 0.014 * S);
  pullRing.rotation.x = 0.25;
  lidOffset.add(pullRing);
  pullRingGeo.dispose();

  // 4. Sweeping U-Curved Armored Cantle Arch (Hero Lofted Steel Shell)
  const cantleArchGroup = makeGroup('cantle_arch_group');
  animGroup.add(cantleArchGroup);

  const archSegs = 18;
  const archPath = [];
  const archStations = [];
  const topLipPts = [];
  const innerPadPath = [];
  const innerPadStations = [];

  for (let i = 0; i <= archSegs; i++) {
    const t = i / archSegs;
    const ang = -Math.PI * 0.94 + t * (Math.PI * 0.88);
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const px = cosA * L.archRx;
    const pz = L.archCenterZ + sinA * L.archRz;
    const rearFactor = Math.pow(Math.max(0, -sinA), 1.35);
    const wallH = L.archSideH + (L.archPeakH - L.archSideH) * rearFactor;
    const flareOut = (0.018 + 0.036 * rearFactor) * S;
    const halfT = L.archThick * 0.5;

    archPath.push([px, L.archBaseY, pz]);
    archStations.push({
      t,
      profile: [
        [0.0, -halfT],
        [wallH * 0.55, -halfT + flareOut * 0.35],
        [wallH, -halfT * 0.72 + flareOut],
        [wallH + 0.012 * S, flareOut * 1.08],
        [wallH * 0.96, halfT + flareOut],
        [wallH * 0.48, halfT + flareOut * 0.32],
        [0.0, halfT]
      ],
      scaleX: 1,
      scaleY: 1
    });

    const outDirX = cosA;
    const outDirZ = sinA;
    topLipPts.push([
      px + outDirX * (flareOut + 0.006 * S),
      L.archBaseY + wallH + 0.012 * S,
      pz + outDirZ * (flareOut + 0.006 * S)
    ]);

    const padInset = 0.026 * S;
    innerPadPath.push([px - outDirX * padInset, L.archBaseY + 0.035 * S, pz - outDirZ * padInset]);
    const padH = wallH * 0.78;
    innerPadStations.push({
      t,
      profile: [
        [0.0, -0.016 * S],
        [padH * 0.5, -0.020 * S],
        [padH, -0.008 * S],
        [padH, 0.014 * S],
        [0.0, 0.014 * S]
      ],
      scaleX: 1,
      scaleY: 1
    });
  }

  const archShellGeo = bakeConvexEdgeHighlight(makeLoftSurface(archPath, archStations, {
    tubularSeg: 32,
    radialSeg: 14,
    normalHint: [0, 1, 0],
    smoothCapNormals: false
  }));
  const archShell = markNamedPart(makeMesh('cantle_armor_shell', archShellGeo, matSteel));
  cantleArchGroup.add(archShell);
  archShellGeo.dispose();

  const innerPadGeo = makeLoftSurface(innerPadPath, innerPadStations, {
    tubularSeg: 24,
    radialSeg: 10,
    normalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const innerPad = markNamedPart(makeMesh('cantle_velvet_backrest', innerPadGeo, matVelvet));
  cantleArchGroup.add(innerPad);
  innerPadGeo.dispose();

  // Rolled brass crest lip & lower armored skirt band
  const lipGeo = makeTaperedTube(topLipPts, [0.013 * S, 0.021 * S, 0.013 * S], 32, 10, {
    profile: 'round'
  });
  const lipMesh = markNamedPart(makeMesh('cantle_brass_crown_lip', lipGeo, matBrass));
  cantleArchGroup.add(lipMesh);
  lipGeo.dispose();

  const lowerBandPts = archPath.map(([px, py, pz]) => {
    const lenXZ = Math.hypot(px, pz - L.archCenterZ) || 1;
    return [
      px + (px / lenXZ) * (L.archThick * 0.58),
      py + 0.028 * S,
      pz + ((pz - L.archCenterZ) / lenXZ) * (L.archThick * 0.58)
    ];
  });
  const lowerBandGeo = makeTaperedTube(lowerBandPts, 0.015 * S, 28, 8, {
    profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0]
  });
  const lowerBand = makeMesh('cantle_lower_brass_band', lowerBandGeo, matBrass);
  cantleArchGroup.add(lowerBand);
  lowerBandGeo.dispose();

  // Sculpted steel structural flutes (ribs) + chunky domed brass rivets along outer back
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const fluteAngles = [-Math.PI * 0.72, -Math.PI * 0.5, -Math.PI * 0.28];
  for (const [fIdx, fAng] of fluteAngles.entries()) {
    const cosA = Math.cos(fAng);
    const sinA = Math.sin(fAng);
    const rearFactor = Math.pow(Math.max(0, -sinA), 1.35);
    const wallH = L.archSideH + (L.archPeakH - L.archSideH) * rearFactor;
    const flareOut = (0.018 + 0.036 * rearFactor) * S;
    const bx = cosA * L.archRx;
    const bz = L.archCenterZ + sinA * L.archRz;
    const flutePts = [
      [bx + cosA * (L.archThick * 0.54), L.archBaseY + 0.02 * S, bz + sinA * (L.archThick * 0.54)],
      [bx + cosA * (L.archThick * 0.54 + flareOut * 0.42), L.archBaseY + wallH * 0.52, bz + sinA * (L.archThick * 0.54 + flareOut * 0.42)],
      [bx + cosA * (L.archThick * 0.54 + flareOut), L.archBaseY + wallH * 0.98, bz + sinA * (L.archThick * 0.54 + flareOut)]
    ];
    const fluteGeo = makeTaperedTube(flutePts, [0.015 * S, 0.019 * S, 0.013 * S], 10, 8, {
      profile: 'd_trim', normalHint: [cosA, 0, sinA]
    });
    const flute = makeMesh(`cantle_flute_rib_${fIdx + 1}`, fluteGeo, fIdx === 1 ? matBrass : matSteel);
    cantleArchGroup.add(flute);
    fluteGeo.dispose();

    const rv = makeMesh(`cantle_rib_rivet_${fIdx + 1}`, rivetGeo, matBrass);
    rv.position.set(
      bx + cosA * (L.archThick * 0.62 + flareOut * 0.78),
      L.archBaseY + wallH * 0.80,
      bz + sinA * (L.archThick * 0.62 + flareOut * 0.78)
    );
    cantleArchGroup.add(rv);
  }

  // Row of perimeter upholstery studs along inner top rim
  for (let ri = 1; ri <= 7; ri++) {
    const rAng = -Math.PI * 0.86 + (ri / 8) * (Math.PI * 0.72);
    const cosA = Math.cos(rAng);
    const sinA = Math.sin(rAng);
    const rearFactor = Math.pow(Math.max(0, -sinA), 1.35);
    const wallH = L.archSideH + (L.archPeakH - L.archSideH) * rearFactor;
    const flareOut = (0.018 + 0.036 * rearFactor) * S;
    const stud = makeMesh(`cantle_inner_stud_${ri}`, rivetGeo, matBrass);
    stud.position.set(
      cosA * (L.archRx + flareOut * 0.52 - L.archThick * 0.48),
      L.archBaseY + wallH * 0.86,
      L.archCenterZ + sinA * (L.archRz + flareOut * 0.52 - L.archThick * 0.48)
    );
    cantleArchGroup.add(stud);
  }

  // 5. Rear Heraldic Shield Plaque & Gothic Apex Core Finial (back_34 hero detail)
  const rearOuterZ = L.archCenterZ - L.archRz - L.archThick * 0.55 - 0.042 * S;
  const shieldPts = [
    [-0.088 * S, 0.082 * S],
    [0.088 * S, 0.082 * S],
    [0.076 * S, -0.045 * S],
    [0, -0.105 * S],
    [-0.076 * S, -0.045 * S]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.026 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const rearShield = markNamedPart(makeMesh('cantle_rear_heraldic_shield', shieldGeo, matBrass));
  rearShield.position.set(0, L.archBaseY + L.archPeakH * 0.48, rearOuterZ + 0.012 * S);
  cantleArchGroup.add(rearShield);
  shieldGeo.dispose();

  const matHeraldryDecal = makeCanvasDecal('mat_cantle_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.velvet,
      primaryColor: pal.brass,
      accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('cantle_rear_crest_decal', rearShield, matHeraldryDecal, [0.125 * S, 0.135 * S], {
    face: '-z',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: cantleArchGroup
  });

  // Core energy pivot at top Gothic apex finial
  const apexY = L.archBaseY + L.archPeakH + 0.036 * S;
  const apexZ = L.archCenterZ - L.archRz - 0.056 * S;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', cantleArchGroup, [0, apexY, apexZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const finialBaseGeo = makeLatheProfile([
    [0, -0.025 * S], [0.032 * S, -0.022 * S], [0.040 * S, 0.0],
    [0.028 * S, 0.036 * S], [0.014 * S, 0.056 * S], [0, 0.068 * S]
  ], 10);
  const finialBase = makeMesh('cantle_apex_finial', finialBaseGeo, matBrass);
  corePivot.add(finialBase);
  finialBaseGeo.dispose();

  const apexGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const apexGem = markNamedPart(makeMesh('cantle_apex_gem', apexGemGeo, matGem, false));
  apexGem.position.set(0, 0.024 * S, 0);
  apexGem.scale.set(0.9, 1.35, 0.9);
  corePivot.add(apexGem);
  apexGemGeo.dispose();

  // 6. Asymmetric Narrative Detail (Rear-Left Coiled Leather Tie-Strap & Brass Saddle Ring)
  const asymAng = -Math.PI * 0.22;
  const asymX = Math.cos(asymAng) * (L.archRx + L.archThick * 0.65);
  const asymZ = L.archCenterZ + Math.sin(asymAng) * (L.archRz + L.archThick * 0.65);
  const asymY = L.archBaseY + L.archSideH * 0.85;

  const saddleRingGeo = new THREE.TorusGeometry(L.rRing, 0.0075 * S, 8, 14);
  const rearLeftRing = markNamedPart(makeMesh('cantle_rear_saddle_ring_l', saddleRingGeo, matBrass));
  rearLeftRing.position.set(asymX, asymY, asymZ);
  rearLeftRing.rotation.y = Math.PI * 0.25;
  cantleArchGroup.add(rearLeftRing);

  const strapRollGeo = makeLatheProfile([
    [0, -0.055 * S], [0.028 * S, -0.052 * S], [0.034 * S, -0.025 * S],
    [0.036 * S, 0.0], [0.034 * S, 0.025 * S], [0.028 * S, 0.052 * S], [0, 0.055 * S]
  ], 12);
  const strapRoll = markNamedPart(makeMesh('cantle_asymm_leather_roll', strapRollGeo, matLeather));
  strapRoll.position.set(asymX + 0.018 * S, asymY - 0.036 * S, asymZ - 0.018 * S);
  strapRoll.rotation.set(0.28, -0.45, 1.25);
  cantleArchGroup.add(strapRoll);
  strapRollGeo.dispose();

  const strapBandGeo = new THREE.TorusGeometry(0.036 * S, 0.006 * S, 8, 12);
  const strapBand = makeMesh('cantle_asymm_roll_buckle', strapBandGeo, matBrass);
  strapBand.position.copy(strapRoll.position);
  strapBand.rotation.copy(strapRoll.rotation);
  cantleArchGroup.add(strapBand);
  strapBandGeo.dispose();

  // 7. Articulated Armored Flank Guards (door_l_pivot / door_r_pivot when hasFlankGuards === true)
  if (hasFlankGuards) {
    const wingPts = [
      [0.0, -0.072 * S],
      [0.145 * S, -0.058 * S],
      [0.195 * S, -0.010 * S],
      [0.175 * S, 0.068 * S],
      [0.065 * S, 0.092 * S],
      [0.0, 0.082 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.024 * S, 0.006 * S, {
      axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
    }));
    const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.030 * S, 0.056 * S, 0.007 * S, {
      segments: 1, smoothness: 2.4
    }));
    const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.018 * S, 0.145 * S, 0.005 * S, {
      segments: 1, smoothness: 2.4
    }));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [
        sx * L.flankHingeX,
        L.flankHingeY,
        L.flankHingeZ
      ], {
        role: `flank_guard_${tag}`,
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: sx > 0 ? [0, 52] : [-52, 0] },
        defaultOpenRatio: openAmount
      }));

      const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
        rot: [0, sx * openAmount * 0.78, 0]
      });

      const wing = markNamedPart(makeMesh(`cantle_flank_guard_${tag}`, wingGeo, matSteel));
      wing.position.set(sx * 0.012 * S, 0, 0);
      doorOffset.add(wing);

      const trimBar = makeMesh(`cantle_flank_trim_${tag}`, trimBarGeo, matBrass);
      trimBar.position.set(sx * 0.014 * S, 0.068 * S, 0.082 * S);
      doorOffset.add(trimBar);

      for (const [kIdx, ky] of [[1, -0.042 * S], [2, 0.044 * S]]) {
        const knuckle = makeMesh(`cantle_flank_hinge_${tag}_${kIdx}`, hingeKnuckleGeo, matBrass);
        knuckle.position.set(sx * 0.012 * S, ky, -0.008 * S);
        doorOffset.add(knuckle);

        const rv = makeMesh(`cantle_flank_rivet_${tag}_${kIdx}`, rivetGeo, matBrass);
        rv.position.set(sx * 0.026 * S, ky, 0.125 * S);
        doorOffset.add(rv);
      }

      const dRing = makeMesh(`cantle_flank_ring_${tag}`, saddleRingGeo, matIron);
      dRing.position.set(sx * 0.022 * S, -0.080 * S, 0.095 * S);
      dRing.rotation.y = Math.PI * 0.5;
      doorOffset.add(dRing);
    }
    wingGeo.dispose();
    hingeKnuckleGeo.dispose();
    trimBarGeo.dispose();
  }

  rivetGeo.dispose();
  saddleRingGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.runnerH + L.seatH * 0.62, L.seatCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.018 * S, seatLidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', cantleArchGroup, [asymX + 0.02 * S, asymY - 0.02 * S, asymZ - 0.02 * S], [0, Math.PI * 0.75, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(seatBase, {
    name: 'col_cantle_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cantleArchGroup, {
    name: 'col_cantle_arch',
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