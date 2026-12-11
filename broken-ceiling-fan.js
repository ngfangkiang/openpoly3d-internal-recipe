// Asset: broken_ceiling_fan | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'broken_ceiling_fan',
  name: 'Broken Ceiling Fan',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_ceiling', 'rotary_hazard', 'destructible_prop', 'light_source', 'customizable_colorway'],
  sceneTags: ['broken', 'ceiling_fan', 'debris', 'industrial', 'abandoned', 'prop', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    ceiling_mount: 'Top canopy anchor for attaching the fan to ceilings or overhead beams',
    vfx_origin: 'Exposed wire junction point for electrical spark or smoke VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rusted_brass',
      options: ['rusted_brass', 'industrial_steel', 'vintage_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    bladeCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasLightKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    damageTilt: {
      type: 'number',
      group: 'state',
      default: 0.5,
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
      label: 'Damaged Brass Fan',
      values: { colorway: 'rusted_brass', accentColor: '', bladeSpan: 1.15, bladeCount: 4, hasLightKit: true, damageTilt: 0.5, nightMode: false }
    },
    compact_min: {
      label: 'Compact Stripped Fan',
      values: { colorway: 'industrial_steel', accentColor: '', bladeSpan: 0.85, bladeCount: 3, hasLightKit: false, damageTilt: 0.2, nightMode: false }
    },
    grand_max: {
      label: 'Heavy 5-Blade Wreck',
      values: { colorway: 'vintage_walnut', accentColor: '', bladeSpan: 1.45, bladeCount: 5, hasLightKit: true, damageTilt: 0.9, nightMode: false }
    },
    night_or_state: {
      label: 'Short-Circuit Sparking Fan',
      values: { colorway: 'industrial_steel', accentColor: '#00E5FF', bladeSpan: 1.20, bladeCount: 4, hasLightKit: true, damageTilt: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'No-Globe Industrial Fan',
      values: { colorway: 'vintage_walnut', accentColor: '#FF9E2C', bladeSpan: 1.30, bladeCount: 5, hasLightKit: false, damageTilt: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'fallen_ceiling_blade',
    'sparking_junction_box',
    'cracked_fluorescent_fixture',
    'rusted_ventilation_duct'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeLightningBoltGeo, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rusted_brass', 'industrial_steel', 'vintage_walnut'], 'rusted_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeSpan = clamp(options.bladeSpan, 0.85, 1.45, 1.15);
  const bladeCount = clampInt(options.bladeCount, 3, 5, 4);
  const hasLightKit = options.hasLightKit !== undefined ? Boolean(options.hasLightKit) : true;
  const damageTilt = clamp(options.damageTilt, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bladeSpan, bladeCount, hasLightKit, damageTilt, nightMode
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
    rusted_brass: {
      housing: '#6E563B',
      metal: '#B88D48',
      blade: '#7E5332',
      dark: '#32373F',
      plaster: '#C9C2B4',
      glass: '#D6E4EA',
      bulb: '#FF9E2C',
      spark: '#00E5FF'
    },
    industrial_steel: {
      housing: '#4F5A66',
      metal: '#9BA7B4',
      blade: '#59626D',
      dark: '#2B3038',
      plaster: '#BFC4C9',
      glass: '#CFE2EC',
      bulb: '#FFB347',
      spark: '#00E5FF'
    },
    vintage_walnut: {
      housing: '#4A3A30',
      metal: '#C79B52',
      blade: '#5E3820',
      dark: '#2C2826',
      plaster: '#D4CCC0',
      glass: '#E6DFCE',
      bulb: '#FF9E2C',
      spark: '#FF6B35'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rusted_brass;
  const bulbHex = resolveHex(accentColor, pal.bulb);
  const sparkHex = resolveHex(accentColor, pal.spark);

  const S = bladeSpan / 1.15;
  const rBladeOuter = bladeSpan * 0.5;
  const ballJointY = 0.78 * S;
  const canopyH = 0.088 * S;
  const rCanopyTop = 0.118 * S;
  const rCanopyBot = 0.048 * S;
  const downrodLen = 0.27 * S;
  const rDownrod = 0.017 * S;
  const motorH = 0.145 * S;
  const rMotor = 0.148 * S;
  const motorCenterY = -downrodLen - motorH * 0.5;
  const rotorLocalY = motorCenterY - motorH * 0.34;
  const rHub = rMotor * 0.80;
  const switchCupH = 0.068 * S;
  const rSwitchCup = 0.078 * S;
  const switchBotY = motorCenterY - motorH * 0.44 - switchCupH;
  const lightFitterH = 0.032 * S;
  const rLightDome = 0.112 * S;
  const lightDomeH = 0.118 * S;
  const rBulb = 0.036 * S;
  const tiltRad = 0.10 + damageTilt * 0.24;

  const L = strictLayout({
    S, bladeSpan, bladeCount, hasLightKit, damageTilt,
    rBladeOuter, ballJointY, canopyH, rCanopyTop, rCanopyBot,
    downrodLen, rDownrod, motorH, rMotor, motorCenterY,
    rotorLocalY, rHub, switchCupH, rSwitchCup, switchBotY,
    lightFitterH, rLightDome, lightDomeH, rBulb, tiltRad
  });

  const matPlaster = makeMat('mat_fan_plaster', 'stone_mineral', {
    color: pal.plaster, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBlade = makeMat('mat_fan_blade', 'wood_natural', {
    color: pal.blade, roughness: 0.74, metalness: 0.04, weathering: 'subtle'
  });
  const matHousing = makeMat('mat_fan_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.58,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_fan_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matDark = makeMat('mat_fan_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.64, metalness: 0.14, microKind: 'rubber'
  });
  const matCopper = makeMat('mat_fan_copper', 'metal_hardware', {
    color: '#C87542', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_fan_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.14, metalness: 0.12,
    transparent: true, opacity: 0.54, depthWrite: false
  });
  const matBulb = makeMat('mat_fan_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.12, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.20,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matSpark = makeMat('mat_fan_spark', 'emissive_core', {
    color: sparkHex, roughness: 0.10, metalness: 0.10,
    emissive: sparkHex, emissiveIntensity: nightMode ? 1.75 : 0.15,
    dayEmissive: sparkHex, dayEmissiveIntensity: 0.15,
    nightEmissive: sparkHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rusted_brass;
    const bHex = rHex(applied.accentColor, p.bulb);
    const sHex = rHex(applied.accentColor, p.spark);
    if (matByName.mat_fan_plaster) matByName.mat_fan_plaster.color.set(p.plaster);
    if (matByName.mat_fan_blade) matByName.mat_fan_blade.color.set(p.blade);
    if (matByName.mat_fan_housing) matByName.mat_fan_housing.color.set(p.housing);
    if (matByName.mat_fan_metal) matByName.mat_fan_metal.color.set(p.metal);
    if (matByName.mat_fan_dark) matByName.mat_fan_dark.color.set(p.dark);
    if (matByName.mat_fan_glass) matByName.mat_fan_glass.color.set(p.glass);
    if (matByName.mat_fan_bulb) {
      matByName.mat_fan_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_fan_bulb, bHex, 0.20);
      setNightEmissive(matByName.mat_fan_bulb, bHex, 1.55);
    }
    if (matByName.mat_fan_spark) {
      matByName.mat_fan_spark.color.set(sHex);
      setDayEmissive(matByName.mat_fan_spark, sHex, 0.15);
      setNightEmissive(matByName.mat_fan_spark, sHex, 1.75);
    }
  });

  // 1. Ceiling Canopy, Cracked Plaster Ring & Exposed Wires
  const canopyBaseY = L.ballJointY - 0.015 * S;
  const canopyGeo = makeLatheProfile([
    [0, 0],
    [L.rCanopyBot, 0],
    [L.rCanopyBot * 1.18, L.canopyH * 0.22],
    [L.rCanopyTop * 0.86, L.canopyH * 0.65],
    [L.rCanopyTop, L.canopyH * 0.88],
    [L.rCanopyTop * 1.04, L.canopyH],
    [0, L.canopyH]
  ], 18);
  const canopyMesh = markNamedPart(makeMesh('fan_ceiling_canopy', canopyGeo, matHousing));
  canopyMesh.position.set(0, canopyBaseY, 0);
  canopyMesh.rotation.set(0.06 * L.damageTilt, 0, -0.14 * L.damageTilt);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const plasterGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rCanopyTop * 1.18, 0],
    [L.rCanopyTop * 1.32, 0.014 * S],
    [L.rCanopyTop * 1.24, 0.032 * S],
    [0, 0.032 * S]
  ], 10)));
  const plasterRing = markNamedPart(makeMesh('canopy_plaster_ring', plasterGeo, matPlaster));
  plasterRing.position.set(0, canopyBaseY + L.canopyH - 0.012 * S, 0);
  animGroup.add(plasterRing);
  plasterGeo.dispose();

  const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.056 * S, 0.024 * S, 0.044 * S, 0.005 * S, 1, 2.2)));
  for (const [ci, cx, cz, rotY] of [
    [1, L.rCanopyTop * 1.12, 0.04 * S, 0.4],
    [2, -L.rCanopyTop * 1.05, -0.05 * S, 1.7],
    [3, 0.03 * S, -L.rCanopyTop * 1.10, 2.6]
  ]) {
    const chunk = makeMesh(`canopy_plaster_chunk_${ci}`, chunkGeo, matPlaster);
    chunk.position.set(cx, canopyBaseY + L.canopyH - 0.002 * S, cz);
    chunk.rotation.set((rand() - 0.5) * 0.14, rotY, (rand() - 0.5) * 0.18);
    animGroup.add(chunk);
  }
  chunkGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCanopyTop * 1.55, 0.018 * S, 0.036 * S, 0.004 * S, 1, 2.8));
  const bracketMesh = makeMesh('canopy_mount_bracket', bracketGeo, matMetal);
  bracketMesh.position.set(0, canopyBaseY + L.canopyH + 0.008 * S, 0);
  animGroup.add(bracketMesh);
  bracketGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.028 * S, 8);
  for (const [bi, bx] of [[1, -L.rCanopyTop * 0.58], [2, L.rCanopyTop * 0.58]]) {
    const bolt = makeMesh(`canopy_bolt_${bi}`, boltGeo, matMetal);
    bolt.position.set(bx, canopyBaseY + L.canopyH + 0.004 * S, 0);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const wireDefs = [
    {
      name: 'exposed_wire_1',
      pts: [
        [0.035 * S, canopyBaseY + L.canopyH * 0.85, 0.025 * S],
        [0.088 * S, canopyBaseY + L.canopyH * 0.52, 0.068 * S],
        [0.125 * S, canopyBaseY + L.canopyH * 0.05, 0.092 * S]
      ],
      tip: [0.138 * S, canopyBaseY - 0.012 * S, 0.102 * S]
    },
    {
      name: 'exposed_wire_2',
      pts: [
        [0.025 * S, canopyBaseY + L.canopyH * 0.82, 0.042 * S],
        [0.065 * S, canopyBaseY + L.canopyH * 0.38, 0.095 * S],
        [0.105 * S, canopyBaseY + L.canopyH * 0.02, 0.086 * S]
      ],
      tip: [0.122 * S, canopyBaseY - 0.010 * S, 0.094 * S]
    },
    {
      name: 'exposed_wire_3',
      pts: [
        [-0.042 * S, canopyBaseY + L.canopyH * 0.80, -0.028 * S],
        [-0.096 * S, canopyBaseY + L.canopyH * 0.45, -0.062 * S],
        [-0.088 * S, canopyBaseY - 0.025 * S, -0.052 * S]
      ],
      tip: [-0.082 * S, canopyBaseY - 0.044 * S, -0.046 * S]
    }
  ];

  for (let wi = 0; wi < wireDefs.length; wi++) {
    const wd = wireDefs[wi];
    const wGeo = makeTaperedTube(wd.pts, 0.0055 * S, 10, 6);
    const wMesh = makeMesh(wd.name, wGeo, matDark);
    animGroup.add(wMesh);
    wGeo.dispose();

    const lastPt = wd.pts[wd.pts.length - 1];
    const cGeo = makeTaperedTube([lastPt, wd.tip], [0.0038 * S, 0.0022 * S], 4, 6);
    const cMesh = makeMesh(`wire_copper_tip_${wi + 1}`, cGeo, matCopper);
    animGroup.add(cMesh);
    cGeo.dispose();
  }

  const sparkPos = [0.130 * S, canopyBaseY - 0.011 * S, 0.098 * S];
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, sparkPos, {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const sparkCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const sparkCore = makeMesh('wire_spark_core', sparkCoreGeo, matSpark, false);
  corePivot.add(sparkCore);
  sparkCoreGeo.dispose();

  const arcGeo = makeLightningBoltGeo([-0.014 * S, 0.008 * S, -0.008 * S], [0.016 * S, -0.012 * S, 0.010 * S], {
    segments: 5, jaggedness: 0.008 * S, radius: 0.0028 * S, branches: 1, seed: 11
  });
  const arcMesh = makeMesh('wire_spark_arc', arcGeo, matSpark, false);
  corePivot.add(arcMesh);
  arcGeo.dispose();

  // 2. Sway Pivot & Crooked Broken Downrod / Motor Assembly
  const swayPivot = markNamedPart(mountPivotAtLocal('sway_pivot', animGroup, [0, L.ballJointY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-22, 22] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
  }));
  const fanTiltOffset = makeOffsetGroup(swayPivot, 'fan_tilt_offset', {
    rot: [L.tiltRad * 0.42, 0, L.tiltRad]
  });

  const downrodGeo = makeTaperedTube([
    [0, 0.018 * S, 0],
    [0, -L.downrodLen * 0.48, 0],
    [0.012 * S * L.damageTilt, -L.downrodLen - 0.022 * S, 0]
  ], L.rDownrod, 10, 10);
  const downrodMesh = markNamedPart(makeMesh('fan_downrod', downrodGeo, matMetal));
  fanTiltOffset.add(downrodMesh);
  downrodGeo.dispose();

  const motorOffsetX = 0.012 * S * L.damageTilt;
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rDownrod * 2.15, 0],
    [L.rDownrod * 1.95, 0.018 * S],
    [L.rDownrod * 1.45, 0.042 * S],
    [0, 0.042 * S]
  ], 14);
  const motorCollar = makeMesh('motor_top_collar', collarGeo, matMetal);
  motorCollar.position.set(motorOffsetX, -L.downrodLen - 0.008 * S, 0);
  fanTiltOffset.add(motorCollar);
  collarGeo.dispose();

  const motorGeo = makeLatheProfile([
    [0, -L.motorH * 0.5],
    [L.rMotor * 0.72, -L.motorH * 0.5],
    [L.rMotor * 0.86, -L.motorH * 0.34],
    [L.rMotor * 0.98, -L.motorH * 0.14],
    [L.rMotor, L.motorH * 0.08],
    [L.rMotor * 0.94, L.motorH * 0.32],
    [L.rMotor * 0.72, L.motorH * 0.46],
    [L.rMotor * 0.38, L.motorH * 0.5],
    [0, L.motorH * 0.5]
  ], 22);
  const motorMesh = markNamedPart(makeMesh('fan_motor_housing', motorGeo, matHousing));
  motorMesh.position.set(motorOffsetX, L.motorCenterY, 0);
  fanTiltOffset.add(motorMesh);
  motorGeo.dispose();

  const ventBandGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rMotor * 1.015, -0.022 * S],
    [L.rMotor * 1.015, 0.022 * S],
    [0, 0.022 * S]
  ], 20);
  const ventBand = makeMesh('motor_vent_band', ventBandGeo, matDark);
  ventBand.position.set(motorOffsetX, L.motorCenterY + L.motorH * 0.16, 0);
  fanTiltOffset.add(ventBand);
  ventBandGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.052 * S, 0.024 * S, 0.003 * S, 1, 2.5));
  for (let ri = 0; ri < 8; ri++) {
    const rAng = (ri / 8) * Math.PI * 2;
    const rib = makeMesh(`motor_cooling_rib_${ri + 1}`, ribGeo, matMetal);
    rib.position.set(
      motorOffsetX + Math.sin(rAng) * (L.rMotor * 0.98),
      L.motorCenterY + L.motorH * 0.16,
      Math.cos(rAng) * (L.rMotor * 0.98)
    );
    rib.rotation.y = rAng;
    fanTiltOffset.add(rib);
  }
  ribGeo.dispose();

  const trimRingGeo = new THREE.TorusGeometry(L.rMotor * 0.94, 0.0085 * S, 8, 22);
  const trimRing = makeMesh('motor_brass_trim', trimRingGeo, matMetal);
  trimRing.rotation.x = Math.PI * 0.5;
  trimRing.position.set(motorOffsetX, L.motorCenterY - L.motorH * 0.18, 0);
  fanTiltOffset.add(trimRing);
  trimRingGeo.dispose();

  const matSpecPlate = makeCanvasDecal('mat_fan_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.fillRect(14, 14, w - 28, 18);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION · 240V', w * 0.5, 28, w - 36);
    ctx2d.fillStyle = '#E8E2D5';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('MODEL CF-40', w * 0.5, 58, w - 36);
    ctx2d.fillStyle = '#C96A3B';
    ctx2d.font = 'bold 12px sans-serif';
    ctx2d.fillText('HEAVY DUTY MOTOR', w * 0.5, 80, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.32 });

  mountSurfaceDecal('motor_spec_plate', motorMesh, matSpecPlate, [0.095 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: fanTiltOffset
  });

  // 3. Rotary Blade Hub & Broken Blades (rotary_mechanism primary rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', fanTiltOffset, [motorOffsetX, L.rotorLocalY, 0], {
    role: 'fan_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.020 * S],
    [L.rHub, -0.020 * S],
    [L.rHub * 1.04, -0.004 * S],
    [L.rHub * 0.96, 0.018 * S],
    [0, 0.018 * S]
  ], 18);
  const hubMesh = markNamedPart(makeMesh('rotor_flywheel_hub', hubGeo, matMetal));
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const bladeLenFull = Math.max(0.26 * S, L.rBladeOuter - L.rHub * 0.72);
  const bladeWRoot = 0.088 * S;
  const bladeWTip = 0.128 * S;
  const bladeThick = 0.011 * S;

  const intactBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -bladeWRoot * 0.5],
    [bladeLenFull * 0.72, -bladeWTip * 0.48],
    [bladeLenFull, -bladeWTip * 0.36],
    [bladeLenFull, bladeWTip * 0.36],
    [bladeLenFull * 0.72, bladeWTip * 0.48],
    [0, bladeWRoot * 0.5]
  ], bladeThick, 0.0028 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 1 }));

  const snappedLen = bladeLenFull * 0.54;
  const snappedBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -bladeWRoot * 0.5],
    [snappedLen * 0.88, -bladeWTip * 0.42],
    [snappedLen * 1.04, -bladeWTip * 0.18],
    [snappedLen * 0.82, 0.004 * S],
    [snappedLen * 1.02, bladeWTip * 0.22],
    [snappedLen * 0.78, bladeWTip * 0.44],
    [0, bladeWRoot * 0.5]
  ], bladeThick, 0.0022 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }));

  const ironGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.013 * S, 0.058 * S, 0.003 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const crackStripGeo = makeRoundedBox(0.016 * S, 0.015 * S, bladeWRoot * 0.92, 0.002 * S, 1, 2.4);

  for (let i = 0; i < L.bladeCount; i++) {
    const bAng = (i / L.bladeCount) * Math.PI * 2 + 0.35;
    const armGroup = makeGroup(`fan_blade_arm_${i + 1}`);
    armGroup.rotation.y = bAng;
    rotorPivot.add(armGroup);

    const isSnapped = i === 0;
    const isDrooping = i === 1;
    const droopAng = isDrooping ? -(0.28 + L.damageTilt * 0.38) : (rand() - 0.5) * 0.06;
    const pitchAng = 0.16 + (isDrooping ? 0.14 : (rand() - 0.5) * 0.05);

    const iron = makeMesh(`blade_iron_${i + 1}`, ironGeo, matMetal);
    iron.position.set(L.rHub * 0.88, -0.004 * S, 0);
    iron.rotation.set(pitchAng * 0.5, 0, droopAng * 0.45);
    armGroup.add(iron);

    const bladeAnchor = makeGroup(`blade_mount_${i + 1}`);
    bladeAnchor.position.set(L.rHub * 1.02, -0.006 * S, 0);
    bladeAnchor.rotation.set(pitchAng, 0, droopAng);
    armGroup.add(bladeAnchor);

    const bMesh = markNamedPart(makeMesh(
      `fan_blade_${i + 1}`,
      isSnapped ? snappedBladeGeo : intactBladeGeo,
      matBlade
    ));
    bMesh.position.set(0.012 * S, 0, 0);
    bladeAnchor.add(bMesh);

    for (const [rvIdx, rz] of [[1, -0.018 * S], [2, 0.018 * S]]) {
      const rv = makeMesh(`blade_rivet_${i + 1}_${rvIdx}`, rivetGeo, matMetal);
      rv.position.set(0.044 * S, -bladeThick * 0.52, rz);
      bladeAnchor.add(rv);
    }

    if (isDrooping) {
      const crease = makeMesh(`blade_crack_crease_${i + 1}`, crackStripGeo, matDark);
      crease.position.set(0.088 * S, 0, 0);
      crease.rotation.y = 0.18;
      bladeAnchor.add(crease);
    }
  }
  intactBladeGeo.dispose();
  snappedBladeGeo.dispose();
  ironGeo.dispose();
  rivetGeo.dispose();
  crackStripGeo.dispose();

  // 4. Lower Switch Housing, Pull Chain & Optional Light Kit
  const switchGeo = makeLatheProfile([
    [0, -L.switchCupH],
    [L.rSwitchCup * 0.62, -L.switchCupH],
    [L.rSwitchCup * 0.94, -L.switchCupH * 0.62],
    [L.rSwitchCup, -L.switchCupH * 0.18],
    [L.rSwitchCup * 0.90, 0],
    [0, 0]
  ], 18);
  const switchCup = markNamedPart(makeMesh('fan_switch_housing', switchGeo, matHousing));
  switchCup.position.set(motorOffsetX, L.motorCenterY - L.motorH * 0.44, 0);
  fanTiltOffset.add(switchCup);
  switchGeo.dispose();

  const chainLen = (L.hasLightKit ? 0.155 : 0.125) * S;
  const chainGeo = makeTaperedTube([
    [motorOffsetX + L.rSwitchCup * 0.72, L.switchBotY + 0.018 * S, 0.022 * S],
    [motorOffsetX + L.rSwitchCup * 0.86, L.switchBotY - chainLen * 0.45, 0.032 * S],
    [motorOffsetX + L.rSwitchCup * 0.78, L.switchBotY - chainLen, 0.028 * S]
  ], 0.0038 * S, 8, 6);
  const pullChain = makeMesh('fan_pull_chain', chainGeo, matMetal);
  fanTiltOffset.add(pullChain);
  chainGeo.dispose();

  const acornGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.009 * S, -0.018 * S],
    [0.012 * S, -0.006 * S],
    [0.006 * S, 0.004 * S],
    [0, 0.004 * S]
  ], 10);
  const pullFinial = makeMesh('fan_pull_finial', acornGeo, matBlade);
  pullFinial.position.set(motorOffsetX + L.rSwitchCup * 0.78, L.switchBotY - chainLen, 0.028 * S);
  fanTiltOffset.add(pullFinial);
  acornGeo.dispose();

  if (L.hasLightKit) {
    const fitterTopY = L.switchBotY + 0.008 * S;
    const fitterBotY = fitterTopY - L.lightFitterH;
    const fitterGeo = makeLatheProfile([
      [0, -L.lightFitterH],
      [L.rSwitchCup * 0.88, -L.lightFitterH],
      [L.rSwitchCup * 0.94, -L.lightFitterH * 0.35],
      [L.rSwitchCup * 0.72, 0],
      [0, 0]
    ], 16);
    const fitterMesh = markNamedPart(makeMesh('light_kit_fitter', fitterGeo, matMetal));
    fitterMesh.position.set(motorOffsetX, fitterTopY, 0);
    fanTiltOffset.add(fitterMesh);
    fitterGeo.dispose();

    const screwGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.018 * S, 8);
    for (let si = 0; si < 3; si++) {
      const sAng = (si / 3) * Math.PI * 2 + 0.5;
      const screw = makeMesh(`light_fitter_screw_${si + 1}`, screwGeo, matMetal);
      screw.position.set(
        motorOffsetX + Math.sin(sAng) * (L.rSwitchCup * 0.92),
        fitterBotY + L.lightFitterH * 0.35,
        Math.cos(sAng) * (L.rSwitchCup * 0.92)
      );
      screw.rotation.set(Math.cos(sAng) * Math.PI * 0.5, 0, -Math.sin(sAng) * Math.PI * 0.5);
      fanTiltOffset.add(screw);
    }
    screwGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, -L.rBulb * 1.45],
      [L.rBulb * 0.78, -L.rBulb * 1.25],
      [L.rBulb, -L.rBulb * 0.65],
      [L.rBulb * 0.68, 0],
      [L.rBulb * 0.42, L.rBulb * 0.45],
      [0, L.rBulb * 0.45]
    ], 14);
    const bulbMesh = markNamedPart(makeMesh('light_kit_bulb', bulbGeo, matBulb, false));
    bulbMesh.position.set(motorOffsetX, fitterBotY - 0.010 * S, 0);
    bulbMesh.rotation.z = 0.08 * L.damageTilt;
    fanTiltOffset.add(bulbMesh);
    bulbGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, -L.lightDomeH],
      [L.rLightDome * 0.45, -L.lightDomeH * 0.94],
      [L.rLightDome * 0.92, -L.lightDomeH * 0.65],
      [L.rLightDome, -L.lightDomeH * 0.32],
      [L.rSwitchCup * 0.80, 0.006 * S],
      [0, 0.006 * S]
    ], 20);
    const domeMesh = markNamedPart(makeMesh('light_kit_glass_dome', domeGeo, matGlass, false));
    domeMesh.position.set(motorOffsetX, fitterBotY, 0);
    fanTiltOffset.add(domeMesh);
    domeGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, -0.024 * S],
      [0.012 * S, -0.016 * S],
      [0.026 * S, -0.002 * S],
      [0.022 * S, 0.006 * S],
      [0, 0.006 * S]
    ], 12);
    const domeFinial = makeMesh('light_kit_finial', capGeo, matMetal);
    domeFinial.position.set(motorOffsetX, fitterBotY - L.lightDomeH, 0);
    fanTiltOffset.add(domeFinial);
    capGeo.dispose();
  }

  // 5. Sockets & Colliders
  addSocket('ceiling_mount', animGroup, [0, canopyBaseY + L.canopyH + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([canopyMesh, plasterRing, downrodMesh], {
    name: 'col_fan_mount',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_fan_rotor',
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