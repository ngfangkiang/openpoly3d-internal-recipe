// Asset: garlic_press | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'garlic_press',
  name: 'Artisan Garlic Press',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['kitchen', 'cooking', 'garlic_press', 'utensil', 'culinary', 'crafting', 'tool'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside perforated hopper chamber for garlic cloves or culinary pickups',
    top_stack: 'Top of upper lever bridge for small kitchen props or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'copper_artisan', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pressLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 0.96,
      step: 0.04
    },
    hasGarlicClove: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCleaningComb: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Brushed Steel Press',
      values: {
        colorway: 'brushed_steel',
        accentColor: '',
        pressLength: 0.78,
        hasGarlicClove: true,
        hasCleaningComb: true,
        openAmount: 0.45,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Obsidian Press',
      values: {
        colorway: 'matte_obsidian',
        accentColor: '',
        pressLength: 0.64,
        hasGarlicClove: false,
        hasCleaningComb: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Chef Copper Press',
      values: {
        colorway: 'copper_artisan',
        accentColor: '',
        pressLength: 0.96,
        hasGarlicClove: true,
        hasCleaningComb: true,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Smart Kitchen Night Press',
      values: {
        colorway: 'matte_obsidian',
        accentColor: '#00E5FF',
        pressLength: 0.82,
        hasGarlicClove: true,
        hasCleaningComb: true,
        openAmount: 0.55,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Empty Copper Comb Press',
      values: {
        colorway: 'copper_artisan',
        accentColor: '#FF9E2C',
        pressLength: 0.88,
        hasGarlicClove: false,
        hasCleaningComb: true,
        openAmount: 0.25,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'wooden_cutting_board',
    'mortar_and_pestle',
    'chef_herb_cleaver',
    'ceramic_spice_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'copper_artisan', 'matte_obsidian'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pressLength = clamp(options.pressLength, 0.64, 0.96, 0.78);
  const hasGarlicClove = options.hasGarlicClove !== undefined ? Boolean(options.hasGarlicClove) : true;
  const hasCleaningComb = options.hasCleaningComb !== undefined ? Boolean(options.hasCleaningComb) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    pressLength,
    hasGarlicClove,
    hasCleaningComb,
    openAmount,
    nightMode,
    scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });
  const bodySmooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const PALETTES = {
    brushed_steel: {
      body: '#B8C4D0',
      trim: '#D4A24C',
      grip: '#363D47',
      accent: '#C93B4B',
      led: '#00E5FF'
    },
    copper_artisan: {
      body: '#C97A4A',
      trim: '#E2B45A',
      grip: '#5E3B22',
      accent: '#3B8C5A',
      led: '#FF9E2C'
    },
    matte_obsidian: {
      body: '#3C434E',
      trim: '#8A95A5',
      grip: '#262B33',
      accent: '#E8922D',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalLen = pressLength * S;
  const footH = 0.022 * S;
  const hopperW = 0.205 * S;
  const hopperD = 0.220 * S;
  const hopperH = 0.146 * S;
  const hopperWall = 0.024 * S;
  const hopperRecessD = hopperH * 0.74;
  const hopperBotY = footH;
  const hopperCenterY = hopperBotY + hopperH * 0.5;
  const hopperTopY = hopperBotY + hopperH;
  const hopperFloorY = hopperTopY - hopperRecessD;
  const hingeZ = -totalLen * 0.44;
  const hingeY = hopperTopY - 0.014 * S;
  const hopperZ = hingeZ + 0.036 * S + hopperD * 0.5;
  const hopperFrontZ = hopperZ + hopperD * 0.5;
  const tailZ = totalLen * 0.50;
  const tailY = footH + 0.030 * S;
  const hopperLocalZ = hopperZ - hingeZ;
  const tailLocalZ = tailZ - hingeZ;
  const plungerW = hopperW - hopperWall * 2 - 0.022 * S;
  const plungerD = hopperD - hopperWall * 2 - 0.022 * S;
  const plungerH = 0.044 * S;
  const bridgeTopLocalY = 0.056 * S;
  const rPin = 0.019 * S;
  const rRivet = 0.0085 * S;
  const rEyelet = 0.030 * S;

  const L = strictLayout({
    S, totalLen, footH,
    hopperW, hopperD, hopperH, hopperWall, hopperRecessD,
    hopperBotY, hopperCenterY, hopperTopY, hopperFloorY,
    hingeZ, hingeY, hopperZ, hopperFrontZ, tailZ, tailY,
    hopperLocalZ, tailLocalZ,
    plungerW, plungerD, plungerH, bridgeTopLocalY,
    rPin, rRivet, rEyelet,
    hasGarlicClove, hasCleaningComb
  });

  const matBody = makeMat('mat_press_body', 'metal_hardware', {
    color: pal.body,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_press_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matGrip = makeMat('mat_press_grip', 'primary_surface', {
    color: pal.grip,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matAccent = makeMat('mat_press_accent', 'cloth_accent', {
    color: accentHex,
    roughness: 0.50,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matGarlicSkin = makeMat('mat_garlic_skin', 'organic_skin', {
    color: '#F5ECD7',
    roughness: 0.64,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matGarlicStem = makeMat('mat_garlic_stem', 'wood_natural', {
    color: '#B5946B',
    roughness: 0.86,
    metalness: 0.0
  });
  const matLed = makeMat('mat_press_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_press_body) matByName.mat_press_body.color.set(p.body);
    if (matByName.mat_press_trim) matByName.mat_press_trim.color.set(p.trim);
    if (matByName.mat_press_grip) matByName.mat_press_grip.color.set(p.grip);
    if (matByName.mat_press_accent) matByName.mat_press_accent.color.set(aHex);
    if (matByName.mat_press_led) {
      matByName.mat_press_led.color.set(lHex);
      setDayEmissive(matByName.mat_press_led, lHex, 0.16);
      setNightEmissive(matByName.mat_press_led, lHex, 1.35);
    }
  });

  // 1. Perforated Hopper Chamber (Hollow +Y Cavity)
  const hopperGeo = makeRecessedPanel(L.hopperW, L.hopperH, L.hopperD, L.hopperWall, L.hopperRecessD, 0.015 * S, {
    upAxis: '+y'
  });
  const hopperMesh = markNamedPart(makeMesh('press_hopper_body', hopperGeo, matBody));
  hopperMesh.position.set(0, L.hopperCenterY, L.hopperZ);
  animGroup.add(hopperMesh);
  hopperGeo.dispose();

  // Hopper exterior reinforcement rim collar & lower extrusion bezel
  const rimCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.hopperW + 0.016 * S, 0.022 * S, L.hopperD + 0.016 * S, 0.010 * S, 2, bodySmooth
  ));
  const rimCollar = markNamedPart(makeMesh('press_hopper_rim', rimCollarGeo, matTrim));
  rimCollar.position.set(0, L.hopperBotY + 0.024 * S, L.hopperZ);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const hopperFootGeo = makeRoundedBox(L.hopperW * 0.84, L.footH, L.hopperD * 0.84, 0.008 * S, 2, 2.3);
  const hopperFoot = makeMesh('press_hopper_foot', hopperFootGeo, matGrip);
  hopperFoot.position.set(0, L.footH * 0.5, L.hopperZ);
  animGroup.add(hopperFoot);
  hopperFootGeo.dispose();

  // Perforated sieve decal inside hopper floor & brand stamp on front wall
  const matSieveDecal = makeCanvasDecal('mat_press_sieve_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#8E99A8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#525964';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    const cols = 5;
    const rows = 5;
    for (let ix = 0; ix < cols; ix++) {
      for (let iy = 0; iy < rows; iy++) {
        const cx = (w * 0.18) + (ix / (cols - 1)) * (w * 0.64);
        const cy = (h * 0.18) + (iy / (rows - 1)) * (h * 0.64);
        ctx2d.fillStyle = '#242930';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 13, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#C8D4E0';
        ctx2d.lineWidth = 2.5;
        ctx2d.stroke();
      }
    }
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.45, transparent: false });

  const sievePlateGeo = makeRoundedBox(
    L.hopperW - L.hopperWall * 2 - 0.006 * S, 0.010 * S, L.hopperD - L.hopperWall * 2 - 0.006 * S, 0.004 * S, 1, 2.4
  );
  const sievePlate = makeMesh('press_sieve_plate', sievePlateGeo, matTrim);
  sievePlate.position.set(0, L.hopperFloorY + 0.005 * S, L.hopperZ);
  animGroup.add(sievePlate);
  sievePlateGeo.dispose();

  mountSurfaceDecal('press_sieve_grid', sievePlate, matSieveDecal, [
    (L.hopperW - L.hopperWall * 2) * 0.88,
    (L.hopperD - L.hopperWall * 2) * 0.88
  ], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBadgeDecal = makeCanvasDecal('mat_press_badge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(4, 4, w - 8, h - 8);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRESS 18/10', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.35 });

  mountSurfaceDecal('press_side_badge', hopperMesh, matBadgeDecal, [L.hopperD * 0.62, 0.036 * S], {
    face: '+x',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Rear Hinge Clevis Ears & Watertight Brass Pin
  const earPts = [
    [-0.030 * S, -0.044 * S],
    [0.056 * S, -0.044 * S],
    [0.056 * S, 0.030 * S],
    [0.012 * S, 0.034 * S],
    [-0.026 * S, 0.022 * S],
    [-0.034 * S, -0.010 * S]
  ];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.024 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const earOffsetX = L.hopperW * 0.31;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const ear = makeMesh(`press_hinge_ear_${sideTag}`, earGeo, matBody);
    ear.position.set(sx * earOffsetX, L.hingeY, L.hingeZ);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const pinHalfLen = earOffsetX + 0.028 * S;
  const pinGeo = makeLatheProfile([
    [0, -pinHalfLen],
    [L.rPin * 0.85, -pinHalfLen],
    [L.rPin * 1.18, -pinHalfLen + 0.008 * S],
    [L.rPin * 1.18, -pinHalfLen + 0.018 * S],
    [L.rPin, -pinHalfLen + 0.022 * S],
    [L.rPin, pinHalfLen - 0.022 * S],
    [L.rPin * 1.18, pinHalfLen - 0.018 * S],
    [L.rPin * 1.18, pinHalfLen - 0.008 * S],
    [L.rPin * 0.85, pinHalfLen],
    [0, pinHalfLen]
  ], 16);
  const hingePin = markNamedPart(makeMesh('press_hinge_pin', pinGeo, matTrim));
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rPin * 0.88, 0.0045 * S, 8, 16);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const ledRing = makeMesh(`press_hinge_led_${sideTag}`, ledRingGeo, matLed, false);
    ledRing.rotation.y = Math.PI * 0.5;
    ledRing.position.set(sx * (pinHalfLen + 0.002 * S), L.hingeY, L.hingeZ);
    animGroup.add(ledRing);
  }
  ledRingGeo.dispose();

  // 3. Lower Ergonomic Handle, Grip Sleeve, Bumper & Optional Comb/Eyelet
  const lowerNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.072 * S, 0.056 * S, 0.064 * S, 0.012 * S, 2, bodySmooth
  ));
  const lowerNeck = makeMesh('press_lower_neck', lowerNeckGeo, matTrim);
  lowerNeck.position.set(0, L.hopperBotY + 0.048 * S, L.hopperFrontZ + 0.006 * S);
  animGroup.add(lowerNeck);
  lowerNeckGeo.dispose();

  const lowerSpinePts = [
    [0, L.hopperBotY + 0.048 * S, L.hopperFrontZ - 0.016 * S],
    [0, L.hopperBotY + 0.044 * S, L.hopperFrontZ + (L.tailZ - L.hopperFrontZ) * 0.25],
    [0, L.tailY + 0.008 * S, L.hopperFrontZ + (L.tailZ - L.hopperFrontZ) * 0.62],
    [0, L.tailY, L.tailZ]
  ];
  const lowerSpineGeo = makeTaperedTube(
    lowerSpinePts,
    [0.028 * S, 0.025 * S, 0.027 * S, 0.024 * S],
    14,
    12,
    { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true }
  );
  const lowerSpine = markNamedPart(makeMesh('press_lower_handle', lowerSpineGeo, matBody));
  animGroup.add(lowerSpine);
  lowerSpineGeo.dispose();

  const lowerGripLen = (L.tailZ - L.hopperFrontZ) * 0.64;
  const lowerGripZ = L.hopperFrontZ + (L.tailZ - L.hopperFrontZ) * 0.58;
  const lowerGripGeo = makeRoundedBox(0.068 * S, 0.046 * S, lowerGripLen, 0.016 * S, 2, 2.3);
  const lowerGrip = markNamedPart(makeMesh('press_lower_grip', lowerGripGeo, matGrip));
  lowerGrip.position.set(0, L.tailY + 0.005 * S, lowerGripZ);
  animGroup.add(lowerGrip);
  lowerGripGeo.dispose();

  const lowerAccentBandGeo = makeRoundedBox(0.074 * S, 0.050 * S, 0.024 * S, 0.008 * S, 2, 2.4);
  const lowerAccentBand = makeMesh('press_lower_accent_band', lowerAccentBandGeo, matAccent);
  lowerAccentBand.position.set(0, L.tailY + 0.005 * S, lowerGripZ - lowerGripLen * 0.38);
  animGroup.add(lowerAccentBand);
  lowerAccentBandGeo.dispose();

  const tailFootGeo = makeRoundedBox(0.058 * S, L.footH + 0.010 * S, 0.080 * S, 0.008 * S, 2, 2.3);
  const tailFoot = makeMesh('press_tail_foot', tailFootGeo, matGrip);
  tailFoot.position.set(0, (L.footH + 0.010 * S) * 0.5, L.tailZ - 0.045 * S);
  animGroup.add(tailFoot);
  tailFootGeo.dispose();

  const bumperGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.042 * S, 0.008 * S, 2, 2.2);
  const bumper = makeMesh('press_handle_bumper', bumperGeo, matAccent);
  bumper.position.set(0, L.tailY + 0.034 * S, lowerGripZ - lowerGripLen * 0.16);
  animGroup.add(bumper);
  bumperGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [rIdx, rz] of [[1, lowerGripZ - lowerGripLen * 0.14], [2, lowerGripZ + lowerGripLen * 0.24]]) {
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const rv = makeMesh(`press_lower_rivet_${rIdx}_${sideTag}`, rivetGeo, matTrim);
      rv.position.set(sx * 0.033 * S, L.tailY + 0.006 * S, rz);
      animGroup.add(rv);
    }
  }

  // Optional Garlic Clove seated inside hollow hopper
  if (hasGarlicClove) {
    const cloveGroup = markNamedPart(K.makeGroup('garlic_clove_assembly'));
    const cloveGeo = makeSmoothBlob(0.048 * S, {
      wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.6, scaleX: 0.86, scaleY: 0.62, scaleZ: 1.18, seed: 19
    });
    const cloveMesh = makeMesh('garlic_clove_body', cloveGeo, matGarlicSkin);
    cloveMesh.position.set(0, 0.026 * S, 0);
    cloveGroup.add(cloveMesh);
    cloveGeo.dispose();

    const rootGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0.002 * S],
      [0.012 * S, 0.012 * S],
      [0, 0.016 * S]
    ], 10);
    const rootMesh = makeMesh('garlic_clove_root', rootGeo, matGarlicStem);
    rootMesh.rotation.x = Math.PI * 0.5;
    rootMesh.position.set(0, 0.022 * S, -0.046 * S);
    cloveGroup.add(rootMesh);
    rootGeo.dispose();

    const tipGeo = makeTaperedTube(
      [[0, 0.024 * S, 0.042 * S], [0.005 * S, 0.034 * S, 0.056 * S], [0.008 * S, 0.042 * S, 0.064 * S]],
      [0.011 * S, 0.006 * S, 0.002 * S],
      6, 8, { capEnds: true }
    );
    const tipMesh = makeMesh('garlic_clove_tip', tipGeo, matGarlicStem);
    cloveGroup.add(tipMesh);
    tipGeo.dispose();

    cloveGroup.position.set(0.004 * S, L.hopperFloorY + 0.008 * S, L.hopperZ);
    cloveGroup.rotation.set(0.04 * (rand() - 0.5), 0.28 + 0.12 * (rand() - 0.5), 0.06 * (rand() - 0.5));
    animGroup.add(cloveGroup);
  }

  // Optional Snap-On Cleaning Comb & Hanging Eyelet
  if (hasCleaningComb) {
    const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0085 * S, 8, 16);
    const eyelet = markNamedPart(makeMesh('press_hanging_eyelet', eyeletGeo, matTrim));
    eyelet.rotation.x = Math.PI * 0.5;
    eyelet.position.set(0, L.tailY, L.tailZ + L.rEyelet * 0.72);
    animGroup.add(eyelet);
    eyeletGeo.dispose();

    const combBarGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.120 * S, 0.006 * S, 2, 2.3);
    const combBar = markNamedPart(makeMesh('press_cleaning_comb', combBarGeo, matAccent));
    combBar.position.set(-0.042 * S, L.tailY + 0.005 * S, lowerGripZ + 0.010 * S);
    animGroup.add(combBar);
    combBarGeo.dispose();

    const prongGeo = makeRoundedBox(0.018 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    for (let pi = 0; pi < 4; pi++) {
      const prong = makeMesh(`press_comb_prong_${pi + 1}`, prongGeo, matAccent);
      prong.position.set(
        -0.054 * S,
        L.tailY + 0.005 * S,
        lowerGripZ - 0.026 * S + pi * 0.024 * S
      );
      animGroup.add(prong);
    }
    prongGeo.dispose();
  }

  // 4. Articulated Upper Lever & Plunger Assembly (Zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

  // Central hinge tongue seated between clevis ears
  const tongueW = earOffsetX * 2 - 0.032 * S;
  const tongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    tongueW, 0.042 * S, 0.072 * S, 0.012 * S, 2, bodySmooth
  ));
  const hingeTongue = makeMesh('press_upper_hinge_tongue', tongueGeo, matBody);
  hingeTongue.position.set(0, 0.004 * S, 0.024 * S);
  lidOffset.add(hingeTongue);
  tongueGeo.dispose();

  // Arched upper lever bridge spanning over the hopper
  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.096 * S, 0.038 * S, L.hopperD * 0.92, 0.014 * S, 2, bodySmooth
  ));
  const upperBridge = markNamedPart(makeMesh('press_upper_bridge', bridgeGeo, matBody));
  upperBridge.position.set(0, 0.032 * S, L.hopperLocalZ);
  lidOffset.add(upperBridge);
  bridgeGeo.dispose();

  // Tactile thumb-rest pad on top of bridge
  const thumbPadGeo = makeRoundedBox(0.068 * S, 0.014 * S, 0.088 * S, 0.006 * S, 2, 2.3);
  const thumbPad = makeMesh('press_thumb_pad', thumbPadGeo, matGrip);
  thumbPad.position.set(0, L.bridgeTopLocalY - 0.004 * S, L.hopperLocalZ);
  lidOffset.add(thumbPad);
  thumbPadGeo.dispose();

  // Plunger stem & crusher head (drops cleanly into hollow hopper cavity)
  const stemGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.056 * S, 0.056 * S, 0.064 * S, 0.010 * S, 2, bodySmooth
  ));
  const plungerStem = makeMesh('press_plunger_stem', stemGeo, matTrim);
  plungerStem.position.set(0, -0.002 * S, L.hopperLocalZ);
  lidOffset.add(plungerStem);
  stemGeo.dispose();

  const plungerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plungerW, L.plungerH, L.plungerD, 0.012 * S, 2, bodySmooth
  ));
  const plungerHead = markNamedPart(makeMesh('press_plunger_head', plungerHeadGeo, matBody));
  plungerHead.position.set(0, -0.036 * S, L.hopperLocalZ);
  lidOffset.add(plungerHead);
  plungerHeadGeo.dispose();

  // Underside crusher ribs for mechanical detail when open
  const ribGeo = makeRoundedBox(L.plungerW * 0.82, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  for (let ri = -1; ri <= 1; ri++) {
    const rib = makeMesh(`press_plunger_rib_${ri + 2}`, ribGeo, matTrim);
    rib.position.set(0, -0.036 * S - L.plungerH * 0.5 - 0.002 * S, L.hopperLocalZ + ri * (L.plungerD * 0.28));
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Upper handle spine & soft-touch ergonomic grip
  const upperHandlePts = [
    [0, 0.032 * S, L.hopperLocalZ + 0.04 * S],
    [0, 0.038 * S, L.hopperLocalZ + (L.tailLocalZ - L.hopperLocalZ) * 0.34],
    [0, 0.024 * S, L.hopperLocalZ + (L.tailLocalZ - L.hopperLocalZ) * 0.72],
    [0, 0.008 * S, L.tailLocalZ - 0.015 * S]
  ];
  const upperHandleGeo = makeTaperedTube(
    upperHandlePts,
    [0.027 * S, 0.025 * S, 0.026 * S, 0.022 * S],
    14,
    12,
    { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true }
  );
  const upperHandle = markNamedPart(makeMesh('press_upper_handle', upperHandleGeo, matBody));
  lidOffset.add(upperHandle);
  upperHandleGeo.dispose();

  const upperGripLen = (L.tailLocalZ - L.hopperLocalZ) * 0.56;
  const upperGripZ = L.hopperLocalZ + (L.tailLocalZ - L.hopperLocalZ) * 0.64;
  const upperGripGeo = makeRoundedBox(0.068 * S, 0.044 * S, upperGripLen, 0.016 * S, 2, 2.3);
  const upperGrip = markNamedPart(makeMesh('press_upper_grip', upperGripGeo, matGrip));
  upperGrip.position.set(0, 0.022 * S, upperGripZ);
  upperGrip.rotation.x = 0.055;
  lidOffset.add(upperGrip);
  upperGripGeo.dispose();

  const upperAccentGeo = makeRoundedBox(0.074 * S, 0.048 * S, 0.024 * S, 0.008 * S, 2, 2.4);
  const upperAccent = makeMesh('press_upper_accent_band', upperAccentGeo, matAccent);
  upperAccent.position.set(0, 0.029 * S, upperGripZ - upperGripLen * 0.36);
  upperAccent.rotation.x = 0.055;
  lidOffset.add(upperAccent);
  upperAccentGeo.dispose();

  for (const [rIdx, rz] of [[1, upperGripZ - upperGripLen * 0.12], [2, upperGripZ + upperGripLen * 0.24]]) {
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const rv = makeMesh(`press_upper_rivet_${rIdx}_${sideTag}`, rivetGeo, matTrim);
      rv.position.set(sx * 0.033 * S, 0.022 * S, rz);
      lidOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  // 5. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.hopperFloorY + 0.030 * S, L.hopperZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.bridgeTopLocalY + 0.004 * S, L.hopperLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([hopperMesh, lowerSpine, lowerGrip], {
    name: 'col_press_lower',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([upperBridge, plungerHead, upperHandle, upperGrip], {
    name: 'col_press_lever',
    type: 'box',
    parentNode: lidOffset,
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