// Asset: metal_ink_ribbon_spool | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Vintage stamped-metal typewriter ink ribbon spool with bichrome cloth pack, leader tail, and optional desk tension cradle.
export const meta = {
  id: 'metal_ink_ribbon_spool',
  name: 'Metal Ink Ribbon Spool',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_spool', 'retro_prop', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'typewriter', 'ink_ribbon', 'spool', 'metal', 'vintage', 'desk_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Top center of spool spindle for stacking spare spools or small desk tools',
    port_a: 'Underside spindle drive interface for mounting onto typewriter posts or stands'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_steel',
      options: ['vintage_steel', 'brass_heirloom', 'noir_bichrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ribbonFill: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.45,
      max: 0.95,
      step: 0.05
    },
    hasTensionGuide: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSpokeWindows: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Steel Bichrome Spool',
      values: { colorway: 'vintage_steel', accentColor: '', ribbonFill: 0.80, hasTensionGuide: true, hasSpokeWindows: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Spare Spool',
      values: { colorway: 'noir_bichrome', accentColor: '', ribbonFill: 0.45, hasTensionGuide: false, hasSpokeWindows: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Brass Heirloom Spool',
      values: { colorway: 'brass_heirloom', accentColor: '', ribbonFill: 0.95, hasTensionGuide: true, hasSpokeWindows: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Noir Night-Desk Spool',
      values: { colorway: 'noir_bichrome', accentColor: '#00E5FF', ribbonFill: 0.75, hasTensionGuide: true, hasSpokeWindows: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Spoked Brass Spool',
      values: { colorway: 'brass_heirloom', accentColor: '#FF9E2C', ribbonFill: 0.60, hasTensionGuide: false, hasSpokeWindows: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_manual_typewriter',
    'brass_ink_bottle_set',
    'retro_desk_banker_lamp',
    'mechanical_adding_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_steel', 'brass_heirloom', 'noir_bichrome'], 'vintage_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ribbonFill = clamp(options.ribbonFill, 0.45, 0.95, 0.80);
  const hasTensionGuide = options.hasTensionGuide !== undefined ? Boolean(options.hasTensionGuide) : true;
  const hasSpokeWindows = options.hasSpokeWindows !== undefined ? Boolean(options.hasSpokeWindows) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, ribbonFill, hasTensionGuide, hasSpokeWindows, nightMode, scale: scaleVal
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
    vintage_steel:  { metal: '#AEB9C6', darkMetal: '#3E4652', brass: '#D4A24C', base: '#36414B', ribbonTop: '#24272E', ribbonBot: '#B8333A', glow: '#FF9E2C' },
    brass_heirloom: { metal: '#CFA052', darkMetal: '#4C3D2E', brass: '#E6BD68', base: '#4B3626', ribbonTop: '#2B2420', ribbonBot: '#9E3228', glow: '#FF9E2C' },
    noir_bichrome:  { metal: '#4B5360', darkMetal: '#272C34', brass: '#C49A4B', base: '#262A32', ribbonTop: '#1E222A', ribbonBot: '#C93B4B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rFlange = 0.275 * S;
  const rCore = 0.088 * S;
  const rHub = 0.072 * S;
  const rBore = 0.030 * S;
  const rRibbon = (rCore + 0.016 * S) + (rFlange - rCore - 0.036 * S) * ribbonFill;
  const flangeH = 0.026 * S;
  const ribbonH = 0.145 * S;
  const spoolH = flangeH * 2 + ribbonH;
  const hubH = 0.038 * S;
  const footH = 0.022 * S;
  const baseH = 0.044 * S;
  const baseW = rFlange * 2.38;
  const baseD = rFlange * 2.26;
  const baseTopY = hasTensionGuide ? (footH + baseH) : 0;
  const spoolBaseY = hasTensionGuide ? (baseTopY + 0.014 * S) : 0;
  const rRoller = 0.034 * S;
  const rollerX = rFlange + 0.068 * S;
  const rollerZ = 0.085 * S;
  const rRivet = 0.010 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, rFlange, rCore, rHub, rBore, rRibbon, flangeH, ribbonH, spoolH, hubH,
    footH, baseH, baseW, baseD, baseTopY, spoolBaseY, rRoller, rollerX, rollerZ, rRivet,
    hasTensionGuide, hasSpokeWindows, smooth
  });

  const matMetal = makeMat('mat_spool_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.27, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', weathering: 'subtle'
  });
  const matDarkMetal = makeMat('mat_spool_dark_metal', 'secondary_trim', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_spool_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.23, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matBase = makeMat('mat_base_body', 'primary_surface', {
    color: pal.base, roughness: 0.44, metalness: 0.24, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_base_rubber', 'secondary_trim', {
    color: '#25282E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matRibbonTop = makeMat('mat_ribbon_upper', 'cloth_accent', {
    color: pal.ribbonTop, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRibbonBot = makeMat('mat_ribbon_lower', 'cloth_accent', {
    color: pal.ribbonBot, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matIndicator = makeMat('mat_spool_indicator', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_spool_metal) matByName.mat_spool_metal.color.set(p.metal);
    if (matByName.mat_spool_dark_metal) matByName.mat_spool_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_spool_brass) matByName.mat_spool_brass.color.set(p.brass);
    if (matByName.mat_base_body) matByName.mat_base_body.color.set(p.base);
    if (matByName.mat_ribbon_upper) matByName.mat_ribbon_upper.color.set(p.ribbonTop);
    if (matByName.mat_ribbon_lower) matByName.mat_ribbon_lower.color.set(p.ribbonBot);
    if (matByName.mat_spool_indicator) {
      matByName.mat_spool_indicator.color.set(gHex);
      setDayEmissive(matByName.mat_spool_indicator, gHex, 0.16);
      setNightEmissive(matByName.mat_spool_indicator, gHex, 1.45);
    }
  });

  if (L.hasTensionGuide) {
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, { segments: 2, smoothness: L.smooth, taper: 0.96 }));
    const baseMesh = markNamedPart(makeMesh('spool_cradle_base', baseGeo, matBase));
    baseMesh.position.set(0.032 * S, L.footH + L.baseH * 0.5, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.044 * S, L.footH * 0.55], [0.036 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
    ], 14);
    for (const [fx, fz, tag] of [
      [-L.baseW * 0.40 + 0.032 * S,  L.baseD * 0.39, 'fl'],
      [ L.baseW * 0.40 + 0.032 * S,  L.baseD * 0.39, 'fr'],
      [-L.baseW * 0.40 + 0.032 * S, -L.baseD * 0.39, 'bl'],
      [ L.baseW * 0.40 + 0.032 * S, -L.baseD * 0.39, 'br']
    ]) {
      const foot = makeMesh(`cradle_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
    }
    footGeo.dispose();

    const plinthGeo = makeLatheProfile([
      [0, 0], [L.rCore * 1.42, 0], [L.rCore * 1.32, 0.022 * S], [L.rBore * 0.92, 0.024 * S],
      [L.rBore * 0.88, L.spoolH + 0.020 * S], [0, L.spoolH + 0.020 * S]
    ], 20);
    const plinth = markNamedPart(makeMesh('cradle_spindle_post', plinthGeo, matDarkMetal));
    plinth.position.set(0, L.baseTopY - 0.008 * S, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const postBaseX = L.rollerX - 0.015 * S;
    const postBaseZ = -L.rFlange * 0.62;
    const bossGeo = makeLatheProfile([
      [0, 0], [0.046 * S, 0], [0.042 * S, 0.036 * S], [0.032 * S, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const armBoss = markNamedPart(makeMesh('tension_arm_boss', bossGeo, matBrass));
    armBoss.position.set(postBaseX, L.baseTopY - 0.006 * S, postBaseZ);
    animGroup.add(armBoss);
    bossGeo.dispose();

    const rollerMidY = L.spoolBaseY + L.spoolH * 0.50;
    const armStrut = makeStrutBetween(
      'tension_arm_strut',
      [postBaseX, L.baseTopY + 0.028 * S, postBaseZ],
      [L.rollerX, L.baseTopY + 0.028 * S, L.rollerZ],
      [0.018 * S, 0.015 * S],
      matDarkMetal,
      { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(armStrut);

    const rollerPin = makeStrutBetween(
      'tension_roller_pin',
      [L.rollerX, L.baseTopY - 0.006 * S, L.rollerZ],
      [L.rollerX, L.spoolBaseY + L.spoolH + 0.012 * S, L.rollerZ],
      0.012 * S,
      matDarkMetal,
      { embed: 0.008 * S, radialSeg: 12, parent: animGroup }
    );
    markNamedPart(rollerPin);

    const rollerGeo = makeLatheProfile([
      [0, -L.ribbonH * 0.56], [L.rRoller * 1.18, -L.ribbonH * 0.56], [L.rRoller * 1.18, -L.ribbonH * 0.46],
      [L.rRoller, -L.ribbonH * 0.42], [L.rRoller * 0.94, 0], [L.rRoller, L.ribbonH * 0.42],
      [L.rRoller * 1.18, L.ribbonH * 0.46], [L.rRoller * 1.18, L.ribbonH * 0.56], [0, L.ribbonH * 0.56]
    ], 22);
    const rollerMesh = markNamedPart(makeMesh('tension_guide_roller', rollerGeo, matBrass));
    rollerMesh.position.set(L.rollerX, rollerMidY, L.rollerZ);
    animGroup.add(rollerMesh);
    rollerGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [L.rRoller * 0.85, 0], [L.rRoller * 0.78, 0.018 * S], [L.rRoller * 0.52, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const rollerCap = makeMesh('tension_roller_cap', capGeo, matBrass);
    rollerCap.position.set(L.rollerX, L.spoolBaseY + L.spoolH + 0.004 * S, L.rollerZ);
    animGroup.add(rollerCap);
    capGeo.dispose();

    const bezelGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.024 * S, 0.014 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const indBezel = makeMesh('cradle_indicator_bezel', bezelGeo, matBrass);
    indBezel.position.set(-L.baseW * 0.34 + 0.032 * S, L.baseTopY - 0.004 * S, L.baseD * 0.35);
    animGroup.add(indBezel);
    bezelGeo.dispose();

    const indJewel = markNamedPart(makeMesh(
      'cradle_indicator_jewel',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 1))),
      matIndicator,
      false
    ));
    indJewel.position.set(-L.baseW * 0.34 + 0.032 * S, L.baseTopY + 0.016 * S, L.baseD * 0.35);
    animGroup.add(indJewel);

    const matPlaque = makeCanvasDecal('mat_cradle_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#241D16';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F2D388';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('TYPEWRITER RIBBON NO. 10', w * 0.5, h * 0.38, w - 44);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 24px monospace';
      ctx2d.fillText('BICHROME  •  12.7 MM', w * 0.5, h * 0.72, w - 44);
    }, { width: 512, height: 128, roughness: 0.32, metalness: 0.30 });
    mountSurfaceDecal('cradle_front_plaque', baseMesh, matPlaque, [0.26 * S, 0.032 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const spoolPivot = markNamedPart(mountPivotAtLocal('spool_rotor_pivot', animGroup, [0, L.spoolBaseY, 0], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y' }
  }));
  const spoolOffset = makeOffsetGroup(spoolPivot, 'spool_body_offset', { rot: [0, 0, 0] });

  const botFlangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange * 0.94, 0],
    [L.rFlange, L.flangeH * 0.34],
    [L.rFlange, L.flangeH * 0.78],
    [L.rFlange * 0.95, L.flangeH],
    [L.rFlange * 0.89, L.flangeH * 0.76],
    [L.rHub * 1.32, L.flangeH * 0.76],
    [L.rHub * 1.18, L.flangeH * 1.04],
    [0, L.flangeH * 1.04]
  ], 36);
  const botFlange = markNamedPart(makeMesh('spool_flange_bottom', botFlangeGeo, matMetal));
  spoolOffset.add(botFlange);
  botFlangeGeo.dispose();

  const topFlangeY = L.flangeH + L.ribbonH;
  const topFlangeGeo = makeLatheProfile([
    [0, 0],
    [L.rHub * 1.18, 0],
    [L.rHub * 1.32, L.flangeH * 0.24],
    [L.rFlange * 0.89, L.flangeH * 0.24],
    [L.rFlange * 0.95, 0],
    [L.rFlange, L.flangeH * 0.26],
    [L.rFlange, L.flangeH * 0.72],
    [L.rFlange * 0.94, L.flangeH],
    [L.rFlange * 0.88, L.flangeH * 0.88],
    [L.rHub * 1.36, L.flangeH * 0.88],
    [L.rHub * 1.24, L.flangeH * 1.02],
    [0, L.flangeH * 1.02]
  ], 36);
  const topFlange = markNamedPart(makeMesh('spool_flange_top', topFlangeGeo, matMetal));
  topFlange.position.set(0, topFlangeY, 0);
  spoolOffset.add(topFlange);
  topFlangeGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, L.flangeH * 0.5],
    [L.rCore, L.flangeH * 0.5],
    [L.rCore, topFlangeY + L.flangeH * 0.5],
    [0, topFlangeY + L.flangeH * 0.5]
  ], 24);
  const coreMesh = markNamedPart(makeMesh('spool_core_barrel', coreGeo, matDarkMetal));
  spoolOffset.add(coreMesh);
  coreGeo.dispose();

  const ribbonMidY = L.flangeH + L.ribbonH * 0.5;
  const ribBotGeo = makeLatheProfile([
    [0, L.flangeH * 0.72],
    [L.rRibbon * 0.988, L.flangeH * 0.72],
    [L.rRibbon, L.flangeH + L.ribbonH * 0.08],
    [L.rRibbon * 0.994, L.flangeH + L.ribbonH * 0.24],
    [L.rRibbon, L.flangeH + L.ribbonH * 0.40],
    [L.rRibbon * 0.992, ribbonMidY - 0.002 * S],
    [0, ribbonMidY - 0.002 * S]
  ], 32);
  const ribBotMesh = markNamedPart(makeMesh('spool_ribbon_lower', ribBotGeo, matRibbonBot));
  spoolOffset.add(ribBotMesh);
  ribBotGeo.dispose();

  const ribTopGeo = makeLatheProfile([
    [0, ribbonMidY - 0.001 * S],
    [L.rRibbon * 0.996, ribbonMidY + 0.001 * S],
    [L.rRibbon, L.flangeH + L.ribbonH * 0.62],
    [L.rRibbon * 0.994, L.flangeH + L.ribbonH * 0.78],
    [L.rRibbon, L.flangeH + L.ribbonH * 0.92],
    [L.rRibbon * 0.988, topFlangeY + L.flangeH * 0.28],
    [0, topFlangeY + L.flangeH * 0.28]
  ], 32);
  const ribTopMesh = markNamedPart(makeMesh('spool_ribbon_upper', ribTopGeo, matRibbonTop));
  spoolOffset.add(ribTopMesh);
  ribTopGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, 0],
    [L.rHub, 0],
    [L.rHub, L.hubH * 0.72],
    [L.rHub * 0.86, L.hubH],
    [0, L.hubH]
  ], 24);
  const hubMesh = markNamedPart(makeMesh('spool_spindle_hub', hubGeo, matBrass));
  hubMesh.position.set(0, topFlangeY + L.flangeH * 0.78, 0);
  spoolOffset.add(hubMesh);
  hubGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rHub * 1.46, 0], [L.rHub * 1.42, 0.012 * S], [L.rHub * 1.02, 0.014 * S], [0, 0.014 * S]
  ], 24);
  const hubCollar = markNamedPart(makeMesh('spool_hub_collar', collarGeo, matDarkMetal));
  hubCollar.position.set(0, topFlangeY + L.flangeH * 0.84, 0);
  spoolOffset.add(hubCollar);
  collarGeo.dispose();

  const boreGeo = makeLatheProfile([
    [0, 0], [L.rBore, 0], [L.rBore, 0.012 * S], [0, 0.012 * S]
  ], 16);
  const hubBore = markNamedPart(makeMesh('spool_hub_bore', boreGeo, matDarkMetal));
  hubBore.position.set(0, topFlangeY + L.flangeH * 0.78 + L.hubH - 0.005 * S, 0);
  spoolOffset.add(hubBore);
  boreGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, 0.022 * S, 0.003 * S, 1, 2.6));
  for (const [ti, tz] of [[1, L.rBore * 1.18], [2, -L.rBore * 1.18]]) {
    const tooth = makeMesh(`spool_drive_tooth_${ti}`, toothGeo, matMetal);
    tooth.position.set(0, topFlangeY + L.flangeH * 0.78 + L.hubH - 0.002 * S, tz);
    spoolOffset.add(tooth);
  }
  toothGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rx = Math.cos(ang) * (L.rHub * 1.28);
    const rz = Math.sin(ang) * (L.rHub * 1.28);
    const rivet = makeMesh(`spool_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(rx, topFlangeY + L.flangeH * 0.98, rz);
    spoolOffset.add(rivet);
  }
  rivetGeo.dispose();

  const stampBossGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.054 * S, 0.008 * S], [0, 0.008 * S]
  ], 20);
  const stampBoss = markNamedPart(makeMesh('spool_stamp_medallion', stampBossGeo, matBrass));
  stampBoss.position.set(0, topFlangeY + L.flangeH * 0.84, L.rFlange * 0.65);
  spoolOffset.add(stampBoss);
  stampBossGeo.dispose();

  const matStampDecal = makeCanvasDecal('mat_spool_stamp_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B2218';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6BD68';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5DF9E';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL', cx, cy - 36, w * 0.66);
    ctx2d.fillStyle = '#D9434E';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('NO.10', cx, cy + 16, w * 0.60);
    ctx2d.fillStyle = '#E6BD68';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('INK SPOOL', cx, cy + 62, w * 0.58);
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('spool_top_stamp', stampBoss, matStampDecal, [0.092 * S, 0.092 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: spoolOffset
  });

  const indexPip = markNamedPart(makeMesh(
    'spool_index_jewel',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0))),
    matIndicator,
    false
  ));
  indexPip.position.set(0, topFlangeY + L.flangeH * 0.98, -L.rFlange * 0.80);
  spoolOffset.add(indexPip);

  if (L.hasSpokeWindows) {
    const spokeLen = L.rFlange * 0.46;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.011 * S, spokeLen, 0.004 * S, 1, 2.4));
    const eyeletGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.030 * S, 0.007 * S], [0, 0.007 * S]
    ], 16);
    const eyeletRimGeo = new THREE.TorusGeometry(0.031 * S, 0.005 * S, 8, 16);

    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const spoke = makeMesh(`spool_spoke_rib_${i + 1}`, spokeGeo, matMetal);
      spoke.position.set(Math.sin(ang) * (L.rFlange * 0.64), topFlangeY + L.flangeH * 0.89, Math.cos(ang) * (L.rFlange * 0.64));
      spoke.rotation.y = ang;
      spoolOffset.add(spoke);

      const wAng = (i / 6) * Math.PI * 2;
      if (i !== 0) {
        const wx = Math.sin(wAng) * (L.rFlange * 0.65);
        const wz = Math.cos(wAng) * (L.rFlange * 0.65);
        const pocket = makeMesh(`spool_window_pocket_${i + 1}`, eyeletGeo, matDarkMetal);
        pocket.position.set(wx, topFlangeY + L.flangeH * 0.86, wz);
        spoolOffset.add(pocket);

        const rim = makeMesh(`spool_window_rim_${i + 1}`, eyeletRimGeo, matBrass);
        rim.rotation.x = Math.PI / 2;
        rim.position.set(wx, topFlangeY + L.flangeH * 0.91, wz);
        spoolOffset.add(rim);
      }
    }
    spokeGeo.dispose();
    eyeletGeo.dispose();
    eyeletRimGeo.dispose();
  }

  const tailY = ribbonMidY;
  const tailPoints = L.hasTensionGuide
    ? [
        [L.rRibbon * 0.88, tailY, -0.020 * S],
        [L.rRibbon * 1.02, tailY,  0.032 * S],
        [L.rollerX - L.rRoller * 0.45, tailY, L.rollerZ - 0.010 * S],
        [L.rollerX + L.rRoller * 0.78, tailY, L.rollerZ + 0.032 * S],
        [L.rollerX + L.rRoller * 0.35, tailY, L.rollerZ + 0.140 * S]
      ]
    : [
        [L.rRibbon * 0.88, tailY, -0.018 * S],
        [L.rRibbon * 1.04, tailY,  0.048 * S],
        [L.rFlange * 1.08, tailY,  0.112 * S],
        [L.rFlange * 0.98, tailY,  0.195 * S]
      ];
  const rTailThick = 0.0055 * S;
  const tailGeo = makeTaperedTube(tailPoints, rTailThick, 22, 8, {
    profile: 'strap',
    aspect: (L.ribbonH * 0.41) / rTailThick,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const tailMesh = markNamedPart(makeMesh('spool_ribbon_tail', tailGeo, matRibbonTop));
  spoolOffset.add(tailMesh);
  tailGeo.dispose();

  const tailEnd = tailPoints[tailPoints.length - 1];
  const tailPrev = tailPoints[tailPoints.length - 2];
  const tailYaw = Math.atan2(tailEnd[0] - tailPrev[0], tailEnd[2] - tailPrev[2]);

  const eyeletHookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, -0.044 * S], [0.014 * S, -0.044 * S], [0.018 * S, 0.044 * S], [-0.018 * S, 0.044 * S]],
    0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const tailClasp = markNamedPart(makeMesh('spool_tail_clasp', eyeletHookGeo, matBrass));
  tailClasp.position.set(tailEnd[0], tailY, tailEnd[2]);
  tailClasp.rotation.y = tailYaw;
  spoolOffset.add(tailClasp);
  eyeletHookGeo.dispose();

  const eyeletRing = markNamedPart(makeMesh('spool_tail_eyelet', new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 8, 14), matMetal));
  eyeletRing.position.set(
    tailEnd[0] + Math.sin(tailYaw) * 0.012 * S,
    tailY,
    tailEnd[2] + Math.cos(tailYaw) * 0.012 * S
  );
  eyeletRing.rotation.y = tailYaw + Math.PI / 2;
  spoolOffset.add(eyeletRing);

  addSocket('top_stack', spoolOffset, [0, L.spoolH + L.hubH * 0.85, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('port_a', animGroup, [0, L.spoolBaseY, 0], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_spool_body',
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