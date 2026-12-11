// Asset: copper_wire_spool | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Industrial-artisan copper wire spool with corrugated multi-turn windings, helical wrap, tie-rods, and optional payout guide arm.
// Archetype: interactive_prop (#11) | Rig: static_diorama | Align: bottom-only

export const meta = {
  id: 'copper_wire_spool',
  name: 'Copper Wire Spool',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'crafting_material', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['crafting', 'resource', 'copper', 'wire', 'spool', 'workshop', 'industrial', 'electrical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of upper spool flange for stacking additional spools or small workshop tools',
    slot_1: 'Wire payout terminal anchor for connecting cables, electrical leads, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'industrial_steel', 'patina_workshop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoolHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.44,
      max: 0.86,
      step: 0.04
    },
    wireFill: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.45,
      max: 0.96,
      step: 0.05
    },
    hasGuideArm: {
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
      label: 'Artisan Oak Spool',
      values: { colorway: 'artisan_oak', accentColor: '', spoolHeight: 0.62, wireFill: 0.82, hasGuideArm: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Spool',
      values: { colorway: 'patina_workshop', accentColor: '', spoolHeight: 0.44, wireFill: 0.50, hasGuideArm: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Industrial Drum',
      values: { colorway: 'industrial_steel', accentColor: '', spoolHeight: 0.86, wireFill: 0.96, hasGuideArm: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Live Continuity Test',
      values: { colorway: 'industrial_steel', accentColor: '#00E5FF', spoolHeight: 0.66, wireFill: 0.86, hasGuideArm: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Partial-Wind Reel',
      values: { colorway: 'patina_workshop', accentColor: '#FF9E2C', spoolHeight: 0.74, wireFill: 0.60, hasGuideArm: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_wire_cutters',
    'wooden_workbench_vise',
    'soldering_iron_stand',
    'salvage_circuit_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'industrial_steel', 'patina_workshop'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoolHeight = clamp(options.spoolHeight, 0.44, 0.86, 0.62);
  const wireFill = clamp(options.wireFill, 0.45, 0.96, 0.82);
  const hasGuideArm = options.hasGuideArm !== undefined ? Boolean(options.hasGuideArm) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, spoolHeight, wireFill, hasGuideArm, nightMode, scale: scaleVal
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
    artisan_oak:      { flange: '#9C6B3F', flangeDark: '#6E4726', copper: '#D9773E', strand: '#E88E56', iron: '#3A414A', brass: '#D4A24C', rubber: '#2E333B', led: '#00E5FF' },
    industrial_steel: { flange: '#525964', flangeDark: '#3A414A', copper: '#CC6D38', strand: '#E0834A', iron: '#2B3038', brass: '#D8A84E', rubber: '#23272E', led: '#00E5FF' },
    patina_workshop:  { flange: '#7F654A', flangeDark: '#574534', copper: '#C46F44', strand: '#D98658', iron: '#3D4B4A', brass: '#C79B4B', rubber: '#2D3136', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const ledHex = resolveHex(accentColor, pal.led);
  const isSteelFlange = colorway === 'industrial_steel';

  const S = scaleVal;
  const rFlange = 0.285 * S;
  const footH = 0.024 * S;
  const flangeH = 0.056 * S;
  const barrelH = Math.max(0.24 * S, spoolHeight * S - footH - flangeH * 2);
  const totalH = footH + flangeH * 2 + barrelH;
  const botFlangeY = footH;
  const barrelY0 = footH + flangeH;
  const barrelY1 = barrelY0 + barrelH;
  const topFlangeY = barrelY1;
  const rCore = rFlange * 0.36;
  const rWireOuter = rCore + (rFlange * 0.83 - rCore) * wireFill;
  const rWireStrand = 0.0115 * S;
  const rTieCircle = rFlange * 0.90;
  const rHubCap = rFlange * 0.42;
  const hubCapH = 0.022 * S;
  const guideAng = 0.42;
  const rGuidePost = rFlange + 0.048 * S;
  const pulleyY = barrelY0 + barrelH * 0.54;
  const leadTipX = Math.cos(guideAng) * (rGuidePost + 0.055 * S);
  const leadTipY = pulleyY - 0.045 * S;
  const leadTipZ = Math.sin(guideAng) * (rGuidePost + 0.055 * S);

  const L = strictLayout({
    S, rFlange, footH, flangeH, barrelH, totalH,
    botFlangeY, barrelY0, barrelY1, topFlangeY,
    rCore, rWireOuter, rWireStrand, rTieCircle, rHubCap, hubCapH,
    guideAng, rGuidePost, pulleyY, leadTipX, leadTipY, leadTipZ,
    hasGuideArm
  });

  const matFlange = makeMat('mat_spool_flange', isSteelFlange ? 'secondary_trim' : 'wood_natural', {
    color: pal.flange,
    roughness: isSteelFlange ? 0.56 : 0.76,
    metalness: isSteelFlange ? 0.34 : 0.03,
    hdrMetalness: isSteelFlange ? 0.62 : 0.04,
    microTexture: true,
    microKind: isSteelFlange ? 'panel_lines' : 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matFlangeDark = makeMat('mat_spool_flange_dark', 'wood_natural', {
    color: pal.flangeDark,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matCopper = makeMat('mat_copper_wire', 'primary_surface', {
    color: pal.copper,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal',
    aoAxis: 'radial_y'
  });
  const matStrand = makeMat('mat_copper_strand', 'secondary_trim', {
    color: pal.strand,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rubber_grommet', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matLed = makeMat('mat_led_core', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_spool_flange) matByName.mat_spool_flange.color.set(p.flange);
    if (matByName.mat_spool_flange_dark) matByName.mat_spool_flange_dark.color.set(p.flangeDark);
    if (matByName.mat_copper_wire) matByName.mat_copper_wire.color.set(p.copper);
    if (matByName.mat_copper_strand) matByName.mat_copper_strand.color.set(p.strand);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_rubber_grommet) matByName.mat_rubber_grommet.color.set(p.rubber);
    if (matByName.mat_led_core) {
      matByName.mat_led_core.color.set(lHex);
      setDayEmissive(matByName.mat_led_core, lHex, 0.22);
      setNightEmissive(matByName.mat_led_core, lHex, 1.40);
    }
  });

  const segMain = lodSeg(28, 16);
  const segSmall = lodSeg(14, 8);

  const flangeProfile = [
    [0, 0],
    [L.rFlange - 0.016 * S, 0],
    [L.rFlange - 0.004 * S, 0.008 * S],
    [L.rFlange, 0.018 * S],
    [L.rFlange, L.flangeH - 0.018 * S],
    [L.rFlange - 0.004 * S, L.flangeH - 0.008 * S],
    [L.rFlange - 0.016 * S, L.flangeH],
    [L.rHubCap + 0.014 * S, L.flangeH],
    [L.rHubCap + 0.006 * S, L.flangeH - 0.007 * S],
    [0, L.flangeH - 0.007 * S]
  ];
  const flangeGeo = makeLatheProfile(flangeProfile, segMain, null, 42);

  const botFlange = markNamedPart(makeMesh('spool_flange_bot', flangeGeo, matFlange));
  botFlange.position.set(0, L.botFlangeY, 0);
  animGroup.add(botFlange);

  const topFlange = markNamedPart(makeMesh('spool_flange_top', flangeGeo, matFlange));
  topFlange.position.set(0, L.topFlangeY, 0);
  animGroup.add(topFlange);
  flangeGeo.dispose();

  const rimBandProfile = [
    [0, 0],
    [L.rFlange + 0.005 * S, 0],
    [L.rFlange + 0.007 * S, 0.004 * S],
    [L.rFlange + 0.007 * S, L.flangeH * 0.44],
    [L.rFlange + 0.005 * S, L.flangeH * 0.48],
    [0, L.flangeH * 0.48]
  ];
  const rimBandGeo = makeLatheProfile(rimBandProfile, segMain, null, 38);
  const botRimBand = makeMesh('spool_rim_band_bot', rimBandGeo, matBrass);
  botRimBand.position.set(0, L.botFlangeY + L.flangeH * 0.26, 0);
  animGroup.add(botRimBand);

  const topRimBand = makeMesh('spool_rim_band_top', rimBandGeo, matBrass);
  topRimBand.position.set(0, L.topFlangeY + L.flangeH * 0.26, 0);
  animGroup.add(topRimBand);
  rimBandGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.010 * S, 0.072 * S, 0.012 * S, 1, 2.5));
  for (let fi = 0; fi < 4; fi++) {
    const ang = fi * Math.PI * 0.5 + Math.PI * 0.25;
    const rFoot = L.rFlange * 0.72;
    const foot = makeMesh(`spool_foot_${fi + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * rFoot, (L.footH + 0.010 * S) * 0.5, Math.sin(ang) * rFoot);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const coreProfile = [
    [0, -0.012 * S],
    [L.rCore, -0.012 * S],
    [L.rCore, L.barrelH + 0.012 * S],
    [0, L.barrelH + 0.012 * S]
  ];
  const coreGeo = makeLatheProfile(coreProfile, segSmall, null, 40);
  const coreMesh = markNamedPart(makeMesh('spool_arbor_core', coreGeo, matFlangeDark));
  coreMesh.position.set(0, L.barrelY0, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const coilRows = Math.max(8, Math.round(L.barrelH / (0.026 * S)));
  const wirePackPts = [[0, -0.005 * S], [L.rWireOuter - 0.006 * S, -0.005 * S]];
  const stepPerRow = 3;
  const totalSteps = coilRows * stepPerRow;
  for (let i = 0; i <= totalSteps; i++) {
    const t = i / totalSteps;
    const y = -0.004 * S + t * (L.barrelH + 0.008 * S);
    const wave = Math.sin(t * coilRows * Math.PI * 2);
    const endTaper = Math.sin(Math.min(1, Math.max(0, t)) * Math.PI);
    const crown = 0.005 * S * Math.pow(endTaper, 0.45);
    const rAtY = L.rWireOuter - 0.004 * S + crown + wave * 0.0045 * S;
    wirePackPts.push([rAtY, y]);
  }
  wirePackPts.push([L.rWireOuter - 0.006 * S, L.barrelH + 0.005 * S], [0, L.barrelH + 0.005 * S]);
  const wirePackGeo = makeLatheProfile(wirePackPts, segMain, null, 32);
  const wirePackMesh = markNamedPart(makeMesh('spool_copper_pack', wirePackGeo, matCopper));
  wirePackMesh.position.set(0, L.barrelY0, 0);
  animGroup.add(wirePackMesh);
  wirePackGeo.dispose();

  const helixTurns = Math.max(6, Math.round(L.barrelH / (0.036 * S)));
  const helixGeo = wrapRibbonOnSurface(
    (_y, t) => L.rWireOuter + 0.002 * S + 0.004 * S * Math.sin(t * Math.PI),
    L.barrelY0 + 0.014 * S,
    L.barrelY1 - 0.014 * S,
    {
      turns: helixTurns,
      samples: lodSeg(helixTurns * 14, 48),
      thickness: L.rWireStrand * 0.95,
      width: L.rWireStrand * 1.15,
      embed: 0.003 * S,
      startDeg: 18,
      profile: 'round'
    }
  );
  const helixMesh = markNamedPart(makeMesh('spool_copper_helix', helixGeo, matStrand));
  animGroup.add(helixMesh);
  helixGeo.dispose();

  const hubCapProfile = [
    [0, -0.010 * S],
    [L.rHubCap, -0.010 * S],
    [L.rHubCap, L.hubCapH - 0.006 * S],
    [L.rHubCap - 0.007 * S, L.hubCapH],
    [0, L.hubCapH]
  ];
  const hubCapGeo = makeLatheProfile(hubCapProfile, segMain, null, 36);
  const topHubCap = markNamedPart(makeMesh('spool_hub_cap_top', hubCapGeo, matIron));
  topHubCap.position.set(0, L.topFlangeY + L.flangeH - 0.006 * S, 0);
  animGroup.add(topHubCap);

  const botHubCollar = makeMesh('spool_hub_collar_bot', hubCapGeo, matIron);
  botHubCollar.rotation.x = Math.PI;
  botHubCollar.position.set(0, L.botFlangeY + 0.008 * S, 0);
  animGroup.add(botHubCollar);
  hubCapGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_spool_label_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 16, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D9773E';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1C2026';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PURE CU 99.9%', cx, cy - 88, w * 0.64);

    ctx2d.fillStyle = '#E88E56';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.fillText('AWG-12 · 250M', cx, cy + 90, w * 0.64);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.22 });

  const decalDiam = (L.rHubCap - 0.008 * S) * 1.80;
  mountSurfaceDecal('spool_top_spec_decal', topHubCap, matSpecDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.016 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.018 * S, 6);
  const nutGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.014 * S, 6);

  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
    const tx = Math.cos(ang) * L.rTieCircle;
    const tz = Math.sin(ang) * L.rTieCircle;

    const tieRod = makeStrutBetween(
      `spool_tie_rod_${i + 1}`,
      [tx, L.botFlangeY + L.flangeH * 0.5, tz],
      [tx, L.topFlangeY + L.flangeH * 0.5, tz],
      [0.009 * S, 0.009 * S],
      matIron,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(tieRod);

    const rPlate = L.rFlange * 0.72;
    const plate = makeMesh(`spool_top_plate_${i + 1}`, plateGeo, matIron);
    plate.position.set(Math.cos(ang) * rPlate, L.topFlangeY + L.flangeH + 0.004 * S, Math.sin(ang) * rPlate);
    plate.rotation.y = -ang;
    animGroup.add(plate);

    const topBolt = makeMesh(`spool_top_bolt_${i + 1}`, boltGeo, matBrass);
    topBolt.position.set(tx, L.topFlangeY + L.flangeH + 0.008 * S, tz);
    animGroup.add(topBolt);

    const botNut = makeMesh(`spool_bot_nut_${i + 1}`, nutGeo, matBrass);
    botNut.position.set(tx, L.botFlangeY - 0.004 * S, tz);
    animGroup.add(botNut);
  }
  plateGeo.dispose();
  boltGeo.dispose();
  nutGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const frontBadge = markNamedPart(makeMesh('spool_front_badge', badgeGeo, matBrass));
  frontBadge.position.set(0, L.botFlangeY + L.flangeH * 0.5, L.rFlange + 0.004 * S);
  animGroup.add(frontBadge);
  badgeGeo.dispose();

  const statusJewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const statusJewel = markNamedPart(makeMesh('spool_status_jewel', statusJewelGeo, matLed, false));
  statusJewel.position.set(0, L.botFlangeY + L.flangeH * 0.5, L.rFlange + 0.015 * S);
  animGroup.add(statusJewel);
  statusJewelGeo.dispose();

  let slot1Pos = [0, L.barrelY0 + L.barrelH * 0.5, L.rWireOuter + 0.018 * S];
  let slot1Rot = [0, 0, 0];

  if (L.hasGuideArm) {
    const gx = Math.cos(L.guideAng) * L.rGuidePost;
    const gz = Math.sin(L.guideAng) * L.rGuidePost;
    const ix = Math.cos(L.guideAng) * (L.rFlange - 0.016 * S);
    const iz = Math.sin(L.guideAng) * (L.rFlange - 0.016 * S);

    makeStrutBetween(
      'guide_bracket_top',
      [ix, L.topFlangeY + L.flangeH * 0.5, iz],
      [gx, L.topFlangeY + L.flangeH * 0.5, gz],
      [0.014 * S, 0.012 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'guide_bracket_bot',
      [ix, L.botFlangeY + L.flangeH * 0.5, iz],
      [gx, L.botFlangeY + L.flangeH * 0.5, gz],
      [0.014 * S, 0.012 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    const guidePost = markNamedPart(makeStrutBetween(
      'guide_post',
      [gx, L.botFlangeY + L.flangeH * 0.5, gz],
      [gx, L.topFlangeY + L.flangeH * 0.5, gz],
      [0.013 * S, 0.013 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    ));
    void guidePost;

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.064 * S, 0.044 * S, 0.008 * S, 1, 2.6));
    const guideYoke = markNamedPart(makeMesh('guide_yoke', yokeGeo, matIron));
    guideYoke.position.set(gx, L.pulleyY, gz);
    guideYoke.rotation.y = -L.guideAng;
    animGroup.add(guideYoke);
    yokeGeo.dispose();

    const rPulley = 0.028 * S;
    const pulleyProfile = [
      [0, -0.014 * S],
      [rPulley, -0.014 * S],
      [rPulley, -0.009 * S],
      [rPulley * 0.68, -0.003 * S],
      [rPulley * 0.68, 0.003 * S],
      [rPulley, 0.009 * S],
      [rPulley, 0.014 * S],
      [0, 0.014 * S]
    ];
    const pulleyGeo = makeLatheProfile(pulleyProfile, segSmall, null, 34);
    const guidePulley = markNamedPart(makeMesh('guide_pulley', pulleyGeo, matBrass));
    guidePulley.position.set(gx + Math.cos(L.guideAng) * 0.020 * S, L.pulleyY, gz + Math.sin(L.guideAng) * 0.020 * S);
    guidePulley.rotation.z = Math.PI * 0.5;
    guidePulley.rotation.y = -L.guideAng;
    animGroup.add(guidePulley);
    pulleyGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.032 * S, 0.007 * S, 1, 2.6));
    const guideClamp = makeMesh('guide_clamp_body', clampGeo, matRubber);
    guideClamp.position.set(gx, L.pulleyY + 0.056 * S, gz);
    guideClamp.rotation.y = -L.guideAng;
    animGroup.add(guideClamp);
    clampGeo.dispose();

    const guideLedGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    const guideLed = markNamedPart(makeMesh('guide_led_jewel', guideLedGeo, matLed, false));
    guideLed.position.set(gx + Math.cos(L.guideAng) * 0.022 * S, L.pulleyY + 0.056 * S, gz + Math.sin(L.guideAng) * 0.022 * S);
    animGroup.add(guideLed);
    guideLedGeo.dispose();

    const startAng = L.guideAng - 0.35;
    const p0 = [Math.cos(startAng) * (L.rWireOuter - 0.006 * S), L.pulleyY + 0.028 * S, Math.sin(startAng) * (L.rWireOuter - 0.006 * S)];
    const p1 = [Math.cos(L.guideAng - 0.10) * (L.rWireOuter + 0.028 * S), L.pulleyY + 0.014 * S, Math.sin(L.guideAng - 0.10) * (L.rWireOuter + 0.028 * S)];
    const p2 = [gx + Math.cos(L.guideAng) * 0.026 * S, L.pulleyY, gz + Math.sin(L.guideAng) * 0.026 * S];
    const p3 = [gx + Math.cos(L.guideAng + 0.08) * 0.056 * S, L.pulleyY - 0.026 * S, gz + Math.sin(L.guideAng + 0.08) * 0.056 * S];
    const p4 = [L.leadTipX, L.leadTipY, L.leadTipZ];
    const leadGeo = makeTaperedTube([p0, p1, p2, p3, p4], L.rWireStrand * 0.92, lodSeg(18, 10), 8, { profile: 'round' });
    const leadMesh = markNamedPart(makeMesh('copper_lead_tail', leadGeo, matStrand));
    animGroup.add(leadMesh);
    leadGeo.dispose();

    const ferruleGeo = new THREE.CylinderGeometry(0.015 * S, 0.013 * S, 0.036 * S, 10);
    const ferrule = markNamedPart(makeMesh('copper_lead_ferrule', ferruleGeo, matBrass));
    ferrule.position.set(L.leadTipX, L.leadTipY, L.leadTipZ);
    ferrule.rotation.set(0.45, -L.guideAng, 0.65);
    animGroup.add(ferrule);
    ferruleGeo.dispose();

    slot1Pos = [L.leadTipX, L.leadTipY, L.leadTipZ];
    slot1Rot = [0, -L.guideAng, 0];
  }

  addSocket('top_stack', animGroup, [0, L.totalH + L.hubCapH - 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, slot1Pos, slot1Rot, {
    accepts: ['pipe_port', 'vfx_status']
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