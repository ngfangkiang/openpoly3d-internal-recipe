// Asset: lollipop_lamp_post | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi candy-cane street luminaire with sculpted 3D swirl lollipop lantern(s),
// tiered frosted plinth, optional cantilevered mini-lollipops, and chain-hung candy-lane signage.

export const meta = {
  id: 'lollipop_lamp_post',
  name: 'Lollipop Lamp Post',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['candy', 'lollipop', 'lamp_post', 'street_lamp', 'lighting', 'fairytale', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial crown of the hero lollipop lantern for small ornaments or status VFX',
    slot_1: 'Front mid-pole brass collar mount for hanging ribbons, bells, or small props',
    slot_2: 'Center of the primary glowing lollipop lantern core for ambient light or sparkle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'strawberry_swirl',
      options: ['strawberry_swirl', 'mint_caramel', 'blueberry_twilight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.05,
      min: 2.40,
      max: 3.60,
      step: 0.15
    },
    lanternCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSignBanner: {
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
      label: 'Strawberry Twin Lollipop',
      values: { colorway: 'strawberry_swirl', accentColor: '', postHeight: 3.05, lanternCount: 2, hasSignBanner: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Petite Single Lamp',
      values: { colorway: 'mint_caramel', accentColor: '', postHeight: 2.40, lanternCount: 1, hasSignBanner: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Triple Boulevard',
      values: { colorway: 'strawberry_swirl', accentColor: '#FFCA3A', postHeight: 3.60, lanternCount: 3, hasSignBanner: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Twilight Glowing Lamp',
      values: { colorway: 'blueberry_twilight', accentColor: '#00E5FF', postHeight: 3.15, lanternCount: 2, hasSignBanner: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mint Triple Pillar',
      values: { colorway: 'mint_caramel', accentColor: '#FF8A80', postHeight: 2.85, lanternCount: 3, hasSignBanner: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'peppermint_park_bench',
    'gingerbread_street_sign',
    'gumdrop_garden_bollard',
    'cotton_candy_stall_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['strawberry_swirl', 'mint_caramel', 'blueberry_twilight'], 'strawberry_swirl');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.40, 3.60, 3.05);
  const lanternCount = clampInt(options.lanternCount, 1, 3, 2);
  const hasSignBanner = options.hasSignBanner !== undefined ? Boolean(options.hasSignBanner) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, lanternCount, hasSignBanner, nightMode, scale: scaleVal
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
    strawberry_swirl: {
      plinth: '#E6D6C8',
      cream: '#FFF5E8',
      stripe: '#E84A6F',
      brass: '#D8A24A',
      iron: '#4C3638',
      wood: '#9C6B3F',
      glow: '#FF9E5E',
      glass: '#FFE0EA',
      signBg: '#FFF4E4',
      signBorder: '#E84A6F'
    },
    mint_caramel: {
      plinth: '#D9E2DC',
      cream: '#F4FFF8',
      stripe: '#2FA884',
      brass: '#D9A043',
      iron: '#394644',
      wood: '#8E5F36',
      glow: '#7CE8C4',
      glass: '#D6FFF0',
      signBg: '#F1FFF7',
      signBorder: '#2FA884'
    },
    blueberry_twilight: {
      plinth: '#CFD6E6',
      cream: '#F2F6FF',
      stripe: '#4E62D6',
      brass: '#C9B26B',
      iron: '#31364A',
      wood: '#6B5140',
      glow: '#6BD4FF',
      glass: '#D6EBFF',
      signBg: '#EEF3FF',
      signBorder: '#4E62D6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.strawberry_swirl;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthH = 0.44 * S;
  const rPlinthFoot = 0.29 * S;
  const rPlinthTop = 0.145 * S;
  const rPoleBot = 0.072 * S;
  const rPoleTop = 0.050 * S;
  const rHeroDisc = 0.31 * S;
  const heroDiscHalfT = 0.068 * S;
  const rHeroBezel = 0.036 * S;
  const rMiniDisc = 0.19 * S;
  const miniDiscHalfT = 0.044 * S;
  const rMiniBezel = 0.024 * S;
  const poleBotY = plinthH - 0.02 * S;
  const poleTopY = totalH - (rHeroDisc * 2.0 + 0.18 * S);
  const poleMidY = poleBotY + (poleTopY - poleBotY) * 0.54;
  const heroCenterY = poleTopY + rHeroDisc + 0.095 * S;
  const finialTopY = heroCenterY + rHeroDisc + rHeroBezel + 0.16 * S;
  const signArmY = poleMidY + 0.24 * S;
  const signCenterX = 0.42 * S;
  const signW = 0.50 * S;
  const signH = 0.21 * S;
  const signD = 0.032 * S;
  const signBoardY = signArmY - 0.19 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinthFoot, rPlinthTop, rPoleBot, rPoleTop,
    rHeroDisc, heroDiscHalfT, rHeroBezel, rMiniDisc, miniDiscHalfT, rMiniBezel,
    poleBotY, poleTopY, poleMidY, heroCenterY, finialTopY,
    signArmY, signCenterX, signW, signH, signD, signBoardY,
    lanternCount, hasSignBanner
  });

  const matPlinth = makeMat('mat_plinth_base', 'stone_mineral', {
    color: pal.plinth, roughness: 0.86, metalness: 0.02, aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matCream = makeMat('mat_pole_cream', 'primary_surface', {
    color: pal.cream, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
  });
  const matStripe = makeMat('mat_candy_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.30, metalness: 0.06, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_wood_sign', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matCore = makeMat('mat_lollipop_core', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_sugar_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });

  const matSignDecal = makeCanvasDecal('mat_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.signBorder;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = pal.signBorder;
    for (let sx = 54; sx <= w - 54; sx += 44) {
      ctx2d.beginPath();
      ctx2d.arc(sx, 26, 7, 0, Math.PI * 2);
      ctx2d.arc(sx, h - 26, 7, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.iron;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CANDY LANE', w * 0.5, h * 0.50, w - 76);
  }, {
    width: 512, height: 256, roughness: 0.36, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.48 : 0.04,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.48,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.strawberry_swirl;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
    if (matByName.mat_pole_cream) matByName.mat_pole_cream.color.set(p.cream);
    if (matByName.mat_candy_stripe) matByName.mat_candy_stripe.color.set(p.stripe);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_wood_sign) matByName.mat_wood_sign.color.set(p.wood);
    if (matByName.mat_sugar_glass) matByName.mat_sugar_glass.color.set(p.glass);
    if (matByName.mat_lollipop_core) {
      matByName.mat_lollipop_core.color.set(gHex);
      setDayEmissive(matByName.mat_lollipop_core, gHex, 0.24);
      setNightEmissive(matByName.mat_lollipop_core, gHex, 1.45);
    }
    if (matByName.mat_sign_decal) {
      setDayEmissive(matByName.mat_sign_decal, gHex, 0.04);
      setNightEmissive(matByName.mat_sign_decal, gHex, 0.48);
    }
  });

  // 1. Tiered Candy-Pedestal Plinth
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinthFoot, 0],
    [L.rPlinthFoot, 0.055 * S],
    [L.rPlinthFoot * 0.88, 0.082 * S],
    [L.rPlinthFoot * 0.82, 0.175 * S],
    [L.rPlinthFoot * 0.66, 0.245 * S],
    [L.rPlinthTop * 1.12, 0.355 * S],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 16);
  const plinthMesh = markNamedPart(makeMesh('lamp_plinth_base', plinthGeo, matPlinth));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthRingGeo = makeLatheProfile([
    [0, 0.162 * S],
    [L.rPlinthFoot * 0.87, 0.162 * S],
    [L.rPlinthFoot * 0.89, 0.184 * S],
    [L.rPlinthFoot * 0.85, 0.204 * S],
    [0, 0.204 * S]
  ], 16);
  animGroup.add(markNamedPart(makeMesh('lamp_plinth_trim_ring', plinthRingGeo, matBrass)));
  plinthRingGeo.dispose();

  const frostingCollarGeo = makeLatheProfile([
    [0, L.plinthH - 0.048 * S],
    [L.rPlinthTop * 1.18, L.plinthH - 0.044 * S],
    [L.rPlinthTop * 1.24, L.plinthH - 0.014 * S],
    [L.rPlinthTop * 0.94, L.plinthH + 0.018 * S],
    [0, L.plinthH + 0.018 * S]
  ], 16);
  animGroup.add(markNamedPart(makeMesh('lamp_plinth_frosting', frostingCollarGeo, matCream)));
  frostingCollarGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bx = Math.cos(ang);
    const bz = Math.sin(ang);
    const bolt = makeMesh(`plinth_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(bx * L.rPlinthFoot * 0.84, 0.068 * S, bz * L.rPlinthFoot * 0.84);
    animGroup.add(bolt);

    const buttressPts = [
      [bx * L.rPlinthFoot * 0.72, 0.075 * S, bz * L.rPlinthFoot * 0.72],
      [bx * L.rPlinthFoot * 0.64, 0.23 * S, bz * L.rPlinthFoot * 0.64],
      [bx * L.rPlinthTop * 0.88, L.plinthH - 0.02 * S, bz * L.rPlinthTop * 0.88],
      [bx * L.rPoleBot * 0.85, L.plinthH + 0.14 * S, bz * L.rPoleBot * 0.85]
    ];
    const buttressGeo = makeTaperedTube(buttressPts, [0.024 * S, 0.020 * S, 0.018 * S, 0.014 * S], 12, 7);
    animGroup.add(makeMesh(`plinth_scroll_buttress_${i + 1}`, buttressGeo, matIron));
    buttressGeo.dispose();
  }
  boltGeo.dispose();

  const dropConfigs = [
    { ang: 0.42, rad: L.rPlinthFoot * 0.96, rDrop: 0.044 * S, mat: matStripe },
    { ang: 2.38, rad: L.rPlinthFoot * 0.94, rDrop: 0.038 * S, mat: matCore },
    { ang: -1.18, rad: L.rPlinthFoot * 0.98, rDrop: 0.040 * S, mat: matStripe }
  ];
  dropConfigs.forEach((dc, idx) => {
    const dropGeo = makeSmoothBlob(dc.rDrop, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.4, scaleX: 1.08, scaleY: 0.76, scaleZ: 1.04, seed: 11 + idx * 7 });
    const drop = makeMesh(`base_gumdrop_${idx + 1}`, dropGeo, dc.mat);
    drop.position.set(Math.cos(dc.ang) * dc.rad, dc.rDrop * 0.62, Math.sin(dc.ang) * dc.rad);
    drop.rotation.set((rand() - 0.5) * 0.08, dc.ang, (rand() - 0.5) * 0.08);
    animGroup.add(drop);
    dropGeo.dispose();
  });

  // 2. Candy-Cane Tapered Pole & Helical Spiral Ribbon
  const poleGeo = makeLatheProfile([
    [0, L.poleBotY],
    [L.rPoleBot, L.poleBotY],
    [L.rPoleBot * 0.94, L.poleMidY],
    [L.rPoleTop, L.poleTopY],
    [0, L.poleTopY]
  ], 16);
  const poleMesh = markNamedPart(makeMesh('lamp_pole_shaft', poleGeo, matCream));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const ribbonGeo = wrapRibbonOnSurface(
    (_y, t) => L.rPoleBot + (L.rPoleTop - L.rPoleBot) * t,
    L.poleBotY + 0.045 * S,
    L.poleTopY - 0.055 * S,
    { turns: 3.5, samples: 44, thickness: 0.011 * S, width: 0.044 * S, embed: 0.004 * S, profile: 'strap' }
  );
  animGroup.add(markNamedPart(makeMesh('lamp_candy_stripe_ribbon', ribbonGeo, matStripe)));
  ribbonGeo.dispose();

  const rMidPole = L.rPoleBot + (L.rPoleTop - L.rPoleBot) * 0.54;
  const midCollarGeo = makeLatheProfile([
    [0, L.poleMidY - 0.055 * S],
    [rMidPole + 0.022 * S, L.poleMidY - 0.052 * S],
    [rMidPole + 0.032 * S, L.poleMidY - 0.018 * S],
    [rMidPole + 0.032 * S, L.poleMidY + 0.018 * S],
    [rMidPole + 0.022 * S, L.poleMidY + 0.052 * S],
    [0, L.poleMidY + 0.055 * S]
  ], 14);
  animGroup.add(markNamedPart(makeMesh('lamp_mid_collar', midCollarGeo, matBrass)));
  midCollarGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const stud = makeMesh(`mid_collar_stud_${i + 1}`, studGeo, matIron);
    stud.position.set(Math.cos(a) * (rMidPole + 0.030 * S), L.poleMidY, Math.sin(a) * (rMidPole + 0.030 * S));
    animGroup.add(stud);
  }
  studGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, L.poleTopY - 0.065 * S],
    [L.rPoleTop * 1.18, L.poleTopY - 0.060 * S],
    [L.rPoleTop * 1.65, L.poleTopY - 0.012 * S],
    [L.rPoleTop * 1.95, L.poleTopY + 0.028 * S],
    [L.rPoleTop * 1.45, L.poleTopY + 0.068 * S],
    [0, L.poleTopY + 0.072 * S]
  ], 16);
  animGroup.add(markNamedPart(makeMesh('lamp_capital_crown', crownGeo, matBrass)));
  crownGeo.dispose();

  // Helper to build a sculpted lollipop lantern head (hero or cantilevered mini)
  const buildLollipopHead = (prefix, cx, cy, cz, rDisc, halfT, rBezel, hasTopFinial) => {
    const discGeo = makeLatheProfile([
      [0, -halfT],
      [rDisc * 0.72, -halfT * 0.96],
      [rDisc * 0.94, -halfT * 0.62],
      [rDisc, 0],
      [rDisc * 0.94, halfT * 0.62],
      [rDisc * 0.72, halfT * 0.96],
      [0, halfT]
    ], 22);
    const coreMesh = markNamedPart(makeMesh(`${prefix}_lollipop_core`, discGeo, matCore, false));
    coreMesh.rotation.x = Math.PI / 2;
    coreMesh.position.set(cx, cy, cz);
    animGroup.add(coreMesh);
    discGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -(halfT + 0.020 * S)],
      [rDisc * 0.76, -(halfT + 0.016 * S)],
      [rDisc * 0.98, -(halfT * 0.56)],
      [rDisc + 0.008 * S, 0],
      [rDisc * 0.98, halfT * 0.56],
      [rDisc * 0.76, halfT + 0.016 * S],
      [0, halfT + 0.020 * S]
    ], 22);
    const glassMesh = makeMesh(`${prefix}_sugar_glass`, glassGeo, matGlass, false);
    glassMesh.rotation.x = Math.PI / 2;
    glassMesh.position.set(cx, cy, cz);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(rDisc + rBezel * 0.42, rBezel, 10, 26);
    const bezelMesh = markNamedPart(makeMesh(`${prefix}_bezel_ring`, bezelGeo, matBrass));
    bezelMesh.position.set(cx, cy, cz);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    // Dual-sided 3D Archimedean candy swirl ribbons (front +Z and back -Z)
    const rSwirlTube = Math.max(0.012 * S, rDisc * 0.068);
    for (const [sideTag, zSign] of [['front', 1], ['back', -1]]) {
      const swirlPts = [];
      const steps = 26;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const theta = u * Math.PI * 2 * 2.15;
        const rad = rDisc * (0.08 + u * 0.76);
        const zDepth = halfT * (0.86 - u * 0.24) * zSign;
        swirlPts.push([cx + Math.cos(theta) * rad * zSign, cy + Math.sin(theta) * rad, cz + zDepth]);
      }
      const swirlGeo = makeTaperedTube(swirlPts, [rSwirlTube * 0.75, rSwirlTube * 1.12, rSwirlTube * 0.92], 28, 7, {
        profile: 'd_trim',
        normalHint: [0, 0, zSign]
      });
      animGroup.add(makeMesh(`${prefix}_swirl_${sideTag}`, swirlGeo, matStripe));
      swirlGeo.dispose();
    }

    // Perimeter brass clasp brackets around bezel
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(rBezel * 1.35, rBezel * 2.25, rBezel * 2.35, 0.006 * S, 1, 2.6));
    for (const [cIdx, ang] of [[1, 0], [2, Math.PI], [3, Math.PI * 0.5], [4, -Math.PI * 0.5]]) {
      const cl = makeMesh(`${prefix}_bezel_clasp_${cIdx}`, claspGeo, matIron);
      cl.position.set(cx + Math.cos(ang) * (rDisc + rBezel * 0.45), cy + Math.sin(ang) * (rDisc + rBezel * 0.45), cz);
      cl.rotation.z = ang + Math.PI * 0.5;
      animGroup.add(cl);
    }
    claspGeo.dispose();

    // Sculpted brass cradle arms embracing bottom of lollipop bezel
    for (const sx of [-1, 1]) {
      const armPts = [
        [cx + sx * rDisc * 0.16, cy - rDisc - 0.11 * S, cz],
        [cx + sx * rDisc * 0.62, cy - rDisc * 0.92, cz],
        [cx + sx * (rDisc + rBezel * 0.42), cy - rDisc * 0.36, cz]
      ];
      const armGeo = makeTaperedTube(armPts, [rBezel * 0.68, rBezel * 0.56, rBezel * 0.46], 10, 7);
      animGroup.add(makeMesh(`${prefix}_cradle_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matBrass));
      armGeo.dispose();
    }

    if (hasTopFinial) {
      const finialGeo = makeLatheProfile([
        [0, 0],
        [0.056 * S, 0],
        [0.044 * S, 0.045 * S],
        [0.062 * S, 0.075 * S],
        [0.028 * S, 0.125 * S],
        [0, 0.160 * S]
      ], 12);
      const finial = markNamedPart(makeMesh(`${prefix}_top_finial`, finialGeo, matBrass));
      finial.position.set(cx, cy + rDisc + rBezel * 0.72, cz);
      animGroup.add(finial);
      finialGeo.dispose();

      const bowPts = [
        [0, 0],
        [0.095 * S, 0.048 * S],
        [0.118 * S, 0.015 * S],
        [0.095 * S, -0.036 * S],
        [0, -0.010 * S]
      ];
      const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bowPts, 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
      for (const sx of [-1, 1]) {
        const bow = makeMesh(`${prefix}_wrapper_bow_${sx > 0 ? 'l' : 'r'}`, bowGeo, matStripe);
        bow.position.set(cx, cy + rDisc + rBezel + 0.036 * S, cz);
        if (sx < 0) bow.rotation.y = Math.PI;
        animGroup.add(bow);
      }
      bowGeo.dispose();

      const gemFinial = makeMesh(`${prefix}_finial_gem`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))), matCore, false);
      gemFinial.position.set(cx, cy + rDisc + rBezel + 0.17 * S, cz);
      animGroup.add(gemFinial);
    }
  };

  // 3. Hero Top Lollipop Lantern
  buildLollipopHead('hero', 0, L.heroCenterY, 0, L.rHeroDisc, L.heroDiscHalfT, L.rHeroBezel, true);

  // 4. Cantilevered Side Lollipop Lanterns (Structure Knob: lanternCount = 2 or 3)
  if (L.lanternCount >= 2) {
    const sideConfigs = L.lanternCount === 2
      ? [{ tag: 'side_r', sx: -1, armBaseY: L.poleTopY - 0.34 * S, headY: L.poleTopY - 0.06 * S, reachX: 0.50 * S }]
      : [
          { tag: 'side_r', sx: -1, armBaseY: L.poleTopY - 0.36 * S, headY: L.poleTopY - 0.08 * S, reachX: 0.52 * S },
          { tag: 'side_l', sx: 1, armBaseY: L.poleTopY - 0.24 * S, headY: L.poleTopY + 0.02 * S, reachX: 0.48 * S }
        ];

    for (const sc of sideConfigs) {
      const armPts = [
        [0, sc.armBaseY, 0],
        [sc.sx * sc.reachX * 0.46, sc.armBaseY + 0.05 * S, 0],
        [sc.sx * sc.reachX * 0.92, sc.headY - L.rMiniDisc - 0.12 * S, 0],
        [sc.sx * sc.reachX, sc.headY - L.rMiniDisc - 0.02 * S, 0]
      ];
      const armGeo = makeTaperedTube(armPts, [0.028 * S, 0.024 * S, 0.022 * S, 0.020 * S], 14, 8);
      animGroup.add(markNamedPart(makeMesh(`${sc.tag}_scroll_arm`, armGeo, matIron)));
      armGeo.dispose();

      const bracePts = [
        [0, sc.armBaseY - 0.22 * S, 0],
        [sc.sx * sc.reachX * 0.34, sc.armBaseY - 0.12 * S, 0],
        [sc.sx * sc.reachX * 0.62, sc.armBaseY + 0.02 * S, 0]
      ];
      const braceGeo = makeTaperedTube(bracePts, [0.018 * S, 0.015 * S, 0.014 * S], 10, 7);
      animGroup.add(makeMesh(`${sc.tag}_scroll_brace`, braceGeo, matBrass));
      braceGeo.dispose();

      buildLollipopHead(sc.tag, sc.sx * sc.reachX, sc.headY, 0, L.rMiniDisc, L.miniDiscHalfT, L.rMiniBezel, false);
    }
  }

  // 5. Optional Cantilevered Candy-Lane Hanging Signboard (Structure Knob: hasSignBanner)
  if (L.hasSignBanner) {
    const bracketPts = [
      [0, L.signArmY, 0],
      [L.signCenterX * 0.55, L.signArmY + 0.025 * S, 0],
      [L.signCenterX + L.signW * 0.48, L.signArmY, 0]
    ];
    const bracketGeo = makeTaperedTube(bracketPts, [0.024 * S, 0.020 * S, 0.016 * S], 12, 8);
    animGroup.add(markNamedPart(makeMesh('sign_bracket_arm', bracketGeo, matIron)));
    bracketGeo.dispose();

    const tipBall = makeMesh('sign_bracket_tip', new THREE.SphereGeometry(0.026 * S, 10, 8), matBrass);
    tipBall.position.set(L.signCenterX + L.signW * 0.50, L.signArmY, 0);
    animGroup.add(tipBall);

    const signBracePts = [
      [0, L.signArmY - 0.20 * S, 0],
      [L.signCenterX * 0.36, L.signArmY - 0.11 * S, 0],
      [L.signCenterX * 0.68, L.signArmY + 0.01 * S, 0]
    ];
    const signBraceGeo = makeTaperedTube(signBracePts, [0.016 * S, 0.014 * S, 0.013 * S], 10, 6);
    animGroup.add(makeMesh('sign_bracket_scroll', signBraceGeo, matBrass));
    signBraceGeo.dispose();

    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.012 * S, 2, 2.35));
    const boardMesh = markNamedPart(makeMesh('candy_sign_board', boardGeo, matWood));
    boardMesh.position.set(L.signCenterX, L.signBoardY, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    for (const [cIdx, sx] of [[1, -1], [2, 1]]) {
      const cx = L.signCenterX + sx * L.signW * 0.30;
      makeStrutBetween(
        `sign_chain_${cIdx}`,
        [cx, L.signArmY, 0],
        [cx, L.signBoardY + L.signH * 0.5, 0],
        [0.009 * S, 0.009 * S],
        matIron,
        { embed: 0.014 * S, radialSeg: 7, parent: animGroup }
      );
    }

    mountSurfaceDecal('sign_decal_front', boardMesh, matSignDecal, [L.signW * 0.86, L.signH * 0.78], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('sign_decal_back', boardMesh, matSignDecal, [L.signW * 0.86, L.signH * 0.78], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.poleMidY, rMidPole + 0.036 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.heroCenterY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addCollider({
    name: 'col_lamp_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH * 0.5, 0],
    halfExtents: [L.rPlinthFoot, L.plinthH * 0.5, L.rPlinthFoot],
    layer: 'prop'
  });
  addCollider({
    name: 'col_lamp_column',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.plinthH + (L.totalH - L.plinthH) * 0.5, 0],
    radius: L.rHeroDisc * 0.55,
    height: Math.max(0.4 * S, L.totalH - L.plinthH),
    axis: 'y',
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