// Asset: vintage_sewing_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Vintage cast-iron tailor sewing machine on a walnut plinth with pull-out bobbin drawer,
// spoked handwheel (rotor_pivot), presser lever (lever_pivot), gooseneck worklight, and toggleable fabric & notions.

export const meta = {
  id: 'vintage_sewing_machine',
  name: 'Vintage Tailor Sewing Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'crafting_station', 'openable_drawer', 'rotary_handwheel', 'customizable_colorway'],
  sceneTags: ['retro', 'sewing_machine', 'tailor', 'craft', 'vintage', 'appliance', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pull-out wooden bobbin drawer for spools, thimbles, or small pickups',
    top_stack: 'Top center of upper arm for small craft notions or decorative props',
    slot_1: 'Flatbed sewing deck work area under the needle for cloth or tailoring tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gilt',
      options: ['obsidian_gilt', 'mint_atelier', 'crimson_tailor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bedWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.72,
      step: 0.02
    },
    hasFabricAndNotions: {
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
      label: 'Obsidian Gilt Tailor',
      values: { colorway: 'obsidian_gilt', accentColor: '', bedWidth: 0.56, hasFabricAndNotions: true, drawerOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Portable',
      values: { colorway: 'mint_atelier', accentColor: '', bedWidth: 0.46, hasFabricAndNotions: false, drawerOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Workshop',
      values: { colorway: 'crimson_tailor', accentColor: '', bedWidth: 0.72, hasFabricAndNotions: true, drawerOpen: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Atelier Lamp',
      values: { colorway: 'obsidian_gilt', accentColor: '#FF9E2C', bedWidth: 0.58, hasFabricAndNotions: true, drawerOpen: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Drawer Studio',
      values: { colorway: 'mint_atelier', accentColor: '#E85D75', bedWidth: 0.66, hasFabricAndNotions: false, drawerOpen: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tailor_mannequin_form',
    'vintage_steam_iron',
    'wooden_thread_rack',
    'antique_tailor_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gilt', 'mint_atelier', 'crimson_tailor'], 'obsidian_gilt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bedWidth = clamp(options.bedWidth, 0.46, 0.72, 0.56);
  const hasFabricAndNotions = options.hasFabricAndNotions !== undefined ? Boolean(options.hasFabricAndNotions) : true;
  const drawerOpen = clamp(options.drawerOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bedWidth, hasFabricAndNotions, drawerOpen, nightMode, scale: scaleVal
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
    obsidian_gilt:  { enamel: '#1E232B', wood: '#6E4528', trim: '#D4A24C', chrome: '#C8D2DC', dark: '#2E343E', cloth: '#C93B4B', thread: '#F2B83B', lamp: '#FF9E2C' },
    mint_atelier:   { enamel: '#6FB8A8', wood: '#A4754B', trim: '#C6D0D9', chrome: '#D5DEE6', dark: '#364148', cloth: '#E85D75', thread: '#FFF4D6', lamp: '#FFB347' },
    crimson_tailor: { enamel: '#9E2A35', wood: '#57331E', trim: '#DFAF52', chrome: '#C5CFD8', dark: '#2B2F36', cloth: '#3B6EA8', thread: '#F6D365', lamp: '#FFA438' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gilt;
  const threadHex = resolveHex(accentColor, pal.thread);
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const bedW = bedWidth * S;
  const bedD = 0.28 * S;
  const bedH = 0.044 * S;
  const footH = 0.022 * S;
  const plinthW = bedW + 0.056 * S;
  const plinthH = 0.092 * S;
  const plinthD = bedD + 0.048 * S;
  const lipH = 0.016 * S;
  const plinthTopY = footH + plinthH + lipH;
  const bedTopY = plinthTopY + bedH;
  const pillarX = bedW * 0.34;
  const needleX = -bedW * 0.34;
  const armZ = -0.028 * S;
  const armY = bedTopY + 0.215 * S;
  const rPillar = 0.046 * S;
  const rWheel = 0.092 * S;
  const drawerSlideMax = 0.145 * S;
  const smoothK = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, bedW, bedD, bedH, footH, plinthW, plinthH, plinthD, lipH,
    plinthTopY, bedTopY, pillarX, needleX, armZ, armY, rPillar, rWheel, drawerSlideMax, smoothK
  });

  const matEnamel = makeMat('mat_machine_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.34, metalness: 0.14, clearcoat: 0.35, clearcoatRoughness: 0.22
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_chrome_steel', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matRubber = makeMat('mat_dark_rubber', 'secondary_trim', {
    color: pal.dark, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matCloth = makeMat('mat_tailor_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matThread = makeMat('mat_thread_spool', 'cloth_accent', {
    color: threadHex, roughness: 0.78, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matLampGlow = makeMat('mat_worklight_bulb', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.14,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gilt;
    const tHex = rHex(applied.accentColor, p.thread);
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_machine_enamel) matByName.mat_machine_enamel.color.set(p.enamel);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.trim);
    if (matByName.mat_chrome_steel) matByName.mat_chrome_steel.color.set(p.chrome);
    if (matByName.mat_dark_rubber) matByName.mat_dark_rubber.color.set(p.dark);
    if (matByName.mat_tailor_cloth) matByName.mat_tailor_cloth.color.set(p.cloth);
    if (matByName.mat_thread_spool) matByName.mat_thread_spool.color.set(tHex);
    if (matByName.mat_worklight_bulb) {
      matByName.mat_worklight_bulb.color.set(lHex);
      setDayEmissive(matByName.mat_worklight_bulb, lHex, 0.14);
      setNightEmissive(matByName.mat_worklight_bulb, lHex, 1.55);
    }
  });

  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, L.plinthD * 0.56, 0.010 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('plinth_cabinet', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const lipGeo = makeRoundedBox(L.plinthW + 0.016 * S, L.lipH, L.plinthD + 0.016 * S, 0.006 * S, 2, 2.4);
  const lipMesh = makeMesh('plinth_top_lip', lipGeo, matWood);
  lipMesh.position.set(0, L.footH + L.plinthH + L.lipH * 0.5 - 0.002 * S, 0);
  animGroup.add(lipMesh);
  lipGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.006 * S], [0.020 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 12);
  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.plinthH - 0.012 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.044 * S), 0, sz * (L.plinthD * 0.5 - 0.042 * S));
      animGroup.add(foot);

      const trim = makeMesh(`plinth_corner_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matBrass);
      trim.position.set(sx * (L.plinthW * 0.5 - 0.006 * S), L.footH + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.006 * S));
      animGroup.add(trim);
    }
  }
  footGeo.dispose();
  cornerTrimGeo.dispose();

  const drawerW = L.plinthW - 0.056 * S;
  const drawerH = L.plinthH - 0.048 * S;
  const drawerD = L.plinthD * 0.50;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.footH + L.plinthH * 0.5, L.plinthD * 0.5 - 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: drawerOpen
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', { rot: [0, 0, 0], pos: [0, 0, drawerOpen * L.drawerSlideMax] });

  const drawerTrayGeo = makeRecessedPanel(drawerW, drawerH, drawerD, 0.012 * S, drawerH * 0.74, 0.005 * S, { upAxis: '+y' });
  const drawerTray = markNamedPart(makeMesh('bobbin_drawer_tray', drawerTrayGeo, matWood));
  drawerTray.position.set(0, 0, -drawerD * 0.5 + 0.006 * S);
  drawerOffset.add(drawerTray);
  drawerTrayGeo.dispose();

  const drawerFaceGeo = makeRoundedBox(drawerW + 0.010 * S, drawerH + 0.008 * S, 0.016 * S, 0.005 * S, 2, 2.4);
  const drawerFace = makeMesh('bobbin_drawer_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, 0.006 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.007 * S, 0.008 * S], [0.014 * S, 0.016 * S], [0.012 * S, 0.022 * S], [0, 0.024 * S]
  ], 12));
  const pullKnob = makeMesh('drawer_brass_pull', pullKnobGeo, matBrass);
  pullKnob.rotation.x = Math.PI * 0.5;
  pullKnob.position.set(0, 0, 0.012 * S);
  drawerOffset.add(pullKnob);
  pullKnobGeo.dispose();

  const bobbinGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.003 * S], [0.009 * S, 0.004 * S],
    [0.009 * S, 0.013 * S], [0.015 * S, 0.014 * S], [0.015 * S, 0.017 * S], [0, 0.017 * S]
  ], 12);
  for (const [bIdx, bx] of [[-1, -0.055 * S], [0, 0], [1, 0.055 * S]]) {
    const bob = makeMesh(`drawer_bobbin_${bIdx + 2}`, bobbinGeo, bIdx === 0 ? matThread : matBrass);
    bob.position.set(bx, -drawerH * 0.34, -drawerD * 0.38);
    drawerOffset.add(bob);
  }
  bobbinGeo.dispose();

  const flatbedGeo = makeRoundedBox(L.bedW, L.bedH, L.bedD, 0.016 * S, 2, L.smoothK);
  const flatbedMesh = markNamedPart(makeMesh('machine_flatbed', flatbedGeo, matEnamel));
  flatbedMesh.position.set(0, L.plinthTopY + L.bedH * 0.5 - 0.006 * S, 0);
  animGroup.add(flatbedMesh);
  flatbedGeo.dispose();

  const needlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.008 * S, 0.074 * S, 0.003 * S, 1, 2.8));
  const needlePlate = markNamedPart(makeMesh('chrome_needle_plate', needlePlateGeo, matChrome));
  needlePlate.position.set(L.needleX, L.bedTopY - 0.004 * S, L.armZ);
  animGroup.add(needlePlate);
  needlePlateGeo.dispose();

  const slideCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.007 * S, 0.056 * S, 0.002 * S, 1, 2.8));
  const slideCover = makeMesh('bobbin_slide_plate', slideCoverGeo, matChrome);
  slideCover.position.set(L.needleX - 0.072 * S, L.bedTopY - 0.004 * S, L.armZ);
  animGroup.add(slideCover);
  slideCoverGeo.dispose();

  const pillarFlangeGeo = makeLatheProfile([
    [0, 0], [L.rPillar * 1.48, 0], [L.rPillar * 1.42, 0.018 * S], [L.rPillar * 1.18, 0.042 * S], [0, 0.042 * S]
  ], 18);
  const pillarFlange = makeMesh('pillar_base_flange', pillarFlangeGeo, matEnamel);
  pillarFlange.position.set(L.pillarX, L.bedTopY - 0.012 * S, L.armZ);
  animGroup.add(pillarFlange);
  pillarFlangeGeo.dispose();

  const pillarH = L.armY - L.bedTopY + 0.025 * S;
  const pillarGeo = makeLatheProfile([
    [0, 0], [L.rPillar * 1.18, 0], [L.rPillar * 1.06, pillarH * 0.24], [L.rPillar * 0.90, pillarH * 0.65],
    [L.rPillar * 0.98, pillarH * 0.92], [L.rPillar * 0.86, pillarH], [0, pillarH]
  ], 18);
  const pillarMesh = markNamedPart(makeMesh('machine_pillar', pillarGeo, matEnamel));
  pillarMesh.position.set(L.pillarX, L.bedTopY - 0.006 * S, L.armZ);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  const armSpan = L.pillarX - L.needleX;
  const armPath = [
    [L.pillarX + 0.012 * S, L.armY, L.armZ],
    [L.pillarX - armSpan * 0.30, L.armY + 0.018 * S, L.armZ],
    [L.needleX + armSpan * 0.30, L.armY + 0.014 * S, L.armZ],
    [L.needleX - 0.014 * S, L.armY, L.armZ]
  ];
  const armStations = [
    { t: 0.0, profile: 'circle', scaleX: 0.044 * S, scaleY: 0.040 * S },
    { t: 0.35, profile: 'circle', scaleX: 0.036 * S, scaleY: 0.034 * S },
    { t: 0.72, profile: 'circle', scaleX: 0.034 * S, scaleY: 0.032 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.040 * S, scaleY: 0.036 * S }
  ];
  const upperArmGeo = makeLoftSurface(armPath, armStations, {
    tubularSeg: 18, radialSeg: 16, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const upperArmMesh = markNamedPart(makeMesh('machine_upper_arm', upperArmGeo, matEnamel));
  animGroup.add(upperArmMesh);
  upperArmGeo.dispose();

  const nameplateBossGeo = makeRoundedBox(armSpan * 0.50, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.5);
  const nameplateBoss = makeMesh('arm_nameplate_boss', nameplateBossGeo, matEnamel);
  nameplateBoss.position.set((L.pillarX + L.needleX) * 0.5, L.armY + 0.012 * S, L.armZ + 0.028 * S);
  animGroup.add(nameplateBoss);
  nameplateBossGeo.dispose();

  const headH = 0.128 * S;
  const headGeo = makeRoundedBox(0.068 * S, headH, 0.076 * S, 0.016 * S, 2, L.smoothK);
  const headMesh = markNamedPart(makeMesh('needle_head_housing', headGeo, matEnamel));
  headMesh.position.set(L.needleX, L.armY - 0.014 * S, L.armZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  const faceplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, headH * 0.88, 0.064 * S, 0.005 * S, 1, 2.6));
  const faceplate = makeMesh('head_chrome_faceplate', faceplateGeo, matChrome);
  faceplate.position.set(L.needleX - 0.032 * S, L.armY - 0.014 * S, L.armZ);
  animGroup.add(faceplate);
  faceplateGeo.dispose();

  const headFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.016 * S, 0.012 * S], [0.011 * S, 0.024 * S], [0, 0.028 * S]
  ], 12));
  const headFinial = makeMesh('head_pressure_screw', headFinialGeo, matChrome);
  headFinial.position.set(L.needleX, L.armY + headH * 0.5 - 0.016 * S, L.armZ);
  animGroup.add(headFinial);
  headFinialGeo.dispose();

  const needleBarH = (L.armY - headH * 0.5) - L.bedTopY + 0.015 * S;
  const needleBarGeo = makeLatheProfile([
    [0, 0], [0.005 * S, 0], [0.005 * S, needleBarH * 0.40], [0.009 * S, needleBarH * 0.44],
    [0.009 * S, needleBarH * 0.52], [0.006 * S, needleBarH * 0.56], [0.006 * S, needleBarH], [0, needleBarH]
  ], 10);
  const needleBar = markNamedPart(makeMesh('needle_bar_shaft', needleBarGeo, matChrome));
  needleBar.position.set(L.needleX, L.bedTopY + 0.018 * S, L.armZ);
  animGroup.add(needleBar);
  needleBarGeo.dispose();

  const needleGeo = makeLatheProfile([[0, 0], [0.0018 * S, 0.024 * S], [0.0022 * S, 0.034 * S], [0, 0.034 * S]], 6);
  const sewingNeedle = makeMesh('steel_sewing_needle', needleGeo, matChrome);
  sewingNeedle.position.set(L.needleX, L.bedTopY - 0.002 * S, L.armZ);
  animGroup.add(sewingNeedle);
  needleGeo.dispose();

  const presserFootGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, -0.006 * S], [0.016 * S, -0.006 * S], [0.018 * S, 0.006 * S], [0.006 * S, 0.016 * S], [-0.008 * S, 0.016 * S], [-0.018 * S, 0.004 * S]],
    0.028 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const presserFoot = makeMesh('chrome_presser_foot', presserFootGeo, matChrome);
  presserFoot.position.set(L.needleX, L.bedTopY + 0.009 * S, L.armZ + 0.004 * S);
  animGroup.add(presserFoot);
  presserFootGeo.dispose();

  const tensionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.020 * S, 0.008 * S], [0.014 * S, 0.012 * S],
    [0.019 * S, 0.016 * S], [0.014 * S, 0.026 * S], [0.010 * S, 0.032 * S], [0, 0.032 * S]
  ], 14));
  const tensionDial = markNamedPart(makeMesh('thread_tension_dial', tensionGeo, matChrome));
  tensionDial.rotation.x = Math.PI * 0.5;
  tensionDial.position.set(L.needleX, L.armY - 0.022 * S, L.armZ + 0.034 * S);
  animGroup.add(tensionDial);
  tensionGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.pillarX - 0.012 * S, L.bedTopY + pillarH * 0.46, L.armZ + L.rPillar * 0.85], {
    role: 'stitch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 20] },
    defaultOpenRatio: drawerOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [-drawerOpen * 0.45, 0, 0] });
  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.012 * S, 0.044 * S, 0.004 * S, 1, 2.6));
  const leverArm = makeMesh('stitch_lever_arm', leverArmGeo, matChrome);
  leverArm.position.set(0, 0, 0.018 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverTipGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
  const leverTip = makeMesh('stitch_lever_knob', leverTipGeo, matBrass);
  leverTip.position.set(0, 0, 0.042 * S);
  leverOffset.add(leverTip);
  leverTipGeo.dispose();

  const rDial = 0.026 * S;
  const stitchDialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rDial, 0], [rDial, 0.014 * S], [rDial * 0.92, 0.018 * S], [0, 0.018 * S]
  ], 16));
  const stitchDial = markNamedPart(makeMesh('stitch_length_dial', stitchDialGeo, matBrass));
  stitchDial.rotation.x = Math.PI * 0.5;
  stitchDial.position.set(L.pillarX + 0.004 * S, L.bedTopY + pillarH * 0.25, L.armZ + L.rPillar * 0.92);
  animGroup.add(stitchDial);
  stitchDialGeo.dispose();

  const wheelHubX = L.pillarX + L.rPillar + 0.046 * S;
  makeStrutBetween('handwheel_axle_shaft', [L.pillarX, L.armY, L.armZ], [wheelHubX + 0.008 * S, L.armY, L.armZ], 0.014 * S, matChrome, { embed: 0.012 * S, parent: animGroup });

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [wheelHubX, L.armY, L.armZ], {
    role: 'handwheel_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 22, spinAxis: 'x' }
  }));

  const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.014 * S, 10, 24);
  const wheelRim = markNamedPart(makeMesh('handwheel_rim', rimGeo, matChrome));
  wheelRim.rotation.y = Math.PI * 0.5;
  rotorPivot.add(wheelRim);
  rimGeo.dispose();

  const innerPulleyGeo = new THREE.TorusGeometry(L.rWheel * 0.72, 0.009 * S, 8, 20);
  const innerPulley = makeMesh('handwheel_pulley_groove', innerPulleyGeo, matBrass);
  innerPulley.rotation.y = Math.PI * 0.5;
  innerPulley.position.set(-0.014 * S, 0, 0);
  rotorPivot.add(innerPulley);
  innerPulleyGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [0.026 * S, -0.022 * S], [0.028 * S, 0.010 * S], [0.020 * S, 0.024 * S], [0, 0.028 * S]
  ], 14));
  const wheelHub = makeMesh('handwheel_hub', hubGeo, matChrome);
  wheelHub.rotation.z = -Math.PI * 0.5;
  rotorPivot.add(wheelHub);
  hubGeo.dispose();

  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, L.rWheel * 0.88, 0.013 * S, 0.004 * S, 1, 2.6));
  for (let si = 0; si < 5; si++) {
    const ang = (si / 5) * Math.PI * 2;
    const spoke = makeMesh(`handwheel_spoke_${si + 1}`, spokeGeo, matEnamel);
    spoke.position.set(0, Math.cos(ang) * L.rWheel * 0.48, Math.sin(ang) * L.rWheel * 0.48);
    spoke.rotation.x = ang;
    rotorPivot.add(spoke);
  }
  spokeGeo.dispose();

  const crankGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.007 * S, 0.014 * S], [0.011 * S, 0.024 * S], [0.010 * S, 0.044 * S], [0, 0.046 * S]
  ], 10);
  const wheelCrank = makeMesh('handwheel_crank_handle', crankGeo, matWood);
  wheelCrank.rotation.z = -Math.PI * 0.5;
  wheelCrank.position.set(0.008 * S, L.rWheel * 0.72, 0);
  rotorPivot.add(wheelCrank);
  crankGeo.dispose();

  const motorX = L.pillarX + 0.016 * S;
  const motorY = L.bedTopY + 0.072 * S;
  const motorZ = L.armZ - L.rPillar - 0.044 * S;
  const motorGeo = makeLatheProfile([
    [0, -0.046 * S], [0.032 * S, -0.044 * S], [0.036 * S, -0.032 * S],
    [0.036 * S, 0.032 * S], [0.030 * S, 0.046 * S], [0, 0.048 * S]
  ], 14);
  const motorMesh = markNamedPart(makeMesh('rear_motor_housing', motorGeo, matRubber));
  motorMesh.rotation.z = -Math.PI * 0.5;
  motorMesh.position.set(motorX, motorY, motorZ);
  animGroup.add(motorMesh);
  motorGeo.dispose();

  makeStrutBetween('motor_mount_bracket', [L.pillarX, motorY, L.armZ], [motorX, motorY, motorZ], 0.012 * S, matBrass, { embed: 0.010 * S, parent: animGroup });

  const beltX = wheelHubX - 0.014 * S;
  const beltPts = [
    [beltX, L.armY + L.rWheel * 0.72, L.armZ],
    [beltX, L.armY, L.armZ + L.rWheel * 0.72],
    [beltX, L.armY - L.rWheel * 0.70, L.armZ + 0.010 * S],
    [beltX, motorY - 0.018 * S, motorZ + 0.010 * S],
    [beltX, motorY - 0.010 * S, motorZ - 0.018 * S],
    [beltX, motorY + 0.022 * S, motorZ - 0.014 * S]
  ];
  const beltGeo = makeTaperedTube(beltPts, 0.0045 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.4 });
  const driveBelt = makeMesh('rubber_drive_belt', beltGeo, matRubber);
  animGroup.add(driveBelt);
  beltGeo.dispose();

  const spoolX = L.pillarX - 0.048 * S;
  const spoolBaseY = L.armY + 0.036 * S;
  const spoolPinGeo = makeLatheProfile([[0, 0], [0.004 * S, 0], [0.004 * S, 0.068 * S], [0, 0.070 * S]], 8);
  const spoolPin = makeMesh('top_spool_pin', spoolPinGeo, matChrome);
  spoolPin.position.set(spoolX, spoolBaseY - 0.008 * S, L.armZ);
  animGroup.add(spoolPin);
  spoolPinGeo.dispose();

  const rSpool = 0.020 * S;
  const spoolFlangeGeo = makeLatheProfile([
    [0, 0], [rSpool, 0], [rSpool, 0.006 * S], [rSpool * 0.72, 0.008 * S],
    [rSpool * 0.72, 0.044 * S], [rSpool, 0.046 * S], [rSpool, 0.052 * S], [0, 0.052 * S]
  ], 14);
  const mainSpoolWood = makeMesh('main_spool_wood', spoolFlangeGeo, matWood);
  mainSpoolWood.position.set(spoolX, spoolBaseY, L.armZ);
  animGroup.add(mainSpoolWood);
  spoolFlangeGeo.dispose();

  const spoolWrapGeo = makeLatheProfile([
    [0, 0.007 * S], [rSpool * 0.90, 0.007 * S], [rSpool * 0.94, 0.026 * S], [rSpool * 0.90, 0.045 * S], [0, 0.045 * S]
  ], 14);
  const mainSpoolThread = markNamedPart(makeMesh('main_thread_spool', spoolWrapGeo, matThread));
  mainSpoolThread.position.set(spoolX, spoolBaseY, L.armZ);
  animGroup.add(mainSpoolThread);
  spoolWrapGeo.dispose();

  const threadGeo = makeTaperedTube([
    [spoolX, spoolBaseY + 0.034 * S, L.armZ + 0.012 * S],
    [L.needleX + 0.045 * S, L.armY + 0.044 * S, L.armZ + 0.020 * S],
    [L.needleX, L.armY - 0.022 * S, L.armZ + 0.054 * S],
    [L.needleX, L.bedTopY + 0.026 * S, L.armZ + 0.008 * S]
  ], 0.0020 * S, 16, 6);
  const threadStrand = makeMesh('taut_thread_line', threadGeo, matThread, false);
  animGroup.add(threadStrand);
  threadGeo.dispose();

  const lampNeckGeo = makeTaperedTube([
    [L.needleX + 0.055 * S, L.armY + 0.006 * S, L.armZ - 0.026 * S],
    [L.needleX + 0.055 * S, L.armY - 0.005 * S, L.armZ - 0.068 * S],
    [L.needleX + 0.024 * S, L.armY - 0.028 * S, L.armZ - 0.052 * S]
  ], 0.006 * S, 12, 8);
  const lampNeck = makeMesh('worklight_gooseneck', lampNeckGeo, matBrass);
  animGroup.add(lampNeck);
  lampNeckGeo.dispose();

  const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.046 * S], [0.014 * S, 0.044 * S], [0.024 * S, 0.022 * S], [0.030 * S, 0], [0.026 * S, 0], [0, 0.036 * S]
  ], 14));
  const lampShade = markNamedPart(makeMesh('worklight_shade', shadeGeo, matBrass));
  lampShade.position.set(L.needleX + 0.024 * S, L.armY - 0.064 * S, L.armZ - 0.048 * S);
  lampShade.rotation.set(0.32, 0, -0.22);
  animGroup.add(lampShade);
  shadeGeo.dispose();

  const bulbGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  const lampBulb = markNamedPart(makeMesh('worklight_bulb', bulbGeo, matLampGlow, false));
  lampBulb.position.set(L.needleX + 0.020 * S, L.armY - 0.056 * S, L.armZ - 0.042 * S);
  animGroup.add(lampBulb);
  bulbGeo.dispose();

  const matLogoDecal = makeCanvasDecal('mat_atelier_logo_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B95C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 8, w - 20, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER NO.9', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.45 });
  mountSurfaceDecal('arm_brand_decal', nameplateBoss, matLogoDecal, [armSpan * 0.44, 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRulerDecal = makeCanvasDecal('mat_bed_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB459';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F0C76E';
    for (let i = 1; i <= 15; i++) {
      const x = (i / 16) * (w - 24) + 12;
      const tickH = i % 4 === 0 ? 22 : (i % 2 === 0 ? 15 : 9);
      ctx2d.fillRect(x, 6, 2, tickH);
    }
    ctx2d.font = 'bold 14px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CM  10   20   30', w * 0.5, h - 12, w - 28);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.35 });
  mountSurfaceDecal('flatbed_ruler_decal', flatbedMesh, matRulerDecal, [L.bedW * 0.48, 0.036 * S], {
    face: '+y',
    offsetUV: [0.02 * S, -L.bedD * 0.32],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matDialDecal = makeCanvasDecal('mat_stitch_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BD62';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF5DC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('3.5', w * 0.5, h * 0.52, w * 0.58);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.32, metalness: 0.30 });
  mountSurfaceDecal('stitch_dial_face_decal', stitchDial, matDialDecal, [rDial * 1.72, rDial * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matSerialDecal = makeCanvasDecal('mat_rear_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SN-1954-MY', w * 0.5, h * 0.52, w - 24);
  }, { width: 160, height: 64, roughness: 0.34, metalness: 0.40 });
  mountSurfaceDecal('rear_serial_plate', plinthMesh, matSerialDecal, [0.11 * S, 0.040 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasFabricAndNotions) {
    const clothW = 0.16 * S;
    const clothD = 0.17 * S;
    const clothGeo = makeSubdividedSheet(clothW, clothD, 0.006 * S, {
      segX: 10, segY: 10, topWidthRatio: 0.94, bottomWidthRatio: 1.06, pleatAmp: 0.005 * S, pleatCount: 3, centered: true
    });
    const clothMesh = markNamedPart(makeMesh('stitched_fabric_piece', clothGeo, matCloth));
    clothMesh.rotation.x = -Math.PI * 0.5;
    clothMesh.rotation.z = 0.12;
    clothMesh.position.set(L.needleX + 0.032 * S, L.bedTopY + 0.004 * S, L.armZ + 0.034 * S);
    animGroup.add(clothMesh);
    clothGeo.dispose();

    const pinCushionX = L.pillarX - 0.125 * S;
    const pinCushionZ = L.bedD * 0.24;
    const cushionGeo = makeSmoothBlob(0.026 * S, {
      wSeg: 12, hSeg: 8, amp: 0.06, freq: 4.0, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 11
    });
    const pinCushion = markNamedPart(makeMesh('tomato_pincushion', cushionGeo, matCloth));
    pinCushion.position.set(pinCushionX, L.bedTopY + 0.015 * S, pinCushionZ);
    animGroup.add(pinCushion);
    cushionGeo.dispose();

    const pinHeadGeo = new THREE.SphereGeometry(0.0042 * S, 6, 6);
    for (const [pi, px, py, pz] of [[1, -0.010, 0.024, 0.006], [2, 0.012, 0.025, -0.005], [3, 0.002, 0.028, 0.009]]) {
      makeStrutBetween(`pin_shaft_${pi}`, [pinCushionX, L.bedTopY + 0.014 * S, pinCushionZ], [pinCushionX + px * S, L.bedTopY + 0.014 * S + py * S, pinCushionZ + pz * S], 0.0012 * S, matChrome, { embed: 0.002 * S, parent: animGroup });
      const pinHead = makeMesh(`pin_head_${pi}`, pinHeadGeo, pi === 2 ? matThread : matBrass);
      pinHead.position.set(pinCushionX + px * S, L.bedTopY + 0.014 * S + py * S, pinCushionZ + pz * S);
      animGroup.add(pinHead);
    }
    pinHeadGeo.dispose();

    const spareSpoolGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.014 * S, 0.005 * S], [0.011 * S, 0.006 * S],
      [0.011 * S, 0.032 * S], [0.014 * S, 0.033 * S], [0.014 * S, 0.038 * S], [0, 0.038 * S]
    ], 12);
    const spareSpool = makeMesh('spare_thread_spool', spareSpoolGeo, matThread);
    spareSpool.position.set(L.pillarX - 0.056 * S, L.bedTopY - 0.003 * S, L.bedD * 0.28);
    animGroup.add(spareSpool);
    spareSpoolGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.005 * S], [0.072 * S, -0.003 * S], [0.092 * S, 0.002 * S], [0.068 * S, 0.007 * S], [0, 0.006 * S]],
      0.004 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    const shearsX = 0.02 * S;
    const shearsZ = L.bedD * 0.28;
    const shearBlade = markNamedPart(makeMesh('tailor_shears_blades', bladeGeo, matChrome));
    shearBlade.position.set(shearsX, L.bedTopY + 0.003 * S, shearsZ);
    shearBlade.rotation.y = -0.26;
    animGroup.add(shearBlade);
    bladeGeo.dispose();

    const handleLoopGeo = new THREE.TorusGeometry(0.013 * S, 0.0032 * S, 6, 12);
    for (const [hi, hz] of [[1, -0.011 * S], [2, 0.011 * S]]) {
      const loop = makeMesh(`tailor_shears_handle_${hi}`, handleLoopGeo, matBrass);
      loop.rotation.x = Math.PI * 0.5;
      loop.position.set(shearsX - 0.014 * S, L.bedTopY + 0.004 * S, shearsZ + hz);
      animGroup.add(loop);
    }
    handleLoopGeo.dispose();
  }

  addSocket('interior_socket', drawerOffset, [0, -drawerH * 0.20, -drawerD * 0.35], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [(L.pillarX + L.needleX) * 0.5, L.armY + 0.052 * S, L.armZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.needleX + 0.04 * S, L.bedTopY + 0.004 * S, L.armZ + 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_sewing_machine',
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