// Asset: katana_sword_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted Japanese katanakake sword display stand with sliding care drawer & optional sheathed daisho/tanto set

export const meta = {
  id: 'katana_sword_rack',
  name: 'Katana Sword Rack',
  pack: 'interior',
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
  affordances: ['placeable_floor', 'weapon_display_rack', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['katana', 'sword', 'rack', 'katanakake', 'dojo', 'japanese', 'furniture', 'display'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Top katana cradle slot for full-length blade or scabbard',
    slot_2: 'Middle wakizashi cradle slot',
    slot_3: 'Lower tanto cradle slot (active on 3-tier racks)',
    tabletop_center: 'Top center of base plinth deck for small dojo ornaments',
    interior_socket: 'Inside sliding sword-care drawer for oil bottle, uchiko ball, or small pickups'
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
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.68,
      max: 0.96,
      step: 0.04
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasMountedSwords: {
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
      label: 'Urushi Crimson 3-Tier Katanakake',
      values: { colorway: 'urushi_crimson', accentColor: '', rackWidth: 0.80, tierCount: 3, hasMountedSwords: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty 2-Tier Stand',
      values: { colorway: 'obsidian_gold', accentColor: '', rackWidth: 0.68, tierCount: 2, hasMountedSwords: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Daimyo Display Rack',
      values: { colorway: 'urushi_crimson', accentColor: '', rackWidth: 0.96, tierCount: 3, hasMountedSwords: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Dojo Lantern Night Stand',
      values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', rackWidth: 0.84, tierCount: 3, hasMountedSwords: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Hinoki Two-Sword Daisho Stand',
      values: { colorway: 'hinoki_natural', accentColor: '#C93B4B', rackWidth: 0.76, tierCount: 2, hasMountedSwords: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'samurai_armor_stand',
    'japanese_shoji_screen',
    'dojo_andon_lantern',
    'tatami_low_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['urushi_crimson', 'obsidian_gold', 'hinoki_natural'], 'urushi_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.68, 0.96, 0.80);
  const tierCount = clampInt(options.tierCount, 2, 3, 3);
  const hasMountedSwords = options.hasMountedSwords !== undefined ? Boolean(options.hasMountedSwords) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, tierCount, hasMountedSwords, openAmount, nightMode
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
    urushi_crimson: {
      frame: '#3A191B', trim: '#D4A24C', lacquer: '#7B1E26',
      velvet: '#9E2A2B', wrap: '#272932', saya: '#24181B',
      oil: '#C98A32', paper: '#FFF2D6', glow: '#FF9E2C'
    },
    obsidian_gold: {
      frame: '#23262E', trim: '#E0B24C', lacquer: '#343A46',
      velvet: '#6E2233', wrap: '#3B2820', saya: '#1C222B',
      oil: '#D49A3A', paper: '#F5EFE2', glow: '#FFB84D'
    },
    hinoki_natural: {
      frame: '#B88B5A', trim: '#C69644', lacquer: '#6E4726',
      velvet: '#2E5B45', wrap: '#2A384C', saya: '#4B2822',
      oil: '#B87A2B', paper: '#FFF7E8', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.urushi_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rackW = rackWidth * S;
  const plinthW = rackW * 0.94;
  const plinthD = 0.34 * S;
  const footH = 0.052 * S;
  const footLen = 0.38 * S;
  const footW = 0.056 * S;
  const plinthBotY = footH - 0.010 * S;
  const plinthH = 0.165 * S;
  const plinthTopY = plinthBotY + plinthH;
  const uprightX = rackW * 0.26;
  const uprightW = 0.044 * S;
  const uprightD = 0.088 * S;
  const tierSpacing = 0.175 * S;
  const lowestTierY = plinthTopY + 0.19 * S;
  const topTierY = lowestTierY + (tierCount - 1) * tierSpacing;
  const uprightH = (topTierY - plinthTopY) + 0.125 * S;
  const drawerW = plinthW * 0.54;
  const drawerH = 0.095 * S;
  const drawerD = plinthD - 0.075 * S;
  const drawerStroke = 0.19 * S;
  const drawerY = plinthBotY + plinthH * 0.50;
  const rMedallion = 0.048 * S;
  const rBottle = 0.022 * S;
  const rUchiko = 0.024 * S;

  const L = strictLayout({
    S, rackW, plinthW, plinthD, footH, footLen, footW,
    plinthBotY, plinthH, plinthTopY, uprightX, uprightW, uprightD,
    tierSpacing, lowestTierY, topTierY, uprightH,
    drawerW, drawerH, drawerD, drawerStroke, drawerY,
    rMedallion, rBottle, rUchiko
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matFrame = makeMat('mat_rack_frame', 'wood_natural', {
    color: pal.frame, roughness: colorway === 'hinoki_natural' ? 0.72 : 0.44, metalness: 0.04
  });
  const matLacquer = makeMat('mat_rack_lacquer', 'primary_surface', {
    color: pal.lacquer, roughness: 0.36, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.25
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matVelvet = makeMat('mat_rack_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matSaya = makeMat('mat_sword_saya', 'secondary_trim', {
    color: pal.saya, roughness: 0.22, metalness: 0.08, clearcoat: 0.50, clearcoatRoughness: 0.16
  });
  const matWrap = makeMat('mat_sword_wrap', 'cloth_accent', {
    color: pal.wrap, roughness: 0.80, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matOil = makeMat('mat_care_oil', 'glass_clear', {
    color: pal.oil, roughness: 0.14, metalness: 0.12
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: pal.paper, roughness: 0.48, metalness: 0.0,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.urushi_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_lacquer) matByName.mat_rack_lacquer.color.set(p.lacquer);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.trim);
    if (matByName.mat_rack_velvet) matByName.mat_rack_velvet.color.set(p.velvet);
    if (matByName.mat_sword_saya) matByName.mat_sword_saya.color.set(p.saya);
    if (matByName.mat_sword_wrap) matByName.mat_sword_wrap.color.set(p.wrap);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(p.paper);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Sculpted upturned sled feet + brass end shoes
  const footPts = [
    [-L.footLen * 0.50, 0.018 * S],
    [-L.footLen * 0.42, 0.0],
    [L.footLen * 0.42, 0.0],
    [L.footLen * 0.50, 0.018 * S],
    [L.footLen * 0.46, L.footH + 0.014 * S],
    [L.footLen * 0.36, L.footH],
    [-L.footLen * 0.36, L.footH],
    [-L.footLen * 0.46, L.footH + 0.014 * S]
  ];
  const sledFootGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footPts, L.footW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.008 * S, 0.036 * S, 0.038 * S, 0.007 * S, 2, smooth));
  const footOffsetX = L.plinthW * 0.41;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const foot = markNamedPart(makeMesh(`rack_sled_foot_${tag}`, sledFootGeo, matFrame));
    foot.position.set(sgn * footOffsetX, 0, 0);
    animGroup.add(foot);

    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`rack_foot_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, footShoeGeo, matBrass);
      shoe.position.set(sgn * footOffsetX, L.footH * 0.62, sz * (L.footLen * 0.455));
      animGroup.add(shoe);
    }
  }
  sledFootGeo.dispose();
  footShoeGeo.dispose();

  // 2. Plinth cabinet housing (hollow front bay for sliding care drawer + recessed rear panel)
  const deckThick = 0.028 * S;
  const plinthBottom = markNamedPart(makeMesh('rack_plinth_bottom', makeRoundedBox(L.plinthW, deckThick, L.plinthD, 0.009 * S, 2, smooth), matFrame));
  plinthBottom.position.set(0, L.plinthBotY + deckThick * 0.5, 0);
  const plinthTop = markNamedPart(makeMesh('rack_plinth_top', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.024 * S, deckThick + 0.006 * S, L.plinthD + 0.024 * S, 0.011 * S, 2, smooth)), matLacquer));
  plinthTop.position.set(0, L.plinthTopY - (deckThick + 0.006 * S) * 0.5, 0);
  animGroup.add(plinthBottom, plinthTop);

  const wallH = L.plinthH - deckThick * 1.8;
  const wallThick = 0.032 * S;
  const sideWallGeo = makeRoundedBox(wallThick, wallH, L.plinthD - 0.028 * S, 0.007 * S, 1, smooth);
  const frontCheekW = (L.plinthW - L.drawerW) * 0.5 - 0.012 * S;
  const frontCheekGeo = makeRoundedBox(frontCheekW, wallH, 0.032 * S, 0.007 * S, 1, smooth);
  const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.014 * S, 0.005 * S, 1, smooth));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wall = makeMesh(`rack_plinth_wall_${tag}`, sideWallGeo, matFrame);
    wall.position.set(sgn * (L.plinthW * 0.5 - wallThick * 0.5 - 0.006 * S), L.drawerY, 0);
    const cheek = makeMesh(`rack_plinth_cheek_${tag}`, frontCheekGeo, matLacquer);
    cheek.position.set(sgn * (L.drawerW * 0.5 + frontCheekW * 0.5 + 0.008 * S), L.drawerY, L.plinthD * 0.5 - 0.022 * S);
    const rBrk = makeMesh(`rack_rear_bracket_${tag}`, rearBracketGeo, matBrass);
    rBrk.position.set(sgn * (L.plinthW * 0.44), L.drawerY, -L.plinthD * 0.5 - 0.002 * S);
    animGroup.add(wall, cheek, rBrk);
  }
  sideWallGeo.dispose();
  frontCheekGeo.dispose();
  rearBracketGeo.dispose();

  const plinthBack = markNamedPart(makeMesh('rack_plinth_back', makeRecessedPanel(L.plinthW - 0.04 * S, wallH + 0.008 * S, 0.028 * S, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matFrame));
  plinthBack.position.set(0, L.drawerY, -L.plinthD * 0.5 + 0.018 * S);
  animGroup.add(plinthBack);

  // 3. Sliding Sword-Care Drawer (prismatic_slide) + Uchiko & Choji Oil Kit
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_care_pivot', animGroup, [0, L.drawerY, L.plinthD * 0.5 - 0.016 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh('rack_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matFrame));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh('rack_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.007 * S, 2, smooth)), matLacquer);
  drawerFront.position.set(0, 0, 0.006 * S);
  const pullPlate = makeMesh('rack_drawer_pull_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, smooth)), matBrass);
  pullPlate.position.set(0, 0, 0.019 * S);
  const pullRing = makeMesh('rack_drawer_pull_ring', new THREE.TorusGeometry(0.017 * S, 0.0045 * S, 8, 14), matBrass);
  pullRing.position.set(0, -0.005 * S, 0.027 * S);
  const velvetPad = makeMesh('rack_drawer_velvet', makeRoundedBox(L.drawerW - 0.040 * S, 0.008 * S, L.drawerD - 0.040 * S, 0.003 * S, 1, smooth), matVelvet);
  velvetPad.position.set(0, -L.drawerH * 0.24, -L.drawerD * 0.5);
  drawerOff.add(drawerBox, drawerFront, pullPlate, pullRing, velvetPad);

  const floorY = -L.drawerH * 0.20;
  const bottleGeo = makeLatheProfile([
    [0, 0], [L.rBottle, 0], [L.rBottle * 1.05, 0.030 * S],
    [L.rBottle * 0.45, 0.044 * S], [L.rBottle * 0.48, 0.056 * S], [0, 0.056 * S]
  ], 12);
  const oilBottle = makeMesh('care_choji_oil_bottle', bottleGeo, matOil);
  oilBottle.position.set(-L.drawerW * 0.24, floorY, -L.drawerD * 0.52);
  const oilCap = makeMesh('care_choji_oil_cap', makeLatheProfile([[0, 0], [L.rBottle * 0.36, 0], [L.rBottle * 0.42, 0.012 * S], [0, 0.012 * S]], 10), matFrame);
  oilCap.position.set(-L.drawerW * 0.24, floorY + 0.054 * S, -L.drawerD * 0.52);
  const uchikoBall = makeMesh('care_uchiko_ball', makeSmoothBlob(L.rUchiko, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.5, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 11 }), matLanternGlow, false);
  uchikoBall.position.set(0.01 * S, floorY + L.rUchiko * 0.85, -L.drawerD * 0.46);
  const uchikoStick = makeMesh('care_uchiko_handle', makeLatheProfile([[0, 0], [0.006 * S, 0], [0.008 * S, 0.058 * S], [0, 0.058 * S]], 8), matFrame);
  uchikoStick.rotation.z = Math.PI * 0.46;
  uchikoStick.position.set(0.028 * S, floorY + L.rUchiko * 0.85, -L.drawerD * 0.46);
  const silkCloth = makeMesh('care_cleaning_cloth', makeRoundedBox(0.088 * S, 0.016 * S, 0.072 * S, 0.006 * S, 2, 2.2), matVelvet);
  silkCloth.position.set(L.drawerW * 0.24, floorY + 0.008 * S, -L.drawerD * 0.50);
  silkCloth.rotation.y = 0.08;
  drawerOff.add(oilBottle, oilCap, uchikoBall, uchikoStick, silkCloth);
  bottleGeo.dispose();

  // 4. Sculpted Twin Uprights, Curved Cradles & Finial Caps
  const pillarPts = [
    [-L.uprightD * 0.62, -0.016 * S],
    [L.uprightD * 0.62, -0.016 * S],
    [L.uprightD * 0.44, L.uprightH * 0.16],
    [L.uprightD * 0.36, L.uprightH * 0.52],
    [L.uprightD * 0.46, L.uprightH * 0.94],
    [L.uprightD * 0.18, L.uprightH + 0.022 * S],
    [-L.uprightD * 0.28, L.uprightH + 0.016 * S],
    [-L.uprightD * 0.46, L.uprightH * 0.88],
    [-L.uprightD * 0.36, L.uprightH * 0.50],
    [-L.uprightD * 0.44, L.uprightH * 0.16]
  ];
  const uprightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pillarPts, L.uprightW, 0.007 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW + 0.012 * S, 0.028 * S, L.uprightD * 0.72, 0.008 * S, 2, smooth));

  const cradlePts = [
    [-0.034 * S, -0.028 * S],
    [0.034 * S, -0.028 * S],
    [0.044 * S, 0.012 * S],
    [0.032 * S, 0.020 * S],
    [0.020 * S, -0.002 * S],
    [0.0, -0.010 * S],
    [-0.020 * S, -0.002 * S],
    [-0.032 * S, 0.020 * S],
    [-0.044 * S, 0.012 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, L.uprightW + 0.010 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const cradlePadGeo = makeRoundedBox(L.uprightW + 0.014 * S, 0.008 * S, 0.036 * S, 0.003 * S, 1, smooth);

  const tierYs = [];
  for (let ti = 0; ti < tierCount; ti++) {
    tierYs.push(L.lowestTierY + ti * L.tierSpacing);
  }

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.uprightX;
    const upright = markNamedPart(makeMesh(`rack_upright_${tag}`, uprightGeo, matFrame));
    upright.position.set(px, L.plinthTopY, 0);
    const finial = makeMesh(`rack_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(px, L.plinthTopY + L.uprightH + 0.014 * S, -0.004 * S);
    animGroup.add(upright, finial);

    for (let ti = 0; ti < tierCount; ti++) {
      const cy = tierYs[ti];
      const cradle = makeMesh(`rack_cradle_${tag}_${ti + 1}`, cradleGeo, matLacquer);
      cradle.position.set(px, cy - 0.010 * S, 0.032 * S);
      const pad = makeMesh(`rack_cradle_pad_${tag}_${ti + 1}`, cradlePadGeo, matVelvet);
      pad.position.set(px, cy - 0.018 * S, 0.032 * S);
      animGroup.add(cradle, pad);
    }
  }
  uprightGeo.dispose();
  finialGeo.dispose();
  cradleGeo.dispose();
  cradlePadGeo.dispose();

  // 5. Crossbeams, Tenon Pegs, Kamon Crest Medallion & Rear Lattice
  const lowBeamY = L.plinthTopY + 0.085 * S;
  const lowBeam = markNamedPart(makeMesh('rack_stretcher_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.uprightX * 2 + L.uprightW * 2.1, 0.044 * S, 0.034 * S, 0.008 * S, 2, smooth)), matFrame));
  lowBeam.position.set(0, lowBeamY, -0.006 * S);

  const midBeamY = tierCount === 3 ? (tierYs[0] + tierYs[1]) * 0.5 : (L.plinthTopY + tierYs[0]) * 0.56;
  const midBeam = markNamedPart(makeMesh('rack_crossbeam_crest', bakeConvexEdgeHighlight(makeRoundedBox(L.uprightX * 2 + L.uprightW * 1.4, 0.068 * S, 0.032 * S, 0.009 * S, 2, smooth)), matLacquer));
  midBeam.position.set(0, midBeamY, -0.008 * S);
  animGroup.add(lowBeam, midBeam);

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.074 * S, 0.040 * S, 0.005 * S, 1, smooth));
  const tenonGeo = makeRoundedBox(0.020 * S, 0.026 * S, 0.022 * S, 0.005 * S, 1, smooth);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const collar = makeMesh(`rack_beam_collar_${tag}`, collarGeo, matBrass);
    collar.position.set(sgn * (L.uprightX - L.uprightW * 0.85), midBeamY, -0.008 * S);
    const peg = makeMesh(`rack_tenon_peg_${tag}`, tenonGeo, matBrass);
    peg.position.set(sgn * (L.uprightX + L.uprightW * 1.05), lowBeamY, -0.006 * S);
    animGroup.add(collar, peg);
  }
  collarGeo.dispose();
  tenonGeo.dispose();

  // Rear lattice bars on -Z for 360-degree back_34 polish
  for (const [si, sx] of [[-0.10, -0.10], [0.10, 0.10]].entries()) {
    makeStrutBetween(`rack_rear_lattice_${si + 1}`, [sx[0] * L.rackW, lowBeamY, -0.018 * S], [sx[1] * L.rackW, midBeamY, -0.018 * S], 0.010 * S, matBrass, {
      parent: animGroup, embed: 0.012 * S
    });
  }

  // Front circular Kamon Crest Medallion + 256px circular decal
  const medPts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.018 * S, 0.005 * S, {
    axis: 'z', bevelSegments: 2
  }));
  const medMesh = markNamedPart(makeMesh('rack_kamon_medallion', medGeo, matBrass));
  medMesh.position.set(0, midBeamY, 0.012 * S);
  animGroup.add(medMesh);
  medGeo.dispose();

  const matKamonDecal = makeCanvasDecal('mat_rack_kamon_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#2B1114';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = w * 0.055;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    for (let k = 0; k < 3; k++) {
      const ang = (k * Math.PI * 2) / 3 - Math.PI * 0.5;
      const px = cx + Math.cos(ang) * rad * 0.34;
      const py = cy + Math.sin(ang) * rad * 0.34;
      ctx2d.beginPath();
      ctx2d.arc(px, py, rad * 0.21, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#2B1114';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('rack_kamon_decal', medMesh, matKamonDecal, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Twin Mini Dojo Andon Accent Lanterns on Plinth Wings (localized nightEmissive)
  const lanternX = L.plinthW * 0.41;
  const lanternBaseGeo = makeRoundedBox(0.072 * S, 0.016 * S, 0.072 * S, 0.005 * S, 1, smooth);
  const lanternCoreGeo = makeRoundedBox(0.044 * S, 0.078 * S, 0.044 * S, 0.006 * S, 1, 2.4);
  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.050 * S, 0], [0.046 * S, 0.010 * S], [0.014 * S, 0.030 * S], [0, 0.032 * S]
  ], 4);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lx = sgn * lanternX;
    const lz = -0.02 * S;
    const baseY = L.plinthTopY;
    const lBase = makeMesh(`dojo_lantern_base_${tag}`, lanternBaseGeo, matFrame);
    lBase.position.set(lx, baseY + 0.006 * S, lz);
    const lCore = markNamedPart(makeMesh(`dojo_lantern_core_${tag}`, lanternCoreGeo, matLanternGlow, false));
    lCore.position.set(lx, baseY + 0.052 * S, lz);
    const lCap = makeMesh(`dojo_lantern_cap_${tag}`, lanternCapGeo, matFrame);
    lCap.position.set(lx, baseY + 0.090 * S, lz);
    lCap.rotation.y = Math.PI * 0.25;
    animGroup.add(lBase, lCore, lCap);

    for (const cx of [-1, 1]) {
      for (const cz of [-1, 1]) {
        makeStrutBetween(
          `dojo_lantern_post_${tag}_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'f' : 'b'}`,
          [lx + cx * 0.025 * S, baseY + 0.008 * S, lz + cz * 0.025 * S],
          [lx + cx * 0.025 * S, baseY + 0.096 * S, lz + cz * 0.025 * S],
          0.004 * S, matBrass, { parent: animGroup, embed: 0.004 * S }
        );
      }
    }
  }
  lanternBaseGeo.dispose();
  lanternCoreGeo.dispose();
  lanternCapGeo.dispose();

  // 7. Optional Mounted Sheathed Swords (Katana, Wakizashi, optional Tanto)
  if (hasMountedSwords) {
    const swordSpecs = tierCount === 3
      ? [
          { name: 'tanto', tierIdx: 0, xTip: L.rackW * 0.34, xTsuba: -L.rackW * 0.30, xPommel: -L.rackW * 0.43, sori: 0.006 * S, rSaya: 0.0125 * S, rTsuka: 0.011 * S },
          { name: 'wakizashi', tierIdx: 1, xTip: L.rackW * 0.44, xTsuba: -L.rackW * 0.33, xPommel: -L.rackW * 0.51, sori: 0.010 * S, rSaya: 0.0145 * S, rTsuka: 0.0125 * S },
          { name: 'katana', tierIdx: 2, xTip: L.rackW * 0.54, xTsuba: -L.rackW * 0.35, xPommel: -L.rackW * 0.58, sori: 0.014 * S, rSaya: 0.0160 * S, rTsuka: 0.0135 * S }
        ]
      : [
          { name: 'wakizashi', tierIdx: 0, xTip: L.rackW * 0.44, xTsuba: -L.rackW * 0.33, xPommel: -L.rackW * 0.51, sori: 0.010 * S, rSaya: 0.0145 * S, rTsuka: 0.0125 * S },
          { name: 'katana', tierIdx: 1, xTip: L.rackW * 0.54, xTsuba: -L.rackW * 0.35, xPommel: -L.rackW * 0.58, sori: 0.014 * S, rSaya: 0.0160 * S, rTsuka: 0.0135 * S }
        ];

    const tsubaPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const lobe = 1 + 0.08 * Math.cos(a * 4);
      tsubaPts.push([Math.cos(a) * 0.026 * S * lobe, Math.sin(a) * 0.036 * S * lobe]);
    }
    const tsubaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tsubaPts, 0.009 * S, 0.0025 * S, {
      axis: 'x', bevelSegments: 1
    }));

    for (const sw of swordSpecs) {
      const cy = tierYs[sw.tierIdx];
      const sz = 0.032 * S;
      const evalSoriY = (x) => cy + sw.sori * (((x * x) / (L.uprightX * L.uprightX)) - 1);

      const sayaPts = [];
      for (let i = 0; i <= 8; i++) {
        const x = sw.xTsuba + (sw.xTip - sw.xTsuba) * (i / 8);
        sayaPts.push([x, evalSoriY(x), sz]);
      }
      const sayaGeo = makeTaperedTube(sayaPts, [sw.rSaya, sw.rSaya * 0.96, sw.rSaya * 0.88], 14, 10, {
        profile: 'round', aspect: 1.42, normalHint: [0, 1, 0], capEnds: true
      });
      const sayaMesh = markNamedPart(makeMesh(`sword_${sw.name}_saya`, sayaGeo, matSaya));
      animGroup.add(sayaMesh);
      sayaGeo.dispose();

      const tsukaPts = [];
      for (let i = 0; i <= 5; i++) {
        const x = sw.xPommel + (sw.xTsuba - sw.xPommel) * (i / 5);
        tsukaPts.push([x, evalSoriY(x), sz]);
      }
      const tsukaGeo = makeTaperedTube(tsukaPts, [sw.rTsuka * 0.92, sw.rTsuka, sw.rTsuka * 1.04], 10, 10, {
        profile: 'round', aspect: 1.38, normalHint: [0, 1, 0], capEnds: true
      });
      const tsukaMesh = markNamedPart(makeMesh(`sword_${sw.name}_tsuka`, tsukaGeo, matWrap));
      animGroup.add(tsukaMesh);
      tsukaGeo.dispose();

      const tsubaY = evalSoriY(sw.xTsuba);
      const tsuba = makeMesh(`sword_${sw.name}_tsuba`, tsubaGeo, matBrass);
      tsuba.position.set(sw.xTsuba, tsubaY, sz);
      tsuba.rotation.z = -0.06;

      const koiguchi = makeMesh(`sword_${sw.name}_koiguchi`, makeRoundedBox(0.018 * S, sw.rSaya * 2.95, sw.rSaya * 2.15, 0.004 * S, 1, smooth), matBrass);
      koiguchi.position.set(sw.xTsuba + 0.012 * S, evalSoriY(sw.xTsuba + 0.012 * S), sz);

      const kojiri = makeMesh(`sword_${sw.name}_kojiri`, makeRoundedBox(0.024 * S, sw.rSaya * 2.55, sw.rSaya * 1.88, 0.006 * S, 1, smooth), matBrass);
      kojiri.position.set(sw.xTip - 0.004 * S, evalSoriY(sw.xTip), sz);

      const kashira = makeMesh(`sword_${sw.name}_kashira`, makeRoundedBox(0.020 * S, sw.rTsuka * 2.65, sw.rTsuka * 1.95, 0.005 * S, 1, smooth), matBrass);
      kashira.position.set(sw.xPommel + 0.004 * S, evalSoriY(sw.xPommel), sz);

      const sageoX = sw.xTsuba + (sw.xTip - sw.xTsuba) * 0.24;
      const sageoY = evalSoriY(sageoX);
      const sageoKnot = makeMesh(`sword_${sw.name}_sageo`, makeRoundedBox(0.044 * S, sw.rSaya * 3.15, sw.rSaya * 2.35, 0.007 * S, 1, 2.2), matVelvet);
      sageoKnot.position.set(sageoX, sageoY, sz + 0.003 * S);

      animGroup.add(tsuba, koiguchi, kojiri, kashira, sageoKnot);
    }
    tsubaGeo.dispose();
  }

  // 8. Standard Hardware Sockets & Analytical Collider
  for (let ti = 0; ti < tierCount; ti++) {
    const slotNum = tierCount - ti;
    addSocket(`slot_${slotNum}`, animGroup, [0, tierYs[ti], 0.032 * S], [0, 0, 0], {
      accepts: ['weapon_melee']
    });
  }
  addSocket('tabletop_center', animGroup, [0, L.plinthTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.14, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_katana_rack_main',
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