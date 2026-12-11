// Asset: garlic_press_crusher | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hinged culinary garlic press with perforated hopper & plunger

export const meta = {
  id: 'garlic_press_crusher',
  name: 'Garlic Press Crusher',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'hinged_lever', 'kitchen_utensil', 'customizable_colorway'],
  sceneTags: ['kitchen', 'culinary', 'garlic_press', 'crusher', 'utensil', 'cooking', 'prop', 'crafting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the perforated crushing chamber for placing a garlic clove or herb pod',
    top_stack: 'Top of the upper crushing lever head for small kitchen props or tags',
    slot_1: 'Rear-tip handle hanging loop anchor for kitchen rail hooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'artisan_brass', 'matte_obsidian']
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasGarlicClove: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGripSleeves: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Brushed Steel Chef Press',
      values: { colorway: 'brushed_steel', handleLength: 0.34, hasGarlicClove: true, hasGripSleeves: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Metal Press',
      values: { colorway: 'matte_obsidian', handleLength: 0.26, hasGarlicClove: false, hasGripSleeves: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Artisan Brass Press',
      values: { colorway: 'artisan_brass', handleLength: 0.44, hasGarlicClove: true, hasGripSleeves: true, openAmount: 0.55, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Open Cleaning State',
      values: { colorway: 'matte_obsidian', handleLength: 0.36, hasGarlicClove: true, hasGripSleeves: false, openAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long-Reach Comfort Press',
      values: { colorway: 'artisan_brass', handleLength: 0.38, hasGarlicClove: false, hasGripSleeves: true, openAmount: 0.2, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wooden_cutting_board',
    'chef_herb_mortar_pestle',
    'cast_iron_spice_grinder',
    'ceramic_garlic_keeper_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'artisan_brass', 'matte_obsidian'], 'brushed_steel');
  const handleLength = clamp(options.handleLength, 0.26, 0.44, 0.34);
  const hasGarlicClove = options.hasGarlicClove !== undefined ? Boolean(options.hasGarlicClove) : true;
  const hasGripSleeves = options.hasGripSleeves !== undefined ? Boolean(options.hasGripSleeves) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, handleLength, hasGarlicClove, hasGripSleeves, openAmount, nightMode, scale: scaleVal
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
    brushed_steel: {
      body: '#C0CCD8',
      trim: '#D4A24C',
      sieve: '#5B6573',
      grip: '#2F3640',
      accent: '#FF9E2C',
      clove: '#F6EBD4',
      root: '#B9976B'
    },
    artisan_brass: {
      body: '#D4A24C',
      trim: '#6E4726',
      sieve: '#4A3B2C',
      grip: '#5A3A22',
      accent: '#FF6B35',
      clove: '#FFF2D6',
      root: '#A88255'
    },
    matte_obsidian: {
      body: '#3A414A',
      trim: '#B8C4D0',
      sieve: '#262C33',
      grip: '#C93B4B',
      accent: '#00E5FF',
      clove: '#F5E9D0',
      root: '#AE8D63'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;

  const S = scaleVal;
  const handleLen = handleLength * S;
  const footH = 0.018 * S;
  const hopperW = 0.148 * S;
  const hopperH = 0.114 * S;
  const hopperD = 0.168 * S;
  const wallThick = 0.018 * S;
  const cavityDepth = hopperH * 0.75;
  const innerW = hopperW - wallThick * 2;
  const innerD = hopperD - wallThick * 2;
  const hopperZ = -handleLen * 0.36;
  const hopperCenterY = footH + hopperH * 0.5;
  const hopperTopY = footH + hopperH;
  const cavityFloorY = hopperTopY - cavityDepth;
  const hingeZ = hopperZ - hopperD * 0.5 - 0.028 * S;
  const hingeY = hopperTopY + 0.014 * S;
  const clevisOffsetX = hopperW * 0.35;
  const rPin = 0.015 * S;
  const neckStartZ = hopperZ + hopperD * 0.5;
  const handleEndZ = neckStartZ + handleLen;
  const lowerHandleY = footH + 0.032 * S;
  const upperHandleLocalY = 0.012 * S;
  const plungerLocalZ = hopperZ - hingeZ;
  const plungerW = innerW - 0.018 * S;
  const plungerD = innerD - 0.022 * S;
  const plungerH = 0.036 * S;
  const plungerHeadLocalY = (cavityFloorY + 0.024 * S + plungerH * 0.5) - hingeY;
  const rStud = 0.0055 * S;
  const rEyelet = 0.022 * S;
  const smoothG2 = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, handleLen, footH, hopperW, hopperH, hopperD, wallThick, cavityDepth,
    innerW, innerD, hopperZ, hopperCenterY, hopperTopY, cavityFloorY,
    hingeZ, hingeY, clevisOffsetX, rPin, neckStartZ, handleEndZ,
    lowerHandleY, upperHandleLocalY, plungerLocalZ, plungerW, plungerD,
    plungerH, plungerHeadLocalY, rStud, rEyelet, smoothG2,
    hasGarlicClove, hasGripSleeves
  });

  const matBody = makeMat('mat_press_body', 'metal_hardware', {
    color: pal.body,
    roughness: colorway === 'matte_obsidian' ? 0.36 : 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_press_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSieve = makeMat('mat_press_sieve', 'metal_hardware', {
    color: pal.sieve,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matGrip = makeMat('mat_press_grip', 'primary_surface', {
    color: pal.grip,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matGarlic = makeMat('mat_garlic_clove', 'organic_skin', {
    color: pal.clove,
    roughness: 0.50,
    metalness: 0.02
  });
  const matGarlicRoot = makeMat('mat_garlic_root', 'wood_natural', {
    color: pal.root,
    roughness: 0.86,
    metalness: 0.0
  });
  const matAccent = makeMat('mat_press_accent', 'emissive_core', {
    color: pal.accent,
    roughness: 0.14,
    metalness: 0.18,
    emissive: pal.accent,
    emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: pal.accent,
    dayEmissiveIntensity: 0.12,
    nightEmissive: pal.accent,
    nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    if (matByName.mat_press_body) matByName.mat_press_body.color.set(p.body);
    if (matByName.mat_press_trim) matByName.mat_press_trim.color.set(p.trim);
    if (matByName.mat_press_sieve) matByName.mat_press_sieve.color.set(p.sieve);
    if (matByName.mat_press_grip) matByName.mat_press_grip.color.set(p.grip);
    if (matByName.mat_garlic_clove) matByName.mat_garlic_clove.color.set(p.clove);
    if (matByName.mat_garlic_root) matByName.mat_garlic_root.color.set(p.root);
    if (matByName.mat_press_accent) {
      matByName.mat_press_accent.color.set(p.accent);
      setDayEmissive(matByName.mat_press_accent, p.accent, 0.12);
      setNightEmissive(matByName.mat_press_accent, p.accent, 1.25);
    }
  });

  // 1. Hollow Perforated Hopper Chamber (Primary Base)
  const hopperGeo = makeRecessedPanel(L.hopperW, L.hopperH, L.hopperD, L.wallThick, L.cavityDepth, 0.012 * S, { upAxis: '+y' });
  const hopperMesh = markNamedPart(makeMesh('press_hopper_body', hopperGeo, matBody));
  hopperMesh.position.set(0, L.hopperCenterY, L.hopperZ);
  animGroup.add(hopperMesh);
  hopperGeo.dispose();

  // Bottom sieve plate & 4 corner resting feet
  const sievePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW * 0.86, 0.014 * S, L.hopperD * 0.86, 0.004 * S, 1, L.smoothG2));
  const sievePlate = markNamedPart(makeMesh('press_sieve_plate', sievePlateGeo, matSieve));
  sievePlate.position.set(0, L.footH + 0.002 * S, L.hopperZ);
  animGroup.add(sievePlate);
  sievePlateGeo.dispose();

  const footGeo = makeRoundedBox(0.032 * S, L.footH, 0.032 * S, 0.007 * S, 1, L.smoothG2);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`press_hopper_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGrip);
      foot.position.set(sx * (L.hopperW * 0.36), L.footH * 0.5, L.hopperZ + sz * (L.hopperD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Hopper exterior reinforcement collar & side structural ribs
  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, L.hopperD + 0.012 * S, 0.004 * S, 1, L.smoothG2));
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.hopperH * 0.56, 0.016 * S, 0.003 * S, 1, L.smoothG2));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rimSide = makeMesh(`press_hopper_rim_${tag}`, rimSideGeo, matTrim);
    rimSide.position.set(sx * (L.hopperW * 0.5 + 0.002 * S), L.hopperTopY - 0.013 * S, L.hopperZ);
    animGroup.add(rimSide);

    for (const [rIdx, rzOff] of [[1, -0.038 * S], [2, 0.038 * S]]) {
      const rib = makeMesh(`press_hopper_rib_${tag}_${rIdx}`, ribGeo, matTrim);
      rib.position.set(sx * (L.hopperW * 0.5 + 0.002 * S), L.hopperCenterY - 0.006 * S, L.hopperZ + rzOff);
      animGroup.add(rib);
    }
  }
  rimSideGeo.dispose();
  ribGeo.dispose();

  // Perforated sieve grid decal on cavity floor
  const matSieveDecal = makeCanvasDecal('mat_sieve_grid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B424D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8B96A6';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    const cols = 4;
    const rows = 5;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = ((c + 0.5) / cols) * (w - 44) + 22;
        const cy = ((r + 0.5) / rows) * (h - 44) + 22;
        ctx2d.fillStyle = '#15191F';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 13, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#9EAAB8';
        ctx2d.lineWidth = 3;
        ctx2d.stroke();
      }
    }
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.45 });

  const sieveFloorCarrierGeo = makeRoundedBox(L.innerW * 0.92, 0.006 * S, L.innerD * 0.92, 0.002 * S, 1, L.smoothG2);
  const sieveFloorCarrier = makeMesh('press_sieve_floor', sieveFloorCarrierGeo, matSieve);
  sieveFloorCarrier.position.set(0, L.cavityFloorY + 0.001 * S, L.hopperZ);
  animGroup.add(sieveFloorCarrier);
  sieveFloorCarrierGeo.dispose();

  mountSurfaceDecal('press_sieve_holes_decal', sieveFloorCarrier, matSieveDecal, [L.innerW * 0.86, L.innerD * 0.86], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Side maker badge decal on +X hopper flank
  const matBadgeDecal = makeCanvasDecal('mat_press_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6EBD4';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHEF PRESS', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25 });

  mountSurfaceDecal('press_brand_badge_l', hopperMesh, matBadgeDecal, [0.068 * S, 0.026 * S], {
    face: '+x',
    offsetUV: [0, -0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Rear Hinge Clevis Ears & Watertight Axle Pin
  const earPts = [
    [-0.036 * S, -0.038 * S],
    [0.032 * S, -0.038 * S],
    [0.032 * S, 0.018 * S],
    [0.010 * S, 0.030 * S],
    [-0.020 * S, 0.026 * S],
    [-0.036 * S, 0.004 * S]
  ];
  const clevisEarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.020 * S, 0.004 * S, {
    axis: 'x',
    cornerRadius: 0.008 * S,
    bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`press_hinge_ear_${sx > 0 ? 'l' : 'r'}`, clevisEarGeo, matBody);
    ear.position.set(sx * L.clevisOffsetX, L.hingeY - 0.006 * S, L.hingeZ + 0.012 * S);
    animGroup.add(ear);
  }
  clevisEarGeo.dispose();

  const pinHalfW = L.clevisOffsetX + 0.022 * S;
  const pinProfile = [
    [0, -pinHalfW],
    [L.rPin * 1.15, -pinHalfW],
    [L.rPin * 1.32, -pinHalfW + 0.007 * S],
    [L.rPin * 1.32, -pinHalfW + 0.016 * S],
    [L.rPin, -pinHalfW + 0.018 * S],
    [L.rPin, pinHalfW - 0.018 * S],
    [L.rPin * 1.32, pinHalfW - 0.016 * S],
    [L.rPin * 1.32, pinHalfW - 0.007 * S],
    [L.rPin * 1.15, pinHalfW],
    [0, pinHalfW]
  ];
  const hingePinGeo = makeLatheProfile(pinProfile, 16);
  const hingePin = markNamedPart(makeMesh('press_hinge_pin', hingePinGeo, matTrim));
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Localized glowing accent ring on outer hinge caps (<= 5% surface area)
  const capRingGeo = new THREE.TorusGeometry(L.rPin * 1.05, 0.0038 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const capRing = makeMesh(`press_hinge_accent_${sx > 0 ? 'l' : 'r'}`, capRingGeo, matAccent, false);
    capRing.rotation.y = Math.PI * 0.5;
    capRing.position.set(sx * (pinHalfW - 0.003 * S), L.hingeY, L.hingeZ);
    animGroup.add(capRing);
  }
  capRingGeo.dispose();

  // 3. Lower Ergonomic Handle & Support Heel
  const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.044 * S, 0.009 * S, 1, L.smoothG2));
  const lowerNeck = makeMesh('press_lower_neck', neckCollarGeo, matTrim);
  lowerNeck.position.set(0, L.hopperCenterY - 0.016 * S, L.neckStartZ + 0.010 * S);
  animGroup.add(lowerNeck);
  neckCollarGeo.dispose();

  const lowerHandlePts = [
    [0, L.hopperCenterY - 0.016 * S, L.neckStartZ - 0.010 * S],
    [0, L.lowerHandleY + 0.006 * S, L.neckStartZ + L.handleLen * 0.28],
    [0, L.lowerHandleY - 0.004 * S, L.neckStartZ + L.handleLen * 0.66],
    [0, L.lowerHandleY + 0.004 * S, L.handleEndZ]
  ];
  const lowerHandleGeo = makeTaperedTube(
    lowerHandlePts,
    [0.020 * S, 0.017 * S, 0.019 * S, 0.016 * S],
    18,
    12,
    { profile: 'rect', aspect: 0.72, squareness: 0.55, normalHint: [0, 1, 0] }
  );
  const lowerHandle = markNamedPart(makeMesh('press_lower_handle', lowerHandleGeo, matBody));
  animGroup.add(lowerHandle);
  lowerHandleGeo.dispose();

  // Resting foot pad under lower handle heel so the press sits level at y = 0
  const heelPadGeo = makeRoundedBox(0.036 * S, L.footH + 0.008 * S, 0.038 * S, 0.008 * S, 1, L.smoothG2);
  const heelPad = makeMesh('press_handle_heel_pad', heelPadGeo, matGrip);
  heelPad.position.set(0, (L.footH + 0.008 * S) * 0.5, L.neckStartZ + L.handleLen * 0.68);
  animGroup.add(heelPad);
  heelPadGeo.dispose();

  // Optional lower grip sleeve + hanging eyelet loop
  if (L.hasGripSleeves) {
    const lowerGripPts = [
      [0, L.lowerHandleY + 0.002 * S, L.neckStartZ + L.handleLen * 0.34],
      [0, L.lowerHandleY - 0.004 * S, L.neckStartZ + L.handleLen * 0.66],
      [0, L.lowerHandleY + 0.003 * S, L.handleEndZ - 0.014 * S]
    ];
    const lowerGripGeo = makeTaperedTube(
      lowerGripPts,
      [0.022 * S, 0.024 * S, 0.021 * S],
      14,
      12,
      { profile: 'rect', aspect: 0.78, squareness: 0.45, normalHint: [0, 1, 0] }
    );
    const lowerGrip = markNamedPart(makeMesh('press_lower_grip_sleeve', lowerGripGeo, matGrip));
    animGroup.add(lowerGrip);
    lowerGripGeo.dispose();

    const gripBandGeo = makeRoundedBox(0.048 * S, 0.032 * S, 0.010 * S, 0.004 * S, 1, L.smoothG2);
    for (const [bIdx, frac] of [[1, 0.42], [2, 0.58], [3, 0.76]]) {
      const band = makeMesh(`press_lower_grip_rib_${bIdx}`, gripBandGeo, matTrim);
      band.position.set(0, L.lowerHandleY - 0.001 * S, L.neckStartZ + L.handleLen * frac);
      animGroup.add(band);
    }
    gripBandGeo.dispose();

    const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0065 * S, 8, 16);
    const eyelet = markNamedPart(makeMesh('press_hanging_eyelet', eyeletGeo, matTrim));
    eyelet.rotation.x = Math.PI * 0.5;
    eyelet.position.set(0, L.lowerHandleY + 0.004 * S, L.handleEndZ + L.rEyelet * 0.65);
    animGroup.add(eyelet);
    eyeletGeo.dispose();
  }

  // 4. Optional Sculpted Garlic Clove inside Hopper Cavity
  if (L.hasGarlicClove) {
    const cloveGeo = makeSmoothBlob(0.030 * S, {
      wSeg: 14,
      hSeg: 10,
      amp: 0.09,
      freq: 2.6,
      scaleX: 0.92,
      scaleY: 0.68,
      scaleZ: 1.38,
      seed: 19
    });
    const clove = markNamedPart(makeMesh('garlic_clove_hero', cloveGeo, matGarlic));
    clove.position.set(-0.008 * S, L.cavityFloorY + 0.022 * S, L.hopperZ + 0.006 * S);
    clove.rotation.set(0.08, 0.34, -0.10);
    animGroup.add(clove);
    cloveGeo.dispose();

    const cloveRootGeo = makeLatheProfile([
      [0, 0],
      [0.010 * S, 0.002 * S],
      [0.007 * S, 0.010 * S],
      [0, 0.014 * S]
    ], 10);
    const cloveRoot = makeMesh('garlic_clove_root', cloveRootGeo, matGarlicRoot);
    cloveRoot.rotation.x = Math.PI * 0.5;
    cloveRoot.position.set(0.004 * S, L.cavityFloorY + 0.022 * S, L.hopperZ + 0.044 * S);
    animGroup.add(cloveRoot);
    cloveRootGeo.dispose();

    const smallCloveGeo = makeSmoothBlob(0.019 * S, {
      wSeg: 10,
      hSeg: 8,
      amp: 0.08,
      freq: 2.8,
      scaleX: 0.85,
      scaleY: 0.65,
      scaleZ: 1.25,
      seed: 31
    });
    const smallClove = makeMesh('garlic_clove_secondary', smallCloveGeo, matGarlic);
    smallClove.position.set(0.026 * S, L.cavityFloorY + 0.015 * S, L.hopperZ - 0.022 * S);
    smallClove.rotation.set(-0.06, -0.52, 0.12);
    animGroup.add(smallClove);
    smallCloveGeo.dispose();
  }

  // 5. Articulated Upper Crushing Lever & Plunger Assembly (Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  // Central rotating hinge knuckle hub between stationary ears
  const knuckleW = L.clevisOffsetX * 2 - 0.036 * S;
  const knuckleGeo = makeLatheProfile([
    [0, -knuckleW * 0.5],
    [0.024 * S, -knuckleW * 0.5],
    [0.026 * S, -knuckleW * 0.42],
    [0.026 * S, knuckleW * 0.42],
    [0.024 * S, knuckleW * 0.5],
    [0, knuckleW * 0.5]
  ], 16);
  const knuckle = markNamedPart(makeMesh('press_lever_knuckle', knuckleGeo, matBody));
  knuckle.rotation.z = -Math.PI * 0.5;
  knuckle.position.set(0, 0, 0);
  leverOffset.add(knuckle);
  knuckleGeo.dispose();

  // Upper handle arm sweeping from hinge knuckle across hopper to handle tip
  const upperEndLocalZ = L.handleEndZ - L.hingeZ;
  const upperArmPts = [
    [0, 0, 0],
    [0, 0.016 * S, L.plungerLocalZ],
    [0, 0.024 * S, L.plungerLocalZ + L.hopperD * 0.55],
    [0, L.upperHandleLocalY + 0.008 * S, upperEndLocalZ * 0.72],
    [0, L.upperHandleLocalY - 0.006 * S, upperEndLocalZ]
  ];
  const upperArmGeo = makeTaperedTube(
    upperArmPts,
    [0.022 * S, 0.024 * S, 0.019 * S, 0.020 * S, 0.016 * S],
    20,
    12,
    { profile: 'rect', aspect: 0.72, squareness: 0.55, normalHint: [0, 1, 0] }
  );
  const upperArm = markNamedPart(makeMesh('press_upper_handle', upperArmGeo, matBody));
  leverOffset.add(upperArm);
  upperArmGeo.dispose();

  // Decorative spine ridge on top of upper arm for top-down & back-3/4 silhouette polish
  const spineRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, L.hopperD * 0.85, 0.005 * S, 1, L.smoothG2));
  const spineRidge = makeMesh('press_upper_spine_ridge', spineRidgeGeo, matTrim);
  spineRidge.position.set(0, 0.030 * S, L.plungerLocalZ);
  leverOffset.add(spineRidge);
  spineRidgeGeo.dispose();

  // Plunger stem & crushing head block descending into hopper cavity
  const stemTopY = 0.012 * S;
  const stemBotY = L.plungerHeadLocalY + L.plungerH * 0.35;
  const stemH = Math.max(0.020 * S, stemTopY - stemBotY);
  const plungerStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plungerW * 0.52, stemH, L.plungerD * 0.46, 0.008 * S, 1, L.smoothG2));
  const plungerStem = makeMesh('press_plunger_stem', plungerStemGeo, matTrim);
  plungerStem.position.set(0, stemBotY + stemH * 0.5, L.plungerLocalZ);
  leverOffset.add(plungerStem);
  plungerStemGeo.dispose();

  const plungerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plungerW, L.plungerH, L.plungerD, 0.009 * S, 2, L.smoothG2, 0.94));
  const plungerHead = markNamedPart(makeMesh('press_plunger_head', plungerHeadGeo, matSieve));
  plungerHead.position.set(0, L.plungerHeadLocalY, L.plungerLocalZ);
  leverOffset.add(plungerHead);
  plungerHeadGeo.dispose();

  // 3x3 Crushing studs / cleaning pins on underside of plunger head
  const studGeo = makeLatheProfile([
    [0, -0.009 * S],
    [L.rStud * 0.75, -0.008 * S],
    [L.rStud, -0.002 * S],
    [L.rStud, 0.004 * S],
    [0, 0.004 * S]
  ], 10);
  const studSpacingX = L.plungerW * 0.28;
  const studSpacingZ = L.plungerD * 0.28;
  for (let ix = -1; ix <= 1; ix++) {
    for (let iz = -1; iz <= 1; iz++) {
      const stud = makeMesh(`press_plunger_stud_${ix + 2}_${iz + 2}`, studGeo, matTrim);
      stud.position.set(
        ix * studSpacingX,
        L.plungerHeadLocalY - L.plungerH * 0.5,
        L.plungerLocalZ + iz * studSpacingZ
      );
      leverOffset.add(stud);
    }
  }
  studGeo.dispose();

  // Soft rubber handle stop bumper beneath upper neck
  const bumperGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.022 * S, 0.006 * S, 1, L.smoothG2);
  const bumper = makeMesh('press_handle_bumper', bumperGeo, matGrip);
  bumper.position.set(0, 0.006 * S, L.plungerLocalZ + L.hopperD * 0.62);
  leverOffset.add(bumper);
  bumperGeo.dispose();

  // Optional upper handle ergonomic grip sleeve
  if (L.hasGripSleeves) {
    const upperGripPts = [
      [0, L.upperHandleLocalY + 0.010 * S, upperEndLocalZ * 0.56],
      [0, L.upperHandleLocalY + 0.006 * S, upperEndLocalZ * 0.78],
      [0, L.upperHandleLocalY - 0.005 * S, upperEndLocalZ - 0.010 * S]
    ];
    const upperGripGeo = makeTaperedTube(
      upperGripPts,
      [0.022 * S, 0.024 * S, 0.020 * S],
      14,
      12,
      { profile: 'rect', aspect: 0.78, squareness: 0.45, normalHint: [0, 1, 0] }
    );
    const upperGrip = markNamedPart(makeMesh('press_upper_grip_sleeve', upperGripGeo, matGrip));
    leverOffset.add(upperGrip);
    upperGripGeo.dispose();

    const thumbPadGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.056 * S, 0.004 * S, 1, L.smoothG2);
    const thumbPad = makeMesh('press_upper_thumb_pad', thumbPadGeo, matTrim);
    thumbPad.position.set(0, L.upperHandleLocalY + 0.024 * S, upperEndLocalZ * 0.68);
    leverOffset.add(thumbPad);
    thumbPadGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.024 * S, L.hopperZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', leverOffset, [0, 0.036 * S, L.plungerLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.lowerHandleY + 0.004 * S, L.handleEndZ + L.rEyelet * 1.15], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([hopperMesh, lowerHandle], {
    name: 'col_press_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([upperArm, plungerHead], {
    name: 'col_press_lever',
    type: 'box',
    parentNode: leverOffset,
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