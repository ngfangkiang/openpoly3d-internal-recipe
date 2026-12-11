// Asset: two_wheel_farm_cart | Pack: farm | OpenPoly3D V1.0 Recipe
// Two-wheel wooden farm cart with rolling spoked wheels, hinged tailgate, harvest cargo, and storm lantern.

export const meta = {
  id: 'two_wheel_farm_cart',
  name: 'Two-Wheel Farm Cart',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'rolling_wheels',
    'hinged_tailgate',
    'cargo_carrier',
    'night_lantern',
    'customizable_colorway'
  ],
  sceneTags: ['farm', 'cart', 'wagon', 'wooden', 'harvest', 'rural', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cargo_slot_1: 'Forward center of cart deck for crates, sacks, or harvest props',
    cargo_slot_2: 'Rear center of cart deck for barrels, hay bales, or pickups',
    hitch_front: 'Front yoke crossbar anchor for draft animal reins or hand-pull attachment',
    top_stack: 'Top of front headboard for lanterns, farm signs, or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harvest_oak',
      options: ['harvest_oak', 'barn_red', 'weathered_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bedLength: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.25,
      max: 1.85,
      step: 0.1
    },
    hasHarvestCargo: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tailgateOpen: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harvest Oak Cart',
      values: {
        colorway: 'harvest_oak',
        accentColor: '',
        bedLength: 1.55,
        hasHarvestCargo: true,
        tailgateOpen: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Empty Handcart',
      values: {
        colorway: 'weathered_pine',
        accentColor: '',
        bedLength: 1.25,
        hasHarvestCargo: false,
        tailgateOpen: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Barn Red Wagon',
      values: {
        colorway: 'barn_red',
        accentColor: '',
        bedLength: 1.85,
        hasHarvestCargo: true,
        tailgateOpen: 0.5,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Delivery',
      values: {
        colorway: 'harvest_oak',
        accentColor: '#FF9E2C',
        bedLength: 1.65,
        hasHarvestCargo: true,
        tailgateOpen: 0.8,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Empty Utility Cart',
      values: {
        colorway: 'barn_red',
        accentColor: '#FFBE42',
        bedLength: 1.45,
        hasHarvestCargo: false,
        tailgateOpen: 0.9,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'wooden_farm_barn',
    'golden_hay_bale_stack',
    'farm_scarecrow_post',
    'harvest_pumpkin_patch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferWorldTerrainRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harvest_oak', 'barn_red', 'weathered_pine'], 'harvest_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bedLength = clamp(options.bedLength, 1.25, 1.85, 1.55);
  const hasHarvestCargo = options.hasHarvestCargo !== undefined ? Boolean(options.hasHarvestCargo) : true;
  const tailgateOpen = clamp(options.tailgateOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bedLength, hasHarvestCargo, tailgateOpen, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    harvest_oak: {
      woodMain: '#9C6B3F',
      woodDark: '#6B4423',
      iron: '#3A414A',
      brass: '#D4A24C',
      hay: '#E2B857',
      burlap: '#C7A97B',
      pumpkin: '#E87424',
      apple: '#C93B4B',
      leaf: '#4E8C3A',
      glow: '#FF9E2C'
    },
    barn_red: {
      woodMain: '#A63E3A',
      woodDark: '#5D3922',
      iron: '#333942',
      brass: '#DFA94B',
      hay: '#E5BF60',
      burlap: '#CBB084',
      pumpkin: '#EB7E2A',
      apple: '#D9434F',
      leaf: '#4A8938',
      glow: '#FFAE38'
    },
    weathered_pine: {
      woodMain: '#8A7860',
      woodDark: '#594A39',
      iron: '#404752',
      brass: '#C99848',
      hay: '#DFB654',
      burlap: '#BFA47A',
      pumpkin: '#E06E22',
      apple: '#C43D49',
      leaf: '#528A3F',
      glow: '#FFB74D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harvest_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = 0.44 * S;
  const wheelW = 0.085 * S;
  const bedW = 1.06 * S;
  const bedL = bedLength * S;
  const bedHalfW = bedW * 0.5;
  const bedHalfL = bedL * 0.5;
  const axleY = rWheel;
  const axleZ = -0.06 * S;
  const wheelTrackHalf = bedHalfW + 0.145 * S;
  const frameBeamH = 0.085 * S;
  const frameBeamW = 0.075 * S;
  const frameCenterY = axleY + 0.105 * S;
  const frameBotY = frameCenterY - frameBeamH * 0.5;
  const deckThick = 0.042 * S;
  const bedFloorTopY = frameCenterY + frameBeamH * 0.5 + deckThick;
  const sideWallH = 0.50 * S;
  const railThick = 0.044 * S;
  const shaftLen = 1.02 * S;
  const rHub = 0.095 * S;
  const rSpoke = 0.022 * S;

  const L = strictLayout({
    S,
    rWheel,
    wheelW,
    bedW,
    bedL,
    bedHalfW,
    bedHalfL,
    axleY,
    axleZ,
    wheelTrackHalf,
    frameBeamH,
    frameBeamW,
    frameCenterY,
    frameBotY,
    deckThick,
    bedFloorTopY,
    sideWallH,
    railThick,
    shaftLen,
    rHub,
    rSpoke,
    hasHarvestCargo
  });

  const matWoodMain = makeMat('mat_cart_wood_main', 'wood_natural', {
    color: pal.woodMain,
    roughness: 0.74,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matWheelWood = makeMat('mat_cart_wheel_wood', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.76,
    metalness: 0.02,
    aoAxis: 'radial_y'
  });
  const matWheelIron = makeMat('mat_cart_wheel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    aoAxis: 'radial_y'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matHay = makeMat('mat_cart_hay', 'cloth_accent', {
    color: pal.hay,
    roughness: 0.88,
    metalness: 0.01,
    microKind: 'woven_basket'
  });
  const matBurlap = makeMat('mat_cart_burlap', 'cloth_accent', {
    color: pal.burlap,
    roughness: 0.86,
    metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matPumpkin = makeMat('mat_cart_pumpkin', 'primary_surface', {
    color: pal.pumpkin,
    roughness: 0.44,
    metalness: 0.02
  });
  const matApple = makeMat('mat_cart_apple', 'primary_surface', {
    color: pal.apple,
    roughness: 0.38,
    metalness: 0.02
  });
  const matLeaf = makeMat('mat_cart_leaf', 'primary_surface', {
    color: pal.leaf,
    roughness: 0.72,
    metalness: 0.02
  });
  const matLanternGlow = makeMat('mat_cart_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harvest_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_wood_main) matByName.mat_cart_wood_main.color.set(p.woodMain);
    if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cart_wheel_wood) matByName.mat_cart_wheel_wood.color.set(p.woodDark);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_wheel_iron) matByName.mat_cart_wheel_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_lantern_glow) {
      matByName.mat_cart_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cart_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cart_lantern_glow, gHex, 1.55);
    }
  });

  const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
    role: 'cart_chassis',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-15, 15] }
  }));

  // ---- Undercarriage: Axle Beam, Bolsters, Longitudinal Chassis Beams & Pull Shafts ----
  const axleBeamLen = (L.wheelTrackHalf - 0.055 * S) * 2;
  const axleBeam = markNamedPart(makeMesh(
    'cart_axle_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(axleBeamLen, 0.11 * S, 0.11 * S, 0.02 * S, 2, 2.5)),
    matWoodDark
  ));
  axleBeam.position.set(0, L.axleY, L.axleZ);
  chassisPivot.add(axleBeam);

  makeStrutBetween(
    'cart_axle_spindle',
    [-(L.wheelTrackHalf + 0.02 * S), L.axleY, L.axleZ],
    [L.wheelTrackHalf + 0.02 * S, L.axleY, L.axleZ],
    0.032 * S,
    matIron,
    { parent: chassisPivot, embed: 0.02 * S, radialSeg: 10 }
  );

  const collarGeo = makeLatheProfile([
    [0, -0.028 * S], [0.068 * S, -0.028 * S], [0.072 * S, 0], [0.068 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const collar = makeMesh(`axle_collar_${sgn > 0 ? 'l' : 'r'}`, collarGeo, matIron);
    collar.rotation.z = Math.PI * 0.5;
    collar.position.set(sgn * (L.wheelTrackHalf - 0.075 * S), L.axleY, L.axleZ);
    chassisPivot.add(collar);
  }
  collarGeo.dispose();

  const frameX = L.bedHalfW - 0.11 * S;
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameBeamW, L.frameBeamH, L.bedL + 0.12 * S, 0.015 * S, 2, 2.5));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const beam = makeMesh(`chassis_beam_${tag}`, beamGeo, matWoodDark);
    beam.position.set(sgn * frameX, L.frameCenterY, 0.02 * S);
    chassisPivot.add(beam);

    // Sculpted forward pulling shafts curving slightly inward and upward for comfortable grip
    const shaftPts = [
      [sgn * frameX, L.frameCenterY, L.bedHalfL - 0.04 * S],
      [sgn * (frameX - 0.03 * S), L.frameCenterY + 0.03 * S, L.bedHalfL + L.shaftLen * 0.36],
      [sgn * (frameX - 0.08 * S), L.frameCenterY + 0.09 * S, L.bedHalfL + L.shaftLen * 0.74],
      [sgn * (frameX - 0.10 * S), L.frameCenterY + 0.12 * S, L.bedHalfL + L.shaftLen]
    ];
    const shaftGeo = makeTaperedTube(shaftPts, [0.038 * S, 0.034 * S, 0.030 * S, 0.026 * S], 14, 10, {
      profile: 'round',
      capEnds: true
    });
    const shaftMesh = markNamedPart(makeMesh(`pull_shaft_${tag}`, shaftGeo, matWoodDark));
    chassisPivot.add(shaftMesh);
    shaftGeo.dispose();

    const gripBand = makeMesh(`shaft_grip_${tag}`, makeRoundedBox(0.062 * S, 0.062 * S, 0.16 * S, 0.02 * S, 2, 2.4), matIron);
    gripBand.position.set(sgn * (frameX - 0.096 * S), L.frameCenterY + 0.115 * S, L.bedHalfL + L.shaftLen - 0.09 * S);
    gripBand.rotation.x = -0.10;
    chassisPivot.add(gripBand);
  }
  beamGeo.dispose();

  // Front yoke crossbar between the two shafts
  const yokeZ = L.bedHalfL + L.shaftLen * 0.42;
  const yokeY = L.frameCenterY + 0.042 * S;
  const yokeBar = makeMesh(
    'shaft_yoke_crossbar',
    bakeConvexEdgeHighlight(makeRoundedBox((frameX - 0.02 * S) * 2, 0.056 * S, 0.062 * S, 0.012 * S, 2, 2.5)),
    matWoodDark
  );
  yokeBar.position.set(0, yokeY, yokeZ);
  chassisPivot.add(yokeBar);

  const hitchRing = makeMesh('front_hitch_ring', new THREE.TorusGeometry(0.042 * S, 0.010 * S, 8, 14), matIron);
  hitchRing.rotation.x = Math.PI * 0.5;
  hitchRing.position.set(0, yokeY, yokeZ + 0.045 * S);
  chassisPivot.add(hitchRing);

  // Transverse bolster bearers under bed
  const bolsterGeo = makeRoundedBox(L.bedW - 0.04 * S, 0.062 * S, 0.072 * S, 0.012 * S, 1, 2.6);
  for (const [bi, bz] of [[1, -L.bedHalfL + 0.12 * S], [2, L.axleZ], [3, L.bedHalfL - 0.12 * S]]) {
    const bolster = makeMesh(`chassis_bolster_${bi}`, bolsterGeo, matWoodDark);
    bolster.position.set(0, L.frameCenterY + 0.008 * S, bz);
    chassisPivot.add(bolster);
  }
  bolsterGeo.dispose();

  // Front resting prop-stand legs touching ground y = 0 so cart stands level
  const legZ = L.bedHalfL - 0.14 * S;
  const legH = L.frameBotY + 0.02 * S;
  const propLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, legH, 0.062 * S, 0.012 * S, 1, 2.6));
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.095 * S, 0.008 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const propLeg = makeMesh(`front_prop_leg_${tag}`, propLegGeo, matWoodDark);
    propLeg.position.set(sgn * frameX, legH * 0.5, legZ);
    chassisPivot.add(propLeg);

    const footPad = makeMesh(`front_prop_foot_${tag}`, footPadGeo, matIron);
    footPad.position.set(sgn * frameX, 0.013 * S, legZ);
    chassisPivot.add(footPad);

    makeStrutBetween(
      `prop_leg_brace_${tag}`,
      [sgn * frameX, legH * 0.48, legZ],
      [sgn * frameX, L.frameBotY + 0.01 * S, legZ - 0.24 * S],
      0.016 * S,
      matIron,
      { parent: chassisPivot, embed: 0.02 * S, radialSeg: 8 }
    );
  }
  propLegGeo.dispose();
  footPadGeo.dispose();

  // ---- Two Spoked Wooden Wheels (Zeroed Rest Pose, Local [0, 0, 0] Spin Center) ----
  const rFelloeInner = L.rWheel - 0.082 * S;
  const rFelloeOuter = L.rWheel - 0.018 * S;
  const halfWheelW = L.wheelW * 0.5;
  const felloeGeo = makeLatheProfile([
    [rFelloeInner, -halfWheelW * 0.88],
    [rFelloeInner, halfWheelW * 0.88],
    [rFelloeInner + 0.012 * S, halfWheelW],
    [rFelloeOuter, halfWheelW],
    [rFelloeOuter, -halfWheelW],
    [rFelloeInner + 0.012 * S, -halfWheelW],
    [rFelloeInner, -halfWheelW * 0.88]
  ], 20);
  const tireBandGeo = makeLatheProfile([
    [rFelloeOuter - 0.004 * S, -halfWheelW * 1.04],
    [rFelloeOuter - 0.004 * S, halfWheelW * 1.04],
    [L.rWheel, halfWheelW * 0.96],
    [L.rWheel, -halfWheelW * 0.96],
    [rFelloeOuter - 0.004 * S, -halfWheelW * 1.04]
  ], 20);
  const hubGeo = makeLatheProfile([
    [0, -0.095 * S],
    [0.068 * S, -0.095 * S],
    [L.rHub, -0.048 * S],
    [L.rHub, 0.048 * S],
    [0.066 * S, 0.095 * S],
    [0, 0.095 * S]
  ], 14);
  const hubCapGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.046 * S, 0.036 * S],
    [0.022 * S, 0.052 * S],
    [0, 0.055 * S]
  ], 12);
  const boltGeo = new THREE.SphereGeometry(0.012 * S, 6, 5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wheelPivot = markNamedPart(mountPivotAtLocal(
      `wheel_${tag}_pivot`,
      chassisPivot,
      [sgn * L.wheelTrackHalf, L.axleY, L.axleZ],
      {
        role: 'wheel_roll',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
      }
    ));

    const felloe = makeMesh(`wheel_felloe_${tag}`, felloeGeo, matWheelWood);
    felloe.rotation.z = Math.PI * 0.5;
    wheelPivot.add(felloe);

    const tire = makeMesh(`wheel_iron_tire_${tag}`, tireBandGeo, matWheelIron);
    tire.rotation.z = Math.PI * 0.5;
    wheelPivot.add(tire);

    const hub = makeMesh(`wheel_hub_${tag}`, hubGeo, matWheelWood);
    hub.rotation.z = Math.PI * 0.5;
    wheelPivot.add(hub);

    const hubCap = makeMesh(`wheel_hub_cap_${tag}`, hubCapGeo, matBrass);
    hubCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    hubCap.position.set(sgn * 0.092 * S, 0, 0);
    wheelPivot.add(hubCap);

    const spokeCount = 8;
    for (let si = 0; si < spokeCount; si++) {
      const ang = (si / spokeCount) * Math.PI * 2;
      const sy = Math.sin(ang);
      const sz = Math.cos(ang);
      makeStrutBetween(
        `wheel_spoke_${tag}_${si + 1}`,
        [0, sy * (L.rHub * 0.72), sz * (L.rHub * 0.72)],
        [0, sy * (rFelloeInner + 0.022 * S), sz * (rFelloeInner + 0.022 * S)],
        [L.rSpoke * 1.15, L.rSpoke * 0.85],
        matWheelWood,
        { parent: wheelPivot, embed: 0.015 * S, radialSeg: 8 }
      );

      const bolt = makeMesh(`wheel_bolt_${tag}_${si + 1}`, boltGeo, matWheelIron);
      bolt.position.set(sgn * (halfWheelW * 0.96), sy * (rFelloeInner + 0.032 * S), sz * (rFelloeInner + 0.032 * S));
      wheelPivot.add(bolt);
    }
  }
  felloeGeo.dispose();
  tireBandGeo.dispose();
  hubGeo.dispose();
  hubCapGeo.dispose();
  boltGeo.dispose();

  // ---- Planked Cart Bed Deck ----
  const plankCount = 6;
  const plankGap = 0.008 * S;
  const plankW = (L.bedW - plankGap * (plankCount - 1)) / plankCount;
  const deckY = L.bedFloorTopY - L.deckThick * 0.5;
  const deckPlankGeo = makeRoundedBox(plankW, L.deckThick, L.bedL, 0.008 * S, 1, 2.5);
  for (let pi = 0; pi < plankCount; pi++) {
    const px = -L.bedHalfW + plankW * 0.5 + pi * (plankW + plankGap);
    const plank = makeMesh(`bed_deck_plank_${pi + 1}`, deckPlankGeo, pi % 2 === 0 ? matWoodMain : matWoodDark);
    plank.position.set(px, deckY + (rand() - 0.5) * 0.003 * S, 0);
    plank.rotation.z = (rand() - 0.5) * 0.014;
    chassisPivot.add(plank);
  }
  deckPlankGeo.dispose();

  // ---- Side Stake Posts, Slatted Side Rails & Iron Corner Brackets ----
  const postCount = 4;
  const postW = 0.058 * S;
  const postH = L.sideWallH + 0.055 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW, postH, postW, 0.010 * S, 1, 2.6, 0.92));
  const sideRailGeo = makeRoundedBox(L.railThick, 0.115 * S, L.bedL + 0.02 * S, 0.010 * S, 2, 2.45);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 6, 5);

  let heroSideRailL = null;
  let heroSideRailR = null;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wallX = sgn * (L.bedHalfW - L.railThick * 0.5);

    for (let k = 0; k < postCount; k++) {
      const pz = -L.bedHalfL + 0.045 * S + (k / (postCount - 1)) * (L.bedL - 0.09 * S);
      const post = makeMesh(`side_post_${tag}_${k + 1}`, postGeo, matWoodDark);
      post.position.set(wallX, L.bedFloorTopY + postH * 0.5 - 0.03 * S, pz);
      chassisPivot.add(post);

      const strap = makeMesh(`post_bracket_${tag}_${k + 1}`, bracketGeo, matIron);
      strap.position.set(wallX + sgn * 0.008 * S, L.bedFloorTopY + 0.02 * S, pz);
      chassisPivot.add(strap);
    }

    for (const [ri, ry] of [[1, 0.11 * S], [2, 0.27 * S], [3, 0.43 * S]]) {
      const rail = makeMesh(`side_rail_${tag}_${ri}`, sideRailGeo, matWoodMain);
      rail.position.set(wallX + sgn * 0.006 * S, L.bedFloorTopY + ry, 0);
      chassisPivot.add(rail);
      if (ri === 2 && sgn > 0) heroSideRailL = rail;
      if (ri === 2 && sgn < 0) heroSideRailR = rail;
    }

    // Iron side fender rub-rail & rivets along lower edge
    const rubRail = makeMesh(`side_iron_trim_${tag}`, makeRoundedBox(0.018 * S, 0.036 * S, L.bedL + 0.03 * S, 0.005 * S, 1, 2.8), matIron);
    rubRail.position.set(wallX + sgn * (L.railThick * 0.5 + 0.006 * S), L.bedFloorTopY - 0.01 * S, 0);
    chassisPivot.add(rubRail);

    for (const rz of [-L.bedHalfL + 0.12 * S, 0, L.bedHalfL - 0.12 * S]) {
      const rv = makeMesh(`side_rivet_${tag}_${rz > 0 ? 'f' : rz < 0 ? 'b' : 'm'}`, rivetGeo, matBrass);
      rv.position.set(wallX + sgn * (L.railThick * 0.5 + 0.016 * S), L.bedFloorTopY - 0.01 * S, rz);
      chassisPivot.add(rv);
    }
  }
  postGeo.dispose();
  sideRailGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // ---- Front Headboard ----
  const frontPlankGeo = makeRoundedBox(L.bedW - 0.04 * S, 0.125 * S, L.railThick, 0.010 * S, 2, 2.45);
  let frontHeroPlank = null;
  for (const [fi, fy] of [[1, 0.11 * S], [2, 0.27 * S], [3, 0.43 * S]]) {
    const fPlank = makeMesh(`front_headboard_plank_${fi}`, frontPlankGeo, matWoodMain);
    fPlank.position.set(0, L.bedFloorTopY + fy, L.bedHalfL - L.railThick * 0.5);
    chassisPivot.add(fPlank);
    if (fi === 2) frontHeroPlank = fPlank;
  }
  frontPlankGeo.dispose();

  const frontCap = markNamedPart(makeMesh(
    'front_headboard_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.04 * S, 0.052 * S, 0.072 * S, 0.012 * S, 2, 2.5)),
    matWoodDark
  ));
  frontCap.position.set(0, L.bedFloorTopY + L.sideWallH + 0.015 * S, L.bedHalfL - L.railThick * 0.5);
  chassisPivot.add(frontCap);

  // ---- 512px Hand-Painted Farm Emblem Decal on Side & Front ----
  const farmCrestMat = makeCanvasDecal('mat_farm_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5D3922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VALLEY FARM', w * 0.5, h * 0.44, w - 64);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('EST. HARVEST CO.', w * 0.5, h * 0.74, w - 80);
  }, { width: 512, height: 160, roughness: 0.42, metalness: 0.12 });

  if (heroSideRailL) {
    mountSurfaceDecal('cart_crest_decal_l', heroSideRailL, farmCrestMat, [0.46 * S, 0.105 * S], {
      face: '+x',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: chassisPivot
    });
  }
  if (heroSideRailR) {
    mountSurfaceDecal('cart_crest_decal_r', heroSideRailR, farmCrestMat, [0.46 * S, 0.105 * S], {
      face: '-x',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: chassisPivot
    });
  }
  if (frontHeroPlank) {
    mountSurfaceDecal('cart_crest_decal_front', frontHeroPlank, farmCrestMat, [0.40 * S, 0.105 * S], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: chassisPivot
    });
  }

  // ---- Articulated Rear Tailgate (Opens Outward Toward -Z via Negative X Rotation) ----
  const tailgatePivot = markNamedPart(mountPivotAtLocal(
    'tailgate_pivot',
    chassisPivot,
    [0, L.bedFloorTopY, -L.bedHalfL + 0.015 * S],
    {
      role: 'tailgate_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-110, 0] },
      defaultOpenRatio: tailgateOpen
    }
  ));
  const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_open_offset', {
    rot: [-tailgateOpen * 1.65, 0, 0]
  });

  const gateW = L.bedW - L.railThick * 2 - 0.03 * S;
  const gatePlankGeo = makeRoundedBox(gateW, 0.12 * S, L.railThick * 0.92, 0.009 * S, 2, 2.45);
  for (const [gi, gy] of [[1, 0.105 * S], [2, 0.255 * S], [3, 0.405 * S]]) {
    const gPlank = makeMesh(`tailgate_plank_${gi}`, gatePlankGeo, matWoodMain);
    gPlank.position.set(0, gy, 0);
    tailgateOffset.add(gPlank);
  }
  gatePlankGeo.dispose();

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.sideWallH - 0.02 * S, 0.056 * S, 0.009 * S, 1, 2.6));
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.18 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const stile = makeMesh(`tailgate_stile_${tag}`, stileGeo, matWoodDark);
    stile.position.set(sgn * (gateW * 0.38), (L.sideWallH - 0.02 * S) * 0.5 + 0.02 * S, -0.008 * S);
    tailgateOffset.add(stile);

    const hinge = makeMesh(`tailgate_hinge_strap_${tag}`, hingeGeo, matIron);
    hinge.position.set(sgn * (gateW * 0.38), 0.08 * S, -0.028 * S);
    tailgateOffset.add(hinge);

    const latchPin = makeMesh(`tailgate_latch_${tag}`, makeRoundedBox(0.026 * S, 0.075 * S, 0.032 * S, 0.006 * S, 1, 2.6), matBrass);
    latchPin.position.set(sgn * (gateW * 0.48), L.sideWallH - 0.08 * S, -0.015 * S);
    tailgateOffset.add(latchPin);
  }
  stileGeo.dispose();
  hingeGeo.dispose();

  // ---- Hero Asymmetric Accent 1: Hanging Brass Storm Lantern on Front-Left Corner (+X, +Z) ----
  const hookBaseX = L.bedHalfW - 0.02 * S;
  const hookBaseY = L.bedFloorTopY + L.sideWallH + 0.02 * S;
  const hookBaseZ = L.bedHalfL - 0.04 * S;
  const lanternHookPts = [
    [hookBaseX, hookBaseY - 0.04 * S, hookBaseZ],
    [hookBaseX + 0.03 * S, hookBaseY + 0.24 * S, hookBaseZ + 0.04 * S],
    [hookBaseX + 0.12 * S, hookBaseY + 0.34 * S, hookBaseZ + 0.11 * S],
    [hookBaseX + 0.18 * S, hookBaseY + 0.28 * S, hookBaseZ + 0.15 * S]
  ];
  const hookGeo = makeTaperedTube(lanternHookPts, 0.014 * S, 12, 8, { profile: 'round', capEnds: true });
  const lanternHook = markNamedPart(makeMesh('lantern_shepherd_hook', hookGeo, matIron));
  chassisPivot.add(lanternHook);
  hookGeo.dispose();

  const lantX = hookBaseX + 0.18 * S;
  const lantTopY = hookBaseY + 0.26 * S;
  const lantZ = hookBaseZ + 0.15 * S;
  const lanternBase = makeMesh('lantern_base_dish', makeLatheProfile([
    [0, 0], [0.068 * S, 0.006 * S], [0.074 * S, 0.028 * S], [0.056 * S, 0.046 * S], [0, 0.046 * S]
  ], 12), matBrass);
  lanternBase.position.set(lantX, lantTopY - 0.22 * S, lantZ);
  chassisPivot.add(lanternBase);

  const lanternCore = markNamedPart(makeMesh('lantern_glow_core', makeLatheProfile([
    [0, 0], [0.048 * S, 0.005 * S], [0.056 * S, 0.058 * S], [0.044 * S, 0.115 * S], [0, 0.12 * S]
  ], 12), matLanternGlow, false));
  lanternCore.position.set(lantX, lantTopY - 0.178 * S, lantZ);
  chassisPivot.add(lanternCore);

  const lanternCap = makeMesh('lantern_hood_cap', makeLatheProfile([
    [0, 0], [0.078 * S, 0.004 * S], [0.052 * S, 0.042 * S], [0.028 * S, 0.064 * S], [0, 0.070 * S]
  ], 12), matBrass);
  lanternCap.position.set(lantX, lantTopY - 0.062 * S, lantZ);
  chassisPivot.add(lanternCap);

  makeStrutBetween(
    'lantern_bail_link',
    [lantX, lantTopY + 0.025 * S, lantZ],
    [lantX, lantTopY - 0.01 * S, lantZ],
    0.008 * S,
    matIron,
    { parent: chassisPivot, embed: 0.01 * S, radialSeg: 6 }
  );

  // ---- Hero Asymmetric Accent 2: Side-Mounted Farm Pitchfork on Right Rail (-X) ----
  const forkX = -(L.bedHalfW + 0.036 * S);
  const forkY = L.bedFloorTopY + 0.28 * S;
  makeStrutBetween(
    'side_pitchfork_handle',
    [forkX, forkY - 0.02 * S, -L.bedHalfL + 0.16 * S],
    [forkX, forkY + 0.03 * S, L.bedHalfL - 0.12 * S],
    0.016 * S,
    matWoodDark,
    { parent: chassisPivot, embed: 0.01 * S, radialSeg: 8 }
  );
  const forkCross = makeMesh('side_pitchfork_head', makeRoundedBox(0.024 * S, 0.16 * S, 0.030 * S, 0.006 * S, 1, 2.6), matIron);
  forkCross.position.set(forkX, forkY + 0.03 * S, L.bedHalfL - 0.10 * S);
  chassisPivot.add(forkCross);
  for (const dy of [-0.062 * S, 0, 0.062 * S]) {
    makeStrutBetween(
      `pitchfork_tine_${dy > 0 ? 't' : dy < 0 ? 'b' : 'm'}`,
      [forkX, forkY + 0.03 * S + dy, L.bedHalfL - 0.09 * S],
      [forkX, forkY + 0.03 * S + dy, L.bedHalfL + 0.13 * S],
      [0.009 * S, 0.004 * S],
      matIron,
      { parent: chassisPivot, embed: 0.01 * S, radialSeg: 6 }
    );
  }
  for (const hz of [-0.26 * S, 0.28 * S]) {
    const toolHook = makeMesh(`tool_hook_${hz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.048 * S, 0.032 * S, 0.028 * S, 0.006 * S, 1, 2.6), matIron);
    toolHook.position.set(forkX + 0.018 * S, forkY, hz);
    chassisPivot.add(toolHook);
  }

  // ---- Toggleable Harvest Cargo (Structure Knob: hasHarvestCargo) ----
  if (L.hasHarvestCargo) {
    const innerHalfW = L.bedHalfW - L.railThick - 0.04 * S;
    const innerHalfL = L.bedHalfL - L.railThick - 0.05 * S;

    // 1. Two chunky golden hay bales toward the rear-left and mid-right
    const baleW = Math.min(0.46 * S, innerHalfW * 0.92);
    const baleH = 0.34 * S;
    const baleD = Math.min(0.62 * S, innerHalfL * 0.84);
    const baleGeo = makeRoundedBox(baleW, baleH, baleD, 0.055 * S, 2, 2.3);
    const twineGeo = makeRoundedBox(baleW + 0.016 * S, baleH + 0.016 * S, 0.024 * S, 0.006 * S, 1, 2.6);

    const bale1Pos = [innerHalfW - baleW * 0.5 - 0.01 * S, L.bedFloorTopY + baleH * 0.5 - 0.006 * S, -innerHalfL + baleD * 0.5 + 0.03 * S];
    const bale1 = markNamedPart(makeMesh('cargo_hay_bale_1', baleGeo, matHay));
    bale1.position.set(bale1Pos[0], bale1Pos[1], bale1Pos[2]);
    bale1.rotation.y = 0.04;
    chassisPivot.add(bale1);
    for (const tz of [-baleD * 0.24, baleD * 0.24]) {
      const tw = makeMesh(`hay_bale1_twine_${tz > 0 ? 'f' : 'b'}`, twineGeo, matWoodDark);
      tw.position.set(bale1Pos[0], bale1Pos[1], bale1Pos[2] + tz);
      tw.rotation.y = 0.04;
      chassisPivot.add(tw);
    }

    const bale2Pos = [-innerHalfW + baleW * 0.5 + 0.01 * S, L.bedFloorTopY + baleH * 0.5 - 0.006 * S, -innerHalfL + baleD * 0.5 + 0.06 * S];
    const bale2 = makeMesh('cargo_hay_bale_2', baleGeo, matHay);
    bale2.position.set(bale2Pos[0], bale2Pos[1], bale2Pos[2]);
    bale2.rotation.y = -0.05;
    chassisPivot.add(bale2);
    for (const tz of [-baleD * 0.24, baleD * 0.24]) {
      const tw = makeMesh(`hay_bale2_twine_${tz > 0 ? 'f' : 'b'}`, twineGeo, matWoodDark);
      tw.position.set(bale2Pos[0], bale2Pos[1], bale2Pos[2] + tz);
      tw.rotation.y = -0.05;
      chassisPivot.add(tw);
    }
    baleGeo.dispose();
    twineGeo.dispose();

    // 2. Tied burlap grain sack perched atop the rear hay bales
    const sackGeo = makeSmoothBlob(0.19 * S, {
      wSeg: 12, hSeg: 10, amp: 0.08, freq: 2.5, scaleX: 1.35, scaleY: 0.78, scaleZ: 1.12, seed: 11
    });
    const grainSack = markNamedPart(makeMesh('cargo_grain_sack', sackGeo, matBurlap));
    grainSack.position.set(0.02 * S, L.bedFloorTopY + baleH + 0.115 * S, -innerHalfL + baleD * 0.52);
    grainSack.rotation.set(0.06, 0.22, -0.08);
    chassisPivot.add(grainSack);
    sackGeo.dispose();

    // 3. Forward-left wooden apple crate filled with glossy harvest apples
    const crateW = 0.40 * S;
    const crateH = 0.28 * S;
    const crateD = 0.42 * S;
    const crateX = innerHalfW - crateW * 0.5 - 0.02 * S;
    const crateZ = innerHalfL - crateD * 0.5 - 0.04 * S;
    const crateMesh = markNamedPart(makeMesh('cargo_apple_crate', makeRoundedBox(crateW, crateH, crateD, 0.02 * S, 2, 2.5), matWoodDark));
    crateMesh.position.set(crateX, L.bedFloorTopY + crateH * 0.5 - 0.005 * S, crateZ);
    crateMesh.rotation.y = -0.06;
    chassisPivot.add(crateMesh);

    const rApple = 0.058 * S;
    const appleGeo = makeSmoothBlob(rApple, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.04, scaleY: 0.92, scaleZ: 1.04, seed: 3 });
    for (const [ai, ax, ay, az] of [
      [1, -0.09, 0.02, -0.08],
      [2, 0.07, 0.02, -0.09],
      [3, -0.08, 0.02, 0.08],
      [4, 0.08, 0.02, 0.07],
      [5, 0.0, 0.08, 0.0]
    ]) {
      const apple = makeMesh(`cargo_apple_${ai}`, appleGeo, matApple);
      apple.position.set(crateX + ax * S, L.bedFloorTopY + crateH + ay * S, crateZ + az * S);
      chassisPivot.add(apple);
    }
    appleGeo.dispose();

    // 4. Two plump harvest pumpkins on forward-right deck & atop hay
    const rPumpkin = 0.165 * S;
    const pumpkinGeo = makeSmoothBlob(rPumpkin, {
      wSeg: 12, hSeg: 9, amp: 0.07, freq: 4.5, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.15, seed: 19
    });
    const stemPts = [
      [0, 0, 0],
      [0.012 * S, 0.045 * S, 0.01 * S],
      [0.036 * S, 0.078 * S, 0.018 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.022 * S, 0.015 * S, 0.009 * S], 6, 6, { capEnds: true });

    const p1X = -innerHalfW + rPumpkin * 1.15 + 0.01 * S;
    const p1Y = L.bedFloorTopY + rPumpkin * 0.74;
    const p1Z = innerHalfL - rPumpkin * 1.25 - 0.03 * S;
    const pumpkin1 = markNamedPart(makeMesh('cargo_pumpkin_1', pumpkinGeo, matPumpkin));
    pumpkin1.position.set(p1X, p1Y, p1Z);
    chassisPivot.add(pumpkin1);
    const stem1 = makeMesh('cargo_pumpkin_stem_1', stemGeo, matLeaf);
    stem1.position.set(p1X, p1Y + rPumpkin * 0.68, p1Z);
    chassisPivot.add(stem1);

    const p2X = bale1Pos[0] - 0.02 * S;
    const p2Y = L.bedFloorTopY + baleH + rPumpkin * 0.58;
    const p2Z = bale1Pos[2] + 0.04 * S;
    const pumpkin2 = makeMesh('cargo_pumpkin_2', pumpkinGeo, matPumpkin);
    pumpkin2.position.set(p2X, p2Y, p2Z);
    pumpkin2.scale.set(0.82, 0.82, 0.82);
    pumpkin2.rotation.y = 0.7;
    chassisPivot.add(pumpkin2);
    const stem2 = makeMesh('cargo_pumpkin_stem_2', stemGeo, matLeaf);
    stem2.position.set(p2X, p2Y + rPumpkin * 0.56, p2Z);
    stem2.scale.set(0.82, 0.82, 0.82);
    chassisPivot.add(stem2);

    pumpkinGeo.dispose();
    stemGeo.dispose();
  }

  // ---- Standard Semantic Sockets & Analytical Colliders ----
  addSocket('cargo_slot_1', chassisPivot, [0, L.bedFloorTopY, L.bedHalfL * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cargo_slot_2', chassisPivot, [0, L.bedFloorTopY, -L.bedHalfL * 0.38], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('hitch_front', chassisPivot, [0, yokeY, yokeZ + 0.06 * S], [0, 0, 0], {
    accepts: ['reins_anchor', 'tool']
  });
  addSocket('top_stack', chassisPivot, [0, L.bedFloorTopY + L.sideWallH + 0.045 * S, L.bedHalfL - L.railThick * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addCollider({
    name: 'col_cart_body',
    type: 'box',
    parentNode: chassisPivot,
    center: [0, (L.bedFloorTopY + L.sideWallH) * 0.5, 0],
    halfExtents: [L.wheelTrackHalf + L.wheelW * 0.55, (L.bedFloorTopY + L.sideWallH) * 0.5, L.bedHalfL + 0.05 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_cart_shafts',
    type: 'box',
    parentNode: chassisPivot,
    center: [0, L.frameCenterY + 0.05 * S, L.bedHalfL + L.shaftLen * 0.5],
    halfExtents: [frameX + 0.05 * S, 0.14 * S, L.shaftLen * 0.5],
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