// Asset: post_apocalyptic_crate | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'post_apocalyptic_crate',
  name: 'Post-Apocalyptic Supply Crate',
  pack: 'post_apocalyptic',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['post_apocalyptic', 'crate', 'supply', 'wasteland', 'salvage', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate cavity for salvage supplies, rations, or power cells',
    top_stack: 'Top center of reinforced lid for stacking lanterns, ammo tins, or small props',
    slot_1: 'Right-side utility hook for hanging tools, canteens, or small salvage gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rusted_olive',
      options: ['rusted_olive', 'hazard_ochre', 'bunker_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.00,
      min: 0.76,
      max: 1.24,
      step: 0.04
    },
    hasSalvageLoad: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Wasteland Supply Crate',
      values: { colorway: 'rusted_olive', accentColor: '', crateWidth: 1.00, hasSalvageLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Ammo Footlocker',
      values: { colorway: 'bunker_slate', accentColor: '', crateWidth: 0.76, hasSalvageLoad: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Convoy Salvage Box',
      values: { colorway: 'hazard_ochre', accentColor: '', crateWidth: 1.24, hasSalvageLoad: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Fusion Cache',
      values: { colorway: 'bunker_slate', accentColor: '#00E5FF', crateWidth: 1.04, hasSalvageLoad: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Hazard Crate',
      values: { colorway: 'hazard_ochre', accentColor: '#FF9E2C', crateWidth: 1.12, hasSalvageLoad: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'rusted_oil_drum_cluster',
    'scrap_metal_barricade',
    'wasteland_camp_lantern',
    'salvage_jerrycan_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rusted_olive', 'hazard_ochre', 'bunker_slate'], 'rusted_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.76, 1.24, 1.00);
  const hasSalvageLoad = options.hasSalvageLoad !== undefined ? Boolean(options.hasSalvageLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasSalvageLoad, openAmount, nightMode, scale: scaleVal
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
    rusted_olive: {
      body: '#5E684C',
      rust: '#9A5233',
      iron: '#3A3E44',
      brass: '#D4A24C',
      tarp: '#7E725C',
      fuel: '#B54434',
      glow: '#FF9E2C'
    },
    hazard_ochre: {
      body: '#B5843A',
      rust: '#7E3F2C',
      iron: '#343A42',
      brass: '#B8C4D0',
      tarp: '#5B664A',
      fuel: '#3B6E52',
      glow: '#FF3B6B'
    },
    bunker_slate: {
      body: '#525C68',
      rust: '#8C533A',
      iron: '#2D333B',
      brass: '#C99A49',
      tarp: '#565E66',
      fuel: '#A85832',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rusted_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.44 * S;
  const baseD = 0.62 * S;
  const skidH = 0.052 * S;
  const wallThick = 0.052 * S;
  const cavityDepth = baseH * 0.78;
  const cavityFloorY = skidH + baseH - cavityDepth;
  const cavityInnerW = baseW - wallThick * 2 - 0.024 * S;
  const cavityInnerD = baseD - wallThick * 2 - 0.024 * S;
  const lidH = 0.112 * S;
  const lidArchH = 0.042 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smoothK = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallThick,
    cavityDepth, cavityFloorY, cavityInnerW, cavityInnerD,
    lidH, lidArchH, lidHingeY, lidHingeZ, smoothK, hasSalvageLoad
  });

  const matBody = makeMat('mat_crate_body', 'wood_natural', {
    color: pal.body, roughness: 0.78, metalness: 0.04,
    microKind: 'wood', weathering: 'subtle'
  });
  const matRust = makeMat('mat_crate_rust', 'secondary_trim', {
    color: pal.rust, roughness: 0.62, metalness: 0.34, hdrMetalness: 0.66,
    microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTarp = makeMat('mat_crate_tarp', 'cloth_accent', {
    color: pal.tarp, roughness: 0.86, metalness: 0.02,
    microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matFuel = makeMat('mat_crate_fuel', 'primary_surface', {
    color: pal.fuel, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.55,
    weathering: 'subtle'
  });
  const matGlass = makeMat('mat_crate_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false
  });
  const matGlow = makeMat('mat_crate_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rusted_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.body);
    if (matByName.mat_crate_rust) matByName.mat_crate_rust.color.set(p.rust);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_tarp) matByName.mat_crate_tarp.color.set(p.tarp);
    if (matByName.mat_crate_fuel) matByName.mat_crate_fuel.color.set(p.fuel);
    if (matByName.mat_crate_glow) {
      matByName.mat_crate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crate_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_crate_glow, gHex, 1.45);
    }
  });

  // 1. Heavy Pallet Skids & Rubberized Iron Corner Shoes
  const skidRunGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.skidH, L.baseD - 0.04 * S, 0.012 * S, 2, L.smoothK));
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidRunGeo, matIron);
    skid.position.set(sx * (L.baseW * 0.5 - 0.10 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidRunGeo.dispose();

  const skidCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.28 * S, L.skidH * 0.72, 0.08 * S, 0.010 * S, 1, L.smoothK));
  for (const sz of [-1, 1]) {
    const cross = makeMesh(`crate_skid_cross_${sz > 0 ? 'f' : 'b'}`, skidCrossGeo, matRust);
    cross.position.set(0, L.skidH * 0.62, sz * (L.baseD * 0.5 - 0.12 * S));
    animGroup.add(cross);
  }
  skidCrossGeo.dispose();

  // 2. Hollow Reinforced Crate Body (Native Upward-Opening Recess)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matBody));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 3. Welded Steel Corner Bumpers, Strapping Bands, Side Braces & Handles
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.baseH + 0.014 * S, 0.062 * S, 0.012 * S, 2, L.smoothK));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.058 * S, 0.086 * S, 0.010 * S, 1, L.smoothK));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`crate_corner_${sideTag}`, cornerGeo, matIron);
      corner.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(corner);

      const gussetBot = makeMesh(`crate_gusset_bot_${sideTag}`, gussetGeo, matRust);
      gussetBot.position.set(sx * (L.baseW * 0.5 - 0.024 * S), L.skidH + 0.036 * S, sz * (L.baseD * 0.5 - 0.024 * S));
      animGroup.add(gussetBot);

      const rivet = makeMesh(`crate_rivet_${sideTag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.skidH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.014 * S));
      animGroup.add(rivet);
    }

    // Side diagonal salvage brace + recessed handle plate + heavy D-handle
    const sideX = sx * (L.baseW * 0.5 + 0.008 * S);
    const brace = makeStrutBetween(
      `crate_side_brace_${sx > 0 ? 'l' : 'r'}`,
      [sideX, L.skidH + 0.07 * S, -L.baseD * 0.38],
      [sideX, L.skidH + L.baseH - 0.07 * S, L.baseD * 0.38],
      0.015 * S,
      matRust,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    brace.castShadow = true;

    const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.088 * S, 0.16 * S, 0.006 * S, 1, L.smoothK));
    const handlePlate = makeMesh(`crate_handle_plate_${sx > 0 ? 'l' : 'r'}`, handlePlateGeo, matIron);
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.skidH + L.baseH * 0.54, 0);
    animGroup.add(handlePlate);
    handlePlateGeo.dispose();

    const handleGeo = new THREE.TorusGeometry(0.052 * S, 0.012 * S, 8, 14);
    const handle = makeMesh(`crate_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
    handle.rotation.y = Math.PI / 2;
    handle.position.set(sx * (L.baseW * 0.5 + 0.024 * S), L.skidH + L.baseH * 0.50, 0);
    animGroup.add(handle);
    handleGeo.dispose();
  }
  cornerGeo.dispose(); gussetGeo.dispose(); rivetGeo.dispose();

  // Horizontal steel reinforcement bands (front & back, clear of front stencil center)
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.08 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, L.smoothK));
  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    for (const [bIdx, yFrac] of [[1, 0.17], [2, 0.85]]) {
      const band = makeMesh(`crate_band_${faceTag}_${bIdx}`, strapGeo, matIron);
      band.position.set(0, L.skidH + L.baseH * yFrac, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(band);
    }
  }
  strapGeo.dispose();

  // Rear asymmetric welded patch plate + twin barrel hinges (Back-3/4 Polish)
  const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.016 * S, 0.006 * S, 1, L.smoothK));
  const rearPatch = makeMesh('crate_rear_patch', patchGeo, matRust);
  rearPatch.position.set(-L.baseW * 0.22, L.skidH + L.baseH * 0.50, -L.baseD * 0.5 - 0.006 * S);
  rearPatch.rotation.z = 0.045;
  animGroup.add(rearPatch);
  patchGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.095 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`crate_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matBrass);
    hinge.position.set(sx * (L.baseW * 0.30), L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(hinge);
  }
  hingeBarrelGeo.dispose();

  // 4. Front Lock Plate, Twin Toggle Latches & Asymmetric Salvaged Status Beacon
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, 0.056 * S], [0.072 * S, 0.056 * S], [0.058 * S, -0.058 * S], [0, -0.082 * S], [-0.058 * S, -0.058 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_lock_plate', lockPlateGeo, matIron));
  lockPlate.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.092 * S, 0.026 * S, 0.008 * S, 1, L.smoothK));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`crate_toggle_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matBrass);
    latch.position.set(sx * (L.baseW * 0.30), L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.014 * S);
    animGroup.add(latch);
  }
  latchGeo.dispose();

  // Asymmetric Salvaged Status Beacon on Front-Right Upper Collar
  const beaconX = L.baseW * 0.16;
  const beaconY = L.lidHingeY - 0.052 * S;
  const beaconZ = L.baseD * 0.5 + 0.014 * S;
  const beaconBaseGeo = new THREE.CylinderGeometry(0.032 * S, 0.036 * S, 0.022 * S, 10);
  beaconBaseGeo.rotateX(Math.PI / 2);
  const beaconBase = markNamedPart(makeMesh('crate_beacon_housing', beaconBaseGeo, matIron));
  beaconBase.position.set(beaconX, beaconY, beaconZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const beaconCore = makeMesh('crate_beacon_core', beaconCoreGeo, matGlow, false);
  beaconCore.position.set(beaconX, beaconY, beaconZ + 0.014 * S);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconGlassGeo = new THREE.SphereGeometry(0.025 * S, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
  beaconGlassGeo.rotateX(Math.PI / 2);
  const beaconGlass = makeMesh('crate_beacon_lens', beaconGlassGeo, matGlass, false);
  beaconGlass.position.set(beaconX, beaconY, beaconZ + 0.006 * S);
  animGroup.add(beaconGlass);
  beaconGlassGeo.dispose();

  const beaconGuardGeo = new THREE.TorusGeometry(0.028 * S, 0.0045 * S, 6, 12);
  const beaconGuard = makeMesh('crate_beacon_guard', beaconGuardGeo, matBrass);
  beaconGuard.position.set(beaconX, beaconY, beaconZ + 0.012 * S);
  animGroup.add(beaconGuard);
  beaconGuardGeo.dispose();

  // 5. High-Res Weathered Hazard & Salvage Stencil Decals
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#E0A82E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(20, 20, w - 40, 34);
    ctx2d.clip();
    ctx2d.fillStyle = '#E0A82E';
    for (let x = -40; x < w + 40; x += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 20);
      ctx2d.lineTo(x + 20, 20);
      ctx2d.lineTo(x + 4, 54);
      ctx2d.lineTo(x - 16, 54);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUPPLY // SEC-09', w * 0.5, h * 0.64, w - 64);
  }, { width: 512, height: 192, roughness: 0.72, metalness: 0.05 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.52, L.baseH * 0.36], {
    face: '+z',
    offsetUV: [0, -L.baseH * 0.06],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearStencil = makeCanvasDecal('mat_crate_rear_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2D4B7';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E2D4B7';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SALVAGE UNIT 47', w * 0.5, h * 0.42, w - 48);
    for (let i = 0; i < 16; i++) {
      const bw = (i % 3 === 0) ? 10 : 5;
      ctx2d.fillRect(72 + i * 22, h * 0.64, bw, 32);
    }
  }, { width: 512, height: 160, roughness: 0.76, metalness: 0.04 });

  mountSurfaceDecal('crate_rear_stencil', baseMesh, matRearStencil, [L.baseW * 0.40, L.baseH * 0.30], {
    face: '-z',
    offsetUV: [L.baseW * 0.16, -L.baseH * 0.02],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Interior Salvage Load (Analytical Non-Overlapping Cavity Packing)
  if (hasSalvageLoad) {
    const linerGeo = makeRoundedBox(L.cavityInnerW, 0.018 * S, L.cavityInnerD, 0.006 * S, 1, L.smoothK);
    const liner = makeMesh('crate_inner_liner', linerGeo, matTarp);
    liner.position.set(0, L.cavityFloorY + 0.009 * S, 0);
    animGroup.add(liner);
    linerGeo.dispose();

    const floorTopY = L.cavityFloorY + 0.018 * S;

    // Salvaged Fuel Jerrycan (left cavity)
    const canW = Math.min(0.24 * S, L.cavityInnerW * 0.34);
    const canH = 0.25 * S;
    const canD = Math.min(0.16 * S, L.cavityInnerD * 0.38);
    const fuelGeo = bakeConvexEdgeHighlight(makeRoundedBox(canW, canH, canD, 0.018 * S, 2, 2.4));
    const fuelCan = markNamedPart(makeMesh('salvage_fuel_can', fuelGeo, matFuel));
    const fuelX = -L.cavityInnerW * 0.28;
    const fuelZ = -L.cavityInnerD * 0.08;
    fuelCan.position.set(fuelX, floorTopY + canH * 0.5, fuelZ);
    fuelCan.rotation.y = 0.06;
    animGroup.add(fuelCan);
    fuelGeo.dispose();

    const spoutGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.045 * S, 8);
    const spout = makeMesh('salvage_fuel_spout', spoutGeo, matBrass);
    spout.position.set(fuelX + canW * 0.24, floorTopY + canH + 0.016 * S, fuelZ + canD * 0.18);
    animGroup.add(spout);
    spoutGeo.dispose();

    // Rolled Canvas Tarp (rear-right cavity)
    const rTarp = 0.068 * S;
    const tarpLen = Math.min(0.32 * S, L.cavityInnerW * 0.44);
    const tarpGeo = makeLatheProfile([
      [0, -tarpLen * 0.5],
      [rTarp * 0.92, -tarpLen * 0.5],
      [rTarp, -tarpLen * 0.38],
      [rTarp * 0.96, 0],
      [rTarp, tarpLen * 0.38],
      [rTarp * 0.92, tarpLen * 0.5],
      [0, tarpLen * 0.5]
    ], 12);
    tarpGeo.rotateZ(Math.PI / 2);
    const tarpRoll = markNamedPart(makeMesh('salvage_tarp_roll', tarpGeo, matTarp));
    const tarpX = L.cavityInnerW * 0.18;
    const tarpZ = -L.cavityInnerD * 0.22;
    tarpRoll.position.set(tarpX, floorTopY + rTarp * 0.94, tarpZ);
    tarpRoll.rotation.y = -0.05;
    animGroup.add(tarpRoll);
    tarpGeo.dispose();

    const tarpStrapGeo = new THREE.TorusGeometry(rTarp + 0.003 * S, 0.008 * S, 6, 12);
    tarpStrapGeo.rotateY(Math.PI / 2);
    for (const sx of [-1, 1]) {
      const strap = makeMesh(`salvage_tarp_strap_${sx > 0 ? 'l' : 'r'}`, tarpStrapGeo, matIron);
      strap.position.set(tarpX + sx * tarpLen * 0.28, floorTopY + rTarp * 0.94, tarpZ);
      animGroup.add(strap);
    }
    tarpStrapGeo.dispose();

    // Stacked Ration Tins (front-right cavity, analytical non-overlapping placement)
    const rTin = 0.044 * S;
    const tinH = 0.095 * S;
    const tinGeo = makeLatheProfile([
      [0, 0], [rTin * 0.96, 0], [rTin, 0.008 * S], [rTin * 0.96, 0.015 * S],
      [rTin * 0.96, tinH - 0.015 * S], [rTin, tinH - 0.008 * S], [rTin * 0.96, tinH], [0, tinH]
    ], 12);
    const tinBaseX = L.cavityInnerW * 0.26;
    const tinBaseZ = L.cavityInnerD * 0.20;
    const tinCoords = [
      [1, tinBaseX - rTin * 1.12, floorTopY, tinBaseZ],
      [2, tinBaseX + rTin * 1.12, floorTopY, tinBaseZ],
      [3, tinBaseX, floorTopY + tinH, tinBaseZ]
    ];
    for (const [ti, tx, ty, tz] of tinCoords) {
      const tin = makeMesh(`salvage_ration_tin_${ti}`, tinGeo, ti === 3 ? matBrass : matRust);
      tin.position.set(tx, ty, tz);
      tin.rotation.y = (rand() - 0.5) * 0.25;
      animGroup.add(tin);
    }
    tinGeo.dispose();

    // Glowing Salvaged Fusion Power Cell (center-front hero loot)
    const rCell = 0.042 * S;
    const cellLen = 0.19 * S;
    const cellX = 0.0;
    const cellY = floorTopY + rCell * 1.05;
    const cellZ = L.cavityInnerD * 0.18;

    const cellCoreGeo = new THREE.CylinderGeometry(rCell * 0.62, rCell * 0.62, cellLen * 0.64, 10);
    cellCoreGeo.rotateZ(Math.PI / 2);
    const cellCore = markNamedPart(makeMesh('salvage_fusion_core', cellCoreGeo, matGlow, false));
    cellCore.position.set(cellX, cellY, cellZ);
    animGroup.add(cellCore);
    cellCoreGeo.dispose();

    const cellGlassGeo = new THREE.CylinderGeometry(rCell * 0.86, rCell * 0.86, cellLen * 0.66, 12);
    cellGlassGeo.rotateZ(Math.PI / 2);
    const cellGlass = makeMesh('salvage_fusion_glass', cellGlassGeo, matGlass, false);
    cellGlass.position.set(cellX, cellY, cellZ);
    animGroup.add(cellGlass);
    cellGlassGeo.dispose();

    const cellCapGeo = new THREE.CylinderGeometry(rCell, rCell, cellLen * 0.19, 12);
    cellCapGeo.rotateZ(Math.PI / 2);
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`salvage_fusion_cap_${sx > 0 ? 'l' : 'r'}`, cellCapGeo, matIron);
      cap.position.set(cellX + sx * cellLen * 0.40, cellY, cellZ);
      animGroup.add(cap);
    }
    cellCapGeo.dispose();
  }

  // 7. Articulated Hollow Hinged Lid (Zeroed Rest Pose + Offset Group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.baseW + 0.018 * S, L.baseW * 0.94, L.lidH,
    L.baseD + 0.018 * S, L.baseD * 0.94, L.lidArchH,
    { hollow: true, wallThickness: 0.032 * S }
  );
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin hollow steel lid straps
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.068 * S, L.lidH + 0.016 * S,
    L.baseD + 0.036 * S, L.baseD * 0.96, L.lidArchH + 0.014 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`crate_lid_band_${bIdx}`, lidBandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Front lid lip hasp tongue
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.092 * S, 0.024 * S, 0.008 * S, 1, L.smoothK));
  const hasp = makeMesh('crate_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.012 * S, L.baseD + 0.020 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Top-Down Polish: 4 Corner Tie-Down Rings + Asymmetric Welded Lid Patch
  const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12);
  ringGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const ring = makeMesh(`crate_lid_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ringGeo, matBrass);
      ring.position.set(
        sx * (L.baseW * 0.42),
        L.lidH + L.lidArchH * 0.52,
        L.baseD * 0.5 + sz * (L.baseD * 0.38)
      );
      lidOffset.add(ring);
    }
  }
  ringGeo.dispose();

  const lidPatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.014 * S, 0.14 * S, 0.004 * S, 1, L.smoothK));
  const lidPatch = makeMesh('crate_lid_patch', lidPatchGeo, matRust);
  lidPatch.position.set(L.baseW * 0.24, L.lidH + L.lidArchH - 0.002 * S, L.baseD * 0.66);
  lidPatch.rotation.y = -0.08;
  lidOffset.add(lidPatch);
  lidPatchGeo.dispose();

  // Top Lid Stencil Decal (clear of bands & patch)
  const matLidStencil = makeCanvasDecal('mat_crate_lid_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0A82E';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#E0A82E';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THIS SIDE UP', w * 0.5, h * 0.5, w - 64);
  }, { width: 512, height: 192, roughness: 0.72, metalness: 0.05 });

  mountSurfaceDecal('crate_lid_stencil', lidMesh, matLidStencil, [L.baseW * 0.44, L.baseD * 0.26], {
    face: '+y',
    offsetUV: [0, -L.baseD * 0.02],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Strapped-on Salvaged Crowbar along rear lid edge when loaded (asymmetric wasteland hero accent)
  if (hasSalvageLoad) {
    const barY = L.lidH + L.lidArchH + 0.018 * S;
    const barZ = L.baseD * 0.20;
    const halfBar = Math.min(0.28 * S, L.baseW * 0.32);
    const barGeo = makeTaperedTube([
      [-halfBar, barY, barZ + 0.025 * S],
      [-halfBar * 0.78, barY, barZ],
      [halfBar * 0.72, barY, barZ],
      [halfBar, barY + 0.012 * S, barZ - 0.032 * S]
    ], [0.010 * S, 0.014 * S, 0.014 * S, 0.011 * S], 14, 8, { profile: 'rect', aspect: 0.75 });
    const crowbar = markNamedPart(makeMesh('salvage_lid_crowbar', barGeo, matFuel));
    lidOffset.add(crowbar);
    barGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.034 * S, 0.036 * S, 0.005 * S, 1, L.smoothK));
    for (const sx of [-1, 1]) {
      const clip = makeMesh(`salvage_crowbar_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matIron);
      clip.position.set(sx * halfBar * 0.48, barY - 0.010 * S, barZ);
      lidOffset.add(clip);
    }
    clipGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.03 * S, L.skidH + L.baseH * 0.54, 0], [0, Math.PI / 2, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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