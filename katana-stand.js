// Asset: katana_stand | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Ceremonial multi-tier Japanese katana-kake display stand with sliding care drawer and optional katanas.
export const meta = {
  id: 'katana_stand',
  name: 'Ceremonial Katana Stand',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['storage_display_case', 'openable_drawer', 'weapon_rack', 'customizable_colorway'],
  sceneTags: ['katana', 'sword', 'stand', 'japanese', 'museum', 'display', 'lacquer', 'furniture'],
  region: ['japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Plinth top surface for placing sword care tools, incense, or nameplate',
    interior_socket: 'Inside sliding maintenance drawer for uchiko kit or small pickups',
    slot_1: 'Bottom sword cradle tier for displaying a tanto, wakizashi, or katana',
    slot_2: 'Middle sword cradle tier for displaying a wakizashi or katana',
    slot_3: 'Top sword cradle tier for displaying a hero katana'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'urushi_crimson',
      options: ['urushi_crimson', 'obsidian_gold', 'hinoki_natural']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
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
    hasDisplaySwords: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Urushi Daisho Stand',
      values: { colorway: 'urushi_crimson', accentColor: '', standWidth: 0.62, tierCount: 2, hasDisplaySwords: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Hinoki Single Rack',
      values: { colorway: 'hinoki_natural', accentColor: '', standWidth: 0.48, tierCount: 1, hasDisplaySwords: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Imperial Three-Tier Display',
      values: { colorway: 'obsidian_gold', accentColor: '', standWidth: 0.80, tierCount: 3, hasDisplaySwords: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Gallery Spotlight Display',
      values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', standWidth: 0.66, tierCount: 2, hasDisplaySwords: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Empty Ceremonial Rack',
      values: { colorway: 'urushi_crimson', accentColor: '#00E5FF', standWidth: 0.72, tierCount: 3, hasDisplaySwords: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'samurai_armor_stand',
    'museum_glass_vitrine',
    'lacquered_scroll_cabinet',
    'japanese_andon_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['urushi_crimson', 'obsidian_gold', 'hinoki_natural'], 'urushi_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 0.48, 0.80, 0.62);
  const tierCount = clampInt(options.tierCount, 1, 3, 2);
  const hasDisplaySwords = options.hasDisplaySwords !== undefined ? Boolean(options.hasDisplaySwords) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, standWidth, tierCount, hasDisplaySwords, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    urushi_crimson: {
      lacquer: '#23191A', wood: '#5A3424', saya: '#7E1D24', velvet: '#9E222E',
      cord: '#2B3A55', brass: '#D6A64A', iron: '#353C46', glow: '#FF9E2C'
    },
    obsidian_gold: {
      lacquer: '#1B1E24', wood: '#3A322C', saya: '#242A36', velvet: '#6B1F2E',
      cord: '#C9A24B', brass: '#E4B752', iron: '#2A303A', glow: '#FF9E2C'
    },
    hinoki_natural: {
      lacquer: '#C49A6C', wood: '#9C734B', saya: '#3B2820', velvet: '#2E5B48',
      cord: '#3D2E28', brass: '#CFA049', iron: '#434A54', glow: '#FFF0A8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.urushi_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.042;
  const plinthBotH = 0.024;
  const plinthTopH = 0.026;
  const bayH = 0.088;
  const plinthH = plinthBotH + bayH + plinthTopH;
  const plinthTopY = footH + plinthH;
  const baseD = 0.26;
  const drawerW = standWidth * 0.58;
  const drawerH = 0.072;
  const drawerD = 0.19;
  const drawerStroke = 0.135;
  const bayInnerW = drawerW + 0.014;
  const sideWallW = (standWidth - bayInnerW) * 0.5;
  const tierStepY = 0.135;
  const firstTierY = plinthTopY + 0.135;
  const uprightH = 0.165 + tierCount * tierStepY;
  const uprightX = standWidth * 0.34;
  const uprightThick = 0.032;
  const uprightD = 0.14;
  const bayCenterY = footH + plinthBotH + bayH * 0.5;

  const L = strictLayout({
    standW: standWidth, baseD, footH, plinthBotH, plinthTopH, bayH, plinthH,
    plinthTopY, drawerW, drawerH, drawerD, drawerStroke, bayInnerW, sideWallW,
    tierStepY, firstTierY, uprightH, uprightX, uprightThick, uprightD, bayCenterY,
    tierCount, hasDisplaySwords
  });

  const lacquerRough = colorway === 'hinoki_natural' ? 0.64 : 0.40;
  const matLacquer = makeMat('mat_stand_lacquer', 'primary_surface', {
    color: pal.lacquer, roughness: lacquerRough, metalness: 0.04,
    clearcoat: colorway === 'hinoki_natural' ? 0.10 : 0.45, clearcoatRoughness: 0.22
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matSaya = makeMat('mat_katana_saya', 'secondary_trim', {
    color: pal.saya, roughness: 0.34, metalness: 0.06,
    clearcoat: 0.55, clearcoatRoughness: 0.18
  });
  const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCord = makeMat('mat_katana_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.urushi_crimson;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_lacquer) matByName.mat_stand_lacquer.color.set(p.lacquer);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_katana_saya) matByName.mat_katana_saya.color.set(p.saya);
    if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
    if (matByName.mat_katana_cord) matByName.mat_katana_cord.color.set(p.cord);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_glow) {
      matByName.mat_stand_glow.color.set(g);
      setDayEmissive(matByName.mat_stand_glow, g, 0.15);
      setNightEmissive(matByName.mat_stand_glow, g, 1.45);
    }
  });

  // 1. Stepped Plinth Base & Curved Feet
  const smooth = roleProfile.smoothness || 2.45;
  const plinthBot = markNamedPart(makeMesh('plinth_bottom_slab',
    makeRoundedBox(L.standW, L.plinthBotH, L.baseD, 0.008, 2, smooth), matLacquer));
  plinthBot.position.set(0, L.footH + L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);

  const plinthTop = markNamedPart(makeMesh('plinth_top_cap',
    makeRoundedBox(L.standW + 0.028, L.plinthTopH, L.baseD + 0.024, 0.009, 2, smooth), matLacquer));
  plinthTop.position.set(0, L.plinthTopY - L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTop);

  const sideWallGeo = makeRoundedBox(L.sideWallW, L.bayH + 0.004, L.baseD - 0.012, 0.006, 2, smooth);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wall = makeMesh(`plinth_side_wall_${tag}`, sideWallGeo, matLacquer);
    wall.position.set(sgn * (L.bayInnerW * 0.5 + L.sideWallW * 0.5), L.bayCenterY, 0);
    animGroup.add(wall);
  }
  sideWallGeo.dispose();

  const backPanelGeo = makeRecessedPanel(L.bayInnerW + 0.016, L.bayH + 0.004, 0.026, 0.016, 0.012, 0.004);
  const backPanel = markNamedPart(makeMesh('plinth_back_panel', backPanelGeo, matWood));
  backPanel.rotation.y = Math.PI;
  backPanel.position.set(0, L.bayCenterY, -L.baseD * 0.5 + 0.018);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const footPts = [
    [-0.042, 0], [0.042, 0], [0.036, 0.014], [0.024, 0.024],
    [0.030, L.footH + 0.008], [-0.030, L.footH + 0.008], [-0.024, 0.024], [-0.036, 0.014]
  ];
  const footGeo = makeBeveledExtrude(footPts, 0.044, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 });
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.032, 0.036, 0.006, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0055, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`stand_foot_${tag}`, footGeo, matLacquer);
      foot.position.set(sx * (L.standW * 0.5 - 0.056), 0, sz * (L.baseD * 0.5 - 0.044));
      animGroup.add(foot);

      const bracket = makeMesh(`plinth_brass_corner_${tag}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.standW * 0.5 + 0.002), L.plinthTopY - L.plinthTopH * 0.5, sz * (L.baseD * 0.5));
      animGroup.add(bracket);

      const rivet = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.standW * 0.5 - 0.008), L.plinthTopY - L.plinthTopH * 0.5, sz * (L.baseD * 0.5 + 0.018));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  // Subtle under-plinth gallery night accent strips
  const glowStripGeo = makeRoundedBox(L.standW * 0.72, 0.006, 0.008, 0.002, 1, 2.6);
  for (const [gTag, gz] of [['f', L.baseD * 0.5 - 0.014], ['b', -L.baseD * 0.5 + 0.014]]) {
    const strip = makeMesh(`plinth_glow_strip_${gTag}`, glowStripGeo, matGlow, false);
    strip.position.set(0, L.footH + 0.001, gz);
    animGroup.add(strip);
  }
  glowStripGeo.dispose();

  // 2. Sliding Maintenance Drawer (prismatic_slide) + Sword Care Kit
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_maintenance_pivot', animGroup, [0, L.bayCenterY, L.baseD * 0.5 - 0.012], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014, L.drawerH * 0.74, 0.004, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('stand_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerLiner = makeMesh('stand_drawer_liner',
    makeRoundedBox(L.drawerW - 0.032, 0.008, L.drawerD - 0.032, 0.003, 1, 2.4), matVelvet);
  drawerLiner.position.set(0, -L.drawerH * 0.5 + 0.022, -L.drawerD * 0.5);
  drawerOff.add(drawerLiner);

  const drawerFront = makeMesh('stand_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012, L.drawerH + 0.008, 0.018, 0.005, 2, 2.5)), matLacquer);
  drawerFront.position.set(0, 0, 0.006);
  drawerOff.add(drawerFront);

  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032, 0.014], [0.032, 0.014], [0.040, 0], [0.032, -0.014], [-0.032, -0.014], [-0.040, 0]],
    0.006, 0.002, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  const drawerEsc = makeMesh('stand_drawer_escutcheon', escGeo, matBrass);
  drawerEsc.position.set(0, 0, 0.017);
  const drawerPull = makeMesh('stand_drawer_ring', new THREE.TorusGeometry(0.014, 0.0035, 8, 14), matBrass);
  drawerPull.position.set(0, -0.004, 0.022);
  drawerPull.rotation.x = 0.25;
  drawerOff.add(drawerEsc, drawerPull);
  escGeo.dispose();

  // Miniature Sword-Care Kit inside drawer cavity (uchiko powder ball + choji oil vial + mekugi mallet)
  const rBall = 0.015;
  const uchikoGeo = makeLatheProfile([
    [0, 0], [0.006, 0.002], [0.006, 0.018], [0.009, 0.024],
    [rBall, 0.034], [rBall * 0.86, 0.046], [0, 0.052]
  ], 10);
  const uchiko = makeMesh('care_uchiko_ball', uchikoGeo, matVelvet);
  uchiko.position.set(-L.drawerW * 0.24, -L.drawerH * 0.5 + 0.026, -L.drawerD * 0.45);
  uchiko.rotation.z = -Math.PI * 0.42;
  drawerOff.add(uchiko);
  uchikoGeo.dispose();

  const rVial = 0.013;
  const vialGeo = makeLatheProfile([
    [0, 0], [rVial, 0], [rVial, 0.024], [0.006, 0.032], [0.006, 0.040], [0.008, 0.043], [0, 0.043]
  ], 10);
  const oilVial = makeMesh('care_choji_vial', vialGeo, matBrass);
  oilVial.position.set(L.drawerW * 0.24, -L.drawerH * 0.5 + 0.024, -L.drawerD * 0.42);
  drawerOff.add(oilVial);
  vialGeo.dispose();

  const malletHead = makeMesh('care_mekugi_mallet',
    makeRoundedBox(0.014, 0.014, 0.052, 0.004, 1, 2.5), matBrass);
  malletHead.position.set(0, -L.drawerH * 0.5 + 0.031, -L.drawerD * 0.52);
  malletHead.rotation.y = 0.18;
  drawerOff.add(malletHead);

  // 3. Sculpted Curved Uprights & Crescent Sword Cradles
  const uD = L.uprightD;
  const uH = L.uprightH;
  const uprightPts = [
    [-uD * 0.52, -0.012], [uD * 0.52, -0.012],
    [uD * 0.44, uH * 0.14], [uD * 0.30, uH * 0.42],
    [uD * 0.34, uH * 0.78], [uD * 0.44, uH * 0.94],
    [uD * 0.22, uH], [-uD * 0.22, uH],
    [-uD * 0.44, uH * 0.94], [-uD * 0.34, uH * 0.78],
    [-uD * 0.30, uH * 0.42], [-uD * 0.44, uH * 0.14]
  ];
  const uprightGeo = makeBeveledExtrude(uprightPts, L.uprightThick, 0.006, {
    axis: 'x', cornerRadius: 0.010, bevelSegments: 2
  });
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightThick + 0.014, 0.022, uD * 0.94, 0.005, 1, 2.8));

  const cradlePts = [
    [-0.044, -0.016], [0.044, -0.016], [0.048, 0.026], [0.034, 0.034],
    [0.024, 0.008], [0, 0.002], [-0.024, 0.008], [-0.034, 0.034], [-0.048, 0.026]
  ];
  const cradleGeo = makeBeveledExtrude(cradlePts, L.uprightThick + 0.010, 0.004, {
    axis: 'x', cornerRadius: 0.005, bevelSegments: 1
  });
  const padGeo = makeRoundedBox(L.uprightThick + 0.014, 0.008, 0.044, 0.003, 1, 2.4);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ux = sgn * L.uprightX;
    const upright = markNamedPart(makeMesh(`katana_upright_${tag}`, uprightGeo, matLacquer));
    upright.position.set(ux, L.plinthTopY, 0);
    animGroup.add(upright);

    const baseCollar = makeMesh(`upright_base_collar_${tag}`, collarGeo, matBrass);
    baseCollar.position.set(ux, L.plinthTopY + 0.012, 0);
    animGroup.add(baseCollar);

    for (let t = 0; t < L.tierCount; t++) {
      const ty = L.firstTierY + t * L.tierStepY;
      const cradle = makeMesh(`katana_cradle_${tag}_${t + 1}`, cradleGeo, matLacquer);
      cradle.position.set(ux, ty, 0.012);
      const pad = makeMesh(`katana_cradle_pad_${tag}_${t + 1}`, padGeo, matVelvet);
      pad.position.set(ux, ty + 0.004, 0.012);
      animGroup.add(cradle, pad);
    }
  }
  uprightGeo.dispose(); collarGeo.dispose(); cradleGeo.dispose(); padGeo.dispose();

  // 4. Stretcher Rail, Karahafu Crest Board & Front/Back Medallions
  const spanW = L.uprightX * 2 - L.uprightThick + 0.016;
  const lowerRail = markNamedPart(makeMesh('katana_lower_rail',
    makeRoundedBox(spanW, 0.028, 0.034, 0.006, 2, smooth), matLacquer));
  lowerRail.position.set(0, L.plinthTopY + 0.042, 0);
  animGroup.add(lowerRail);

  const crestW = spanW * 0.96;
  const crestPts = [
    [-crestW * 0.5, -0.034], [crestW * 0.5, -0.034],
    [crestW * 0.5, 0.018], [crestW * 0.24, 0.028],
    [0, 0.046], [-crestW * 0.24, 0.028], [-crestW * 0.5, 0.018]
  ];
  const crestGeo = makeBeveledExtrude(crestPts, 0.022, 0.005, {
    axis: 'z', cornerRadius: 0.008, bevelSegments: 2
  });
  const crestBoard = markNamedPart(makeMesh('katana_crest_board', crestGeo, matLacquer));
  crestBoard.position.set(0, L.plinthTopY + 0.088, -0.016);
  animGroup.add(crestBoard);
  crestGeo.dispose();

  const rMedallion = 0.030;
  const medGeo = makeLatheProfile([
    [0, 0], [rMedallion, 0], [rMedallion, 0.008], [rMedallion * 0.88, 0.012], [0, 0.012]
  ], 18);
  const frontMed = markNamedPart(makeMesh('crest_kamon_medallion', medGeo, matBrass));
  frontMed.rotation.x = Math.PI * 0.5;
  frontMed.position.set(0, L.plinthTopY + 0.090, -0.003);
  animGroup.add(frontMed);
  medGeo.dispose();

  const matKamonDecal = makeCanvasDecal('mat_kamon_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
    ctx2d.fillStyle = '#1C1414';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * rad * 0.42, cy + Math.sin(a) * rad * 0.42, rad * 0.24, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1C1414';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('crest_kamon_decal', frontMed, matKamonDecal, [rMedallion * 1.72, rMedallion * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
  });

  const crestGem = makeMesh('crest_accent_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075, 0))), matGlow, false);
  crestGem.position.set(0, L.plinthTopY + 0.122, -0.002);
  animGroup.add(crestGem);

  // Back-view museum plaque on plinth back panel (-Z) for 360-degree polish
  const matRearPlaque = makeCanvasDecal('mat_rear_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6A64A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8C56E';
    ctx2d.font = 'bold 30px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KATANA-KAKE', w * 0.5, h * 0.38, w - 44);
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('EDO GALLERY COLLECTION', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.30 });

  mountSurfaceDecal('plinth_rear_plaque', backPanel, matRearPlaque, [L.drawerW * 0.62, L.bayH * 0.62], {
    face: '-z', surfaceOffset: 0.0045, parent: animGroup
  });

  // 5. Optional Displayed Ceremonial Katanas (1-3 tiers, peacetime hilt-left orientation)
  if (L.hasDisplaySwords) {
    const tsubaPts = [
      [-0.032, -0.022], [-0.022, -0.036], [0.022, -0.036], [0.032, -0.022],
      [0.032, 0.022], [0.022, 0.036], [-0.022, 0.036], [-0.032, 0.022]
    ];
    const tsubaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tsubaPts, 0.009, 0.0025, {
      axis: 'x', cornerRadius: 0.008, bevelSegments: 1
    }));

    const lenRatios = L.tierCount === 3 ? [1.06, 1.28, 1.48] : (L.tierCount === 2 ? [1.22, 1.48] : [1.46]);

    for (let t = 0; t < L.tierCount; t++) {
      const ty = L.firstTierY + t * L.tierStepY + 0.017;
      const totalLen = L.standW * lenRatios[t];
      const hiltLen = totalLen * 0.27;
      const sayaLen = totalLen - hiltLen;
      const tsubaX = -totalLen * 0.5 + hiltLen;
      const tipX = totalLen * 0.5;
      const bowY = 0.016 + t * 0.004;

      const evalArcY = (x) => {
        const u = (x - 0) / (totalLen * 0.5);
        return ty + bowY * u * u;
      };

      const sayaPts = [];
      for (let i = 0; i <= 6; i++) {
        const x = tsubaX + 0.008 + (sayaLen - 0.008) * (i / 6);
        sayaPts.push([x, evalArcY(x), 0.012]);
      }
      const sayaGeo = makeTaperedTube(sayaPts, [0.014, 0.0135, 0.013, 0.0125, 0.012, 0.011, 0.0095], 12, 10, {
        profile: 'd_trim', aspect: 1.38, normalHint: [0, 1, 0]
      });
      const sayaMesh = markNamedPart(makeMesh(`katana_saya_${t + 1}`, sayaGeo, matSaya));
      animGroup.add(sayaMesh);
      sayaGeo.dispose();

      // Brass kojiri tip cap & koiguchi mouth collar
      const kojiriGeo = makeLatheProfile([[0, 0], [0.011, 0], [0.010, 0.022], [0.007, 0.030], [0, 0.032]], 10, [1.0, 1.0, 1.35]);
      const kojiri = makeMesh(`katana_kojiri_${t + 1}`, kojiriGeo, matBrass);
      kojiri.rotation.z = -Math.PI * 0.5 + 0.06;
      kojiri.position.set(tipX - 0.024, evalArcY(tipX - 0.024), 0.012);
      animGroup.add(kojiri);
      kojiriGeo.dispose();

      const koiguchi = makeMesh(`katana_koiguchi_${t + 1}`,
        makeRoundedBox(0.018, 0.036, 0.026, 0.004, 1, 2.6), matBrass);
      koiguchi.position.set(tsubaX + 0.016, evalArcY(tsubaX + 0.016), 0.012);
      animGroup.add(koiguchi);

      // Sageo braided silk cord wrap around scabbard
      const sageoX = tsubaX + sayaLen * 0.24;
      const sageoPts = [
        [sageoX - 0.032, evalArcY(sageoX - 0.032), 0.012],
        [sageoX, evalArcY(sageoX), 0.012],
        [sageoX + 0.032, evalArcY(sageoX + 0.032), 0.012]
      ];
      const sageoGeo = makeTaperedTube(sageoPts, 0.0155, 6, 10, {
        profile: 'd_trim', aspect: 1.42, normalHint: [0, 1, 0]
      });
      const sageo = makeMesh(`katana_sageo_${t + 1}`, sageoGeo, matCord);
      animGroup.add(sageo);
      sageoGeo.dispose();

      // Ornate Tsuba Handguard
      const tsuba = markNamedPart(makeMesh(`katana_tsuba_${t + 1}`, tsubaGeo, matIron));
      tsuba.position.set(tsubaX, evalArcY(tsubaX), 0.012);
      animGroup.add(tsuba);

      // Tsuka Wrapped Hilt + Brass Kashira Pommel
      const hiltPts = [];
      for (let i = 0; i <= 4; i++) {
        const x = tsubaX - 0.006 - (hiltLen - 0.014) * (i / 4);
        hiltPts.push([x, evalArcY(x), 0.012]);
      }
      const hiltGeo = makeTaperedTube(hiltPts, [0.0135, 0.0128, 0.0122, 0.0126, 0.0132], 8, 10, {
        profile: 'd_trim', aspect: 1.32, normalHint: [0, 1, 0]
      });
      const hilt = markNamedPart(makeMesh(`katana_tsuka_${t + 1}`, hiltGeo, matCord));
      animGroup.add(hilt);
      hiltGeo.dispose();

      const pommelX = -totalLen * 0.5 + 0.008;
      const kashira = makeMesh(`katana_kashira_${t + 1}`,
        bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.034, 0.025, 0.005, 1, 2.6)), matBrass);
      kashira.position.set(pommelX, evalArcY(pommelX), 0.012);
      animGroup.add(kashira);
    }
    tsubaGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.plinthTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.010, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  for (let t = 0; t < L.tierCount; t++) {
    addSocket(`slot_${t + 1}`, animGroup, [0, L.firstTierY + t * L.tierStepY + 0.016, 0.012], [0, 0, 0], {
      accepts: ['weapon_melee', 'prop_small']
    });
  }

  addAutoCollider(animGroup, { name: 'col_katana_stand_main', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(drawerOff, { name: 'col_katana_stand_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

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