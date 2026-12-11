// Asset: closed_cell_sleeping_pad | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Z-fold accordion closed-cell EVA foam sleeping pad with aluminized egg-crate cells,
// hinged top fold panel, compression webbing straps, and optional side camp pillow & beacon.

export const meta = {
  id: 'closed_cell_sleeping_pad',
  name: 'Closed Cell Sleeping Pad',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'camp_rest_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'sleeping_pad', 'foam_mat', 'backpacking', 'gear'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Exposed inner reflective thermal cell surface when top panel is unfolded',
    top_stack: 'Top center of closed sleeping pad for stacking camp mugs, lanterns, or backpacks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_solar',
      options: ['alpine_solar', 'forest_ranger', 'canyon_ember']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.48,
      max: 0.72,
      step: 0.04
    },
    foldLayers: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasGearKit: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Solar Z-Fold',
      values: { colorway: 'alpine_solar', accentColor: '', padWidth: 0.58, foldLayers: 4, hasGearKit: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Ultralight 3-Fold Pad',
      values: { colorway: 'forest_ranger', accentColor: '', padWidth: 0.48, foldLayers: 3, hasGearKit: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Expedition 6-Fold Kit',
      values: { colorway: 'canyon_ember', accentColor: '', padWidth: 0.72, foldLayers: 6, hasGearKit: true, openAmount: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Night Camp Beacon',
      values: { colorway: 'forest_ranger', accentColor: '#00E5FF', padWidth: 0.62, foldLayers: 5, hasGearKit: true, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Unfolded Canyon Pad',
      values: { colorway: 'canyon_ember', accentColor: '#FF9E2C', padWidth: 0.66, foldLayers: 5, hasGearKit: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'dome_camping_tent',
    'camp_brass_lantern',
    'insulated_sleeping_bag',
    'hiking_daypack_backpack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_solar', 'forest_ranger', 'canyon_ember'], 'alpine_solar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.48, 0.72, 0.58);
  const foldLayers = clampInt(options.foldLayers, 3, 6, 4);
  const hasGearKit = options.hasGearKit !== undefined ? Boolean(options.hasGearKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, padWidth, foldLayers, hasGearKit, openAmount, nightMode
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
    alpine_solar:  { foam: '#E6B83A', foil: '#C4CED8', strap: '#343B44', pillow: '#2F6FD6', metal: '#D4A24C', beacon: '#FF9E2C' },
    forest_ranger: { foam: '#3B8C5A', foil: '#B8C4CC', strap: '#5A3A22', pillow: '#C93B4B', metal: '#D4A24C', beacon: '#00E5FF' },
    canyon_ember:  { foam: '#D95D39', foil: '#DFC8A2', strap: '#2E3A4D', pillow: '#3B8C5A', metal: '#B8C4D0', beacon: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_solar;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const padW = padWidth;
  const padD = 0.28;
  const layerH = 0.032;
  const layerPitch = 0.034;
  const baseStackH = (foldLayers - 1) * layerPitch + layerH;
  const hingeInset = 0.012;
  const lidHingeY = baseStackH + 0.002;
  const lidHingeZ = -padD * 0.5 + hingeInset;
  const foilH = 0.010;
  const rDimple = 0.024;
  const dimpleH = 0.014;
  const strapX = padW * 0.30;
  const strapW = 0.034;
  const strapThick = 0.007;
  const rPillow = 0.068;
  const pillowLen = padD * 0.92;
  const pillowX = padW * 0.5 + rPillow + 0.022;
  const rRing = 0.016;
  const rBeacon = 0.022;

  const L = strictLayout({
    padW, padD, layerH, layerPitch, foldLayers, baseStackH, hingeInset,
    lidHingeY, lidHingeZ, foilH, rDimple, dimpleH, strapX, strapW, strapThick,
    rPillow, pillowLen, pillowX, rRing, rBeacon
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matFoam = makeMat('mat_pad_foam', 'primary_surface', {
    color: pal.foam, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: weatherVal, aoMode: 'warm'
  });
  const matFoil = makeMat('mat_pad_foil', 'secondary_trim', {
    color: pal.foil, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.72,
    microTexture: true, microKind: 'cloth_fold', weathering: 'none', aoMode: 'cool'
  });
  const matStrap = makeMat('mat_pad_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: weatherVal
  });
  const matPillow = makeMat('mat_camp_pillow', 'cloth_accent', {
    color: pal.pillow, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'cloth', weathering: weatherVal, aoMode: 'warm'
  });
  const matMetal = makeMat('mat_pad_hardware', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBeacon = makeMat('mat_camp_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_solar;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_pad_foam) matByName.mat_pad_foam.color.set(p.foam);
    if (matByName.mat_pad_foil) matByName.mat_pad_foil.color.set(p.foil);
    if (matByName.mat_pad_strap) matByName.mat_pad_strap.color.set(p.strap);
    if (matByName.mat_camp_pillow) matByName.mat_camp_pillow.color.set(p.pillow);
    if (matByName.mat_pad_hardware) matByName.mat_pad_hardware.color.set(p.metal);
    if (matByName.mat_camp_beacon) {
      matByName.mat_camp_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_camp_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_camp_beacon, bHex, 1.45);
    }
  });

  const slabGeo = makeRoundedBox(L.padW, L.layerH, L.padD, 0.010, { segments: 2, smoothness: smoothVal });
  const spineGeo = makeRoundedBox(L.padW - 0.012, L.layerPitch + 0.016, 0.022, 0.009, { segments: 2, smoothness: smoothVal });

  for (let i = 0; i < L.foldLayers; i++) {
    const yCenter = L.layerH * 0.5 + i * L.layerPitch;
    const slab = makeMesh(`pad_fold_layer_${i + 1}`, slabGeo, matFoam);
    slab.position.set(0, yCenter, 0);
    if (i === 0) markNamedPart(slab);
    animGroup.add(slab);

    if (i < L.foldLayers - 1) {
      const zSign = i % 2 === 0 ? 1 : -1;
      const spine = makeMesh(`pad_fold_spine_${i + 1}`, spineGeo, matFoam);
      spine.position.set(0, yCenter + L.layerPitch * 0.5, zSign * (L.padD * 0.5 - 0.004));
      animGroup.add(spine);
    }
  }
  slabGeo.dispose();
  spineGeo.dispose();

  const innerFoilGeo = makeRoundedBox(L.padW - 0.018, L.foilH, L.padD - 0.018, 0.004, { segments: 1, smoothness: smoothVal });
  const innerFoil = markNamedPart(makeMesh('pad_inner_thermal_sheet', innerFoilGeo, matFoil));
  innerFoil.position.set(0, L.baseStackH + L.foilH * 0.25 - 0.003, 0);
  animGroup.add(innerFoil);
  innerFoilGeo.dispose();

  const dimpleGeo = new THREE.SphereGeometry(L.rDimple, 10, 7);
  dimpleGeo.scale(1.0, L.dimpleH / L.rDimple, 0.92);

  for (let row = 0; row < 2; row++) {
    const dz = (row - 0.5) * (L.padD * 0.44);
    for (let col = 0; col < 4; col++) {
      const dx = ((col - 1.5) / 3) * (L.padW * 0.72);
      const cell = makeMesh(`pad_inner_cell_${row}_${col}`, dimpleGeo, matFoil);
      cell.position.set(dx, L.baseStackH + 0.001, dz);
      animGroup.add(cell);
    }
  }

  const strapTopY = L.baseStackH - 0.008;
  const strapBotY = 0.006;
  const strapFrontZ = L.padD * 0.5 + L.strapThick * 0.5;
  const strapBackZ = -L.padD * 0.5 - L.strapThick * 0.5;
  const strapLoopPts = [
    [0, strapBotY, strapFrontZ],
    [0, strapTopY, strapFrontZ],
    [0, strapTopY, strapBackZ],
    [0, strapBotY, strapBackZ]
  ];
  const strapLoopGeo = makeTaperedTube(strapLoopPts, L.strapW * 0.5, {
    closed: true, profile: 'strap', aspect: 0.26, tubularSeg: 28, radialSeg: 8, widthHint: [1, 0, 0]
  });

  const buckleBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW + 0.014, 0.044, 0.018, 0.005, { segments: 1, smoothness: 2.6 }));
  const buckleProngGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW * 0.52, 0.018, 0.022, 0.004, { segments: 1, smoothness: 2.6 }));
  const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW + 0.012, 0.026, 0.014, 0.004, { segments: 1, smoothness: 2.6 }));
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0045, 8, 14);

  for (const [sIdx, sx] of [-L.strapX, L.strapX].entries()) {
    const tag = sIdx === 0 ? 'l' : 'r';
    const strapMesh = markNamedPart(makeMesh(`pad_compression_strap_${tag}`, strapLoopGeo, matStrap));
    strapMesh.position.set(sx, 0, 0);
    animGroup.add(strapMesh);

    const buckle = markNamedPart(makeMesh(`pad_front_buckle_${tag}`, buckleBodyGeo, matMetal));
    buckle.position.set(sx, L.baseStackH * 0.52, L.padD * 0.5 + 0.008);
    animGroup.add(buckle);

    const prong = makeMesh(`pad_buckle_clip_${tag}`, buckleProngGeo, matStrap);
    prong.position.set(sx, L.baseStackH * 0.52, L.padD * 0.5 + 0.011);
    animGroup.add(prong);

    const slider = makeMesh(`pad_rear_slider_${tag}`, sliderGeo, matMetal);
    slider.position.set(sx, L.baseStackH * 0.50, -L.padD * 0.5 - 0.007);
    animGroup.add(slider);

    const dRing = makeMesh(`pad_front_dring_${tag}`, ringGeo, matMetal);
    dRing.position.set(sx, L.baseStackH * 0.24, L.padD * 0.5 + 0.012);
    animGroup.add(dRing);
  }
  strapLoopGeo.dispose();
  buckleBodyGeo.dispose();
  buckleProngGeo.dispose();
  sliderGeo.dispose();

  const handlePts = [
    [-L.padW * 0.14, L.baseStackH * 0.50, L.padD * 0.5 - 0.006],
    [-L.padW * 0.09, L.baseStackH * 0.50, L.padD * 0.5 + 0.036],
    [L.padW * 0.09, L.baseStackH * 0.50, L.padD * 0.5 + 0.036],
    [L.padW * 0.14, L.baseStackH * 0.50, L.padD * 0.5 - 0.006]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.012, {
    profile: 'strap', aspect: 0.42, tubularSeg: 18, radialSeg: 8, widthHint: [0, 1, 0]
  });
  const carryHandle = markNamedPart(makeMesh('pad_carry_handle', handleGeo, matStrap));
  animGroup.add(carryHandle);
  handleGeo.dispose();

  const grommetGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.012, 8);
  for (const [gIdx, gx] of [-L.padW * 0.14, L.padW * 0.14].entries()) {
    const grom = makeMesh(`pad_handle_rivet_${gIdx === 0 ? 'l' : 'r'}`, grommetGeo, matMetal);
    grom.rotation.x = Math.PI / 2;
    grom.position.set(gx, L.baseStackH * 0.50, L.padD * 0.5 + 0.003);
    animGroup.add(grom);
  }
  grommetGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-155, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const topSlabZ = L.padD * 0.5 - L.hingeInset;
  const lidSlabGeo = makeRoundedBox(L.padW, L.layerH, L.padD, 0.010, { segments: 2, smoothness: smoothVal });
  const lidSlab = markNamedPart(makeMesh('pad_top_fold_panel', lidSlabGeo, matFoam));
  lidSlab.position.set(0, L.layerH * 0.5, topSlabZ);
  lidOffset.add(lidSlab);
  lidSlabGeo.dispose();

  const lidHingeSpineGeo = makeRoundedBox(L.padW - 0.012, L.layerH + 0.016, 0.022, 0.009, { segments: 2, smoothness: smoothVal });
  const lidHingeSpine = makeMesh('pad_top_hinge_spine', lidHingeSpineGeo, matFoam);
  lidHingeSpine.position.set(0, 0.004, -0.004);
  lidOffset.add(lidHingeSpine);
  lidHingeSpineGeo.dispose();

  const lidFoilGeo = makeRoundedBox(L.padW - 0.018, L.foilH, L.padD - 0.018, 0.004, { segments: 1, smoothness: smoothVal });
  const lidFoil = markNamedPart(makeMesh('pad_top_thermal_foil', lidFoilGeo, matFoil));
  lidFoil.position.set(0, L.layerH + L.foilH * 0.5 - 0.004, topSlabZ);
  lidOffset.add(lidFoil);
  lidFoilGeo.dispose();

  for (let row = 0; row < 3; row++) {
    const dz = topSlabZ + (row - 1) * (L.padD * 0.28);
    for (let col = 0; col < 5; col++) {
      if (row === 2 && col === 4) continue;
      const dx = ((col - 2) / 4) * (L.padW * 0.76);
      const pod = makeMesh(`pad_eggcrate_pod_${row}_${col}`, dimpleGeo, matFoil);
      pod.position.set(dx, L.layerH + L.foilH - 0.004, dz);
      lidOffset.add(pod);
    }
  }
  dimpleGeo.dispose();

  const matSpecBadge = makeCanvasDecal('mat_pad_spec_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('R-2.6 THERM', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CLOSED-CELL', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.08 });

  mountSurfaceDecal('pad_spec_patch_decal', lidFoil, matSpecBadge, [0.115, 0.056], {
    face: '+y',
    offsetUV: [L.padW * 0.34, -L.padD * 0.27],
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  if (hasGearKit) {
    const halfP = L.pillowLen * 0.5;
    const pillowProfile = [
      [0, -halfP],
      [L.rPillow * 0.68, -halfP],
      [L.rPillow * 0.96, -halfP * 0.78],
      [L.rPillow, 0],
      [L.rPillow * 0.94, halfP * 0.72],
      [L.rPillow * 0.42, halfP * 0.86],
      [L.rPillow * 0.58, halfP],
      [0, halfP]
    ];
    const pillowGeo = makeLatheProfile(pillowProfile, 16);
    const pillowMesh = markNamedPart(makeMesh('pad_camp_pillow_roll', pillowGeo, matPillow));
    pillowMesh.rotation.x = Math.PI / 2;
    pillowMesh.position.set(L.pillowX, L.rPillow, 0);
    animGroup.add(pillowMesh);
    pillowGeo.dispose();

    const cinchGeo = new THREE.TorusGeometry(L.rPillow * 0.46, 0.007, 8, 14);
    const cinchRing = makeMesh('pad_pillow_cinch_cord', cinchGeo, matStrap);
    cinchRing.position.set(L.pillowX, L.rPillow, halfP * 0.84);
    animGroup.add(cinchRing);
    cinchGeo.dispose();

    const cordLockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.022, 0.018, 0.005, { segments: 1, smoothness: 2.5 }));
    const cordLock = makeMesh('pad_pillow_cord_lock', cordLockGeo, matMetal);
    cordLock.position.set(L.pillowX, L.rPillow + L.rPillow * 0.46, halfP * 0.86);
    animGroup.add(cordLock);
    cordLockGeo.dispose();

    const tetherA = makeStrutBetween(
      'pad_pillow_tether_f',
      [L.padW * 0.5 - 0.010, L.rPillow, L.padD * 0.24],
      [L.pillowX - L.rPillow * 0.75, L.rPillow, L.padD * 0.24],
      0.009,
      matStrap,
      { embed: 0.014, radialSeg: 8, parent: animGroup }
    );
    const tetherB = makeStrutBetween(
      'pad_pillow_tether_b',
      [L.padW * 0.5 - 0.010, L.rPillow, -L.padD * 0.24],
      [L.pillowX - L.rPillow * 0.75, L.rPillow, -L.padD * 0.24],
      0.009,
      matStrap,
      { embed: 0.014, radialSeg: 8, parent: animGroup }
    );
    tetherA.userData.isTether = true;
    tetherB.userData.isTether = true;

    const beaconBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBeacon * 1.9, L.rBeacon * 2.2, L.rBeacon * 1.3, 0.008, { segments: 2, smoothness: 2.4 }));
    const beaconX = -L.strapX;
    const beaconY = L.baseStackH * 0.24 - 0.032;
    const beaconZ = L.padD * 0.5 + 0.018;
    const beaconBody = markNamedPart(makeMesh('pad_camp_beacon_body', beaconBodyGeo, matStrap));
    beaconBody.position.set(beaconX, Math.max(L.rBeacon * 1.15, beaconY), beaconZ);
    animGroup.add(beaconBody);
    beaconBodyGeo.dispose();

    const beaconLensGeo = new THREE.SphereGeometry(L.rBeacon * 0.68, 10, 8);
    beaconLensGeo.scale(1.0, 1.0, 0.55);
    const beaconLens = markNamedPart(makeMesh('pad_camp_beacon_lens', beaconLensGeo, matBeacon, false));
    beaconLens.position.set(beaconX, Math.max(L.rBeacon * 1.15, beaconY), beaconZ + L.rBeacon * 0.56);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    const carabiner = makeMesh('pad_beacon_carabiner', ringGeo, matMetal);
    carabiner.rotation.y = Math.PI / 2;
    carabiner.position.set(beaconX, Math.max(L.rBeacon * 1.15, beaconY) + L.rBeacon * 1.12, beaconZ - 0.003);
    animGroup.add(carabiner);
  }
  ringGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.lidHingeY + 0.010, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.layerH + L.foilH + L.dimpleH, topSlabZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_sleeping_pad',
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