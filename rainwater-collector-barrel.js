// Asset: rainwater_collector_barrel | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cohesive stylized rainwater collector barrel with timber crib stand, iron hoops, brass spigot, sight gauge, hinged leaf-screen lid & optional gutter diverter.
// Rig: hinge_mechanism (lid_pivot, valve_pivot) | Align: bottom-only | Faces +Z

export const meta = {
  id: 'rainwater_collector_barrel',
  name: 'Rainwater Collector Barrel',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'water_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'homestead', 'barrel', 'rainwater', 'garden', 'prop', 'craft'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside barrel water basin for floating pickups or splash VFX',
    top_stack: 'Center of closed rain-screen lid for placing a watering can or lantern',
    slot_1: 'Front stone drip pad beneath the brass spigot for buckets or watering cans',
    pipe_inlet: 'Upper right intake flange for connecting a roof downspout pipe'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_oak',
      options: ['cedar_oak', 'mossy_cypress', 'recycled_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.75,
      max: 1.15,
      step: 0.05
    },
    hoopCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasGutterDiverter: {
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
      label: 'Cedar Homestead Barrel',
      values: { colorway: 'cedar_oak', accentColor: '', barrelHeight: 0.92, hoopCount: 3, hasGutterDiverter: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Slate Cistern',
      values: { colorway: 'recycled_slate', accentColor: '', barrelHeight: 0.75, hoopCount: 2, hasGutterDiverter: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Cypress Collector',
      values: { colorway: 'mossy_cypress', accentColor: '', barrelHeight: 1.15, hoopCount: 4, hasGutterDiverter: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Night Solar-Gauge Barrel',
      values: { colorway: 'recycled_slate', accentColor: '#00E5FF', barrelHeight: 0.95, hoopCount: 3, hasGutterDiverter: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Cypress Rain Tub',
      values: { colorway: 'mossy_cypress', accentColor: '#FF9E2C', barrelHeight: 0.85, hoopCount: 4, hasGutterDiverter: false, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'galvanized_watering_can',
    'wooden_garden_composter',
    'camping_brass_lantern',
    'timber_tool_shed_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_oak', 'mossy_cypress', 'recycled_slate'], 'cedar_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.75, 1.15, 0.92);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 3);
  const hasGutterDiverter = options.hasGutterDiverter !== undefined ? Boolean(options.hasGutterDiverter) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasGutterDiverter, openAmount, nightMode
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
    cedar_oak: {
      stave: '#9C6B3F',
      stand: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      pipe: '#8E99A8',
      stone: '#7A828E',
      water: '#2F88A8',
      valveGrip: '#C93B4B',
      beacon: '#FF9E2C'
    },
    mossy_cypress: {
      stave: '#786342',
      stand: '#4E4431',
      iron: '#343B3A',
      brass: '#C99B49',
      pipe: '#7A887E',
      stone: '#6D766E',
      water: '#2E7D78',
      valveGrip: '#3B8C5A',
      beacon: '#FF9E2C'
    },
    recycled_slate: {
      stave: '#4B5B6B',
      stand: '#5C432C',
      iron: '#2E333B',
      brass: '#D4A24C',
      pipe: '#A5B2C0',
      stone: '#737B86',
      water: '#2F6FD6',
      valveGrip: '#D9534F',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_oak;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const smooth = roleProfile.smoothness || 2.35;

  const standH = 0.24;
  const rBottom = 0.295;
  const rBelly = 0.352;
  const rTop = 0.305;
  const wallThick = 0.036;
  const bottomThick = 0.048;
  const barrelH = barrelHeight;
  const lidThick = 0.042;
  const lidHingeY = standH + barrelH;
  const lidHingeZ = -rTop;
  const waterY = standH + barrelH * 0.74;
  const spigotY = standH + 0.145;
  const standHalf = rBottom * 0.86;
  const legW = 0.064;
  const rPipe = 0.036;
  const pipeX = rBelly + 0.115;

  const L = strictLayout({
    standH, rBottom, rBelly, rTop, wallThick, bottomThick, barrelH,
    lidThick, lidHingeY, lidHingeZ, waterY, spigotY, standHalf, legW, rPipe, pipeX,
    hoopCount, hasGutterDiverter
  });

  function evalBarrelRadius(u) {
    const t = Math.max(0, Math.min(1, u));
    const baseR = L.rBottom + (L.rTop - L.rBottom) * t;
    const bulge = Math.sin(t * Math.PI) * (L.rBelly - (L.rBottom + L.rTop) * 0.5);
    return baseR + bulge;
  }

  const matStave = makeMat('mat_barrel_stave', 'wood_natural', {
    color: pal.stave, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matStand = makeMat('mat_barrel_stand', 'wood_natural', {
    color: pal.stand, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPipe = makeMat('mat_barrel_pipe', 'metal_hardware', {
    color: pal.pipe, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84
  });
  const matStone = makeMat('mat_barrel_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matWater = makeMat('mat_barrel_water', 'secondary_trim', {
    color: pal.water, roughness: 0.11, metalness: 0.14
  });
  const matGlass = makeMat('mat_barrel_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matValveGrip = makeMat('mat_barrel_valve_grip', 'secondary_trim', {
    color: pal.valveGrip, roughness: 0.42, metalness: 0.04
  });
  const matBeacon = makeMat('mat_barrel_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_oak;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrel_stave) matByName.mat_barrel_stave.color.set(p.stave);
    if (matByName.mat_barrel_stand) matByName.mat_barrel_stand.color.set(p.stand);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_pipe) matByName.mat_barrel_pipe.color.set(p.pipe);
    if (matByName.mat_barrel_stone) matByName.mat_barrel_stone.color.set(p.stone);
    if (matByName.mat_barrel_water) matByName.mat_barrel_water.color.set(p.water);
    if (matByName.mat_barrel_valve_grip) matByName.mat_barrel_valve_grip.color.set(p.valveGrip);
    if (matByName.mat_barrel_beacon) {
      matByName.mat_barrel_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_barrel_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_barrel_beacon, bHex, 1.45);
    }
  });

  // 1. Timber Crib Stand (4 corner posts + cross rails + slatted cradle deck)
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.standH + 0.014, L.legW, 0.011, 2, smooth));
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.018, 0.022, L.legW + 0.018, 0.006, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lx = sx * L.standHalf;
      const lz = sz * L.standHalf;
      const leg = makeMesh(`stand_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matStand);
      leg.position.set(lx, (L.standH + 0.014) * 0.5, lz);
      animGroup.add(leg);

      const pad = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matIron);
      pad.position.set(lx, 0.011, lz);
      animGroup.add(pad);
    }
  }
  legGeo.dispose();
  footPadGeo.dispose();

  const railLen = L.standHalf * 2 - L.legW * 0.4;
  const railGeoX = bakeConvexEdgeHighlight(makeRoundedBox(railLen, 0.048, 0.042, 0.008, 1, smooth));
  const railGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.048, railLen, 0.008, 1, smooth));
  for (const sz of [-1, 1]) {
    const rX = makeMesh(`stand_rail_x_${sz > 0 ? 'f' : 'b'}`, railGeoX, matStand);
    rX.position.set(0, L.standH * 0.42, sz * L.standHalf);
    animGroup.add(rX);
  }
  for (const sx of [-1, 1]) {
    const rZ = makeMesh(`stand_rail_z_${sx > 0 ? 'l' : 'r'}`, railGeoZ, matStand);
    rZ.position.set(sx * L.standHalf, L.standH * 0.58, 0);
    animGroup.add(rZ);
  }
  railGeoX.dispose();
  railGeoZ.dispose();

  const deckPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBottom * 1.98, 0.036, 0.112, 0.009, 2, smooth));
  for (const [pIdx, pz] of [[-1, -0.185], [0, 0], [1, 0.185]]) {
    const plank = makeMesh(`stand_deck_plank_${pIdx + 2}`, deckPlankGeo, matStand);
    plank.position.set(0, L.standH - 0.012, pz);
    plank.rotation.y = (rand() - 0.5) * 0.025;
    animGroup.add(plank);
  }
  deckPlankGeo.dispose();

  // Front stone splash/drip pad beneath spigot
  const padGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.26, 0.036, 0.22, 0.012, 1, 2.5)));
  const splashPad = markNamedPart(makeMesh('spigot_splash_pad', padGeo, matStone));
  splashPad.position.set(0, 0.018, L.rBottom + 0.145);
  animGroup.add(splashPad);
  padGeo.dispose();

  // 2. Watertight Hollow Sculpted Barrel Vessel
  const segR = lodSeg(26, 16);
  const barrelProfile = [
    [0, 0],
    [L.rBottom * 0.94, 0],
    [L.rBottom, 0.016],
    [evalBarrelRadius(0.18), L.barrelH * 0.18],
    [evalBarrelRadius(0.36), L.barrelH * 0.36],
    [evalBarrelRadius(0.50), L.barrelH * 0.50],
    [evalBarrelRadius(0.68), L.barrelH * 0.68],
    [evalBarrelRadius(0.84), L.barrelH * 0.84],
    [L.rTop, L.barrelH - 0.014],
    [L.rTop - 0.007, L.barrelH],
    [L.rTop - L.wallThick + 0.006, L.barrelH],
    [L.rTop - L.wallThick, L.barrelH - 0.015],
    [L.rBottom - L.wallThick, L.bottomThick],
    [0, L.bottomThick]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, segR, null, 45);
  const barrelMesh = markNamedPart(makeMesh('barrel_body', barrelGeo, matStave));
  barrelMesh.position.set(0, L.standH, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Interior collected rainwater surface + floating cork level bobber
  const rWater = evalBarrelRadius(0.74) - L.wallThick + 0.004;
  const waterGeo = makeLatheProfile([
    [0, 0.006],
    [rWater * 0.32, 0.002],
    [rWater * 0.58, 0.007],
    [rWater * 0.84, 0.003],
    [rWater, 0.005],
    [rWater, -0.020],
    [0, -0.020]
  ], segR);
  const waterMesh = markNamedPart(makeMesh('barrel_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const floatCorkGeo = makeLatheProfile([
    [0, -0.014], [0.036, -0.014], [0.044, 0.006], [0.034, 0.020], [0, 0.020]
  ], 14);
  const floatCork = makeMesh('water_level_bobber', floatCorkGeo, matStand);
  floatCork.position.set(-0.08, L.waterY + 0.004, 0.05);
  floatCork.rotation.set(0.06, 0.4, -0.05);
  animGroup.add(floatCork);
  floatCorkGeo.dispose();

  const bobberPin = makeMesh('water_bobber_pin', new THREE.CylinderGeometry(0.006, 0.006, 0.045, 8), matBrass);
  bobberPin.position.set(-0.08, L.waterY + 0.036, 0.05);
  animGroup.add(bobberPin);

  // 3. Iron Tension Hoops + Clasp Lugs + Domed Rivets (hoopCount: 2..4)
  const hoopFracs = L.hoopCount === 2
    ? [0.16, 0.84]
    : L.hoopCount === 3
      ? [0.14, 0.50, 0.86]
      : [0.12, 0.37, 0.63, 0.88];

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.044, 0.052, 0.006, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085, 8, 6);
  for (const [hIdx, frac] of hoopFracs.entries()) {
    const hy = L.standH + L.barrelH * frac;
    const rHoop = evalBarrelRadius(frac);
    const hoopHalfH = 0.022;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rHoop - 0.007, -hoopHalfH],
      [rHoop + 0.012, -hoopHalfH + 0.004],
      [rHoop + 0.015, 0],
      [rHoop + 0.012, hoopHalfH - 0.004],
      [rHoop - 0.007, hoopHalfH]
    ], segR));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hIdx + 1}`, hoopGeo, matIron));
    hoopMesh.position.set(0, hy, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const lug = makeMesh(`hoop_clasp_${hIdx + 1}`, lugGeo, matIron);
    lug.position.set(rHoop + 0.012, hy, 0);
    animGroup.add(lug);

    for (let rIdx = 0; rIdx < 6; rIdx++) {
      const ang = (rIdx / 6) * Math.PI * 2 + 0.35;
      const rv = makeMesh(`hoop_${hIdx + 1}_rivet_${rIdx + 1}`, rivetGeo, matBrass, false);
      rv.position.set(Math.sin(ang) * (rHoop + 0.014), hy, Math.cos(ang) * (rHoop + 0.014));
      animGroup.add(rv);
    }
  }
  lugGeo.dispose();
  rivetGeo.dispose();

  // 4. Front Brass Nameplate + Crisp Capacity Stencil Decal (+Z)
  const plaqueFrac = L.hoopCount === 3 ? 0.68 : 0.74;
  const plaqueY = L.standH + L.barrelH * plaqueFrac;
  const plaqueZ = evalBarrelRadius(plaqueFrac) + 0.004;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.095, 0.024, 0.008, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('barrel_front_plaque', plaqueGeo, matStand));
  plaqueMesh.position.set(0, plaqueY, plaqueZ);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_barrel_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#5CC8E6';
    ctx2d.beginPath();
    ctx2d.moveTo(42, 32);
    ctx2d.quadraticCurveTo(60, 66, 42, 86);
    ctx2d.quadraticCurveTo(24, 66, 42, 32);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('200L RAIN', 72, h * 0.44, w - 90);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('FILTERED', 74, h * 0.74, w - 92);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('barrel_capacity_stencil', plaqueMesh, matBadgeDecal, [0.175, 0.076], {
    face: '+z',
    surfaceOffset: 0.004,
    parent: animGroup
  });

  // 5. Front Brass Spigot Valve Assembly (+Z, with articulated valve_pivot)
  const spigotBaseZ = evalBarrelRadius(0.145 / L.barrelH);
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042, 0.022], [-0.022, 0.042], [0.022, 0.042], [0.042, 0.022],
      [0.042, -0.022], [0.022, -0.042], [-0.022, -0.042], [-0.042, -0.022]],
    0.024, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const flangeMesh = markNamedPart(makeMesh('spigot_flange', flangeGeo, matBrass));
  flaquePos(flangeMesh, 0, L.spigotY, spigotBaseZ + 0.002);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const spoutCurve = makeTaperedTube(
    [[0, 0, -0.015], [0, 0, 0.085], [0, -0.014, 0.132], [0, -0.056, 0.146]],
    [0.022, 0.019, 0.016, 0.014],
    14, 12
  );
  const spoutMesh = markNamedPart(makeMesh('spigot_nozzle', spoutCurve, matBrass));
  spoutMesh.position.set(0, L.spigotY, spigotBaseZ + 0.008);
  animGroup.add(spoutMesh);
  spoutCurve.dispose();

  const valveCollarGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.022, 0.024], [0.014, 0.032], [0, 0.032]
  ], 12);
  const valveCollar = makeMesh('spigot_valve_collar', valveCollarGeo, matBrass);
  valveCollar.position.set(0, L.spigotY + 0.016, spigotBaseZ + 0.088);
  animGroup.add(valveCollar);
  valveCollarGeo.dispose();

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0, L.spigotY + 0.048, spigotBaseZ + 0.088], {
    role: 'spigot_valve',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 90] },
    defaultOpenRatio: openAmount > 0.5 ? 0.5 : 0
  }));
  const valveOffset = makeOffsetGroup(valvePivot, 'valve_turn_offset', { rot: [0, openAmount > 0.5 ? 0.78 : 0, 0] });
  const valveStem = makeMesh('spigot_valve_stem', new THREE.CylinderGeometry(0.009, 0.011, 0.024, 8), matIron);
  valveStem.position.set(0, 0.008, 0);
  valveOffset.add(valveStem);
  const valveHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.018, 0.022, 0.006, 1, 2.8));
  const valveHandle = makeMesh('spigot_valve_handle', valveHandleGeo, matValveGrip);
  valveHandle.position.set(0, 0.022, 0);
  valveOffset.add(valveHandle);
  valveHandleGeo.dispose();

  // 6. Left-Side Water-Level Sight Gauge Tube (-X flank)
  const gaugeBotY = L.standH + L.barrelH * 0.22;
  const gaugeTopY = L.standH + L.barrelH * 0.78;
  const gaugeX = -(L.rBelly + 0.034);
  const rAtBot = evalBarrelRadius(0.22);
  const rAtTop = evalBarrelRadius(0.78);
  makeStrutBetween('sight_elbow_bot', [-rAtBot + 0.015, gaugeBotY, 0], [gaugeX, gaugeBotY, 0], 0.016, matBrass, { parent: animGroup });
  makeStrutBetween('sight_elbow_top', [-rAtTop + 0.015, gaugeTopY, 0], [gaugeX, gaugeTopY, 0], 0.016, matBrass, { parent: animGroup });

  const gaugeLen = gaugeTopY - gaugeBotY;
  const sightGlassGeo = new THREE.CylinderGeometry(0.016, 0.016, gaugeLen, 12);
  const sightGlass = markNamedPart(makeMesh('sight_gauge_glass', sightGlassGeo, matGlass, false));
  sightGlass.position.set(gaugeX, (gaugeBotY + gaugeTopY) * 0.5, 0);
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  const fillH = Math.max(0.08, L.waterY - gaugeBotY);
  const sightWaterGeo = new THREE.CylinderGeometry(0.011, 0.011, fillH, 10);
  const sightWater = makeMesh('sight_gauge_water', sightWaterGeo, matWater, false);
  sightWater.position.set(gaugeX, gaugeBotY + fillH * 0.5, 0);
  animGroup.add(sightWater);
  sightWaterGeo.dispose();

  const sightBead = makeMesh('sight_gauge_beacon', new THREE.SphereGeometry(0.013, 10, 8), matBeacon, false);
  sightBead.position.set(gaugeX, gaugeBotY + fillH, 0);
  animGroup.add(sightBead);

  // 7. Rear Overflow Drain Elbow & Hose Hook (-Z / -X for back_34 richness)
  const overflowY = L.standH + L.barrelH * 0.80;
  const rOverflow = evalBarrelRadius(0.80);
  const overflowGeo = makeTaperedTube(
    [[-0.08, 0, -rOverflow + 0.018], [-0.11, 0, -rOverflow - 0.048], [-0.12, -0.055, -rOverflow - 0.068]],
    [0.019, 0.017, 0.015],
    10, 10
  );
  const overflowSpout = markNamedPart(makeMesh('rear_overflow_elbow', overflowGeo, matBrass));
  overflowSpout.position.set(0, overflowY, 0);
  animGroup.add(overflowSpout);
  overflowGeo.dispose();

  // 8. Optional Right-Side Gutter Downspout Diverter (+X flank, Hero Asymmetry)
  if (L.hasGutterDiverter) {
    const pipeBotY = 0.04;
    const pipeTopY = L.standH + L.barrelH + 0.14;
    const pipeH = pipeTopY - pipeBotY;
    const pipeGeo = makeLatheProfile([
      [0, 0], [L.rPipe * 1.12, 0], [L.rPipe * 1.12, 0.032], [L.rPipe, 0.042],
      [L.rPipe, pipeH - 0.048], [L.rPipe * 1.24, pipeH - 0.012], [L.rPipe * 1.24, pipeH],
      [L.rPipe * 0.86, pipeH], [L.rPipe * 0.86, pipeH - 0.045], [0, pipeH - 0.045]
    ], 16);
    const downspoutMesh = markNamedPart(makeMesh('gutter_downspout_pipe', pipeGeo, matPipe));
    downspoutMesh.position.set(L.pipeX, pipeBotY, -0.04);
    animGroup.add(downspoutMesh);
    pipeGeo.dispose();

    const pipeFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.044, 0.11, 0.008, 1, 2.6));
    const pipeFoot = makeMesh('gutter_pipe_base', pipeFootGeo, matStone);
    pipeFoot.position.set(L.pipeX, 0.022, -0.04);
    animGroup.add(pipeFoot);
    pipeFootGeo.dispose();

    const inletY = L.standH + L.barrelH - 0.085;
    const diverterGeo = makeTaperedTube(
      [[L.pipeX, inletY + 0.085, -0.04], [L.pipeX - 0.065, inletY + 0.035, -0.02], [evalBarrelRadius(0.88) - 0.02, inletY, 0]],
      [0.032, 0.028, 0.025],
      12, 12
    );
    const diverterChute = markNamedPart(makeMesh('gutter_diverter_chute', diverterGeo, matPipe));
    animGroup.add(diverterChute);
    diverterGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.042, 0], [0.042, 0.024], [0.032, 0.030], [0, 0.030]
    ], 14));
    const inletCollar = makeMesh('gutter_inlet_collar', collarGeo, matIron);
    inletCollar.rotation.z = -Math.PI * 0.5;
    inletCollar.position.set(evalBarrelRadius(0.88) - 0.006, inletY, 0);
    animGroup.add(inletCollar);
    collarGeo.dispose();

    for (const [bIdx, by] of [[1, L.standH + L.barrelH * 0.28], [2, L.standH + L.barrelH * 0.68]]) {
      const rAtBracket = evalBarrelRadius((by - L.standH) / L.barrelH);
      makeStrutBetween(
        `gutter_clamp_strut_${bIdx}`,
        [rAtBracket - 0.012, by, -0.02],
        [L.pipeX, by, -0.04],
        0.012,
        matIron,
        { parent: animGroup }
      );
      const clampRing = makeMesh(`gutter_clamp_ring_${bIdx}`, new THREE.TorusGeometry(L.rPipe + 0.006, 0.009, 8, 16), matIron);
      clampRing.rotation.x = Math.PI * 0.5;
      clampRing.position.set(L.pipeX, by, -0.04);
      animGroup.add(clampRing);
    }
  }

  // 9. Rear Strap Hinges + Hinged Top Rain-Screen Lid (lid_pivot -> lid_open_offset)
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.13, 0.018, 0.005, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.056, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const hx = sx * 0.115;
    const strap = makeMesh(`rear_hinge_strap_${sx > 0 ? 'l' : 'r'}`, rearStrapGeo, matIron);
    strap.position.set(hx, L.lidHingeY - 0.068, L.lidHingeZ - 0.006);
    animGroup.add(strap);

    const knuckle = makeMesh(`rear_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass);
    knuckle.position.set(hx, L.lidHingeY + 0.006, L.lidHingeZ - 0.004);
    animGroup.add(knuckle);
  }
  rearStrapGeo.dispose();
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const rLidOuter = L.rTop + 0.018;
  const rScreen = L.rTop - 0.068;
  const lidRimGeo = makeLatheProfile([
    [0, 0.006],
    [rScreen, 0.006],
    [rScreen, 0.002],
    [rLidOuter - 0.006, 0.002],
    [rLidOuter, 0.012],
    [rLidOuter, L.lidThick - 0.008],
    [rLidOuter - 0.012, L.lidThick],
    [rScreen + 0.010, L.lidThick],
    [rScreen, L.lidThick - 0.012],
    [rScreen, 0.022],
    [0, 0.022]
  ], segR);
  const lidMesh = markNamedPart(makeMesh('barrel_lid_rim', lidRimGeo, matStave));
  lidMesh.position.set(0, 0, L.rTop);
  lidOffset.add(lidMesh);
  lidRimGeo.dispose();

  const screenDiscGeo = makeLatheProfile([
    [0, 0], [rScreen + 0.004, 0], [rScreen + 0.004, 0.012], [0, 0.012]
  ], segR);
  const screenDisc = makeMesh('lid_leaf_screen', screenDiscGeo, matIron);
  screenDisc.position.set(0, 0.022, L.rTop);
  lidOffset.add(screenDisc);
  screenDiscGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_lid_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8954A';
    ctx2d.lineWidth = 4;
    for (let i = 16; i < w; i += 18) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i, h);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(0, i);
      ctx2d.lineTo(w, i);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });
  mountSurfaceDecal('lid_screen_mesh_decal', screenDisc, matScreenDecal, [rScreen * 1.82, rScreen * 1.82], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004,
    parent: lidOffset
  });

  // Lid cross-bars + front lift handle + solar status beacon
  const lidBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(rScreen * 1.96, 0.014, 0.020, 0.004, 1, 2.8));
  const lidBarX = makeMesh('lid_brace_x', lidBarGeo, matBrass);
  lidBarX.position.set(0, L.lidThick - 0.002, L.rTop);
  lidOffset.add(lidBarX);
  const lidBarZ = makeMesh('lid_brace_z', lidBarGeo, matBrass);
  lidBarZ.rotation.y = Math.PI * 0.5;
  lidBarZ.position.set(0, L.lidThick + 0.006, L.rTop);
  lidOffset.add(lidBarZ);
  lidBarGeo.dispose();

  const handleGeo = makeTaperedTube(
    [[-0.055, 0, 0], [-0.048, 0.036, 0], [0.048, 0.036, 0], [0.055, 0, 0]],
    0.010, 12, 10
  );
  const lidHandle = markNamedPart(makeMesh('lid_lift_handle', handleGeo, matIron));
  lidHandle.position.set(0, L.lidThick - 0.004, L.rTop * 1.84);
  lidOffset.add(lidHandle);
  handleGeo.dispose();

  const beaconBezelGeo = makeLatheProfile([
    [0, 0], [0.026, 0], [0.024, 0.016], [0.018, 0.020], [0, 0.020]
  ], 12);
  const beaconBezel = makeMesh('lid_solar_bezel', beaconBezelGeo, matBrass);
  beaconBezel.position.set(-0.165, L.lidThick - 0.004, L.rTop * 1.56);
  lidOffset.add(beaconBezel);
  beaconBezelGeo.dispose();

  const beaconLens = makeMesh('lid_solar_beacon', new THREE.SphereGeometry(0.015, 10, 8), matBeacon, false);
  beaconLens.position.set(-0.165, L.lidThick + 0.014, L.rTop * 1.56);
  lidOffset.add(beaconLens);

  // 10. Strongly-Bound Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.02, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.014, L.rTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, 0.036, L.rBottom + 0.145], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_inlet', animGroup, [L.pipeX, L.standH + L.barrelH + 0.14, -0.04], [0, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrel_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  function flaquePos(node, x, y, z) {
    node.position.set(x, y, z);
  }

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