// Asset: arena_shield_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized A-frame gladiator shield rack with hinged iron locking crossbar, sculpted shields & brazier crest.

export const meta = {
  id: 'arena_shield_rack',
  name: 'Arena Shield Rack',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'equipment_storage', 'articulated_lockbar', 'customizable_colorway'],
  sceneTags: ['arena', 'gladiator', 'shield', 'rack', 'armory', 'dungeon', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary left shield cradle slot on the arena rack',
    slot_2: 'Center-left shield cradle slot on the arena rack',
    slot_3: 'Center-right shield cradle slot on the arena rack',
    slot_4: 'Rightmost shield cradle slot on the arena rack',
    interior_socket: 'Lower equipment trough for spare straps, oils, or pickups',
    top_stack: 'Top crown rail center for trophies, helmets, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_oak',
      options: ['gladiator_oak', 'obsidian_colosseum', 'gilded_champion']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 1.95,
      step: 0.05
    },
    shieldCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 4,
      step: 1
    },
    hasCrestBanner: {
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
      label: 'Gladiator Oak Rack',
      values: { colorway: 'gladiator_oak', rackWidth: 1.55, shieldCount: 3, hasCrestBanner: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pit Rack',
      values: { colorway: 'obsidian_colosseum', rackWidth: 1.20, shieldCount: 2, hasCrestBanner: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Champion Armory',
      values: { colorway: 'gilded_champion', rackWidth: 1.95, shieldCount: 4, hasCrestBanner: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Torchlit Arena Rack',
      values: { colorway: 'obsidian_colosseum', rackWidth: 1.60, shieldCount: 3, hasCrestBanner: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Single-Shield Display',
      values: { colorway: 'gilded_champion', rackWidth: 1.40, shieldCount: 1, hasCrestBanner: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'gladiator_round_shield',
    'colosseum_brazier_stand',
    'arena_training_dummy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeCurvedPatch, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_oak', 'obsidian_colosseum', 'gilded_champion'], 'gladiator_oak');
  const rackWidth = clamp(options.rackWidth, 1.20, 1.95, 1.55);
  const shieldCount = clampInt(options.shieldCount, 1, 4, 3);
  const hasCrestBanner = options.hasCrestBanner !== undefined ? Boolean(options.hasCrestBanner) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, rackWidth, shieldCount, hasCrestBanner, openAmount, nightMode, scale: scaleVal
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
    gladiator_oak: {
      wood: '#946238',
      darkWood: '#633F22',
      iron: '#3B424D',
      brass: '#D4A24C',
      leather: '#5A3620',
      cloth: '#C93B4B',
      shieldPaint: '#B83644',
      shieldAlt: '#2E5B9A',
      emissive: '#FF9E2C'
    },
    obsidian_colosseum: {
      wood: '#5A4A40',
      darkWood: '#3A312C',
      iron: '#2E343E',
      brass: '#A6B0BE',
      leather: '#453026',
      cloth: '#2F6FD6',
      shieldPaint: '#38465A',
      shieldAlt: '#2F6FD6',
      emissive: '#00E5FF'
    },
    gilded_champion: {
      wood: '#7A4A28',
      darkWood: '#4E2E18',
      iron: '#433A34',
      brass: '#E8BC52',
      leather: '#6A3E22',
      cloth: '#A82638',
      shieldPaint: '#9B2232',
      shieldAlt: '#2F6F4E',
      emissive: '#FFB338'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_oak;

  const S = scaleVal;
  const rackW = rackWidth * S;
  const postW = 0.105 * S;
  const postD = 0.115 * S;
  const innerW = rackW - postW * 2;
  const postX = rackW * 0.5 - postW * 0.5;
  const baseD = 0.68 * S;
  const footH = 0.092 * S;
  const standH = 1.22 * S;
  const topY = footH + standH;
  const topRailY = topY - 0.075 * S;
  const cradleY = footH + 0.145 * S;
  const cradleZ = 0.045 * S;
  const backRestY = footH + 0.68 * S;
  const backRestZ = -0.145 * S;
  const lockPivotY = cradleY + 0.52 * S;
  const lockPivotZ = 0.14 * S;
  const lockArmLen = 0.145 * S;
  const slotPitch = innerW / Math.max(shieldCount, 1);
  const shieldW = Math.min(0.36 * S, slotPitch * 0.80);
  const shieldH = Math.min(0.62 * S, shieldW * 1.62);
  const rRoundShield = Math.min(0.215 * S, slotPitch * 0.40);
  const shieldTiltRad = -0.155;

  const L = strictLayout({
    S, rackW, postW, postD, innerW, postX, baseD, footH, standH,
    topY, topRailY, cradleY, cradleZ, backRestY, backRestZ,
    lockPivotY, lockPivotZ, lockArmLen, slotPitch, shieldW, shieldH,
    rRoundShield, shieldTiltRad, shieldCount
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_rack_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_rack_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matCloth = makeMat('mat_rack_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.85, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matShieldPaint = makeMat('mat_shield_paint', 'primary_surface', {
    color: pal.shieldPaint, roughness: 0.44, metalness: 0.08
  });
  const matShieldAlt = makeMat('mat_shield_alt', 'primary_surface', {
    color: pal.shieldAlt, roughness: 0.44, metalness: 0.08
  });
  const matEmissive = makeMat('mat_rack_emissive', 'emissive_core', {
    color: pal.emissive, roughness: 0.14, metalness: 0.12,
    emissive: pal.emissive, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: pal.emissive, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.emissive, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_oak;
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_rack_cloth) matByName.mat_rack_cloth.color.set(p.cloth);
    if (matByName.mat_shield_paint) matByName.mat_shield_paint.color.set(p.shieldPaint);
    if (matByName.mat_shield_alt) matByName.mat_shield_alt.color.set(p.shieldAlt);
    if (matByName.mat_rack_emissive) {
      matByName.mat_rack_emissive.color.set(p.emissive);
      setDayEmissive(matByName.mat_rack_emissive, p.emissive, 0.20);
      setNightEmissive(matByName.mat_rack_emissive, p.emissive, 1.45);
    }
  });

  // 1. Primary Structure: Sculpted Timber Runners & A-Frame Standards
  const footProfile = [
    [-L.baseD * 0.5, 0],
    [L.baseD * 0.44, L.footH],
    [-L.baseD * 0.44, L.footH]
  ];
  const footGeo = makeBeveledExtrude(footProfile, L.postW * 1.24, 0.012 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  });
  const toeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.32, L.footH * 0.82, 0.075 * S, 0.012 * S, 2, smoothVal));
  const uprightGeo = makeRoundedBox(L.postW, L.standH, L.postD, 0.016 * S, 2, smoothVal, 0.92);
  const ironBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.048 * S, L.postD + 0.022 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const ringGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const foot = markNamedPart(makeMesh(`rack_runner_${sideTag}`, footGeo, matDarkWood));
    foot.position.set(px, 0, 0);
    animGroup.add(foot);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`rack_toecap_${sideTag}_${sz > 0 ? 'f' : 'b'}`, toeCapGeo, matIron);
      cap.position.set(px, L.footH * 0.42, sz * (L.baseD * 0.5 - 0.035 * S));
      animGroup.add(cap);

      const bolt = makeMesh(`rack_foot_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(px + sx * (L.postW * 0.66), L.footH * 0.46, sz * (L.baseD * 0.5 - 0.04 * S));
      animGroup.add(bolt);
    }

    const post = markNamedPart(makeMesh(`rack_standard_${sideTag}`, uprightGeo, matWood));
    post.position.set(px, L.footH + L.standH * 0.5 - 0.01 * S, -0.02 * S);
    animGroup.add(post);

    // Front and rear diagonal timber knee braces anchoring post to runner
    makeStrutBetween(
      `rack_brace_f_${sideTag}`,
      [px, L.footH * 0.65, L.baseD * 0.34],
      [px, L.footH + 0.36 * S, 0.01 * S],
      [0.032 * S, 0.028 * S],
      matDarkWood,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `rack_brace_b_${sideTag}`,
      [px, L.footH * 0.65, -L.baseD * 0.34],
      [px, L.footH + 0.42 * S, -0.05 * S],
      [0.032 * S, 0.028 * S],
      matDarkWood,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    // Forged iron collar bands on upright standards
    for (const [bIdx, by] of [[1, L.footH + 0.16 * S], [2, L.topRailY - 0.02 * S]]) {
      const band = makeMesh(`rack_collar_${sideTag}_${bIdx}`, ironBandGeo, matIron);
      band.position.set(px, by, -0.02 * S);
      animGroup.add(band);

      const riv = makeMesh(`rack_collar_rivet_${sideTag}_${bIdx}`, rivetGeo, matBrass);
      riv.position.set(px + sx * (L.postW * 0.5 + 0.012 * S), by, -0.02 * S);
      animGroup.add(riv);
    }

    // Back-3/4 utility tie-down iron ring on rear of standard
    const rearRing = makeMesh(`rack_rear_ring_${sideTag}`, ringGeo, matIron);
    rearRing.position.set(px, L.footH + 0.52 * S, -L.postD * 0.5 - 0.036 * S);
    animGroup.add(rearRing);
  }
  footGeo.dispose(); toeCapGeo.dispose(); uprightGeo.dispose(); ironBandGeo.dispose(); ringGeo.dispose();

  // 2. Horizontal Beams, Recessed Lower Trough & Padded Backrest
  const troughGeo = makeRecessedPanel(L.innerW + 0.04 * S, 0.11 * S, 0.30 * S, 0.032 * S, 0.055 * S, 0.010 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('rack_cradle_trough', troughGeo, matDarkWood));
  troughMesh.position.set(0, L.cradleY, L.cradleZ);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const lowerBeamGeo = makeRoundedBox(L.innerW + 0.05 * S, 0.075 * S, 0.085 * S, 0.012 * S, 2, smoothVal);
  const lowerBeam = makeMesh('rack_lower_stretcher', lowerBeamGeo, matWood);
  lowerBeam.position.set(0, L.footH + 0.045 * S, -0.14 * S);
  animGroup.add(lowerBeam);
  lowerBeamGeo.dispose();

  const backRestGeo = makeRoundedBox(L.innerW + 0.05 * S, 0.095 * S, 0.082 * S, 0.014 * S, 2, smoothVal);
  const backRest = markNamedPart(makeMesh('rack_backrest_rail', backRestGeo, matWood));
  backRest.position.set(0, L.backRestY, L.backRestZ);
  animGroup.add(backRest);
  backRestGeo.dispose();

  // Leather rub pad on front of backrest rail
  const padGeo = makeRoundedBox(L.innerW - 0.02 * S, 0.068 * S, 0.026 * S, 0.009 * S, 2, 2.3);
  const backPad = makeMesh('rack_backrest_pad', padGeo, matLeather);
  backPad.position.set(0, L.backRestY, L.backRestZ + 0.045 * S);
  animGroup.add(backPad);
  padGeo.dispose();

  // Rear diagonal forged-iron X-braces for back_34 visual richness
  makeStrutBetween(
    'rack_rear_xbrace_1',
    [-L.postX + 0.02 * S, L.footH + 0.09 * S, -0.16 * S],
    [L.postX - 0.02 * S, L.backRestY - 0.02 * S, L.backRestZ - 0.02 * S],
    0.015 * S,
    matIron,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rack_rear_xbrace_2',
    [L.postX - 0.02 * S, L.footH + 0.09 * S, -0.16 * S],
    [-L.postX + 0.02 * S, L.backRestY - 0.02 * S, L.backRestZ - 0.02 * S],
    0.015 * S,
    matIron,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  // Top Crown Rail
  const topRailGeo = makeRoundedBox(L.rackW + 0.14 * S, 0.115 * S, 0.135 * S, 0.018 * S, 2, smoothVal, 1.04);
  const topRail = markNamedPart(makeMesh('rack_crown_rail', topRailGeo, matWood));
  topRail.position.set(0, L.topRailY, -0.02 * S);
  animGroup.add(topRail);
  topRailGeo.dispose();

  const crownStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.128 * S, 0.148 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`rack_crown_strap_${sx > 0 ? 'l' : 'r'}`, crownStrapGeo, matIron);
    strap.position.set(sx * (L.rackW * 0.5 + 0.02 * S), L.topRailY, -0.02 * S);
    animGroup.add(strap);
  }
  crownStrapGeo.dispose();

  // Divider pegs on lower trough & backrest between shield slots
  const divPegGeo = makeRoundedBox(0.028 * S, 0.072 * S, 0.16 * S, 0.007 * S, 1, 2.6);
  for (let dIdx = 1; dIdx < L.shieldCount; dIdx++) {
    const dx = -L.innerW * 0.5 + L.slotPitch * dIdx;
    const peg = makeMesh(`rack_divider_${dIdx}`, divPegGeo, matDarkWood);
    peg.position.set(dx, L.cradleY + 0.052 * S, L.cradleZ);
    animGroup.add(peg);
  }
  divPegGeo.dispose();

  // 3. Sculpted Arena Shields (Alternating Round Hoplon & Gladiator Heater)
  const matRoundEmblem = makeCanvasDecal('mat_shield_round_emblem', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.shieldPaint,
      primaryColor: pal.brass,
      accentColor: '#FFF4D8',
      transparentBg: false
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });

  const matHeaterEmblem = makeCanvasDecal('mat_shield_heater_emblem', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.shieldAlt,
      primaryColor: pal.brass,
      accentColor: '#FFF4D8',
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.20 });

  const rUmbo = 0.052 * S;
  const umboGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rUmbo * 1.15, 0],
    [rUmbo * 1.15, 0.012 * S],
    [rUmbo * 0.82, 0.022 * S],
    [rUmbo * 0.38, 0.048 * S],
    [0, 0.058 * S]
  ], 14));
  umboGeo.rotateX(Math.PI / 2);

  const heaterPts = [
    [-L.shieldW * 0.48, L.shieldH * 0.46],
    [L.shieldW * 0.48, L.shieldH * 0.46],
    [L.shieldW * 0.46, -L.shieldH * 0.05],
    [L.shieldW * 0.28, -L.shieldH * 0.36],
    [0, -L.shieldH * 0.50],
    [-L.shieldW * 0.28, -L.shieldH * 0.36],
    [-L.shieldW * 0.46, -L.shieldH * 0.05]
  ];
  const heaterBodyGeo = makeBeveledExtrude(heaterPts, 0.032 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
  });
  const heaterRimPts = heaterPts.map(([x, y]) => [x * 1.06, y * 1.04]);
  const heaterRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heaterRimPts, 0.024 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 1
  }));

  const roundRimGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRoundShield, 0.017 * S, 8, 22));
  const roundDiscGeo = makeCurvedPatch(L.rRoundShield * 1.92, L.rRoundShield * 1.92, 0.026 * S, 0.85, 0.85, {
    segX: 10, segY: 10, oval: 1.0
  });
  const gripStrapGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.5);

  for (let sIdx = 0; sIdx < L.shieldCount; sIdx++) {
    const slotNum = sIdx + 1;
    const sx = -L.innerW * 0.5 + L.slotPitch * (sIdx + 0.5);
    const isRound = sIdx % 2 === 0;
    const microYaw = (rand() - 0.5) * 0.05;

    const shieldGroup = makeGroup(`arena_shield_${slotNum}`);
    const shHalfH = isRound ? L.rRoundShield : L.shieldH * 0.5;
    const shCenterY = L.cradleY + 0.015 * S + shHalfH * Math.cos(Math.abs(L.shieldTiltRad));
    const shCenterZ = L.cradleZ - 0.015 * S - (shHalfH * 0.35) * Math.sin(Math.abs(L.shieldTiltRad));
    shieldGroup.position.set(sx, shCenterY, shCenterZ);
    shieldGroup.rotation.set(L.shieldTiltRad, microYaw, 0);
    animGroup.add(shieldGroup);

    if (isRound) {
      const disc = markNamedPart(makeMesh(`shield_round_body_${slotNum}`, roundDiscGeo, matShieldPaint));
      shieldGroup.add(disc);

      const rim = makeMesh(`shield_round_rim_${slotNum}`, roundRimGeo, matBrass);
      rim.position.set(0, 0, -0.018 * S);
      shieldGroup.add(rim);

      const umbo = makeMesh(`shield_round_umbo_${slotNum}`, umboGeo, matBrass);
      umbo.position.set(0, 0, 0.012 * S);
      shieldGroup.add(umbo);

      mountSurfaceDecal(`shield_round_decal_${slotNum}`, disc, matRoundEmblem, [L.rRoundShield * 1.52, L.rRoundShield * 1.52], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: shieldGroup
      });
    } else {
      const rim = makeMesh(`shield_heater_rim_${slotNum}`, heaterRimGeo, matIron);
      rim.position.set(0, 0, -0.006 * S);
      shieldGroup.add(rim);

      const body = markNamedPart(makeMesh(`shield_heater_body_${slotNum}`, heaterBodyGeo, matShieldAlt));
      shieldGroup.add(body);

      const umbo = makeMesh(`shield_heater_umbo_${slotNum}`, umboGeo, matBrass);
      umbo.position.set(0, 0.04 * S, 0.016 * S);
      shieldGroup.add(umbo);

      mountSurfaceDecal(`shield_heater_decal_${slotNum}`, body, matHeaterEmblem, [L.shieldW * 0.72, L.shieldH * 0.56], {
        face: '+z',
        offsetUV: [0, 0.03 * S],
        surfaceOffset: 0.0045 * S,
        parent: shieldGroup
      });
    }

    // Rear leather arm grip visible in back_34 view
    const grip = makeMesh(`shield_rear_grip_${slotNum}`, gripStrapGeo, matLeather);
    grip.position.set(0, 0, -0.032 * S);
    shieldGroup.add(grip);

    addSocket(`slot_${slotNum}`, animGroup, [sx, L.cradleY + 0.03 * S, L.cradleZ], [0, 0, 0], {
      accepts: ['shield', 'weapon_melee', 'prop_small']
    });
  }
  umboGeo.dispose(); heaterBodyGeo.dispose(); heaterRimGeo.dispose();
  roundRimGeo.dispose(); roundDiscGeo.dispose(); gripStrapGeo.dispose();

  // 4. Articulated Hinged Iron Locking Crossbar (lever_pivot -> lever_open_offset)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.14 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`lock_hinge_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
    brk.position.set(sx * (L.postX - 0.01 * S), L.lockPivotY, 0.065 * S);
    animGroup.add(brk);
  }
  bracketGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.lockPivotY, L.lockPivotZ], {
    role: 'lockbar_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.038 * S, L.lockArmLen + 0.03 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`lock_swing_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matIron);
    arm.position.set(sx * (L.postX - 0.01 * S), 0, L.lockArmLen * 0.5);
    leverOffset.add(arm);
  }
  armGeo.dispose();

  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.06 * S, 0.044 * S, 0.038 * S, 0.008 * S, 2, 2.8));
  const crossbar = markNamedPart(makeMesh('lock_crossbar', crossbarGeo, matIron));
  crossbar.position.set(0, 0, L.lockArmLen);
  leverOffset.add(crossbar);
  crossbarGeo.dispose();

  // Central high-contrast brass lock clasp + glowing rune gem affordance
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.062 * S, 0.052 * S],
    [0.062 * S, 0.052 * S],
    [0.048 * S, -0.058 * S],
    [0, -0.082 * S],
    [-0.048 * S, -0.058 * S]
  ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const clasp = markNamedPart(makeMesh('lock_clasp_plate', claspGeo, matBrass));
  clasp.position.set(0, -0.005 * S, L.lockArmLen + 0.022 * S);
  leverOffset.add(clasp);
  claspGeo.dispose();

  const lockGem = markNamedPart(makeMesh(
    'lock_rune_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))),
    matEmissive,
    false
  ));
  lockGem.position.set(0, -0.004 * S, L.lockArmLen + 0.042 * S);
  leverOffset.add(lockGem);

  // Side release handle grip on right end of crossbar (-X)
  makeStrutBetween(
    'lock_handle_stem',
    [-L.postX + 0.02 * S, 0, L.lockArmLen],
    [-L.postX - 0.08 * S, 0.035 * S, L.lockArmLen + 0.065 * S],
    0.013 * S,
    matBrass,
    { embed: 0.012 * S, radialSeg: 8, parent: leverOffset }
  );
  const gripGeo = makeLatheProfile([
    [0, -0.055 * S],
    [0.020 * S, -0.055 * S],
    [0.024 * S, 0],
    [0.020 * S, 0.055 * S],
    [0, 0.055 * S]
  ], 10);
  gripGeo.rotateZ(Math.PI / 2);
  const handleGrip = makeMesh('lock_handle_grip', gripGeo, matLeather);
  handleGrip.position.set(-L.postX - 0.11 * S, 0.045 * S, L.lockArmLen + 0.075 * S);
  leverOffset.add(handleGrip);
  gripGeo.dispose();

  // 5. Optional Arena Crest Plaque, Twin Brazier Finials & Asymmetric Side Pennant
  if (hasCrestBanner) {
    const plaqueW = Math.min(0.54 * S, L.innerW * 0.56);
    const plaqueH = 0.20 * S;
    const plaqueGeo = makeBeveledExtrude([
      [-plaqueW * 0.5, plaqueH * 0.42],
      [0, plaqueH * 0.55],
      [plaqueW * 0.5, plaqueH * 0.42],
      [plaqueW * 0.46, -plaqueH * 0.46],
      [-plaqueW * 0.46, -plaqueH * 0.46]
    ], 0.038 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 });
    const plaque = markNamedPart(makeMesh('arena_crest_plaque', plaqueGeo, matDarkWood));
    plaque.position.set(0, L.topRailY + 0.145 * S, -0.01 * S);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B1B12';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = pal.brass;
      ctx2d.font = 'bold 68px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARENA', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.25 });

    mountSurfaceDecal('arena_plaque_sign', plaque, matPlaqueDecal, [plaqueW * 0.80, plaqueH * 0.66], {
      face: '+z',
      offsetUV: [0, -0.005 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Twin wrought-iron brazier finials with glowing ember crystals
    const rCup = 0.072 * S;
    const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rCup * 0.55, 0],
      [rCup * 0.40, 0.045 * S],
      [rCup * 0.95, 0.115 * S],
      [rCup * 1.05, 0.145 * S],
      [rCup * 0.78, 0.145 * S],
      [rCup * 0.68, 0.095 * S],
      [0, 0.088 * S]
    ], 12));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const cup = markNamedPart(makeMesh(`arena_brazier_${sTag}`, brazierGeo, matIron));
      cup.position.set(sx * L.postX, L.topRailY + 0.048 * S, -0.02 * S);
      animGroup.add(cup);

      const ember = makeMesh(`arena_brazier_ember_${sTag}`, emberGeo, matEmissive, false);
      ember.position.set(sx * L.postX, L.topRailY + 0.185 * S, -0.02 * S);
      ember.rotation.set(0.25, sx * 0.6, 0.18);
      animGroup.add(ember);
    }
    brazierGeo.dispose(); emberGeo.dispose();

    // Asymmetric heraldic pennant banner hung from left crown end (+X)
    const rodLen = 0.26 * S;
    makeStrutBetween(
      'arena_banner_rod',
      [L.postX + 0.02 * S, L.topRailY, -0.02 * S],
      [L.postX + rodLen, L.topRailY, -0.02 * S],
      0.012 * S,
      matBrass,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    const finialBall = makeMesh('arena_banner_finial', rivetGeo, matBrass);
    finialBall.scale.setScalar(1.8);
    finialBall.position.set(L.postX + rodLen + 0.012 * S, L.topRailY, -0.02 * S);
    animGroup.add(finialBall);

    const bannerGeo = makeSubdividedSheet(0.18 * S, 0.56 * S, 0.008 * S, {
      segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
      curveZ: 0.025 * S, pleatAmp: 0.008 * S, pleatCount: 2, centered: false
    });
    const banner = markNamedPart(makeMesh('arena_side_banner', bannerGeo, matCloth));
    banner.receiveShadow = false;
    banner.position.set(L.postX + rodLen * 0.58, L.topRailY - 0.012 * S, -0.02 * S);
    animGroup.add(banner);
    bannerGeo.dispose();
  }
  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cradleY + 0.025 * S, L.cradleZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topRailY + (hasCrestBanner ? 0.255 * S : 0.058 * S), -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rack_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_lock_bar',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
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