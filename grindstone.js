// Asset: grindstone | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blacksmith sharpening grindstone with rotary stone wheel, timber A-frame, water trough & workshop lantern.

export const meta = {
  id: 'grindstone',
  name: 'Blacksmith Grindstone',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'rotary_mechanism', 'customizable_colorway'],
  sceneTags: ['crafting', 'blacksmith', 'grindstone', 'workshop', 'medieval', 'forge', 'sharpening'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front tool rest contact point for positioning blades or tools being sharpened',
    slot_2: 'Rear rail utility perch for small workshop props or oil flasks',
    vfx_origin: 'Front wheel rim grinding point for sharpening spark emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hearth_oak',
      options: ['hearth_oak', 'iron_forge', 'dwarven_runic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.46,
      step: 0.02
    },
    hasWaterTrough: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasToolRestAndLantern: {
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
      label: 'Hearth Oak Grindstone',
      values: {
        colorway: 'hearth_oak',
        accentColor: '',
        wheelRadius: 0.36,
        hasWaterTrough: true,
        hasToolRestAndLantern: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Field Stone',
      values: {
        colorway: 'iron_forge',
        accentColor: '',
        wheelRadius: 0.26,
        hasWaterTrough: false,
        hasToolRestAndLantern: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Master Dwarven Wheel',
      values: {
        colorway: 'dwarven_runic',
        accentColor: '#FF9E2C',
        wheelRadius: 0.46,
        hasWaterTrough: true,
        hasToolRestAndLantern: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Forge Shift',
      values: {
        colorway: 'iron_forge',
        accentColor: '#FF9E2C',
        wheelRadius: 0.38,
        hasWaterTrough: true,
        hasToolRestAndLantern: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Dry Shop Trestle',
      values: {
        colorway: 'dwarven_runic',
        accentColor: '#00E5FF',
        wheelRadius: 0.34,
        hasWaterTrough: false,
        hasToolRestAndLantern: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'blacksmith_anvil',
    'forging_hammer',
    'quench_water_barrel',
    'weapon_rack_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hearth_oak', 'iron_forge', 'dwarven_runic'], 'hearth_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.26, 0.46, 0.36);
  const hasWaterTrough = options.hasWaterTrough !== undefined ? Boolean(options.hasWaterTrough) : true;
  const hasToolRestAndLantern = options.hasToolRestAndLantern !== undefined ? Boolean(options.hasToolRestAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, hasWaterTrough, hasToolRestAndLantern, nightMode, scale: scaleVal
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
    hearth_oak:    { wood: '#8D5B34', woodDark: '#633C20', stone: '#9B9486', iron: '#3A414A', brass: '#D4A24C', water: '#58A8C8', glow: '#FF9E2C' },
    iron_forge:    { wood: '#5A4638', woodDark: '#3D2E25', stone: '#7C828C', iron: '#2D333B', brass: '#B89054', water: '#4C8FA8', glow: '#FF7B29' },
    dwarven_runic: { wood: '#6E3E26', woodDark: '#4B2818', stone: '#8B878F', iron: '#363C4A', brass: '#E2B352', water: '#4FA2BA', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hearth_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = wheelRadius * S;
  const wheelThick = (0.125 + wheelRadius * 0.14) * S;
  const halfSpanX = wheelThick * 0.5 + 0.082 * S;
  const axleY = rWheel + 0.42 * S;
  const beamW = 0.070 * S;
  const beamH = 0.082 * S;
  const topBeamY = axleY - 0.036 * S - beamH * 0.5;
  const legTopHalfX = halfSpanX + beamW * 0.5;
  const legBaseHalfX = legTopHalfX + 0.095 * S;
  const legTopHalfZ = rWheel * 0.48 + 0.075 * S;
  const legBaseHalfZ = rWheel * 0.86 + 0.195 * S;
  const railFrontZ = legTopHalfZ + 0.19 * S;
  const railRearZ = -(legTopHalfZ + 0.14 * S);
  const railLen = railFrontZ - railRearZ;
  const railCenterZ = (railFrontZ + railRearZ) * 0.5;
  const footH = 0.040 * S;
  const stretcherY = 0.185 * S;
  const crossY = 0.235 * S;
  const rAxle = 0.024 * S;
  const rHub = Math.min(rWheel * 0.34, 0.135 * S);
  const crankArmLen = Math.min(rWheel * 0.52, 0.185 * S);
  const troughW = halfSpanX * 1.82;
  const troughH = 0.155 * S;
  const troughD = rWheel * 1.48;
  const troughCenterY = axleY - rWheel - troughH * 0.34;
  const rBucket = 0.125 * S;
  const bucketH = 0.255 * S;

  const L = strictLayout({
    S, rWheel, wheelThick, halfSpanX, axleY, beamW, beamH, topBeamY,
    legTopHalfX, legBaseHalfX, legTopHalfZ, legBaseHalfZ,
    railFrontZ, railRearZ, railLen, railCenterZ,
    footH, stretcherY, crossY, rAxle, rHub, crankArmLen,
    troughW, troughH, troughD, troughCenterY, rBucket, bucketH
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_trestle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: weatherVal
  });
  const matWoodDark = makeMat('mat_trestle_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: weatherVal
  });
  const matStone = makeMat('mat_stone_wheel', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoAxis: 'radial_y', weathering: weatherVal
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWater = makeMat('mat_water_glass', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.74, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hearth_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_trestle_wood) matByName.mat_trestle_wood.color.set(p.wood);
    if (matByName.mat_trestle_wood_dark) matByName.mat_trestle_wood_dark.color.set(p.woodDark);
    if (matByName.mat_stone_wheel) matByName.mat_stone_wheel.color.set(p.stone);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_water_glass) matByName.mat_water_glass.color.set(p.water);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  // 1. Primary Timber A-Frame Trestle
  const railGeo = makeRoundedBox(L.beamW, L.beamH, L.railLen, 0.012 * S, 2, smoothVal);
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.footH, 0.115 * S, 0.012 * S, 2, 2.6));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.016 * S, L.beamH + 0.016 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`trestle_rail_${sideTag}`, railGeo, matWood));
    rail.position.set(sx * L.legTopHalfX, L.topBeamY, L.railCenterZ);
    animGroup.add(rail);

    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'f' : 'b';
      const footX = sx * L.legBaseHalfX;
      const footZ = sz * L.legBaseHalfZ;
      const topX = sx * L.legTopHalfX;
      const topZ = sz * L.legTopHalfZ;

      const foot = makeMesh(`trestle_foot_${sideTag}_${endTag}`, footGeo, matIron);
      foot.position.set(footX, L.footH * 0.5, footZ);
      animGroup.add(foot);

      const leg = markNamedPart(makeStrutBetween(
        `trestle_leg_${sideTag}_${endTag}`,
        [footX, L.footH * 0.72, footZ],
        [topX, L.topBeamY, topZ],
        [0.044 * S, 0.036 * S],
        matWood,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      ));
      leg.rotation.y += (rand() - 0.5) * 0.03;

      const bracket = makeMesh(`rail_bracket_${sideTag}_${endTag}`, bracketGeo, matIron);
      bracket.position.set(topX, L.topBeamY, topZ);
      animGroup.add(bracket);

      const rivet = makeMesh(`rail_rivet_${sideTag}_${endTag}`, rivetGeo, matBrass);
      rivet.position.set(topX + sx * (L.beamW * 0.5 + 0.011 * S), L.topBeamY, topZ);
      animGroup.add(rivet);
    }

    const tStretch = (L.stretcherY - L.footH * 0.72) / (L.topBeamY - L.footH * 0.72);
    const stretchX = sx * (L.legBaseHalfX + (L.legTopHalfX - L.legBaseHalfX) * tStretch);
    const stretchZ = L.legBaseHalfZ + (L.legTopHalfZ - L.legBaseHalfZ) * tStretch;

    makeStrutBetween(
      `side_stretcher_${sideTag}`,
      [stretchX, L.stretcherY, -stretchZ],
      [stretchX, L.stretcherY, stretchZ],
      [0.030 * S, 0.030 * S],
      matWoodDark,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );

    makeStrutBetween(
      `knee_brace_${sideTag}`,
      [stretchX, L.stretcherY + 0.015 * S, 0],
      [sx * L.legTopHalfX, L.topBeamY - L.beamH * 0.35, L.legTopHalfZ * 0.75],
      [0.020 * S, 0.020 * S],
      matIron,
      { embed: 0.020 * S, radialSeg: 6, parent: animGroup }
    );
  }
  railGeo.dispose();
  footGeo.dispose();
  bracketGeo.dispose();

  const tCross = (L.crossY - L.footH * 0.72) / (L.topBeamY - L.footH * 0.72);
  const crossHalfX = L.legBaseHalfX + (L.legTopHalfX - L.legBaseHalfX) * tCross;
  const crossHalfZ = L.legBaseHalfZ + (L.legTopHalfZ - L.legBaseHalfZ) * tCross;
  const crossGeo = makeRoundedBox(crossHalfX * 2 + 0.04 * S, 0.068 * S, 0.064 * S, 0.010 * S, 2, smoothVal);
  const frontCross = markNamedPart(makeMesh('trestle_cross_front', crossGeo, matWoodDark));
  frontCross.position.set(0, L.crossY, crossHalfZ);
  animGroup.add(frontCross);
  const rearCross = markNamedPart(makeMesh('trestle_cross_rear', crossGeo, matWoodDark));
  rearCross.position.set(0, L.crossY, -crossHalfZ);
  animGroup.add(rearCross);
  crossGeo.dispose();

  // Front Guild Maker's Plaque Decal on Front Crossbeam
  const matPlaque = makeCanvasDecal('mat_guild_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B231E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C47A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORGE GUILD', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('guild_front_plaque', frontCross, matPlaque, [0.22 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Forged Iron Pillow-Block Axle Bearings
  const bearingBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.014 * S, 0.042 * S, 0.145 * S, 0.008 * S, 1, 2.8));
  const bearingCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.064 * S, 0],
      [0.064 * S, 0],
      [0.052 * S, 0.044 * S],
      [0.024 * S, 0.064 * S],
      [-0.024 * S, 0.064 * S],
      [-0.052 * S, 0.044 * S]
    ],
    L.beamW * 0.88, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.022 * S, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bBase = markNamedPart(makeMesh(`pillow_block_base_${tag}`, bearingBaseGeo, matIron));
    bBase.position.set(sx * L.legTopHalfX, L.topBeamY + L.beamH * 0.5 + 0.014 * S, 0);
    animGroup.add(bBase);

    const bCap = markNamedPart(makeMesh(`pillow_block_cap_${tag}`, bearingCapGeo, matIron));
    bCap.position.set(sx * L.legTopHalfX, L.axleY - 0.012 * S, 0);
    animGroup.add(bCap);

    for (const bz of [-0.048 * S, 0.048 * S]) {
      const bolt = makeMesh(`bearing_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * L.legTopHalfX, L.axleY + 0.026 * S, bz);
      animGroup.add(bolt);
    }
  }
  bearingBaseGeo.dispose();
  bearingCapGeo.dispose();
  boltGeo.dispose();

  // 2. Rotary Mechanism: Grindstone Wheel, Hub Flanges, Axle & Hand Crank
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
    role: 'grindstone_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 42, spinAxis: 'x' }
  }));

  const halfT = L.wheelThick * 0.5;
  const bevelW = 0.018 * S;
  const wheelProfile = [
    [0, -halfT],
    [L.rHub * 1.15, -halfT],
    [L.rHub * 1.25, -halfT + 0.010 * S],
    [L.rWheel * 0.84, -halfT + 0.012 * S],
    [L.rWheel * 0.90, -halfT],
    [L.rWheel - bevelW, -halfT],
    [L.rWheel, -halfT + bevelW],
    [L.rWheel * 0.994, -halfT * 0.35],
    [L.rWheel, 0],
    [L.rWheel * 0.994, halfT * 0.35],
    [L.rWheel, halfT - bevelW],
    [L.rWheel - bevelW, halfT],
    [L.rWheel * 0.90, halfT],
    [L.rWheel * 0.84, halfT - 0.012 * S],
    [L.rHub * 1.25, halfT - 0.010 * S],
    [L.rHub * 1.15, halfT],
    [0, halfT]
  ];
  const wheelGeo = makeLatheProfile(wheelProfile, lodSeg(28, 16), null, 34);
  const wheelMesh = markNamedPart(makeMesh('grindstone_wheel', wheelGeo, matStone));
  wheelMesh.rotation.z = -Math.PI * 0.5;
  rotorPivot.add(wheelMesh);
  wheelGeo.dispose();

  const flangeProfile = [
    [0, 0],
    [L.rHub, 0],
    [L.rHub, 0.014 * S],
    [L.rHub * 0.72, 0.022 * S],
    [L.rAxle * 1.65, 0.026 * S],
    [L.rAxle * 1.55, 0.040 * S],
    [0, 0.040 * S]
  ];
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile(flangeProfile, lodSeg(16, 10), null, 32));
  const runeRingGeo = new THREE.TorusGeometry(L.rHub * 0.84, 0.0055 * S, 8, lodSeg(20, 12));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const flange = markNamedPart(makeMesh(`wheel_hub_flange_${tag}`, flangeGeo, matIron));
    flange.position.set(sx * (halfT - 0.004 * S), 0, 0);
    flange.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    rotorPivot.add(flange);

    for (let bi = 0; bi < 6; bi++) {
      const ang = (bi / 6) * Math.PI * 2;
      const bBolt = makeMesh(`hub_rivet_${tag}_${bi + 1}`, rivetGeo, matBrass);
      bBolt.position.set(
        sx * (halfT + 0.016 * S),
        Math.cos(ang) * L.rHub * 0.72,
        Math.sin(ang) * L.rHub * 0.72
      );
      rotorPivot.add(bBolt);
    }

    if (colorway === 'dwarven_runic' || nightMode) {
      const rRing = makeMesh(`hub_rune_ring_${tag}`, runeRingGeo, matGlow, false);
      rRing.rotation.y = Math.PI * 0.5;
      rRing.position.set(sx * (halfT + 0.015 * S), 0, 0);
      rotorPivot.add(rRing);
    }
  }
  flangeGeo.dispose();
  runeRingGeo.dispose();
  rivetGeo.dispose();

  const axleLeftX = L.legTopHalfX + 0.088 * S;
  const axleRightX = -(L.legTopHalfX + 0.068 * S);
  const axleGeo = makeLatheProfile([
    [0, axleRightX],
    [L.rAxle * 1.18, axleRightX],
    [L.rAxle * 1.18, axleRightX + 0.022 * S],
    [L.rAxle, axleRightX + 0.024 * S],
    [L.rAxle, axleLeftX - 0.016 * S],
    [L.rAxle * 1.15, axleLeftX - 0.014 * S],
    [L.rAxle * 1.15, axleLeftX],
    [0, axleLeftX]
  ], lodSeg(14, 10), null, 35);
  const axleMesh = markNamedPart(makeMesh('grindstone_axle', axleGeo, matIron));
  axleMesh.rotation.z = -Math.PI * 0.5;
  rotorPivot.add(axleMesh);
  axleGeo.dispose();

  // Hand Crank Arm & Turned Wood Grip on +X end of Axle
  const crankX = axleLeftX - 0.012 * S;
  const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.024 * S, 0.026 * S],
      [0.024 * S, 0.026 * S],
      [0.019 * S, -L.crankArmLen - 0.018 * S],
      [-0.019 * S, -L.crankArmLen - 0.018 * S]
    ],
    0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const crankArm = markNamedPart(makeMesh('hand_crank_arm', crankArmGeo, matIron));
  crankArm.position.set(crankX, 0, 0);
  rotorPivot.add(crankArm);
  crankArmGeo.dispose();

  const gripLen = 0.135 * S;
  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.022 * S, gripLen * 0.25],
    [0.024 * S, gripLen * 0.55],
    [0.019 * S, gripLen * 0.88],
    [0.013 * S, gripLen],
    [0, gripLen]
  ], lodSeg(14, 10), null, 35);
  const crankGrip = markNamedPart(makeMesh('hand_crank_grip', gripGeo, matWoodDark));
  crankGrip.rotation.z = -Math.PI * 0.5;
  crankGrip.position.set(crankX + 0.008 * S, -L.crankArmLen, 0);
  rotorPivot.add(crankGrip);
  gripGeo.dispose();

  const ferruleGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.018 * S, 10);
  const ferrule = makeMesh('hand_crank_ferrule', ferruleGeo, matBrass);
  ferrule.rotation.z = -Math.PI * 0.5;
  ferrule.position.set(crankX + 0.016 * S, -L.crankArmLen, 0);
  rotorPivot.add(ferrule);
  ferruleGeo.dispose();

  // 3. Structure Option A: Suspended Water Trough + Side Quench Bucket
  if (hasWaterTrough) {
    const troughGeo = makeRecessedPanel(
      L.troughW, L.troughH, L.troughD, 0.026 * S, L.troughH * 0.72, 0.010 * S, { upAxis: '+y' }
    );
    const troughMesh = markNamedPart(makeMesh('water_trough', troughGeo, matWoodDark));
    troughMesh.position.set(0, L.troughCenterY, 0);
    animGroup.add(troughMesh);
    troughGeo.dispose();

    const waterGeo = makeRoundedBox(
      L.troughW - 0.060 * S, 0.018 * S, L.troughD - 0.060 * S, 0.004 * S, 1, 2.2
    );
    const waterMesh = makeMesh('trough_water_surface', waterGeo, matWater, false);
    waterMesh.position.set(0, L.troughCenterY + L.troughH * 0.16, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `trough_hanger_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * (L.troughW * 0.5 - 0.010 * S), L.troughCenterY + L.troughH * 0.35, sz * L.troughD * 0.36],
          [sx * L.legTopHalfX, L.topBeamY, sz * L.troughD * 0.36],
          [0.011 * S, 0.011 * S],
          matIron,
          { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }

    // Asymmetric Side Quench Bucket (Sum-of-Radii Spaced Outside Right-Rear Leg)
    const bucketX = -(L.legBaseHalfX + L.rBucket + 0.055 * S);
    const bucketZ = -L.legBaseHalfZ * 0.42;
    const bucketGeo = makeLatheProfile([
      [0, 0],
      [L.rBucket * 0.78, 0],
      [L.rBucket, L.bucketH],
      [L.rBucket * 0.88, L.bucketH],
      [L.rBucket * 0.74, 0.032 * S],
      [0, 0.032 * S]
    ], lodSeg(16, 12), null, 34);
    const bucketMesh = markNamedPart(makeMesh('quench_bucket', bucketGeo, matWood));
    bucketMesh.position.set(bucketX, 0, bucketZ);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    const hoopBot = makeMesh('bucket_hoop_bot', new THREE.TorusGeometry(L.rBucket * 0.85, 0.008 * S, 6, 16), matIron);
    hoopBot.rotation.x = Math.PI * 0.5;
    hoopBot.position.set(bucketX, L.bucketH * 0.28, bucketZ);
    animGroup.add(hoopBot);

    const hoopTop = makeMesh('bucket_hoop_top', new THREE.TorusGeometry(L.rBucket * 0.96, 0.008 * S, 6, 16), matIron);
    hoopTop.rotation.x = Math.PI * 0.5;
    hoopTop.position.set(bucketX, L.bucketH * 0.78, bucketZ);
    animGroup.add(hoopTop);

    const bucketWaterGeo = makeLatheProfile([
      [0, 0],
      [L.rBucket * 0.84, 0],
      [L.rBucket * 0.84, 0.016 * S],
      [0, 0.016 * S]
    ], 14, null, 35);
    const bucketWater = makeMesh('bucket_water_fill', bucketWaterGeo, matWater, false);
    bucketWater.position.set(bucketX, L.bucketH * 0.74, bucketZ);
    animGroup.add(bucketWater);
    bucketWaterGeo.dispose();
  }

  // 4. Structure Option B: Front Forged Tool Rest + Rear-Left Workshop Lantern
  if (hasToolRestAndLantern) {
    const restZ = L.rWheel + 0.068 * S;
    const restY = L.axleY - 0.025 * S;
    const restPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfSpanX * 1.72, 0.022 * S, 0.088 * S, 0.006 * S, 1, 2.8));
    const restPlate = markNamedPart(makeMesh('tool_rest_plate', restPlateGeo, matIron));
    restPlate.position.set(0, restY, restZ);
    restPlate.rotation.x = 0.16;
    animGroup.add(restPlate);
    restPlateGeo.dispose();

    const knobGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.026 * S, 8);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `tool_rest_arm_${tag}`,
        [sx * L.legTopHalfX, L.topBeamY + L.beamH * 0.35, L.railFrontZ - 0.035 * S],
        [sx * (L.halfSpanX * 0.78), restY - 0.008 * S, restZ],
        [0.014 * S, 0.012 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
      );
      const thumbKnob = makeMesh(`tool_rest_knob_${tag}`, knobGeo, matBrass);
      thumbKnob.rotation.z = Math.PI * 0.5;
      thumbKnob.position.set(sx * (L.legTopHalfX + L.beamW * 0.5 + 0.012 * S), L.topBeamY + 0.010 * S, L.railFrontZ - 0.035 * S);
      animGroup.add(thumbKnob);
    }
    knobGeo.dispose();

    // Rear-Left Hanging Blacksmith Lantern Post
    const postBaseX = L.legTopHalfX;
    const postBaseY = L.topBeamY + L.beamH * 0.35;
    const postBaseZ = L.railRearZ + 0.045 * S;
    const hookTipX = postBaseX + 0.115 * S;
    const hookTipY = L.axleY + L.rWheel + 0.18 * S;
    const hookTipZ = postBaseZ + 0.16 * S;

    const postGeo = makeTaperedTube([
      [postBaseX, postBaseY - 0.02 * S, postBaseZ],
      [postBaseX, postBaseY + 0.32 * S, postBaseZ - 0.02 * S],
      [postBaseX + 0.045 * S, hookTipY + 0.065 * S, postBaseZ + 0.05 * S],
      [hookTipX, hookTipY + 0.028 * S, hookTipZ],
      [hookTipX, hookTipY - 0.012 * S, hookTipZ]
    ], [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S, 0.009 * S], 18, 8);
    const lanternPost = markNamedPart(makeMesh('lantern_hanger_post', postGeo, matIron));
    animGroup.add(lanternPost);
    postGeo.dispose();

    const lanternY = hookTipY - 0.125 * S;
    makeStrutBetween(
      'lantern_chain_link',
      [hookTipX, hookTipY - 0.006 * S, hookTipZ],
      [hookTipX, lanternY + 0.072 * S, hookTipZ],
      [0.006 * S, 0.006 * S],
      matBrass,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );

    const rLantern = 0.068 * S;
    const capGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 1.15, 0],
      [rLantern * 0.92, 0.032 * S],
      [rLantern * 0.32, 0.064 * S],
      [0, 0.074 * S]
    ], 6, null, 25);
    const lanternCap = markNamedPart(makeMesh('workshop_lantern_cap', capGeo, matBrass));
    lanternCap.position.set(hookTipX, lanternY + 0.032 * S, hookTipZ);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const basePanGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.82, 0],
      [rLantern * 1.04, 0.024 * S],
      [0, 0.024 * S]
    ], 6, null, 25);
    const lanternBase = makeMesh('workshop_lantern_base', basePanGeo, matBrass);
    lanternBase.position.set(hookTipX, lanternY - 0.068 * S, hookTipZ);
    animGroup.add(lanternBase);
    basePanGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -0.044 * S],
      [rLantern * 0.72, -0.044 * S],
      [rLantern * 0.86, 0],
      [rLantern * 0.74, 0.044 * S],
      [0, 0.044 * S]
    ], 8, null, 35);
    const lanternGlass = makeMesh('workshop_lantern_glass', glassGeo, matWater, false);
    lanternGlass.position.set(hookTipX, lanternY - 0.006 * S, hookTipZ);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, -0.024 * S],
      [0.022 * S, -0.012 * S],
      [0.018 * S, 0.010 * S],
      [0, 0.032 * S]
    ], 8, null, 35);
    const lanternFlame = markNamedPart(makeMesh('workshop_lantern_flame', flameGeo, matGlow, false));
    lanternFlame.position.set(hookTipX, lanternY - 0.008 * S, hookTipZ);
    animGroup.add(lanternFlame);
    flameGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.axleY + 0.025 * S, L.rWheel + 0.065 * S], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool']
  });
  addSocket('slot_2', animGroup, [-L.legTopHalfX, L.topBeamY + L.beamH * 0.5, L.railRearZ + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_origin', animGroup, [0, L.axleY + 0.055 * S, L.rWheel + 0.015 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_grindstone_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_grindstone_wheel',
    type: 'box',
    parentNode: rotorPivot,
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