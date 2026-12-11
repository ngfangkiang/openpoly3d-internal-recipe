// Asset: katana_horizontal_stand | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Sculpted Japanese katanakake horizontal sword rack with 1-3 velvet-lined cradle tiers,
// pierced ranma transom + circular kamon medallion, and recessed sliding sword-care drawer.

export const meta = {
  id: 'katana_horizontal_stand',
  name: 'Katana Horizontal Stand',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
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
  affordances: ['weapon_display_stand', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['katana', 'stand', 'katanakake', 'japan', 'museum', 'gallery', 'display', 'wood', 'lacquer'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Bottom horizontal velvet cradle for katana, wakizashi, or tanto display',
    slot_2: 'Middle horizontal velvet cradle for daisho pairing',
    slot_3: 'Top horizontal velvet cradle for three-tier shogun sword display',
    tabletop_center: 'Center top deck of the lacquered plinth base for small display plaques or stones',
    interior_socket: 'Inside the sliding sword-care drawer for oil vials or small accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'urushi_black',
      options: ['urushi_black', 'hinoki_wood', 'vermilion_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.04
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Daisho Black Lacquer',
      values: { colorway: 'urushi_black', accentColor: '', standWidth: 0.48, tierCount: 2, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Hinoki Stand',
      values: { colorway: 'hinoki_wood', accentColor: '', standWidth: 0.38, tierCount: 1, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Three-Tier Shogun Rack',
      values: { colorway: 'vermilion_gold', accentColor: '', standWidth: 0.62, tierCount: 3, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Gallery Night Display',
      values: { colorway: 'urushi_black', accentColor: '#FF9E2C', standWidth: 0.50, tierCount: 2, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Three-Tier Hinoki',
      values: { colorway: 'hinoki_wood', accentColor: '#00E5FF', standWidth: 0.56, tierCount: 3, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'samurai_katana_saya',
    'museum_glass_vitrine',
    'lacquer_scroll_case',
    'japanese_andon_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['urushi_black', 'hinoki_wood', 'vermilion_gold'], 'urushi_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 0.38, 0.62, 0.48);
  const tierCount = clampInt(options.tierCount, 1, 3, 2);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, standWidth, tierCount, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    urushi_black:   { wood: '#2B2524', woodAlt: '#3D322E', trim: '#D4A24C', iron: '#343A44', velvet: '#9E2A35', glow: '#FF9E2C' },
    hinoki_wood:    { wood: '#B98C5A', woodAlt: '#966B3E', trim: '#C89B4B', iron: '#3A414A', velvet: '#27466E', glow: '#FFF0A8' },
    vermilion_gold: { wood: '#9E2E2B', woodAlt: '#6E1E1D', trim: '#E5B952', iron: '#2C282B', velvet: '#2D2732', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.urushi_black;
  const glowHex = resolveHex(accentColor, pal.glow);

  const standW = standWidth * S;
  const pillarX = standW * 0.5;
  const footH = 0.042 * S;
  const footThick = 0.046 * S;
  const footD = 0.25 * S;
  const plinthW = standW + 0.095 * S;
  const plinthH = 0.096 * S;
  const plinthD = 0.18 * S;
  const plinthBotY = footH - 0.008 * S;
  const plinthTopY = plinthBotY + plinthH;
  const drawerW = plinthW - 0.052 * S;
  const drawerH = plinthH - 0.046 * S;
  const drawerD = plinthD * 0.66;
  const drawerY = plinthBotY + plinthH * 0.5;
  const drawerStroke = drawerD * 0.72;
  const pillarZ = -0.016 * S;
  const pillarBotY = plinthTopY - 0.012 * S;
  const tierStepY = 0.128 * S;
  const cradleY0 = plinthTopY + 0.092 * S;
  const pillarH = (0.145 + tierCount * 0.128) * S;
  const pillarTopY = pillarBotY + pillarH;
  const cradleZ = 0.046 * S;
  const rCrest = 0.046 * S;
  const rVial = 0.015 * S;
  const rPuff = 0.018 * S;
  const rRivet = 0.007 * S;

  const L = strictLayout({
    S, tierCount, standW, pillarX, footH, footThick, footD,
    plinthW, plinthH, plinthD, plinthBotY, plinthTopY,
    drawerW, drawerH, drawerD, drawerY, drawerStroke,
    pillarZ, pillarBotY, tierStepY, cradleY0, pillarH, pillarTopY, cradleZ,
    rCrest, rVial, rPuff, rRivet,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.64, metalness: 0.03, microKind: 'wood'
  });
  const matWoodAlt = makeMat('mat_stand_wood_alt', 'secondary_trim', {
    color: pal.woodAlt, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matTrim = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_stand_vial_glass', 'glass_clear', {
    color: '#D8A24A', roughness: 0.14, metalness: 0.12, transparent: true, opacity: 0.72, depthWrite: false
  });
  const matSilk = makeMat('mat_stand_silk', 'cloth_accent', {
    color: '#F4EDE0', roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.urushi_black;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_wood_alt) matByName.mat_stand_wood_alt.color.set(p.woodAlt);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.trim);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
    if (matByName.mat_stand_glow) {
      matByName.mat_stand_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stand_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_stand_glow, gHex, 1.40);
    }
  });

  // 1. Sculpted Sori Sled Feet + Brass End-Caps
  const hfD = L.footD * 0.5;
  const footPts = [
    [-hfD, L.footH * 0.72],
    [-hfD * 0.82, 0],
    [hfD * 0.82, 0],
    [hfD, L.footH * 0.72],
    [hfD * 0.90, L.footH * 1.18],
    [hfD * 0.64, L.footH],
    [-hfD * 0.64, L.footH],
    [-hfD * 0.90, L.footH * 1.18]
  ];
  const footGeo = makeBeveledExtrude(footPts, L.footThick, 0.005 * S, {
    axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
  });
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footThick + 0.010 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.6));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matWoodAlt));
    foot.position.set(sgn * L.pillarX, 0, 0);
    animGroup.add(foot);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`stand_foot_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, footCapGeo, matTrim);
      cap.position.set(sgn * L.pillarX, L.footH * 0.88, sz * (hfD * 0.88));
      cap.rotation.x = sz * -0.42;
      animGroup.add(cap);
    }
  }
  footGeo.dispose();
  footCapGeo.dispose();

  // 2. Lacquered Plinth Base (Hollow Front Drawer Bay + Rear Molded Panel)
  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, L.plinthD * 0.74, 0.009 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('stand_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const topMoldingGeo = makeRoundedBox(L.plinthW + 0.018 * S, 0.016 * S, L.plinthD + 0.018 * S, 0.006 * S, 2, L.smoothness);
  const topMolding = markNamedPart(makeMesh('stand_plinth_cap', topMoldingGeo, matWoodAlt));
  topMolding.position.set(0, L.plinthTopY + 0.004 * S, 0);
  animGroup.add(topMolding);
  topMoldingGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.plinthW * 0.74, L.plinthH * 0.62, 0.014 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('stand_plinth_rear_panel', rearPanelGeo, matWoodAlt));
  rearPanel.position.set(0, L.plinthBotY + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const matMakerSeal = makeCanvasDecal('mat_stand_maker_seal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2220';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6B852';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KATANAKE', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.30, transparent: false });
  mountSurfaceDecal('stand_rear_seal', rearPanel, matMakerSeal, [0.11 * S, 0.036 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.plinthH + 0.006 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`stand_plinth_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matTrim);
      brk.position.set(sx * (L.plinthW * 0.5 - 0.004 * S), L.plinthBotY + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.004 * S));
      animGroup.add(brk);
    }
  }
  cornerBracketGeo.dispose();

  // Subtle Gallery Night Under-Glow Accent Strips (<= 6% area)
  const glowStripGeo = makeRoundedBox(L.standW * 0.62, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  for (const [gIdx, gz] of [[1, L.plinthD * 0.5 + 0.006 * S], [2, -L.plinthD * 0.5 - 0.006 * S]]) {
    const strip = makeMesh(`stand_accent_glow_${gIdx}`, glowStripGeo, matGlow, false);
    strip.position.set(0, L.plinthTopY - 0.004 * S, gz);
    animGroup.add(strip);
  }
  glowStripGeo.dispose();

  // 3. Sliding Sword-Care Drawer (Prismatic Slide + Choji Oil Vial & Uchiko Ball)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_care_pivot', animGroup, [0, L.drawerY, L.plinthD * 0.5 - 0.010 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_care_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.012 * S, L.drawerH * 0.78, 0.004 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_care_box', drawerBoxGeo, matWoodAlt));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerBoxGeo.dispose();

  const linerGeo = makeRoundedBox(L.drawerW - 0.028 * S, 0.006 * S, L.drawerD - 0.028 * S, 0.002 * S, 1, 2.4);
  const drawerLiner = makeMesh('drawer_velvet_liner', linerGeo, matVelvet);
  drawerLiner.position.set(0, -L.drawerH * 0.28, -L.drawerD * 0.5);
  linerGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.005 * S, 2, L.smoothness));
  const drawerFront = markNamedPart(makeMesh('drawer_care_front', drawerFrontGeo, matWood));
  drawerFront.position.set(0, 0, 0.008 * S);
  drawerFrontGeo.dispose();

  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const pullPlate = makeMesh('drawer_pull_plate', pullPlateGeo, matTrim);
  pullPlate.position.set(0, 0, 0.019 * S);
  pullPlateGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0038 * S, 8, 16);
  const pullRing = makeMesh('drawer_pull_ring', pullRingGeo, matTrim);
  pullRing.position.set(0, -0.006 * S, 0.026 * S);
  pullRing.rotation.x = 0.22;
  pullRingGeo.dispose();

  // Care kit items inside drawer cavity
  const vialGeo = makeLatheProfile([
    [0, 0], [L.rVial, 0], [L.rVial, 0.024 * S], [L.rVial * 0.52, 0.032 * S], [L.rVial * 0.52, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const oilVial = makeMesh('drawer_choji_vial', vialGeo, matGlass);
  oilVial.position.set(-L.drawerW * 0.22, -L.drawerH * 0.25, -L.drawerD * 0.48);
  vialGeo.dispose();

  const vialCapGeo = makeLatheProfile([[0, 0], [L.rVial * 0.62, 0], [L.rVial * 0.62, 0.011 * S], [0, 0.011 * S]], 10);
  const vialCap = makeMesh('drawer_choji_cap', vialCapGeo, matTrim);
  vialCap.position.set(-L.drawerW * 0.22, -L.drawerH * 0.25 + 0.038 * S, -L.drawerD * 0.48);
  vialCapGeo.dispose();

  const uchikoGeo = makeSmoothBlob(L.rPuff, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 11 });
  const uchikoBall = makeMesh('drawer_uchiko_ball', uchikoGeo, matSilk);
  uchikoBall.position.set(L.drawerW * 0.20, -L.drawerH * 0.25 + L.rPuff * 0.85, -L.drawerD * 0.46);
  uchikoGeo.dispose();

  drawerOff.add(drawerBox, drawerLiner, drawerFront, pullPlate, pullRing, oilVial, vialCap, uchikoBall);

  // 4. Twin Sculpted Upright Hashira Pillars + Brass Collars & Finials
  const pillarPts = [
    [-0.046 * S, 0],
    [0.046 * S, 0],
    [0.032 * S, L.pillarH * 0.22],
    [0.028 * S, L.pillarH * 0.78],
    [0.038 * S, L.pillarH],
    [-0.038 * S, L.pillarH],
    [-0.028 * S, L.pillarH * 0.78],
    [-0.032 * S, L.pillarH * 0.22]
  ];
  const pillarGeo = makeBeveledExtrude(pillarPts, 0.034 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  });
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.024 * S, 0.104 * S, 0.005 * S, 1, 2.8));
  const finialGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, 0.012 * S], [0.016 * S, 0.022 * S],
    [0.020 * S, 0.034 * S], [0.008 * S, 0.048 * S], [0, 0.052 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pillar = markNamedPart(makeMesh(`stand_pillar_${tag}`, pillarGeo, matWood));
    pillar.position.set(sgn * L.pillarX, L.pillarBotY, L.pillarZ);
    animGroup.add(pillar);

    const collar = makeMesh(`stand_pillar_collar_${tag}`, collarGeo, matTrim);
    collar.position.set(sgn * L.pillarX, L.plinthTopY + 0.016 * S, L.pillarZ);
    animGroup.add(collar);

    const finial = markNamedPart(makeMesh(`stand_pillar_finial_${tag}`, finialGeo, matTrim));
    finial.position.set(sgn * L.pillarX, L.pillarTopY - 0.004 * S, L.pillarZ);
    animGroup.add(finial);
  }
  pillarGeo.dispose();
  collarGeo.dispose();
  finialGeo.dispose();

  // 5. Horizontal U-Notch Sword Cradles + Velvet Liners + Brass Rivets (1 to 3 Tiers)
  const cradlePts = [
    [-0.022 * S, -0.024 * S],
    [0.032 * S, -0.028 * S],
    [0.088 * S, -0.022 * S],
    [0.096 * S, 0.022 * S],
    [0.080 * S, 0.024 * S],
    [0.072 * S, -0.002 * S],
    [0.052 * S, -0.002 * S],
    [0.044 * S, 0.024 * S],
    [0.028 * S, 0.022 * S],
    [-0.022 * S, 0.014 * S]
  ];
  const cradleGeo = makeBeveledExtrude(cradlePts, 0.044 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
  });
  const velvetPts = [
    [0, 0.019 * S, 0.044 * S],
    [0, 0.004 * S, 0.048 * S],
    [0, -0.001 * S, 0.062 * S],
    [0, 0.004 * S, 0.076 * S],
    [0, 0.019 * S, 0.080 * S]
  ];
  const velvetGeo = makeTaperedTube(velvetPts, 0.006 * S, 12, 8, {
    profile: 'strap', aspect: 3.4, normalHint: [1, 0, 0], capEnds: true
  });
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (let t = 0; t < L.tierCount; t++) {
    const tierIdx = t + 1;
    const tierY = L.cradleY0 + t * L.tierStepY;

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const cradle = markNamedPart(makeMesh(`stand_cradle_t${tierIdx}_${tag}`, cradleGeo, matWoodAlt));
      cradle.position.set(sgn * L.pillarX, tierY, L.pillarZ);
      animGroup.add(cradle);

      const liner = makeMesh(`stand_cradle_velvet_t${tierIdx}_${tag}`, velvetGeo, matVelvet);
      liner.position.set(sgn * L.pillarX, tierY + 0.004 * S, L.pillarZ);
      animGroup.add(liner);

      const rivet = makeMesh(`stand_cradle_rivet_t${tierIdx}_${tag}`, rivetGeo, matTrim);
      rivet.position.set(sgn * (L.pillarX + 0.024 * S), tierY - 0.008 * S, L.pillarZ + 0.062 * S);
      animGroup.add(rivet);
    }

    addSocket(`slot_${tierIdx}`, animGroup, [0, tierY + 0.014 * S, L.cradleZ], [0, 0, Math.PI * 0.5], {
      accepts: ['weapon_melee']
    });
  }
  cradleGeo.dispose();
  velvetGeo.dispose();
  rivetGeo.dispose();

  // 6. Central Carved Ranma Transom Panels + Dual-Sided Circular Kamon Medallions
  const spanW = L.standW - 0.012 * S;
  const lowerTransomY = L.plinthTopY + 0.056 * S;
  const lowerTransomGeo = makeRoundedBox(spanW, 0.032 * S, 0.024 * S, 0.005 * S, 2, L.smoothness);
  const lowerTransom = markNamedPart(makeMesh('stand_transom_lower', lowerTransomGeo, matWoodAlt));
  lowerTransom.position.set(0, lowerTransomY, L.pillarZ);
  animGroup.add(lowerTransom);
  lowerTransomGeo.dispose();

  const upperTransomY = L.pillarTopY - 0.056 * S;
  const hw = spanW * 0.5;
  const ranmaPts = [
    [-hw, -0.022 * S],
    [-hw * 0.38, -0.028 * S],
    [0, -0.044 * S],
    [hw * 0.38, -0.028 * S],
    [hw, -0.022 * S],
    [hw, 0.024 * S],
    [hw * 0.35, 0.034 * S],
    [0, 0.048 * S],
    [-hw * 0.35, 0.034 * S],
    [-hw, 0.024 * S]
  ];
  const upperTransomGeo = makeBeveledExtrude(ranmaPts, 0.022 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  });
  const upperTransom = markNamedPart(makeMesh('stand_transom_upper', upperTransomGeo, matWood));
  upperTransom.position.set(0, upperTransomY, L.pillarZ);
  animGroup.add(upperTransom);
  upperTransomGeo.dispose();

  const crestDiskGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCrest, 0], [L.rCrest, 0.010 * S], [L.rCrest * 0.90, 0.014 * S], [0, 0.014 * S]
  ], 18));
  const matKamonDecal = makeCanvasDecal('mat_stand_kamon_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#241D1B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E5B952';
    ctx2d.lineWidth = w * 0.055;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E5B952';
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
      const px = cx + Math.cos(a) * rad * 0.34;
      const py = cy + Math.sin(a) * rad * 0.34;
      ctx2d.beginPath();
      ctx2d.arc(px, py, rad * 0.21, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#241D1B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.38 });

  const crestFront = markNamedPart(makeMesh('stand_crest_front', crestDiskGeo, matTrim));
  crestFront.rotation.x = Math.PI * 0.5;
  crestFront.position.set(0, upperTransomY, L.pillarZ + 0.008 * S);
  animGroup.add(crestFront);

  const crestBack = makeMesh('stand_crest_back', crestDiskGeo, matTrim);
  crestBack.rotation.x = -Math.PI * 0.5;
  crestBack.position.set(0, upperTransomY, L.pillarZ - 0.008 * S);
  animGroup.add(crestBack);
  crestDiskGeo.dispose();

  mountSurfaceDecal('stand_kamon_front', crestFront, matKamonDecal, [L.rCrest * 1.72, L.rCrest * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('stand_kamon_back', crestBack, matKamonDecal, [L.rCrest * 1.72, L.rCrest * 1.72], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 7. Standard Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.plinthTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.46], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_stand_body',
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