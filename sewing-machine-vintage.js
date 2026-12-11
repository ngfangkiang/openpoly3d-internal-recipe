// Asset: sewing_machine_vintage | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'sewing_machine_vintage',
  name: 'Vintage Cast-Iron Sewing Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'crafting_station', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['vintage', 'sewing', 'retro', 'tailor', 'atelier', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the sliding wooden notion drawer for spare bobbins, buttons, or small pickups',
    top_stack: 'Open flatbed deck beside the needle plate for stacking fabric bundles or tailoring props',
    spool_slot: 'Top brass spool pin for mounting custom thread spools or crafting pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gold',
      options: ['obsidian_gold', 'mint_enamel', 'crimson_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.52,
      max: 0.76,
      step: 0.02
    },
    hasFabricAndLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    drawerOpen: {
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
      label: 'Obsidian Gold Atelier',
      values: { colorway: 'obsidian_gold', accentColor: '', baseWidth: 0.62, hasFabricAndLamp: true, drawerOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Portable',
      values: { colorway: 'mint_enamel', accentColor: '', baseWidth: 0.52, hasFabricAndLamp: false, drawerOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Tailor',
      values: { colorway: 'crimson_lacquer', accentColor: '', baseWidth: 0.74, hasFabricAndLamp: true, drawerOpen: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Lamplit Stitch',
      values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', baseWidth: 0.64, hasFabricAndLamp: true, drawerOpen: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Drawer Mint Classic',
      values: { colorway: 'mint_enamel', accentColor: '#FF3B6B', baseWidth: 0.68, hasFabricAndLamp: false, drawerOpen: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_tailor_mannequin',
    'antique_fabric_scissors',
    'wooden_thread_spool_rack',
    'brass_table_magnifying_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gold', 'mint_enamel', 'crimson_lacquer'], 'obsidian_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baseWidth = clamp(options.baseWidth, 0.52, 0.76, 0.62);
  const hasFabricAndLamp = options.hasFabricAndLamp !== undefined ? Boolean(options.hasFabricAndLamp) : true;
  const drawerOpen = clamp(options.drawerOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, baseWidth, hasFabricAndLamp, drawerOpen, nightMode, scale: scaleVal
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
    obsidian_gold:   { iron: '#22262E', wood: '#8B5A32', woodDark: '#5B391E', brass: '#D4A24C', chrome: '#C6D0DA', cloth: '#C93B4B', lamp: '#FF9E2C' },
    mint_enamel:     { iron: '#4B968B', wood: '#A47548', woodDark: '#6E4A29', brass: '#DCAD56', chrome: '#CFD8E0', cloth: '#E8B84B', lamp: '#FFB648' },
    crimson_lacquer: { iron: '#7C2332', wood: '#6E4226', woodDark: '#472816', brass: '#E0B250', chrome: '#C4CDD6', cloth: '#2F6FD6', lamp: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const baseW = baseWidth * S;
  const baseD = 0.30 * S;
  const footH = 0.022 * S;
  const skirtH = 0.024 * S;
  const plinthH = 0.092 * S;
  const deckCapH = 0.020 * S;
  const plinthBotY = footH + skirtH - 0.004 * S;
  const plinthTopY = plinthBotY + plinthH + deckCapH - 0.004 * S;

  const drawerRecessD = baseD * 0.62;
  const drawerW = baseW - 0.080 * S;
  const drawerH = plinthH - 0.036 * S;
  const drawerD = drawerRecessD - 0.016 * S;
  const drawerCenterY = plinthBotY + plinthH * 0.5;
  const drawerSlideMax = drawerD * 0.72;

  const bedW = baseW - 0.068 * S;
  const bedH = 0.028 * S;
  const bedD = baseD - 0.064 * S;
  const bedTopY = plinthTopY + bedH - 0.008 * S;

  const pillarX = bedW * 0.32;
  const headX = -bedW * 0.33;
  const armZ = -bedD * 0.14;
  const armY = bedTopY + 0.215 * S;
  const armTopY = armY + 0.038 * S;
  const headBotY = bedTopY + 0.088 * S;
  const headTopY = armY + 0.048 * S;
  const rPillar = 0.046 * S;
  const rHead = 0.036 * S;
  const rWheel = 0.098 * S;
  const wheelX = pillarX + rPillar + 0.056 * S;
  const wheelY = armY - 0.012 * S;
  const spoolX = pillarX - 0.058 * S;
  const rSpool = 0.022 * S;
  const rBulb = 0.016 * S;

  const L = strictLayout({
    S, baseW, baseD, footH, skirtH, plinthH, deckCapH, plinthBotY, plinthTopY,
    drawerRecessD, drawerW, drawerH, drawerD, drawerCenterY, drawerSlideMax,
    bedW, bedH, bedD, bedTopY,
    pillarX, headX, armZ, armY, armTopY, headBotY, headTopY,
    rPillar, rHead, rWheel, wheelX, wheelY, spoolX, rSpool, rBulb
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_sewing_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
  });
  const matWoodDark = makeMat('mat_sewing_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matCastIron = makeMat('mat_sewing_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.26, metalness: 0.36, hdrMetalness: 0.56,
    clearcoat: 0.65, clearcoatRoughness: 0.18, microKind: 'metal'
  });
  const matChrome = makeMat('mat_sewing_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matBrass = makeMat('mat_sewing_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matDarkRubber = makeMat('mat_sewing_rubber', 'metal_hardware', {
    color: '#2D323A', roughness: 0.64, metalness: 0.10, microKind: 'rubber'
  });
  const matCloth = makeMat('mat_sewing_cloth', 'cloth_accent', {
    color: clothHex, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matPincushion = makeMat('mat_sewing_pincushion', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLampGlow = makeMat('mat_sewing_lamp_glow', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlassLens = makeMat('mat_sewing_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
    const cHex = rHex(applied.accentColor, p.cloth);
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_sewing_iron) matByName.mat_sewing_iron.color.set(p.iron);
    if (matByName.mat_sewing_wood) matByName.mat_sewing_wood.color.set(p.wood);
    if (matByName.mat_sewing_wood_dark) matByName.mat_sewing_wood_dark.color.set(p.woodDark);
    if (matByName.mat_sewing_brass) matByName.mat_sewing_brass.color.set(p.brass);
    if (matByName.mat_sewing_chrome) matByName.mat_sewing_chrome.color.set(p.chrome);
    if (matByName.mat_sewing_cloth) matByName.mat_sewing_cloth.color.set(cHex);
    if (matByName.mat_sewing_lamp_glow) {
      matByName.mat_sewing_lamp_glow.color.set(lHex);
      setDayEmissive(matByName.mat_sewing_lamp_glow, lHex, 0.16);
      setNightEmissive(matByName.mat_sewing_lamp_glow, lHex, 1.45);
    }
  });

  const baseGroup = makeGroup('sewing_base_group');
  animGroup.add(baseGroup);

  const footGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.026 * S, 0.008 * S], [0.022 * S, L.footH * 0.72],
    [0.016 * S, L.footH], [0, L.footH]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.042 * S), 0, sz * (L.baseD * 0.5 - 0.042 * S));
      baseGroup.add(foot);
    }
  }
  footGeo.dispose();

  const skirtGeo = makeRoundedBox(L.baseW + 0.020 * S, L.skirtH, L.baseD + 0.020 * S, 0.008 * S, 2, smoothVal);
  const skirtMesh = makeMesh('plinth_skirt', skirtGeo, matWoodDark);
  skirtMesh.position.set(0, L.footH + L.skirtH * 0.5 - 0.004 * S, 0);
  baseGroup.add(skirtMesh);
  skirtGeo.dispose();

  const plinthGeo = makeRecessedPanel(L.baseW, L.plinthH, L.baseD, 0.030 * S, L.drawerRecessD, 0.009 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('wooden_plinth_body', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckCapGeo = makeRoundedBox(L.baseW + 0.024 * S, L.deckCapH, L.baseD + 0.024 * S, 0.008 * S, 2, smoothVal);
  const deckCap = markNamedPart(makeMesh('wooden_deck_cap', deckCapGeo, matWoodDark));
  deckCap.position.set(0, L.plinthTopY - L.deckCapH * 0.5, 0);
  baseGroup.add(deckCap);
  deckCapGeo.dispose();

  const rearHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const hinge = makeMesh(`rear_case_hinge_${hIdx}`, rearHingeGeo, matBrass);
    hinge.position.set(hx, L.plinthTopY - L.deckCapH * 0.4, -L.baseD * 0.5 - 0.006 * S);
    baseGroup.add(hinge);
  }
  rearHingeGeo.dispose();

  const matRearPlaque = makeCanvasDecal('mat_rear_serial_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F0C76E';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 1895-A', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.40 });
  mountSurfaceDecal('rear_serial_plaque', plinthMesh, matRearPlaque, [0.11 * S, 0.042 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_front_pivot', animGroup, [0, L.drawerCenterY, L.baseD * 0.5 - L.drawerRecessD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: drawerOpen
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', [0, 0, 0], [0, 0, drawerOpen * L.drawerSlideMax]);

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.012 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('notion_drawer_box', drawerBoxGeo, matWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.014 * S, 0.004 * S, 2, smoothVal);
  const drawerFace = makeMesh('notion_drawer_face', drawerFaceGeo, matWoodDark);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.004 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.007 * S, 0.008 * S], [0.014 * S, 0.016 * S],
    [0.011 * S, 0.022 * S], [0, 0.024 * S]
  ], 14);
  const drawerKnob = makeMesh('drawer_brass_knob', knobGeo, matBrass);
  drawerKnob.rotation.x = Math.PI * 0.5;
  drawerKnob.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerKnob);
  knobGeo.dispose();

  const bobbinGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.003 * S], [0.007 * S, 0.004 * S],
    [0.007 * S, 0.012 * S], [0.016 * S, 0.013 * S], [0.016 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  for (const [bIdx, bx, bz] of [[1, -0.055 * S, 0.010 * S], [2, 0.048 * S, -0.012 * S]]) {
    const bob = makeMesh(`drawer_bobbin_${bIdx}`, bobbinGeo, bIdx === 1 ? matBrass : matChrome);
    bob.position.set(bx, -L.drawerH * 0.5 + 0.012 * S, bz);
    drawerOffset.add(bob);
  }
  bobbinGeo.dispose();

  const bedGeo = makeRoundedBox(L.bedW, L.bedH, L.bedD, 0.010 * S, 2, smoothVal);
  const bedMesh = markNamedPart(makeMesh('cast_iron_bed', bedGeo, matCastIron));
  bedMesh.position.set(0, L.plinthTopY + L.bedH * 0.5 - 0.008 * S, 0);
  baseGroup.add(bedMesh);
  bedGeo.dispose();

  const matBedFiligree = makeCanvasDecal('mat_bed_filigree_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B250';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    for (const cx of [44, w - 44]) {
      for (const cy of [44, h - 44]) {
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx2d.stroke();
      }
    }
  }, { width: 512, height: 256, roughness: 0.28, metalness: 0.45 });
  mountSurfaceDecal('bed_gold_filigree', bedMesh, matBedFiligree, [L.bedW * 0.88, L.bedD * 0.82], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  const needlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.009 * S, 0.090 * S, 0.003 * S, 2, 2.5));
  const needlePlate = markNamedPart(makeMesh('chrome_needle_plate', needlePlateGeo, matChrome));
  needlePlate.position.set(L.headX, L.bedTopY + 0.002 * S, L.armZ + 0.012 * S);
  baseGroup.add(needlePlate);
  needlePlateGeo.dispose();

  const slideCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.008 * S, 0.072 * S, 0.003 * S, 1, 2.6));
  const slideCover = makeMesh('bobbin_slide_plate', slideCoverGeo, matChrome);
  slideCover.position.set(L.headX - 0.082 * S, L.bedTopY + 0.002 * S, L.armZ + 0.012 * S);
  baseGroup.add(slideCover);
  slideCoverGeo.dispose();

  const feedDogGeo = makeRoundedBox(0.026 * S, 0.007 * S, 0.036 * S, 0.002 * S, 1, 2.6);
  const feedDog = makeMesh('feed_dog_teeth', feedDogGeo, matDarkRubber);
  feedDog.position.set(L.headX, L.bedTopY + 0.005 * S, L.armZ + 0.012 * S);
  baseGroup.add(feedDog);
  feedDogGeo.dispose();

  const pillarCollarGeo = makeLatheProfile([
    [0, 0], [L.rPillar * 1.38, 0], [L.rPillar * 1.32, 0.014 * S],
    [L.rPillar * 1.06, 0.034 * S], [L.rPillar * 0.96, 0.050 * S], [0, 0.050 * S]
  ], 18);
  const pillarCollar = makeMesh('pillar_base_collar', pillarCollarGeo, matCastIron);
  pillarCollar.position.set(L.pillarX, L.bedTopY - 0.008 * S, L.armZ);
  baseGroup.add(pillarCollar);
  pillarCollarGeo.dispose();

  const armGroup = makeGroup('sewing_arm_group');
  animGroup.add(armGroup);

  const armPath = [
    [L.pillarX, L.bedTopY + 0.018 * S, L.armZ],
    [L.pillarX, L.bedTopY + 0.115 * S, L.armZ],
    [L.pillarX - 0.006 * S, L.armY - 0.010 * S, L.armZ],
    [L.pillarX - 0.052 * S, L.armY + 0.004 * S, L.armZ],
    [0, L.armY + 0.006 * S, L.armZ],
    [L.headX + 0.055 * S, L.armY + 0.002 * S, L.armZ],
    [L.headX + 0.008 * S, L.armY - 0.006 * S, L.armZ]
  ];
  const armStations = [
    { t: 0.00, profile: 'circle', scaleX: L.rPillar * 1.08, scaleY: L.rPillar * 1.12 },
    { t: 0.25, profile: 'circle', scaleX: L.rPillar * 0.94, scaleY: L.rPillar * 0.98 },
    { t: 0.44, profile: 'circle', scaleX: L.rPillar * 0.98, scaleY: L.rPillar * 1.02 },
    { t: 0.58, profile: 'circle', scaleX: 0.036 * S, scaleY: 0.042 * S },
    { t: 0.78, profile: 'circle', scaleX: 0.032 * S, scaleY: 0.036 * S },
    { t: 1.00, profile: 'circle', scaleX: L.rHead * 0.92, scaleY: L.rHead * 0.94 }
  ];
  const armGeo = makeLoftSurface(armPath, armStations, {
    tubularSeg: 28, radialSeg: 18, normalHint: [0, 0, 1], smoothCapNormals: true
  });
  const armMesh = markNamedPart(makeMesh('cast_iron_arm', armGeo, matCastIron));
  armGroup.add(armMesh);
  armGeo.dispose();

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.040 * S, 0.012 * S, 0.004 * S, 2, 2.5));
  const badgePlate = makeMesh('arm_brand_badge_plate', badgePlateGeo, matCastIron);
  badgePlate.position.set(0.01 * S, L.armY + 0.004 * S, L.armZ + 0.034 * S);
  armGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_brand_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B250';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER 1895', w * 0.5, h * 0.52, w - 40);
  }, { width: 512, height: 128, roughness: 0.28, metalness: 0.42 });
  mountSurfaceDecal('arm_brand_decal', badgePlate, matBrandDecal, [0.165 * S, 0.032 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: armGroup
  });

  const rearInspectGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.030 * S, 0.007 * S], [0.022 * S, 0.011 * S], [0, 0.012 * S]
  ], 16, [1.0, 1.0, 1.35]);
  const rearInspect = makeMesh('rear_inspection_plate', rearInspectGeo, matChrome);
  rearInspect.rotation.x = -Math.PI * 0.5;
  rearInspect.position.set(L.pillarX, L.bedTopY + 0.112 * S, L.armZ - L.rPillar * 0.90);
  armGroup.add(rearInspect);
  rearInspectGeo.dispose();

  const headHousingGeo = makeLatheProfile([
    [0, 0], [L.rHead * 0.86, 0], [L.rHead * 1.02, 0.016 * S],
    [L.rHead * 1.04, (L.headTopY - L.headBotY) * 0.82],
    [L.rHead * 0.88, (L.headTopY - L.headBotY) * 0.94],
    [L.rHead * 0.52, L.headTopY - L.headBotY], [0, L.headTopY - L.headBotY]
  ], 18);
  const headHousing = markNamedPart(makeMesh('sewing_head_housing', headHousingGeo, matCastIron));
  headHousing.position.set(L.headX, L.headBotY, L.armZ);
  armGroup.add(headHousing);
  headHousingGeo.dispose();

  const facePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, (L.headTopY - L.headBotY) * 0.86, L.rHead * 1.55, 0.005 * S, 2, 2.4));
  const facePlate = markNamedPart(makeMesh('chrome_faceplate', facePlateGeo, matChrome));
  facePlate.position.set(L.headX - L.rHead * 0.92, L.headBotY + (L.headTopY - L.headBotY) * 0.46, L.armZ);
  armGroup.add(facePlate);
  facePlateGeo.dispose();

  const headFinialGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.010 * S, 0.012 * S], [0.016 * S, 0.022 * S], [0.006 * S, 0.032 * S], [0, 0.034 * S]
  ], 14);
  const headFinial = makeMesh('presser_adjust_screw', headFinialGeo, matChrome);
  headFinial.position.set(L.headX, L.headTopY - 0.006 * S, L.armZ);
  armGroup.add(headFinial);
  headFinialGeo.dispose();

  const tensionGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.007 * S], [0.012 * S, 0.010 * S],
    [0.017 * S, 0.015 * S], [0.017 * S, 0.022 * S], [0.010 * S, 0.028 * S], [0, 0.030 * S]
  ], 16);
  const tensionDial = markNamedPart(makeMesh('thread_tension_dial', tensionGeo, matChrome));
  tensionDial.rotation.x = Math.PI * 0.5;
  tensionDial.position.set(L.headX, L.headBotY + 0.056 * S, L.armZ + L.rHead * 0.92);
  armGroup.add(tensionDial);
  tensionGeo.dispose();

  const takeUpGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.008 * S], [0.044 * S, 0.010 * S], [0.048 * S, 0.020 * S],
    [0.036 * S, 0.024 * S], [0, 0.008 * S]
  ], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const takeUpLever = makeMesh('thread_takeup_lever', takeUpGeo, matChrome);
  takeUpLever.position.set(L.headX - 0.006 * S, L.headTopY - 0.032 * S, L.armZ + L.rHead * 0.72);
  armGroup.add(takeUpLever);
  takeUpGeo.dispose();

  const needleBar = markNamedPart(makeStrutBetween(
    'needle_bar',
    [L.headX, L.headBotY + 0.020 * S, L.armZ + 0.008 * S],
    [L.headX, L.bedTopY + 0.034 * S, L.armZ + 0.008 * S],
    [0.0055 * S, 0.0045 * S], matChrome, { embed: 0.008 * S, radialSeg: 10, parent: armGroup }
  ));

  const needleTip = makeStrutBetween(
    'sewing_needle',
    [L.headX, L.bedTopY + 0.040 * S, L.armZ + 0.008 * S],
    [L.headX, L.bedTopY + 0.007 * S, L.armZ + 0.008 * S],
    [0.0022 * S, 0.0010 * S], matChrome, { embed: 0.004 * S, radialSeg: 8, parent: armGroup }
  );

  const presserBar = makeStrutBetween(
    'presser_foot_bar',
    [L.headX + 0.015 * S, L.headBotY + 0.018 * S, L.armZ + 0.006 * S],
    [L.headX + 0.015 * S, L.bedTopY + 0.016 * S, L.armZ + 0.006 * S],
    0.0042 * S, matChrome, { embed: 0.006 * S, radialSeg: 8, parent: armGroup }
  );

  const presserFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.008 * S, 0.036 * S, 0.002 * S, 1, 2.6));
  const presserFoot = makeMesh('presser_foot', presserFootGeo, matChrome);
  presserFoot.position.set(L.headX + 0.006 * S, L.bedTopY + 0.012 * S, L.armZ + 0.012 * S);
  armGroup.add(presserFoot);
  presserFootGeo.dispose();

  const lifterLever = makeStrutBetween(
    'presser_lifter_lever',
    [L.headX + 0.010 * S, L.headBotY + 0.030 * S, L.armZ - L.rHead * 0.72],
    [L.headX + 0.022 * S, L.headBotY + 0.046 * S, L.armZ - L.rHead * 1.48],
    [0.0045 * S, 0.0065 * S], matBrass, { embed: 0.008 * S, radialSeg: 8, parent: armGroup }
  );

  const spoolPinGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.006 * S], [0.0045 * S, 0.008 * S],
    [0.0045 * S, 0.072 * S], [0, 0.074 * S]
  ], 12);
  const spoolPin = makeMesh('brass_spool_pin', spoolPinGeo, matBrass);
  spoolPin.position.set(L.spoolX, L.armTopY - 0.012 * S, L.armZ);
  armGroup.add(spoolPin);
  spoolPinGeo.dispose();

  const spoolFlangeGeo = makeLatheProfile([
    [0, 0], [L.rSpool, 0], [L.rSpool, 0.007 * S], [L.rSpool * 0.72, 0.011 * S],
    [L.rSpool * 0.72, 0.044 * S], [L.rSpool, 0.048 * S], [L.rSpool, 0.055 * S], [0, 0.055 * S]
  ], 16);
  const spoolWood = makeMesh('thread_spool_wood', spoolFlangeGeo, matWood);
  spoolWood.position.set(L.spoolX, L.armTopY - 0.004 * S, L.armZ);
  armGroup.add(spoolWood);
  spoolFlangeGeo.dispose();

  const spoolThreadGeo = makeLatheProfile([
    [0, 0.008 * S], [L.rSpool * 0.94, 0.008 * S], [L.rSpool * 0.98, 0.027 * S],
    [L.rSpool * 0.94, 0.047 * S], [0, 0.047 * S]
  ], 16);
  const spoolThread = markNamedPart(makeMesh('wound_thread_spool', spoolThreadGeo, matCloth));
  spoolThread.position.set(L.spoolX, L.armTopY - 0.004 * S, L.armZ);
  armGroup.add(spoolThread);
  spoolThreadGeo.dispose();

  makeStrutBetween(
    'thread_strand_upper',
    [L.spoolX - L.rSpool * 0.85, L.armTopY + 0.026 * S, L.armZ + 0.006 * S],
    [L.headX + 0.012 * S, L.headTopY - 0.012 * S, L.armZ + L.rHead * 0.95],
    0.0022 * S, matCloth, { embed: 0.004 * S, radialSeg: 6, parent: armGroup }
  );
  makeStrutBetween(
    'thread_strand_tension',
    [L.headX + 0.012 * S, L.headTopY - 0.012 * S, L.armZ + L.rHead * 0.95],
    [L.headX, L.headBotY + 0.056 * S, L.armZ + L.rHead * 1.15],
    0.0022 * S, matCloth, { embed: 0.004 * S, radialSeg: 6, parent: armGroup }
  );

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.pillarX, L.bedTopY + 0.110 * S, L.armZ + L.rPillar * 0.88], {
    role: 'stitch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-28, 28] }
  }));
  const stitchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  const stitchPlate = makeMesh('stitch_regulator_plate', stitchPlateGeo, matBrass);
  stitchPlate.position.set(L.pillarX, L.bedTopY + 0.110 * S, L.armZ + L.rPillar * 0.84);
  armGroup.add(stitchPlate);
  stitchPlateGeo.dispose();

  makeStrutBetween(
    'stitch_lever_arm',
    [0, 0, -0.004 * S],
    [0.016 * S, 0.018 * S, 0.022 * S],
    [0.0045 * S, 0.0038 * S], matChrome, { embed: 0.004 * S, radialSeg: 8, parent: leverPivot }
  );
  const leverKnob = makeMesh('stitch_lever_knob', new THREE.SphereGeometry(0.0085 * S, 10, 8), matBrass);
  leverKnob.position.set(0.016 * S, 0.018 * S, 0.022 * S);
  leverPivot.add(leverKnob);

  makeStrutBetween(
    'handwheel_drive_axle',
    [L.pillarX, L.wheelY, L.armZ],
    [L.wheelX, L.wheelY, L.armZ],
    0.014 * S, matChrome, { embed: 0.018 * S, radialSeg: 12, parent: armGroup }
  );

  const handwheelPivot = markNamedPart(mountPivotAtLocal('handwheel_pivot', animGroup, [L.wheelX, L.wheelY, L.armZ], {
    role: 'handwheel_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'x' }
  }));

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.014 * S, 12, 28);
  const wheelRim = markNamedPart(makeMesh('handwheel_rim', wheelRimGeo, matChrome));
  wheelRim.rotation.y = Math.PI * 0.5;
  handwheelPivot.add(wheelRim);
  wheelRimGeo.dispose();

  const pulleyRimGeo = new THREE.TorusGeometry(L.rWheel * 0.68, 0.009 * S, 10, 22);
  const pulleyRim = makeMesh('handwheel_belt_pulley', pulleyRimGeo, matCastIron);
  pulleyRim.rotation.y = Math.PI * 0.5;
  pulleyRim.position.set(-0.012 * S, 0, 0);
  handwheelPivot.add(pulleyRim);
  pulleyRimGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.022 * S], [0.022 * S, -0.022 * S], [0.026 * S, -0.004 * S],
    [0.024 * S, 0.014 * S], [0.018 * S, 0.024 * S], [0, 0.026 * S]
  ], 16);
  const wheelHub = makeMesh('handwheel_clutch_hub', hubGeo, matChrome);
  wheelHub.rotation.z = -Math.PI * 0.5;
  handwheelPivot.add(wheelHub);
  hubGeo.dispose();

  for (let si = 0; si < 5; si++) {
    const ang = (si / 5) * Math.PI * 2;
    makeStrutBetween(
      `handwheel_spoke_${si + 1}`,
      [0, 0, 0],
      [0, Math.cos(ang) * L.rWheel, Math.sin(ang) * L.rWheel],
      [0.0085 * S, 0.0065 * S], matCastIron, { embed: 0.010 * S, radialSeg: 8, parent: handwheelPivot }
    );
  }

  const crankHandleGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.010 * S, 0.016 * S], [0.011 * S, 0.036 * S],
    [0.007 * S, 0.044 * S], [0, 0.046 * S]
  ], 12);
  const crankHandle = makeMesh('handwheel_crank_handle', crankHandleGeo, matWoodDark);
  crankHandle.rotation.z = -Math.PI * 0.5;
  crankHandle.position.set(0.006 * S, L.rWheel * 0.74, 0);
  handwheelPivot.add(crankHandle);
  crankHandleGeo.dispose();

  makeStrutBetween(
    'bobbin_winder_arm',
    [L.pillarX + L.rPillar * 0.70, L.bedTopY + 0.056 * S, L.armZ + 0.012 * S],
    [L.wheelX - 0.014 * S, L.bedTopY + 0.098 * S, L.armZ + 0.044 * S],
    0.0065 * S, matChrome, { embed: 0.010 * S, radialSeg: 8, parent: armGroup }
  );
  const winderWheelGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 16);
  const winderWheel = makeMesh('bobbin_winder_wheel', winderWheelGeo, matDarkRubber);
  winderWheel.rotation.y = Math.PI * 0.5;
  winderWheel.position.set(L.wheelX - 0.014 * S, L.bedTopY + 0.098 * S, L.armZ + 0.044 * S);
  armGroup.add(winderWheel);
  winderWheelGeo.dispose();

  if (hasFabricAndLamp) {
    const fabricGeo = makeSubdividedSheet(0.18 * S, 0.17 * S, 0.005 * S, {
      segX: 12, segY: 12, topWidthRatio: 0.94, bottomWidthRatio: 1.06,
      curveZ: 0.010 * S, wrapCurvX: 0.55, pleatAmp: 0.004 * S, pleatCount: 2, centered: true
    });
    const fabricMesh = markNamedPart(makeMesh('stitched_fabric_swatch', fabricGeo, matCloth));
    fabricMesh.rotation.x = -Math.PI * 0.5 + 0.05;
    fabricMesh.position.set(L.headX + 0.018 * S, L.bedTopY + 0.009 * S, L.armZ + 0.055 * S);
    baseGroup.add(fabricMesh);
    fabricGeo.dispose();

    const matStitchDecal = makeCanvasDecal('mat_fabric_stitch_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 8;
      ctx2d.setLineDash([18, 12]);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 16);
      ctx2d.lineTo(w * 0.5, h - 16);
      ctx2d.stroke();
    }, { width: 128, height: 256, roughness: 0.80, metalness: 0.02 });
    mountSurfaceDecal('fabric_stitch_line', fabricMesh, matStitchDecal, [0.045 * S, 0.13 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: baseGroup
    });

    const lampNeckPoints = [
      [L.pillarX - 0.024 * S, L.armY - 0.030 * S, L.armZ - L.rPillar * 0.78],
      [L.pillarX - 0.042 * S, L.armY + 0.020 * S, L.armZ - L.rPillar * 1.45],
      [0.02 * S, L.armTopY + 0.068 * S, L.armZ - 0.058 * S],
      [L.headX + 0.095 * S, L.armTopY + 0.045 * S, L.armZ - 0.026 * S]
    ];
    const lampNeckGeo = makeTaperedTube(lampNeckPoints, [0.008 * S, 0.0065 * S, 0.006 * S, 0.0065 * S], 18, 10);
    const lampNeck = markNamedPart(makeMesh('brass_lamp_gooseneck', lampNeckGeo, matBrass));
    armGroup.add(lampNeck);
    lampNeckGeo.dispose();

    const shadeAnchor = [L.headX + 0.095 * S, L.armTopY + 0.042 * S, L.armZ - 0.022 * S];
    const lampShadeGeo = makeLatheProfile([
      [0, 0.040 * S], [0.012 * S, 0.038 * S], [0.026 * S, 0.020 * S],
      [0.038 * S, 0], [0.034 * S, 0], [0.022 * S, 0.018 * S], [0.009 * S, 0.034 * S], [0, 0.034 * S]
    ], 18);
    const lampShade = markNamedPart(makeMesh('brass_lamp_shade', lampShadeGeo, matBrass));
    lampShade.position.set(shadeAnchor[0], shadeAnchor[1] - 0.032 * S, shadeAnchor[2] + 0.008 * S);
    lampShade.rotation.set(0.28, 0, -0.32);
    armGroup.add(lampShade);
    lampShadeGeo.dispose();

    const lampBulb = makeMesh('sewing_lamp_bulb', new THREE.SphereGeometry(L.rBulb, 12, 10), matLampGlow, false);
    lampBulb.position.set(0, 0.014 * S, 0);
    lampShade.add(lampBulb);

    const lampLensGeo = new THREE.SphereGeometry(0.032 * S, 14, 8, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45);
    const lampLens = makeMesh('sewing_lamp_diffuser', lampLensGeo, matGlassLens, false);
    lampLens.position.set(0, 0.010 * S, 0);
    lampShade.add(lampLens);
    lampLensGeo.dispose();

    const pinCushionGeo = makeSmoothBlob(0.030 * S, {
      wSeg: 12, hSeg: 10, amp: 0.06, freq: 4.0, scaleX: 1.08, scaleY: 0.72, scaleZ: 1.08, seed: 19
    });
    const pinCushion = markNamedPart(makeMesh('velvet_pincushion', pinCushionGeo, matPincushion));
    pinCushion.position.set(L.pillarX - 0.035 * S, L.bedTopY + 0.017 * S, L.bedD * 0.28);
    baseGroup.add(pinCushion);
    pinCushionGeo.dispose();

    for (const [pIdx, px, pz, rx, rz] of [
      [1, -0.010, 0.008, 0.35, 0.25],
      [2, 0.012, 0.006, 0.22, -0.40],
      [3, 0.002, -0.010, -0.38, 0.15]
    ]) {
      const pinHead = makeMesh(`sewing_pin_${pIdx}`, new THREE.SphereGeometry(0.0045 * S, 8, 6), matBrass);
      pinHead.position.set(
        L.pillarX - 0.035 * S + px * S,
        L.bedTopY + 0.044 * S,
        L.bedD * 0.28 + pz * S
      );
      baseGroup.add(pinHead);
      makeStrutBetween(
        `sewing_pin_shaft_${pIdx}`,
        [L.pillarX - 0.035 * S + px * 0.45 * S, L.bedTopY + 0.022 * S, L.bedD * 0.28 + pz * 0.45 * S],
        [pinHead.position.x, pinHead.position.y, pinHead.position.z],
        0.0014 * S, matChrome, { embed: 0.003 * S, radialSeg: 6, parent: baseGroup }
      );
      void rx;
      void rz;
    }
  }

  addSocket('interior_socket', drawerOffset, [0, 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0.02 * S, L.bedTopY, L.bedD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('spool_slot', animGroup, [L.spoolX, L.armTopY + 0.068 * S, L.armZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(baseGroup, {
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

  void needleBar;
  void needleTip;
  void presserBar;
  void lifterLever;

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