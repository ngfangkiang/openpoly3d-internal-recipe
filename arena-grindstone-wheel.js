// Asset: arena_grindstone_wheel | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Pivot: bottom-center (bottom-only)
// Hero spinning arena grindstone with timber A-frame, foot treadle, optional trough & weapon rack.

export const meta = {
  id: 'arena_grindstone_wheel',
  name: 'Arena Grindstone Wheel',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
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
  affordances: ['placeable_floor', 'rotary_crafting_station', 'weapon_sharpening', 'customizable_colorway'],
  sceneTags: ['arena', 'gladiator', 'grindstone', 'forge', 'crafting', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front tool rest ledge for positioning a melee blade or tool against the wheel',
    top_stack: 'Upper spark-guard crest mount for small props, oil flasks, or whetstones',
    vfx_emitter: 'Wheel-to-ledge contact point for grinding spark burst VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_oak',
      options: ['gladiator_oak', 'iron_forge', 'gilded_champion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.42,
      step: 0.02
    },
    hasWaterTrough: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWeaponRack: {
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
      label: 'Gladiator Armory Station',
      values: {
        colorway: 'gladiator_oak',
        accentColor: '',
        wheelRadius: 0.34,
        hasWaterTrough: true,
        hasWeaponRack: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Field Portable Grinder',
      values: {
        colorway: 'iron_forge',
        accentColor: '',
        wheelRadius: 0.28,
        hasWaterTrough: false,
        hasWeaponRack: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Champion Grand Wheel',
      values: {
        colorway: 'gilded_champion',
        accentColor: '',
        wheelRadius: 0.42,
        hasWaterTrough: true,
        hasWeaponRack: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Forge Ember Night Shift',
      values: {
        colorway: 'iron_forge',
        accentColor: '#FF9E2C',
        wheelRadius: 0.36,
        hasWaterTrough: true,
        hasWeaponRack: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Dry Pit-Fighter Wheel',
      values: {
        colorway: 'gilded_champion',
        accentColor: '#FF3B6B',
        wheelRadius: 0.38,
        hasWaterTrough: false,
        hasWeaponRack: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'gladiator_anvil_station',
    'forge_quenching_barrel',
    'arena_wall_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeDiamondBlade, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_oak', 'iron_forge', 'gilded_champion'], 'gladiator_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.28, 0.42, 0.34);
  const hasWaterTrough = options.hasWaterTrough !== undefined ? Boolean(options.hasWaterTrough) : true;
  const hasWeaponRack = options.hasWeaponRack !== undefined ? Boolean(options.hasWeaponRack) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, hasWaterTrough, hasWeaponRack, nightMode, scale: scaleVal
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
    gladiator_oak: {
      wood: '#8F5E36',
      woodDark: '#633F22',
      stone: '#8C887E',
      iron: '#3C434D',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      leather: '#5A3A22',
      water: '#4EA6C2',
      ember: '#FF9E2C'
    },
    iron_forge: {
      wood: '#5C4A3B',
      woodDark: '#3E3228',
      stone: '#6D737C',
      iron: '#2E343D',
      brass: '#A8946C',
      steel: '#A6B4C2',
      leather: '#433126',
      water: '#3D89A6',
      ember: '#FF7B29'
    },
    gilded_champion: {
      wood: '#7A462B',
      woodDark: '#522C1A',
      stone: '#9C9484',
      iron: '#3A3E47',
      brass: '#E6B84C',
      steel: '#C7D3DF',
      leather: '#6B2F2B',
      water: '#56B8CF',
      ember: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rWheel = wheelRadius * S;
  const wheelThick = 0.14 * S;
  const skidW = 0.082 * S;
  const skidH = 0.066 * S;
  const frameHalfX = wheelThick * 0.5 + 0.155 * S;
  const skidLen = Math.max(0.78 * S, rWheel * 2.25 + 0.16 * S);
  const troughBotY = skidH * 0.65;
  const troughH = 0.18 * S;
  const troughTopY = troughBotY + troughH;
  const troughW = frameHalfX * 2 - skidW - 0.024 * S;
  const troughD = rWheel * 1.48;
  const axleY = Math.max(0.66 * S, troughTopY + rWheel - 0.045 * S);
  const saddleW = 0.095 * S;
  const saddleH = 0.088 * S;
  const saddleD = 0.24 * S;
  const saddleY = axleY - saddleH * 0.5 - 0.018 * S;
  const rHub = Math.min(0.115 * S, rWheel * 0.34);
  const rAxle = 0.024 * S;
  const crankX = frameHalfX + saddleW * 0.5 + 0.068 * S;
  const crankLen = Math.min(0.19 * S, rWheel * 0.56);
  const toolRestZ = rWheel + 0.056 * S;
  const toolRestY = axleY + rWheel * 0.12;
  const rGuard = rWheel + 0.040 * S;
  const guardW = wheelThick + 0.058 * S;
  const treadleX = crankX;
  const treadleHingeY = skidH * 0.68;
  const treadleHingeZ = -skidLen * 0.32;
  const treadleLen = skidLen * 0.68;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, rWheel, wheelThick, skidW, skidH, frameHalfX, skidLen,
    troughBotY, troughH, troughTopY, troughW, troughD,
    axleY, saddleW, saddleH, saddleD, saddleY,
    rHub, rAxle, crankX, crankLen, toolRestZ, toolRestY,
    rGuard, guardW, treadleX, treadleHingeY, treadleHingeZ, treadleLen, smooth,
    hasWaterTrough, hasWeaponRack
  });

  const matWood = makeMat('mat_grind_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_grind_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matStone = makeMat('mat_grind_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoAxis: 'radial_y', weathering: 'subtle'
  });
  const matIron = makeMat('mat_grind_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_grind_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_grind_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_grind_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather'
  });
  const matWater = makeMat('mat_grind_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
  });
  const matEmber = makeMat('mat_grind_ember', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_grind_wood) matByName.mat_grind_wood.color.set(p.wood);
    if (matByName.mat_grind_wood_dark) matByName.mat_grind_wood_dark.color.set(p.woodDark);
    if (matByName.mat_grind_stone) matByName.mat_grind_stone.color.set(p.stone);
    if (matByName.mat_grind_iron) matByName.mat_grind_iron.color.set(p.iron);
    if (matByName.mat_grind_brass) matByName.mat_grind_brass.color.set(p.brass);
    if (matByName.mat_grind_steel) matByName.mat_grind_steel.color.set(p.steel);
    if (matByName.mat_grind_leather) matByName.mat_grind_leather.color.set(p.leather);
    if (matByName.mat_grind_water) matByName.mat_grind_water.color.set(p.water);
    if (matByName.mat_grind_ember) {
      matByName.mat_grind_ember.color.set(eHex);
      setDayEmissive(matByName.mat_grind_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_grind_ember, eHex, 1.65);
    }
  });

  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidLen, 0.014 * S, { segments: 2, smoothness: L.smooth });
  const toeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.014 * S, L.skidH + 0.008 * S, 0.068 * S, 0.010 * S, { segments: 2, smoothness: 2.5 }));
  const saddleGeo = makeRoundedBox(L.saddleW, L.saddleH, L.saddleD, 0.014 * S, { segments: 2, smoothness: L.smooth, taper: 0.92 });
  const bearingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.062 * S, 0],
      [-0.062 * S, 0.022 * S],
      [-0.036 * S, 0.056 * S],
      [0.036 * S, 0.056 * S],
      [0.062 * S, 0.022 * S],
      [0.062 * S, 0]
    ],
    L.saddleW * 0.72, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xFrame = sx * L.frameHalfX;

    const skid = markNamedPart(makeMesh(`frame_skid_${tag}`, skidGeo, matWood));
    skid.position.set(xFrame, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`skid_toecap_${tag}_${sz > 0 ? 'f' : 'b'}`, toeCapGeo, matIron);
      cap.position.set(xFrame, L.skidH * 0.5 + 0.002 * S, sz * (L.skidLen * 0.5 - 0.030 * S));
      animGroup.add(cap);

      const legTopZ = sz * (L.saddleD * 0.30);
      const legBotZ = sz * (L.skidLen * 0.37);
      const leg = makeStrutBetween(
        `aframe_leg_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [xFrame, L.skidH * 0.72, legBotZ],
        [xFrame, L.saddleY, legTopZ],
        [0.034 * S, 0.030 * S],
        matWood,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
      leg.rotation.y += (rand() - 0.5) * 0.03;

      const gusset = makeMesh(`frame_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      gusset.position.set(xFrame + sx * (L.saddleW * 0.5 + 0.004 * S), L.saddleY + 0.012 * S, sz * (L.saddleD * 0.34));
      animGroup.add(gusset);
    }

    const sideBrace = makeStrutBetween(
      `aframe_mid_brace_${tag}`,
      [xFrame, L.axleY * 0.48, -L.skidLen * 0.24],
      [xFrame, L.axleY * 0.48, L.skidLen * 0.24],
      0.022 * S,
      matWoodDark,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
    sideBrace.position.y += 0;

    const saddle = markNamedPart(makeMesh(`bearing_saddle_${tag}`, saddleGeo, matWoodDark));
    saddle.position.set(xFrame, L.saddleY, 0);
    animGroup.add(saddle);

    const bearing = makeMesh(`bearing_block_${tag}`, bearingGeo, matIron);
    bearing.position.set(xFrame, L.saddleY + L.saddleH * 0.44, 0);
    animGroup.add(bearing);

    for (const bz of [-0.044 * S, 0.044 * S]) {
      const bolt = makeMesh(`bearing_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(xFrame, L.saddleY + L.saddleH * 0.44 + 0.024 * S, bz);
      animGroup.add(bolt);
    }
  }
  skidGeo.dispose(); toeCapGeo.dispose(); saddleGeo.dispose(); bearingGeo.dispose();

  const crossSpan = L.frameHalfX * 2 + L.skidW * 0.45;
  const crossBeamGeo = makeRoundedBox(crossSpan, 0.056 * S, 0.072 * S, 0.011 * S, { segments: 2, smoothness: L.smooth });
  const frontCross = markNamedPart(makeMesh('frame_cross_front', crossBeamGeo, matWoodDark));
  frontCross.position.set(0, L.skidH + 0.024 * S, L.skidLen * 0.36);
  animGroup.add(frontCross);

  const rearCross = markNamedPart(makeMesh('frame_cross_rear', crossBeamGeo, matWoodDark));
  rearCross.position.set(0, L.skidH + 0.024 * S, -L.skidLen * 0.36);
  animGroup.add(rearCross);
  crossBeamGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.072 * S, 0.018 * S, 0.006 * S, { segments: 2, smoothness: 2.5 }));
  const frontPlaque = markNamedPart(makeMesh('arena_front_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.skidH + 0.024 * S, L.skidLen * 0.36 + 0.040 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matArenaDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA FORGE', w * 0.5, h * 0.52, w - 48);
  }, { width: 512, height: 128, roughness: 0.32, metalness: 0.25 });

  mountSurfaceDecal('arena_plaque_label', frontPlaque, matArenaDecal, [0.21 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const restBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfX * 2 + 0.03 * S, 0.032 * S, 0.064 * S, 0.008 * S, { segments: 2, smoothness: 2.5 }));
  const toolRest = markNamedPart(makeMesh('tool_rest_bar', restBarGeo, matIron));
  toolRest.position.set(0, L.toolRestY, L.toolRestZ);
  toolRest.rotation.x = -0.18;
  animGroup.add(toolRest);
  restBarGeo.dispose();

  const restRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const restRune = makeMesh('tool_rest_rune', restRuneGeo, matEmber, false);
  restRune.position.set(0, L.toolRestY + 0.006 * S, L.toolRestZ + 0.034 * S);
  animGroup.add(restRune);
  restRuneGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `tool_rest_arm_${tag}`,
      [sx * L.frameHalfX, L.saddleY + 0.01 * S, L.saddleD * 0.34],
      [sx * L.frameHalfX, L.toolRestY - 0.006 * S, L.toolRestZ],
      0.015 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const guardSegs = lodSeg(14, 8);
  const guardPts = [];
  for (let i = 0; i <= guardSegs; i++) {
    const a = THREE.MathUtils.degToRad(102 + (i / guardSegs) * 84);
    guardPts.push([0, L.axleY + Math.sin(a) * L.rGuard, Math.cos(a) * L.rGuard]);
  }
  const guardGeo = makeTaperedTube(guardPts, L.guardW * 0.5, {
    tubularSeg: guardSegs, radialSeg: 8, profile: 'rect', aspect: 0.14, normalHint: [0, 1, 0], capEnds: true
  });
  const sparkGuard = markNamedPart(makeMesh('spark_guard_hood', guardGeo, matIron));
  animGroup.add(sparkGuard);
  guardGeo.dispose();

  const crestAngle = THREE.MathUtils.degToRad(146);
  const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.022 * S, 0.010 * S, { segments: 2, smoothness: 2.4 }));
  const rearBadge = markNamedPart(makeMesh('spark_guard_crest', rearBadgeGeo, matBrass));
  rearBadge.position.set(0, L.axleY + Math.sin(crestAngle) * (L.rGuard + 0.018 * S), Math.cos(crestAngle) * (L.rGuard + 0.018 * S));
  rearBadge.rotation.x = -(crestAngle - Math.PI * 0.5);
  animGroup.add(rearBadge);
  rearBadgeGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const stayAng = THREE.MathUtils.degToRad(156);
    makeStrutBetween(
      `spark_guard_stay_${tag}`,
      [sx * L.frameHalfX, L.saddleY + 0.012 * S, -L.saddleD * 0.32],
      [sx * (L.guardW * 0.42), L.axleY + Math.sin(stayAng) * L.rGuard, Math.cos(stayAng) * L.rGuard],
      0.013 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
    role: 'grindstone_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 36, spinAxis: 'x' }
  }));

  const hw = L.wheelThick * 0.5;
  const wheelProfile = [
    [0, -hw],
    [L.rHub * 0.92, -hw],
    [L.rHub * 1.04, -hw * 0.86],
    [L.rWheel * 0.78, -hw * 0.86],
    [L.rWheel * 0.86, -hw],
    [L.rWheel * 0.96, -hw],
    [L.rWheel, -hw * 0.82],
    [L.rWheel, hw * 0.82],
    [L.rWheel * 0.96, hw],
    [L.rWheel * 0.86, hw],
    [L.rWheel * 0.78, hw * 0.86],
    [L.rHub * 1.04, hw * 0.86],
    [L.rHub * 0.92, hw],
    [0, hw]
  ];
  const wheelGeo = makeLatheProfile(wheelProfile, lodSeg(28, 16), null, 35);
  const wheelMesh = markNamedPart(makeMesh('grindstone_wheel', wheelGeo, matStone));
  wheelMesh.rotation.z = -Math.PI * 0.5;
  rotorPivot.add(wheelMesh);
  wheelGeo.dispose();

  const flangeProfile = [
    [0, 0],
    [L.rHub, 0],
    [L.rHub, 0.018 * S],
    [L.rHub * 0.82, 0.028 * S],
    [L.rAxle * 1.65, 0.030 * S],
    [L.rAxle * 1.45, 0.046 * S],
    [0, 0.046 * S]
  ];
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile(flangeProfile, lodSeg(18, 12), null, 32));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const flange = makeMesh(`wheel_flange_${tag}`, flangeGeo, matIron);
    flange.position.set(sx * (hw - 0.008 * S), 0, 0);
    flange.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    rotorPivot.add(flange);

    for (let bi = 0; bi < 6; bi++) {
      const ang = (bi / 6) * Math.PI * 2;
      const bolt = makeMesh(`flange_bolt_${tag}_${bi + 1}`, rivetGeo, matBrass);
      bolt.position.set(
        sx * (hw + 0.022 * S),
        Math.cos(ang) * L.rHub * 0.68,
        Math.sin(ang) * L.rHub * 0.68
      );
      rotorPivot.add(bolt);
    }
  }
  flangeGeo.dispose();

  const axleSpan = L.crankX + L.frameHalfX + L.saddleW * 0.5 + 0.04 * S;
  const axleMidX = (L.crankX - (L.frameHalfX + L.saddleW * 0.5 + 0.04 * S)) * 0.5;
  const axleProfile = [
    [0, -axleSpan * 0.5],
    [L.rAxle, -axleSpan * 0.5],
    [L.rAxle, axleSpan * 0.5],
    [0, axleSpan * 0.5]
  ];
  const axleGeo = makeLatheProfile(axleProfile, lodSeg(12, 8), null, 35);
  const axleMesh = markNamedPart(makeMesh('wheel_axle_shaft', axleGeo, matSteel));
  axleMesh.position.set(axleMidX, 0, 0);
  axleMesh.rotation.z = -Math.PI * 0.5;
  rotorPivot.add(axleMesh);
  axleGeo.dispose();

  const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.024 * S, -0.028 * S],
      [0.024 * S, -0.028 * S],
      [0.018 * S, L.crankLen + 0.022 * S],
      [-0.018 * S, L.crankLen + 0.022 * S]
    ],
    0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const crankArm = markNamedPart(makeMesh('hand_crank_arm', crankArmGeo, matIron));
  crankArm.position.set(L.crankX, 0, 0);
  rotorPivot.add(crankArm);
  crankArmGeo.dispose();

  const handleLen = 0.13 * S;
  const handleProfile = [
    [0, 0],
    [0.016 * S, 0],
    [0.022 * S, handleLen * 0.28],
    [0.024 * S, handleLen * 0.62],
    [0.019 * S, handleLen * 0.90],
    [0.012 * S, handleLen],
    [0, handleLen]
  ];
  const handleGeo = makeLatheProfile(handleProfile, lodSeg(12, 8), null, 35);
  const crankHandle = markNamedPart(makeMesh('hand_crank_grip', handleGeo, matWood));
  crankHandle.position.set(L.crankX + 0.008 * S, L.crankLen, 0);
  crankHandle.rotation.z = -Math.PI * 0.5;
  rotorPivot.add(crankHandle);
  handleGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.treadleX, L.treadleHingeY, L.treadleHingeZ], {
    role: 'foot_treadle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-22, 18] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'treadle_rest_offset', { rot: [-0.08, 0, 0] });

  const treadleGeo = makeRoundedBox(0.105 * S, 0.028 * S, L.treadleLen, 0.007 * S, { segments: 2, smoothness: L.smooth });
  const treadlePlank = markNamedPart(makeMesh('foot_treadle_plank', treadleGeo, matWood));
  treadlePlank.position.set(0, 0, L.treadleLen * 0.48);
  leverOffset.add(treadlePlank);
  treadleGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.012 * S, 0.016 * S, 0.003 * S, { segments: 1, smoothness: 2.5 }));
  for (let ri = 0; ri < 3; ri++) {
    const rib = makeMesh(`treadle_grip_rib_${ri + 1}`, ribGeo, matIron);
    rib.position.set(0, 0.015 * S, L.treadleLen * (0.64 + ri * 0.11));
    leverOffset.add(rib);
  }
  ribGeo.dispose();

  makeStrutBetween(
    'treadle_hinge_bridge',
    [L.frameHalfX, L.treadleHingeY, L.treadleHingeZ],
    [L.treadleX + 0.015 * S, L.treadleHingeY, L.treadleHingeZ],
    0.014 * S,
    matIron,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );

  makeStrutBetween(
    'treadle_pitman_rod',
    [0, 0.008 * S, L.treadleLen * 0.42],
    [0, L.axleY - L.treadleHingeY - 0.03 * S, -L.treadleHingeZ],
    0.011 * S,
    matSteel,
    { embed: 0.016 * S, radialSeg: 8, parent: leverOffset }
  );

  if (L.hasWaterTrough) {
    const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.030 * S, L.troughH * 0.72, 0.010 * S, { upAxis: '+y' });
    const troughMesh = markNamedPart(makeMesh('quenching_trough', troughGeo, matWoodDark));
    troughMesh.position.set(0, L.troughBotY + L.troughH * 0.5, 0);
    animGroup.add(troughMesh);
    troughGeo.dispose();

    const waterGeo = makeRoundedBox(L.troughW - 0.068 * S, 0.016 * S, L.troughD - 0.068 * S, 0.004 * S, { segments: 1, smoothness: 2.4 });
    const waterMesh = makeMesh('quenching_water', waterGeo, matWater, false);
    waterMesh.position.set(0, L.troughTopY - 0.034 * S, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.troughW + 0.016 * S, 0.022 * S, L.troughD + 0.016 * S, 0.006 * S, { segments: 1, smoothness: 2.5 }));
    const strapLower = makeMesh('trough_iron_band_low', strapGeo, matIron);
    strapLower.position.set(0, L.troughBotY + L.troughH * 0.28, 0);
    animGroup.add(strapLower);
    strapGeo.dispose();

    const ladleProfile = [
      [0, 0],
      [0.036 * S, 0.005 * S],
      [0.046 * S, 0.042 * S],
      [0.042 * S, 0.048 * S],
      [0.036 * S, 0.014 * S],
      [0, 0.010 * S]
    ];
    const ladleGeo = makeLatheProfile(ladleProfile, lodSeg(12, 8), null, 35);
    const ladleCup = markNamedPart(makeMesh('quenching_ladle_cup', ladleGeo, matBrass));
    ladleCup.position.set(L.troughW * 0.28, L.troughTopY - 0.010 * S, L.troughD * 0.34);
    ladleCup.rotation.set(0.22, 0.3, -0.18);
    animGroup.add(ladleCup);
    ladleGeo.dispose();

    makeStrutBetween(
      'quenching_ladle_handle',
      [L.troughW * 0.28, L.troughTopY + 0.016 * S, L.troughD * 0.34],
      [L.troughW * 0.46, L.troughTopY + 0.075 * S, L.troughD * 0.56],
      0.008 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );
  }

  if (L.hasWeaponRack) {
    const rackX = -(L.frameHalfX + L.skidW * 0.5 + 0.076 * S);
    const trayY = L.axleY * 0.58;

    const trayGeo = makeRecessedPanel(0.14 * S, 0.048 * S, 0.30 * S, 0.018 * S, 0.028 * S, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('whetstone_side_tray', trayGeo, matWood));
    trayMesh.position.set(rackX, trayY, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    for (const sz of [-0.10 * S, 0.10 * S]) {
      makeStrutBetween(
        `tray_bracket_${sz > 0 ? 'f' : 'b'}`,
        [-L.frameHalfX, trayY - 0.04 * S, sz],
        [rackX, trayY - 0.012 * S, sz],
        0.012 * S,
        matIron,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const oilStoneGeo = makeRoundedBox(0.064 * S, 0.032 * S, 0.13 * S, 0.006 * S, { segments: 2, smoothness: 2.3 });
    const oilStone = makeMesh('honing_oilstone', oilStoneGeo, matStone);
    oilStone.position.set(rackX, trayY + 0.024 * S, 0.052 * S);
    oilStone.rotation.y = 0.14;
    animGroup.add(oilStone);
    oilStoneGeo.dispose();

    const stropGeo = makeRoundedBox(0.052 * S, 0.026 * S, 0.095 * S, 0.010 * S, { segments: 2, smoothness: 2.2 });
    const stropRoll = makeMesh('leather_strop_pad', stropGeo, matLeather);
    stropRoll.position.set(rackX, trayY + 0.020 * S, -0.072 * S);
    stropRoll.rotation.y = -0.10;
    animGroup.add(stropRoll);
    stropGeo.dispose();

    const gladiusGroup = new THREE.Group();
    gladiusGroup.name = 'arena_gladius_rest';
    gladiusGroup.position.set(rackX - 0.055 * S, trayY + 0.06 * S, -0.02 * S);
    gladiusGroup.rotation.set(0.24, 0, -0.16);
    animGroup.add(gladiusGroup);

    const bladeGeo = makeDiamondBlade(0.42 * S, 0.044 * S, 0.048 * S, 0.012 * S, 0.78);
    const bladeMesh = markNamedPart(makeMesh('arena_gladius_blade', bladeGeo, matSteel));
    bladeMesh.position.set(0, 0.02 * S, 0);
    gladiusGroup.add(bladeMesh);
    bladeGeo.dispose();

    const guardBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.026 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
    const guardBlade = makeMesh('arena_gladius_guard', guardBladeGeo, matBrass);
    guardBlade.position.set(0, 0.01 * S, 0);
    gladiusGroup.add(guardBlade);
    guardBladeGeo.dispose();

    const gripProfile = [
      [0, -0.13 * S],
      [0.024 * S, -0.12 * S],
      [0.015 * S, -0.095 * S],
      [0.017 * S, -0.045 * S],
      [0.015 * S, 0],
      [0, 0]
    ];
    const gripGeo = makeLatheProfile(gripProfile, lodSeg(10, 8), null, 35);
    const gripMesh = makeMesh('arena_gladius_grip', gripGeo, matLeather);
    gladiusGroup.add(gripMesh);
    gripGeo.dispose();
  }

  const lanternX = -(L.frameHalfX + 0.03 * S);
  const lanternY = L.axleY + L.rWheel * 0.56;
  const lanternZ = -L.saddleD * 0.45 - 0.06 * S;
  makeStrutBetween(
    'lantern_post_arm',
    [-L.frameHalfX, L.saddleY + L.saddleH * 0.35, -L.saddleD * 0.30],
    [lanternX, lanternY + 0.058 * S, lanternZ],
    0.013 * S,
    matIron,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );

  const lanternCapProfile = [
    [0, 0],
    [0.058 * S, 0],
    [0.042 * S, 0.032 * S],
    [0.014 * S, 0.056 * S],
    [0, 0.060 * S]
  ];
  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(lanternCapProfile, 8, null, 30));
  const lanternCap = markNamedPart(makeMesh('arena_lantern_cap', lanternCapGeo, matIron));
  lanternCap.position.set(lanternX, lanternY + 0.036 * S, lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.088 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  const lanternBase = makeMesh('arena_lantern_base', lanternBaseGeo, matIron);
  lanternBase.position.set(lanternX, lanternY - 0.042 * S, lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const emberCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const emberCore = markNamedPart(makeMesh('arena_lantern_core', emberCoreGeo, matEmber, false));
  emberCore.position.set(lanternX, lanternY, lanternZ);
  emberCore.scale.set(0.88, 1.18, 0.88);
  animGroup.add(emberCore);
  emberCoreGeo.dispose();

  for (const [ci, cx, cz] of [[1, -0.034, -0.034], [2, 0.034, -0.034], [3, -0.034, 0.034], [4, 0.034, 0.034]]) {
    makeStrutBetween(
      `lantern_cage_bar_${ci}`,
      [lanternX + cx * S, lanternY - 0.038 * S, lanternZ + cz * S],
      [lanternX + cx * S, lanternY + 0.040 * S, lanternZ + cz * S],
      0.005 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }

  rivetGeo.dispose();

  addSocket('slot_1', animGroup, [0, L.toolRestY + 0.024 * S, L.toolRestZ], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool']
  });
  addSocket('top_stack', animGroup, [0, L.axleY + L.rGuard + 0.020 * S, -L.rGuard * 0.25], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_emitter', animGroup, [0, L.toolRestY + 0.012 * S, L.rWheel + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_grindstone_station',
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