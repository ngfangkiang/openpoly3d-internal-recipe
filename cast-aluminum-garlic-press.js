// Asset: cast_aluminum_garlic_press | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted cast-aluminum garlic press on an optional walnut/slate showcase plinth with articulated plunger arm.
// Archetype: web3d_showcase | Rig: handheld_showcase | Alignment: auto-bottom

export const meta = {
  id: 'cast_aluminum_garlic_press',
  name: 'Cast Aluminum Garlic Press',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'articulated_kitchen_tool', 'customizable_colorway'],
  sceneTags: ['kitchen', 'culinary', 'garlic_press', 'aluminum', 'ecommerce', 'product', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top floating product callout anchor above the garlic press',
    interior_socket: 'Inside the perforated garlic hopper chamber for clove pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_aluminum',
      options: ['brushed_aluminum', 'anodized_graphite', 'champagne_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.64,
      max: 0.96,
      step: 0.04
    },
    hasDisplayPlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Aluminum Showcase',
      values: { colorway: 'brushed_aluminum', accentColor: '', handleLength: 0.80, hasDisplayPlinth: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Countertop Press',
      values: { colorway: 'anodized_graphite', accentColor: '', handleLength: 0.64, hasDisplayPlinth: false, openAmount: 0.0, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Chef Pro Brass Edition',
      values: { colorway: 'champagne_brass', accentColor: '', handleLength: 0.96, hasDisplayPlinth: true, openAmount: 0.45, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Studio Night Display',
      values: { colorway: 'anodized_graphite', accentColor: '#00E5FF', handleLength: 0.84, hasDisplayPlinth: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide-Open Standalone Press',
      values: { colorway: 'brushed_aluminum', accentColor: '#FF9E2C', handleLength: 0.92, hasDisplayPlinth: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'walnut_chef_cutting_board',
    'forged_santoku_knife_block',
    'ceramic_herb_mortar_pestle',
    'brushed_steel_olive_oil_cruet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_aluminum', 'anodized_graphite', 'champagne_brass'], 'brushed_aluminum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.64, 0.96, 0.80);
  const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasDisplayPlinth, openAmount, nightMode, scale: S
  });

  const PALETTES = {
    brushed_aluminum:  { body: '#C4CCD4', steel: '#DCE4EC', grip: '#2D323A', plinth: '#7A5234', garlic: '#F5EBD6', garlicTip: '#C9B393', glow: '#00E5FF' },
    anodized_graphite: { body: '#525A66', steel: '#B8C4D0', grip: '#22262C', plinth: '#363B44', garlic: '#F4EAD5', garlicTip: '#BFA78A', glow: '#FF9E2C' },
    champagne_brass:   { body: '#D4B47C', steel: '#E6D6B8', grip: '#3A2E28', plinth: '#5C3B24', garlic: '#F6EEDC', garlicTip: '#C4AA88', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_aluminum;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const plinthW = (0.50 + handleLength * 0.72) * S;
  const plinthH = 0.13 * S;
  const plinthD = 0.54 * S;
  const footH = 0.024 * S;
  const pressBaseY = hasDisplayPlinth ? (footH + plinthH + 0.13 * S) : 0.10 * S;
  const hopperW = 0.24 * S;
  const hopperH = 0.165 * S;
  const hopperD = 0.205 * S;
  const hopperX = 0.26 * S;
  const hopperY = pressBaseY + hopperH * 0.5;
  const hingeX = hopperX + hopperW * 0.5 + 0.036 * S;
  const hingeY = hopperY + hopperH * 0.34;
  const handleLen = handleLength * S;
  const handleEndX = hopperX - hopperW * 0.44 - handleLen;
  const rPin = 0.020 * S;
  const rLoop = 0.034 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, footH, pressBaseY,
    hopperW, hopperH, hopperD, hopperX, hopperY,
    hingeX, hingeY, handleLen, handleEndX, rPin, rLoop
  });

  const matBody = makeMat('mat_press_aluminum', 'primary_surface', {
    color: pal.body, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal', normalScale: 0.35
  });
  const matSteel = makeMat('mat_press_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGrip = makeMat('mat_press_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber', normalScale: 0.55
  });
  const matPlinth = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.plinth, roughness: 0.72, metalness: 0.03, microKind: 'wood', normalScale: 0.45
  });
  const matGarlic = makeMat('mat_garlic_clove', 'organic_skin', {
    color: pal.garlic, roughness: 0.58, metalness: 0.01
  });
  const matGarlicStem = makeMat('mat_garlic_stem', 'wood_natural', {
    color: pal.garlicTip, roughness: 0.80, metalness: 0.01
  });
  const matGlow = makeMat('mat_showcase_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_aluminum;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_press_aluminum) matByName.mat_press_aluminum.color.set(p.body);
    if (matByName.mat_press_steel) matByName.mat_press_steel.color.set(p.steel);
    if (matByName.mat_press_grip) matByName.mat_press_grip.color.set(p.grip);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.plinth);
    if (matByName.mat_garlic_clove) matByName.mat_garlic_clove.color.set(p.garlic);
    if (matByName.mat_garlic_stem) matByName.mat_garlic_stem.color.set(p.garlicTip);
    if (matByName.mat_showcase_glow) {
      matByName.mat_showcase_glow.color.set(g);
      setDayEmissive(matByName.mat_showcase_glow, g, 0.25);
      setNightEmissive(matByName.mat_showcase_glow, g, 1.45);
    }
  });

  // 1. Hollow Cast Aluminum Hopper Chamber & Perforated Sieve
  const hopperGeo = makeRecessedPanel(
    L.hopperW, L.hopperH, L.hopperD,
    0.030 * S, L.hopperH * 0.72, 0.018 * S,
    { upAxis: '+y' }
  );
  const hopperMesh = markNamedPart(makeMesh('garlic_press_hopper', hopperGeo, matBody));
  hopperMesh.position.set(L.hopperX, L.hopperY, 0);
  animGroup.add(hopperMesh);
  hopperGeo.dispose();

  const sievePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW - 0.068 * S, 0.016 * S, L.hopperD - 0.068 * S, 0.005 * S, 2, 2.5));
  const sievePlate = markNamedPart(makeMesh('hopper_sieve_plate', sievePlateGeo, matSteel));
  sievePlate.position.set(L.hopperX, L.hopperY - L.hopperH * 0.22, 0);
  animGroup.add(sievePlate);
  sievePlateGeo.dispose();

  const matSieveDecal = makeCanvasDecal('mat_sieve_grid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E7A88';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#20262E';
    const cols = 6;
    const rows = 5;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = ((c + 0.5) / cols) * (w - 56) + 28;
        const cy = ((r + 0.5) / rows) * (h - 56) + 28;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 11, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.45 });

  mountSurfaceDecal('hopper_sieve_holes_top', sievePlate, matSieveDecal, [L.hopperW - 0.082 * S, L.hopperD - 0.082 * S], {
    face: '+y', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const underRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW * 0.84, 0.022 * S, L.hopperD * 0.84, 0.008 * S, 2, 2.5));
  const underRim = makeMesh('hopper_underside_rim', underRimGeo, matSteel);
  underRim.position.set(L.hopperX, L.hopperY - L.hopperH * 0.5 - 0.006 * S, 0);
  animGroup.add(underRim);
  underRimGeo.dispose();

  mountSurfaceDecal('hopper_sieve_holes_bot', underRim, matSieveDecal, [L.hopperW * 0.68, L.hopperD * 0.68], {
    face: '-y', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Cast Reinforcement Side Ribs & Hinge Clevis Cheeks
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW * 0.72, 0.024 * S, 0.018 * S, 0.006 * S, 2, roleProfile.smoothness));
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.072 * S, 0.026 * S, 0.009 * S, 2, roleProfile.smoothness));
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const rib = makeMesh(`hopper_side_rib_${tag}`, ribGeo, matBody);
    rib.position.set(L.hopperX, L.hopperY - 0.015 * S, sz * (L.hopperD * 0.5 + 0.004 * S));
    animGroup.add(rib);

    const cheek = makeMesh(`hinge_clevis_${tag}`, clevisGeo, matBody);
    cheek.position.set(L.hingeX - 0.024 * S, L.hingeY, sz * (L.hopperD * 0.34));
    animGroup.add(cheek);
  }
  ribGeo.dispose();
  clevisGeo.dispose();

  // Precision Machined Stainless Hinge Pin & Rear Retaining Cap
  const pinLen = L.hopperD * 0.86;
  const pinGeo = makeLatheProfile([
    [0, -pinLen * 0.5],
    [L.rPin * 1.25, -pinLen * 0.5],
    [L.rPin * 1.25, -pinLen * 0.42],
    [L.rPin, -pinLen * 0.40],
    [L.rPin, pinLen * 0.40],
    [L.rPin * 1.32, pinLen * 0.42],
    [L.rPin * 1.32, pinLen * 0.5],
    [0, pinLen * 0.5]
  ], 16);
  const hingePin = markNamedPart(makeMesh('hinge_axle_pin', pinGeo, matSteel));
  hingePin.rotation.x = Math.PI * 0.5;
  hingePin.position.set(L.hingeX, L.hingeY, 0);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const pinNutGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPin * 1.8, L.rPin * 1.8, 0.016 * S, 0.004 * S, 1, 2.6));
  const pinNut = makeMesh('hinge_retaining_nut', pinNutGeo, matGrip);
  pinNut.position.set(L.hingeX, L.hingeY, -pinLen * 0.5 - 0.004 * S);
  animGroup.add(pinNut);
  pinNutGeo.dispose();

  // 2. Stationary Lower Cast Aluminum Handle & Ergonomic Grip Pad
  const lowerHandlePts = [
    [L.hopperX - L.hopperW * 0.40, L.hopperY - 0.016 * S, 0],
    [L.hopperX - L.hopperW * 0.50 - L.handleLen * 0.25, L.pressBaseY + 0.042 * S, 0],
    [L.hopperX - L.hopperW * 0.50 - L.handleLen * 0.62, L.pressBaseY + 0.022 * S, 0],
    [L.handleEndX + 0.02 * S, L.pressBaseY + 0.044 * S, 0]
  ];
  const lowerHandleGeo = makeTaperedTube(
    lowerHandlePts,
    [0.036 * S, 0.032 * S, 0.035 * S, 0.028 * S],
    18, 12,
    { profile: 'rect', aspect: 0.62, squareness: 0.55, widthHint: [0, 0, 1], capEnds: true }
  );
  const lowerHandle = markNamedPart(makeMesh('lower_cast_handle', lowerHandleGeo, matBody));
  animGroup.add(lowerHandle);
  lowerHandleGeo.dispose();

  const lowerGripPts = [
    [L.hopperX - L.hopperW * 0.50 - L.handleLen * 0.20, L.pressBaseY + 0.022 * S, 0],
    [L.hopperX - L.hopperW * 0.50 - L.handleLen * 0.58, L.pressBaseY + 0.003 * S, 0],
    [L.handleEndX + 0.06 * S, L.pressBaseY + 0.020 * S, 0]
  ];
  const lowerGripGeo = makeTaperedTube(
    lowerGripPts,
    [0.024 * S, 0.026 * S, 0.021 * S],
    14, 10,
    { profile: 'strap', aspect: 0.46, widthHint: [0, 0, 1], capEnds: true }
  );
  const lowerGrip = makeMesh('lower_grip_inlay', lowerGripGeo, matGrip);
  animGroup.add(lowerGrip);
  lowerGripGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.056 * S, 0.088 * S, 0.009 * S, 2, 2.5));
  const lowerBolster = makeMesh('lower_handle_bolster', bolsterGeo, matSteel);
  lowerBolster.position.set(L.hopperX - L.hopperW * 0.50 - 0.012 * S, L.hopperY - 0.022 * S, 0);
  animGroup.add(lowerBolster);

  const loopGeo = new THREE.TorusGeometry(L.rLoop, 0.011 * S, 8, 18);
  const lowerLoop = makeMesh('lower_hanging_loop', loopGeo, matSteel);
  lowerLoop.rotation.x = Math.PI * 0.5;
  lowerLoop.position.set(L.handleEndX - L.rLoop * 0.55, L.pressBaseY + 0.044 * S, 0);
  animGroup.add(lowerLoop);

  // Sculpted Garlic Clove Seated Inside Hopper Cavity
  const cloveInsideGeo = makeSmoothBlob(0.042 * S, {
    wSeg: 12, hSeg: 10, amp: 0.10, freq: 2.6, scaleX: 1.25, scaleY: 0.82, scaleZ: 0.92, seed: 11
  });
  const cloveInside = markNamedPart(makeMesh('hopper_garlic_clove', cloveInsideGeo, matGarlic));
  cloveInside.position.set(L.hopperX, L.hopperY - L.hopperH * 0.06, 0);
  cloveInside.rotation.set(0.15, 0.35, -0.22);
  animGroup.add(cloveInside);
  cloveInsideGeo.dispose();

  // 3. Articulated Upper Plunger Lever Arm (Zeroed Rest Pose + Offset Group)
  const armPivot = markNamedPart(mountPivotAtLocal('plunger_arm_pivot', animGroup, [L.hingeX, L.hingeY, 0], {
    role: 'press_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const armOffset = makeOffsetGroup(armPivot, 'plunger_arm_offset', { rot: [0, 0, -openAmount * 1.12] });

  const knuckleW = L.hopperD * 0.54;
  const knuckleGeo = makeLatheProfile([
    [0, -knuckleW * 0.5],
    [0.036 * S, -knuckleW * 0.5],
    [0.036 * S, knuckleW * 0.5],
    [0, knuckleW * 0.5]
  ], 14);
  const armKnuckle = markNamedPart(makeMesh('upper_arm_knuckle', knuckleGeo, matBody));
  armKnuckle.rotation.x = Math.PI * 0.5;
  armOffset.add(armKnuckle);
  knuckleGeo.dispose();

  const localHopperX = L.hopperX - L.hingeX;
  const localEndX = L.handleEndX - L.hingeX;
  const upperArmPts = [
    [-0.01 * S, 0.008 * S, 0],
    [localHopperX, 0.042 * S, 0],
    [localHopperX - L.handleLen * 0.30, 0.064 * S, 0],
    [localHopperX - L.handleLen * 0.68, 0.046 * S, 0],
    [localEndX + 0.02 * S, 0.012 * S, 0]
  ];
  const upperArmGeo = makeTaperedTube(
    upperArmPts,
    [0.034 * S, 0.038 * S, 0.034 * S, 0.035 * S, 0.028 * S],
    20, 12,
    { profile: 'rect', aspect: 0.62, squareness: 0.55, widthHint: [0, 0, 1], capEnds: true }
  );
  const upperArm = markNamedPart(makeMesh('upper_cast_handle', upperArmGeo, matBody));
  armOffset.add(upperArm);
  upperArmGeo.dispose();

  const upperGripPts = [
    [localHopperX - L.handleLen * 0.24, 0.082 * S, 0],
    [localHopperX - L.handleLen * 0.64, 0.065 * S, 0],
    [localEndX + 0.06 * S, 0.034 * S, 0]
  ];
  const upperGripGeo = makeTaperedTube(
    upperGripPts,
    [0.023 * S, 0.025 * S, 0.020 * S],
    14, 10,
    { profile: 'strap', aspect: 0.45, widthHint: [0, 0, 1], capEnds: true }
  );
  const upperGrip = makeMesh('upper_grip_inlay', upperGripGeo, matGrip);
  armOffset.add(upperGrip);
  upperGripGeo.dispose();

  const upperBolster = makeMesh('upper_handle_bolster', bolsterGeo, matSteel);
  upperBolster.position.set(localHopperX - L.hopperW * 0.48, 0.056 * S, 0);
  armOffset.add(upperBolster);
  bolsterGeo.dispose();

  const upperLoop = makeMesh('upper_hanging_loop', loopGeo, matSteel);
  upperLoop.rotation.x = Math.PI * 0.5;
  upperLoop.position.set(localEndX - L.rLoop * 0.52, 0.012 * S, 0);
  armOffset.add(upperLoop);
  loopGeo.dispose();

  // Sculpted Plunger Piston & Crusher Stud Grid
  const plungerNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.084 * S, 0.012 * S, 2, 2.5));
  const plungerNeck = makeMesh('plunger_piston_neck', plungerNeckGeo, matBody);
  plungerNeck.position.set(localHopperX, 0.002 * S, 0);
  armOffset.add(plungerNeck);
  plungerNeckGeo.dispose();

  const plungerW = L.hopperW - 0.076 * S;
  const plungerD = L.hopperD - 0.076 * S;
  const plungerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(plungerW, 0.036 * S, plungerD, 0.010 * S, 2, 2.5));
  const plungerHead = markNamedPart(makeMesh('plunger_crusher_head', plungerHeadGeo, matSteel));
  plungerHead.position.set(localHopperX, -0.044 * S, 0);
  armOffset.add(plungerHead);
  plungerHeadGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  for (const [ix, dx] of [-0.042, 0, 0.042].entries()) {
    for (const [iz, dz] of [-0.034, 0.034].entries()) {
      const stud = makeMesh(`plunger_stud_${ix}_${iz}`, studGeo, matSteel);
      stud.position.set(localHopperX + dx * S, -0.064 * S, dz * S);
      armOffset.add(stud);
    }
  }
  studGeo.dispose();

  // Brand Stamp Plaque on Upper Arm Crest
  const armBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.012 * S, 0.056 * S, 0.004 * S, 1, 2.6));
  const armBadge = makeMesh('upper_arm_brand_plate', armBadgeGeo, matSteel);
  armBadge.position.set(localHopperX, 0.068 * S, 0);
  armOffset.add(armBadge);
  armBadgeGeo.dispose();

  const matArmStamp = makeCanvasDecal('mat_arm_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AL-6061', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.28, metalness: 0.35 });

  mountSurfaceDecal('upper_arm_stamp_face', armBadge, matArmStamp, [0.138 * S, 0.044 * S], {
    face: '+y', surfaceOffset: 0.004 * S, parent: armOffset
  });

  // 4. Optional Culinary Showcase Plinth, Cradle Supports, Spec Plaque & Garlic Bulb
  if (hasDisplayPlinth) {
    const plinthX = (L.hopperX + L.handleEndX) * 0.5 + 0.04 * S;
    const plinth = markNamedPart(makeMesh('showcase_display_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, 2.6), matPlinth));
    plinth.position.set(plinthX, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const inlayDeck = makeMesh('plinth_top_inlay', makeRoundedBox(L.plinthW - 0.064 * S, 0.016 * S, L.plinthD - 0.064 * S, 0.010 * S, 2, 2.5), matGrip);
    inlayDeck.position.set(plinthX, L.footH + L.plinthH + 0.004 * S, 0);
    animGroup.add(inlayDeck);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.008 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
        foot.position.set(plinthX + sx * (L.plinthW * 0.41), L.footH * 0.5, sz * (L.plinthD * 0.38));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    // Accent LED Strip on Front Bevel
    const ledBar = makeMesh('plinth_accent_led', makeRoundedBox(L.plinthW * 0.62, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4), matGlow, false);
    ledBar.position.set(plinthX, L.footH + L.plinthH * 0.22, L.plinthD * 0.5 + 0.003 * S);
    animGroup.add(ledBar);

    // Sculpted Support Cradles Bridging Plinth to Press
    const cradleH = L.pressBaseY - (L.footH + L.plinthH) + 0.022 * S;
    const frontCradle = makeMesh('press_cradle_hopper', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, cradleH, 0.14 * S, 0.012 * S, 2, 2.5)), matSteel);
    frontCradle.position.set(L.hopperX, L.footH + L.plinthH + cradleH * 0.5 - 0.008 * S, 0);
    animGroup.add(frontCradle);

    const rearCradleX = L.hopperX - L.hopperW * 0.50 - L.handleLen * 0.55;
    const rearCradleH = L.pressBaseY - (L.footH + L.plinthH) + 0.034 * S;
    const rearCradle = makeMesh('press_cradle_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, rearCradleH, 0.11 * S, 0.010 * S, 2, 2.5)), matSteel);
    rearCradle.position.set(rearCradleX, L.footH + L.plinthH + rearCradleH * 0.5 - 0.008 * S, 0);
    animGroup.add(rearCradle);

    // Front Product Spec Plaque
    const plaqueHousing = markNamedPart(makeMesh('showcase_spec_plaque', makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6), matSteel));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0.012 * S, 0], animGroup);

    const matFrontPlaque = makeCanvasDecal('mat_spec_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141922';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAST ALUMINUM', w * 0.5, h * 0.36, w - 44);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText('GARLIC PRESS · PRO', w * 0.5, h * 0.70, w - 44);
    }, {
      width: 512, height: 160, roughness: 0.24, metalness: 0.12,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_spec_plaque_face', plaqueHousing, matFrontPlaque, [0.31 * S, 0.064 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear Serial Plate for Back-3/4 Polish
    const rearPlate = makeMesh('showcase_rear_serial', makeRoundedBox(0.24 * S, 0.062 * S, 0.024 * S, 0.008 * S, 2, 2.5), matSteel);
    mountOnBounds(rearPlate, plinth, '-z', 0.008 * S, [0, 0, 0], animGroup);

    const matRearPlaque = makeCanvasDecal('mat_rear_serial_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1C222B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#9BA7B4';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#DCE4EC';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DIE-CAST · SERIES 01', w * 0.5, h * 0.5, w - 36);
    }, { width: 320, height: 96, roughness: 0.32, metalness: 0.22 });
    mountSurfaceDecal('showcase_rear_serial_face', rearPlate, matRearPlaque, [0.20 * S, 0.044 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Sculpted Fresh Garlic Bulb & Loose Clove Accent on Plinth Front-Right
    const bulbX = plinthX - L.plinthW * 0.30;
    const bulbZ = L.plinthD * 0.27;
    const deckY = L.footH + L.plinthH + 0.010 * S;
    const rBulb = 0.052 * S;
    const lobeGeo = makeSmoothBlob(rBulb * 0.66, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 0.85, scaleY: 1.05, scaleZ: 0.85, seed: 23
    });
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2;
      const lobe = makeMesh(`plinth_garlic_lobe_${i}`, lobeGeo, matGarlic);
      lobe.position.set(bulbX + Math.cos(ang) * rBulb * 0.42, deckY + rBulb * 0.58, bulbZ + Math.sin(ang) * rBulb * 0.42);
      animGroup.add(lobe);
    }
    lobeGeo.dispose();

    const stemGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.012 * S, 0.025 * S], [0.007 * S, 0.056 * S], [0, 0.060 * S]
    ], 10);
    const bulbStem = makeMesh('plinth_garlic_stem', stemGeo, matGarlicStem);
    bulbStem.position.set(bulbX, deckY + rBulb * 0.92, bulbZ);
    animGroup.add(bulbStem);
    stemGeo.dispose();

    const looseCloveGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.8, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.86, seed: 37
    });
    const looseClove = makeMesh('plinth_loose_clove', looseCloveGeo, matGarlic);
    looseClove.position.set(bulbX + 0.115 * S, deckY + 0.020 * S, bulbZ + 0.012 * S);
    looseClove.rotation.set(0.08, 0.62, -0.14);
    animGroup.add(looseClove);
    looseCloveGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('label_anchor', animGroup, [L.hopperX - 0.14 * S, L.hingeY + 0.28 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.hopperX, L.hopperY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_garlic_press_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}