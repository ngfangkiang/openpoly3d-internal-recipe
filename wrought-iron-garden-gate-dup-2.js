// Asset: wrought_iron_garden_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m Victorian wrought-iron double garden gate with stone pillars, optional overhead arch, and night lanterns.

export const meta = {
  id: 'wrought_iron_garden_gate',
  name: 'Wrought Iron Garden Gate',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'lighting_accent', 'customizable_colorway'],
  sceneTags: ['garden', 'gate', 'wrought_iron', 'fence', 'victorian', 'boundary', 'modular', 'estate'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular fence snap anchor at x = -1.0m',
    snap_right: 'Right 2.0m modular fence snap anchor at x = +1.0m',
    top_stack: 'Top of left stone pillar capital for small garden decor or perched birds'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'estate_charcoal',
      options: ['estate_charcoal', 'verdigris_bronze', 'gilded_manor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.6,
      max: 2.4,
      step: 0.2
    },
    hasOverheadArch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPostLanterns: {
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
      label: 'Estate Garden Gate',
      values: { colorway: 'estate_charcoal', accentColor: '', gateHeight: 2.0, hasOverheadArch: true, hasPostLanterns: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Cottage Gate',
      values: { colorway: 'verdigris_bronze', accentColor: '', gateHeight: 1.6, hasOverheadArch: false, hasPostLanterns: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Manor Entrance',
      values: { colorway: 'gilded_manor', accentColor: '', gateHeight: 2.4, hasOverheadArch: true, hasPostLanterns: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Gate',
      values: { colorway: 'estate_charcoal', accentColor: '#FF9E2C', gateHeight: 2.2, hasOverheadArch: true, hasPostLanterns: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Archless Verdigris',
      values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', gateHeight: 1.8, hasOverheadArch: false, hasPostLanterns: true, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'wrought_iron_fence_panel',
    'stone_garden_pillar_corner',
    'victorian_garden_lantern_post',
    'mossy_stone_garden_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['estate_charcoal', 'verdigris_bronze', 'gilded_manor'], 'estate_charcoal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateHeight = clamp(options.gateHeight, 1.6, 2.4, 2.0);
  const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
  const hasPostLanterns = options.hasPostLanterns !== undefined ? Boolean(options.hasPostLanterns) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateHeight, hasOverheadArch, hasPostLanterns, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    estate_charcoal:  { stone: '#9BA0A6', trim: '#787E86', iron: '#2F353E', brass: '#D4A24C', ivy: '#467D42', glow: '#FF9E2C' },
    verdigris_bronze: { stone: '#A6A296', trim: '#7F7B70', iron: '#3A5854', brass: '#C79B52', ivy: '#3D784B', glow: '#FFB85C' },
    gilded_manor:     { stone: '#C9BFA8', trim: '#A3967E', iron: '#292E36', brass: '#E6B84C', ivy: '#4E8A46', glow: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.estate_charcoal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    tileW: 2.0,
    stubW: 0.14,
    stubH: 0.88,
    stubD: 0.28,
    pillarW: 0.28,
    pillarD: 0.34,
    pillarX: 0.72,
    pillarH: gateHeight,
    plinthH: 0.24,
    capH: 0.11,
    capW: 0.33,
    capD: 0.39,
    thresholdH: 0.05,
    thresholdD: 0.40,
    openHalfW: 0.58,
    hingeX: 0.545,
    gateBotY: 0.085,
    leafW: 0.535,
    leafOuterH: gateHeight - 0.34,
    leafInnerH: gateHeight - 0.14,
    archRise: 0.48,
    rPicket: 0.011,
    rScroll: 0.009,
    rFinial: 0.068,
    smoothness: roleProfile.smoothness || 2.45
  });

  const capTopY = L.pillarH + L.capH;

  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, capTopY], weathering: 'subtle'
  });
  const matStoneTrim = makeMat('mat_gate_stone_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.82, metalness: 0.04, aoYRange: [0, capTopY], weathering: 'subtle'
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIvy = makeMat('mat_gate_ivy', 'primary_surface', {
    color: pal.ivy, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_gate_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.estate_charcoal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_stone_trim) matByName.mat_gate_stone_trim.color.set(p.trim);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_ivy) matByName.mat_gate_ivy.color.set(p.ivy);
    if (matByName.mat_gate_lantern_glow) {
      matByName.mat_gate_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gate_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_gate_lantern_glow, gHex, 1.55);
    }
  });

  const thresholdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openHalfW * 2 + 0.04, L.thresholdH, L.thresholdD, 0.010, 1, L.smoothness));
  const thresholdMesh = markNamedPart(makeMesh('gate_stone_threshold', thresholdGeo, matStoneTrim));
  thresholdMesh.position.set(0, L.thresholdH * 0.5, 0);
  animGroup.add(thresholdMesh);
  thresholdGeo.dispose();

  const stubGeo = makeRoundedBox(L.stubW, L.stubH, L.stubD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
  const stubCopingGeo = makeRoundedBox(L.stubW, 0.075, L.stubD + 0.04, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.04, L.plinthH, L.pillarD + 0.04, 0.012, 1, L.smoothness));
  const shaftH = L.pillarH - L.plinthH;
  const shaftGeo = makeRoundedBox(L.pillarW, shaftH, L.pillarD, 0.014, 1, L.smoothness);
  const capLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW - 0.02, L.capH * 0.45, L.capD - 0.02, 0.010, 1, L.smoothness));
  const capUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH * 0.62, L.capD, 0.014, 1, L.smoothness));
  const recessPanelH = shaftH - 0.24;
  const recessFrontGeo = makeRecessedPanel(L.pillarW - 0.08, recessPanelH, 0.032, 0.028, 0.018, 0.006, { face: '+z' });
  const recessBackGeo = makeRecessedPanel(L.pillarW - 0.08, recessPanelH, 0.032, 0.028, 0.018, 0.006, { face: '-z' });

  const finialGeo = makeLatheProfile([
    [0, 0], [0.088, 0], [0.092, 0.022], [0.056, 0.045], [0.044, 0.078],
    [0.076, 0.118], [0.082, 0.168], [0.062, 0.214], [0.024, 0.244], [0.012, 0.268], [0, 0.282]
  ], 14);

  const lanternRoofGeo = makeLatheProfile([
    [0, 0], [0.118, 0], [0.112, 0.020], [0.068, 0.064], [0.026, 0.098], [0.014, 0.128], [0, 0.145]
  ], 8);
  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.082, 0], [0.074, 0.028], [0.046, 0.052], [0.078, 0.078], [0, 0.082]
  ], 8);
  const lanternGlassGeo = new THREE.CylinderGeometry(0.066, 0.052, 0.145, 6);
  const lanternCoreGeo = new THREE.OctahedronGeometry(0.034, 1);

  const pillarGroups = {};
  let rightPillarShaft = null;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pGroup = makeGroup(`pillar_assembly_${tag}`);
    animGroup.add(pGroup);
    pillarGroups[tag] = pGroup;

    const stubX = sgn * (L.tileW * 0.5 - L.stubW * 0.5);
    const stubMesh = markNamedPart(makeMesh(`wall_stub_${tag}`, stubGeo, matStone));
    stubMesh.position.set(stubX, L.stubH * 0.5, 0);
    pGroup.add(stubMesh);

    const copingMesh = makeMesh(`wall_stub_coping_${tag}`, stubCopingGeo, matStoneTrim);
    copingMesh.position.set(stubX, L.stubH + 0.0375, 0);
    pGroup.add(copingMesh);

    const stubRailTopY = Math.min(L.pillarH - 0.18, 1.56);
    const stubRailGeo = makeRoundedBox(L.stubW - 0.004, 0.028, 0.028, 0.005, { segments: 1, flatAxes: ['x'] });
    const stubRail = makeMesh(`stub_iron_rail_${tag}`, stubRailGeo, matIron);
    stubRail.position.set(sgn * (L.tileW * 0.5 - L.stubW * 0.5 - 0.002), stubRailTopY, 0);
    pGroup.add(stubRail);
    stubRailGeo.dispose();

    const stubPicketH = stubRailTopY - (L.stubH + 0.06);
    const stubPicket = makeStrutBetween(
      `stub_iron_picket_${tag}`,
      [sgn * 0.93, L.stubH + 0.06, 0],
      [sgn * 0.93, stubRailTopY + 0.07, 0],
      L.rPicket, matIron, { embed: 0.012, radialSeg: 6, parent: pGroup }
    );
    void stubPicketH;
    void stubPicket;

    const px = sgn * L.pillarX;
    const plinth = markNamedPart(makeMesh(`gate_pillar_plinth_${tag}`, plinthGeo, matStoneTrim));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    pGroup.add(plinth);

    const shaft = markNamedPart(makeMesh(`gate_pillar_shaft_${tag}`, shaftGeo, matStone));
    shaft.position.set(px, L.plinthH + shaftH * 0.5, 0);
    pGroup.add(shaft);
    if (sgn < 0) rightPillarShaft = shaft;

    const rFront = makeMesh(`pillar_recess_front_${tag}`, recessFrontGeo, matStoneTrim);
    rFront.position.set(px, L.plinthH + shaftH * 0.5, L.pillarD * 0.5 + 0.008);
    pGroup.add(rFront);

    const rBack = makeMesh(`pillar_recess_back_${tag}`, recessBackGeo, matStoneTrim);
    rBack.position.set(px, L.plinthH + shaftH * 0.5, -L.pillarD * 0.5 - 0.008);
    pGroup.add(rBack);

    const capLo = makeMesh(`pillar_cap_lower_${tag}`, capLowerGeo, matStoneTrim);
    capLo.position.set(px, L.pillarH + L.capH * 0.22, 0);
    pGroup.add(capLo);

    const capHi = markNamedPart(makeMesh(`pillar_cap_upper_${tag}`, capUpperGeo, matStoneTrim));
    capHi.position.set(px, L.pillarH + L.capH * 0.70, 0);
    pGroup.add(capHi);

    for (const [hi, hy] of [[1, L.gateBotY + 0.24], [2, L.gateBotY + L.leafOuterH - 0.24]]) {
      const pintle = makeStrutBetween(
        `hinge_pintle_${tag}_${hi}`,
        [sgn * (L.openHalfW + 0.01), hy, 0],
        [sgn * L.hingeX, hy, 0],
        0.014, matIron, { embed: 0.015, radialSeg: 8, parent: pGroup }
      );
      const collar = makeMesh(`hinge_collar_${tag}_${hi}`, new THREE.CylinderGeometry(0.020, 0.020, 0.055, 8), matBrass);
      collar.position.set(sgn * L.hingeX, hy, 0);
      pGroup.add(collar);
      void pintle;
    }

    if (hasPostLanterns) {
      const lBase = markNamedPart(makeMesh(`post_lantern_base_${tag}`, lanternBaseGeo, matIron));
      lBase.position.set(px, capTopY - 0.005, 0);
      pGroup.add(lBase);

      const glassY = capTopY + 0.145;
      const lGlass = makeMesh(`post_lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
      lGlass.position.set(px, glassY, 0);
      pGroup.add(lGlass);

      const lCore = makeMesh(`post_lantern_core_${tag}`, lanternCoreGeo, matGlow, false);
      lCore.position.set(px, glassY - 0.005, 0);
      pGroup.add(lCore);

      const lRoof = makeMesh(`post_lantern_roof_${tag}`, lanternRoofGeo, matIron);
      lRoof.position.set(px, capTopY + 0.215, 0);
      pGroup.add(lRoof);

      for (let ci = 0; ci < 4; ci++) {
        const ang = (ci + 0.5) * Math.PI * 0.5;
        const bx0 = px + Math.cos(ang) * 0.058;
        const bz0 = Math.sin(ang) * 0.058;
        const bx1 = px + Math.cos(ang) * 0.072;
        const bz1 = Math.sin(ang) * 0.072;
        makeStrutBetween(
          `post_lantern_rib_${tag}_${ci + 1}`,
          [bx0, capTopY + 0.068, bz0],
          [bx1, capTopY + 0.222, bz1],
          0.006, matBrass, { embed: 0.008, radialSeg: 6, parent: pGroup }
        );
      }
    } else {
      const finial = markNamedPart(makeMesh(`pillar_stone_finial_${tag}`, finialGeo, matStoneTrim));
      finial.position.set(px, capTopY - 0.006, 0);
      pGroup.add(finial);
    }
  }

  stubGeo.dispose(); stubCopingGeo.dispose(); plinthGeo.dispose(); shaftGeo.dispose();
  capLowerGeo.dispose(); capUpperGeo.dispose(); recessFrontGeo.dispose(); recessBackGeo.dispose();
  finialGeo.dispose(); lanternRoofGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose(); lanternCoreGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_estate_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2C1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6D88C';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROSEWOOD', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('EST. 1894', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.28, metalness: 0.45 });

  const plaqueHost = makeMesh('estate_plaque_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.095, 0.016, 0.004, 1, 2.5)), matBrass);
  plaqueHost.position.set(-L.pillarX, L.plinthH + shaftH * 0.68, L.pillarD * 0.5 + 0.022);
  pillarGroups.r.add(plaqueHost);
  mountSurfaceDecal('estate_plaque_decal', plaqueHost, matPlaqueDecal, [0.16, 0.078], {
    face: '+z', surfaceOffset: 0.0045, parent: pillarGroups.r
  });
  void rightPillarShaft;

  const ivyStemGeo = makeTaperedTube([
    [L.pillarX + 0.10, 0.20, 0.175],
    [L.pillarX + 0.145, 0.58, 0.155],
    [L.pillarX + 0.145, 1.02, 0.04],
    [L.pillarX + 0.11, 1.48, -0.16],
    [L.pillarX - 0.02, L.pillarH - 0.04, -0.175],
    [L.pillarX - 0.08, L.pillarH + 0.02, 0.12]
  ], [0.014, 0.012, 0.011, 0.010, 0.008, 0.005], 16, 6);
  const ivyStem = markNamedPart(makeMesh('pillar_ivy_stem', ivyStemGeo, matIvy));
  pillarGroups.l.add(ivyStem);
  ivyStemGeo.dispose();

  const ivyLeafGeo = makeSmoothBlob(0.055, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.2, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.72, seed: 19 });
  const ivyClusters = [
    [L.pillarX + 0.13, 0.44, 0.17, 1.0],
    [L.pillarX + 0.15, 0.82, 0.11, 0.92],
    [L.pillarX + 0.14, 1.24, -0.06, 0.88],
    [L.pillarX + 0.06, L.pillarH - 0.10, -0.18, 0.95],
    [L.pillarX - 0.05, L.pillarH + 0.01, 0.15, 0.84]
  ];
  for (let i = 0; i < ivyClusters.length; i++) {
    const [ix, iy, iz, sc] = ivyClusters[i];
    const clump = makeMesh(`pillar_ivy_cluster_${i + 1}`, ivyLeafGeo, matIvy);
    clump.position.set(ix, iy, iz);
    clump.scale.setScalar(sc);
    clump.rotation.set(0.2 * i, 0.7 * i, -0.15 * i);
    pillarGroups.l.add(clump);
  }
  ivyLeafGeo.dispose();

  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.11], [0.024, 0.042], [0.014, 0.036], [0.028, 0.010],
    [0.010, 0], [-0.010, 0], [-0.028, 0.010], [-0.014, 0.036], [-0.024, 0.042]
  ], 0.014, 0.003, { axis: 'z', cornerRadius: 0.003, bevelSegments: 1 }));

  const doorPivots = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const dir = -sgn;
    const pivotName = `door_${tag}_pivot`;
    const limitsY = sgn > 0 ? [-105, 0] : [0, 105];
    const previewRotY = sgn > 0 ? -openAmount * 1.48 : openAmount * 1.48;

    const dPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, L.gateBotY, 0], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    doorPivots[tag] = dPivot;

    const dOff = makeOffsetGroup(dPivot, `door_${tag}_open_offset`, { rot: [0, previewRotY, 0] });

    const stileX0 = dir * 0.022;
    const stileX1 = dir * (L.leafW - 0.018);
    const midX = (stileX0 + stileX1) * 0.5;
    const innerSpan = Math.abs(stileX1 - stileX0);

    const outerStile = markNamedPart(makeMesh(`gate_leaf_outer_stile_${tag}`, makeRoundedBox(0.034, L.leafOuterH, 0.034, 0.006, 1, 2.5), matIron));
    outerStile.position.set(stileX0, L.leafOuterH * 0.5, 0);
    dOff.add(outerStile);

    const innerStile = markNamedPart(makeMesh(`gate_leaf_inner_stile_${tag}`, makeRoundedBox(0.034, L.leafInnerH, 0.034, 0.006, 1, 2.5), matIron));
    innerStile.position.set(stileX1, L.leafInnerH * 0.5, 0);
    dOff.add(innerStile);

    const kickH = 0.28;
    const kickPanel = makeMesh(`gate_kick_panel_${tag}`, makeRoundedBox(innerSpan - 0.01, kickH, 0.020, 0.004, 1, 2.4), matIron);
    kickPanel.position.set(midX, kickH * 0.5 + 0.02, 0);
    dOff.add(kickPanel);

    const railYList = [0.024, kickH + 0.028, L.leafOuterH * 0.58];
    for (let ri = 0; ri < railYList.length; ri++) {
      const rail = makeMesh(`gate_rail_${tag}_${ri + 1}`, makeRoundedBox(innerSpan + 0.01, 0.030, 0.036, 0.005, 1, 2.4), matIron);
      rail.position.set(midX, railYList[ri], 0);
      dOff.add(rail);
    }

    const archPts = [];
    for (let si = 0; si <= 8; si++) {
      const u = si / 8;
      const x = stileX0 + (stileX1 - stileX0) * u;
      const y = L.leafOuterH + (L.leafInnerH - L.leafOuterH) * Math.sin(u * Math.PI * 0.5);
      archPts.push([x, y, 0]);
    }
    const topArchGeo = makeTaperedTube(archPts, 0.017, 14, 8, { profile: 'rect', squareness: 0.7 });
    const topArch = markNamedPart(makeMesh(`gate_top_arch_${tag}`, topArchGeo, matIron));
    dOff.add(topArch);
    topArchGeo.dispose();

    const picketCount = 4;
    for (let pi = 1; pi <= picketCount; pi++) {
      const u = pi / (picketCount + 1);
      const px = stileX0 + (stileX1 - stileX0) * u;
      const topY = L.leafOuterH + (L.leafInnerH - L.leafOuterH) * Math.sin(u * Math.PI * 0.5);
      makeStrutBetween(
        `gate_picket_${tag}_${pi}`,
        [px, kickH + 0.02, 0],
        [px, topY + 0.04, 0],
        L.rPicket, matIron, { embed: 0.012, radialSeg: 6, parent: dOff }
      );
      const spear = makeMesh(`gate_spear_${tag}_${pi}`, spearGeo, matBrass);
      spear.position.set(px, topY + 0.036, 0);
      dOff.add(spear);
    }

    const midBayY0 = kickH + 0.06;
    const midBayY1 = L.leafOuterH * 0.58 - 0.04;
    const midBayYc = (midBayY0 + midBayY1) * 0.5;
    const scrollGeo = makeTaperedTube([
      [stileX0 + dir * 0.04, midBayY0 + 0.04, 0],
      [midX - dir * 0.10, midBayY1 - 0.03, 0],
      [midX, midBayYc, 0],
      [midX + dir * 0.10, midBayY0 + 0.03, 0],
      [stileX1 - dir * 0.04, midBayY1 - 0.04, 0]
    ], L.rScroll, 16, 6);
    const scrollMesh = makeMesh(`gate_scroll_mid_${tag}`, scrollGeo, matIron);
    dOff.add(scrollMesh);
    scrollGeo.dispose();

    const upperY = (L.leafOuterH * 0.58 + L.leafOuterH) * 0.5;
    const ringScroll = makeMesh(`gate_scroll_ring_${tag}`, new THREE.TorusGeometry(0.095, 0.009, 6, 16), matBrass);
    ringScroll.position.set(midX, upperY, 0);
    dOff.add(ringScroll);

    const latchY = L.leafOuterH * 0.58;
    const lockPlate = makeMesh(`gate_lock_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.14, 0.048, 0.006, 1, 2.5)), matBrass);
    lockPlate.position.set(stileX1 - dir * 0.022, latchY, 0);
    dOff.add(lockPlate);

    for (const fz of [-1, 1]) {
      const handleGeo = makeTaperedTube([
        [stileX1 - dir * 0.025, latchY + 0.048, fz * 0.022],
        [stileX1 - dir * 0.025, latchY + 0.036, fz * 0.062],
        [stileX1 - dir * 0.025, latchY - 0.036, fz * 0.062],
        [stileX1 - dir * 0.025, latchY - 0.048, fz * 0.022]
      ], 0.0085, 10, 6);
      const handle = makeMesh(`gate_handle_${tag}_${fz > 0 ? 'f' : 'b'}`, handleGeo, matBrass);
      dOff.add(handle);
      handleGeo.dispose();
    }
  }
  spearGeo.dispose();

  if (hasOverheadArch) {
    const archGroup = makeGroup('gate_overhead_arch');
    animGroup.add(archGroup);

    const archBaseY = L.pillarH - 0.10;
    const spanX = L.openHalfW + 0.02;
    const innerPts = [];
    const outerPts = [];
    const segs = 16;
    for (let i = 0; i <= segs; i++) {
      const ang = Math.PI * (1 - i / segs);
      const cx = Math.cos(ang) * spanX;
      const sy = Math.sin(ang);
      innerPts.push([cx, archBaseY + sy * L.archRise, 0]);
      outerPts.push([cx, archBaseY + 0.12 + sy * (L.archRise + 0.06), 0]);
    }

    const innerArchGeo = makeTaperedTube(innerPts, 0.018, 22, 8);
    const outerArchGeo = makeTaperedTube(outerPts, 0.016, 22, 8);
    archGroup.add(markNamedPart(makeMesh('overhead_arch_inner', innerArchGeo, matIron)));
    archGroup.add(markNamedPart(makeMesh('overhead_arch_outer', outerArchGeo, matIron)));
    innerArchGeo.dispose();
    outerArchGeo.dispose();

    for (let si = 2; si <= segs - 2; si += 2) {
      makeStrutBetween(
        `arch_strut_${si}`,
        innerPts[si], outerPts[si],
        0.008, matBrass, { embed: 0.010, radialSeg: 6, parent: archGroup }
      );
    }

    const crestY = archBaseY + L.archRise + 0.24;
    const crestGeo = new THREE.CylinderGeometry(0.115, 0.115, 0.026, 16);
    crestGeo.rotateX(Math.PI * 0.5);
    const crestMesh = markNamedPart(makeMesh('arch_crest_medallion', crestGeo, matBrass));
    crestMesh.position.set(0, crestY, 0);
    archGroup.add(crestMesh);
    crestGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_arch_crest_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A3038';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F2C96B';
      ctx2d.font = 'bold 72px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('R', w * 0.5, h * 0.52, w * 0.55);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.26, metalness: 0.45 });

    mountSurfaceDecal('arch_crest_front', crestMesh, matCrestDecal, [0.19, 0.19], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: archGroup
    });
    mountSurfaceDecal('arch_crest_back', crestMesh, matCrestDecal, [0.19, 0.19], {
      face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: archGroup
    });

    const apexY = archBaseY + L.archRise;
    const hangY = apexY - 0.16;
    makeStrutBetween('arch_lantern_chain', [0, apexY + 0.01, 0], [0, hangY + 0.07, 0], 0.008, matIron, {
      embed: 0.012, radialSeg: 6, parent: archGroup
    });

    const hangCapGeo = makeLatheProfile([
      [0, 0], [0.088, 0], [0.082, 0.016], [0.042, 0.056], [0.012, 0.082], [0, 0.095]
    ], 8);
    const hangCap = makeMesh('arch_lantern_cap', hangCapGeo, matIron);
    hangCap.position.set(0, hangY, 0);
    archGroup.add(hangCap);
    hangCapGeo.dispose();

    const hangGlass = makeMesh('arch_lantern_glass', new THREE.CylinderGeometry(0.052, 0.040, 0.115, 6), matGlass, false);
    hangGlass.position.set(0, hangY - 0.055, 0);
    archGroup.add(hangGlass);

    const hangCore = makeMesh('arch_lantern_core', new THREE.OctahedronGeometry(0.028, 1), matGlow, false);
    hangCore.position.set(0, hangY - 0.055, 0);
    archGroup.add(hangCore);

    const hangBot = makeMesh('arch_lantern_bottom', new THREE.CylinderGeometry(0.048, 0.018, 0.036, 6), matBrass);
    hangBot.position.set(0, hangY - 0.125, 0);
    archGroup.add(hangBot);
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [L.pillarX, capTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

  addAutoCollider(pillarGroups.l, { name: 'col_gate_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pillarGroups.r, { name: 'col_gate_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(doorPivots.l, { name: 'col_gate_leaf_l', type: 'box', parentNode: doorPivots.l, layer: 'mechanism' });
  addAutoCollider(doorPivots.r, { name: 'col_gate_leaf_r', type: 'box', parentNode: doorPivots.r, layer: 'mechanism' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}