// Asset: utility_pole | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Stylized urban utility pole with crossarms, ceramic insulators, transformer drum, gooseneck street lamp & junction box.

export const meta = {
  id: 'utility_pole',
  name: 'Utility Pole',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'environmental_prop', 'customizable_colorway'],
  sceneTags: ['city', 'street', 'utility', 'pole', 'lamp', 'power', 'transformer', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cap of the utility pole for birds, beacons, or antennas',
    slot_1: 'Left crossarm insulator wire anchor for overhead power cables',
    slot_2: 'Right crossarm insulator wire anchor for overhead power cables',
    wall_mount: 'Lower pole front mount for street flyers, signs, or junction add-ons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'timber_creosote',
      options: ['timber_creosote', 'concrete_metro', 'industrial_rust']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.8,
      max: 4.2,
      step: 0.1
    },
    crossarmTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasTransformer: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Timber Utility Pole',
      values: { colorway: 'timber_creosote', accentColor: '', poleHeight: 3.6, crossarmTiers: 2, hasTransformer: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Metro Pole',
      values: { colorway: 'concrete_metro', accentColor: '', poleHeight: 2.8, crossarmTiers: 1, hasTransformer: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Industrial Feeder Pole',
      values: { colorway: 'industrial_rust', accentColor: '', poleHeight: 4.2, crossarmTiers: 2, hasTransformer: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Nighttime Streetlamp Pole',
      values: { colorway: 'timber_creosote', accentColor: '#FF9E2C', poleHeight: 3.8, crossarmTiers: 2, hasTransformer: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Single-Tier Metro Transformer',
      values: { colorway: 'concrete_metro', accentColor: '#00E5FF', poleHeight: 3.4, crossarmTiers: 1, hasTransformer: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'street_lantern_post',
    'traffic_signal_pole',
    'electric_junction_box',
    'overhead_power_cable'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['timber_creosote', 'concrete_metro', 'industrial_rust'], 'timber_creosote');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.8, 4.2, 3.6);
  const crossarmTiers = clampInt(options.crossarmTiers, 1, 2, 2);
  const hasTransformer = options.hasTransformer !== undefined ? Boolean(options.hasTransformer) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, crossarmTiers, hasTransformer, nightMode, scale: scaleVal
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
    timber_creosote: {
      pole: '#6E4A2E', arm: '#8A5E3B', concrete: '#8E959E', steel: '#A8B5C2',
      iron: '#3A424C', ceramic: '#4DA6B8', shade: '#2D5A4C', lamp: '#FFAE42',
      led: '#3FB950', cable: '#262B32'
    },
    concrete_metro: {
      pole: '#9BA3AE', arm: '#7B8490', concrete: '#777F8A', steel: '#BCC6D1',
      iron: '#434C58', ceramic: '#DCE8F2', shade: '#485666', lamp: '#7CE8FF',
      led: '#00E5FF', cable: '#2A2F38'
    },
    industrial_rust: {
      pole: '#7D5130', arm: '#6B4226', concrete: '#7D807C', steel: '#99A0A6',
      iron: '#4A3C35', ceramic: '#D48A3B', shade: '#5C3B2E', lamp: '#FF8C2E',
      led: '#FF5A36', cable: '#242428'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.timber_creosote;
  const lampHex = resolveHex(accentColor, pal.lamp);
  const ledHex = pal.led;

  const S = scaleVal;
  const poleH = poleHeight * S;
  const plinthH = 0.24 * S;
  const rPlinthBot = 0.24 * S;
  const rPlinthTop = 0.19 * S;
  const rPoleBase = 0.135 * S;
  const rPoleTop = 0.088 * S;
  const shaftY0 = plinthH - 0.02 * S;
  const shaftH = poleH - shaftY0;
  const armW = 1.24 * S;
  const armH = 0.095 * S;
  const armD = 0.095 * S;
  const topArmY = poleH - 0.26 * S;
  const armStepY = 0.44 * S;
  const lampY = poleH - 0.86 * S;
  const lampOutZ = 0.72 * S;
  const lampOutX = 0.20 * S;
  const rTank = 0.20 * S;
  const tankH = 0.62 * S;
  const tankY = Math.min(poleH - 1.38 * S, poleH * 0.60);
  const tankX = -(rPoleBase * 0.82 + rTank + 0.07 * S);
  const boxY = Math.min(1.26 * S, tankY - tankH * 0.5 - 0.24 * S);
  const signY = Math.min(1.66 * S, lampY - 0.55 * S);

  const L = strictLayout({
    S, poleH, plinthH, rPlinthBot, rPlinthTop, rPoleBase, rPoleTop,
    shaftY0, shaftH, armW, armH, armD, topArmY, armStepY,
    lampY, lampOutZ, lampOutX, rTank, tankH, tankY, tankX, boxY, signY,
    crossarmTiers, hasTransformer
  });

  const evalPoleRadius = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.shaftY0) / Math.max(0.01, L.shaftH)));
    return L.rPoleBase + (L.rPoleTop - L.rPoleBase) * t;
  };

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;
  const weatherVal = roleProfile ? roleProfile.weatheringPreset : 'subtle';

  const matConcrete = makeMat('mat_pole_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: weatherVal
  });
  const matPole = makeMat('mat_pole_shaft', 'wood_natural', {
    color: pal.pole, roughness: 0.76, metalness: 0.02,
    microKind: colorway === 'concrete_metro' ? 'stone' : 'bark', weathering: weatherVal
  });
  const matArm = makeMat('mat_pole_arm', 'wood_natural', {
    color: pal.arm, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: weatherVal
  });
  const matSteel = makeMat('mat_pole_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, weathering: weatherVal
  });
  const matIron = makeMat('mat_pole_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, weathering: weatherVal
  });
  const matShade = makeMat('mat_lamp_shade', 'primary_surface', {
    color: pal.shade, roughness: 0.42, metalness: 0.18
  });
  const matCeramic = makeMat('mat_insulator_ceramic', 'secondary_trim', {
    color: pal.ceramic, roughness: 0.14, metalness: 0.08
  });
  const matCable = makeMat('mat_power_cable', 'secondary_trim', {
    color: pal.cable, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#DFF6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matLampCore = makeMat('mat_lamp_core', 'emissive_core', {
    color: lampHex, roughness: 0.12, metalness: 0.08,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_box_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.40
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.timber_creosote;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_pole_concrete) matByName.mat_pole_concrete.color.set(p.concrete);
    if (matByName.mat_pole_shaft) matByName.mat_pole_shaft.color.set(p.pole);
    if (matByName.mat_pole_arm) matByName.mat_pole_arm.color.set(p.arm);
    if (matByName.mat_pole_steel) matByName.mat_pole_steel.color.set(p.steel);
    if (matByName.mat_pole_iron) matByName.mat_pole_iron.color.set(p.iron);
    if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
    if (matByName.mat_insulator_ceramic) matByName.mat_insulator_ceramic.color.set(p.ceramic);
    if (matByName.mat_power_cable) matByName.mat_power_cable.color.set(p.cable);
    if (matByName.mat_lamp_core) {
      matByName.mat_lamp_core.color.set(lHex);
      setDayEmissive(matByName.mat_lamp_core, lHex, 0.22);
      setNightEmissive(matByName.mat_lamp_core, lHex, 1.85);
    }
    if (matByName.mat_box_led) {
      matByName.mat_box_led.color.set(p.led);
      setDayEmissive(matByName.mat_box_led, p.led, 0.16);
      setNightEmissive(matByName.mat_box_led, p.led, 1.40);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, 0.05 * S],
    [L.rPlinthTop, L.plinthH - 0.03 * S],
    [L.rPlinthTop - 0.02 * S, L.plinthH],
    [0, L.plinthH]
  ], 12));
  const plinthMesh = markNamedPart(makeMesh('pole_concrete_plinth', plinthGeo, matConcrete));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleBase + 0.042 * S, 0],
    [L.rPoleBase + 0.042 * S, 0.026 * S],
    [L.rPoleBase + 0.022 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 12));
  const flangeMesh = makeMesh('pole_base_flange', flangeGeo, matSteel);
  flangeMesh.position.set(0, L.plinthH - 0.006 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.028 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rBolt = L.rPoleBase + 0.028 * S;
    const bolt = makeMesh(`pole_base_bolt_${i + 1}`, boltGeo, matIron);
    bolt.position.set(Math.cos(ang) * rBolt, L.plinthH + 0.024 * S, Math.sin(ang) * rBolt);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const shaftGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBase, 0],
    [L.rPoleBase * 0.94, L.shaftH * 0.28],
    [L.rPoleBase * 0.82, L.shaftH * 0.62],
    [L.rPoleTop, L.shaftH],
    [0, L.shaftH]
  ], 16);
  const shaftMesh = markNamedPart(makeMesh('pole_main_shaft', shaftGeo, matPole));
  shaftMesh.position.set(0, L.shaftY0, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleTop + 0.014 * S, 0],
    [L.rPoleTop + 0.014 * S, 0.026 * S],
    [L.rPoleTop * 0.62, 0.056 * S],
    [0, 0.068 * S]
  ], 14));
  const capMesh = markNamedPart(makeMesh('pole_top_cap', capGeo, matSteel));
  capMesh.position.set(0, L.poleH - 0.008 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const insGeo = makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.044 * S, 0.016 * S],
    [0.026 * S, 0.036 * S],
    [0.040 * S, 0.052 * S],
    [0.024 * S, 0.072 * S],
    [0.032 * S, 0.088 * S],
    [0.018 * S, 0.104 * S],
    [0, 0.108 * S]
  ], 12);

  const armNodes = [];
  const lowerArmInsulatorAnchors = [];
  let topLeftAnchor = [-L.armW * 0.42, L.topArmY + L.armH * 0.5 + 0.12 * S, L.rPoleTop + L.armD * 0.42];
  let topRightAnchor = [L.armW * 0.42, L.topArmY + L.armH * 0.5 + 0.12 * S, L.rPoleTop + L.armD * 0.42];

  for (let tier = 0; tier < L.crossarmTiers; tier++) {
    const armY = L.topArmY - tier * L.armStepY;
    const rAtArm = evalPoleRadius(armY);
    const tierW = L.armW * (tier === 0 ? 1.0 : 0.86);
    const armZ = rAtArm + L.armD * 0.42;

    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(tierW, L.armH, L.armD, 0.014 * S, {
      segments: 2, smoothness: smoothVal
    }));
    const armMesh = markNamedPart(makeMesh(`crossarm_tier_${tier + 1}`, armGeo, matArm));
    armMesh.position.set(0, armY, armZ);
    armMesh.rotation.z = (rand() - 0.5) * 0.018;
    animGroup.add(armMesh);
    armNodes.push(armMesh);
    armGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rAtArm + 0.018 * S, 0],
      [rAtArm + 0.018 * S, 0.082 * S],
      [0, 0.082 * S]
    ], 14));
    const collarMesh = makeMesh(`crossarm_collar_${tier + 1}`, collarGeo, matSteel);
    collarMesh.position.set(0, armY - 0.041 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const braceBotY = armY - 0.30 * S;
    const rAtBraceBot = evalPoleRadius(braceBotY);
    for (const [sideIdx, sx] of [-1, 1].entries()) {
      const sideTag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `crossarm_brace_${tier + 1}_${sideTag}`,
        [sx * rAtBraceBot * 0.45, braceBotY, rAtBraceBot * 0.85],
        [sx * tierW * 0.32, armY - L.armH * 0.38, armZ],
        0.013 * S,
        matSteel,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
      if (sideIdx === 0) {
        const boltBrace = makeMesh(`crossarm_brace_clamp_${tier + 1}`, makeRoundedBox(0.068 * S, 0.048 * S, 0.042 * S, 0.008 * S, 1, 2.5), matIron);
        boltBrace.position.set(0, braceBotY, rAtBraceBot + 0.012 * S);
        animGroup.add(boltBrace);
      }
    }

    const insOffsets = tier === 0
      ? [-tierW * 0.42, -tierW * 0.18, tierW * 0.18, tierW * 0.42]
      : [-tierW * 0.38, tierW * 0.38];

    insOffsets.forEach((ix, iIdx) => {
      const pinTopY = armY + L.armH * 0.5 + 0.042 * S;
      makeStrutBetween(
        `insulator_pin_${tier + 1}_${iIdx + 1}`,
        [ix, armY + L.armH * 0.32, armZ],
        [ix, pinTopY + 0.015 * S, armZ],
        0.011 * S,
        matSteel,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
      const ins = makeMesh(`ceramic_insulator_${tier + 1}_${iIdx + 1}`, insGeo, matCeramic);
      ins.position.set(ix, pinTopY, armZ);
      animGroup.add(ins);

      if (tier === 0 && iIdx === 0) topLeftAnchor = [ix, pinTopY + 0.092 * S, armZ];
      if (tier === 0 && iIdx === insOffsets.length - 1) topRightAnchor = [ix, pinTopY + 0.092 * S, armZ];
      if (tier === L.crossarmTiers - 1) {
        lowerArmInsulatorAnchors.push([ix, pinTopY + 0.088 * S, armZ]);
      }
    });
  }
  insGeo.dispose();

  const lampCollarR = evalPoleRadius(L.lampY);
  const lampCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [lampCollarR + 0.022 * S, 0],
    [lampCollarR + 0.022 * S, 0.095 * S],
    [0, 0.095 * S]
  ], 14));
  const lampCollar = makeMesh('lamp_mount_collar', lampCollarGeo, matSteel);
  lampCollar.position.set(0, L.lampY - 0.0475 * S, 0);
  animGroup.add(lampCollar);
  lampCollarGeo.dispose();

  const lampHeadPos = [L.lampOutX, L.lampY + 0.24 * S, L.lampOutZ];
  const armPts = [
    [lampCollarR * 0.25, L.lampY, lampCollarR * 0.72],
    [L.lampOutX * 0.35, L.lampY + 0.16 * S, L.lampOutZ * 0.42],
    [L.lampOutX * 0.78, L.lampY + 0.32 * S, L.lampOutZ * 0.80],
    [lampHeadPos[0], lampHeadPos[1] + 0.075 * S, lampHeadPos[2]],
    [lampHeadPos[0], lampHeadPos[1] + 0.015 * S, lampHeadPos[2]]
  ];
  const gooseneckGeo = makeTaperedTube(armPts, [0.024 * S, 0.022 * S, 0.020 * S, 0.019 * S, 0.018 * S], 18, 10, { capEnds: true });
  const gooseneckMesh = markNamedPart(makeMesh('street_lamp_arm', gooseneckGeo, matSteel));
  animGroup.add(gooseneckMesh);
  gooseneckGeo.dispose();

  makeStrutBetween(
    'street_lamp_arm_brace',
    [lampCollarR * 0.22, L.lampY - 0.24 * S, lampCollarR * 0.78],
    [L.lampOutX * 0.50, L.lampY + 0.22 * S, L.lampOutZ * 0.56],
    0.011 * S,
    matSteel,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );

  const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.092 * S],
    [0.038 * S, 0.092 * S],
    [0.056 * S, 0.068 * S],
    [0.148 * S, 0.032 * S],
    [0.185 * S, 0.008 * S],
    [0.178 * S, 0],
    [0.142 * S, 0.016 * S],
    [0.036 * S, 0.064 * S],
    [0, 0.068 * S]
  ], 16));
  const shadeMesh = markNamedPart(makeMesh('street_lamp_shade', shadeGeo, matShade));
  shadeMesh.position.set(lampHeadPos[0], lampHeadPos[1] - 0.068 * S, lampHeadPos[2]);
  animGroup.add(shadeMesh);
  shadeGeo.dispose();

  const bulbGeo = new THREE.SphereGeometry(0.052 * S, 12, 10);
  const bulbMesh = markNamedPart(makeMesh('street_lamp_bulb', bulbGeo, matLampCore, false));
  bulbMesh.scale.set(1.0, 1.25, 1.0);
  bulbMesh.position.set(lampHeadPos[0], lampHeadPos[1] - 0.072 * S, lampHeadPos[2]);
  animGroup.add(bulbMesh);
  bulbGeo.dispose();

  const globeGeo = makeLatheProfile([
    [0, 0],
    [0.072 * S, 0.016 * S],
    [0.098 * S, 0.056 * S],
    [0.104 * S, 0.098 * S],
    [0.088 * S, 0.122 * S],
    [0, 0.122 * S]
  ], 14);
  const globeMesh = makeMesh('street_lamp_globe', globeGeo, matGlass, false);
  globeMesh.position.set(lampHeadPos[0], lampHeadPos[1] - 0.145 * S, lampHeadPos[2]);
  animGroup.add(globeMesh);
  globeGeo.dispose();

  const transformerNodes = [];
  if (L.hasTransformer) {
    const rAtTankTop = evalPoleRadius(L.tankY + L.tankH * 0.28);
    const rAtTankBot = evalPoleRadius(L.tankY - L.tankH * 0.28);

    const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rTank * 0.96, 0],
      [L.rTank, 0.02 * S],
      [L.rTank, L.tankH - 0.03 * S],
      [L.rTank + 0.016 * S, L.tankH - 0.016 * S],
      [L.rTank + 0.016 * S, L.tankH + 0.012 * S],
      [L.rTank * 0.85, L.tankH + 0.038 * S],
      [0, L.tankH + 0.046 * S]
    ], 18));
    const tankMesh = markNamedPart(makeMesh('transformer_drum', tankGeo, matIron));
    tankMesh.position.set(L.tankX, L.tankY - L.tankH * 0.5, 0);
    animGroup.add(tankMesh);
    transformerNodes.push(tankMesh);
    tankGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.tankH * 0.72, 0.062 * S, 0.006 * S, 1, 2.5));
    for (let fi = 0; fi < 4; fi++) {
      const ang = Math.PI * 0.65 + fi * 0.56;
      const fin = makeMesh(`transformer_fin_${fi + 1}`, finGeo, matSteel);
      fin.position.set(
        L.tankX + Math.cos(ang) * (L.rTank + 0.014 * S),
        L.tankY,
        Math.sin(ang) * (L.rTank + 0.014 * S)
      );
      fin.rotation.y = -ang + Math.PI / 2;
      animGroup.add(fin);
      transformerNodes.push(fin);
    }
    finGeo.dispose();

    const hangerYs = [L.tankY + L.tankH * 0.28, L.tankY - L.tankH * 0.28];
    const hangerRs = [rAtTankTop, rAtTankBot];
    hangerYs.forEach((hy, hi) => {
      const hr = hangerRs[hi];
      const bandGeo = makeLatheProfile([
        [0, 0],
        [hr + 0.018 * S, 0],
        [hr + 0.018 * S, 0.044 * S],
        [0, 0.044 * S]
      ], 14);
      const band = makeMesh(`transformer_pole_band_${hi + 1}`, bandGeo, matSteel);
      band.position.set(0, hy - 0.022 * S, 0);
      animGroup.add(band);
      bandGeo.dispose();

      makeStrutBetween(
        `transformer_bracket_${hi + 1}`,
        [-hr * 0.6, hy, 0],
        [L.tankX + L.rTank * 0.65, hy, 0],
        0.022 * S,
        matSteel,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    });

    const bushGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.036 * S, 0.024 * S],
      [0.022 * S, 0.048 * S],
      [0.034 * S, 0.072 * S],
      [0.020 * S, 0.096 * S],
      [0.028 * S, 0.118 * S],
      [0.014 * S, 0.142 * S],
      [0, 0.148 * S]
    ], 12);

    const bushingAnchors = [];
    for (const [bi, bz] of [-0.072 * S, 0.072 * S].entries()) {
      const bush = makeMesh(`transformer_bushing_${bi + 1}`, bushGeo, matCeramic);
      const bx = L.tankX - 0.015 * S;
      const by = L.tankY + L.tankH * 0.5 + 0.026 * S;
      bush.position.set(bx, by, bz);
      bush.rotation.z = 0.14;
      animGroup.add(bush);
      transformerNodes.push(bush);
      bushingAnchors.push([bx - 0.02 * S, by + 0.135 * S, bz]);
    }
    bushGeo.dispose();

    const targetA = lowerArmInsulatorAnchors[0] || topLeftAnchor;
    const targetB = lowerArmInsulatorAnchors[lowerArmInsulatorAnchors.length - 1] || topRightAnchor;
    const dropTargets = [targetA, [targetA[0] * 0.45, targetA[1], targetA[2]]];
    if (lowerArmInsulatorAnchors.length >= 2) {
      dropTargets[1] = [
        targetA[0] * 0.35 + targetB[0] * 0.15,
        targetA[1] - 0.01 * S,
        targetA[2]
      ];
    }

    bushingAnchors.forEach((bPos, ci) => {
      const tPos = dropTargets[ci];
      const midX = (bPos[0] + tPos[0]) * 0.5 - 0.08 * S;
      const midY = (bPos[1] + tPos[1]) * 0.5 + 0.05 * S;
      const midZ = (bPos[2] + tPos[2]) * 0.5 + 0.06 * S;
      const dropGeo = makeTaperedTube([bPos, [midX, midY, midZ], tPos], 0.012 * S, 14, 8, { capEnds: true });
      const dropMesh = makeMesh(`transformer_drop_cable_${ci + 1}`, dropGeo, matCable);
      animGroup.add(dropMesh);
      dropGeo.dispose();
    });
  }

  const rAtBox = evalPoleRadius(L.boxY);
  const boxW = 0.16 * S;
  const boxH = 0.34 * S;
  const boxD = 0.24 * S;
  const boxGeo = makeRecessedPanel(boxW, boxH, boxD, 0.024 * S, 0.022 * S, 0.010 * S, { upAxis: '+x' });
  const boxMesh = markNamedPart(makeMesh('pole_junction_box', boxGeo, matIron));
  boxMesh.position.set(rAtBox + boxW * 0.44, L.boxY, 0);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  for (const [bi, byOff] of [-boxH * 0.32, boxH * 0.32].entries()) {
    const rBand = evalPoleRadius(L.boxY + byOff);
    const strapGeo = makeLatheProfile([
      [0, 0],
      [rBand + 0.016 * S, 0],
      [rBand + 0.016 * S, 0.026 * S],
      [0, 0.026 * S]
    ], 14);
    const strap = makeMesh(`junction_box_strap_${bi + 1}`, strapGeo, matSteel);
    strap.position.set(0, L.boxY + byOff - 0.013 * S, 0);
    animGroup.add(strap);
    strapGeo.dispose();
  }

  const ledGeo = new THREE.SphereGeometry(0.014 * S, 8, 8);
  const ledMesh = makeMesh('junction_box_status_led', ledGeo, matLed, false);
  ledMesh.position.set(rAtBox + boxW * 0.94, L.boxY + boxH * 0.24, boxD * 0.24);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const conduitTopY = L.hasTransformer ? L.tankY - L.tankH * 0.25 : L.lampY - 0.10 * S;
  const conduitPts = [
    [L.rPoleBase * 0.85, L.plinthH - 0.01 * S, -L.rPoleBase * 0.55],
    [rAtBox * 0.96, L.boxY - boxH * 0.35, -rAtBox * 0.52],
    [rAtBox + 0.03 * S, L.boxY, -0.04 * S],
    [evalPoleRadius(conduitTopY) + 0.02 * S, conduitTopY, -evalPoleRadius(conduitTopY) * 0.45]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.016 * S, 16, 8, { capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('pole_conduit_pipe', conduitGeo, matSteel));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const pegCount = 6;
  const pegY0 = L.boxY + 0.34 * S;
  const pegY1 = Math.min(L.lampY - 0.24 * S, L.poleH - 1.05 * S);
  const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  const stopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.044 * S, 0.024 * S, 0.004 * S, 1, 2.4));
  for (let pi = 0; pi < pegCount; pi++) {
    const t = pegCount > 1 ? pi / (pegCount - 1) : 0.5;
    const py = pegY0 + (pegY1 - pegY0) * t;
    const sx = pi % 2 === 0 ? 1 : -1;
    const rAtPeg = evalPoleRadius(py);
    const peg = makeMesh(`climbing_peg_${pi + 1}`, pegGeo, matSteel);
    peg.position.set(sx * (rAtPeg + 0.038 * S), py, -0.02 * S);
    animGroup.add(peg);

    const stop = makeMesh(`climbing_peg_stop_${pi + 1}`, stopGeo, matSteel);
    stop.position.set(sx * (rAtPeg + 0.084 * S), py + 0.014 * S, -0.02 * S);
    animGroup.add(stop);
  }
  pegGeo.dispose();
  stopGeo.dispose();

  const rAtSign = evalPoleRadius(L.signY);
  const signW = 0.21 * S;
  const signH = 0.25 * S;
  const signD = 0.022 * S;
  const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.006 * S, 1, 2.4));
  const signPlate = markNamedPart(makeMesh('pole_caution_sign', signPlateGeo, matSteel));
  signPlate.position.set(0, L.signY, rAtSign + signD * 0.35);
  animGroup.add(signPlate);
  signPlateGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_pole_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5C42F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(14, 14, w - 28, 52);
    ctx2d.fillStyle = '#F5C42F';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, 42, w - 40);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.52, 82);
    ctx2d.lineTo(w * 0.34, 152);
    ctx2d.lineTo(w * 0.50, 152);
    ctx2d.lineTo(w * 0.42, 206);
    ctx2d.lineTo(w * 0.68, 134);
    ctx2d.lineTo(w * 0.51, 134);
    ctx2d.closePath();
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fill();
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, 228, w - 36);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.12 });

  mountSurfaceDecal('pole_caution_decal', signPlate, matHazardDecal, [signW * 0.88, signH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matTagDecal = makeCanvasDecal('mat_pole_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EEF2F5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 44px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UP-042', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.08 });

  mountSurfaceDecal('junction_box_id_decal', boxMesh, matTagDecal, [boxD * 0.62, boxH * 0.24], {
    face: '+x',
    offsetUV: [0, -0.04 * S],
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.022 * S,
    parent: animGroup
  });

  addSocket('top_stack', animGroup, [0, L.poleH + 0.062 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, topLeftAnchor, [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('slot_2', animGroup, topRightAnchor, [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.signY - 0.36 * S, evalPoleRadius(L.signY - 0.36 * S) + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, shaftMesh, capMesh], {
    name: 'col_pole_shaft',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(armNodes, {
    name: 'col_pole_crossarms',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasTransformer && transformerNodes.length > 0) {
    addAutoCollider(transformerNodes, {
      name: 'col_pole_transformer',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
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