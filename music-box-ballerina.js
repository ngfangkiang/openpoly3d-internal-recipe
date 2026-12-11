// Asset: music_box_ballerina | Pack: holiday | OpenPoly3D V1.0 Recipe
// Heirloom vinyl-chibi keepsake music box with hollow vaulted lid, interior vanity mirror, spinning ballerina turntable, clockwork comb & rear wind-up key.
export const meta = {
  id: 'music_box_ballerina',
  name: 'Music Box Ballerina',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'clockwork_spinner', 'customizable_colorway'],
  sceneTags: ['holiday', 'music_box', 'ballerina', 'keepsake', 'clockwork', 'toy', 'gift', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Velvet jewelry compartment inside the music box for rings, charms, or tiny keepsakes',
    top_stack: 'Top center of closed music box lid for placing ribbons, notes, or tiny ornaments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rosewood_gold',
      options: ['rosewood_gold', 'porcelain_winter', 'midnight_velvet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasClockworkComb: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.80,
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rosewood Heirloom Open',
      values: { colorway: 'rosewood_gold', accentColor: '', boxWidth: 0.42, hasClockworkComb: true, openAmount: 0.80, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Keepsake',
      values: { colorway: 'porcelain_winter', accentColor: '', boxWidth: 0.34, hasClockworkComb: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Stage Music Box',
      values: { colorway: 'rosewood_gold', accentColor: '#FFCA3A', boxWidth: 0.54, hasClockworkComb: true, openAmount: 1.0, nightMode: false, scale: 1.40 }
    },
    night_or_state: {
      label: 'Starlight Midnight Box',
      values: { colorway: 'midnight_velvet', accentColor: '#00E5FF', boxWidth: 0.44, hasClockworkComb: true, openAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Porcelain Jewelry Coffer',
      values: { colorway: 'porcelain_winter', accentColor: '#FF7AA2', boxWidth: 0.50, hasClockworkComb: false, openAmount: 0.65, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'holiday_snow_globe',
    'clockwork_nutcracker_soldier',
    'wrapped_ribbon_gift_box',
    'brass_candlestick_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeBeveledExtrude, makeCogPoints, makeTaperedTube,
    makeVinylHead, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rosewood_gold', 'porcelain_winter', 'midnight_velvet'], 'rosewood_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.34, 0.54, 0.42);
  const hasClockworkComb = options.hasClockworkComb !== undefined ? Boolean(options.hasClockworkComb) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.80);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasClockworkComb, openAmount, nightMode, scale: scaleVal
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
    rosewood_gold: {
      wood: '#7E3F30', velvet: '#8C2338', brass: '#D8A64A', steel: '#BCC6D2',
      tutu: '#F8A9C4', hair: '#5A3623', skin: '#F5C9AC', mirror: '#CBE3F4', glow: '#FFAE42'
    },
    porcelain_winter: {
      wood: '#ECE5DC', velvet: '#4A6FA5', brass: '#DFB55B', steel: '#C6D0DC',
      tutu: '#8FD3F4', hair: '#C98A4B', skin: '#F6CFB4', mirror: '#D6ECFA', glow: '#6CE5FF'
    },
    midnight_velvet: {
      wood: '#2F3654', velvet: '#582B6B', brass: '#E2B454', steel: '#B4C0CE',
      tutu: '#E88AC6', hair: '#2D223A', skin: '#F4C7AA', mirror: '#B9D6F0', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rosewood_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.19 * S;
  const baseD = 0.30 * S;
  const wallThick = 0.024 * S;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const footH = 0.024 * S;
  const lidH = 0.048 * S;
  const archH = 0.058 * S;
  const lidWall = 0.016 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH * 0.26;
  const velvetH = 0.009 * S;
  const stageY = cavityFloorY + velvetH;
  const stageX = hasClockworkComb ? -innerW * 0.19 : 0;
  const stageZ = -innerD * 0.06;
  const rTurntable = hasClockworkComb ? Math.min(0.066 * S, innerW * 0.23) : Math.min(0.074 * S, innerW * 0.26);
  const turntableH = 0.014 * S;
  const rHead = 0.017 * S;
  const rBun = 0.0095 * S;
  const rDrum = 0.018 * S;
  const rGear = 0.022 * S;
  const rRoll = 0.016 * S;
  const rPearl = 0.0052 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, wallThick, innerW, innerD,
    footH, lidH, archH, lidWall, lidHingeY, lidHingeZ,
    cavityFloorY, velvetH, stageY, stageX, stageZ,
    rTurntable, turntableH, rHead, rBun, rDrum, rGear, rRoll, rPearl,
    hasClockworkComb
  });

  const matWood = makeMat('mat_box_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_box_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_box_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_box_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matSkin = makeMat('mat_dancer_skin', 'organic_skin', {
    color: pal.skin, roughness: 0.44, metalness: 0.02
  });
  const matTutu = makeMat('mat_dancer_tutu', 'cloth_accent', {
    color: pal.tutu, roughness: 0.52, metalness: 0.06, microKind: 'cloth'
  });
  const matHair = makeMat('mat_dancer_hair', 'secondary_trim', {
    color: pal.hair, roughness: 0.48, metalness: 0.04
  });
  const matEye = makeMat('mat_dancer_eye', 'secondary_trim', {
    color: '#221E2A', roughness: 0.12, metalness: 0.15
  });
  const matBlush = makeMat('mat_dancer_blush', 'organic_skin', {
    color: '#FF8A98', roughness: 0.48, metalness: 0.0
  });
  const matMirror = makeMat('mat_lid_mirror', 'glass_clear', {
    color: pal.mirror, roughness: 0.08, metalness: 0.45, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_clockwork_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_box_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rosewood_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_box_wood) matByName.mat_box_wood.color.set(p.wood);
    if (matByName.mat_box_velvet) matByName.mat_box_velvet.color.set(p.velvet);
    if (matByName.mat_box_brass) matByName.mat_box_brass.color.set(p.brass);
    if (matByName.mat_box_steel) matByName.mat_box_steel.color.set(p.steel);
    if (matByName.mat_dancer_skin) matByName.mat_dancer_skin.color.set(p.skin);
    if (matByName.mat_dancer_tutu) matByName.mat_dancer_tutu.color.set(p.tutu);
    if (matByName.mat_dancer_hair) matByName.mat_dancer_hair.color.set(p.hair);
    if (matByName.mat_lid_mirror) matByName.mat_lid_mirror.color.set(p.mirror);
    if (matByName.mat_box_glow) {
      matByName.mat_box_glow.color.set(gHex);
      setDayEmissive(matByName.mat_box_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_box_glow, gHex, 1.45);
    }
  });

  // 1. Hollow Box Base & Velvet Interior Liner
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.baseH * 0.74, 0.010 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('musicbox_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const velvetGeo = makeRoundedBox(L.innerW - 0.008 * S, L.velvetH, L.innerD - 0.008 * S, 0.003 * S, 1, 2.4);
  const velvetFloor = markNamedPart(makeMesh('musicbox_velvet_floor', velvetGeo, matVelvet));
  velvetFloor.position.set(0, L.cavityFloorY + L.velvetH * 0.5, 0);
  animGroup.add(velvetFloor);
  velvetGeo.dispose();

  // 2. Turned Brass-Capped Bun Feet, Corner Brackets, Side Handles & Rear Hinges
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.024 * S, 0.008 * S],
    [0.026 * S, 0.016 * S],
    [0.020 * S, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], 14);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.baseH + 0.006 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0058 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`musicbox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), 0, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);

      const corner = makeMesh(`musicbox_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`musicbox_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(rivet);
    }

    const sidePull = makeMesh(`musicbox_side_pull_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.024 * S, 0.005 * S, 8, 14), matBrass);
    sidePull.rotation.y = Math.PI / 2;
    sidePull.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(sidePull);
  }
  footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  for (const [hIdx, hx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const hinge = makeMesh(`musicbox_hinge_${hIdx + 1}`, hingeGeo, matBrass);
    hinge.position.set(hx, L.lidHingeY - 0.002 * S, L.lidHingeZ - 0.005 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 3. Front Ornate Heart-Shield Clasp, Glowing Gem & Musical Scrollwork Inlay Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, 0.028 * S],
    [0.036 * S, 0.028 * S],
    [0.030 * S, -0.022 * S],
    [0, -0.044 * S],
    [-0.030 * S, -0.022 * S]
  ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const lockPlate = markNamedPart(makeMesh('musicbox_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.028 * S, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGem = makeMesh('musicbox_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0))), matGlow, false);
  lockGem.position.set(0, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(lockGem);

  const matFrontDecal = makeCanvasDecal('mat_musicbox_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BD63';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.moveTo(26, h * 0.52);
    ctx2d.quadraticCurveTo(w * 0.25, h * 0.22, w * 0.5, h * 0.52);
    ctx2d.quadraticCurveTo(w * 0.75, h * 0.82, w - 26, h * 0.52);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F6D57E';
    for (const [nx, ny] of [[w * 0.28, h * 0.56], [w * 0.5, h * 0.44], [w * 0.72, h * 0.56]]) {
      ctx2d.beginPath();
      ctx2d.ellipse(nx, ny, 7, 5, -0.35, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillRect(nx + 5, ny - 22, 3, 22);
    }
    ctx2d.fillRect(w * 0.28 + 5, h * 0.56 - 22, w * 0.22 + 3, 4);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('musicbox_front_inlay', baseMesh, matFrontDecal, [L.baseW * 0.56, L.baseH * 0.44], {
    face: '+z',
    offsetUV: [0, -0.028 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Rear Clockwork Wind-Up Key (Autonomous Extension #1: windup_key_pivot)
  const keyEscutcheonGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.020 * S, 0.005 * S],
    [0.015 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 14);
  const keyEscutcheon = makeMesh('musicbox_key_plate', keyEscutcheonGeo, matBrass);
  keyEscutcheon.rotation.x = -Math.PI / 2;
  keyEscutcheon.position.set(0, L.footH + L.baseH * 0.48, L.lidHingeZ - 0.002 * S);
  animGroup.add(keyEscutcheon);
  keyEscutcheonGeo.dispose();

  const windupKeyPivot = markNamedPart(mountPivotAtLocal('windup_key_pivot', animGroup, [0, L.footH + L.baseH * 0.48, L.lidHingeZ], {
    role: 'windup_key',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'z' }
  }));

  const keyShaftGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.044 * S, 10);
  const keyShaft = makeMesh('musicbox_key_shaft', keyShaftGeo, matBrass);
  keyShaft.rotation.x = Math.PI / 2;
  keyShaft.position.set(0, 0, -0.012 * S);
  windupKeyPivot.add(keyShaft);
  keyShaftGeo.dispose();

  const keyWingGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const wing = makeMesh(`musicbox_key_wing_${sx > 0 ? 'l' : 'r'}`, keyWingGeo, matBrass);
    wing.position.set(sx * 0.014 * S, 0, -0.032 * S);
    windupKeyPivot.add(wing);
  }
  keyWingGeo.dispose();

  // 5. Interior Ring Rolls & Optional Brass Clockwork Comb Assembly
  const rollGeo = makeRoundedBox(0.068 * S, L.rRoll * 1.4, L.rRoll * 1.5, L.rRoll * 0.65, 2, 2.2);
  if (L.hasClockworkComb) {
    const dividerGeo = makeRoundedBox(0.012 * S, L.baseH * 0.62, L.innerD - 0.012 * S, 0.003 * S, 1, 2.4);
    const divider = markNamedPart(makeMesh('musicbox_divider', dividerGeo, matWood));
    divider.position.set(L.innerW * 0.04, L.cavityFloorY + L.baseH * 0.31, 0);
    animGroup.add(divider);
    dividerGeo.dispose();

    const combBayX = L.innerW * 0.27;
    const combBedW = Math.max(0.072 * S, L.innerW * 0.40);
    const combBedD = L.innerD * 0.72;
    const bedGeo = bakeConvexEdgeHighlight(makeRoundedBox(combBedW, 0.014 * S, combBedD, 0.003 * S, 1, 2.5));
    const bedPlate = markNamedPart(makeMesh('musicbox_comb_plate', bedGeo, matBrass));
    bedPlate.position.set(combBayX, L.stageY + 0.007 * S, 0);
    animGroup.add(bedPlate);
    bedGeo.dispose();

    const drumLen = combBedD * 0.58;
    const drumGeo = makeLatheProfile([
      [0, -drumLen * 0.5],
      [L.rDrum * 0.85, -drumLen * 0.5],
      [L.rDrum, -drumLen * 0.44],
      [L.rDrum, drumLen * 0.44],
      [L.rDrum * 0.85, drumLen * 0.5],
      [0, drumLen * 0.5]
    ], 16);
    const musicDrum = markNamedPart(makeMesh('musicbox_music_drum', drumGeo, matBrass));
    musicDrum.rotation.x = Math.PI / 2;
    musicDrum.position.set(combBayX - combBedW * 0.16, L.stageY + 0.014 * S + L.rDrum, 0);
    animGroup.add(musicDrum);
    drumGeo.dispose();

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.74, 0.46), 0.008 * S, 0.0016 * S, {
      axis: 'z', bevelSegments: 1
    }));
    const drumGear = makeMesh('musicbox_clockwork_gear', cogGeo, matBrass);
    drumGear.position.set(combBayX - combBedW * 0.16, L.stageY + 0.014 * S + L.rDrum, drumLen * 0.5 + 0.006 * S);
    animGroup.add(drumGear);
    cogGeo.dispose();

    const combGeo = bakeConvexEdgeHighlight(makeRoundedBox(combBedW * 0.38, 0.014 * S, drumLen * 1.04, 0.003 * S, 1, 2.6));
    const steelComb = markNamedPart(makeMesh('musicbox_steel_comb', combGeo, matSteel));
    steelComb.position.set(combBayX + combBedW * 0.22, L.stageY + 0.022 * S, 0);
    animGroup.add(steelComb);
    combGeo.dispose();

    const coverGeo = makeRoundedBox(combBedW + 0.014 * S, 0.006 * S, combBedD + 0.014 * S, 0.002 * S, 1, 2.4);
    const dustCover = markNamedPart(makeMesh('musicbox_clockwork_glass', coverGeo, matGlass, false));
    dustCover.position.set(combBayX, L.stageY + 0.064 * S, 0);
    animGroup.add(dustCover);
    coverGeo.dispose();

    for (const [rIdx, rz] of [L.innerD * 0.29, L.innerD * 0.39].entries()) {
      const roll = makeMesh(`musicbox_ring_roll_${rIdx + 1}`, rollGeo, matVelvet);
      roll.position.set(L.stageX, L.stageY + L.rRoll * 0.65, rz);
      animGroup.add(roll);
    }
  } else {
    for (const sx of [-1, 1]) {
      const sideRoll = makeMesh(`musicbox_ring_roll_${sx > 0 ? 'l' : 'r'}`, rollGeo, matVelvet);
      sideRoll.rotation.y = Math.PI / 2;
      sideRoll.position.set(sx * (L.innerW * 0.35), L.stageY + L.rRoll * 0.65, 0);
      animGroup.add(sideRoll);
    }
  }
  rollGeo.dispose();

  // 6. Spinning Ballerina Turntable & Vinyl Chibi Ballerina (Autonomous Extension #2: ballerina_pivot)
  const ballerinaPivot = markNamedPart(mountPivotAtLocal('ballerina_pivot', animGroup, [L.stageX, L.stageY, L.stageZ], {
    role: 'turntable_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));

  const turntableGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rTurntable, -0.004 * S],
    [L.rTurntable * 1.03, L.turntableH * 0.45],
    [L.rTurntable * 0.94, L.turntableH],
    [0, L.turntableH]
  ], 20);
  const turntableMesh = markNamedPart(makeMesh('ballerina_turntable', turntableGeo, matBrass));
  ballerinaPivot.add(turntableMesh);
  turntableGeo.dispose();

  const matRosetteDecal = makeCanvasDecal('mat_turntable_rosette', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A64A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.38, cy + Math.sin(a) * h * 0.38);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E8A4B8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.18 });
  mountSurfaceDecal('ballerina_stage_rosette', turntableMesh, matRosetteDecal, [L.rTurntable * 1.62, L.rTurntable * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: ballerinaPivot
  });

  // Ballerina Legs & Pointe Shoes (Standing en pointe + Passé poised leg)
  const standLegGeo = makeTaperedTube([
    [0, L.turntableH - 0.004 * S, 0],
    [0, L.turntableH + 0.030 * S, 0.001 * S],
    [0, L.turntableH + 0.062 * S, 0]
  ], [0.0046 * S, 0.0062 * S, 0.0078 * S], 10, 10, { capEnds: true });
  const standLeg = markNamedPart(makeMesh('ballerina_leg_stand', standLegGeo, matSkin));
  ballerinaPivot.add(standLeg);
  standLegGeo.dispose();

  const poiseLegGeo = makeTaperedTube([
    [-0.006 * S, L.turntableH + 0.058 * S, 0],
    [-0.022 * S, L.turntableH + 0.044 * S, 0.012 * S],
    [-0.009 * S, L.turntableH + 0.026 * S, 0.005 * S]
  ], [0.0074 * S, 0.0060 * S, 0.0045 * S], 10, 10, { capEnds: true });
  const poiseLeg = makeMesh('ballerina_leg_poise', poiseLegGeo, matSkin);
  ballerinaPivot.add(poiseLeg);
  poiseLegGeo.dispose();

  const shoeGeo = makeRoundedBox(0.011 * S, 0.014 * S, 0.016 * S, 0.0045 * S, 1, 2.4);
  const standShoe = makeMesh('ballerina_shoe_stand', shoeGeo, matTutu);
  standShoe.position.set(0, L.turntableH + 0.004 * S, 0.002 * S);
  ballerinaPivot.add(standShoe);

  const poiseShoe = makeMesh('ballerina_shoe_poise', shoeGeo, matTutu);
  poiseShoe.position.set(-0.008 * S, L.turntableH + 0.025 * S, 0.006 * S);
  poiseShoe.rotation.set(0.55, 0, -0.35);
  ballerinaPivot.add(poiseShoe);
  shoeGeo.dispose();

  // Ballerina Tutu & Bodice
  const tutuGeo = makeLatheProfile([
    [0, L.turntableH + 0.052 * S],
    [0.036 * S, L.turntableH + 0.055 * S],
    [0.042 * S, L.turntableH + 0.062 * S],
    [0.032 * S, L.turntableH + 0.070 * S],
    [0.014 * S, L.turntableH + 0.074 * S],
    [0, L.turntableH + 0.074 * S]
  ], 20);
  const tutuMesh = markNamedPart(makeMesh('ballerina_tutu', tutuGeo, matTutu));
  ballerinaPivot.add(tutuMesh);
  tutuGeo.dispose();

  const bodiceGeo = makeLatheProfile([
    [0, L.turntableH + 0.068 * S],
    [0.013 * S, L.turntableH + 0.070 * S],
    [0.0155 * S, L.turntableH + 0.088 * S],
    [0.011 * S, L.turntableH + 0.098 * S],
    [0, L.turntableH + 0.098 * S]
  ], 16);
  const bodiceMesh = markNamedPart(makeMesh('ballerina_bodice', bodiceGeo, matTutu));
  ballerinaPivot.add(bodiceMesh);
  bodiceGeo.dispose();

  // Graceful Arched Ballet Arms (En Haut Crown Pose)
  for (const sx of [-1, 1]) {
    const armGeo = makeTaperedTube([
      [sx * 0.012 * S, L.turntableH + 0.090 * S, 0],
      [sx * 0.028 * S, L.turntableH + 0.112 * S, 0.005 * S],
      [sx * 0.020 * S, L.turntableH + 0.136 * S, 0.004 * S],
      [sx * 0.005 * S, L.turntableH + 0.144 * S, 0.002 * S]
    ], [0.0052 * S, 0.0046 * S, 0.0040 * S, 0.0034 * S], 12, 8, { capEnds: true });
    const armMesh = makeMesh(`ballerina_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matSkin);
    ballerinaPivot.add(armMesh);
    armGeo.dispose();
  }

  // Vinyl Chibi Head, Eyes, Blush, Ballet Bun & Glowing Star Tiara
  const headCenterY = L.turntableH + 0.112 * S;
  const headGeo = makeVinylHead(L.rHead * 2.0, 14);
  const headMesh = markNamedPart(makeMesh('ballerina_head', headGeo, matSkin));
  headMesh.position.set(0, headCenterY, 0);
  ballerinaPivot.add(headMesh);
  headGeo.dispose();

  const eyeGeo = new THREE.SphereGeometry(0.0032 * S, 8, 6);
  const blushGeo = new THREE.SphereGeometry(0.0034 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`ballerina_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matEye, false);
    eye.position.set(sx * 0.0068 * S, headCenterY - 0.001 * S, L.rHead * 0.92);
    ballerinaPivot.add(eye);

    const blush = makeMesh(`ballerina_blush_${sx > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
    blush.scale.set(1.2, 0.7, 0.5);
    blush.position.set(sx * 0.0105 * S, headCenterY - 0.0045 * S, L.rHead * 0.84);
    ballerinaPivot.add(blush);
  }
  eyeGeo.dispose(); blushGeo.dispose();

  const hairCapGeo = new THREE.SphereGeometry(L.rHead * 1.04, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56);
  const hairCap = makeMesh('ballerina_hair_cap', hairCapGeo, matHair);
  hairCap.position.set(0, headCenterY + 0.002 * S, -0.002 * S);
  hairCap.rotation.x = -0.25;
  ballerinaPivot.add(hairCap);
  hairCapGeo.dispose();

  const bunGeo = new THREE.SphereGeometry(L.rBun, 12, 10);
  const hairBun = makeMesh('ballerina_hair_bun', bunGeo, matHair);
  hairBun.position.set(0, headCenterY + L.rHead * 0.96, -0.005 * S);
  ballerinaPivot.add(hairBun);
  bunGeo.dispose();

  const tiaraGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0062 * S, 0)));
  const tiara = makeMesh('ballerina_tiara', tiaraGeo, matGlow, false);
  tiara.position.set(0, headCenterY + L.rHead * 0.92, 0.008 * S);
  ballerinaPivot.add(tiara);
  tiaraGeo.dispose();

  // 7. Hinged Hollow Vaulted Lid, Interior Oval Vanity Mirror & Fairy-Light Pearls
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true, wallThickness: L.lidWall
  });
  const lidMesh = markNamedPart(makeMesh('musicbox_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.026 * S, 0.028 * S, L.lidH + 0.008 * S, L.baseD + 0.012 * S, L.baseD + 0.014 * S, L.archH + 0.007 * S,
    { hollow: true, wallThickness: L.lidWall * 0.85 }
  ));
  for (const [bIdx, bx] of [-L.baseW * 0.32, L.baseW * 0.32].entries()) {
    const band = makeMesh(`musicbox_lid_band_${bIdx + 1}`, lidBandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const lidHasp = makeMesh('musicbox_lid_hasp', haspGeo, matBrass);
  lidHasp.position.set(0, -0.004 * S, L.baseD + 0.007 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // Outer Lid Crown Medallion (Top-Down Polish)
  const medallionGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.040 * S, 0.006 * S],
    [0.028 * S, 0.010 * S],
    [0, 0.011 * S]
  ], 18);
  const lidMedallion = markNamedPart(makeMesh('musicbox_lid_medallion', medallionGeo, matBrass));
  lidMedallion.position.set(0, L.lidH + L.archH - 0.002 * S, L.baseD * 0.5);
  lidOffset.add(lidMedallion);
  medallionGeo.dispose();

  // Interior Vanity Mirror & Fairy-Light Glow Pearls (Safe inside vaulted arch, zero closed-lid clip)
  const mirrorY = L.lidH + L.archH - L.lidWall - 0.008 * S;
  const mirrorW = L.innerW * 0.56;
  const mirrorD = L.innerD * 0.62;
  const mirrorFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(mirrorW + 0.016 * S, 0.010 * S, mirrorD + 0.016 * S, 0.004 * S, 1, 2.5));
  const mirrorFrame = markNamedPart(makeMesh('musicbox_mirror_frame', mirrorFrameGeo, matBrass));
  mirrorFrame.position.set(0, mirrorY, L.baseD * 0.5);
  lidOffset.add(mirrorFrame);
  mirrorFrameGeo.dispose();

  const mirrorGlassGeo = makeRoundedBox(mirrorW, 0.004 * S, mirrorD, 0.002 * S, 1, 2.4);
  const mirrorGlass = markNamedPart(makeMesh('musicbox_mirror_glass', mirrorGlassGeo, matMirror, false));
  mirrorGlass.position.set(0, mirrorY - 0.005 * S, L.baseD * 0.5);
  lidOffset.add(mirrorGlass);
  mirrorGlassGeo.dispose();

  const pearlGeo = new THREE.SphereGeometry(L.rPearl, 8, 6);
  const pearlOffsets = [
    [-mirrorW * 0.42, -mirrorD * 0.46],
    [0, -mirrorD * 0.52],
    [mirrorW * 0.42, -mirrorD * 0.46],
    [-mirrorW * 0.48, 0],
    [mirrorW * 0.48, 0]
  ];
  for (const [pIdx, [px, pz]] of pearlOffsets.entries()) {
    const pearl = makeMesh(`musicbox_mirror_pearl_${pIdx + 1}`, pearlGeo, matGlow, false);
    pearl.position.set(px, mirrorY - 0.006 * S, L.baseD * 0.5 + pz);
    lidOffset.add(pearl);
  }
  pearlGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.hasClockworkComb ? -L.innerW * 0.19 : 0, L.stageY + 0.010 * S, L.innerD * 0.28], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.009 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_music_box_body',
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