// Asset: studio_easel | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy H-Frame Atelier Studio Easel with tilting mast, level utility ledge,
// prismatic supply drawer, stretched painted canvas, palette, brush jar, and clip-on gallery lamp.

export const meta = {
  id: 'studio_easel',
  name: 'Studio Easel',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_easel', 'openable_drawer', 'adjustable_tilt', 'customizable_colorway'],
  sceneTags: ['easel', 'studio', 'painting', 'canvas', 'atelier', 'creator', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the horizontal artist utility ledge for palettes, jars, or props',
    interior_socket: 'Inside the sliding wooden supply drawer cavity for paint tubes or pickups',
    top_stack: 'Top crown of the easel mast for clip lamps or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_beech',
      options: ['atelier_beech', 'walnut_brass', 'gallery_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    easelHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.78,
      min: 1.45,
      max: 2.05,
      step: 0.05
    },
    hasCanvasAndPalette: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasClipLamp: {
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
      label: 'Atelier Beech Easel',
      values: { colorway: 'atelier_beech', accentColor: '', easelHeight: 1.78, hasCanvasAndPalette: true, hasClipLamp: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bare Frame',
      values: { colorway: 'atelier_beech', accentColor: '', easelHeight: 1.45, hasCanvasAndPalette: false, hasClipLamp: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Master Atelier',
      values: { colorway: 'walnut_brass', accentColor: '', easelHeight: 2.05, hasCanvasAndPalette: true, hasClipLamp: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Gallery Studio',
      values: { colorway: 'gallery_charcoal', accentColor: '#FF9E2C', easelHeight: 1.82, hasCanvasAndPalette: true, hasClipLamp: true, openAmount: 0.35, nightMode: true }
    },
    alt_silhouette: {
      label: 'Daylight Walnut Easel',
      values: { colorway: 'walnut_brass', accentColor: '#00E5FF', easelHeight: 1.65, hasCanvasAndPalette: true, hasClipLamp: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'artist_drafting_stool',
    'studio_paint_cart',
    'framed_gallery_canvas',
    'ceramic_brush_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_beech', 'walnut_brass', 'gallery_charcoal'], 'atelier_beech');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const easelHeight = clamp(options.easelHeight, 1.45, 2.05, 1.78);
  const hasCanvasAndPalette = options.hasCanvasAndPalette !== undefined ? Boolean(options.hasCanvasAndPalette) : true;
  const hasClipLamp = options.hasClipLamp !== undefined ? Boolean(options.hasClipLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, easelHeight, hasCanvasAndPalette, hasClipLamp, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    atelier_beech:    { wood: '#C89B67', woodDark: '#9A6D3E', metal: '#D4A24C', iron: '#3A414A', lampShade: '#2F6FD6', ceramic: '#EEF2F6', glow: '#FFAE42' },
    walnut_brass:     { wood: '#754B2A', woodDark: '#52321A', metal: '#E0AF4F', iron: '#2C313A', lampShade: '#3B6E52', ceramic: '#F2E8D5', glow: '#FF9E2C' },
    gallery_charcoal: { wood: '#3E434D', woodDark: '#2A2E36', metal: '#B8C4D0', iron: '#22262E', lampShade: '#C93B4B', ceramic: '#DDE4EC', glow: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_beech;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = easelHeight / 1.78;
  const mastTiltRad = 0.175;
  const footH = 0.032 * S;
  const runnerW = 0.056 * S;
  const runnerH = 0.052 * S;
  const baseW = 0.68 * S;
  const baseD = 0.72 * S;
  const mastHingeY = footH + runnerH + 0.026 * S;
  const mastHingeZ = 0.06 * S;
  const mastH = easelHeight - mastHingeY;
  const mastHalfW = 0.23 * S;
  const ledgeY = 0.78 * clamp(S, 0.88, 1.08, 1.0);
  const ledgeLocalY = (ledgeY - mastHingeY) / Math.cos(mastTiltRad);
  const ledgeW = 0.66 * S;
  const ledgeH = 0.032 * S;
  const ledgeD = 0.16 * S;
  const drawerW = 0.42 * S;
  const drawerH = 0.074 * S;
  const drawerD = 0.145 * S;
  const drawerStroke = 0.125 * S;
  const canvasW = 0.62 * S;
  const canvasH = 0.74 * S;
  const canvasD = 0.028 * S;

  const L = strictLayout({
    S, easelHeight, mastTiltRad, footH, runnerW, runnerH, baseW, baseD,
    mastHingeY, mastHingeZ, mastH, mastHalfW, ledgeY, ledgeLocalY,
    ledgeW, ledgeH, ledgeD, drawerW, drawerH, drawerD, drawerStroke,
    canvasW, canvasH, canvasD
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_easel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
  const matWoodDark = makeMat('mat_easel_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
  const matBrass = makeMat('mat_easel_brass', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_easel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
  const matRubber = makeMat('mat_easel_rubber', 'secondary_trim', { color: '#262A30', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
  const matCanvas = makeMat('mat_easel_canvas', 'cloth_accent', { color: '#F6F1E6', roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
  const matShade = makeMat('mat_easel_lamp_shade', 'primary_surface', { color: pal.lampShade, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.45 });
  const matCeramic = makeMat('mat_easel_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.16, metalness: 0.04 });
  const matGlow = makeMat('mat_easel_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matPaintRed = makeMat('mat_paint_red', 'primary_surface', { color: '#D64045', roughness: 0.18, metalness: 0.02 });
  const matPaintBlue = makeMat('mat_paint_blue', 'primary_surface', { color: '#2B6CB0', roughness: 0.18, metalness: 0.02 });
  const matPaintYellow = makeMat('mat_paint_yellow', 'primary_surface', { color: '#F2B83B', roughness: 0.18, metalness: 0.02 });
  const matPaintGreen = makeMat('mat_paint_green', 'primary_surface', { color: '#3B8C5A', roughness: 0.18, metalness: 0.02 });
  const matPaintWhite = makeMat('mat_paint_white', 'primary_surface', { color: '#FFF8EC', roughness: 0.22, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_beech;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_easel_wood) matByName.mat_easel_wood.color.set(p.wood);
    if (matByName.mat_easel_wood_dark) matByName.mat_easel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_easel_brass) matByName.mat_easel_brass.color.set(p.metal);
    if (matByName.mat_easel_iron) matByName.mat_easel_iron.color.set(p.iron);
    if (matByName.mat_easel_lamp_shade) matByName.mat_easel_lamp_shade.color.set(p.lampShade);
    if (matByName.mat_easel_ceramic) matByName.mat_easel_ceramic.color.set(p.ceramic);
    if (matByName.mat_easel_glow) {
      matByName.mat_easel_glow.color.set(g);
      setDayEmissive(matByName.mat_easel_glow, g, 0.22);
      setNightEmissive(matByName.mat_easel_glow, g, 1.55);
    }
  });

  // ---- 1. H-Frame Floor Base ----
  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.014 * S], [0.018 * S, L.footH], [0, L.footH]
  ], 10);
  const runnerGeo = makeRoundedBox(L.runnerW, L.runnerH, L.baseD, 0.012 * S, 2, smoothVal);
  const runnerY = L.footH + L.runnerH * 0.5 - 0.004 * S;

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const rx = sx * (L.baseW * 0.5 - L.runnerW * 0.5);
    const runner = markNamedPart(makeMesh(`easel_base_runner_${side}`, runnerGeo, matWood));
    runner.position.set(rx, runnerY, 0);
    animGroup.add(runner);

    for (const sz of [-1, 1]) {
      const fz = sz * (L.baseD * 0.5 - 0.055 * S);
      const foot = makeMesh(`easel_foot_${side}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(rx, 0, fz);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();
  runnerGeo.dispose();

  const crossW = L.baseW - L.runnerW * 1.65;
  const crossGeo = makeRoundedBox(crossW, L.runnerH - 0.012 * S, 0.052 * S, 0.009 * S, 2, smoothVal);
  const baseCrossF = markNamedPart(makeMesh('easel_base_cross_f', crossGeo, matWoodDark));
  baseCrossF.position.set(0, runnerY, L.baseD * 0.5 - 0.11 * S);
  const baseCrossB = markNamedPart(makeMesh('easel_base_cross_b', crossGeo, matWoodDark));
  baseCrossB.position.set(0, runnerY, -L.baseD * 0.5 + 0.09 * S);
  animGroup.add(baseCrossF, baseCrossB);
  crossGeo.dispose();

  const spineGeo = makeRoundedBox(0.068 * S, L.runnerH - 0.020 * S, L.baseD - 0.18 * S, 0.008 * S, 1, smoothVal);
  const baseSpine = makeMesh('easel_base_spine', spineGeo, matWood);
  baseSpine.position.set(0, runnerY, -0.01 * S);
  animGroup.add(baseSpine);
  spineGeo.dispose();

  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.064 * S, 0.068 * S, 0.007 * S, 1, 2.8));
  const boltGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0, 0.018 * S]], 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.mastHalfW + 0.036 * S);
    const brk = makeMesh(`easel_hinge_bracket_${tag}`, hingeBracketGeo, matIron);
    brk.position.set(hx, L.mastHingeY - 0.012 * S, L.mastHingeZ);
    const bolt = makeMesh(`easel_hinge_bolt_${tag}`, boltGeo, matBrass);
    bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    bolt.position.set(hx + sx * 0.014 * S, L.mastHingeY, L.mastHingeZ);
    animGroup.add(brk, bolt);
  }
  hingeBracketGeo.dispose();
  boltGeo.dispose();

  // ---- 2. Tilting Mast Rig (Zeroed Pivot + Rest Offset) ----
  const mastTiltPivot = markNamedPart(mountPivotAtLocal('mast_tilt_pivot', animGroup, [0, L.mastHingeY, L.mastHingeZ], {
    role: 'mast_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-16, 10] },
    defaultOpenRatio: 0
  }));
  const mastOffset = makeOffsetGroup(mastTiltPivot, 'mast_rest_offset', { rot: [-L.mastTiltRad, 0, 0] });

  const railGeo = makeRoundedBox(0.044 * S, L.mastH, 0.042 * S, 0.009 * S, 2, smoothVal);
  for (const sx of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`easel_mast_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matWood));
    rail.position.set(sx * L.mastHalfW, L.mastH * 0.5, 0);
    mastOffset.add(rail);
  }
  railGeo.dispose();

  const centerColGeo = makeRoundedBox(0.056 * S, L.mastH - 0.04 * S, 0.034 * S, 0.008 * S, 2, smoothVal);
  const centerCol = markNamedPart(makeMesh('easel_mast_center', centerColGeo, matWoodDark));
  centerCol.position.set(0, L.mastH * 0.5, -0.005 * S);
  mastOffset.add(centerCol);
  centerColGeo.dispose();

  const mastCrossW = L.mastHalfW * 2 - 0.032 * S;
  const mastCrossGeo = makeRoundedBox(mastCrossW, 0.052 * S, 0.032 * S, 0.007 * S, 1, smoothVal);
  const mastCrossTop = markNamedPart(makeMesh('easel_mast_cross_top', mastCrossGeo, matWood));
  mastCrossTop.position.set(0, L.mastH - 0.055 * S, 0);
  const mastCrossMid = makeMesh('easel_mast_cross_mid', mastCrossGeo, matWood);
  mastCrossMid.position.set(0, L.mastH * 0.56, 0);
  const mastCrossBot = makeMesh('easel_mast_cross_bot', mastCrossGeo, matWood);
  mastCrossBot.position.set(0, 0.09 * S, 0);
  mastOffset.add(mastCrossTop, mastCrossMid, mastCrossBot);
  mastCrossGeo.dispose();

  // Rear ratchet bar & atelier maker plaque (Back 3/4 polish)
  const ratchetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.mastH * 0.68, 0.016 * S, 0.004 * S, 1, 2.8));
  const ratchetBar = markNamedPart(makeMesh('easel_rear_ratchet', ratchetGeo, matIron));
  ratchetBar.position.set(0, L.mastH * 0.48, -0.024 * S);
  mastOffset.add(ratchetBar);
  ratchetGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const rearLatch = makeMesh('easel_rear_latch', latchGeo, matBrass);
  rearLatch.position.set(0, L.ledgeLocalY - 0.02 * S, -0.030 * S);
  mastOffset.add(rearLatch);
  latchGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const rearPlaque = makeMesh('easel_rear_plaque', plaqueGeo, matBrass);
  mountOnBounds(rearPlaque, mastCrossMid, '-z', 0.002 * S, [0, 0, 0], mastOffset);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_easel_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0AF4F';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F5D487';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER NO.4', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('easel_plaque_label', rearPlaque, matPlaqueDecal, [0.125 * S, 0.028 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: mastOffset
  });

  // Twin rear support struts bridging H-base to tilted mast
  const braceAttachY = L.mastH * 0.56;
  const braceWorldY = L.mastHingeY + braceAttachY * Math.cos(-L.mastTiltRad) - (-0.015 * S) * Math.sin(-L.mastTiltRad);
  const braceWorldZ = L.mastHingeZ + braceAttachY * Math.sin(-L.mastTiltRad) + (-0.015 * S) * Math.cos(-L.mastTiltRad);
  const wingKnobGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.014 * S, 0.020 * S], [0.022 * S, 0.026 * S], [0, 0.028 * S]], 10);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const baseX = sx * (L.baseW * 0.5 - L.runnerW * 0.5);
    const baseZ = -L.baseD * 0.5 + 0.08 * S;
    const mastX = sx * L.mastHalfW;
    makeStrutBetween(`easel_rear_brace_${side}`, [baseX, runnerY + 0.01 * S, baseZ], [mastX, braceWorldY, braceWorldZ], 0.014 * S, matIron, {
      parent: animGroup, embed: 0.018 * S
    });
    const knob = makeMesh(`easel_brace_knob_${side}`, wingKnobGeo, matBrass);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(mastX + sx * 0.022 * S, braceWorldY, braceWorldZ);
    animGroup.add(knob);
  }
  wingKnobGeo.dispose();

  // ---- 3. Horizontal Utility Ledge & Prismatic Supply Drawer ----
  const ledgeHost = makeGroup('easel_ledge_carrier');
  ledgeHost.position.set(0, L.ledgeLocalY, 0.022 * S);
  ledgeHost.rotation.set(L.mastTiltRad, 0, 0);
  mastOffset.add(ledgeHost);

  const ledgeMesh = markNamedPart(makeMesh('easel_utility_ledge', makeRoundedBox(L.ledgeW, L.ledgeH, L.ledgeD, 0.009 * S, 2, smoothVal), matWood));
  ledgeMesh.position.set(0, -L.ledgeH * 0.5, L.ledgeD * 0.5 - 0.015 * S);
  const ledgeLip = makeMesh('easel_ledge_lip', makeRoundedBox(L.ledgeW, 0.024 * S, 0.018 * S, 0.005 * S, 1, smoothVal), matWoodDark);
  ledgeLip.position.set(0, 0.008 * S, L.ledgeD - 0.024 * S);
  ledgeHost.add(ledgeMesh, ledgeLip);

  const corbelGeo = makeBeveledExtrude(
    [[0, 0], [0.11 * S, 0], [0.024 * S, -0.095 * S], [0, -0.095 * S]],
    0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  for (const sx of [-1, 1]) {
    const corbel = makeMesh(`easel_ledge_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matWoodDark);
    corbel.position.set(sx * L.mastHalfW, -L.ledgeH + 0.006 * S, 0.002 * S);
    ledgeHost.add(corbel);
  }
  corbelGeo.dispose();

  // Drawer housing cheeks under ledge
  const cheekGeo = makeRoundedBox(0.018 * S, L.drawerH + 0.016 * S, L.drawerD + 0.012 * S, 0.004 * S, 1, smoothVal);
  const drawerY = -L.ledgeH - L.drawerH * 0.5 - 0.006 * S;
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`easel_drawer_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWoodDark);
    cheek.position.set(sx * (L.drawerW * 0.5 + 0.014 * S), drawerY, L.drawerD * 0.5 - 0.012 * S);
    ledgeHost.add(cheek);
  }
  cheekGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', ledgeHost, [0, drawerY, L.drawerD - 0.015 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh('easel_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh('easel_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.005 * S, 2, smoothVal)), matWoodDark);
  drawerFront.position.set(0, 0, 0.006 * S);
  const drawerPull = makeMesh('easel_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.8)), matBrass);
  drawerPull.position.set(0, 0, 0.020 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // Paint tubes stored inside the drawer cavity
  const tubeGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.002 * S], [0.012 * S, 0.072 * S], [0.006 * S, 0.082 * S], [0.006 * S, 0.092 * S], [0, 0.092 * S]], 8);
  const tubeSpecs = [
    [-0.11 * S, -L.drawerD * 0.45, matPaintRed, 0.14],
    [0.01 * S, -L.drawerD * 0.52, matPaintBlue, -0.09],
    [0.12 * S, -L.drawerD * 0.44, matPaintYellow, 0.18]
  ];
  for (let i = 0; i < tubeSpecs.length; i++) {
    const [tx, tz, tMat, rotY] = tubeSpecs[i];
    const tube = makeMesh(`easel_drawer_tube_${i + 1}`, tubeGeo, tMat);
    tube.rotation.set(0, rotY, Math.PI * 0.5);
    tube.position.set(tx, -L.drawerH * 0.14, tz);
    drawerOff.add(tube);
  }
  tubeGeo.dispose();

  // ---- 4. Top Canvas Clamp ----
  const clampY = hasCanvasAndPalette ? (L.ledgeLocalY + L.canvasH + 0.026 * S) : (L.mastH * 0.78);
  const topClamp = markNamedPart(makeMesh('easel_top_clamp', makeRoundedBox(0.12 * S, 0.044 * S, 0.068 * S, 0.008 * S, 2, smoothVal), matWoodDark));
  topClamp.position.set(0, clampY, 0.018 * S);
  const clampKnob = makeMesh('easel_clamp_knob', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.024 * S], [0, 0.026 * S]], 10), matBrass);
  clampKnob.rotation.x = -Math.PI * 0.5;
  clampKnob.position.set(0, clampY, -0.028 * S);
  mastOffset.add(topClamp, clampKnob);

  // ---- 5. Stretched Canvas, Artwork Decal, Palette & Brush Jar ----
  if (hasCanvasAndPalette) {
    const canvasY = L.ledgeLocalY + L.canvasH * 0.5 + 0.004 * S;
    const canvasZ = 0.022 * S + L.canvasD * 0.5 + 0.006 * S;
    const canvasMesh = markNamedPart(makeMesh('studio_canvas', makeRoundedBox(L.canvasW, L.canvasH, L.canvasD, 0.005 * S, 2, 2.8), matCanvas));
    canvasMesh.position.set(0, canvasY, canvasZ);
    mastOffset.add(canvasMesh);

    // Rear wooden stretcher bars on canvas back (-Z)
    const strHGeo = makeRoundedBox(L.canvasW - 0.032 * S, 0.028 * S, 0.012 * S, 0.003 * S, 1, 2.8);
    const strVGeo = makeRoundedBox(0.028 * S, L.canvasH - 0.088 * S, 0.012 * S, 0.003 * S, 1, 2.8);
    const strTop = makeMesh('canvas_stretcher_top', strHGeo, matWood);
    strTop.position.set(0, canvasY + L.canvasH * 0.5 - 0.028 * S, canvasZ - L.canvasD * 0.5 - 0.003 * S);
    const strBot = makeMesh('canvas_stretcher_bot', strHGeo, matWood);
    strBot.position.set(0, canvasY - L.canvasH * 0.5 + 0.028 * S, canvasZ - L.canvasD * 0.5 - 0.003 * S);
    const strL = makeMesh('canvas_stretcher_l', strVGeo, matWood);
    strL.position.set(L.canvasW * 0.5 - 0.028 * S, canvasY, canvasZ - L.canvasD * 0.5 - 0.003 * S);
    const strR = makeMesh('canvas_stretcher_r', strVGeo, matWood);
    strR.position.set(-L.canvasW * 0.5 + 0.028 * S, canvasY, canvasZ - L.canvasD * 0.5 - 0.003 * S);
    mastOffset.add(strTop, strBot, strL, strR);
    strHGeo.dispose();
    strVGeo.dispose();

    // 512px stylized coastal mountain landscape painting decal
    const matArtDecal = makeCanvasDecal('mat_studio_painting_decal', (ctx2d, w, h) => {
      const skyGrad = ctx2d.createLinearGradient(0, 0, 0, h * 0.62);
      skyGrad.addColorStop(0, '#36588A');
      skyGrad.addColorStop(0.55, '#E28A62');
      skyGrad.addColorStop(1, '#F6CE82');
      ctx2d.fillStyle = skyGrad;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.fillStyle = '#FFF2C6';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.68, h * 0.30, w * 0.11, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.fillStyle = '#53688A';
      ctx2d.beginPath();
      ctx2d.moveTo(0, h * 0.62);
      ctx2d.lineTo(w * 0.24, h * 0.36);
      ctx2d.lineTo(w * 0.50, h * 0.54);
      ctx2d.lineTo(w * 0.78, h * 0.39);
      ctx2d.lineTo(w, h * 0.58);
      ctx2d.lineTo(w, h);
      ctx2d.lineTo(0, h);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#335368';
      ctx2d.beginPath();
      ctx2d.moveTo(0, h * 0.66);
      ctx2d.lineTo(w * 0.34, h * 0.48);
      ctx2d.lineTo(w * 0.64, h * 0.64);
      ctx2d.lineTo(w * 0.88, h * 0.50);
      ctx2d.lineTo(w, h * 0.62);
      ctx2d.lineTo(w, h);
      ctx2d.lineTo(0, h);
      ctx2d.closePath();
      ctx2d.fill();

      const seaGrad = ctx2d.createLinearGradient(0, h * 0.62, 0, h);
      seaGrad.addColorStop(0, '#4CA2B4');
      seaGrad.addColorStop(0.5, '#2E6C84');
      seaGrad.addColorStop(1, '#1E4258');
      ctx2d.fillStyle = seaGrad;
      ctx2d.fillRect(0, h * 0.64, w, h * 0.36);

      ctx2d.fillStyle = 'rgba(255, 224, 150, 0.72)';
      for (let i = 0; i < 6; i++) {
        const bw = (0.24 - i * 0.025) * w;
        ctx2d.fillRect(w * 0.68 - bw * 0.5, h * (0.67 + i * 0.048), bw, 8);
      }

      ctx2d.fillStyle = '#254032';
      ctx2d.beginPath();
      ctx2d.moveTo(0, h * 0.78);
      ctx2d.quadraticCurveTo(w * 0.28, h * 0.72, w * 0.46, h);
      ctx2d.lineTo(0, h);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.strokeStyle = 'rgba(246, 241, 230, 0.85)';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 512, height: 512, roughness: 0.74, metalness: 0.0, transparent: false });

    mountSurfaceDecal('studio_canvas_artwork', canvasMesh, matArtDecal, [L.canvasW * 0.94, L.canvasH * 0.94], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: mastOffset
    });

    // Sculpted kidney-shaped artist palette on right side of ledge
    const palPts = [
      [-0.085 * S, -0.055 * S], [0.045 * S, -0.068 * S], [0.105 * S, -0.022 * S],
      [0.095 * S, 0.045 * S], [0.015 * S, 0.068 * S], [-0.075 * S, 0.048 * S],
      [-0.098 * S, 0.005 * S]
    ];
    const thumbHole = [
      [-0.055 * S, -0.018 * S], [-0.032 * S, -0.018 * S],
      [-0.032 * S, 0.006 * S], [-0.055 * S, 0.006 * S]
    ];
    const paletteGeo = makeBeveledExtrude(palPts, 0.010 * S, 0.003 * S, {
      axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 1, holes: [thumbHole]
    });
    const paletteGroup = makeGroup('artist_palette_group');
    paletteGroup.position.set(-0.18 * S, 0.005 * S, 0.092 * S);
    paletteGroup.rotation.set(0, -0.18 + (rand() - 0.5) * 0.06, 0);
    const paletteMesh = markNamedPart(makeMesh('artist_palette', paletteGeo, matWood));
    paletteGroup.add(paletteMesh);
    paletteGeo.dispose();

    const dabGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.0, seed: 11 });
    const dabs = [
      [0.055 * S, -0.034 * S, matPaintRed],
      [0.070 * S, 0.004 * S, matPaintYellow],
      [0.042 * S, 0.036 * S, matPaintBlue],
      [-0.004 * S, 0.040 * S, matPaintGreen],
      [-0.045 * S, 0.026 * S, matPaintWhite]
    ];
    for (let i = 0; i < dabs.length; i++) {
      const [dx, dz, dMat] = dabs[i];
      const dab = makeMesh(`palette_dab_${i + 1}`, dabGeo, dMat);
      dab.position.set(dx, 0.007 * S, dz);
      paletteGroup.add(dab);
    }
    dabGeo.dispose();
    ledgeHost.add(paletteGroup);

    // Ceramic brush jar & 3 studio paintbrushes on left side of ledge
    const jarX = 0.22 * S;
    const jarZ = 0.096 * S;
    const jarGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.044 * S, 0.032 * S], [0.040 * S, 0.088 * S],
      [0.043 * S, 0.100 * S], [0.034 * S, 0.100 * S], [0.032 * S, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const brushJar = markNamedPart(makeMesh('studio_brush_jar', jarGeo, matCeramic));
    brushJar.position.set(jarX, -0.002 * S, jarZ);
    ledgeHost.add(brushJar);
    jarGeo.dispose();

    const brushSpecs = [
      { ox: -0.010 * S, oz: 0.004 * S, rx: 0.18, rz: 0.14, h: 0.19 * S, tipMat: matPaintBlue },
      { ox: 0.012 * S, oz: -0.006 * S, rx: -0.14, rz: -0.18, h: 0.21 * S, tipMat: matPaintRed },
      { ox: 0.002 * S, oz: 0.010 * S, rx: 0.10, rz: -0.08, h: 0.175 * S, tipMat: matPaintYellow }
    ];
    for (let i = 0; i < brushSpecs.length; i++) {
      const b = brushSpecs[i];
      const bGroup = makeGroup(`studio_brush_${i + 1}`);
      bGroup.position.set(jarX + b.ox, 0.016 * S, jarZ + b.oz);
      bGroup.rotation.set(b.rx, 0, b.rz);
      const handleGeo = makeLatheProfile([[0, 0], [0.0045 * S, 0.02 * S], [0.0055 * S, b.h * 0.78], [0, b.h * 0.78]], 8);
      const ferGeo = makeLatheProfile([[0, b.h * 0.77], [0.0058 * S, b.h * 0.77], [0.0052 * S, b.h * 0.88], [0, b.h * 0.88]], 8);
      const tipGeo = makeLatheProfile([[0, b.h * 0.87], [0.0065 * S, b.h * 0.90], [0.0045 * S, b.h * 0.97], [0, b.h]], 8);
      bGroup.add(
        makeMesh(`brush_handle_${i + 1}`, handleGeo, matWoodDark),
        makeMesh(`brush_ferrule_${i + 1}`, ferGeo, matBrass),
        makeMesh(`brush_bristle_${i + 1}`, tipGeo, b.tipMat)
      );
      handleGeo.dispose(); ferGeo.dispose(); tipGeo.dispose();
      ledgeHost.add(bGroup);
    }
  }

  // ---- 6. Articulated Clip-On Studio Gallery Lamp ----
  if (hasClipLamp) {
    const lampBaseY = L.mastH - 0.055 * S;
    const lampClamp = markNamedPart(makeMesh('easel_lamp_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.062 * S, 0.064 * S, 0.008 * S, 1, 2.8)), matIron));
    lampClamp.position.set(0, lampBaseY + 0.010 * S, 0);
    mastOffset.add(lampClamp);

    const neckPts = [
      [0, lampBaseY + 0.032 * S, 0],
      [0, lampBaseY + 0.13 * S, 0.05 * S],
      [0, lampBaseY + 0.17 * S, 0.17 * S],
      [0, lampBaseY + 0.13 * S, 0.27 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, [0.010 * S, 0.009 * S, 0.009 * S, 0.008 * S], 14, 8);
    const lampNeck = makeMesh('easel_lamp_neck', neckGeo, matBrass);
    mastOffset.add(lampNeck);
    neckGeo.dispose();

    const shadeGeo = makeLatheProfile([
      [0, 0.088 * S], [0.026 * S, 0.086 * S], [0.078 * S, 0],
      [0.068 * S, 0], [0.022 * S, 0.076 * S], [0, 0.076 * S]
    ], 14);
    const lampShade = markNamedPart(makeMesh('easel_lamp_shade', shadeGeo, matShade));
    lampShade.position.set(0, lampBaseY + 0.065 * S, 0.285 * S);
    lampShade.rotation.set(-0.42, 0, 0);
    const lampBulb = makeMesh('easel_lamp_bulb', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
    lampBulb.position.set(0, lampBaseY + 0.088 * S, 0.274 * S);
    mastOffset.add(lampShade, lampBulb);
    shadeGeo.dispose();
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('tabletop_center', ledgeHost, [0, 0, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', mastOffset, [0, L.mastH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([baseCrossF, baseCrossB, baseSpine], {
    name: 'col_easel_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mastOffset, {
    name: 'col_easel_mast',
    type: 'box',
    parentNode: mastOffset,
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