// Asset: halloween_coffin | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized hexagonal Halloween coffin with hollow velvet cavity, articulated lid, and spooky decor.

export const meta = {
  id: 'halloween_coffin',
  name: 'Halloween Spooky Coffin',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['halloween', 'holiday', 'coffin', 'spooky', 'gothic', 'vampire', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of velvet coffin interior for spooky loot, relics, or status VFX',
    slot_1: 'Foot-end interior slot for secondary pickups or props',
    top_stack: 'Top center of closed coffin lid for stacking candles, pumpkins, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vampire_velvet',
      options: ['vampire_velvet', 'weathered_crypt', 'pumpkin_harvest']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coffinLength: {
      type: 'number',
      group: 'proportion',
      default: 1.86,
      min: 1.45,
      max: 2.25,
      step: 0.05
    },
    hasSpookyDecor: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vampire Velvet Coffin',
      values: { colorway: 'vampire_velvet', accentColor: '', coffinLength: 1.86, hasSpookyDecor: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Casket',
      values: { colorway: 'weathered_crypt', accentColor: '', coffinLength: 1.45, hasSpookyDecor: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Open Vampire Sarcophagus',
      values: { colorway: 'vampire_velvet', accentColor: '', coffinLength: 2.25, hasSpookyDecor: true, openAmount: 0.65, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Haunted Midnight Crypt',
      values: { colorway: 'weathered_crypt', accentColor: '#00E5FF', coffinLength: 1.90, hasSpookyDecor: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Harvest Ajar Casket',
      values: { colorway: 'pumpkin_harvest', accentColor: '#FF9E2C', coffinLength: 1.65, hasSpookyDecor: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'jack_o_lantern_lamp',
    'spooky_graveyard_headstone',
    'witch_brewing_cauldron',
    'gothic_iron_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vampire_velvet', 'weathered_crypt', 'pumpkin_harvest'], 'vampire_velvet');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coffinLength = clamp(options.coffinLength, 1.45, 2.25, 1.86);
  const hasSpookyDecor = options.hasSpookyDecor !== undefined ? Boolean(options.hasSpookyDecor) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, coffinLength, hasSpookyDecor, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    vampire_velvet:  { wood: '#4A2B26', woodDark: '#311B18', velvet: '#9E1F32', iron: '#343A44', brass: '#D4A24C', bone: '#EFE5D1', wax: '#FFF4DE', pumpkin: '#E86F24', stem: '#3B6E38', glow: '#FF3B6B' },
    weathered_crypt: { wood: '#4D4B54', woodDark: '#34323A', velvet: '#4A2E66', iron: '#2A303A', brass: '#98A4B3', bone: '#E2E4DC', wax: '#E8F0EB', pumpkin: '#D97B29', stem: '#2F5934', glow: '#00E5FF' },
    pumpkin_harvest: { wood: '#6E4726', woodDark: '#4B2F18', velvet: '#7A2E5C', iron: '#3A3533', brass: '#E2AC44', bone: '#F4E8D2', wax: '#FFF6E5', pumpkin: '#F2741F', stem: '#3F7D3B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.vampire_velvet;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const len = coffinLength * S;
  const halfL = len * 0.5;
  const shX = -halfL * 0.34;
  const shHalfW = 0.38 * S;
  const headHalfW = 0.23 * S;
  const footHalfW = 0.19 * S;
  const wallT = 0.058 * S;
  const footH = 0.042 * S;
  const plinthH = 0.068 * S;
  const floorH = 0.046 * S;
  const wallH = 0.34 * S;
  const rimH = 0.044 * S;
  const lidSkirtH = 0.062 * S;
  const lidCrownH = 0.088 * S;
  const cavityFloorY = footH + plinthH + floorH;
  const lidHingeY = footH + plinthH + wallH + rimH;
  const lidHingeZ = -(shHalfW + 0.018 * S);

  const L = strictLayout({
    S, len, halfL, shX, shHalfW, headHalfW, footHalfW, wallT,
    footH, plinthH, floorH, wallH, rimH, lidSkirtH, lidCrownH,
    cavityFloorY, lidHingeY, lidHingeZ
  });

  const makeHexCCW = (inset) => {
    const hl = L.halfL - inset;
    const hw = Math.max(0.06 * S, L.headHalfW - inset);
    const sw = Math.max(0.08 * S, L.shHalfW - inset);
    const fw = Math.max(0.05 * S, L.footHalfW - inset);
    return [
      [-hl, -hw],
      [L.shX, -sw],
      [hl, -fw],
      [hl, fw],
      [L.shX, sw],
      [-hl, hw]
    ];
  };
  const makeHexCW = (inset) => makeHexCCW(inset).reverse();

  const matWood = makeMat('mat_coffin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_coffin_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.03
  });
  const matVelvet = makeMat('mat_coffin_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_coffin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_coffin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBone = makeMat('mat_coffin_bone', 'secondary_trim', {
    color: pal.bone, roughness: 0.56, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone'
  });
  const matWax = makeMat('mat_coffin_wax', 'secondary_trim', {
    color: pal.wax, roughness: 0.44, metalness: 0.02
  });
  const matPumpkin = makeMat('mat_coffin_pumpkin', 'primary_surface', {
    color: pal.pumpkin, roughness: 0.48, metalness: 0.02
  });
  const matStem = makeMat('mat_coffin_stem', 'wood_natural', {
    color: pal.stem, roughness: 0.78, metalness: 0.02
  });
  const matGlow = makeMat('mat_coffin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vampire_velvet;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_coffin_wood) matByName.mat_coffin_wood.color.set(p.wood);
    if (matByName.mat_coffin_wood_dark) matByName.mat_coffin_wood_dark.color.set(p.woodDark);
    if (matByName.mat_coffin_velvet) matByName.mat_coffin_velvet.color.set(p.velvet);
    if (matByName.mat_coffin_iron) matByName.mat_coffin_iron.color.set(p.iron);
    if (matByName.mat_coffin_brass) matByName.mat_coffin_brass.color.set(p.brass);
    if (matByName.mat_coffin_bone) matByName.mat_coffin_bone.color.set(p.bone);
    if (matByName.mat_coffin_wax) matByName.mat_coffin_wax.color.set(p.wax);
    if (matByName.mat_coffin_pumpkin) matByName.mat_coffin_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_coffin_stem) matByName.mat_coffin_stem.color.set(p.stem);
    if (matByName.mat_coffin_glow) {
      matByName.mat_coffin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_coffin_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_coffin_glow, gHex, 1.45);
    }
  });

  // --- Primary Base: Plinth, Feet, Solid Floor, Hollow Walls, Rim ---
  const plinthGeo = makeBeveledExtrude(makeHexCCW(-0.024 * S), L.plinthH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  });
  const plinthMesh = markNamedPart(makeMesh('coffin_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const floorGeo = makeBeveledExtrude(makeHexCCW(0.010 * S), L.floorH, 0.006 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1
  });
  const floorMesh = makeMesh('coffin_floor', floorGeo, matWoodDark);
  floorMesh.position.set(0, L.footH + L.plinthH + L.floorH * 0.5, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const wallsGeo = makeBeveledExtrude(makeHexCCW(0), L.wallH, 0.010 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2,
    holes: [makeHexCW(L.wallT)]
  });
  const wallsMesh = markNamedPart(makeMesh('coffin_walls', wallsGeo, matWood));
  wallsMesh.position.set(0, L.footH + L.plinthH + L.wallH * 0.5, 0);
  wallsMesh.userData.aoOccluder = false;
  animGroup.add(wallsMesh);
  wallsGeo.dispose();

  const rimGeo = makeBeveledExtrude(makeHexCCW(-0.014 * S), L.rimH, 0.009 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2,
    holes: [makeHexCW(L.wallT - 0.006 * S)]
  });
  const rimMesh = markNamedPart(makeMesh('coffin_rim', rimGeo, matWoodDark));
  rimMesh.position.set(0, L.footH + L.plinthH + L.wallH + L.rimH * 0.5, 0);
  rimMesh.userData.aoOccluder = false;
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // Velvet lining pad & head pillow inside hollow cavity
  const velvetH = 0.038 * S;
  const velvetGeo = makeBeveledExtrude(makeHexCCW(L.wallT + 0.008 * S), velvetH, 0.008 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1
  });
  const velvetMesh = markNamedPart(makeMesh('coffin_velvet_lining', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + velvetH * 0.5, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const pillowGeo = makeRoundedBox(0.28 * S, 0.095 * S, 0.36 * S, 0.036 * S, 2, 2.4);
  const pillowMesh = markNamedPart(makeMesh('coffin_velvet_pillow', pillowGeo, matVelvet));
  pillowMesh.position.set(-L.halfL + 0.25 * S, L.cavityFloorY + velvetH + 0.038 * S, 0);
  pillowMesh.rotation.z = -0.14;
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  // --- Secondary Hardware: 6 Iron Feet, 6 Corner Brackets + Rivets, 4 Pallbearer Handles ---
  const outerPts = makeHexCCW(0);
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH + 0.012 * S, 0.095 * S, 0.014 * S, 1, 2.8));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.wallH + 0.010 * S, 0.054 * S, 0.010 * S, 1, 3.0));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (let i = 0; i < outerPts.length; i++) {
    const [vx, vz] = outerPts[i];
    const foot = makeMesh(`coffin_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(vx * 0.94, (L.footH + 0.012 * S) * 0.5, vz * 0.92);
    animGroup.add(foot);

    const bracket = makeMesh(`coffin_bracket_${i + 1}`, bracketGeo, matIron);
    bracket.position.set(vx * 0.995, L.footH + L.plinthH + L.wallH * 0.5, vz * 0.995);
    animGroup.add(bracket);

    const rivetTop = makeMesh(`coffin_rivet_${i + 1}`, rivetGeo, matBrass);
    rivetTop.position.set(vx * 1.01, L.footH + L.plinthH + L.wallH * 0.82, vz * 1.01);
    animGroup.add(rivetTop);
  }
  footGeo.dispose();
  bracketGeo.dispose();

  // 4 Pallbearer carry handles (2 front +Z, 2 back -Z) on the long shoulder-to-foot flanks
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, 0.022 * S, 0.008 * S, 1, 3.0));
  const handleRingGeo = new THREE.TorusGeometry(0.048 * S, 0.012 * S, 8, 14);
  const flankDx = L.halfL - L.shX;
  const flankDz = L.footHalfW - L.shHalfW;
  const flankYawFront = -Math.atan2(flankDz, flankDx);
  const handleY = L.footH + L.plinthH + L.wallH * 0.52;

  for (const sz of [1, -1]) {
    const sideTag = sz > 0 ? 'front' : 'back';
    for (const [hIdx, t] of [[1, 0.28], [2, 0.72]]) {
      const hx = L.shX + flankDx * t;
      const hz = sz * (L.shHalfW + flankDz * t + 0.012 * S);
      const yaw = sz > 0 ? flankYawFront : -flankYawFront;

      const plate = makeMesh(`coffin_handle_plate_${sideTag}_${hIdx}`, handlePlateGeo, matIron);
      plate.position.set(hx, handleY, hz);
      plate.rotation.y = yaw;
      animGroup.add(plate);

      const ring = makeMesh(`coffin_handle_ring_${sideTag}_${hIdx}`, handleRingGeo, matBrass);
      ring.position.set(hx + Math.sin(yaw) * sz * 0.018 * S, handleY - 0.028 * S, hz + Math.cos(yaw) * sz * 0.018 * S);
      ring.rotation.y = yaw;
      ring.rotation.x = sz * 0.16;
      animGroup.add(ring);
    }
  }
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  // Front gothic lock escutcheon + glowing focal gem on front shoulder (+Z)
  const lockX = L.shX + flankDx * 0.06;
  const lockZ = L.shHalfW + flankDz * 0.06 + 0.016 * S;
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.065 * S, 0.055 * S], [0.065 * S, 0.055 * S], [0.052 * S, -0.055 * S], [0, -0.092 * S], [-0.052 * S, -0.055 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('coffin_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(lockX, L.lidHingeY - 0.048 * S, lockZ);
  lockPlate.rotation.y = flankYawFront;
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const lockGem = markNamedPart(makeMesh('coffin_lock_gem', lockGemGeo, matGlow, false));
  lockGem.position.set(lockX + Math.sin(flankYawFront) * 0.018 * S, L.lidHingeY - 0.044 * S, lockZ + Math.cos(flankYawFront) * 0.018 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // Twin rear iron hinge blocks bridged to lid_pivot axis at z = L.lidHingeZ
  const hingeXs = [L.shX - 0.08 * S, L.shX + 0.34 * S];
  const knuckleGeo = new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.095 * S, 10);
  knuckleGeo.rotateZ(Math.PI / 2);
  for (const [hi, hx] of hingeXs.entries()) {
    const wallRearZ = hx <= L.shX
      ? -(L.shHalfW + (L.headHalfW - L.shHalfW) * ((L.shX - hx) / (L.shX + L.halfL)))
      : -(L.shHalfW + (L.footHalfW - L.shHalfW) * ((hx - L.shX) / (L.halfL - L.shX)));
    makeStrutBetween(
      `coffin_hinge_bridge_${hi + 1}`,
      [hx, L.lidHingeY - 0.035 * S, wallRearZ + 0.025 * S],
      [hx, L.lidHingeY, L.lidHingeZ],
      [0.024 * S, 0.020 * S],
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    const knuckle = makeMesh(`coffin_hinge_knuckle_${hi + 1}`, knuckleGeo, matIron);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // --- Articulated Hollow Lid (Zeroed Rest Pose lid_pivot -> lid_open_offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Hollow lid skirt so interior loot never clips when closed
  const lidSkirtGeo = makeBeveledExtrude(makeHexCCW(-0.018 * S), L.lidSkirtH, 0.010 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2,
    holes: [makeHexCW(L.wallT + 0.008 * S)]
  });
  const lidSkirt = markNamedPart(makeMesh('coffin_lid_skirt', lidSkirtGeo, matWoodDark));
  lidSkirt.position.set(0, L.lidSkirtH * 0.5, lidCenterZ);
  lidSkirt.userData.aoOccluder = false;
  lidOffset.add(lidSkirt);
  lidSkirtGeo.dispose();

  // Raised beveled lid crown sealing the top
  const lidCrownGeo = makeBeveledExtrude(makeHexCCW(0.036 * S), L.lidCrownH, 0.018 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  });
  const lidCrown = markNamedPart(makeMesh('coffin_lid_crown', lidCrownGeo, matWood));
  lidCrown.position.set(0, L.lidSkirtH + L.lidCrownH * 0.5 - 0.012 * S, lidCenterZ);
  lidOffset.add(lidCrown);
  lidCrownGeo.dispose();

  // Top bevel cap ridge + gothic brass cross ornament
  const lidTopY = L.lidSkirtH + L.lidCrownH - 0.006 * S;
  const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.024 * S, 0.072 * S, 0.008 * S, 1, 3.0));
  const crossV = markNamedPart(makeMesh('coffin_lid_cross_long', crossVGeo, matBrass));
  crossV.position.set(L.shX + 0.14 * S, lidTopY + 0.012 * S, lidCenterZ);
  lidOffset.add(crossV);
  crossVGeo.dispose();

  const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.028 * S, 0.34 * S, 0.008 * S, 1, 3.0));
  const crossH = makeMesh('coffin_lid_cross_bar', crossHGeo, matBrass);
  crossH.position.set(L.shX - 0.02 * S, lidTopY + 0.015 * S, lidCenterZ);
  lidOffset.add(crossH);
  crossHGeo.dispose();

  const crossCenterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const crossCenter = makeMesh('coffin_lid_emblem_gem', crossCenterGeo, matGlow, false);
  crossCenter.scale.set(1.0, 0.55, 1.0);
  crossCenter.position.set(L.shX - 0.02 * S, lidTopY + 0.034 * S, lidCenterZ);
  lidOffset.add(crossCenter);
  crossCenterGeo.dispose();

  // Lid hinge straps + front hasp + 6 brass coffin nails
  for (const [si, hx] of hingeXs.entries()) {
    makeStrutBetween(
      `coffin_lid_hinge_strap_${si + 1}`,
      [hx, 0.008 * S, 0],
      [hx, L.lidSkirtH + 0.010 * S, lidCenterZ - L.shHalfW * 0.55],
      [0.018 * S, 0.016 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: lidOffset }
    );
  }
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.088 * S, 0.022 * S, 0.007 * S, 1, 3.0));
  const haspMesh = makeMesh('coffin_lid_hasp', haspGeo, matBrass);
  haspMesh.position.set(lockX, -0.010 * S, lidCenterZ + lockZ + 0.008 * S);
  haspMesh.rotation.y = flankYawFront;
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  const lidRimPts = makeHexCCW(0.012 * S);
  for (let i = 0; i < lidRimPts.length; i++) {
    const [nx, nz] = lidRimPts[i];
    const nail = makeMesh(`coffin_lid_nail_${i + 1}`, rivetGeo, matBrass);
    nail.position.set(nx, L.lidSkirtH + 0.008 * S, lidCenterZ + nz);
    lidOffset.add(nail);
  }
  rivetGeo.dispose();

  // Engraved gothic nameplate decal on foot-end of coffin lid (+Y face)
  const matPlaqueDecal = makeCanvasDecal('mat_coffin_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9C7432';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F2CA66';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('R.I.P.', w * 0.5, h * 0.44, w - 64);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('OCT 31', w * 0.5, h * 0.74, w - 72);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('coffin_lid_plaque', lidCrown, matPlaqueDecal, [0.28 * S, 0.14 * S], {
    face: '+y',
    offsetUV: [L.halfL * 0.42, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // --- Structure Knob: Spooky Interior & Exterior Halloween Decor ---
  if (hasSpookyDecor) {
    // 1. Stylized spooky skull resting on velvet pillow inside cavity
    const skullGroupY = L.cavityFloorY + velvetH + 0.145 * S;
    const skullX = -L.halfL + 0.28 * S;
    const skullGeo = makeSmoothBlob(0.095 * S, {
      wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.4, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.96, seed: 13
    });
    const skullMesh = markNamedPart(makeMesh('coffin_interior_skull', skullGeo, matBone));
    skullMesh.position.set(skullX, skullGroupY, 0);
    skullMesh.rotation.set(0.06, 0.25, -0.35);
    animGroup.add(skullMesh);
    skullGeo.dispose();

    const jawGeo = makeRoundedBox(0.09 * S, 0.052 * S, 0.088 * S, 0.016 * S, 1, 2.5);
    const jawMesh = makeMesh('coffin_skull_jaw', jawGeo, matBone);
    jawMesh.position.set(skullX + 0.055 * S, skullGroupY - 0.048 * S, 0.005 * S);
    jawMesh.rotation.set(0.06, 0.25, -0.25);
    animGroup.add(jawMesh);
    jawGeo.dispose();

    const rEye = 0.018 * S;
    const eyeGeo = new THREE.SphereGeometry(rEye, 8, 6);
    for (const sz of [-1, 1]) {
      const eye = makeMesh(`coffin_skull_eye_${sz > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
      eye.position.set(skullX + 0.072 * S, skullGroupY + 0.012 * S, sz * 0.036 * S);
      animGroup.add(eye);
    }
    eyeGeo.dispose();

    // 2. Glowing ectoplasm soul-crystal cluster inside foot-end of cavity
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));
    for (const [ci, cx, cy, cz, sy, rz] of [
      [1, L.halfL * 0.34, 0.055, 0.01, 1.45, 0.14],
      [2, L.halfL * 0.44, 0.042, -0.055, 1.15, -0.28],
      [3, L.halfL * 0.24, 0.038, 0.052, 1.05, 0.32]
    ]) {
      const shard = makeMesh(`coffin_soul_crystal_${ci}`, crystalGeo, matGlow, false);
      shard.scale.set(0.65, sy, 0.65);
      shard.position.set(cx, L.cavityFloorY + velvetH + cy * S, cz * S);
      shard.rotation.set(0.18 * ci, 0.55 * ci, rz);
      animGroup.add(shard);
    }
    crystalGeo.dispose();

    // 3. Exterior carved Halloween mini-pumpkin (sum-of-radii clear of front-right flank, seated on y = 0)
    const rPumpkin = 0.145 * S;
    const pumpX = L.halfL * 0.58;
    const pumpZ = L.shHalfW + rPumpkin + 0.035 * S;
    const pumpY = rPumpkin * 0.78;
    const lobeGeo = makeSmoothBlob(rPumpkin * 0.78, {
      wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 0.72, scaleY: 1.0, scaleZ: 0.92, seed: 21
    });
    for (let li = 0; li < 6; li++) {
      const ang = (li / 6) * Math.PI * 2;
      const lobe = makeMesh(`coffin_pumpkin_lobe_${li + 1}`, lobeGeo, matPumpkin);
      lobe.position.set(pumpX + Math.cos(ang) * rPumpkin * 0.34, pumpY, pumpZ + Math.sin(ang) * rPumpkin * 0.34);
      lobe.rotation.y = -ang;
      animGroup.add(lobe);
    }
    lobeGeo.dispose();

    const stemGeo = makeTaperedTube(
      [[0, 0, 0], [0.012 * S, 0.045 * S, 0.008 * S], [0.038 * S, 0.072 * S, -0.012 * S]],
      [0.022 * S, 0.015 * S, 0.009 * S],
      8, 6, { capEnds: true }
    );
    const stemMesh = markNamedPart(makeMesh('coffin_pumpkin_stem', stemGeo, matStem));
    stemMesh.position.set(pumpX, pumpY + rPumpkin * 0.72, pumpZ);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const faceGlowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    for (const [fi, fx, fy] of [[1, -0.045, 0.028], [2, 0.045, 0.028], [3, 0, -0.024]]) {
      const fg = makeMesh(`coffin_pumpkin_glow_${fi}`, faceGlowGeo, matGlow, false);
      fg.scale.set(fi === 3 ? 1.8 : 0.85, 0.7, 0.45);
      fg.position.set(pumpX + fx * S, pumpY + fy * S, pumpZ + rPumpkin * 0.88);
      animGroup.add(fg);
    }
    faceGlowGeo.dispose();

    // 4. Exterior wrought-iron candle saucer + twin flickering Halloween candles (front-left, outside lid sweep)
    const saucerX = -L.halfL * 0.68;
    const saucerZ = L.shHalfW + 0.145 * S;
    const saucerGeo = makeLatheProfile([
      [0, 0], [0.105 * S, 0], [0.118 * S, 0.020 * S], [0.095 * S, 0.024 * S], [0, 0.014 * S]
    ], 14);
    const saucerMesh = markNamedPart(makeMesh('coffin_candle_saucer', saucerGeo, matIron));
    saucerMesh.position.set(saucerX, 0, saucerZ);
    animGroup.add(saucerMesh);
    saucerGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0.014 * S], [0.013 * S, 0.036 * S], [0.005 * S, 0.056 * S], [0, 0.064 * S]
    ], 10);
    for (const [ci, ox, oz, ch, rCan] of [
      [1, -0.034, -0.014, 0.185, 0.028],
      [2, 0.036, 0.020, 0.125, 0.024]
    ]) {
      const candleGeo = makeLatheProfile([
        [0, 0], [rCan * S, 0], [rCan * 0.96 * S, ch * 0.72 * S],
        [rCan * 1.08 * S, ch * 0.92 * S], [rCan * 0.85 * S, ch * S], [0, ch * S]
      ], 12);
      const candle = makeMesh(`coffin_candle_${ci}`, candleGeo, matWax);
      candle.position.set(saucerX + ox * S, 0.014 * S, saucerZ + oz * S);
      candle.rotation.z = (rand() - 0.5) * 0.05;
      animGroup.add(candle);
      candleGeo.dispose();

      const flame = makeMesh(`coffin_candle_flame_${ci}`, flameGeo, matGlow, false);
      flame.position.set(saucerX + ox * S, 0.014 * S + ch * S + 0.004 * S, saucerZ + oz * S);
      animGroup.add(flame);
    }
    flameGeo.dispose();
  }

  // --- Standard Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + velvetH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.halfL * 0.30, L.cavityFloorY + velvetH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, lidTopY + 0.02 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, wallsMesh, rimMesh], {
    name: 'col_coffin_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lidSkirt, lidCrown], {
    name: 'col_coffin_lid',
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