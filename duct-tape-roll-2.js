// Asset: duct_tape_roll | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'duct_tape_roll',
  name: 'Roll of Duct Tape',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['duct_tape', 'tape', 'crafting', 'resource', 'workshop', 'repair', 'survival', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center rim for stacking additional tape rolls or small workshop props',
    pickup_center: 'Center grip anchor for inventory pickup or workbench tray placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_silver',
      options: ['classic_silver', 'hazard_amber', 'tactical_olive', 'cobalt_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tapeThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.35,
      max: 1.0,
      step: 0.05
    },
    rollWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasPeelTabAndCutter: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Heavy-Duty Silver Roll',
      values: { colorway: 'classic_silver', accentColor: '', tapeThickness: 0.78, rollWidth: 1.0, hasPeelTabAndCutter: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Nearly-Used Pocket Roll',
      values: { colorway: 'tactical_olive', accentColor: '', tapeThickness: 0.35, rollWidth: 0.75, hasPeelTabAndCutter: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Jumbo Industrial Roll',
      values: { colorway: 'hazard_amber', accentColor: '', tapeThickness: 1.0, rollWidth: 1.35, hasPeelTabAndCutter: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glow-Stripe Emergency Roll',
      values: { colorway: 'cobalt_pro', accentColor: '#00E5FF', tapeThickness: 0.85, rollWidth: 1.05, hasPeelTabAndCutter: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sealed Fresh Workshop Roll',
      values: { colorway: 'classic_silver', accentColor: '#FF9E2C', tapeThickness: 0.92, rollWidth: 1.15, hasPeelTabAndCutter: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'workshop_tool_box',
    'brass_gear_cluster',
    'copper_wire_spool',
    'industrial_oil_can'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
    makeLatheProfile, makeRoundedBox, makeLoftSurface, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_silver', 'hazard_amber', 'tactical_olive', 'cobalt_pro'], 'classic_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tapeThickness = clamp(options.tapeThickness, 0.35, 1.0, 0.78);
  const rollWidth = clamp(options.rollWidth, 0.75, 1.35, 1.0);
  const hasPeelTabAndCutter = options.hasPeelTabAndCutter !== undefined ? Boolean(options.hasPeelTabAndCutter) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, tapeThickness, rollWidth, hasPeelTabAndCutter, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_silver: { tape: '#B5BEC8', adhesive: '#DDD7C9', core: '#A87C50', coreDark: '#7C5634', label: '#C93B4B', metal: '#9CA8B6', brass: '#D4A24C', glow: '#FF9E2C' },
    hazard_amber:   { tape: '#E59A24', adhesive: '#E4DEC9', core: '#9E7147', coreDark: '#704D2E', label: '#2E333B', metal: '#8894A2', brass: '#E0B24C', glow: '#FFB830' },
    tactical_olive: { tape: '#4C5E46', adhesive: '#CFC9B8', core: '#8E6743', coreDark: '#64472B', label: '#D4A24C', metal: '#4A525C', brass: '#C89B45', glow: '#56E39F' },
    cobalt_pro:     { tape: '#2D66C4', adhesive: '#E0DDD2', core: '#A47950', coreDark: '#785434', label: '#FFF6E5', metal: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rCoreInner = 0.092 * S;
  const coreWall = 0.015 * S;
  const rCoreOuter = rCoreInner + coreWall;
  const tapeBand = (0.024 + 0.072 * tapeThickness) * S;
  const rOuter = rCoreOuter + tapeBand;
  const rollH = 0.155 * rollWidth * S;
  const coreH = rollH + 0.008 * S;
  const tapeYBot = 0.004 * S;
  const tapeYTop = tapeYBot + rollH;
  const peelAng = 0.56;
  const cutterAng = -0.68;

  const L = strictLayout({
    S, rCoreInner, coreWall, rCoreOuter, tapeBand, rOuter,
    rollH, coreH, tapeYBot, tapeYTop, peelAng, cutterAng,
    hasPeelTabAndCutter
  });

  const matTape = makeMat('mat_tape_outer', 'primary_surface', {
    color: pal.tape,
    roughness: 0.34,
    metalness: colorway === 'classic_silver' ? 0.16 : 0.06,
    clearcoat: 0.26,
    clearcoatRoughness: 0.28,
    microKind: 'carbon_weave',
    normalScale: 0.55,
    weathering: roleProfile.weatheringPreset
  });
  const matAdhesive = makeMat('mat_tape_adhesive', 'secondary_trim', {
    color: pal.adhesive,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'rubber',
    normalScale: 0.35
  });
  const matCore = makeMat('mat_cardboard_core', 'wood_natural', {
    color: pal.core,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cork',
    normalScale: 0.45
  });
  const matCoreDark = makeMat('mat_cardboard_dark', 'wood_natural', {
    color: pal.coreDark,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'wood',
    normalScale: 0.35
  });
  const matCoreLabel = makeMat('mat_core_label', 'cloth_accent', {
    color: pal.label,
    roughness: 0.62,
    metalness: 0.02,
    microKind: 'cloth',
    normalScale: 0.25
  });
  const matCutterMetal = makeMat('mat_cutter_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matAccentGlow = makeMat('mat_accent_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.25 : 0.10,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_silver;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tape_outer) {
      matByName.mat_tape_outer.color.set(p.tape);
      setBasePbr(matByName.mat_tape_outer, { metalness: applied.colorway === 'classic_silver' ? 0.16 : 0.06 });
    }
    if (matByName.mat_tape_adhesive) matByName.mat_tape_adhesive.color.set(p.adhesive);
    if (matByName.mat_cardboard_core) matByName.mat_cardboard_core.color.set(p.core);
    if (matByName.mat_cardboard_dark) matByName.mat_cardboard_dark.color.set(p.coreDark);
    if (matByName.mat_core_label) matByName.mat_core_label.color.set(p.label);
    if (matByName.mat_cutter_metal) matByName.mat_cutter_metal.color.set(p.metal);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_accent_glow) {
      matByName.mat_accent_glow.color.set(gHex);
      setDayEmissive(matByName.mat_accent_glow, gHex, 0.10);
      setNightEmissive(matByName.mat_accent_glow, gHex, 1.25);
    }
  });

  const segMain = lodSeg(32, 18);
  const segRing = lodSeg(26, 16);

  // 1. Primary: Kraft Cardboard Core (hollow watertight cylinder sitting flat on y = 0)
  const coreCham = 0.0028 * S;
  const coreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCoreInner + coreCham, 0],
    [L.rCoreOuter - coreCham, 0],
    [L.rCoreOuter + 0.002 * S, coreCham],
    [L.rCoreOuter + 0.002 * S, L.coreH - coreCham],
    [L.rCoreOuter - coreCham, L.coreH],
    [L.rCoreInner + coreCham, L.coreH],
    [L.rCoreInner, L.coreH - coreCham],
    [L.rCoreInner, coreCham],
    [L.rCoreInner + coreCham, 0]
  ], segMain, null, 38), 0.06);
  const coreMesh = markNamedPart(makeMesh('tape_cardboard_core', coreGeo, matCore));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 2. Primary: Wound Duct Tape Roll Body (beveled crown + reinforced scrim)
  const tCham = 0.0045 * S;
  const midY = (L.tapeYBot + L.tapeYTop) * 0.5;
  const tapeBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCoreOuter, L.tapeYBot],
    [L.rOuter - tCham, L.tapeYBot],
    [L.rOuter, L.tapeYBot + tCham],
    [L.rOuter + 0.0018 * S, midY],
    [L.rOuter, L.tapeYTop - tCham],
    [L.rOuter - tCham, L.tapeYTop],
    [L.rCoreOuter, L.tapeYTop],
    [L.rCoreOuter, L.tapeYBot]
  ], segMain, null, 35), 0.08);
  const tapeBodyMesh = markNamedPart(makeMesh('tape_roll_body', tapeBodyGeo, matTape));
  animGroup.add(tapeBodyMesh);
  tapeBodyGeo.dispose();

  // 3. Secondary: Concentric Wound Adhesive Layer Rings (top & bottom faces)
  const makeConcentricRing = (rCenter, halfW, yLow, yHigh) => makeLatheProfile([
    [rCenter - halfW, yLow],
    [rCenter + halfW, yLow],
    [rCenter + halfW * 0.72, yHigh],
    [rCenter - halfW * 0.72, yHigh],
    [rCenter - halfW, yLow]
  ], segRing, null, 40);

  for (let i = 0; i < 3; i++) {
    const frac = (i + 1) / 4;
    const rRing = L.rCoreOuter + L.tapeBand * frac;
    const hw = Math.min(0.0036 * S, L.tapeBand * 0.075);
    const ringTopGeo = makeConcentricRing(rRing, hw, L.tapeYTop - 0.002 * S, L.tapeYTop + 0.0028 * S);
    animGroup.add(makeMesh(`tape_layer_ring_top_${i + 1}`, ringTopGeo, matAdhesive));
    ringTopGeo.dispose();
  }
  for (let i = 0; i < 2; i++) {
    const frac = (i + 1) / 3;
    const rRing = L.rCoreOuter + L.tapeBand * frac;
    const hw = Math.min(0.0036 * S, L.tapeBand * 0.075);
    const ringBotGeo = makeConcentricRing(rRing, hw, 0.0015 * S, L.tapeYBot + 0.002 * S);
    animGroup.add(makeMesh(`tape_layer_ring_bot_${i + 1}`, ringBotGeo, matAdhesive));
    ringBotGeo.dispose();
  }

  // 4. Secondary: Inner Core Printed Label Band & Spiral Paper Seams
  const innerLabelGeo = makeLatheProfile([
    [L.rCoreInner - 0.0018 * S, L.coreH * 0.30],
    [L.rCoreInner + 0.0025 * S, L.coreH * 0.30],
    [L.rCoreInner + 0.0025 * S, L.coreH * 0.70],
    [L.rCoreInner - 0.0018 * S, L.coreH * 0.70],
    [L.rCoreInner - 0.0018 * S, L.coreH * 0.30]
  ], segRing, null, 45);
  animGroup.add(markNamedPart(makeMesh('core_inner_label_band', innerLabelGeo, matCoreLabel)));
  innerLabelGeo.dispose();

  for (let sIdx = 0; sIdx < 2; sIdx++) {
    const spiralPts = [];
    const baseAng = sIdx * Math.PI;
    const steps = 14;
    for (let k = 0; k <= steps; k++) {
      const u = k / steps;
      const a = baseAng + u * Math.PI * 1.15;
      const y = 0.008 * S + u * (L.coreH - 0.016 * S);
      spiralPts.push([Math.sin(a) * (L.rCoreInner + 0.0012 * S), y, Math.cos(a) * (L.rCoreInner + 0.0012 * S)]);
    }
    const seamGeo = makeTaperedTube(spiralPts, 0.0026 * S, 14, 6, { profile: 'round' });
    animGroup.add(makeMesh(`core_spiral_seam_${sIdx + 1}`, seamGeo, matCoreDark));
    seamGeo.dispose();
  }

  // 5. Secondary: 4 Inner Cardboard Reinforcement Ribs
  const ribGeo = makeRoundedBox(0.007 * S, L.coreH * 0.84, 0.009 * S, 0.0025 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const rib = makeMesh(`core_rib_${i + 1}`, ribGeo, matCoreDark);
    rib.position.set(Math.sin(a) * (L.rCoreInner + 0.0015 * S), L.coreH * 0.5, Math.cos(a) * (L.rCoreInner + 0.0015 * S));
    rib.rotation.y = a;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 6. Secondary: Localized Photoluminescent Safety Stripes (<= 10% accent budget)
  const stripeH = 0.0075 * S;
  for (const [sName, yBase] of [
    ['tape_glow_stripe_top', L.tapeYTop - 0.022 * S],
    ['tape_glow_stripe_bot', L.tapeYBot + 0.014 * S]
  ]) {
    const stripeGeo = makeLatheProfile([
      [L.rOuter - 0.002 * S, yBase],
      [L.rOuter + 0.0026 * S, yBase + 0.001 * S],
      [L.rOuter + 0.0026 * S, yBase + stripeH - 0.001 * S],
      [L.rOuter - 0.002 * S, yBase + stripeH],
      [L.rOuter - 0.002 * S, yBase]
    ], segMain, null, 38);
    animGroup.add(makeMesh(sName, stripeGeo, matAccentGlow, false));
    stripeGeo.dispose();
  }

  // 7. Secondary: Outer Tape Ply Seam Ridge
  const seamRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, L.rollH * 0.94, 0.0075 * S, 0.0025 * S, 1, 2.5));
  const seamRidge = makeMesh('tape_outer_seam_ridge', seamRidgeGeo, matTape);
  seamRidge.position.set(Math.sin(L.peelAng) * (L.rOuter + 0.0012 * S), midY, Math.cos(L.peelAng) * (L.rOuter + 0.0012 * S));
  seamRidge.rotation.y = L.peelAng;
  animGroup.add(seamRidge);
  seamRidgeGeo.dispose();

  // 8. Tertiary: Industrial Back Spec Stencil & Side Quality Seal Decals
  const matSpecDecal = makeCanvasDecal('mat_tape_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E59A24';
    ctx2d.fillRect(0, 0, w, 16);
    ctx2d.fillRect(0, h - 16, w, 16);
    ctx2d.fillStyle = '#232830';
    for (let x = -16; x < w + 16; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 12, 0);
      ctx2d.lineTo(x + 4, 16);
      ctx2d.lineTo(x - 8, 16);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALL-WEATHER TAPE', w * 0.5, h * 0.40, w - 28);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('50MM x 50M · GRADE A', w * 0.5, h * 0.68, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('tape_spec_decal_back', tapeBodyMesh, matSpecDecal, [0.13 * S, Math.min(0.072 * S, L.rollH * 0.56)], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matSealDecal = makeCanvasDecal('mat_tape_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
    ctx2d.fillStyle = '#1F242C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO', cx, cy - 12, w * 0.65);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('MIL-SPEC', cx, cy + 16, w * 0.68);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.36, metalness: 0.15 });

  const sealDia = Math.min(0.068 * S, L.rollH * 0.52);
  mountSurfaceDecal('tape_spec_decal_side', tapeBodyMesh, matSealDecal, [sealDia, sealDia], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 9. Structure Toggle: Peeled-Back Tape Leader + Clip-On Serrated Metal Cutter
  if (L.hasPeelTabAndCutter) {
    const sinA = Math.sin(L.peelAng);
    const cosA = Math.cos(L.peelAng);
    const peelLen = 0.092 * S;
    const peelPts = [];
    const peelAdhPts = [];
    const halfH = L.rollH * 0.465;
    const halfT = 0.0022 * S;

    for (let k = 0; k <= 5; k++) {
      const u = k / 5;
      const distT = u * peelLen;
      const liftR = -0.003 * S + (u * u) * 0.026 * S;
      const px = (L.rOuter + liftR) * sinA + distT * cosA;
      const pz = (L.rOuter + liftR) * cosA - distT * sinA;
      peelPts.push([px, midY, pz]);
      peelAdhPts.push([
        (L.rOuter + liftR - 0.0022 * S) * sinA + distT * cosA,
        midY,
        (L.rOuter + liftR - 0.0022 * S) * cosA - distT * sinA
      ]);
    }

    const rectProfile = [
      [-halfH, -halfT],
      [halfH, -halfT],
      [halfH, halfT],
      [-halfH, halfT]
    ];
    const stations = [
      { t: 0.0, profile: rectProfile, scaleX: 1.0, scaleY: 1.0 },
      { t: 0.5, profile: rectProfile, scaleX: 0.99, scaleY: 1.0 },
      { t: 1.0, profile: rectProfile, scaleX: 0.96, scaleY: 0.95 }
    ];
    const peelGeo = makeLoftSurface(peelPts, stations, {
      tubularSeg: 12, radialSeg: 4, normalHint: [0, 1, 0], smoothCapNormals: false
    });
    animGroup.add(markNamedPart(makeMesh('tape_peel_strip', peelGeo, matTape)));
    peelGeo.dispose();

    const adhProfile = [
      [-halfH * 0.94, -halfT * 0.55],
      [halfH * 0.94, -halfT * 0.55],
      [halfH * 0.94, halfT * 0.55],
      [-halfH * 0.94, halfT * 0.55]
    ];
    const peelAdhGeo = makeLoftSurface(peelAdhPts, [
      { t: 0.0, profile: adhProfile, scaleX: 1.0, scaleY: 1.0 },
      { t: 1.0, profile: adhProfile, scaleX: 0.96, scaleY: 1.0 }
    ], { tubularSeg: 10, radialSeg: 4, normalHint: [0, 1, 0], smoothCapNormals: false });
    animGroup.add(makeMesh('tape_peel_adhesive_back', peelAdhGeo, matAdhesive));
    peelAdhGeo.dispose();

    // Folded dog-ear pull corner at the tip of the peeled tape
    const tipPt = peelPts[peelPts.length - 1];
    const dogearGeo = makeBeveledExtrude([
      [0, 0], [0.024 * S, 0], [0, -0.026 * S]
    ], 0.005 * S, 0.0012 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 });
    const dogear = makeMesh('tape_peel_dogear', dogearGeo, matAdhesive);
    dogear.position.set(tipPt[0] - cosA * 0.018 * S + sinA * 0.003 * S, midY + halfH * 0.88, tipPt[2] + sinA * 0.018 * S + cosA * 0.003 * S);
    dogear.rotation.set(0.18, L.peelAng + 0.35, -0.22);
    animGroup.add(dogear);
    dogearGeo.dispose();

    // Clip-On Serrated Metal Dispenser/Cutter Assembly
    const cutterGroup = makeGroup('tape_cutter_assembly');
    cutterGroup.rotation.y = L.cutterAng;
    animGroup.add(cutterGroup);

    const saddleH = L.rollH * 0.72;
    const saddleY = L.tapeYTop - saddleH * 0.5 + 0.004 * S;
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, saddleH, 0.014 * S, 0.004 * S, 2, 2.5));
    const saddle = markNamedPart(makeMesh('cutter_saddle_body', saddleGeo, matCutterMetal));
    saddle.position.set(0, saddleY, L.rOuter + 0.005 * S);
    cutterGroup.add(saddle);
    saddleGeo.dispose();

    const bridgeSpan = (L.rOuter - L.rCoreInner) + 0.024 * S;
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, bridgeSpan, 0.004 * S, 2, 2.5));
    const bridge = makeMesh('cutter_top_bridge', bridgeGeo, matCutterMetal);
    bridge.position.set(0, L.coreH + 0.005 * S, (L.rOuter + L.rCoreInner) * 0.5);
    cutterGroup.add(bridge);
    bridgeGeo.dispose();

    const innerClipH = L.coreH * 0.56;
    const innerClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, innerClipH, 0.012 * S, 0.0035 * S, 2, 2.5));
    const innerClip = makeMesh('cutter_inner_clip', innerClipGeo, matCutterMetal);
    innerClip.position.set(0, L.coreH - innerClipH * 0.5 + 0.002 * S, L.rCoreInner - 0.003 * S);
    cutterGroup.add(innerClip);
    innerClipGeo.dispose();

    const bladeH = saddleH * 0.90;
    const bladeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, bladeH, 0.020 * S, 0.003 * S, 1, 2.8));
    const bladeBar = markNamedPart(makeMesh('cutter_blade_bar', bladeBarGeo, matCutterMetal));
    bladeBar.position.set(0.032 * S, saddleY, L.rOuter + 0.010 * S);
    cutterGroup.add(bladeBar);
    bladeBarGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
      [0, -0.006 * S], [0.011 * S, 0], [0, 0.006 * S]
    ], 0.005 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 })));
    for (let t = 0; t < 5; t++) {
      const ty = saddleY - bladeH * 0.36 + (t / 4) * (bladeH * 0.72);
      const tooth = makeMesh(`cutter_tooth_${t + 1}`, toothGeo, matCutterMetal);
      tooth.position.set(0.037 * S, ty, L.rOuter + 0.015 * S);
      cutterGroup.add(tooth);
    }
    toothGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [rIdx, ry] of [[1, saddleY + saddleH * 0.28], [2, saddleY - saddleH * 0.28]]) {
      const rivet = makeMesh(`cutter_rivet_${rIdx}`, rivetGeo, matBrass);
      rivet.position.set(-0.012 * S, ry, L.rOuter + 0.012 * S);
      cutterGroup.add(rivet);
    }
    rivetGeo.dispose();

    const pipGeo = makeRoundedBox(0.014 * S, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.5);
    const pip = makeMesh('cutter_accent_pip', pipGeo, matAccentGlow, false);
    pip.position.set(0, L.coreH + 0.012 * S, L.rOuter - 0.012 * S);
    cutterGroup.add(pip);
    pipGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.coreH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pickup_center', animGroup, [0, L.coreH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_duct_tape_roll',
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