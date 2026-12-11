// Asset: paracord_rope_spool | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Style: vinyl_chibi cozy_artisan_wood
// Flanged camp paracord spool with helical 550 cord wrap, loose tail, cutter & brass carabiner

export const meta = {
  id: 'paracord_rope_spool',
  name: 'Paracord Rope Spool',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'camping_supply', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'paracord', 'rope', 'spool', 'survival', 'craft', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of spool cap for stacking small camp gear or lantern hooks',
    slot_1: 'Center pickup anchor for attaching to a pack or workbench slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_olive',
      options: ['ranger_olive', 'rescue_orange', 'alpine_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoolHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.03
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.45,
      max: 0.95,
      step: 0.10
    },
    hasCarabinerAndCutter: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Olive Spool',
      values: { colorway: 'ranger_olive', accentColor: '', spoolHeight: 0.34, fillRatio: 0.78, hasCarabinerAndCutter: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Reel',
      values: { colorway: 'rescue_orange', accentColor: '', spoolHeight: 0.26, fillRatio: 0.45, hasCarabinerAndCutter: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Bulk Spool',
      values: { colorway: 'alpine_cobalt', accentColor: '', spoolHeight: 0.44, fillRatio: 0.95, hasCarabinerAndCutter: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Rescue Spool',
      values: { colorway: 'rescue_orange', accentColor: '#00E5FF', spoolHeight: 0.35, fillRatio: 0.85, hasCarabinerAndCutter: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Half-Used Bare Spool',
      values: { colorway: 'alpine_cobalt', accentColor: '#FF9E2C', spoolHeight: 0.38, fillRatio: 0.55, hasCarabinerAndCutter: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_lantern_brass',
    'folding_camp_knife',
    'canvas_tent_pack',
    'camp_firepit_stones'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, wrapRibbonOnSurface,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_olive', 'rescue_orange', 'alpine_cobalt'], 'ranger_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoolHeight = clamp(options.spoolHeight, 0.26, 0.44, 0.34);
  const fillRatio = clamp(options.fillRatio, 0.45, 0.95, 0.78);
  const hasCarabinerAndCutter = options.hasCarabinerAndCutter !== undefined ? Boolean(options.hasCarabinerAndCutter) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spoolHeight, fillRatio, hasCarabinerAndCutter, nightMode, scale: S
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
    ranger_olive:  { cord: '#3B8C5A', tracer: '#E2C285', flange: '#9C6B3F', trim: '#3A414A', metal: '#D4A24C', strap: '#5A3A22', glow: '#FF9E2C' },
    rescue_orange: { cord: '#E05A2B', tracer: '#FFF6E5', flange: '#4A525E', trim: '#2E333B', metal: '#B8C4D0', strap: '#3A414A', glow: '#00E5FF' },
    alpine_cobalt: { cord: '#2F6FD6', tracer: '#EEF5FB', flange: '#8B5A32', trim: '#46505C', metal: '#D4A24C', strap: '#5A3A22', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const spoolH = spoolHeight * S;
  const flangeT = 0.036 * S;
  const rFlange = 0.195 * S;
  const rCore = 0.072 * S;
  const rCord = 0.0115 * S;
  const rCordOuter = rCore + (rFlange - rCore - 0.022 * S) * fillRatio;
  const rLabelCap = rFlange * 0.48;
  const labelCapH = 0.012 * S;
  const rBushing = 0.034 * S;

  const L = strictLayout({
    S,
    spoolH,
    flangeT,
    rFlange,
    rCore,
    rCord,
    rCordOuter,
    rLabelCap,
    labelCapH,
    rBushing,
    hasCarabinerAndCutter
  });

  const matCord = makeMat('mat_paracord_main', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'woven_basket',
    weathering: roleProfile.weatheringPreset
  });
  const matTracer = makeMat('mat_paracord_tracer', 'cloth_accent', {
    color: pal.tracer,
    roughness: 0.68,
    metalness: 0.04,
    microKind: 'cloth_fold'
  });
  const matFlange = makeMat('mat_spool_flange', 'wood_natural', {
    color: pal.flange,
    roughness: 0.72,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_spool_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.54,
    metalness: 0.06,
    microKind: 'rubber'
  });
  const matStrap = makeMat('mat_spool_strap', 'secondary_trim', {
    color: pal.strap,
    roughness: 0.70,
    metalness: 0.04,
    microKind: 'leather'
  });
  const matMetal = makeMat('mat_spool_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_cutter_steel', 'metal_hardware', {
    color: '#C8D2DC',
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_cord_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_paracord_main) matByName.mat_paracord_main.color.set(p.cord);
    if (matByName.mat_paracord_tracer) matByName.mat_paracord_tracer.color.set(p.tracer);
    if (matByName.mat_spool_flange) matByName.mat_spool_flange.color.set(p.flange);
    if (matByName.mat_spool_trim) matByName.mat_spool_trim.color.set(p.trim);
    if (matByName.mat_spool_strap) matByName.mat_spool_strap.color.set(p.strap);
    if (matByName.mat_spool_metal) matByName.mat_spool_metal.color.set(p.metal);
    if (matByName.mat_cord_glow) {
      matByName.mat_cord_glow.color.set(g);
      setDayEmissive(matByName.mat_cord_glow, g, 0.14);
      setNightEmissive(matByName.mat_cord_glow, g, 1.35);
    }
  });

  // 1. Primary Spool Flanges & Core Barrel
  const coreGeo = makeLatheProfile([
    [0, L.flangeT * 0.5],
    [L.rCore, L.flangeT * 0.5],
    [L.rCore, L.spoolH - L.flangeT * 0.5],
    [0, L.spoolH - L.flangeT * 0.5]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('spool_core_barrel', coreGeo, matFlange)));
  coreGeo.dispose();

  const botFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange - 0.012 * S, 0],
    [L.rFlange, 0.008 * S],
    [L.rFlange, L.flangeT - 0.008 * S],
    [L.rFlange - 0.012 * S, L.flangeT],
    [L.rCore + 0.008 * S, L.flangeT],
    [0, L.flangeT]
  ], 24));
  const botFlangeMesh = markNamedPart(makeMesh('spool_flange_bottom', botFlangeGeo, matFlange));
  animGroup.add(botFlangeMesh);
  botFlangeGeo.dispose();

  const topFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.spoolH - L.flangeT],
    [L.rFlange - 0.012 * S, L.spoolH - L.flangeT],
    [L.rFlange, L.spoolH - L.flangeT + 0.008 * S],
    [L.rFlange, L.spoolH - 0.008 * S],
    [L.rFlange - 0.012 * S, L.spoolH],
    [0, L.spoolH]
  ], 24));
  const topFlangeMesh = markNamedPart(makeMesh('spool_flange_top', topFlangeGeo, matFlange));
  animGroup.add(topFlangeMesh);
  topFlangeGeo.dispose();

  const bumperGeoBot = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFlange - 0.006 * S, 0.005 * S],
    [L.rFlange + 0.008 * S, 0.009 * S],
    [L.rFlange + 0.008 * S, L.flangeT - 0.009 * S],
    [L.rFlange - 0.006 * S, L.flangeT - 0.005 * S]
  ], 24));
  animGroup.add(makeMesh('spool_bumper_bot', bumperGeoBot, matTrim));
  bumperGeoBot.dispose();

  const bumperGeoTop = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFlange - 0.006 * S, L.spoolH - L.flangeT + 0.005 * S],
    [L.rFlange + 0.008 * S, L.spoolH - L.flangeT + 0.009 * S],
    [L.rFlange + 0.008 * S, L.spoolH - 0.009 * S],
    [L.rFlange - 0.006 * S, L.spoolH - 0.005 * S]
  ], 24));
  animGroup.add(makeMesh('spool_bumper_top', bumperGeoTop, matTrim));
  bumperGeoTop.dispose();

  // Raised center label cap on top flange (clean flat face for circular spec decal)
  const labelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.spoolH - 0.004 * S],
    [L.rLabelCap + 0.006 * S, L.spoolH - 0.004 * S],
    [L.rLabelCap, L.spoolH + L.labelCapH],
    [0, L.spoolH + L.labelCapH]
  ], 20));
  const labelCapMesh = markNamedPart(makeMesh('spool_top_label_cap', labelCapGeo, matTrim));
  animGroup.add(labelCapMesh);
  labelCapGeo.dispose();

  const bushingTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.spoolH + L.labelCapH - 0.002 * S],
    [L.rBushing, L.spoolH + L.labelCapH - 0.002 * S],
    [L.rBushing * 0.88, L.spoolH + L.labelCapH + 0.008 * S],
    [0, L.spoolH + L.labelCapH + 0.008 * S]
  ], 14));
  animGroup.add(makeMesh('spool_spindle_bushing_top', bushingTopGeo, matMetal));
  bushingTopGeo.dispose();

  // Circular 550 Paracord Spec Label Decal mounted on top label cap
  const matLabelDecal = makeCanvasDecal('mat_spool_label_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('550 PARACORD', cx, cy - 42, w * 0.66);

    ctx2d.fillStyle = '#6E4726';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('7-STRAND · 100 FT', cx, cy + 54, w * 0.64);
  }, { width: 256, height: 256, roughness: 0.46, metalness: 0.05, clipCircle: true });

  mountSurfaceDecal('spool_top_label_decal', labelCapMesh, matLabelDecal, [L.rLabelCap * 1.78, L.rLabelCap * 1.78], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Radial reinforcement ribs & brass rivets on top flange (detailing top-down & back-3/4 views)
  const ribLen = (L.rFlange - L.rLabelCap - 0.026 * S);
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribLen, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  const rRibMid = L.rLabelCap + 0.012 * S + ribLen * 0.5;
  const rRivetRing = L.rFlange - 0.024 * S;

  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const rib = makeMesh(`spool_flange_rib_${i + 1}`, ribGeo, matFlange);
    rib.position.set(Math.cos(ang) * rRibMid, L.spoolH + 0.003 * S, Math.sin(ang) * rRibMid);
    rib.rotation.y = -ang;
    animGroup.add(rib);

    const rAng = i * Math.PI * 0.5;
    const rivet = makeMesh(`spool_flange_rivet_${i + 1}`, rivetGeo, matMetal);
    rivet.position.set(Math.cos(rAng) * rRivetRing, L.spoolH + 0.003 * S, Math.sin(rAng) * rRivetRing);
    animGroup.add(rivet);
  }
  ribGeo.dispose();
  rivetGeo.dispose();

  // 2. Coiled Paracord Core & Helical Wrap
  const cordY0 = L.flangeT + L.rCord * 0.85;
  const cordY1 = L.spoolH - L.flangeT - L.rCord * 0.85;
  const windPts = [[0, L.flangeT - 0.004 * S], [L.rCordOuter - 0.006 * S, L.flangeT - 0.004 * S]];
  const grooveCount = 7;
  for (let k = 0; k <= grooveCount; k++) {
    const t = k / grooveCount;
    const y = cordY0 + (cordY1 - cordY0) * t;
    const crown = Math.sin(t * Math.PI) * 0.008 * S;
    const ripple = (k % 2 === 0 ? 0.0035 : -0.0035) * S;
    windPts.push([L.rCordOuter - 0.005 * S + crown + ripple, y]);
  }
  windPts.push([L.rCordOuter - 0.006 * S, L.spoolH - L.flangeT + 0.004 * S]);
  windPts.push([0, L.spoolH - L.flangeT + 0.004 * S]);

  const windCoreGeo = makeLatheProfile(windPts, 20);
  animGroup.add(markNamedPart(makeMesh('paracord_wind_core', windCoreGeo, matCord)));
  windCoreGeo.dispose();

  const evalCordR = (_y, t) => L.rCordOuter + Math.sin(t * Math.PI) * 0.008 * S;
  const coilTurns = Math.round(7 + fillRatio * 4);
  const coilGeo = wrapRibbonOnSurface(evalCordR, cordY0, cordY1, {
    turns: coilTurns,
    samples: 72,
    width: L.rCord * 2.15,
    thickness: L.rCord * 1.95,
    embed: 0.004 * S,
    startDeg: 15,
    profile: 'round'
  });
  animGroup.add(markNamedPart(makeMesh('paracord_helical_coil', coilGeo, matCord)));
  coilGeo.dispose();

  const tracerGeo = wrapRibbonOnSurface(
    (_y, t) => L.rCordOuter + Math.sin(t * Math.PI) * 0.008 * S + L.rCord * 0.65,
    cordY0 + 0.012 * S,
    cordY1 - 0.012 * S,
    {
      turns: 2.5,
      samples: 44,
      width: 0.0075 * S,
      thickness: 0.0065 * S,
      embed: 0.002 * S,
      startDeg: 75,
      profile: 'round'
    }
  );
  animGroup.add(makeMesh('paracord_tracer_strand', tracerGeo, matTracer));
  tracerGeo.dispose();

  // 3. Asymmetric Loose Paracord Tail + Stopper Knot + Brass Aglet (resting flush at y >= 0)
  const tailYFloor = L.rCord + 0.001 * S;
  const tailPts = [
    [-L.rCordOuter * 0.72, cordY0 + L.rCord * 1.8, L.rCordOuter * 0.66],
    [-L.rFlange * 0.96, L.flangeT + 0.018 * S, L.rFlange * 0.76],
    [-L.rFlange * 0.78, tailYFloor + 0.008 * S, L.rFlange + 0.048 * S],
    [-0.042 * S, tailYFloor, L.rFlange + 0.095 * S],
    [0.036 * S, tailYFloor, L.rFlange + 0.088 * S],
    [0.088 * S, tailYFloor, L.rFlange + 0.068 * S]
  ];
  const tailGeo = makeTaperedTube(tailPts, L.rCord * 0.96, 22, 8, { profile: 'round', capEnds: true });
  animGroup.add(markNamedPart(makeMesh('paracord_tail_lead', tailGeo, matCord)));
  tailGeo.dispose();

  const knotGeo = makeSmoothBlob(L.rCord * 1.48, {
    wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, seed: 19
  });
  const knotMesh = makeMesh('paracord_stopper_knot', knotGeo, matCord);
  knotMesh.position.set(0.052 * S, L.rCord * 1.12, L.rFlange + 0.082 * S);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const agletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCord * 1.08, 0],
    [L.rCord * 0.92, 0.032 * S],
    [0, 0.036 * S]
  ], 10));
  const agletMesh = makeMesh('paracord_aglet_cap', agletGeo, matMetal);
  agletMesh.position.set(0.078 * S, tailYFloor, L.rFlange + 0.072 * S);
  agletMesh.rotation.set(0, 0.36, -Math.PI * 0.5);
  animGroup.add(agletMesh);
  agletGeo.dispose();

  // 4. Leather Keeper Strap on Back-Left Quadrant (enriches back-3/4 silhouette)
  const kAng = Math.PI * 1.28;
  const kCos = Math.cos(kAng);
  const kSin = Math.sin(kAng);
  const rStrap = L.rCordOuter + L.rCord * 1.05;
  const strapPts = [
    [kCos * (L.rFlange * 0.68), L.flangeT * 0.55, kSin * (L.rFlange * 0.68)],
    [kCos * (L.rFlange + 0.012 * S), L.flangeT * 0.65, kSin * (L.rFlange + 0.012 * S)],
    [kCos * (rStrap + 0.010 * S), L.spoolH * 0.5, kSin * (rStrap + 0.010 * S)],
    [kCos * (L.rFlange + 0.012 * S), L.spoolH - L.flangeT * 0.65, kSin * (L.rFlange + 0.012 * S)],
    [kCos * (L.rFlange * 0.68), L.spoolH - L.flangeT * 0.55, kSin * (L.rFlange * 0.68)]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.013 * S, 16, 6, { profile: 'strap', aspect: 2.2 });
  animGroup.add(markNamedPart(makeMesh('paracord_keeper_band', strapGeo, matStrap)));
  strapGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.038 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const buckleMesh = makeMesh('paracord_keeper_buckle', buckleGeo, matMetal);
  buckleMesh.position.set(kCos * (rStrap + 0.014 * S), L.spoolH * 0.52, kSin * (rStrap + 0.014 * S));
  buckleMesh.rotation.y = -kAng + Math.PI * 0.5;
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  // 5. Conditional Structure: Top Brass Carabiner, Side Cord-Cutter & Luminous Cord-Lock Bead
  if (hasCarabinerAndCutter) {
    // Side Cord-Cutter Housing + Steel Blade on Right-Front Top Flange
    const cutX = L.rFlange * 0.88;
    const cutZ = L.rFlange * 0.34;
    const cutY = L.spoolH - L.flangeT * 0.42;

    const cutterBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.046 * S, 0.008 * S, 1, 2.6));
    const cutterBody = markNamedPart(makeMesh('cutter_housing', cutterBodyGeo, matTrim));
    cutterBody.position.set(cutX, cutY, cutZ);
    cutterBody.rotation.y = -0.36;
    animGroup.add(cutterBody);
    cutterBodyGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.018 * S, -0.012 * S],
      [0.022 * S, -0.012 * S],
      [0.014 * S, 0.016 * S],
      [-0.014 * S, 0.008 * S]
    ], 0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }));
    const bladeMesh = makeMesh('cutter_blade', bladeGeo, matSteel);
    bladeMesh.position.set(cutX + 0.016 * S, cutY + 0.004 * S, cutZ + 0.006 * S);
    bladeMesh.rotation.y = -0.36;
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const screwGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.012 * S, 8);
    for (const [si, sxOff, szOff] of [[1, -0.012, -0.012], [2, -0.012, 0.012]]) {
      const screw = makeMesh(`cutter_screw_${si}`, screwGeo, matMetal);
      screw.position.set(cutX + sxOff * S, cutY + 0.022 * S, cutZ + szOff * S);
      animGroup.add(screw);
    }
    screwGeo.dispose();

    // Rear-Top Brass Shackle + Outdoor D-Carabiner Clip
    const lugZ = -L.rFlange * 0.74;
    const shacklePts = [
      [-0.022 * S, L.spoolH - 0.010 * S, lugZ],
      [-0.022 * S, L.spoolH + 0.026 * S, lugZ],
      [0, L.spoolH + 0.036 * S, lugZ],
      [0.022 * S, L.spoolH + 0.026 * S, lugZ],
      [0.022 * S, L.spoolH - 0.010 * S, lugZ]
    ];
    const shackleGeo = makeTaperedTube(shacklePts, 0.0085 * S, 14, 8, { profile: 'round' });
    animGroup.add(makeMesh('carabiner_shackle', shackleGeo, matMetal));
    shackleGeo.dispose();

    const carBaseY = L.spoolH + 0.024 * S;
    const carPts = [
      [-0.016 * S, carBaseY, lugZ + 0.002 * S],
      [-0.038 * S, carBaseY + 0.028 * S, lugZ - 0.012 * S],
      [-0.044 * S, carBaseY + 0.088 * S, lugZ - 0.034 * S],
      [-0.014 * S, carBaseY + 0.116 * S, lugZ - 0.044 * S],
      [0.024 * S, carBaseY + 0.112 * S, lugZ - 0.040 * S],
      [0.036 * S, carBaseY + 0.084 * S, lugZ - 0.028 * S],
      [0.030 * S, carBaseY + 0.024 * S, lugZ - 0.008 * S],
      [0.012 * S, carBaseY + 0.002 * S, lugZ + 0.002 * S]
    ];
    const carGeo = makeTaperedTube(carPts, 0.0095 * S, 24, 8, { profile: 'round', closed: true });
    animGroup.add(markNamedPart(makeMesh('carabiner_body', carGeo, matMetal)));
    carGeo.dispose();

    const gateGeo = makeTaperedTube([
      [0.035 * S, carBaseY + 0.082 * S, lugZ - 0.027 * S],
      [0.030 * S, carBaseY + 0.026 * S, lugZ - 0.009 * S]
    ], 0.0075 * S, 6, 8, { profile: 'round' });
    animGroup.add(makeMesh('carabiner_gate', gateGeo, matSteel));
    gateGeo.dispose();

    const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.015 * S],
      [0.013 * S, -0.015 * S],
      [0.014 * S, 0],
      [0.013 * S, 0.015 * S],
      [0, 0.015 * S]
    ], 12));
    const sleeveMesh = makeMesh('carabiner_lock_sleeve', sleeveGeo, matTrim);
    sleeveMesh.position.set(0.0325 * S, carBaseY + 0.054 * S, lugZ - 0.018 * S);
    sleeveMesh.rotation.set(0.32, 0, -0.08);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    // Luminous Night-Finder Cord-Lock Toggle Bead threaded onto loose tail
    const toggleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.016 * S],
      [0.016 * S, -0.016 * S],
      [0.020 * S, 0],
      [0.016 * S, 0.016 * S],
      [0, 0.016 * S]
    ], 14));
    const toggleMesh = markNamedPart(makeMesh('cord_glow_toggle', toggleGeo, matGlow, false));
    toggleMesh.position.set(-0.042 * S, tailYFloor + 0.008 * S, L.rFlange + 0.095 * S);
    toggleMesh.rotation.set(0, 0.14, -Math.PI * 0.5);
    animGroup.add(toggleMesh);
    toggleGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.spoolH + L.labelCapH + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.spoolH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_spool_main',
    type: 'capsule',
    axis: 'y',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}