// Asset: giant_wooden_ruler | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Oversized stylized drafting ruler with beveled brass measuring edge, graduation decals,
// end ferrules, hanging ring, and optional sliding brass vernier caliper with night reticle.

export const meta = {
  id: 'giant_wooden_ruler',
  name: 'Giant Wooden Ruler',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'walkable_plank', 'interactive_slider', 'customizable_colorway'],
  sceneTags: ['minigame', 'ruler', 'stationery', 'giant', 'wood', 'desk', 'obstacle', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Center top deck of the giant ruler for stacking desk props or collectibles',
    slot_1: 'Left deck station for placing erasers, coins, or miniature props',
    slot_2: 'Right deck station for placing erasers, coins, or miniature props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_maple',
      options: ['classic_maple', 'vintage_walnut', 'classroom_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rulerLength: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.80,
      max: 3.20,
      step: 0.10
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    },
    hasBrassCaliper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cursorPos: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: -0.75,
      max: 0.75,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Maple Ruler',
      values: { colorway: 'classic_maple', accentColor: '', rulerLength: 2.40, scale: 1.0, hasBrassCaliper: true, cursorPos: 0.15, nightMode: false }
    },
    compact_min: {
      label: 'Compact Birch Desk Ruler',
      values: { colorway: 'classroom_birch', accentColor: '', rulerLength: 1.80, scale: 0.75, hasBrassCaliper: false, cursorPos: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Master Architect Scale',
      values: { colorway: 'vintage_walnut', accentColor: '', rulerLength: 3.20, scale: 1.3, hasBrassCaliper: true, cursorPos: -0.45, nightMode: false }
    },
    night_or_state: {
      label: 'Illuminated Drafting Scale',
      values: { colorway: 'vintage_walnut', accentColor: '#00E5FF', rulerLength: 2.50, scale: 1.0, hasBrassCaliper: true, cursorPos: 0.40, nightMode: true }
    },
    alt_silhouette: {
      label: 'Bare Schoolyard Plank Ruler',
      values: { colorway: 'classic_maple', accentColor: '#C93B4B', rulerLength: 2.80, scale: 1.05, hasBrassCaliper: false, cursorPos: 0.0, nightMode: false }
    }
  },
  relatedAssets: [
    'giant_wooden_pencil',
    'chunky_pink_eraser_block',
    'oversized_brass_compass',
    'giant_binder_clip_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_maple', 'vintage_walnut', 'classroom_birch'], 'classic_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rulerLength = clamp(options.rulerLength, 1.80, 3.20, 2.40);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);
  const hasBrassCaliper = options.hasBrassCaliper !== undefined ? Boolean(options.hasBrassCaliper) : true;
  const cursorPos = clamp(options.cursorPos, -0.75, 0.75, 0.15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rulerLength, scale: scaleVal, hasBrassCaliper, cursorPos, nightMode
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
    classic_maple:   { wood: '#D4A05E', trim: '#7A4C28', brass: '#D4A24C', rubber: '#383E47', leather: '#6B4226', accent: '#C93B4B', glow: '#FF9E2C', ink: '#3B2312' },
    vintage_walnut:  { wood: '#845431', trim: '#4F311B', brass: '#C49544', rubber: '#2F343D', leather: '#52321C', accent: '#3B8C5A', glow: '#00E5FF', ink: '#FFF4DC' },
    classroom_birch: { wood: '#E5C694', trim: '#A36B3A', brass: '#B8C4D0', rubber: '#3E4552', leather: '#7C4F2B', accent: '#2F6FD6', glow: '#FF9E2C', ink: '#2E1E12' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_maple;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const len = rulerLength * S;
  const halfLen = len * 0.5;
  const depth = 0.56 * S;
  const halfD = depth * 0.5;
  const thick = 0.145 * S;
  const frontEdgeH = 0.058 * S;
  const bevelRun = 0.135 * S;
  const footH = 0.026 * S;
  const capW = 0.125 * S;
  const innerLen = len - capW * 2.0;
  const slideRange = Math.max(0.25 * S, innerLen * 0.34);
  const cursorOffsetX = cursorPos * slideRange;
  const bevelAngle = Math.atan2(thick - frontEdgeH, bevelRun);

  const L = strictLayout({
    S, len, halfLen, depth, halfD, thick, frontEdgeH, bevelRun, footH,
    capW, innerLen, slideRange, cursorOffsetX, bevelAngle
  });

  const matWood = makeMat('mat_ruler_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_ruler_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.66, metalness: 0.04, microKind: 'wood'
  });
  const matBrass = makeMat('mat_ruler_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_ruler_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matLeather = makeMat('mat_ruler_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
  });
  const matAccent = makeMat('mat_ruler_accent', 'primary_surface', {
    color: accentHex, roughness: 0.44, metalness: 0.08
  });
  const matGlass = makeMat('mat_ruler_glass', 'glass_clear', {
    color: '#AEE3FA', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_ruler_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_maple;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ruler_wood) matByName.mat_ruler_wood.color.set(p.wood);
    if (matByName.mat_ruler_trim) matByName.mat_ruler_trim.color.set(p.trim);
    if (matByName.mat_ruler_brass) matByName.mat_ruler_brass.color.set(p.brass);
    if (matByName.mat_ruler_rubber) matByName.mat_ruler_rubber.color.set(p.rubber);
    if (matByName.mat_ruler_leather) matByName.mat_ruler_leather.color.set(p.leather);
    if (matByName.mat_ruler_accent) matByName.mat_ruler_accent.color.set(aHex);
    if (matByName.mat_ruler_glow) {
      matByName.mat_ruler_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ruler_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_ruler_glow, gHex, 1.4);
    }
  });

  // ---- Primary: Sculpted Trapezoidal Beveled Wooden Ruler Body ----
  const bodyProfile = [
    [-L.halfD, 0],
    [L.halfD, 0],
    [L.halfD, L.frontEdgeH],
    [L.halfD - L.bevelRun, L.thick],
    [-L.halfD, L.thick]
  ];
  const bodyGeo = makeBeveledExtrude(bodyProfile, L.len - L.capW * 0.4, 0.010 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  const bodyMesh = markNamedPart(makeMesh('ruler_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.footH, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // ---- Primary/Secondary: Inlaid Brass Measuring Edge & Rear Dark Spine Rail ----
  const brassEdgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerLen + 0.03 * S, L.frontEdgeH * 0.68, 0.028 * S, 0.006 * S, 2, 2.5));
  const brassEdge = markNamedPart(makeMesh('ruler_brass_edge', brassEdgeGeo, matBrass));
  brassEdge.position.set(0, L.footH + L.frontEdgeH * 0.56, L.halfD + 0.008 * S);
  animGroup.add(brassEdge);
  brassEdgeGeo.dispose();

  const spineInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerLen + 0.02 * S, 0.044 * S, 0.024 * S, 0.006 * S, 2, 2.4));
  const spineInlay = markNamedPart(makeMesh('ruler_spine_inlay', spineInlayGeo, matTrim));
  spineInlay.position.set(0, L.footH + L.thick - 0.032 * S, -L.halfD - 0.007 * S);
  animGroup.add(spineInlay);
  spineInlayGeo.dispose();

  const gripRailGeo = makeRoundedBox(L.innerLen * 0.72, 0.014 * S, 0.032 * S, 0.005 * S, 2, 2.4);
  const gripRail = makeMesh('ruler_grip_rail', gripRailGeo, matTrim);
  gripRail.position.set(0, L.footH + L.thick + 0.005 * S, -L.halfD + 0.068 * S);
  animGroup.add(gripRail);
  gripRailGeo.dispose();

  // ---- Secondary: Heavy Brass End-Cap Ferrules + Zero-End Hook Stop ----
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.thick + 0.020 * S, L.depth + 0.022 * S, 0.014 * S, 2, 2.5));
  const endCapL = markNamedPart(makeMesh('ruler_endcap_l', endCapGeo, matBrass));
  endCapL.position.set(-L.halfLen + L.capW * 0.5, L.footH + L.thick * 0.5, 0);
  animGroup.add(endCapL);

  const endCapR = markNamedPart(makeMesh('ruler_endcap_r', endCapGeo, matBrass));
  endCapR.position.set(L.halfLen - L.capW * 0.5, L.footH + L.thick * 0.5, 0);
  animGroup.add(endCapR);
  endCapGeo.dispose();

  // Zero-end brass hook-stop lip & localized night indicator gem on +X cap (functional asymmetry)
  const hookStopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.thick * 0.62, L.depth * 0.58, 0.008 * S, 2, 2.4));
  const hookStop = markNamedPart(makeMesh('ruler_zero_hook', hookStopGeo, matBrass));
  hookStop.position.set(L.halfLen + 0.012 * S, L.footH + L.thick * 0.55, 0.02 * S);
  animGroup.add(hookStop);
  hookStopGeo.dispose();

  const zeroGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const zeroGem = markNamedPart(makeMesh('ruler_zero_indicator', zeroGemGeo, matGlow, false));
  zeroGem.position.set(L.halfLen - L.capW * 0.5, L.footH + L.thick + 0.018 * S, L.halfD * 0.42);
  animGroup.add(zeroGem);
  zeroGemGeo.dispose();

  // ---- Secondary: 4 Underside Anti-Slip Rubber Desk Feet (Grounded at y = 0) ----
  const footGeo = makeRoundedBox(0.18 * S, L.footH + 0.010 * S, 0.14 * S, 0.008 * S, 1, 2.5);
  for (const [fxIdx, fx] of [[-L.halfLen + 0.24 * S], [L.halfLen - 0.24 * S]].entries()) {
    for (const [fzIdx, fz] of [[-L.halfD + 0.11 * S], [L.halfD - 0.11 * S]].entries()) {
      const foot = makeMesh(`ruler_foot_${fxIdx}_${fzIdx}`, footGeo, matRubber);
      foot.position.set(fx[0], (L.footH + 0.010 * S) * 0.5, fz[0]);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // ---- Secondary: -X Hanging Grommet, Boss, Brass Ring & Leather Lanyard ----
  const rGrommet = 0.056 * S;
  const grommetGeo = new THREE.TorusGeometry(rGrommet, 0.016 * S, 8, 18);
  const grommetTop = markNamedPart(makeMesh('ruler_grommet_top', grommetGeo, matBrass));
  grommetTop.rotation.x = Math.PI * 0.5;
  grommetTop.position.set(-L.halfLen + L.capW + 0.11 * S, L.footH + L.thick + 0.006 * S, -0.02 * S);
  animGroup.add(grommetTop);

  const grommetCoreGeo = new THREE.CylinderGeometry(rGrommet * 0.72, rGrommet * 0.72, 0.018 * S, 14);
  const grommetCore = makeMesh('ruler_grommet_hole', grommetCoreGeo, matRubber);
  grommetCore.position.set(-L.halfLen + L.capW + 0.11 * S, L.footH + L.thick + 0.002 * S, -0.02 * S);
  animGroup.add(grommetCore);
  grommetGeo.dispose();
  grommetCoreGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.058 * S, 0.072 * S, 0.010 * S, 2, 2.4));
  const hangBoss = makeMesh('ruler_hang_boss', bossGeo, matBrass);
  hangBoss.position.set(-L.halfLen - 0.014 * S, L.footH + L.thick * 0.52, -0.02 * S);
  animGroup.add(hangBoss);
  bossGeo.dispose();

  const rRing = 0.078 * S;
  const hangRingGeo = new THREE.TorusGeometry(rRing, 0.016 * S, 8, 20);
  const hangRing = markNamedPart(makeMesh('ruler_hang_ring', hangRingGeo, matBrass));
  hangRing.rotation.x = Math.PI * 0.5;
  hangRing.position.set(-L.halfLen - rRing - 0.012 * S, L.footH + L.thick * 0.52, -0.02 * S);
  animGroup.add(hangRing);
  hangRingGeo.dispose();

  const lanyardPts = [
    [-L.halfLen - rRing * 1.85, L.footH + L.thick * 0.54, -0.02 * S],
    [-L.halfLen - rRing * 2.35, L.footH + L.thick * 0.44, 0.03 * S],
    [-L.halfLen - rRing * 2.75, L.footH + L.thick * 0.28, 0.06 * S],
    [-L.halfLen - rRing * 2.35, L.footH + L.thick * 0.34, -0.06 * S],
    [-L.halfLen - rRing * 1.85, L.footH + L.thick * 0.48, -0.02 * S]
  ];
  const lanyardGeo = makeTaperedTube(lanyardPts, 0.015 * S, 16, 8, { profile: 'strap', aspect: 1.5, closed: false });
  const lanyard = markNamedPart(makeMesh('ruler_leather_lanyard', lanyardGeo, matLeather));
  animGroup.add(lanyard);
  lanyardGeo.dispose();

  // ---- Tertiary: Domed Brass Rivets, Edge Fasteners & 3D Bevel Index Ticks ----
  const rRivet = 0.016 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const capXs = [-L.halfLen + L.capW * 0.5, L.halfLen - L.capW * 0.5];
  const capZs = [-L.halfD * 0.58, L.halfD * 0.58];
  let rvIdx = 0;
  for (const cx of capXs) {
    for (const cz of capZs) {
      const rvTop = makeMesh(`ruler_rivet_top_${rvIdx}`, rivetGeo, matBrass);
      rvTop.position.set(cx, L.footH + L.thick + 0.011 * S, cz);
      animGroup.add(rvTop);

      const rvBack = makeMesh(`ruler_rivet_back_${rvIdx}`, rivetGeo, matBrass);
      rvBack.position.set(cx, L.footH + L.thick * 0.52, -L.halfD - 0.012 * S);
      animGroup.add(rvBack);
      rvIdx += 1;
    }
  }

  const screwGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let si = 0; si < 4; si++) {
    const sx = -L.innerLen * 0.36 + (L.innerLen * 0.72) * (si / 3);
    const screw = makeMesh(`ruler_edge_pin_${si}`, screwGeo, matTrim);
    screw.position.set(sx, L.footH + L.frontEdgeH * 0.56, L.halfD + 0.022 * S);
    animGroup.add(screw);
  }
  rivetGeo.dispose();
  screwGeo.dispose();

  // 3D physical brass graduation ticks embedded along the sloped front bevel (+Z)
  const tickCount = 9;
  const tickSpan = L.innerLen * 0.80;
  const majorTickGeo = makeRoundedBox(0.016 * S, 0.014 * S, L.bevelRun * 0.72, 0.003 * S, 1, 2.2);
  const minorTickGeo = makeRoundedBox(0.011 * S, 0.012 * S, L.bevelRun * 0.44, 0.0025 * S, 1, 2.2);
  const bevelMidZ = L.halfD - L.bevelRun * 0.5;
  const bevelMidY = L.footH + (L.thick + L.frontEdgeH) * 0.5;
  for (let ti = 0; ti < tickCount; ti++) {
    const tx = -tickSpan * 0.5 + tickSpan * (ti / (tickCount - 1));
    const isMajor = ti % 2 === 0;
    const tick = makeMesh(`ruler_bevel_tick_${ti}`, isMajor ? majorTickGeo : minorTickGeo, matBrass);
    tick.rotation.x = L.bevelAngle;
    tick.position.set(tx, bevelMidY + 0.002 * S, bevelMidZ + (isMajor ? 0.004 * S : 0.016 * S));
    animGroup.add(tick);
  }
  majorTickGeo.dispose();
  minorTickGeo.dispose();

  // ---- Tertiary: Crisp 512px Top Graduation Scale Decal & Rear Workshop Nameplate ----
  const matScaleDecal = makeCanvasDecal('mat_ruler_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.fillStyle = pal.ink;

    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(14, h - 10);
    ctx2d.lineTo(w - 14, h - 10);
    ctx2d.stroke();

    const totalDivs = 24;
    const padX = 24;
    const usableW = w - padX * 2;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'top';

    for (let i = 0; i <= totalDivs; i++) {
      const x = padX + (usableW * i) / totalDivs;
      const isMajor = i % 2 === 0;
      const tickH = isMajor ? 44 : 24;
      ctx2d.lineWidth = isMajor ? 4 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 10);
      ctx2d.lineTo(x, h - 10 - tickH);
      ctx2d.stroke();

      if (isMajor) {
        const label = String(i / 2);
        ctx2d.fillText(label, x, h - 78, 34);
      }
    }

    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('METRIC · OPENPOLY WORKSHOP', 26, 12, w - 52);
  }, { width: 512, height: 128, roughness: 0.62, metalness: 0.05 });

  mountSurfaceDecal('ruler_scale_decal', bodyMesh, matScaleDecal, [L.innerLen * 0.86, (L.depth - L.bevelRun) * 0.68], {
    face: '+y',
    offsetUV: [0, L.bevelRun * 0.42],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackBadge = makeCanvasDecal('mat_ruler_back_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MASTER SCALE · NO. 01', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.35 });

  mountSurfaceDecal('ruler_back_badge', bodyMesh, matBackBadge, [0.46 * S, 0.068 * S], {
    face: '-z',
    offsetUV: [0, -0.018 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Optional Structure: Articulated Sliding Brass Vernier Caliper & Night Reticle ----
  if (hasBrassCaliper) {
    const cursorPivot = markNamedPart(mountPivotAtLocal('cursor_pivot', animGroup, [0, L.footH + L.thick * 0.5, 0], {
      role: 'caliper_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: [-L.slideRange, L.slideRange] },
      defaultOpenRatio: (cursorPos + 0.75) / 1.5
    }));
    const cursorOffset = makeOffsetGroup(cursorPivot, 'cursor_slide_offset', {
      rot: [0, 0, 0],
      pos: [L.cursorOffsetX, 0, 0]
    });

    const yokeW = 0.22 * S;
    const yokeTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeW, 0.038 * S, L.depth + 0.056 * S, 0.009 * S, 2, 2.4));
    const yokeTop = markNamedPart(makeMesh('caliper_yoke_top', yokeTopGeo, matBrass));
    yokeTop.position.set(0, L.thick * 0.5 + 0.026 * S, 0);
    cursorOffset.add(yokeTop);
    yokeTopGeo.dispose();

    const yokeRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeW, L.thick + 0.036 * S, 0.038 * S, 0.008 * S, 2, 2.4));
    const yokeRear = makeMesh('caliper_yoke_rear', yokeRearGeo, matBrass);
    yokeRear.position.set(0, 0.008 * S, -L.halfD - 0.026 * S);
    cursorOffset.add(yokeRear);
    yokeRearGeo.dispose();

    const yokeFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeW * 0.82, L.thick * 0.68, 0.032 * S, 0.007 * S, 2, 2.4));
    const yokeFront = makeMesh('caliper_yoke_front', yokeFrontGeo, matBrass);
    yokeFront.position.set(0, 0.012 * S, L.halfD + 0.026 * S);
    cursorOffset.add(yokeFront);
    yokeFrontGeo.dispose();

    // High-contrast pointer beak pointing onto the measuring edge
    const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.038 * S, 0.045 * S], [0.038 * S, 0.045 * S], [0, -0.055 * S]],
      0.028 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const pointerBeak = markNamedPart(makeMesh('caliper_pointer_beak', beakGeo, matAccent));
    pointerBeak.position.set(0, L.thick * 0.5 + 0.044 * S, L.halfD - 0.04 * S);
    cursorOffset.add(pointerBeak);
    beakGeo.dispose();

    // Knurled brass locking thumbscrew on the -Z rear face (back_34 focal detail)
    const rKnob = 0.046 * S;
    const knobGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.016 * S, 0.045 * S],
      [rKnob, 0.052 * S],
      [rKnob, 0.082 * S],
      [rKnob * 0.82, 0.092 * S],
      [0, 0.092 * S]
    ], 16);
    const thumbScrew = markNamedPart(makeMesh('caliper_thumbscrew', knobGeo, matBrass));
    thumbScrew.rotation.x = -Math.PI * 0.5;
    thumbScrew.position.set(0, 0.015 * S, -L.halfD - 0.042 * S);
    cursorOffset.add(thumbScrew);
    knobGeo.dispose();

    // Circular magnifier bezel, glossy glass lens, and glowing night reticle
    const rLens = 0.072 * S;
    const bezelGeo = new THREE.TorusGeometry(rLens, 0.015 * S, 8, 20);
    const lensBezel = markNamedPart(makeMesh('caliper_lens_bezel', bezelGeo, matBrass));
    lensBezel.rotation.x = Math.PI * 0.5;
    lensBezel.position.set(0, L.thick * 0.5 + 0.054 * S, -0.03 * S);
    cursorOffset.add(lensBezel);
    bezelGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(rLens * 0.88, rLens * 0.88, 0.014 * S, 18);
    const lensGlass = markNamedPart(makeMesh('caliper_lens_glass', glassGeo, matGlass, false));
    lensGlass.position.set(0, L.thick * 0.5 + 0.054 * S, -0.03 * S);
    cursorOffset.add(lensGlass);
    glassGeo.dispose();

    const reticleGeo = new THREE.TorusGeometry(rLens * 0.62, 0.008 * S, 8, 18);
    const reticleGlow = markNamedPart(makeMesh('caliper_reticle_glow', reticleGeo, matGlow, false));
    reticleGlow.rotation.x = Math.PI * 0.5;
    reticleGlow.position.set(0, L.thick * 0.5 + 0.048 * S, -0.03 * S);
    cursorOffset.add(reticleGlow);
    reticleGeo.dispose();

    addSocket('caliper_top', cursorOffset, [0, L.thick * 0.5 + 0.068 * S, -0.03 * S], [0, 0, 0], {
      accepts: ['vfx_status', 'prop_small']
    });
    addAutoCollider(cursorOffset, {
      name: 'col_ruler_caliper',
      type: 'box',
      parentNode: cursorOffset,
      layer: 'mechanism'
    });
  }

  // ---- Standard Sockets & Primary Physics Collider ----
  addSocket('top_stack', animGroup, [0, L.footH + L.thick, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.innerLen * 0.28, L.footH + L.thick, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.innerLen * 0.28, L.footH + L.thick, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_ruler_body',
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