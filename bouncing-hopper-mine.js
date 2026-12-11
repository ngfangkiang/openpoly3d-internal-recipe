// Asset: bouncing_hopper_mine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (kinetic_trap_trigger) | Rig: hinge_mechanism
// Articulated tripod/quadropod proximity hopper mine with telescoping launch core and hinged sensor hatch

export const meta = {
  id: 'bouncing_hopper_mine',
  name: 'Bouncing Hopper Mine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'proximity_trigger', 'kinetic_trap', 'customizable_colorway'],
  sceneTags: ['scifi', 'mine', 'hopper', 'trap', 'trigger', 'tactical', 'hazard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center beacon bay inside hopper core for status or proximity VFX',
    top_stack: 'Top center of hinged blast hatch for small tactical tags or props',
    slot_1: 'Ground center beneath launch pedestal for shockwave or trigger ring VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'combine_slate',
      options: ['combine_slate', 'tactical_olive', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    legCount: {
      type: 'select',
      group: 'structure',
      default: '3',
      options: ['3', '4']
    },
    hasArmorShroud: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    armedState: {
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
      label: 'Combine Slate Hopper',
      values: { colorway: 'combine_slate', accentColor: '', legCount: '3', hasArmorShroud: true, armedState: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Recon Mine',
      values: { colorway: 'tactical_olive', accentColor: '', legCount: '3', hasArmorShroud: false, armedState: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Quad Hazard Mine',
      values: { colorway: 'hazard_amber', accentColor: '', legCount: '4', hasArmorShroud: true, armedState: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Armed Alert Beacon',
      values: { colorway: 'combine_slate', accentColor: '#FF3B6B', legCount: '3', hasArmorShroud: true, armedState: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Quadropod Field Stripped',
      values: { colorway: 'tactical_olive', accentColor: '#00E5FF', legCount: '4', hasArmorShroud: false, armedState: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'laser_tripwire_emitter',
    'pressure_plate_trigger',
    'tactical_ammo_crate',
    'proximity_sensor_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['combine_slate', 'tactical_olive', 'hazard_amber'], 'combine_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const legCount = pick(String(options.legCount ?? '3'), ['3', '4'], '3');
  const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
  const armedState = clamp(options.armedState, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, legCount, hasArmorShroud, armedState, nightMode, scale: scaleVal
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
    combine_slate:  { armor: '#4B5666', frame: '#2B313B', metal: '#B4C0CC', hazard: '#D99B26', beacon: '#00E5FF' },
    tactical_olive: { armor: '#4E5E44', frame: '#2F342B', metal: '#9CA6A0', hazard: '#D4A24C', beacon: '#FF9E2C' },
    hazard_amber:   { armor: '#D68A24', frame: '#32363D', metal: '#BAC4CE', hazard: '#2B2F36', beacon: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.combine_slate;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const numLegs = legCount === '4' ? 4 : 3;
  const rPlinth = 0.105 * S;
  const plinthH = 0.032 * S;
  const sleeveH = 0.135 * S;
  const rSleeve = 0.058 * S;
  const hubY = plinthH + sleeveH;
  const rHub = 0.092 * S;
  const rChassis = 0.215 * S;
  const chassisH = 0.125 * S;
  const rFootRing = 0.315 * S;
  const footPadH = 0.026 * S;
  const kneeRing = 0.255 * S;
  const kneeY = 0.145 * S;
  const liftStroke = 0.105 * S;
  const topDeckY = chassisH + 0.012 * S;
  const rLid = 0.095 * S;
  const lidThick = 0.024 * S;

  const L = strictLayout({
    S, numLegs, rPlinth, plinthH, sleeveH, rSleeve, hubY, rHub,
    rChassis, chassisH, rFootRing, footPadH, kneeRing, kneeY,
    liftStroke, topDeckY, rLid, lidThick
  });

  const matArmor = makeMat('mat_hopper_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.44,
    metalness: 0.16,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFrame = makeMat('mat_hopper_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.78,
    metalness: 0.08,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_hopper_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHazard = makeMat('mat_hopper_hazard', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.36,
    metalness: 0.34,
    hdrMetalness: 0.68
  });
  const matGlass = makeMat('mat_hopper_glass', 'glass_clear', {
    color: '#9BE0FF',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_hopper_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.combine_slate;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_hopper_armor) matByName.mat_hopper_armor.color.set(p.armor);
    if (matByName.mat_hopper_frame) matByName.mat_hopper_frame.color.set(p.frame);
    if (matByName.mat_hopper_metal) matByName.mat_hopper_metal.color.set(p.metal);
    if (matByName.mat_hopper_hazard) matByName.mat_hopper_hazard.color.set(p.hazard);
    if (matByName.mat_hopper_beacon) {
      matByName.mat_hopper_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_hopper_beacon, bHex, 0.35);
      setNightEmissive(matByName.mat_hopper_beacon, bHex, 1.65);
    }
  });

  // 1. Grounded Launch Pedestal, Telescoping Sleeve & Coiled Spring
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.45],
    [L.rPlinth * 0.88, L.plinthH],
    [L.rSleeve * 1.18, L.plinthH],
    [L.rSleeve * 1.12, L.plinthH + 0.022 * S],
    [L.rSleeve, L.plinthH + 0.028 * S],
    [L.rSleeve, L.hubY - 0.024 * S],
    [L.rHub, L.hubY - 0.018 * S],
    [L.rHub, L.hubY],
    [0, L.hubY]
  ], 18, null, 38);
  const plinthMesh = markNamedPart(makeMesh('hopper_launch_pedestal', plinthGeo, matFrame));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const springGeo = wrapRibbonOnSurface(L.rSleeve + 0.016 * S, L.plinthH + 0.014 * S, L.hubY - 0.026 * S, {
    turns: 4.5,
    samples: 56,
    thickness: 0.010 * S,
    width: 0.011 * S,
    embed: 0,
    profile: 'round'
  });
  const springMesh = markNamedPart(makeMesh('hopper_launch_spring', springGeo, matMetal));
  animGroup.add(springMesh);
  springGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rHub + 0.014 * S, 0],
    [L.rHub + 0.018 * S, 0.018 * S],
    [L.rHub + 0.012 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 18, null, 35);
  const hubCollar = markNamedPart(makeMesh('hopper_hub_collar', collarGeo, matHazard));
  hubCollar.position.set(0, L.hubY - 0.030 * S, 0);
  animGroup.add(hubCollar);
  collarGeo.dispose();

  // 2. Articulated Tripod / Quadropod Clamping Legs (Zeroed Rest Pose Pivots)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.046 * S, 0.008 * S, 1, 2.8));
  const pinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.056 * S, 8);
  pinGeo.rotateZ(Math.PI / 2);
  const kneeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.044 * S, 0.054 * S, 0.009 * S, 1, 2.8));
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footPadH, 0.088 * S, 0.009 * S, 1, 2.6));
  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, 0], [0.016 * S, 0], [0.008 * S, 0.022 * S], [-0.008 * S, 0.022 * S]],
    0.028 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));

  const startAngle = L.numLegs === 3 ? Math.PI / 3 : Math.PI / 4;
  for (let i = 0; i < L.numLegs; i++) {
    const idx = i + 1;
    const ang = startAngle + (i * Math.PI * 2) / L.numLegs;
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);

    const anchorX = sinA * (L.rHub + 0.008 * S);
    const anchorZ = cosA * (L.rHub + 0.008 * S);
    const legPivot = markNamedPart(mountPivotAtLocal(`leg_${idx}_pivot`, animGroup, [anchorX, L.hubY - 0.014 * S, anchorZ], {
      role: 'leg_hinge',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x'],
      limitsDeg: { x: [-28, 36] }
    }));
    const legOffset = makeOffsetGroup(legPivot, `leg_${idx}_stance_offset`, { rot: [0, ang, 0] });

    const knuckle = makeMesh(`leg_${idx}_knuckle`, knuckleGeo, matArmor);
    knuckle.position.set(0, 0, 0.010 * S);
    legOffset.add(knuckle);

    const pin = makeMesh(`leg_${idx}_pin`, pinGeo, matMetal);
    pin.position.set(0, 0, 0.010 * S);
    legOffset.add(pin);

    const localKneeZ = L.kneeRing - (L.rHub + 0.008 * S);
    const localKneeY = L.kneeY - (L.hubY - 0.014 * S);
    const localFootZ = L.rFootRing - (L.rHub + 0.008 * S);
    const localFootY = L.footPadH * 0.5 - (L.hubY - 0.014 * S);

    makeStrutBetween(`leg_${idx}_upper_strut`, [0, 0, 0.010 * S], [0, localKneeY, localKneeZ], [0.016 * S, 0.014 * S], matMetal, {
      embed: 0.012 * S,
      radialSeg: 8,
      parent: legOffset
    });

    const kneeCap = makeMesh(`leg_${idx}_knee`, kneeCapGeo, matHazard);
    kneeCap.position.set(0, localKneeY, localKneeZ);
    legOffset.add(kneeCap);

    makeStrutBetween(`leg_${idx}_lower_strut`, [0, localKneeY, localKneeZ], [0, localFootY + 0.006 * S, localFootZ], [0.014 * S, 0.012 * S], matArmor, {
      embed: 0.012 * S,
      radialSeg: 8,
      parent: legOffset
    });

    const footPad = makeMesh(`leg_${idx}_footpad`, footGeo, matFrame);
    footPad.position.set(0, localFootY, localFootZ);
    legOffset.add(footPad);

    const cleat = makeMesh(`leg_${idx}_cleat`, cleatGeo, matMetal);
    cleat.position.set(0, localFootY + L.footPadH * 0.45, localFootZ + 0.022 * S);
    legOffset.add(cleat);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();
  kneeCapGeo.dispose();
  footGeo.dispose();
  cleatGeo.dispose();

  // 3. Telescoping Bouncing Warhead Core (Prismatic Slide Pivot)
  const hopperLiftPivot = markNamedPart(mountPivotAtLocal('hopper_lift_pivot', animGroup, [0, L.hubY, 0], {
    role: 'hopper_lift',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.liftStroke] },
    defaultOpenRatio: armedState
  }));
  const hopperLiftOffset = makeOffsetGroup(hopperLiftPivot, 'hopper_lift_offset', {
    pos: [0, armedState * L.liftStroke, 0]
  });

  const pistonGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, L.sleeveH + L.liftStroke + 0.02 * S, 12);
  const pistonShaft = markNamedPart(makeMesh('hopper_piston_shaft', pistonGeo, matMetal));
  pistonShaft.position.set(0, -(L.sleeveH + L.liftStroke) * 0.5 + 0.035 * S, 0);
  hopperLiftOffset.add(pistonShaft);
  pistonGeo.dispose();

  const bodyGeo = makeLatheProfile([
    [0, -0.015 * S],
    [L.rHub * 0.95, -0.015 * S],
    [L.rChassis * 0.78, 0.006 * S],
    [L.rChassis, 0.036 * S],
    [L.rChassis * 1.02, 0.062 * S],
    [L.rChassis * 0.94, 0.088 * S],
    [L.rChassis * 0.72, L.chassisH * 0.96],
    [L.rLid * 1.06, L.topDeckY],
    [L.rLid * 0.88, L.topDeckY],
    [L.rLid * 0.84, L.topDeckY - 0.034 * S],
    [0, L.topDeckY - 0.034 * S]
  ], 24, null, 34);
  const bodyMesh = markNamedPart(makeMesh('hopper_chassis_body', bodyGeo, matArmor));
  hopperLiftOffset.add(bodyMesh);
  bodyGeo.dispose();

  const eqBeltGeo = makeLatheProfile([
    [0, 0],
    [L.rChassis * 1.045, 0],
    [L.rChassis * 1.055, 0.014 * S],
    [L.rChassis * 1.045, 0.028 * S],
    [0, 0.028 * S]
  ], 24, null, 32);
  const eqBelt = markNamedPart(makeMesh('hopper_equator_band', eqBeltGeo, matFrame));
  eqBelt.position.set(0, 0.034 * S, 0);
  hopperLiftOffset.add(eqBelt);
  eqBeltGeo.dispose();

  const pipGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let p = 0; p < 3; p++) {
    const pAng = (p * Math.PI * 2) / 3;
    const pip = makeMesh(`hopper_status_pip_${p + 1}`, pipGeo, matBeacon, false);
    pip.position.set(Math.sin(pAng) * (L.rChassis * 0.85), L.chassisH * 0.84, Math.cos(pAng) * (L.rChassis * 0.85));
    hopperLiftOffset.add(pip);
  }
  pipGeo.dispose();

  // Front Stencil Plate & Decals
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.052 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const frontPlate = markNamedPart(makeMesh('hopper_front_plate', plateGeo, matHazard));
  frontPlate.position.set(0, 0.058 * S, L.rChassis * 0.96);
  frontPlate.rotation.x = -0.22;
  hopperLiftOffset.add(frontPlate);
  plateGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_hopper_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 6, 26);
      ctx2d.lineTo(x - 24, 26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOPPER-M7', w * 0.5, h * 0.68, w - 24);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.12 });

  mountSurfaceDecal('hopper_front_stencil', frontPlate, matHazardDecal, [0.104 * S, 0.042 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: hopperLiftOffset
  });

  // 4. Optional Perimeter Armor Shroud & Asymmetric Telemetry Mast
  if (hasArmorShroud) {
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.058 * S, -0.024 * S], [0.058 * S, -0.024 * S], [0.042 * S, 0.028 * S], [-0.042 * S, 0.028 * S]],
      0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
    ));
    for (let s = 0; s < L.numLegs; s++) {
      const sAng = startAngle + ((s + 0.5) * Math.PI * 2) / L.numLegs;
      const fin = makeMesh(`hopper_armor_fin_${s + 1}`, finGeo, matArmor);
      fin.position.set(Math.sin(sAng) * (L.rChassis * 1.07), 0.052 * S, Math.cos(sAng) * (L.rChassis * 1.07));
      fin.rotation.y = sAng;
      hopperLiftOffset.add(fin);

      makeStrutBetween(
        `hopper_fin_brace_${s + 1}`,
        [Math.sin(sAng) * (L.rChassis * 0.88), 0.046 * S, Math.cos(sAng) * (L.rChassis * 0.88)],
        [Math.sin(sAng) * (L.rChassis * 1.05), 0.052 * S, Math.cos(sAng) * (L.rChassis * 1.05)],
        0.011 * S,
        matMetal,
        { embed: 0.010 * S, radialSeg: 8, parent: hopperLiftOffset }
      );
    }
    finGeo.dispose();

    const mastBaseGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.032 * S, 10);
    const mastX = 0.115 * S;
    const mastZ = -0.105 * S;
    const mastBase = markNamedPart(makeMesh('hopper_antenna_base', mastBaseGeo, matFrame));
    mastBase.position.set(mastX, L.chassisH * 0.86, mastZ);
    hopperLiftOffset.add(mastBase);
    mastBaseGeo.dispose();

    makeStrutBetween(
      'hopper_antenna_mast',
      [mastX, L.chassisH * 0.86, mastZ],
      [mastX + 0.022 * S, L.chassisH + 0.145 * S, mastZ - 0.020 * S],
      [0.008 * S, 0.004 * S],
      matMetal,
      { embed: 0.012 * S, radialSeg: 8, parent: hopperLiftOffset }
    );

    const tipGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    const antennaTip = makeMesh('hopper_antenna_tip', tipGeo, matBeacon, false);
    antennaTip.position.set(mastX + 0.022 * S, L.chassisH + 0.145 * S, mastZ - 0.020 * S);
    hopperLiftOffset.add(antennaTip);
    tipGeo.dispose();
  }

  // 5. Rotating Proximity Beacon Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', hopperLiftOffset, [0, L.topDeckY - 0.024 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 24, spinAxis: 'y' }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('hopper_beacon_core', coreCrystalGeo, matBeacon, false));
  coreCrystal.position.set(0, 0.026 * S, 0);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const emitterRingGeo = new THREE.TorusGeometry(0.056 * S, 0.009 * S, 8, 18);
  emitterRingGeo.rotateX(Math.PI / 2);
  const emitterRing = makeMesh('hopper_emitter_ring', emitterRingGeo, matMetal);
  emitterRing.position.set(0, 0.018 * S, 0);
  corePivot.add(emitterRing);
  emitterRingGeo.dispose();

  const domeGeo = new THREE.SphereGeometry(0.068 * S, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.56);
  const domeMesh = markNamedPart(makeMesh('hopper_sensor_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, 0.006 * S, 0);
  hopperLiftOffset.add(domeMesh);
  domeGeo.dispose();

  // 6. Hinged Armored Sensor Blast Hatch (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', hopperLiftOffset, [0, L.topDeckY, -L.rLid], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: armedState
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-armedState * 1.42, 0, 0]
  });

  const hatchGeo = makeLatheProfile([
    [0, 0],
    [L.rLid * 0.96, 0],
    [L.rLid * 1.02, L.lidThick * 0.48],
    [L.rLid * 0.84, L.lidThick],
    [0, L.lidThick * 1.15]
  ], 18, null, 34);
  const hatchMesh = markNamedPart(makeMesh('hopper_blast_hatch', hatchGeo, matArmor));
  hatchMesh.position.set(0, 0.004 * S, L.rLid);
  lidOffset.add(hatchMesh);
  hatchGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const hKnuckle = makeMesh(`hopper_hatch_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    hKnuckle.position.set(sx * 0.036 * S, 0.006 * S, 0.006 * S);
    lidOffset.add(hKnuckle);
  }
  hingeKnuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const hatchLatch = makeMesh('hopper_hatch_latch', latchGeo, matHazard);
  hatchLatch.position.set(0, 0.006 * S, L.rLid * 1.98);
  lidOffset.add(hatchLatch);
  latchGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_hopper_top_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.28, metalness: 0.20 });

  mountSurfaceDecal('hopper_hatch_emblem', hatchMesh, matDialDecal, [L.rLid * 1.38, L.rLid * 1.38], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', hopperLiftOffset, [0, L.topDeckY - 0.010 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick * 1.25, L.rLid], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_hopper_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hopperLiftOffset, {
    name: 'col_hopper_core',
    type: 'sphere',
    parentNode: hopperLiftOffset,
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