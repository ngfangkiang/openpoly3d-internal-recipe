// Asset: arctic_sled | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Stylized polar expedition dogsled with curved ash runners, hinged cargo chest, snow brake claw & brass storm lantern.
// Rig: hinge_mechanism (lid_pivot, brake_pivot, lantern_pivot) | Align: bottom-only | Forward: +Z

export const meta = {
  id: 'arctic_sled',
  name: 'Arctic Expedition Sled',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'illuminated_lantern'],
  sceneTags: ['arctic', 'sled', 'expedition', 'winter', 'camping', 'outdoor', 'wood', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside expedition cargo chest cavity or center deck bay for supply drops and gear',
    top_stack: 'Top of cargo chest lid or forward sled deck for stacking extra packs and props',
    seat_point: 'Rear musher standing footplate and handlebar station for driver/rider',
    reins_anchor: 'Front forged tow ring on brush bow for sled dog harness traces'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_ash',
      options: ['nordic_ash', 'polar_rescue', 'frost_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sledLength: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.65,
      max: 2.55,
      step: 0.15
    },
    hasCargoPack: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Expedition Sled',
      values: { colorway: 'nordic_ash', accentColor: '', sledLength: 2.10, hasCargoPack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sprint Sled',
      values: { colorway: 'frost_birch', accentColor: '', sledLength: 1.65, hasCargoPack: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Polar Cargo Sled',
      values: { colorway: 'polar_rescue', accentColor: '', sledLength: 2.55, hasCargoPack: true, openAmount: 0.5, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Aurora Night Patrol',
      values: { colorway: 'polar_rescue', accentColor: '#FF9E2C', sledLength: 2.25, hasCargoPack: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unladen Frost Runner',
      values: { colorway: 'frost_birch', accentColor: '#00E5FF', sledLength: 1.95, hasCargoPack: false, openAmount: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arctic_supply_crate',
    'expedition_camp_tent',
    'brass_storm_lantern',
    'wooden_snowshoes'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_ash', 'polar_rescue', 'frost_birch'], 'nordic_ash');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sledLength = clamp(options.sledLength, 1.65, 2.55, 2.10);
  const hasCargoPack = options.hasCargoPack !== undefined ? Boolean(options.hasCargoPack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, sledLength, hasCargoPack, openAmount, nightMode, scale: scaleVal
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
    nordic_ash:   { wood: '#9C6B3F', darkWood: '#6E4726', canvas: '#C93B4B', leather: '#5A3A22', fur: '#EEF5FB', iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', flame: '#FF9E2C' },
    polar_rescue: { wood: '#B85432', darkWood: '#6A2E1E', canvas: '#E07A2F', leather: '#4B3222', fur: '#FFF6E5', iron: '#343B44', steel: '#C2CDD8', brass: '#E2B24C', flame: '#FF9E2C' },
    frost_birch:  { wood: '#C8A982', darkWood: '#82674A', canvas: '#2F6FD6', leather: '#4E392B', fur: '#EEF5FB', iron: '#444E5C', steel: '#C8D6E4', brass: '#C9A86A', flame: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_ash;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const sledL = sledLength * S;
  const zRear = -sledL * 0.46;
  const zFront = sledL * 0.54;
  const zCurveStart = zFront - 0.36 * S;
  const zDeckRear = zRear + 0.34 * S;
  const zDeckFront = zCurveStart - 0.04 * S;
  const deckLen = Math.max(0.72 * S, zDeckFront - zDeckRear);
  const deckMidZ = (zDeckRear + zDeckFront) * 0.5;
  const runnerHalfX = 0.27 * S;
  const rRunner = 0.024 * S;
  const runnerY = 0.026 * S;
  const deckY = 0.23 * S;
  const deckTopY = deckY + 0.028 * S;
  const railY = 0.54 * S;
  const handleY = 0.92 * S;
  const rRail = 0.018 * S;
  const chestW = 0.44 * S;
  const chestH = 0.24 * S;
  const chestD = Math.min(0.56 * S, deckLen * 0.54);
  const chestLidH = 0.085 * S;
  const chestArchH = 0.065 * S;
  const cargoZ = zDeckRear + chestD * 0.5 + 0.08 * S;
  const lidHingeY = deckTopY + chestH;
  const lidHingeZ = cargoZ - chestD * 0.5;
  const rBedroll = 0.115 * S;
  const bedrollZ = cargoZ + chestD * 0.5 + rBedroll + 0.032 * S;
  const brakeZ = zRear + 0.24 * S;
  const brakeY = deckY - 0.03 * S;
  const lanternX = -(runnerHalfX + 0.095 * S);
  const lanternY = handleY - 0.05 * S;
  const lanternZ = zDeckRear - 0.02 * S;

  const L = strictLayout({
    S, sledL, zRear, zFront, zCurveStart, zDeckRear, zDeckFront, deckLen, deckMidZ,
    runnerHalfX, rRunner, runnerY, deckY, deckTopY, railY, handleY, rRail,
    chestW, chestH, chestD, chestLidH, chestArchH, cargoZ, lidHingeY, lidHingeZ,
    rBedroll, bedrollZ, brakeZ, brakeY, lanternX, lanternY, lanternZ
  });

  const matWood = makeMat('mat_sled_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset });
  const matDarkWood = makeMat('mat_sled_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02 });
  const matLeather = makeMat('mat_sled_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'leather' });
  const matCanvas = makeMat('mat_sled_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold' });
  const matFur = makeMat('mat_sled_fur', 'cloth_accent', { color: pal.fur, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cloth' });
  const matIron = makeMat('mat_sled_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matSteel = makeMat('mat_sled_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matBrass = makeMat('mat_sled_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matGlass = makeMat('mat_sled_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matFlame = makeMat('mat_sled_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.10,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_ash;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_sled_wood) matByName.mat_sled_wood.color.set(p.wood);
    if (matByName.mat_sled_dark_wood) matByName.mat_sled_dark_wood.color.set(p.darkWood);
    if (matByName.mat_sled_leather) matByName.mat_sled_leather.color.set(p.leather);
    if (matByName.mat_sled_canvas) matByName.mat_sled_canvas.color.set(p.canvas);
    if (matByName.mat_sled_fur) matByName.mat_sled_fur.color.set(p.fur);
    if (matByName.mat_sled_iron) matByName.mat_sled_iron.color.set(p.iron);
    if (matByName.mat_sled_steel) matByName.mat_sled_steel.color.set(p.steel);
    if (matByName.mat_sled_brass) matByName.mat_sled_brass.color.set(p.brass);
    if (matByName.mat_sled_flame) {
      matByName.mat_sled_flame.color.set(fHex);
      setDayEmissive(matByName.mat_sled_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_sled_flame, fHex, 1.55);
    }
  });

  // 1. Twin Curved Ash Runners + Steel Glide Shoes + Standing Footplates
  const footplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.28 * S, 0.005 * S, 1, 2.6));
  const lashingGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.044 * S, 0.010 * S, 2, 2.3);
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.runnerHalfX;
    const runnerPts = [
      [xPos, L.runnerY, L.zRear],
      [xPos, L.runnerY, L.zDeckRear],
      [xPos, L.runnerY, L.deckMidZ],
      [xPos, L.runnerY, L.zCurveStart],
      [xPos, L.runnerY + 0.075 * S, L.zCurveStart + 0.16 * S],
      [xPos, L.runnerY + 0.22 * S, L.zFront - 0.06 * S],
      [xPos, L.runnerY + 0.36 * S, L.zFront],
      [xPos, L.runnerY + 0.42 * S, L.zFront - 0.06 * S]
    ];
    const runnerGeo = makeTaperedTube(runnerPts, L.rRunner, 28, 8, {
      profile: 'rect', aspect: 0.65, normalHint: [0, 1, 0]
    });
    const runnerMesh = markNamedPart(makeMesh(`sled_runner_${tag}`, runnerGeo, matWood));
    animGroup.add(runnerMesh);
    runnerGeo.dispose();

    const shoePts = [
      [xPos, 0.009 * S, L.zRear + 0.02 * S],
      [xPos, 0.009 * S, L.deckMidZ],
      [xPos, 0.009 * S, L.zCurveStart],
      [xPos, 0.072 * S, L.zCurveStart + 0.16 * S],
      [xPos, 0.212 * S, L.zFront - 0.045 * S]
    ];
    const shoeGeo = makeTaperedTube(shoePts, 0.016 * S, 20, 6, {
      profile: 'rect', aspect: 0.42, normalHint: [0, 1, 0]
    });
    const shoeMesh = makeMesh(`sled_shoe_${tag}`, shoeGeo, matSteel);
    animGroup.add(shoeMesh);
    shoeGeo.dispose();

    const footplate = makeMesh(`musher_footplate_${tag}`, footplateGeo, matIron);
    footplate.position.set(xPos, L.runnerY + 0.020 * S, L.zRear + 0.16 * S);
    animGroup.add(footplate);
  }
  footplateGeo.dispose();

  // 2. Stanchions, Crossbars, Leather Lashings & Slatted Cargo Deck
  const stanchionCount = 4;
  const stanchionGeo = makeRoundedBox(0.032 * S, L.deckY - L.runnerY + 0.024 * S, 0.034 * S, 0.007 * S, 2, 2.4);
  const crossbarGeo = makeRoundedBox(L.runnerHalfX * 2 + 0.065 * S, 0.028 * S, 0.038 * S, 0.007 * S, 2, 2.4);

  for (let i = 0; i < stanchionCount; i++) {
    const t = i / (stanchionCount - 1);
    const zSt = L.zDeckRear + t * L.deckLen;
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const st = makeMesh(`sled_stanchion_${tag}_${i + 1}`, stanchionGeo, matDarkWood);
      st.position.set(sx * L.runnerHalfX, (L.runnerY + L.deckY) * 0.5, zSt);
      animGroup.add(st);

      const lashBot = makeMesh(`sled_lashing_bot_${tag}_${i + 1}`, lashingGeo, matLeather);
      lashBot.position.set(sx * L.runnerHalfX, L.runnerY + 0.018 * S, zSt);
      animGroup.add(lashBot);

      const lashTop = makeMesh(`sled_lashing_top_${tag}_${i + 1}`, lashingGeo, matLeather);
      lashTop.position.set(sx * L.runnerHalfX, L.deckY - 0.004 * S, zSt);
      animGroup.add(lashTop);
    }

    const cb = makeMesh(`sled_crossbar_${i + 1}`, crossbarGeo, matDarkWood);
    cb.position.set(0, L.deckY, zSt);
    animGroup.add(cb);
  }
  stanchionGeo.dispose();
  crossbarGeo.dispose();

  const slatCount = 5;
  const slatGeo = makeRoundedBox(0.072 * S, 0.018 * S, L.deckLen + 0.06 * S, 0.005 * S, 1, 2.5);
  for (let i = 0; i < slatCount; i++) {
    const frac = i / (slatCount - 1) - 0.5;
    const slatX = frac * (L.runnerHalfX * 1.72);
    const slat = makeMesh(`sled_deck_slat_${i + 1}`, slatGeo, i % 2 === 0 ? matWood : matDarkWood);
    slat.position.set(slatX, L.deckY + 0.019 * S, L.deckMidZ);
    slat.rotation.z = (rand() - 0.5) * 0.018;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 3. Upper Basket Side Rails, Rear Musher Handlebar, Pickets & Front Brush Bow
  const picketGeo = makeRoundedBox(0.024 * S, L.railY - L.deckY + 0.025 * S, 0.026 * S, 0.006 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xRail = sx * (L.runnerHalfX + 0.022 * S);
    const railPts = [
      [sx * L.runnerHalfX, L.runnerY + 0.36 * S, L.zFront - 0.02 * S],
      [xRail, L.railY - 0.06 * S, L.zDeckFront + 0.06 * S],
      [xRail, L.railY, L.deckMidZ],
      [xRail, L.railY + 0.03 * S, L.zDeckRear + 0.08 * S],
      [sx * (L.runnerHalfX - 0.01 * S), L.handleY - 0.04 * S, L.zDeckRear - 0.02 * S]
    ];
    const railGeo = makeTaperedTube(railPts, L.rRail, 22, 8, { profile: 'round' });
    const railMesh = markNamedPart(makeMesh(`sled_side_rail_${tag}`, railGeo, matWood));
    animGroup.add(railMesh);
    railGeo.dispose();

    const rearPost = makeStrutBetween(
      `sled_rear_upright_${tag}`,
      [sx * L.runnerHalfX, L.runnerY + 0.01 * S, L.zDeckRear],
      [sx * (L.runnerHalfX - 0.01 * S), L.handleY - 0.02 * S, L.zDeckRear - 0.02 * S],
      [0.020 * S, 0.017 * S],
      matDarkWood,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    rearPost.castShadow = true;

    for (let pi = 1; pi <= 2; pi++) {
      const pFrac = pi / 3;
      const pZ = L.zDeckRear + pFrac * L.deckLen;
      const picket = makeMesh(`sled_picket_${tag}_${pi}`, picketGeo, matDarkWood);
      picket.position.set(xRail - sx * 0.008 * S, (L.deckY + L.railY) * 0.5, pZ);
      animGroup.add(picket);

      const rivet = makeMesh(`sled_rail_rivet_${tag}_${pi}`, rivetGeo, matBrass);
      rivet.position.set(xRail + sx * 0.016 * S, L.railY, pZ);
      animGroup.add(rivet);
    }
  }
  picketGeo.dispose();

  const handlePts = [
    [-L.runnerHalfX + 0.01 * S, L.handleY - 0.04 * S, L.zDeckRear - 0.02 * S],
    [-L.runnerHalfX * 0.72, L.handleY + 0.02 * S, L.zDeckRear - 0.04 * S],
    [0, L.handleY + 0.03 * S, L.zDeckRear - 0.05 * S],
    [L.runnerHalfX * 0.72, L.handleY + 0.02 * S, L.zDeckRear - 0.04 * S],
    [L.runnerHalfX - 0.01 * S, L.handleY - 0.04 * S, L.zDeckRear - 0.02 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.019 * S, 18, 8, { profile: 'round' });
  const handleMesh = markNamedPart(makeMesh('sled_handlebar', handleGeo, matWood));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripPts = [
    [-L.runnerHalfX * 0.52, L.handleY + 0.025 * S, L.zDeckRear - 0.046 * S],
    [0, L.handleY + 0.03 * S, L.zDeckRear - 0.05 * S],
    [L.runnerHalfX * 0.52, L.handleY + 0.025 * S, L.zDeckRear - 0.046 * S]
  ];
  const gripGeo = makeTaperedTube(gripPts, 0.023 * S, 12, 8, { profile: 'round' });
  animGroup.add(makeMesh('sled_handlebar_grip', gripGeo, matLeather));
  gripGeo.dispose();

  // Front Curved Brush Bow + Braces + Forged Tow Ring
  const bowPts = [
    [-L.runnerHalfX, L.runnerY + 0.34 * S, L.zFront - 0.03 * S],
    [-L.runnerHalfX * 0.85, L.runnerY + 0.34 * S, L.zFront + 0.11 * S],
    [0, L.runnerY + 0.33 * S, L.zFront + 0.16 * S],
    [L.runnerHalfX * 0.85, L.runnerY + 0.34 * S, L.zFront + 0.11 * S],
    [L.runnerHalfX, L.runnerY + 0.34 * S, L.zFront - 0.03 * S]
  ];
  const bowGeo = makeTaperedTube(bowPts, 0.018 * S, 20, 8, { profile: 'round' });
  const brushBow = markNamedPart(makeMesh('sled_brush_bow', bowGeo, matWood));
  animGroup.add(brushBow);
  bowGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `sled_bow_brace_${tag}`,
      [sx * L.runnerHalfX, L.runnerY + 0.09 * S, L.zCurveStart + 0.14 * S],
      [sx * L.runnerHalfX * 0.65, L.runnerY + 0.33 * S, L.zFront + 0.12 * S],
      0.013 * S,
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const towCollar = makeMesh('sled_tow_collar', makeRoundedBox(0.062 * S, 0.044 * S, 0.048 * S, 0.008 * S, 1, 2.8), matBrass);
  towCollar.position.set(0, L.runnerY + 0.33 * S, L.zFront + 0.16 * S);
  animGroup.add(towCollar);

  const towRing = markNamedPart(makeMesh('sled_tow_ring', new THREE.TorusGeometry(0.038 * S, 0.009 * S, 8, 16), matIron));
  towRing.rotation.x = Math.PI * 0.5;
  towRing.position.set(0, L.runnerY + 0.33 * S, L.zFront + 0.21 * S);
  animGroup.add(towRing);

  // 4. Articulated Rear Snow Brake Claw (brake_pivot)
  const brakePivot = markNamedPart(mountPivotAtLocal('brake_pivot', animGroup, [0, L.brakeY, L.brakeZ], {
    role: 'brake_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 38] },
    defaultOpenRatio: openAmount * 0.35
  }));
  const brakeOffset = makeOffsetGroup(brakePivot, 'brake_deploy_offset', { rot: [openAmount * 0.32, 0, 0] });

  const brakeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerHalfX * 1.92, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const brakeBar = makeMesh('brake_crossbar', brakeBarGeo, matIron);
  brakeOffset.add(brakeBar);
  brakeBarGeo.dispose();

  const brakePedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.018 * S, 0.11 * S, 0.005 * S, 1, 2.6));
  const brakePedal = makeMesh('brake_pedal', brakePedalGeo, matBrass);
  brakePedal.position.set(0, 0.015 * S, -0.055 * S);
  brakeOffset.add(brakePedal);
  brakePedalGeo.dispose();

  const clawPts = [
    [-0.016 * S, 0.015 * S], [0.016 * S, 0.015 * S],
    [0.014 * S, -0.095 * S], [0.0, -0.145 * S], [-0.018 * S, -0.085 * S]
  ];
  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.016 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const claw = makeMesh(`brake_claw_${sx > 0 ? 'l' : 'r'}`, clawGeo, matSteel);
    claw.position.set(sx * 0.068 * S, -0.01 * S, -0.045 * S);
    brakeOffset.add(claw);
  }
  clawGeo.dispose();

  // 5. Swinging Brass Storm Lantern on Right Rear Upright (Asymmetric Hero Focal + Night Mode)
  const armPts = [
    [-L.runnerHalfX + 0.01 * S, L.handleY - 0.12 * S, L.zDeckRear - 0.02 * S],
    [-L.runnerHalfX - 0.055 * S, L.handleY - 0.02 * S, L.zDeckRear - 0.02 * S],
    [L.lanternX, L.lanternY + 0.025 * S, L.lanternZ]
  ];
  const armGeo = makeTaperedTube(armPts, 0.011 * S, 14, 8, { profile: 'round' });
  animGroup.add(makeMesh('lantern_bracket_arm', armGeo, matIron));
  armGeo.dispose();

  const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternX, L.lanternY, L.lanternZ], {
    role: 'lantern_pendulum',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-22, 22] },
    idleMotion: { swayAmpDeg: 5, swayHz: 0.65 }
  }));

  const lanternLoop = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 6, 12), matBrass);
  lanternLoop.position.set(0, -0.012 * S, 0);
  lanternPivot.add(lanternLoop);

  const lanternCapGeo = makeLatheProfile([
    [0, 0.0], [0.056 * S, 0.0], [0.052 * S, 0.022 * S],
    [0.028 * S, 0.052 * S], [0.018 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const lanternCap = markNamedPart(makeMesh('lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(0, -0.095 * S, 0);
  lanternPivot.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0.0], [0.054 * S, 0.0], [0.060 * S, 0.018 * S],
    [0.048 * S, 0.042 * S], [0, 0.042 * S]
  ], 14);
  const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(0, -0.245 * S, 0);
  lanternPivot.add(lanternBase);
  lanternBaseGeo.dispose();

  const globeGeo = makeLatheProfile([
    [0, 0.0], [0.040 * S, 0.0], [0.048 * S, 0.055 * S],
    [0.044 * S, 0.095 * S], [0.036 * S, 0.112 * S], [0, 0.112 * S]
  ], 14);
  const lanternGlobe = makeMesh('lantern_glass_globe', globeGeo, matGlass, false);
  lanternGlobe.position.set(0, -0.205 * S, 0);
  lanternPivot.add(lanternGlobe);
  globeGeo.dispose();

  const flameGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 0.78, scaleY: 1.45, scaleZ: 0.78, seed: 11 });
  const lanternFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
  lanternFlame.position.set(0, -0.158 * S, 0);
  lanternPivot.add(lanternFlame);
  flameGeo.dispose();

  for (let ci = 0; ci < 4; ci++) {
    const ang = (ci * Math.PI) / 2 + Math.PI / 4;
    const cx = Math.cos(ang) * 0.052 * S;
    const cz = Math.sin(ang) * 0.052 * S;
    makeStrutBetween(
      `lantern_cage_bar_${ci + 1}`,
      [cx, -0.095 * S, cz],
      [cx, -0.210 * S, cz],
      0.004 * S,
      matIron,
      { embed: 0.006 * S, radialSeg: 6, parent: lanternPivot }
    );
  }

  // 6. Left-Side Asymmetric Expedition Ice Axe strapped to Rail
  const axeX = L.runnerHalfX + 0.048 * S;
  const axeShaft = makeStrutBetween(
    'expedition_ice_axe_shaft',
    [axeX, L.railY - 0.06 * S, L.deckMidZ - 0.24 * S],
    [axeX, L.railY + 0.02 * S, L.deckMidZ + 0.24 * S],
    0.012 * S,
    matDarkWood,
    { embed: 0.0, radialSeg: 8, parent: animGroup }
  );
  axeShaft.castShadow = true;

  const axePickPts = [
    [-0.10 * S, 0.015 * S], [0.06 * S, 0.020 * S],
    [0.08 * S, -0.012 * S], [0.01 * S, -0.018 * S], [-0.11 * S, -0.028 * S]
  ];
  const axeHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(axePickPts, 0.018 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const axeHead = markNamedPart(makeMesh('expedition_ice_axe_head', axeHeadGeo, matSteel));
  axeHead.position.set(axeX, L.railY + 0.025 * S, L.deckMidZ + 0.22 * S);
  animGroup.add(axeHead);
  axeHeadGeo.dispose();

  for (const sz of [-0.14 * S, 0.14 * S]) {
    const strap = makeMesh(`axe_strap_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.046 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.4), matLeather);
    strap.position.set(L.runnerHalfX + 0.036 * S, L.railY - 0.02 * S + (sz > 0 ? 0.02 * S : -0.02 * S), L.deckMidZ + sz);
    animGroup.add(strap);
  }

  // 7. Structure Knob: Hinged Expedition Supply Chest + Bedroll + Straps (hasCargoPack)
  let topStackHost = animGroup;
  let topStackPos = [0, L.deckTopY + 0.008 * S, L.deckMidZ];
  let interiorPos = [0, L.deckTopY + 0.08 * S, L.deckMidZ];

  if (hasCargoPack) {
    const chestBaseGeo = makeRecessedPanel(L.chestW, L.chestH, L.chestD, 0.036 * S, L.chestH * 0.72, 0.010 * S, { upAxis: '+y' });
    const chestBase = markNamedPart(makeMesh('cargo_chest_base', chestBaseGeo, matDarkWood));
    chestBase.position.set(0, L.deckTopY + L.chestH * 0.5, L.cargoZ);
    animGroup.add(chestBase);
    chestBaseGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.chestH + 0.008 * S, 0.032 * S, 0.006 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const corner = makeMesh(`cargo_chest_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
        corner.position.set(sx * (L.chestW * 0.5 - 0.010 * S), L.deckTopY + L.chestH * 0.5, L.cargoZ + sz * (L.chestD * 0.5 - 0.010 * S));
        animGroup.add(corner);
      }
    }
    cornerGeo.dispose();

    const lockPlate = makeMesh('cargo_chest_lock', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.018 * S, 0.006 * S, 1, 2.8)), matBrass);
    lockPlate.position.set(0, L.lidHingeY - 0.035 * S, L.cargoZ + L.chestD * 0.5 + 0.008 * S);
    animGroup.add(lockPlate);

    const lockGem = makeMesh('cargo_chest_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matFlame, false);
    lockGem.position.set(0, L.lidHingeY - 0.035 * S, L.cargoZ + L.chestD * 0.5 + 0.020 * S);
    animGroup.add(lockGem);

    const matExpeditionDecal = makeCanvasDecal('mat_sled_expedition_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2E2318';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARCTIC EXP.', w * 0.5, h * 0.42, w - 36);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('UNIT 04-N', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('cargo_chest_stencil', chestBase, matExpeditionDecal, [0.22 * S, 0.105 * S], {
      face: '+z',
      offsetUV: [0, -0.045 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    // Interior Expedition Gear inside hollow chest
    const blanketGeo = makeSmoothBlob(L.chestW * 0.28, { wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.5, scaleX: 1.25, scaleY: 0.36, scaleZ: 0.95, seed: 3 });
    const blanket = makeMesh('cargo_interior_blanket', blanketGeo, matCanvas);
    blanket.position.set(-0.04 * S, L.deckTopY + L.chestH * 0.46, L.cargoZ);
    animGroup.add(blanket);
    blanketGeo.dispose();

    const scrollGeo = makeTaperedTube([[-0.12 * S, 0, 0], [0.12 * S, 0, 0]], 0.026 * S, 8, 8, { profile: 'round' });
    const mapScroll = makeMesh('cargo_interior_map_scroll', scrollGeo, matFur);
    mapScroll.position.set(0.03 * S, L.deckTopY + L.chestH * 0.66, L.cargoZ + 0.06 * S);
    mapScroll.rotation.y = 0.25;
    animGroup.add(mapScroll);
    scrollGeo.dispose();

    // Articulated Hollow Vaulted Chest Lid (lid_pivot)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-95, 0] },
      defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

    const lidGeo = makeVaultedChestBox(L.chestW, L.chestW * 1.02, L.chestLidH, L.chestD, L.chestD * 1.02, L.chestArchH, {
      hollow: true, wallThickness: 0.026 * S
    });
    const lidMesh = markNamedPart(makeMesh('cargo_chest_lid', lidGeo, matWood));
    lidMesh.position.set(0, L.chestLidH * 0.5, L.chestD * 0.5);
    lidOffset.add(lidMesh);
    lidGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
      0.046 * S, 0.048 * S, L.chestLidH + 0.012 * S, L.chestD + 0.018 * S, L.chestD + 0.020 * S, L.chestArchH + 0.010 * S,
      { hollow: true, wallThickness: 0.020 * S }
    ));
    for (const [bi, bx] of [[1, -L.chestW * 0.30], [2, L.chestW * 0.30]]) {
      const band = makeMesh(`cargo_lid_band_${bi}`, bandGeo, matBrass);
      band.position.set(bx, L.chestLidH * 0.5, L.chestD * 0.5);
      lidOffset.add(band);
    }
    bandGeo.dispose();

    topStackHost = lidOffset;
    topStackPos = [0, L.chestLidH + L.chestArchH, L.chestD * 0.5];
    interiorPos = [0, L.deckTopY + L.chestH * 0.56, L.cargoZ];

    // Forward Rolled Canvas & Fur Bedroll (spaced cleanly forward of chest)
    const bedrollPts = [
      [-L.chestW * 0.52, L.deckTopY + L.rBedroll * 0.92, L.bedrollZ],
      [0, L.deckTopY + L.rBedroll * 0.96, L.bedrollZ],
      [L.chestW * 0.52, L.deckTopY + L.rBedroll * 0.92, L.bedrollZ]
    ];
    const bedrollGeo = makeTaperedTube(bedrollPts, [L.rBedroll * 0.94, L.rBedroll, L.rBedroll * 0.94], 14, 12, { profile: 'round' });
    const bedroll = markNamedPart(makeMesh('cargo_fur_bedroll', bedrollGeo, matCanvas));
    animGroup.add(bedroll);
    bedrollGeo.dispose();

    const furCoreGeo = makeTaperedTube(
      [[-L.chestW * 0.55, L.deckTopY + L.rBedroll * 0.92, L.bedrollZ], [L.chestW * 0.55, L.deckTopY + L.rBedroll * 0.92, L.bedrollZ]],
      L.rBedroll * 0.62, 10, 10, { profile: 'round' }
    );
    animGroup.add(makeMesh('cargo_bedroll_fur_core', furCoreGeo, matFur));
    furCoreGeo.dispose();

    for (const [si, sx] of [[1, -L.chestW * 0.28], [2, L.chestW * 0.28]]) {
      const cinchRing = makeMesh(`cargo_bedroll_strap_${si}`, new THREE.TorusGeometry(L.rBedroll * 1.03, 0.011 * S, 6, 16), matLeather);
      cinchRing.rotation.y = Math.PI * 0.5;
      cinchRing.position.set(sx, L.deckTopY + L.rBedroll * 0.94, L.bedrollZ);
      animGroup.add(cinchRing);

      const buckle = makeMesh(`cargo_bedroll_buckle_${si}`, makeRoundedBox(0.024 * S, 0.022 * S, 0.028 * S, 0.004 * S, 1, 2.6), matBrass);
      buckle.position.set(sx, L.deckTopY + L.rBedroll * 1.94, L.bedrollZ);
      animGroup.add(buckle);
    }
  }

  lashingGeo.dispose();
  rivetGeo.dispose();

  // Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, interiorPos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', topStackHost, topStackPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('seat_point', animGroup, [0, L.runnerY + 0.04 * S, L.zRear + 0.16 * S], [0, 0, 0], {
    accepts: ['character_driver', 'character_rider']
  });
  addSocket('reins_anchor', animGroup, [0, L.runnerY + 0.33 * S, L.zFront + 0.22 * S], [0, 0, 0], {
    accepts: ['reins_anchor', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_sled_body',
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