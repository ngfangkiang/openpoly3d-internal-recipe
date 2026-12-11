// Asset: cast_iron_sewing_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Vintage japanned cast-iron sewing machine on bentwood plinth with sliding drawer, spoked handwheel, needle bar & optional fabric/work-lamp.
// Rig: hinge_mechanism (drawer_pivot, handwheel_pivot, needle_bar_pivot, lever_pivot) | Sockets: interior_socket, slot_1, top_stack

export const meta = {
  id: 'cast_iron_sewing_machine',
  name: 'Cast Iron Sewing Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_drawer', 'rotary_handwheel', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['retro', 'vintage', 'sewing_machine', 'cast_iron', 'tailor', 'crafting', 'antique', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding wooden accessory drawer for bobbins, needles, or small tools',
    slot_1: 'Sewing bed workspace directly in front of the needle plate for cloth or small props',
    top_stack: 'Top ridge of the cast-iron gooseneck arm for extra spools or small accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gold',
      options: ['obsidian_gold', 'emerald_brass', 'burgundy_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.42,
      max: 0.58,
      step: 0.02
    },
    hasFabricAndLamp: {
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
      min: 0.8,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian & Gold Heirloom',
      values: { colorway: 'obsidian_gold', accentColor: '', armLength: 0.48, hasFabricAndLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Emerald Portable',
      values: { colorway: 'emerald_brass', accentColor: '', armLength: 0.42, hasFabricAndLamp: false, openAmount: 0.0, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Tailor Studio Edition',
      values: { colorway: 'burgundy_ivory', accentColor: '', armLength: 0.58, hasFabricAndLamp: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Atelier Lamp',
      values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', armLength: 0.50, hasFabricAndLamp: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Long-Arm Bare Collector',
      values: { colorway: 'emerald_brass', accentColor: '#C93B4B', armLength: 0.54, hasFabricAndLamp: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_tailor_mannequin',
    'wooden_thread_spool_rack',
    'antique_brass_shears',
    'treadle_sewing_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gold', 'emerald_brass', 'burgundy_ivory'], 'obsidian_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 0.42, 0.58, 0.48);
  const hasFabricAndLamp = options.hasFabricAndLamp !== undefined ? Boolean(options.hasFabricAndLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasFabricAndLamp, openAmount, nightMode, scale: scaleVal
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
    obsidian_gold: {
      iron: '#252930',
      wood: '#7C4D2B',
      woodDark: '#553219',
      brass: '#D4A24C',
      chrome: '#C2CCD6',
      cloth: '#C93B4B',
      shade: '#2E6F40',
      bulb: '#FF9E2C'
    },
    emerald_brass: {
      iron: '#1F4B3C',
      wood: '#946237',
      woodDark: '#643E1E',
      brass: '#DFB054',
      chrome: '#B8C4D0',
      cloth: '#2F6FD6',
      shade: '#D4A24C',
      bulb: '#FFAE42'
    },
    burgundy_ivory: {
      iron: '#66242E',
      wood: '#5E3824',
      woodDark: '#3E2315',
      brass: '#E2BA64',
      chrome: '#CFD8E0',
      cloth: '#E2C285',
      shade: '#2E333B',
      bulb: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const plinthW = (armLength + 0.14) * S;
  const plinthD = 0.30 * S;
  const plinthH = 0.096 * S;
  const footH = 0.020 * S;
  const plinthBottomY = footH;
  const plinthTopY = footH + plinthH;
  const bedW = (armLength + 0.04) * S;
  const bedD = 0.225 * S;
  const bedH = 0.036 * S;
  const bedTopY = plinthTopY + bedH;
  const bodyZ = -0.028 * S;
  const pillarX = bedW * 0.5 - 0.072 * S;
  const headX = -bedW * 0.5 + 0.074 * S;
  const armY = bedTopY + 0.168 * S;
  const rPillar = 0.046 * S;
  const rArm = 0.034 * S;
  const rWheel = 0.082 * S;
  const wheelX = pillarX + 0.082 * S;
  const drawerW = plinthW * 0.56;
  const drawerH = plinthH * 0.62;
  const drawerD = plinthD * 0.72;
  const drawerSlideMax = drawerD * 0.58;
  const rSpool = 0.017 * S;
  const rBulb = 0.016 * S;
  const rPin = 0.026 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, footH, plinthBottomY, plinthTopY,
    bedW, bedD, bedH, bedTopY, bodyZ, pillarX, headX, armY,
    rPillar, rArm, rWheel, wheelX,
    drawerW, drawerH, drawerD, drawerSlideMax,
    rSpool, rBulb, rPin
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matIron = makeMat('mat_sewing_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.42,
    hdrMetalness: 0.68,
    clearcoat: 0.35,
    clearcoatRoughness: 0.26,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_sewing_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_sewing_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_sewing_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_sewing_chrome', 'secondary_trim', {
    color: pal.chrome,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_sewing_cloth', 'cloth_accent', {
    color: clothHex,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matShade = makeMat('mat_sewing_shade', 'secondary_trim', {
    color: pal.shade,
    roughness: 0.36,
    metalness: 0.18,
    clearcoat: 0.28,
    clearcoatRoughness: 0.28
  });
  const matRubber = makeMat('mat_sewing_rubber', 'secondary_trim', {
    color: '#2A2E35',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBulb = makeMat('mat_sewing_bulb', 'emissive_core', {
    color: bulbHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
    const cHex = rHex(applied.accentColor, p.cloth);
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_sewing_iron) matByName.mat_sewing_iron.color.set(p.iron);
    if (matByName.mat_sewing_wood) matByName.mat_sewing_wood.color.set(p.wood);
    if (matByName.mat_sewing_wood_dark) matByName.mat_sewing_wood_dark.color.set(p.woodDark);
    if (matByName.mat_sewing_brass) matByName.mat_sewing_brass.color.set(p.brass);
    if (matByName.mat_sewing_chrome) matByName.mat_sewing_chrome.color.set(p.chrome);
    if (matByName.mat_sewing_cloth) matByName.mat_sewing_cloth.color.set(cHex);
    if (matByName.mat_sewing_shade) matByName.mat_sewing_shade.color.set(p.shade);
    if (matByName.mat_sewing_bulb) {
      matByName.mat_sewing_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_sewing_bulb, bHex, 0.16);
      setNightEmissive(matByName.mat_sewing_bulb, bHex, 1.55);
    }
  });

  const baseGroup = markNamedPart(new THREE.Group());
  baseGroup.name = 'sewing_plinth_assembly';
  animGroup.add(baseGroup);

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.026 * S, L.footH * 0.45],
    [0.020 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.048 * S), 0, sz * (L.plinthD * 0.5 - 0.044 * S));
      baseGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRecessedPanel(
    L.plinthW,
    L.plinthH,
    L.plinthD,
    (L.plinthW - L.drawerW) * 0.5,
    L.drawerD * 0.78,
    0.010 * S,
    { upAxis: '+z' }
  );
  const plinthMesh = markNamedPart(makeMesh('wooden_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthBottomY + L.plinthH * 0.5, 0);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const lowerTrimGeo = makeRoundedBox(L.plinthW + 0.020 * S, 0.018 * S, L.plinthD + 0.020 * S, 0.006 * S, 2, smoothVal);
  const lowerTrim = makeMesh('plinth_lower_molding', lowerTrimGeo, matWoodDark);
  lowerTrim.position.set(0, L.plinthBottomY + 0.009 * S, 0);
  baseGroup.add(lowerTrim);
  lowerTrimGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.plinthH - 0.016 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`plinth_corner_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.plinthW * 0.5 - 0.006 * S), L.plinthBottomY + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.006 * S));
      baseGroup.add(corner);
    }
  }
  cornerGeo.dispose();

  const serialPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const serialPlate = makeMesh('plinth_rear_serial_plate', serialPlateGeo, matBrass);
  serialPlate.position.set(0, L.plinthBottomY + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.003 * S);
  baseGroup.add(serialPlate);
  serialPlateGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pivot', animGroup, [0, L.plinthBottomY + L.plinthH * 0.5, L.plinthD * 0.5 - 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', { pos: [0, 0, openAmount * L.drawerSlideMax] });

  const drawerBoxGeo = makeRecessedPanel(
    L.drawerW - 0.014 * S,
    L.drawerH - 0.010 * S,
    L.drawerD * 0.88,
    0.010 * S,
    L.drawerH * 0.68,
    0.003 * S,
    { upAxis: '+y' }
  );
  const drawerBox = markNamedPart(makeMesh('accessory_drawer_box', drawerBoxGeo, matWoodDark));
  drawerBox.position.set(0, 0, -L.drawerD * 0.44);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = makeRoundedBox(L.drawerW + 0.008 * S, L.drawerH + 0.006 * S, 0.018 * S, 0.005 * S, 2, smoothVal);
  const drawerFront = markNamedPart(makeMesh('accessory_drawer_front', drawerFrontGeo, matWood));
  drawerFront.position.set(0, 0, 0.004 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const pullGeo = makeTaperedTube([
    [-0.034 * S, 0.002 * S, 0.012 * S],
    [-0.026 * S, -0.006 * S, 0.026 * S],
    [0, -0.009 * S, 0.030 * S],
    [0.026 * S, -0.006 * S, 0.026 * S],
    [0.034 * S, 0.002 * S, 0.012 * S]
  ], 0.0048 * S, lodSeg(14, 10), lodSeg(8, 6));
  const drawerPull = makeMesh('drawer_brass_pull', pullGeo, matBrass);
  drawerOffset.add(drawerPull);
  pullGeo.dispose();

  const rosetteGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.006 * S, 10);
  rosetteGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const ros = makeMesh(`drawer_rosette_${sx > 0 ? 'r' : 'l'}`, rosetteGeo, matBrass);
    ros.position.set(sx * 0.034 * S, 0.002 * S, 0.014 * S);
    drawerOffset.add(ros);
  }
  rosetteGeo.dispose();

  const miniSpoolGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.004 * S],
    [0.009 * S, 0.006 * S],
    [0.009 * S, 0.022 * S],
    [0.012 * S, 0.024 * S],
    [0.012 * S, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(12, 8));
  for (const [idx, dx, dz] of [[1, -0.055 * S, -0.058 * S], [2, 0.048 * S, -0.064 * S]]) {
    const sp = makeMesh(`drawer_bobbin_${idx}`, miniSpoolGeo, idx === 1 ? matCloth : matBrass);
    sp.position.set(dx, -L.drawerH * 0.28, dz);
    drawerOffset.add(sp);
  }
  miniSpoolGeo.dispose();

  const bedGeo = makeRoundedBox(L.bedW, L.bedH, L.bedD, 0.014 * S, 2, smoothVal, 0.96);
  const bedMesh = markNamedPart(makeMesh('cast_iron_bed', bedGeo, matIron));
  bedMesh.position.set(0, L.plinthTopY + L.bedH * 0.5 - 0.005 * S, 0);
  baseGroup.add(bedMesh);
  bedGeo.dispose();

  const throatPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.008 * S, 0.072 * S, 0.003 * S, 1, 2.8));
  const throatPlate = markNamedPart(makeMesh('chrome_throat_plate', throatPlateGeo, matChrome));
  throatPlate.position.set(L.headX, L.bedTopY - 0.002 * S, L.bodyZ + 0.012 * S);
  baseGroup.add(throatPlate);
  throatPlateGeo.dispose();

  const slideCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.007 * S, 0.056 * S, 0.002 * S, 1, 2.8));
  const slideCover = makeMesh('bobbin_slide_plate', slideCoverGeo, matChrome);
  slideCover.position.set(L.headX - 0.078 * S, L.bedTopY - 0.0025 * S, L.bodyZ + 0.012 * S);
  baseGroup.add(slideCover);
  slideCoverGeo.dispose();

  const matBedDecal = makeCanvasDecal('mat_sewing_bed_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB054';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);
    ctx2d.fillStyle = '#F0C76B';
    for (let x = 56; x <= w - 56; x += 24) {
      const tickH = (x % 48 === 0) ? 18 : 10;
      ctx2d.fillRect(x - 1.5, h - 30 - tickH, 3, tickH);
    }
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ROYAL CAST IRON · NO. 15', w * 0.54, 62, w - 96);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('bed_gold_filigree_decal', bedMesh, matBedDecal, [L.bedW * 0.84, L.bedD * 0.78], {
    face: '+y',
    surfaceOffset: 0.0038 * S,
    parent: baseGroup
  });

  const pillarGeo = makeLatheProfile([
    [0, 0],
    [L.rPillar * 1.24, 0],
    [L.rPillar * 1.16, 0.020 * S],
    [L.rPillar * 0.94, 0.042 * S],
    [L.rPillar * 0.88, 0.115 * S],
    [L.rPillar * 1.02, 0.145 * S],
    [L.rPillar * 1.08, 0.172 * S],
    [L.rPillar * 0.84, 0.204 * S],
    [0, 0.208 * S]
  ], lodSeg(20, 14));
  const pillarMesh = markNamedPart(makeMesh('cast_iron_pillar', pillarGeo, matIron));
  pillarMesh.position.set(L.pillarX, L.bedTopY - 0.012 * S, L.bodyZ);
  baseGroup.add(pillarMesh);
  pillarGeo.dispose();

  const armGroup = markNamedPart(new THREE.Group());
  armGroup.name = 'gooseneck_arm_assembly';
  animGroup.add(armGroup);

  const armMidX = (L.pillarX + L.headX) * 0.5;
  const armGeo = makeTaperedTube([
    [L.pillarX + 0.008 * S, L.armY - 0.006 * S, L.bodyZ],
    [L.pillarX - 0.055 * S, L.armY + 0.014 * S, L.bodyZ],
    [armMidX, L.armY + 0.018 * S, L.bodyZ],
    [L.headX + 0.058 * S, L.armY + 0.008 * S, L.bodyZ],
    [L.headX, L.armY - 0.004 * S, L.bodyZ]
  ], [L.rArm * 1.18, L.rArm * 1.08, L.rArm * 0.98, L.rArm * 0.90, L.rArm * 0.96], lodSeg(20, 14), lodSeg(16, 12));
  const armMesh = markNamedPart(makeMesh('cast_iron_gooseneck_arm', armGeo, matIron));
  armGroup.add(armMesh);
  armGeo.dispose();

  const badgeBackingGeo = makeRoundedBox(0.145 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const badgeBacking = makeMesh('arm_front_emblem_plate', badgeBackingGeo, matIron);
  badgeBacking.position.set(armMidX + 0.015 * S, L.armY + 0.014 * S, L.bodyZ + L.rArm * 0.88);
  armGroup.add(badgeBacking);
  badgeBackingGeo.dispose();

  const matArmDecal = makeCanvasDecal('mat_sewing_arm_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2CA6A';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HERITAGE · 1898', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.45 });
  mountSurfaceDecal('arm_gold_emblem_decal', badgeBacking, matArmDecal, [0.132 * S, 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: armGroup
  });

  const rearCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.014 * S, 0.006 * S, 1, 2.4));
  const rearCover = makeMesh('pillar_rear_inspection_plate', rearCoverGeo, matChrome);
  rearCover.position.set(L.pillarX, L.bedTopY + 0.088 * S, L.bodyZ - L.rPillar * 0.94);
  armGroup.add(rearCover);
  rearCoverGeo.dispose();

  const stitchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  const stitchPlate = makeMesh('stitch_regulator_plate', stitchPlateGeo, matBrass);
  stitchPlate.position.set(L.pillarX, L.bedTopY + 0.084 * S, L.bodyZ + L.rPillar * 0.92);
  armGroup.add(stitchPlate);
  stitchPlateGeo.dispose();

  const regKnobGeo = makeLatheProfile([
    [0, 0],
    [0.007 * S, 0],
    [0.007 * S, 0.016 * S],
    [0.013 * S, 0.020 * S],
    [0.013 * S, 0.028 * S],
    [0, 0.030 * S]
  ], lodSeg(12, 8));
  regKnobGeo.rotateX(Math.PI / 2);
  const regKnob = makeMesh('stitch_regulator_knob', regKnobGeo, matChrome);
  regKnob.position.set(L.pillarX, L.bedTopY + 0.088 * S, L.bodyZ + L.rPillar * 0.96);
  armGroup.add(regKnob);
  regKnobGeo.dispose();

  const headHousingGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.034 * S, 0.018 * S],
    [0.036 * S, 0.086 * S],
    [0.030 * S, 0.106 * S],
    [0.018 * S, 0.118 * S],
    [0, 0.120 * S]
  ], lodSeg(18, 12));
  const headHousing = markNamedPart(makeMesh('needle_head_housing', headHousingGeo, matIron));
  headHousing.position.set(L.headX, L.armY - 0.072 * S, L.bodyZ);
  armGroup.add(headHousing);
  headHousingGeo.dispose();

  const faceplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.094 * S, 0.056 * S, 0.005 * S, 1, 2.4));
  const faceplate = markNamedPart(makeMesh('chrome_head_faceplate', faceplateGeo, matChrome));
  faceplate.position.set(L.headX - 0.032 * S, L.armY - 0.018 * S, L.bodyZ);
  armGroup.add(faceplate);
  faceplateGeo.dispose();

  const tensionGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.006 * S],
    [0.010 * S, 0.009 * S],
    [0.018 * S, 0.012 * S],
    [0.018 * S, 0.018 * S],
    [0.011 * S, 0.022 * S],
    [0.014 * S, 0.030 * S],
    [0, 0.032 * S]
  ], lodSeg(16, 10));
  tensionGeo.rotateX(Math.PI / 2);
  const tensionAssembly = markNamedPart(makeMesh('thread_tension_discs', tensionGeo, matChrome));
  tensionAssembly.position.set(L.headX + 0.004 * S, L.armY - 0.026 * S, L.bodyZ + 0.032 * S);
  armGroup.add(tensionAssembly);
  tensionGeo.dispose();

  const spoolPinX = L.pillarX - 0.052 * S;
  const spoolBaseY = L.armY + L.rArm * 0.92;
  const spoolPinGeo = new THREE.CylinderGeometry(0.0038 * S, 0.0045 * S, 0.074 * S, 8);
  const spoolPin = makeMesh('brass_spool_pin', spoolPinGeo, matBrass);
  spoolPin.position.set(spoolPinX, spoolBaseY + 0.032 * S, L.bodyZ);
  armGroup.add(spoolPin);
  spoolPinGeo.dispose();

  const topSpoolWoodGeo = makeLatheProfile([
    [0, 0],
    [L.rSpool * 1.15, 0],
    [L.rSpool * 1.15, 0.007 * S],
    [L.rSpool * 0.72, 0.010 * S],
    [L.rSpool * 0.72, 0.044 * S],
    [L.rSpool * 1.15, 0.047 * S],
    [L.rSpool * 1.15, 0.054 * S],
    [0, 0.054 * S]
  ], lodSeg(16, 10));
  const topSpoolWood = markNamedPart(makeMesh('top_thread_spool_core', topSpoolWoodGeo, matWood));
  topSpoolWood.position.set(spoolPinX, spoolBaseY + 0.004 * S, L.bodyZ);
  armGroup.add(topSpoolWood);
  topSpoolWoodGeo.dispose();

  const threadWrapGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rSpool * 1.04, 0.008 * S],
    [L.rSpool * 1.08, 0.027 * S],
    [L.rSpool * 1.04, 0.046 * S],
    [0, 0.046 * S]
  ], lodSeg(16, 10));
  const threadWrap = makeMesh('top_spool_thread', threadWrapGeo, matCloth);
  threadWrap.position.set(spoolPinX, spoolBaseY + 0.004 * S, L.bodyZ);
  armGroup.add(threadWrap);
  threadWrapGeo.dispose();

  const threadPathGeo = makeTaperedTube([
    [spoolPinX - L.rSpool * 0.9, spoolBaseY + 0.032 * S, L.bodyZ + 0.006 * S],
    [armMidX, L.armY + L.rArm * 1.06, L.bodyZ + 0.020 * S],
    [L.headX + 0.022 * S, L.armY + 0.034 * S, L.bodyZ + 0.038 * S],
    [L.headX + 0.004 * S, L.armY - 0.026 * S, L.bodyZ + 0.044 * S],
    [L.headX, L.armY - 0.095 * S, L.bodyZ + 0.008 * S]
  ], 0.0018 * S, lodSeg(16, 10), 6);
  const threadPath = makeMesh('taut_sewing_thread', threadPathGeo, matCloth, false);
  armGroup.add(threadPath);
  threadPathGeo.dispose();

  const driveShaft = makeStrutBetween(
    'handwheel_drive_shaft',
    [L.pillarX, L.armY, L.bodyZ],
    [L.wheelX, L.armY, L.bodyZ],
    0.016 * S,
    matChrome,
    { embed: 0.018 * S, radialSeg: lodSeg(14, 10), parent: armGroup }
  );
  markNamedPart(driveShaft);

  const handwheelPivot = markNamedPart(mountPivotAtLocal('handwheel_pivot', animGroup, [L.wheelX, L.armY, L.bodyZ], {
    role: 'flywheel_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 48, spinAxis: 'x' }
  }));

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.014 * S, lodSeg(12, 8), lodSeg(26, 18));
  wheelRimGeo.rotateY(Math.PI / 2);
  const wheelRim = markNamedPart(makeMesh('handwheel_rim', wheelRimGeo, matIron));
  handwheelPivot.add(wheelRim);
  wheelRimGeo.dispose();

  const pulleyGrooveGeo = new THREE.TorusGeometry(L.rWheel * 0.78, 0.009 * S, 8, lodSeg(22, 14));
  pulleyGrooveGeo.rotateY(Math.PI / 2);
  const pulleyGroove = makeMesh('handwheel_belt_pulley', pulleyGrooveGeo, matChrome);
  pulleyGroove.position.set(-0.014 * S, 0, 0);
  handwheelPivot.add(pulleyGroove);
  pulleyGrooveGeo.dispose();

  const wheelHubGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.022 * S, -0.022 * S],
    [0.024 * S, 0.012 * S],
    [0.018 * S, 0.022 * S],
    [0.022 * S, 0.030 * S],
    [0.016 * S, 0.036 * S],
    [0, 0.038 * S]
  ], lodSeg(16, 10));
  wheelHubGeo.rotateZ(-Math.PI / 2);
  const wheelHub = makeMesh('handwheel_clutch_hub', wheelHubGeo, matChrome);
  handwheelPivot.add(wheelHub);
  wheelHubGeo.dispose();

  const spokeCount = 5;
  for (let i = 0; i < spokeCount; i++) {
    const a = (i / spokeCount) * Math.PI * 2;
    const aMid = a + 0.24;
    const spokeGeo = makeTaperedTube([
      [0, Math.sin(a) * 0.014 * S, Math.cos(a) * 0.014 * S],
      [0.003 * S, Math.sin(aMid) * L.rWheel * 0.52, Math.cos(aMid) * L.rWheel * 0.52],
      [0, Math.sin(a) * L.rWheel * 0.96, Math.cos(a) * L.rWheel * 0.96]
    ], [0.0085 * S, 0.0068 * S, 0.0075 * S], 10, 8);
    const spoke = makeMesh(`handwheel_spoke_${i + 1}`, spokeGeo, matIron);
    handwheelPivot.add(spoke);
    spokeGeo.dispose();
  }

  const crankHandleGeo = makeLatheProfile([
    [0, 0],
    [0.006 * S, 0],
    [0.009 * S, 0.014 * S],
    [0.011 * S, 0.034 * S],
    [0.008 * S, 0.044 * S],
    [0, 0.046 * S]
  ], lodSeg(12, 8));
  crankHandleGeo.rotateZ(-Math.PI / 2);
  const crankHandle = makeMesh('handwheel_crank_handle', crankHandleGeo, matWood);
  crankHandle.position.set(0.012 * S, 0, L.rWheel * 0.68);
  handwheelPivot.add(crankHandle);
  crankHandleGeo.dispose();

  const needleBarPivot = markNamedPart(mountPivotAtLocal('needle_bar_pivot', animGroup, [L.headX, L.armY - 0.088 * S, L.bodyZ], {
    role: 'needle_stroke',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.022 * S, 0.010 * S] },
    idleMotion: { bobAmpMeters: 0.012 * S, bobHz: 1.6 }
  }));

  const needleRodGeo = new THREE.CylinderGeometry(0.0052 * S, 0.0052 * S, 0.068 * S, 10);
  const needleRod = makeMesh('chrome_needle_bar', needleRodGeo, matChrome);
  needleRod.position.set(0, 0.012 * S, 0);
  needleBarPivot.add(needleRod);
  needleRodGeo.dispose();

  const needleClampGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.6);
  const needleClamp = makeMesh('needle_clamp_collar', needleClampGeo, matBrass);
  needleClamp.position.set(0, -0.020 * S, 0);
  needleBarPivot.add(needleClamp);
  needleClampGeo.dispose();

  const needleTipGeo = makeLatheProfile([
    [0, -0.058 * S],
    [0.0022 * S, -0.032 * S],
    [0.0030 * S, -0.016 * S],
    [0, -0.016 * S]
  ], 8);
  const needleTip = markNamedPart(makeMesh('steel_sewing_needle', needleTipGeo, matChrome));
  needleBarPivot.add(needleTip);
  needleTipGeo.dispose();

  const presserBarGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.066 * S, 8);
  const presserBar = makeMesh('presser_foot_bar', presserBarGeo, matChrome);
  presserBar.position.set(L.headX + 0.018 * S, L.armY - 0.104 * S, L.bodyZ - 0.008 * S);
  armGroup.add(presserBar);
  presserBarGeo.dispose();

  const presserFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.007 * S, 0.044 * S, 0.002 * S, 1, 2.6));
  const presserFoot = makeMesh('chrome_presser_foot', presserFootGeo, matChrome);
  presserFoot.position.set(L.headX + 0.004 * S, L.bedTopY + 0.010 * S, L.bodyZ + 0.010 * S);
  armGroup.add(presserFoot);
  presserFootGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.headX + 0.022 * S, L.armY + 0.016 * S, L.bodyZ + 0.030 * S], {
    role: 'takeup_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-28, 22] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, openAmount * 0.28] });
  const leverGeo = makeTaperedTube([
    [0, 0, 0],
    [-0.018 * S, 0.018 * S, 0.010 * S],
    [-0.032 * S, 0.026 * S, 0.012 * S]
  ], [0.0055 * S, 0.0045 * S, 0.0040 * S], 10, 8);
  const leverMesh = makeMesh('thread_takeup_lever', leverGeo, matChrome);
  leverOffset.add(leverMesh);
  leverGeo.dispose();

  if (hasFabricAndLamp) {
    const fabricGeo = makeSubdividedSheet(0.185 * S, 0.210 * S, 0.006 * S, {
      segX: 12,
      segY: 14,
      topWidthRatio: 0.92,
      bottomWidthRatio: 1.08,
      curveZ: 0.022 * S,
      pleatAmp: 0.005 * S,
      pleatCount: 3,
      centered: true
    });
    fabricGeo.rotateX(Math.PI / 2);
    const fabricMesh = markNamedPart(makeMesh('draped_tailoring_fabric', fabricGeo, matCloth));
    fabricMesh.position.set(L.headX - 0.028 * S, L.bedTopY + 0.0065 * S, L.bodyZ + 0.068 * S);
    fabricMesh.rotation.y = 0.14;
    baseGroup.add(fabricMesh);
    fabricGeo.dispose();

    const lampNeckGeo = makeTaperedTube([
      [L.pillarX - 0.022 * S, L.armY - 0.024 * S, L.bodyZ - L.rPillar * 0.72],
      [L.pillarX - 0.045 * S, L.armY + 0.075 * S, L.bodyZ - 0.068 * S],
      [armMidX - 0.020 * S, L.armY + 0.118 * S, L.bodyZ - 0.015 * S],
      [L.headX + 0.068 * S, L.armY + 0.078 * S, L.bodyZ + 0.042 * S]
    ], [0.0075 * S, 0.0065 * S, 0.0060 * S, 0.0070 * S], lodSeg(18, 12), 10);
    const lampNeck = markNamedPart(makeMesh('brass_work_lamp_neck', lampNeckGeo, matBrass));
    armGroup.add(lampNeck);
    lampNeckGeo.dispose();

    const shadeGeo = makeLatheProfile([
      [0, 0.042 * S],
      [0.016 * S, 0.040 * S],
      [0.028 * S, 0.022 * S],
      [0.040 * S, 0],
      [0.035 * S, 0],
      [0.022 * S, 0.020 * S],
      [0, 0.032 * S]
    ], lodSeg(18, 12));
    const lampShade = markNamedPart(makeMesh('work_lamp_shade', shadeGeo, matShade));
    lampShade.position.set(L.headX + 0.062 * S, L.armY + 0.046 * S, L.bodyZ + 0.048 * S);
    lampShade.rotation.set(0.28, 0, 0.36);
    armGroup.add(lampShade);
    shadeGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(L.rBulb, lodSeg(14, 10), lodSeg(10, 8));
    const lampBulb = markNamedPart(makeMesh('work_lamp_edison_bulb', bulbGeo, matBulb, false));
    lampBulb.position.set(L.headX + 0.056 * S, L.armY + 0.054 * S, L.bodyZ + 0.050 * S);
    armGroup.add(lampBulb);
    bulbGeo.dispose();

    const cushionGeo = makeSmoothBlob(L.rPin, {
      wSeg: 14, hSeg: 10, amp: 0.08, freq: 4.0, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 19
    });
    const pincushion = markNamedPart(makeMesh('velvet_pincushion', cushionGeo, matCloth));
    pincushion.position.set(L.pillarX + 0.010 * S, L.bedTopY + L.rPin * 0.56, L.bedD * 0.5 - 0.038 * S);
    baseGroup.add(pincushion);
    cushionGeo.dispose();

    const pinHeadGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    for (const [pi, px, py, pz] of [[1, -0.008, 0.024, 0.006], [2, 0.010, 0.022, -0.007], [3, 0.002, 0.026, 0.010]]) {
      const ph = makeMesh(`pincushion_pin_${pi}`, pinHeadGeo, matBrass, false);
      ph.position.set(
        L.pillarX + 0.010 * S + px * S,
        L.bedTopY + L.rPin * 0.56 + py * S,
        L.bedD * 0.5 - 0.038 * S + pz * S
      );
      baseGroup.add(ph);
    }
    pinHeadGeo.dispose();
  }

  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.10, -L.drawerD * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.headX, L.bedTopY + 0.008 * S, L.bodyZ + 0.060 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [armMidX, L.armY + L.rArm * 1.08, L.bodyZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseGroup, drawerOffset], {
    name: 'col_sewing_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([armGroup, handwheelPivot], {
    name: 'col_sewing_arm',
    type: 'box',
    parentNode: animGroup,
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