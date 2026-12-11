// Asset: folding_camp_shovel | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Articulated tri-mode camping entrenching shovel with sliding knurled brass lock collar,
// folding serrated spade blade (0 deg shovel -> 90 deg hoe -> 160 deg compact stow), and optional rear pickaxe tine.

export const meta = {
  id: 'folding_camp_shovel',
  name: 'Folding Camp Shovel',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_tool', 'camping_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'shovel', 'entrenching_tool', 'survival', 'tool', 'folding'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Mid-shaft grip center for character tool mounting',
    top_stack: 'Front face of folding spade blade for status markers or camp tags',
    slot_1: 'Inside D-handle loop for clip-on carabiners or small camp pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_ranger',
      options: ['olive_ranger', 'alpine_orange', 'forged_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shaftLength: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.66,
      step: 0.04
    },
    hasPickaxeTine: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Field Shovel',
      values: { colorway: 'olive_ranger', accentColor: '', shaftLength: 0.52, hasPickaxeTine: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stowed Ultralight',
      values: { colorway: 'forged_obsidian', accentColor: '', shaftLength: 0.42, hasPickaxeTine: false, foldAmount: 1.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Alpine Expedition',
      values: { colorway: 'alpine_orange', accentColor: '', shaftLength: 0.64, hasPickaxeTine: true, foldAmount: 0.0, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Camp Hoe Mode',
      values: { colorway: 'olive_ranger', accentColor: '#FF9E2C', shaftLength: 0.52, hasPickaxeTine: true, foldAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Rescue Trenching Hoe',
      values: { colorway: 'alpine_orange', accentColor: '#00E5FF', shaftLength: 0.56, hasPickaxeTine: false, foldAmount: 0.55, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_camp_lantern',
    'canvas_camp_backpack',
    'camping_hatchet_axe',
    'portable_camp_stove'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    inferSpatialPropRoleProfile, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_ranger', 'alpine_orange', 'forged_obsidian'], 'olive_ranger');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shaftLength = clamp(options.shaftLength, 0.42, 0.66, 0.52);
  const hasPickaxeTine = options.hasPickaxeTine !== undefined ? Boolean(options.hasPickaxeTine) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, shaftLength, hasPickaxeTine, foldAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: 'interactive_prop',
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    olive_ranger:    { blade: '#4A5D46', edge: '#C4CDD6', brass: '#D4A24C', shaft: '#9C6B3F', grip: '#2F343A', leather: '#6B4226', beacon: '#7CFF6B' },
    alpine_orange:   { blade: '#D95B2B', edge: '#D0D8E0', brass: '#C99A44', shaft: '#7D5432', grip: '#262B32', leather: '#52341F', beacon: '#00E5FF' },
    forged_obsidian: { blade: '#343B44', edge: '#B6C2CE', brass: '#B8893C', shaft: '#4A3628', grip: '#1F2329', leather: '#3F2A1D', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_ranger;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const dBarH = 0.036 * S;
  const dArmH = 0.108 * S;
  const yokeY = dBarH + dArmH;
  const shaftLen = shaftLength * S;
  const hingeY = yokeY + shaftLen;
  const L = strictLayout({
    S,
    dBarW: 0.162 * S,
    dBarH,
    dBarD: 0.044 * S,
    dArmH,
    yokeY,
    yokeH: 0.058 * S,
    rShaft: 0.021 * S,
    rCollar: 0.031 * S,
    rPin: 0.011 * S,
    rRivet: 0.0085 * S,
    shaftLen,
    hingeY,
    hingeZ: 0.028 * S,
    collarBaseY: hingeY - 0.056 * S,
    collarSlideY: foldAmount > 0.05 ? -0.034 * S : 0,
    bladeW: 0.216 * S,
    bladeH: 0.278 * S,
    bladeThick: 0.015 * S,
    bladeBaseY: 0.044 * S,
    foldAngleRad: foldAmount * (160 * Math.PI / 180)
  });

  const matBlade = makeMat('mat_shovel_blade', 'primary_surface', {
    color: pal.blade, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.80,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matEdge = makeMat('mat_shovel_edge', 'metal_hardware', {
    color: pal.edge, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_shovel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matShaft = makeMat('mat_shovel_shaft', 'wood_natural', {
    color: pal.shaft, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matGrip = makeMat('mat_shovel_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matLeather = makeMat('mat_shovel_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
  });
  const matBeacon = makeMat('mat_shovel_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.14,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_ranger;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_shovel_blade) matByName.mat_shovel_blade.color.set(p.blade);
    if (matByName.mat_shovel_edge) matByName.mat_shovel_edge.color.set(p.edge);
    if (matByName.mat_shovel_brass) matByName.mat_shovel_brass.color.set(p.brass);
    if (matByName.mat_shovel_shaft) matByName.mat_shovel_shaft.color.set(p.shaft);
    if (matByName.mat_shovel_grip) matByName.mat_shovel_grip.color.set(p.grip);
    if (matByName.mat_shovel_leather) matByName.mat_shovel_leather.color.set(p.leather);
    if (matByName.mat_shovel_beacon) {
      matByName.mat_shovel_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_shovel_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_shovel_beacon, bHex, 1.35);
    }
  });

  // --- 1. Chunky Ergonomic D-Handle Base (flat-bottom grounded at y = 0) ---
  const dBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dBarW, L.dBarH, L.dBarD, 0.013 * S, 2, 2.45));
  const dBar = markNamedPart(makeMesh('shovel_d_handle_bar', dBarGeo, matGrip));
  dBar.position.set(0, L.dBarH * 0.5, 0);
  animGroup.add(dBar);
  dBarGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, -0.012 * S], [0.019 * S, -0.012 * S], [0.022 * S, -0.004 * S],
    [0.022 * S, 0.008 * S], [0.016 * S, 0.014 * S], [0, 0.014 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`d_handle_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.dBarW * 0.5 - 0.004 * S), L.dBarH * 0.5, 0);
    animGroup.add(cap);

    const armPts = [
      [sx * (L.dBarW * 0.43), L.dBarH * 0.55, 0],
      [sx * (L.dBarW * 0.46), L.dBarH + L.dArmH * 0.46, 0],
      [sx * (L.dBarW * 0.28), L.dBarH + L.dArmH * 0.86, 0],
      [sx * (0.016 * S), L.yokeY + 0.006 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.015 * S, 0.014 * S, 0.015 * S, 0.016 * S], 14, 10, {
      profile: 'round', capEnds: true
    });
    const armMesh = makeMesh(`d_handle_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matBlade);
    animGroup.add(armMesh);
    armGeo.dispose();
  }
  capGeo.dispose();

  const gripRibGeo = makeRoundedBox(0.012 * S, L.dBarH + 0.005 * S, L.dBarD + 0.005 * S, 0.004 * S, 1, 2.5);
  for (const [ri, rx] of [-0.036, 0, 0.036].entries()) {
    const rib = makeMesh(`d_handle_tread_${ri + 1}`, gripRibGeo, matLeather);
    rib.position.set(rx * S, L.dBarH * 0.5 + 0.002 * S, 0);
    animGroup.add(rib);
  }
  gripRibGeo.dispose();

  // Asymmetric paracord/leather wrist strap loop on left D-handle arm
  const strapGeo = makeTaperedTube([
    [L.dBarW * 0.44, L.dBarH + L.dArmH * 0.48, 0.014 * S],
    [L.dBarW * 0.58, L.dBarH + L.dArmH * 0.36, 0.022 * S],
    [L.dBarW * 0.62, L.dBarH + L.dArmH * 0.16, 0.006 * S],
    [L.dBarW * 0.56, L.dBarH + L.dArmH * 0.12, -0.018 * S],
    [L.dBarW * 0.44, L.dBarH + L.dArmH * 0.46, -0.014 * S]
  ], 0.007 * S, 16, 8, { profile: 'strap', aspect: 0.48, closed: false, capEnds: true });
  const wristStrap = markNamedPart(makeMesh('shovel_wrist_strap', strapGeo, matLeather));
  animGroup.add(wristStrap);
  strapGeo.dispose();

  // Sculpted Y-Yoke & Recessed Trail Compass
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.yokeH, 0.052 * S, 0.014 * S, 2, 2.4, 0.86));
  const yoke = markNamedPart(makeMesh('shovel_handle_yoke', yokeGeo, matBlade));
  yoke.position.set(0, L.yokeY + L.yokeH * 0.28, 0);
  animGroup.add(yoke);
  yokeGeo.dispose();

  const compassBezelGeo = makeLatheProfile([
    [0, 0], [0.021 * S, 0], [0.023 * S, 0.005 * S],
    [0.021 * S, 0.012 * S], [0.016 * S, 0.012 * S], [0, 0.010 * S]
  ], 18);
  const compassBezel = markNamedPart(makeMesh('shovel_compass_bezel', compassBezelGeo, matBrass));
  compassBezel.rotation.x = Math.PI * 0.5;
  compassBezel.position.set(0, L.yokeY + L.yokeH * 0.26, 0.024 * S);
  animGroup.add(compassBezel);
  compassBezelGeo.dispose();

  const compassDecalMat = makeCanvasDecal('mat_shovel_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
    ctx2d.fillStyle = '#1E242B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - r * 0.58, w * 0.35);
    ctx2d.fillStyle = '#E0463A';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.40);
    ctx2d.lineTo(cx + 14, cy);
    ctx2d.lineTo(cx - 14, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + r * 0.40);
    ctx2d.lineTo(cx + 12, cy);
    ctx2d.lineTo(cx - 12, cy);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.12 });
  mountSurfaceDecal('shovel_compass_dial', compassBezel, compassDecalMat, [0.032 * S, 0.032 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const compassPip = makeMesh('shovel_compass_pip', makeFaceted(new THREE.OctahedronGeometry(0.0055 * S, 0)), matBeacon, false);
  compassPip.position.set(0, L.yokeY + L.yokeH * 0.26 + 0.021 * S, 0.034 * S);
  animGroup.add(compassPip);

  // --- 2. Turned Hickory Shaft, Spiral Leather Wrap & Upper Ferrule ---
  const shaftBotY = L.yokeY + L.yokeH * 0.55;
  const shaftTopY = L.hingeY - 0.012 * S;
  const shaftGeo = makeLatheProfile([
    [0, shaftBotY],
    [L.rShaft * 1.12, shaftBotY],
    [L.rShaft * 1.06, shaftBotY + 0.035 * S],
    [L.rShaft * 0.96, shaftBotY + (shaftTopY - shaftBotY) * 0.42],
    [L.rShaft * 1.04, shaftTopY - 0.095 * S],
    [L.rShaft * 1.16, shaftTopY - 0.088 * S],
    [L.rShaft * 1.16, shaftTopY],
    [0, shaftTopY]
  ], 18);
  const shaftMesh = markNamedPart(makeMesh('shovel_main_shaft', shaftGeo, matShaft));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const wrapY0 = shaftBotY + (shaftTopY - shaftBotY) * 0.14;
  const wrapY1 = shaftBotY + (shaftTopY - shaftBotY) * 0.58;
  const wrapGeo = wrapRibbonOnSurface(L.rShaft * 1.02, wrapY0, wrapY1, {
    turns: 5.5, samples: 44, thickness: 0.006 * S, width: 0.020 * S, embed: 0.002 * S, profile: 'strap'
  });
  const shaftWrap = markNamedPart(makeMesh('shovel_shaft_wrap', wrapGeo, matGrip));
  animGroup.add(shaftWrap);
  wrapGeo.dispose();

  const bandGeo = makeLatheProfile([
    [0, -0.010 * S], [L.rShaft * 1.24, -0.010 * S], [L.rShaft * 1.28, -0.005 * S],
    [L.rShaft * 1.28, 0.005 * S], [L.rShaft * 1.24, 0.010 * S], [0, 0.010 * S]
  ], 16);
  for (const [bi, by] of [wrapY0 - 0.006 * S, wrapY1 + 0.006 * S].entries()) {
    const band = makeMesh(`shaft_retainer_band_${bi + 1}`, bandGeo, matBrass);
    band.position.set(0, by, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  // --- 3. Sliding Knurled Brass Locking Collar (prismatic_slide) ---
  const collarPivot = markNamedPart(mountPivotAtLocal('collar_slide_pivot', animGroup, [0, L.collarBaseY, 0], {
    role: 'locking_collar',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-0.042 * S, 0] },
    defaultOpenRatio: foldAmount > 0.05 ? 1 : 0
  }));
  const collarOffset = makeOffsetGroup(collarPivot, 'collar_slide_offset', { rot: [0, 0, 0], pos: [0, L.collarSlideY, 0] });

  const collarGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rCollar * 0.92, -0.028 * S],
    [L.rCollar * 1.06, -0.022 * S],
    [L.rCollar * 1.06, 0.018 * S],
    [L.rCollar * 1.14, 0.024 * S],
    [L.rCollar * 1.14, 0.030 * S],
    [0, 0.030 * S]
  ], 18);
  const collarMesh = markNamedPart(makeMesh('shovel_locking_collar', collarGeo, matBrass));
  collarOffset.add(collarMesh);
  collarGeo.dispose();

  const knurlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.038 * S, 0.009 * S, 0.003 * S, 1, 2.5));
  for (let ki = 0; ki < 6; ki++) {
    const ang = (ki / 6) * Math.PI * 2;
    const knurl = makeMesh(`collar_knurl_rib_${ki + 1}`, knurlGeo, matBrass);
    knurl.position.set(Math.cos(ang) * (L.rCollar * 1.04), -0.002 * S, Math.sin(ang) * (L.rCollar * 1.04));
    knurl.rotation.y = -ang;
    collarOffset.add(knurl);
  }
  knurlGeo.dispose();

  const lockPip = makeMesh('collar_lock_indicator', makeFaceted(new THREE.OctahedronGeometry(0.005 * S, 0)), matBeacon, false);
  lockPip.position.set(0, 0.024 * S, L.rCollar * 1.16);
  collarOffset.add(lockPip);

  // --- 4. Forged Twin-Cheek Hinge Clevis & Transverse Pin ---
  const clevisBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.068 * S, 0.010 * S, 2, 2.45));
  const clevisBase = markNamedPart(makeMesh('shovel_hinge_clevis', clevisBaseGeo, matBlade));
  clevisBase.position.set(0, L.hingeY - 0.010 * S, 0.010 * S);
  animGroup.add(clevisBase);
  clevisBaseGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.022 * S, -0.022 * S], [0.036 * S, -0.022 * S],
    [0.044 * S, 0.018 * S], [0.018 * S, 0.028 * S], [-0.022 * S, 0.014 * S]
  ], 0.013 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }), 0.12);
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`hinge_clevis_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matEdge);
    cheek.position.set(sx * 0.025 * S, L.hingeY, 0.004 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.044 * S], [L.rPin * 1.35, -0.044 * S], [L.rPin * 1.35, -0.034 * S],
    [L.rPin, -0.034 * S], [L.rPin, 0.034 * S],
    [L.rPin * 1.45, 0.034 * S], [L.rPin * 1.45, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const hingePin = markNamedPart(makeMesh('shovel_hinge_pin', pinGeo, matBrass));
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // --- 5. Articulated Folding Spade Blade (lever_pivot -> blade_fold_offset) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'blade_fold_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 160] },
    defaultOpenRatio: foldAmount
  }));
  const bladeFoldOffset = makeOffsetGroup(leverPivot, 'blade_fold_offset', { rot: [L.foldAngleRad, 0, 0] });

  const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.036 * S, 0.009 * S, 2, 2.45));
  const tang = markNamedPart(makeMesh('blade_hinge_tang', tangGeo, matEdge));
  tang.position.set(0, 0.022 * S, 0);
  bladeFoldOffset.add(tang);
  tangGeo.dispose();

  const bw = L.bladeW * 0.5;
  const bh = L.bladeH;
  const spadePts = [
    [-bw * 0.88, 0],
    [bw * 0.88, 0],
    [bw, bh * 0.16],
    [bw * 0.94, bh * 0.56],
    [bw * 0.58, bh * 0.82],
    [0, bh],
    [-bw * 0.58, bh * 0.82],
    [-bw * 0.94, bh * 0.56],
    [-bw, bh * 0.16]
  ];
  const spadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spadePts, L.bladeThick, 0.006 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }), 0.14);
  const spadeMesh = markNamedPart(makeMesh('shovel_spade_blade', spadeGeo, matBlade));
  spadeMesh.position.set(0, L.bladeBaseY, 0);
  bladeFoldOffset.add(spadeMesh);
  spadeGeo.dispose();

  // Sculpted front + back center reinforcement spine ribs (detail for both front_34 and back_34)
  const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.024 * S, 0], [0.024 * S, 0], [0.014 * S, bh * 0.66], [0, bh * 0.74], [-0.014 * S, bh * 0.66]
  ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }), 0.12);
  const spineMesh = markNamedPart(makeMesh('blade_center_spine', spineGeo, matBlade));
  spineMesh.position.set(0, L.bladeBaseY + 0.004 * S, 0.004 * S);
  bladeFoldOffset.add(spineMesh);
  spineGeo.dispose();

  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, bh * 0.56, 0.016 * S, 0.006 * S, 1, 2.5, 0.72));
  const backRib = makeMesh('blade_rear_rib', backRibGeo, matEdge);
  backRib.position.set(0, L.bladeBaseY + bh * 0.28, -L.bladeThick * 0.52);
  bladeFoldOffset.add(backRib);
  backRibGeo.dispose();

  // Folded boot-stomp heel treads on left & right shoulders
  const heelTreadGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw * 0.66, 0.016 * S, 0.034 * S, 0.005 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const tread = makeMesh(`blade_heel_tread_${sx > 0 ? 'l' : 'r'}`, heelTreadGeo, matEdge);
    tread.position.set(sx * (bw * 0.54), L.bladeBaseY + 0.006 * S, 0.008 * S);
    bladeFoldOffset.add(tread);
  }
  heelTreadGeo.dispose();

  // Honed steel cutting bevel tip accent
  const tipBevelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-bw * 0.50, bh * 0.80], [0, bh + 0.006 * S], [bw * 0.50, bh * 0.80],
    [bw * 0.36, bh * 0.74], [0, bh * 0.90], [-bw * 0.36, bh * 0.74]
  ], L.bladeThick + 0.003 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }), 0.16);
  const tipBevel = markNamedPart(makeMesh('blade_honed_tip', tipBevelGeo, matEdge));
  tipBevel.position.set(0, L.bladeBaseY, 0);
  bladeFoldOffset.add(tipBevel);
  tipBevelGeo.dispose();

  // Asymmetric serrated survival saw teeth along left (+X) blade edge
  const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.011 * S], [0.020 * S, -0.003 * S], [0.016 * S, 0.009 * S], [0, 0.011 * S]
  ], L.bladeThick * 0.82, 0.003 * S, { axis: 'z', cornerRadius: 0.0025 * S, bevelSegments: 1 }), 0.14);
  for (let ti = 0; ti < 5; ti++) {
    const ty = L.bladeBaseY + bh * (0.18 + ti * 0.095);
    const tooth = makeMesh(`blade_saw_tooth_${ti + 1}`, toothGeo, matEdge);
    tooth.position.set(bw * 0.94, ty, 0);
    bladeFoldOffset.add(tooth);
  }
  toothGeo.dispose();

  // Oversized domed brass tang rivets (front & back)
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [ri, ry] of [0.036, 0.088, 0.140].entries()) {
    for (const sz of [-1, 1]) {
      const riv = makeMesh(`blade_tang_rivet_${ri + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(0, L.bladeBaseY + ry * S, sz * (L.bladeThick * 0.5 + 0.007 * S));
      bladeFoldOffset.add(riv);
    }
  }
  rivetGeo.dispose();

  // 256px Field Stencil Decal on spade face
  const stencilMat = makeCanvasDecal('mat_shovel_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8DFC8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#E8DFC8';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.52);
    ctx2d.lineTo(w * 0.42, h * 0.22);
    ctx2d.lineTo(w * 0.56, h * 0.42);
    ctx2d.lineTo(w * 0.68, h * 0.28);
    ctx2d.lineTo(w * 0.80, h * 0.52);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP-07', w * 0.5, h * 0.74, w - 44);
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.10 });
  mountSurfaceDecal('shovel_blade_stencil', spadeMesh, stencilMat, [0.095 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0.044 * S, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: bladeFoldOffset
  });

  // Optional Rear Forged Pickaxe Tine (structure toggle)
  if (hasPickaxeTine) {
    const tineCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.5));
    const tineCollar = makeMesh('pickaxe_tine_collar', tineCollarGeo, matBrass);
    tineCollar.position.set(0, 0.016 * S, -0.022 * S);
    bladeFoldOffset.add(tineCollar);
    tineCollarGeo.dispose();

    const tineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, -0.016 * S], [0.055 * S, -0.012 * S], [0.145 * S, -0.004 * S],
      [0.145 * S, 0.005 * S], [0.055 * S, 0.015 * S], [0, 0.017 * S]
    ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }), 0.15);
    const tineMesh = markNamedPart(makeMesh('shovel_pickaxe_tine', tineGeo, matEdge));
    tineMesh.rotation.y = Math.PI;
    tineMesh.position.set(0, 0.016 * S, -0.022 * S);
    bladeFoldOffset.add(tineMesh);
    tineGeo.dispose();
  }

  // --- 6. Sockets & Analytical Collider ---
  addSocket('grip', animGroup, [0, L.yokeY + L.shaftLen * 0.42, 0], [0, 0, 0], {
    provides: 'tool'
  });
  addSocket('top_stack', bladeFoldOffset, [0, L.bladeBaseY + L.bladeH * 0.5, L.bladeThick * 0.5 + 0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.dBarH + L.dArmH * 0.45, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_shovel_body',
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