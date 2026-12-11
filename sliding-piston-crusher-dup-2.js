// Asset: sliding_piston_crusher | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop (kinetic_trap_trigger) | Rig: hinge_mechanism
// Prismatic hydraulic ram + manual override lever + pressure gauge + day/night beacon

export const meta = {
  id: 'sliding_piston_crusher',
  name: 'Sliding Piston Crusher',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'prismatic_crusher', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['trap', 'piston', 'crusher', 'industrial', 'hazard', 'hydraulic', 'trigger', 'obstacle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front center of sliding crusher ram face for impact VFX or attached hazard modules',
    top_stack: 'Top housing deck behind warning beacon for stacking status signifiers or small props',
    slot_1: 'Rear hydraulic accumulator manifold port for connecting external pressure pipes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'foundry_crimson', 'cyber_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    strokeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.75,
      min: 0.45,
      max: 1.15,
      step: 0.05
    },
    hasImpactSpikes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extendAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Piston Crusher',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '',
        strokeLength: 0.75,
        hasImpactSpikes: true,
        hasSafetyCage: true,
        extendAmount: 0.25,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Bumper Press',
      values: {
        colorway: 'foundry_crimson',
        accentColor: '',
        strokeLength: 0.45,
        hasImpactSpikes: false,
        hasSafetyCage: false,
        extendAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Long-Stroke Heavy Ram',
      values: {
        colorway: 'foundry_crimson',
        accentColor: '',
        strokeLength: 1.15,
        hasImpactSpikes: true,
        hasSafetyCage: true,
        extendAmount: 0.85,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night-Shift Overdrive',
      values: {
        colorway: 'cyber_cobalt',
        accentColor: '#00E5FF',
        strokeLength: 0.80,
        hasImpactSpikes: true,
        hasSafetyCage: false,
        extendAmount: 0.65,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Caged Flat-Plate Press',
      values: {
        colorway: 'cyber_cobalt',
        accentColor: '#FF9E2C',
        strokeLength: 0.95,
        hasImpactSpikes: false,
        hasSafetyCage: true,
        extendAmount: 0.45,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'floor_pressure_plate',
    'hydraulic_control_lever',
    'spinning_saw_blade_trap',
    'industrial_hazard_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'foundry_crimson', 'cyber_cobalt'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const strokeLength = clamp(options.strokeLength, 0.45, 1.15, 0.75);
  const hasImpactSpikes = options.hasImpactSpikes !== undefined ? Boolean(options.hasImpactSpikes) : true;
  const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, strokeLength, hasImpactSpikes, hasSafetyCage, extendAmount, nightMode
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
    hazard_yellow:   { armor: '#E6A82E', iron: '#383F48', trim: '#D4A24C', lever: '#D63B3B', glow: '#FF9E2C', stripeBg: '#E6A82E' },
    foundry_crimson: { armor: '#C93B4B', iron: '#323740', trim: '#C99B4A', lever: '#E6A82E', glow: '#FF5E2B', stripeBg: '#D99B26' },
    cyber_cobalt:    { armor: '#2F6FD6', iron: '#2B3340', trim: '#A6B5C8', lever: '#FF3B6B', glow: '#00E5FF', stripeBg: '#E6B83A' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.055;
  const plinthH = 0.14;
  const housingW = 0.96;
  const housingH = 0.86;
  const housingD = strokeLength + 0.52;
  const plinthW = housingW + 0.16;
  const plinthD = housingD + 0.18;
  const housingCenterY = footH + plinthH + housingH * 0.5;
  const rodY = housingCenterY - 0.02;
  const zFront = housingD * 0.5;
  const zBack = -housingD * 0.5;
  const ramW = housingW * 0.90;
  const ramH = housingH * 0.84;
  const ramThick = 0.14;
  const ramRestZ = 0.06;
  const rMainRod = 0.115;
  const rGuideRod = 0.042;
  const guideOffsetX = housingW * 0.30;
  const guideOffsetY = 0.21;
  const rTank = 0.175;
  const rGauge = 0.115;
  const rBeacon = 0.095;
  const rHose = 0.026;
  const topDeckY = footH + plinthH + housingH;

  const L = strictLayout({
    footH, plinthH, plinthW, plinthD,
    housingW, housingH, housingD, housingCenterY, topDeckY,
    rodY, zFront, zBack, maxStroke: strokeLength,
    ramW, ramH, ramThick, ramRestZ,
    rMainRod, rGuideRod, guideOffsetX, guideOffsetY,
    rTank, rGauge, rBeacon, rHose,
    hasImpactSpikes, hasSafetyCage
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matArmor = makeMat('mat_crusher_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.38,
    metalness: 0.14,
    hdrMetalness: 0.26,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_crusher_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.48,
    metalness: 0.46,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_crusher_rubber', 'secondary_trim', {
    color: '#252930',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matChrome = makeMat('mat_crusher_chrome', 'metal_hardware', {
    color: '#CED8E3',
    roughness: 0.18,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_crusher_brass', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matLever = makeMat('mat_crusher_lever', 'cloth_accent', {
    color: pal.lever,
    roughness: 0.34,
    metalness: 0.06
  });
  const matGlass = makeMat('mat_crusher_beacon_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false
  });
  const matBeaconCore = makeMat('mat_crusher_beacon_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_crusher_status_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.50 : 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crusher_armor) matByName.mat_crusher_armor.color.set(p.armor);
    if (matByName.mat_crusher_iron) matByName.mat_crusher_iron.color.set(p.iron);
    if (matByName.mat_crusher_brass) matByName.mat_crusher_brass.color.set(p.trim);
    if (matByName.mat_crusher_lever) matByName.mat_crusher_lever.color.set(p.lever);
    if (matByName.mat_crusher_beacon_core) {
      matByName.mat_crusher_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_crusher_beacon_core, gHex, 0.22);
      setNightEmissive(matByName.mat_crusher_beacon_core, gHex, 1.65);
    }
    if (matByName.mat_crusher_status_led) {
      matByName.mat_crusher_status_led.color.set(gHex);
      setDayEmissive(matByName.mat_crusher_status_led, gHex, 0.25);
      setNightEmissive(matByName.mat_crusher_status_led, gHex, 1.50);
    }
  });

  const staticGroup = [];

  // 1. Heavy Anchored Plinth & Rubberized Corner Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024, 2, smoothVal, 0.96));
  const plinthMesh = markNamedPart(makeMesh('crusher_base_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  staticGroup.push(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, L.footH + 0.015, 0.20, 0.018, 2, 2.6));
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.026, 0.028, 0.032, 6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`crusher_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.11), (L.footH + 0.015) * 0.5, sz * (L.plinthD * 0.5 - 0.11));
      animGroup.add(foot);
      staticGroup.push(foot);

      const bolt = makeMesh(`crusher_anchor_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.075), L.footH + L.plinthH + 0.012, sz * (L.plinthD * 0.5 - 0.075));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  // Front Floor Guide Rails (Visualizing crusher slide bed)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.065, 0.24, 0.014, 2, 2.4));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`crusher_front_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matIron);
    rail.position.set(sx * (L.housingW * 0.34), L.footH + 0.045, L.plinthD * 0.5 + 0.09);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 2. Main Armored Hydraulic Housing & Recessed Front Cylinder Bore
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.042, 2, smoothVal, 0.96));
  const housingMesh = markNamedPart(makeMesh('crusher_housing_body', housingGeo, matArmor));
  housingMesh.position.set(0, L.housingCenterY, 0);
  animGroup.add(housingMesh);
  staticGroup.push(housingMesh);
  housingGeo.dispose();

  const frontBoreGeo = makeRecessedPanel(L.housingW * 0.82, L.housingH * 0.78, 0.09, 0.075, 0.062, 0.016, { upAxis: '+z' });
  const frontBore = markNamedPart(makeMesh('crusher_front_bore', frontBoreGeo, matIron));
  frontBore.position.set(0, L.housingCenterY, L.zFront + 0.032);
  animGroup.add(frontBore);
  staticGroup.push(frontBore);
  frontBoreGeo.dispose();

  const collarLathe = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.0],
    [L.rMainRod + 0.055, 0.0],
    [L.rMainRod + 0.055, 0.055],
    [L.rMainRod + 0.036, 0.082],
    [L.rMainRod + 0.016, 0.082],
    [0, 0.082]
  ], 16));
  const mainCollar = makeMesh('crusher_main_collar', collarLathe, matBrass);
  mainCollar.rotation.x = Math.PI * 0.5;
  mainCollar.position.set(0, L.rodY, L.zFront + 0.008);
  animGroup.add(mainCollar);
  collarLathe.dispose();

  // Side Armor Ribs & Chunky Rivets
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, L.housingH * 0.78, 0.095, 0.012, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.016, 8, 6);
  for (const sx of [-1, 1]) {
    for (const [ri, zFrac] of [[-0.28], [0.22]].entries()) {
      const rib = makeMesh(`crusher_side_rib_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, ribGeo, matIron);
      rib.position.set(sx * (L.housingW * 0.5 + 0.012), L.housingCenterY, zFrac * L.housingD);
      animGroup.add(rib);

      for (const sy of [-1, 1]) {
        const rv = makeMesh(`crusher_rivet_${sx > 0 ? 'l' : 'r'}_${ri + 1}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.housingW * 0.5 + 0.036), L.housingCenterY + sy * (L.housingH * 0.30), zFrac * L.housingD);
        animGroup.add(rv);
      }
    }
  }
  ribGeo.dispose();
  rivetGeo.dispose();

  // 3. Rear Accumulator Tank, Cooling Fins & Rear Warning Plate (Back-3/4 Polish)
  const tankLen = L.housingW * 0.64;
  const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -tankLen * 0.5],
    [L.rTank * 0.62, -tankLen * 0.5],
    [L.rTank, -tankLen * 0.36],
    [L.rTank, tankLen * 0.36],
    [L.rTank * 0.62, tankLen * 0.5],
    [0, tankLen * 0.5]
  ], 16));
  const rearTank = markNamedPart(makeMesh('crusher_rear_tank', tankGeo, matIron));
  rearTank.rotation.z = Math.PI * 0.5;
  rearTank.position.set(0, L.footH + L.plinthH + L.rTank + 0.08, L.zBack - L.rTank * 0.68);
  animGroup.add(rearTank);
  staticGroup.push(rearTank);
  tankGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, L.rTank * 2.12, L.rTank * 1.45, 0.012, 2, 2.4));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`crusher_tank_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
    strap.position.set(sx * (tankLen * 0.28), L.footH + L.plinthH + L.rTank + 0.08, L.zBack - L.rTank * 0.38);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.68, 0.036, 0.085, 0.008, 1, 2.6));
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`crusher_rear_fin_${fi + 1}`, finGeo, matIron);
    fin.position.set(0, L.housingCenterY + 0.06 + fi * 0.082, L.zBack - 0.025);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const rearPlateMat = makeCanvasDecal('mat_crusher_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HYD-PRESS MK4', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#CFD8E3';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MAX 420 BAR', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('crusher_rear_spec_plate', housingMesh, rearPlateMat, [0.34, 0.16], {
    face: '-z',
    offsetUV: [0, 0.22],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // 4. Top Spine Rib & Warning Beacon Assembly (Top-Down + Night Polish)
  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.52, 0.065, L.housingD * 0.74, 0.016, 2, 2.5));
  const topRib = makeMesh('crusher_top_rib', topRibGeo, matIron);
  topRib.position.set(0, L.topDeckY + 0.022, -0.02);
  animGroup.add(topRib);
  topRibGeo.dispose();

  const beaconZ = L.zFront - 0.22;
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.28, 0],
    [L.rBeacon * 1.18, 0.048],
    [L.rBeacon * 0.96, 0.068],
    [0, 0.068]
  ], 14));
  const beaconBase = markNamedPart(makeMesh('crusher_beacon_base', beaconBaseGeo, matIron));
  beaconBase.position.set(0, L.topDeckY + 0.045, beaconZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 0.58, 0],
    [L.rBeacon * 0.52, 0.095],
    [L.rBeacon * 0.22, 0.125],
    [0, 0.13]
  ], 12);
  const beaconCore = makeMesh('crusher_beacon_core', beaconCoreGeo, matBeaconCore, false);
  beaconCore.position.set(0, L.topDeckY + 0.105, beaconZ);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 0.94, 0],
    [L.rBeacon * 0.92, 0.105],
    [L.rBeacon * 0.65, 0.162],
    [0, 0.178]
  ], 16);
  const beaconGlass = markNamedPart(makeMesh('crusher_beacon_dome', beaconGlassGeo, matGlass, false));
  beaconGlass.position.set(0, L.topDeckY + 0.102, beaconZ);
  animGroup.add(beaconGlass);
  beaconGlassGeo.dispose();

  // Optional Structure Knob 1: Top Safety Roll Cage & Side Bumper Bars
  if (L.hasSafetyCage) {
    for (const sx of [-1, 1]) {
      const archPts = [
        [sx * (L.housingW * 0.38), L.topDeckY - 0.01, L.zFront - 0.06],
        [sx * (L.housingW * 0.36), L.topDeckY + 0.32, L.zFront - 0.12],
        [sx * (L.housingW * 0.34), L.topDeckY + 0.33, L.zBack + 0.18],
        [sx * (L.housingW * 0.38), L.topDeckY - 0.01, L.zBack + 0.10]
      ];
      const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, 0.024, 14, 8, { profile: 'round' }));
      const archMesh = markNamedPart(makeMesh(`crusher_safety_arch_${sx > 0 ? 'l' : 'r'}`, archGeo, matIron));
      animGroup.add(archMesh);
      archGeo.dispose();

      const sideBar = makeStrutBetween(
        `crusher_side_bumper_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.housingW * 0.5 + 0.075), L.footH + L.plinthH + 0.14, L.zFront - 0.10],
        [sx * (L.housingW * 0.5 + 0.075), L.footH + L.plinthH + 0.14, L.zBack + 0.10],
        0.022,
        matBrass,
        { embed: 0.02, radialSeg: 8, parent: animGroup }
      );
      void sideBar;
      makeStrutBetween(
        `crusher_side_bumper_post_f_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.housingW * 0.5 - 0.01), L.footH + L.plinthH + 0.14, L.zFront - 0.14],
        [sx * (L.housingW * 0.5 + 0.075), L.footH + L.plinthH + 0.14, L.zFront - 0.14],
        0.018,
        matIron,
        { embed: 0.015, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `crusher_side_bumper_post_b_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.housingW * 0.5 - 0.01), L.footH + L.plinthH + 0.14, L.zBack + 0.14],
        [sx * (L.housingW * 0.5 + 0.075), L.footH + L.plinthH + 0.14, L.zBack + 0.14],
        0.018,
        matIron,
        { embed: 0.015, radialSeg: 8, parent: animGroup }
      );
    }
    makeStrutBetween(
      'crusher_cage_crossbar',
      [-L.housingW * 0.35, L.topDeckY + 0.325, beaconZ],
      [L.housingW * 0.35, L.topDeckY + 0.325, beaconZ],
      0.022,
      matBrass,
      { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
  }

  // 5. Left Side (+X): Control Box & Manual Override Lever Pivot (Zeroed Rest Pose)
  const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.32, 0.24, 0.018, 2, 2.4));
  const ctrlBox = markNamedPart(makeMesh('crusher_control_box', ctrlBoxGeo, matIron));
  ctrlBox.position.set(L.housingW * 0.5 + 0.055, L.housingCenterY + 0.04, 0.02);
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.024, 10, 8);
  const statusLed = makeMesh('crusher_status_led', statusLedGeo, matStatusLed, false);
  statusLed.position.set(L.housingW * 0.5 + 0.122, L.housingCenterY + 0.13, 0.08);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [L.housingW * 0.5 + 0.11, L.housingCenterY - 0.02, -0.02],
    {
      role: 'override_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-40, 40] },
      defaultOpenRatio: extendAmount
    }
  ));
  const leverAngle = (extendAmount - 0.5) * 0.95;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [leverAngle, 0, 0] });

  const leverHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.02], [0.042, -0.02], [0.042, 0.032], [0.026, 0.045], [0, 0.045]
  ], 12));
  const leverHub = makeMesh('crusher_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = -Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('crusher_lever_shaft', [0.032, 0, 0], [0.045, 0.26, 0], 0.016, matChrome, {
    embed: 0.015, radialSeg: 8, parent: leverOffset
  });
  const knobGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.042, 12, 10));
  const leverKnob = markNamedPart(makeMesh('crusher_lever_knob', knobGeo, matLever));
  leverKnob.position.set(0.045, 0.275, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 6. Right Side (-X): Hydraulic Pressure Gauge (Circular Decal) & Flexible Hose
  const gaugeY = L.housingCenterY + 0.12;
  const gaugeZ = 0.04;
  const gaugeNeck = makeStrutBetween(
    'crusher_gauge_neck',
    [-L.housingW * 0.5 + 0.02, gaugeY, gaugeZ],
    [-L.housingW * 0.5 - 0.065, gaugeY, gaugeZ],
    0.028,
    matBrass,
    { embed: 0.015, radialSeg: 10, parent: animGroup }
  );
  void gaugeNeck;

  const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rGauge * 0.92, 0],
    [L.rGauge, 0.022],
    [L.rGauge, 0.064],
    [L.rGauge * 0.88, 0.072],
    [0, 0.072]
  ], 18));
  const gaugeBody = markNamedPart(makeMesh('crusher_pressure_gauge', gaugeGeo, matBrass));
  gaugeBody.rotation.z = Math.PI * 0.5;
  gaugeBody.position.set(-L.housingW * 0.5 - 0.055, gaugeY, gaugeZ);
  animGroup.add(gaugeBody);
  gaugeGeo.dispose();

  const gaugeDialMat = makeCanvasDecal('mat_crusher_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F5F1E6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D63B3B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -0.5, 0.65);
    ctx2d.stroke();
    for (let ti = 0; ti <= 8; ti++) {
      const a = Math.PI * 0.78 + (ti / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = '#2B313B';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.66, cy + Math.sin(a) * rad * 0.66);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.58, cy - rad * 0.26);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + rad * 0.48, w * 0.5);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.06 });
  mountSurfaceDecal('crusher_gauge_dial', gaugeBody, gaugeDialMat, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const hosePts = [
    [-L.housingW * 0.30, L.footH + L.plinthH + L.rTank + 0.08, L.zBack - L.rTank * 0.55],
    [-L.housingW * 0.5 - 0.10, L.footH + L.plinthH + 0.26, L.zBack - 0.02],
    [-L.housingW * 0.5 - 0.11, L.housingCenterY - 0.06, -0.10],
    [-L.housingW * 0.5 + 0.02, L.housingCenterY - 0.06, 0.02]
  ];
  const hoseGeo = makeTaperedTube(hosePts, L.rHose, 14, 8, { profile: 'round' });
  const hoseMesh = makeMesh('crusher_hydraulic_hose', hoseGeo, matRubber);
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  // 7. Prismatic Sliding Piston Ram Assembly (Zeroed Rest Pose + Offset Sink)
  const pistonRamPivot = markNamedPart(mountPivotAtLocal(
    'piston_ram_pivot',
    animGroup,
    [0, L.rodY, L.zFront],
    {
      role: 'piston_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      slideAxis: [0, 0, 1],
      limitsMeters: { z: [0, L.maxStroke] },
      defaultOpenRatio: extendAmount
    }
  ));
  const pistonRamOffset = makeOffsetGroup(
    pistonRamPivot,
    'piston_ram_offset',
    [0, 0, 0],
    [0, 0, extendAmount * L.maxStroke]
  );

  // Main Chrome Hydraulic Rod (guaranteed buried in housing at 100% extension & inside back wall at 0%)
  const mainRodStartZ = -(L.maxStroke + 0.14);
  const mainRodEndZ = L.ramRestZ + 0.04;
  const mainRodGeo = makeLatheProfile([
    [0, mainRodStartZ],
    [L.rMainRod, mainRodStartZ],
    [L.rMainRod, mainRodEndZ],
    [0, mainRodEndZ]
  ], 18);
  const mainRod = markNamedPart(makeMesh('piston_chrome_rod', mainRodGeo, matChrome));
  mainRod.rotation.x = Math.PI * 0.5;
  pistonRamOffset.add(mainRod);
  mainRodGeo.dispose();

  // Twin Auxiliary Stabilizer Guide Rods
  const guideStartZ = -(L.maxStroke + 0.12);
  const guideEndZ = L.ramRestZ + 0.04;
  const guideRodGeo = makeLatheProfile([
    [0, guideStartZ],
    [L.rGuideRod, guideStartZ],
    [L.rGuideRod, guideEndZ],
    [0, guideEndZ]
  ], 12);
  for (const sx of [-1, 1]) {
    const gRod = makeMesh(`piston_guide_rod_${sx > 0 ? 'l' : 'r'}`, guideRodGeo, matChrome);
    gRod.rotation.x = Math.PI * 0.5;
    gRod.position.set(sx * L.guideOffsetX, L.guideOffsetY, 0);
    pistonRamOffset.add(gRod);
  }
  guideRodGeo.dispose();

  // Heavy Chamfered Octagonal Crusher Ram Plate
  const hw = L.ramW * 0.5;
  const hh = L.ramH * 0.5;
  const ch = 0.095;
  const ramProfile = [
    [-hw + ch, -hh], [hw - ch, -hh],
    [hw, -hh + ch], [hw, hh - ch],
    [hw - ch, hh], [-hw + ch, hh],
    [-hw, hh - ch], [-hw, -hh + ch]
  ];
  const ramPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ramProfile, L.ramThick, 0.018, {
    axis: 'z',
    cornerRadius: 0.014,
    bevelSegments: 2
  }));
  const ramPlate = markNamedPart(makeMesh('crusher_ram_plate', ramPlateGeo, matIron));
  ramPlate.position.set(0, 0, L.ramRestZ + L.ramThick * 0.5);
  pistonRamOffset.add(ramPlate);
  ramPlateGeo.dispose();

  // Back Collar Mount & Gussets Bridging Rod to Ram Plate
  const ramHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ramW * 0.42, L.ramH * 0.42, 0.075, 0.016, 2, 2.5));
  const ramHub = makeMesh('crusher_ram_hub', ramHubGeo, matArmor);
  ramHub.position.set(0, 0, L.ramRestZ - 0.005);
  pistonRamOffset.add(ramHub);
  ramHubGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, L.ramH * 0.72, 0.072, 0.012, 2, 2.5));
  for (const sx of [-1, 1]) {
    const gusset = makeMesh(`crusher_ram_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matArmor);
    gusset.position.set(sx * L.guideOffsetX, 0.04, L.ramRestZ - 0.004);
    pistonRamOffset.add(gusset);
  }
  gussetGeo.dispose();

  // Front Hazard Chevron Decal on Crusher Ram Face
  const hazardDecalMat = makeCanvasDecal('mat_crusher_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stripeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2229';
    const stripeW = 42;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - h, h);
      ctx2d.lineTo(x - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1E2229';
    ctx2d.lineWidth = 18;
    ctx2d.strokeRect(9, 9, w - 18, h - 18);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(w * 0.16, h * 0.36, w * 0.68, h * 0.28);
    ctx2d.fillStyle = '#F5C443';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CRUSH ZONE', w * 0.5, h * 0.50, w * 0.60);
  }, { width: 512, height: 384, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('crusher_ram_hazard_face', ramPlate, hazardDecalMat, [L.ramW * 0.80, L.ramH * 0.76], {
    face: '+z',
    surfaceOffset: 0.005,
    parent: pistonRamOffset
  });

  // Optional Structure Knob 2: Faceted Impact Spikes vs Heavy Bumper Bars
  const ramFrontFaceZ = L.ramRestZ + L.ramThick;
  if (L.hasImpactSpikes) {
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.056, 0.115, 4)));
    for (const [si, sx] of [-0.30, 0, 0.30].entries()) {
      for (const [sj, sy] of [-0.24, 0.24].entries()) {
        const spike = makeMesh(`crusher_impact_spike_${si + 1}_${sj + 1}`, spikeGeo, matChrome);
        spike.rotation.x = Math.PI * 0.5;
        spike.rotation.y = Math.PI * 0.25;
        spike.position.set(sx * L.ramW, sy * L.ramH, ramFrontFaceZ + 0.042);
        pistonRamOffset.add(spike);
      }
    }
    spikeGeo.dispose();
  } else {
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ramW * 0.72, 0.068, 0.048, 0.014, 2, 2.4));
    for (const sy of [-1, 1]) {
      const bumper = makeMesh(`crusher_ram_bumper_${sy > 0 ? 'top' : 'bot'}`, bumperGeo, matRubber);
      bumper.position.set(0, sy * (L.ramH * 0.30), ramFrontFaceZ + 0.016);
      pistonRamOffset.add(bumper);
    }
    bumperGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', pistonRamOffset, [0, 0, ramFrontFaceZ + (L.hasImpactSpikes ? 0.10 : 0.04)], [0, 0, 0], {
    accepts: ['vfx_impact', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckY + 0.055, L.zBack + 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.plinthH + L.rTank + 0.08, L.zBack - L.rTank * 1.65], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(staticGroup, {
    name: 'col_crusher_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(ramPlate, {
    name: 'col_crusher_ram',
    type: 'box',
    parentNode: pistonRamOffset,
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