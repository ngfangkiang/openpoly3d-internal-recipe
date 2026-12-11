// Asset: artisan_teapot_set | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi porcelain teapot set on recessed walnut tray with optional glowing tea warmer, 1-3 teacups, and brass tea scoop.

export const meta = {
  id: 'artisan_teapot_set',
  name: 'Artisan Teapot Set',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_prop', 'customizable_colorway'],
  sceneTags: ['teapot', 'tea', 'teacup', 'tray', 'porcelain', 'food', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for carrying or spawning the tea tray set',
    top_stack: 'Above teapot lid finial for optional rising steam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_jade',
      options: ['celadon_jade', 'royal_cobalt', 'blossom_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.40,
      max: 0.62,
      step: 0.02
    },
    cupCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasTeaWarmer: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Celadon Jade Tea Service',
      values: { colorway: 'celadon_jade', accentColor: '', trayWidth: 0.50, cupCount: 2, hasTeaWarmer: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Morning Tea',
      values: { colorway: 'blossom_cream', accentColor: '', trayWidth: 0.40, cupCount: 1, hasTeaWarmer: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Royal Cobalt Banquet Set',
      values: { colorway: 'royal_cobalt', accentColor: '', trayWidth: 0.62, cupCount: 3, hasTeaWarmer: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Candlelit Evening Brew',
      values: { colorway: 'royal_cobalt', accentColor: '#FF9E2C', trayWidth: 0.52, cupCount: 2, hasTeaWarmer: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Blossom Gathering Trio',
      values: { colorway: 'blossom_cream', accentColor: '#FF6B8A', trayWidth: 0.56, cupCount: 3, hasTeaWarmer: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_tea_caddy',
    'matcha_whisk_bowl',
    'tiered_pastry_stand',
    'bamboo_dim_sum_steamer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_jade', 'royal_cobalt', 'blossom_cream'], 'celadon_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.40, 0.62, 0.50);
  const cupCount = clampInt(options.cupCount, 1, 3, 2);
  const hasTeaWarmer = options.hasTeaWarmer !== undefined ? Boolean(options.hasTeaWarmer) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, cupCount, hasTeaWarmer, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    celadon_jade: {
      ceramic: '#8FC1A9',
      trim: '#E8DFCA',
      wood: '#7A4E2D',
      linen: '#D8CDB8',
      brass: '#D4A24C',
      tea: '#7E9E3C',
      flame: '#FF9E2C',
      crestBg: '#F4EFE1',
      crestInk: '#2E6F40'
    },
    royal_cobalt: {
      ceramic: '#F2F5FA',
      trim: '#2B4C8C',
      wood: '#5E3B22',
      linen: '#C8D2E3',
      brass: '#E2B44F',
      tea: '#A8551E',
      flame: '#FF9E2C',
      crestBg: '#F6F8FC',
      crestInk: '#234382'
    },
    blossom_cream: {
      ceramic: '#FCE7E2',
      trim: '#D97C8B',
      wood: '#946239',
      linen: '#EFE4D4',
      brass: '#D9A754',
      tea: '#B86228',
      flame: '#FFAA3B',
      crestBg: '#FFF7F4',
      crestInk: '#C25368'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_jade;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const trayW = trayWidth * S;
  const trayD = trayW * 0.74;
  const footH = 0.012 * S;
  const trayH = 0.036 * S;
  const trayBorder = 0.022 * S;
  const trayRecess = 0.018 * S;
  const innerW = trayW - trayBorder * 2;
  const innerD = trayD - trayBorder * 2;
  const cavityFloorY = footH + trayH - trayRecess;
  const matThick = 0.005 * S;
  const deckY = cavityFloorY + matThick;

  const rPotBelly = Math.min(0.082 * S, innerD * 0.27);
  const potH = rPotBelly * 1.92;
  const warmerH = hasTeaWarmer ? 0.044 * S : 0;
  const rWarmer = rPotBelly * 0.74;
  const potBaseY = deckY + warmerH;
  const potX = -innerW * 0.5 + rPotBelly + 0.052 * S;
  const potZ = -0.016 * S;
  const potSpoutMaxX = potX + rPotBelly + 0.064 * S;

  const rSaucer = Math.min(0.045 * S, innerD * 0.162);
  const rCup = rSaucer * 0.65;
  const cupH = rCup * 1.50;

  const L = strictLayout({
    S, trayW, trayD, footH, trayH, trayBorder, trayRecess, innerW, innerD,
    cavityFloorY, matThick, deckY, rPotBelly, potH, warmerH, rWarmer,
    potBaseY, potX, potZ, potSpoutMaxX, rSaucer, rCup, cupH
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matLinen = makeMat('mat_linen_cloth', 'cloth_accent', {
    color: pal.linen, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCeramic = makeMat('mat_ceramic_body', 'primary_surface', {
    color: pal.ceramic, roughness: 0.16, metalness: 0.04, clearcoat: 0.72, clearcoatRoughness: 0.12
  });
  const matTrim = makeMat('mat_ceramic_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.04
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matTea = makeMat('mat_tea_liquid', 'organic_skin', {
    color: pal.tea, roughness: 0.10, metalness: 0.04, clearcoat: 0.85, clearcoatRoughness: 0.08
  });
  const matFlame = makeMat('mat_tealight_core', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.0,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_jade;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_linen_cloth) matByName.mat_linen_cloth.color.set(p.linen);
    if (matByName.mat_ceramic_body) matByName.mat_ceramic_body.color.set(p.ceramic);
    if (matByName.mat_ceramic_trim) matByName.mat_ceramic_trim.color.set(p.trim);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_tea_liquid) matByName.mat_tea_liquid.color.set(p.tea);
    if (matByName.mat_tealight_core) {
      matByName.mat_tealight_core.color.set(fHex);
      setDayEmissive(matByName.mat_tealight_core, fHex, 0.35);
      setNightEmissive(matByName.mat_tealight_core, fHex, 1.45);
    }
  });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tea_tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = makeRoundedBox(0.036 * S, L.footH + 0.006 * S, 0.036 * S, 0.008 * S, 1, 2.4);
  const cornerInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.006 * S, 0.026 * S, 0.002 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWood);
      foot.position.set(sx * (L.trayW * 0.5 - 0.036 * S), (L.footH + 0.006 * S) * 0.5, sz * (L.trayD * 0.5 - 0.036 * S));
      animGroup.add(foot);

      const inlay = makeMesh(`tray_corner_inlay_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerInlayGeo, matBrass);
      inlay.position.set(sx * (L.trayW * 0.5 - L.trayBorder * 0.52), L.footH + L.trayH + 0.001 * S, sz * (L.trayD * 0.5 - L.trayBorder * 0.52));
      animGroup.add(inlay);
    }
  }
  footGeo.dispose();
  cornerInlayGeo.dispose();

  const handleMountGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.020 * S, 0.003 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xOuter = sx * (L.trayW * 0.5);
    const hY = L.footH + L.trayH * 0.58;
    const hHalfZ = Math.min(0.068 * S, L.trayD * 0.24);
    const hPts = [
      [xOuter - sx * 0.006 * S, hY, -hHalfZ],
      [xOuter + sx * 0.022 * S, hY + 0.008 * S, -hHalfZ * 0.72],
      [xOuter + sx * 0.028 * S, hY + 0.014 * S, 0],
      [xOuter + sx * 0.022 * S, hY + 0.008 * S, hHalfZ * 0.72],
      [xOuter - sx * 0.006 * S, hY, hHalfZ]
    ];
    const hGeo = makeTaperedTube(hPts, 0.0065 * S, 14, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh(`tray_handle_${tag}`, hGeo, matBrass)));
    hGeo.dispose();

    for (const sz of [-1, 1]) {
      const mnt = makeMesh(`tray_handle_mount_${tag}_${sz > 0 ? 'f' : 'b'}`, handleMountGeo, matBrass);
      mnt.position.set(xOuter + sx * 0.002 * S, hY, sz * hHalfZ);
      animGroup.add(mnt);
    }
  }
  handleMountGeo.dispose();

  const linenGeo = makeRoundedBox(L.innerW - 0.016 * S, L.matThick, L.innerD - 0.016 * S, 0.002 * S, 1, 2.2);
  const linenMesh = markNamedPart(makeMesh('tray_linen_mat', linenGeo, matLinen));
  linenMesh.position.set(0, L.cavityFloorY + L.matThick * 0.5, 0);
  animGroup.add(linenMesh);
  linenGeo.dispose();

  if (hasTeaWarmer) {
    const warmerGeo = makeLatheProfile([
      [0, 0],
      [L.rWarmer * 1.04, 0],
      [L.rWarmer * 1.08, L.warmerH * 0.20],
      [L.rWarmer * 0.96, L.warmerH * 0.78],
      [L.rWarmer * 1.02, L.warmerH],
      [L.rWarmer * 0.76, L.warmerH],
      [L.rWarmer * 0.72, L.warmerH * 0.24],
      [0, L.warmerH * 0.24]
    ], 18);
    const warmerMesh = markNamedPart(makeMesh('tea_warmer_stand', warmerGeo, matTrim));
    warmerMesh.position.set(L.potX, L.deckY - 0.001 * S, L.potZ);
    animGroup.add(warmerMesh);
    warmerGeo.dispose();

    const warmerBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rWarmer * 0.98, L.warmerH * 0.84],
      [L.rWarmer * 1.06, L.warmerH * 0.86],
      [L.rWarmer * 1.06, L.warmerH * 1.01],
      [L.rWarmer * 0.98, L.warmerH * 1.01]
    ], 18));
    const warmerBand = makeMesh('tea_warmer_rim', warmerBandGeo, matBrass);
    warmerBand.position.set(L.potX, L.deckY - 0.001 * S, L.potZ);
    animGroup.add(warmerBand);
    warmerBandGeo.dispose();

    const ventGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    for (let vi = 0; vi < 4; vi++) {
      const ang = (vi * Math.PI) * 0.5;
      const vent = makeMesh(`warmer_vent_glow_${vi + 1}`, ventGeo, matFlame, false);
      vent.position.set(
        L.potX + Math.sin(ang) * (L.rWarmer * 0.98),
        L.deckY + L.warmerH * 0.48,
        L.potZ + Math.cos(ang) * (L.rWarmer * 0.98)
      );
      vent.rotation.y = ang;
      animGroup.add(vent);
    }
    ventGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.potX, L.deckY + L.warmerH * 0.44, L.potZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));
    const candleCupGeo = makeLatheProfile([
      [0, -0.009 * S], [0.016 * S, -0.009 * S], [0.017 * S, 0.001 * S], [0, 0.001 * S]
    ], 12);
    corePivot.add(makeMesh('warmer_tealight_cup', candleCupGeo, matBrass));
    candleCupGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.008 * S, 0.004 * S], [0.006 * S, 0.013 * S], [0, 0.020 * S]
    ], 10);
    corePivot.add(markNamedPart(makeMesh('warmer_tealight_flame', flameGeo, matFlame, false)));
    flameGeo.dispose();
  }

  const rBelly = L.rPotBelly;
  const rPotFoot = rBelly * 0.64;
  const rPotMouth = rBelly * 0.48;
  const potGeo = makeLatheProfile([
    [0, 0],
    [rPotFoot, 0],
    [rPotFoot * 1.06, L.potH * 0.08],
    [rBelly * 0.96, L.potH * 0.30],
    [rBelly, L.potH * 0.48],
    [rBelly * 0.90, L.potH * 0.72],
    [rPotMouth * 1.10, L.potH * 0.90],
    [rPotMouth * 1.16, L.potH * 0.98],
    [rPotMouth * 0.96, L.potH],
    [0, L.potH * 0.92]
  ], 22);
  const potMesh = markNamedPart(makeMesh('teapot_body', potGeo, matCeramic));
  potMesh.position.set(L.potX, L.potBaseY - 0.002 * S, L.potZ);
  animGroup.add(potMesh);
  potGeo.dispose();

  const footBandGeo = makeLatheProfile([
    [rPotFoot * 0.98, 0],
    [rPotFoot * 1.07, 0.002 * S],
    [rPotFoot * 1.09, L.potH * 0.09],
    [rPotFoot * 0.98, L.potH * 0.09]
  ], 18);
  const footBand = makeMesh('teapot_foot_band', footBandGeo, matTrim);
  footBand.position.set(L.potX, L.potBaseY - 0.002 * S, L.potZ);
  animGroup.add(footBand);
  footBandGeo.dispose();

  const mouthRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rPotMouth * 0.98, L.potH * 0.92],
    [rPotMouth * 1.20, L.potH * 0.95],
    [rPotMouth * 1.20, L.potH * 1.01],
    [rPotMouth * 0.98, L.potH * 1.01]
  ], 18));
  const mouthRing = makeMesh('teapot_mouth_ring', mouthRingGeo, matBrass);
  mouthRing.position.set(L.potX, L.potBaseY - 0.002 * S, L.potZ);
  animGroup.add(mouthRing);
  mouthRingGeo.dispose();

  const lidGeo = makeLatheProfile([
    [0, L.potH * 0.94],
    [rPotMouth * 0.95, L.potH * 0.94],
    [rPotMouth * 1.04, L.potH * 1.02],
    [rPotMouth * 0.72, L.potH * 1.14],
    [rPotMouth * 0.24, L.potH * 1.19],
    [0, L.potH * 1.20]
  ], 18);
  const lidMesh = markNamedPart(makeMesh('teapot_lid', lidGeo, matCeramic));
  lidMesh.position.set(L.potX, L.potBaseY - 0.002 * S, L.potZ);
  animGroup.add(lidMesh);
  lidGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.potH * 1.18],
    [0.011 * S, L.potH * 1.19],
    [0.007 * S, L.potH * 1.24],
    [0.016 * S, L.potH * 1.31],
    [0.012 * S, L.potH * 1.37],
    [0, L.potH * 1.40]
  ], 14));
  const finialMesh = markNamedPart(makeMesh('teapot_lid_finial', finialGeo, matBrass));
  finialMesh.position.set(L.potX, L.potBaseY - 0.002 * S, L.potZ);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const spoutPts = [
    [L.potX + rBelly * 0.68, L.potBaseY + L.potH * 0.34, L.potZ],
    [L.potX + rBelly * 1.16, L.potBaseY + L.potH * 0.44, L.potZ],
    [L.potX + rBelly * 1.44, L.potBaseY + L.potH * 0.70, L.potZ],
    [L.potX + rBelly * 1.66, L.potBaseY + L.potH * 0.88, L.potZ]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.022 * S, 0.016 * S, 0.012 * S, 0.009 * S], 14, 10, { profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('teapot_spout', spoutGeo, matCeramic)));
  spoutGeo.dispose();

  const spoutTip = makeMesh('teapot_spout_tip', new THREE.TorusGeometry(0.0095 * S, 0.0026 * S, 8, 12), matBrass);
  spoutTip.position.set(L.potX + rBelly * 1.66, L.potBaseY + L.potH * 0.88, L.potZ);
  spoutTip.rotation.y = Math.PI * 0.5;
  spoutTip.rotation.x = -0.35;
  animGroup.add(spoutTip);

  const potHandlePts = [
    [L.potX - rBelly * 0.72, L.potBaseY + L.potH * 0.78, L.potZ],
    [L.potX - rBelly * 1.34, L.potBaseY + L.potH * 0.82, L.potZ],
    [L.potX - rBelly * 1.48, L.potBaseY + L.potH * 0.54, L.potZ],
    [L.potX - rBelly * 1.26, L.potBaseY + L.potH * 0.28, L.potZ],
    [L.potX - rBelly * 0.78, L.potBaseY + L.potH * 0.24, L.potZ]
  ];
  const potHandleGeo = makeTaperedTube(potHandlePts, [0.011 * S, 0.010 * S, 0.011 * S, 0.0095 * S, 0.011 * S], 16, 10, {
    profile: 'ribbon', aspect: 0.72, normalHint: [0, 0, 1]
  });
  animGroup.add(markNamedPart(makeMesh('teapot_handle', potHandleGeo, matCeramic)));
  potHandleGeo.dispose();

  const matCrest = makeCanvasDecal('mat_pot_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.crestInk;
    for (let p = 0; p < 6; p++) {
      const a = (p * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.ellipse(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * h * 0.16, w * 0.11, h * 0.06, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.18 });
  mountSurfaceDecal('teapot_front_crest', potMesh, matCrest, [rBelly * 0.72, rBelly * 0.72], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const cupRightX = L.innerW * 0.5 - L.rSaucer - 0.014 * S;
  const cupMidX = Math.max(L.potSpoutMaxX + L.rSaucer + 0.012 * S, cupRightX - L.rSaucer * 2.16);
  const cupLayouts = cupCount === 1
    ? [[cupRightX, 0.012 * S]]
    : cupCount === 2
      ? [[cupRightX, -L.rSaucer * 1.18], [cupRightX, L.rSaucer * 1.18]]
      : [[cupRightX, -L.rSaucer * 1.18], [cupRightX, L.rSaucer * 1.18], [cupMidX, L.rSaucer * 1.24]];

  const saucerGeo = makeLatheProfile([
    [0, 0],
    [L.rSaucer * 0.56, 0],
    [L.rSaucer * 0.64, 0.004 * S],
    [L.rSaucer, 0.011 * S],
    [L.rSaucer * 0.94, 0.013 * S],
    [L.rSaucer * 0.56, 0.006 * S],
    [0, 0.006 * S]
  ], 18);
  const cupGeo = makeLatheProfile([
    [0, 0.005 * S],
    [L.rCup * 0.58, 0.005 * S],
    [L.rCup * 0.92, L.cupH * 0.42],
    [L.rCup * 1.02, L.cupH * 0.94],
    [L.rCup * 0.92, L.cupH],
    [L.rCup * 0.84, L.cupH * 0.86],
    [L.rCup * 0.64, L.cupH * 0.24],
    [0, L.cupH * 0.22]
  ], 18);
  const cupRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCup * 0.90, L.cupH * 0.94],
    [L.rCup * 1.04, L.cupH * 0.95],
    [L.rCup * 1.04, L.cupH * 1.01],
    [L.rCup * 0.90, L.cupH * 1.01]
  ], 16));
  const teaDiscGeo = makeLatheProfile([
    [0, L.cupH * 0.66],
    [L.rCup * 0.84, L.cupH * 0.66],
    [L.rCup * 0.85, L.cupH * 0.74],
    [0, L.cupH * 0.75]
  ], 14);
  const cupHandlePts = [
    [L.rCup * 0.84, L.cupH * 0.78, 0],
    [L.rCup * 1.38, L.cupH * 0.76, 0],
    [L.rCup * 1.44, L.cupH * 0.50, 0],
    [L.rCup * 1.24, L.cupH * 0.28, 0],
    [L.rCup * 0.76, L.cupH * 0.28, 0]
  ];
  const cupHandleGeo = makeTaperedTube(cupHandlePts, 0.0048 * S, 12, 6, { profile: 'round' });

  for (const [idx, [cx, cz]] of cupLayouts.entries()) {
    const n = idx + 1;
    const microYaw = (rand() - 0.5) * 0.35 + (idx === 0 ? -0.45 : idx === 1 ? 0.52 : 1.15);

    const saucer = markNamedPart(makeMesh(`teacup_saucer_${n}`, saucerGeo, matTrim));
    saucer.position.set(cx, L.deckY - 0.001 * S, cz);
    animGroup.add(saucer);

    const cup = markNamedPart(makeMesh(`teacup_body_${n}`, cupGeo, matCeramic));
    cup.position.set(cx, L.deckY - 0.001 * S, cz);
    cup.rotation.y = microYaw;
    animGroup.add(cup);

    const cupRim = makeMesh(`teacup_rim_${n}`, cupRimGeo, matBrass);
    cupRim.position.set(cx, L.deckY - 0.001 * S, cz);
    animGroup.add(cupRim);

    const tea = makeMesh(`teacup_tea_${n}`, teaDiscGeo, matTea, false);
    tea.position.set(cx, L.deckY - 0.001 * S, cz);
    animGroup.add(tea);

    const handle = makeMesh(`teacup_handle_${n}`, cupHandleGeo, matCeramic);
    handle.position.set(cx, L.deckY - 0.001 * S, cz);
    handle.rotation.y = microYaw;
    animGroup.add(handle);
  }
  saucerGeo.dispose();
  cupGeo.dispose();
  cupRimGeo.dispose();
  teaDiscGeo.dispose();
  cupHandleGeo.dispose();

  const spoonZ = L.innerD * 0.5 - 0.024 * S;
  const spoonRestGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.026 * S, 0.003 * S, 1, 2.5);
  const spoonRest = makeMesh('tea_spoon_rest', spoonRestGeo, matWood);
  spoonRest.position.set(L.potX - 0.012 * S, L.deckY + 0.003 * S, spoonZ);
  animGroup.add(spoonRest);
  spoonRestGeo.dispose();

  const spoonPts = [
    [L.potX - 0.068 * S, L.deckY + 0.008 * S, spoonZ],
    [L.potX - 0.012 * S, L.deckY + 0.010 * S, spoonZ],
    [L.potX + 0.036 * S, L.deckY + 0.007 * S, spoonZ]
  ];
  const spoonHandleGeo = makeTaperedTube(spoonPts, [0.0045 * S, 0.0034 * S, 0.0032 * S], 10, 6, { profile: 'ribbon', aspect: 0.55 });
  animGroup.add(markNamedPart(makeMesh('tea_spoon_handle', spoonHandleGeo, matBrass)));
  spoonHandleGeo.dispose();

  const spoonBowlGeo = makeSmoothBlob(0.014 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.25, scaleY: 0.32, scaleZ: 0.85, seed: 11 });
  const spoonBowl = makeMesh('tea_spoon_bowl', spoonBowlGeo, matBrass);
  spoonBowl.position.set(L.potX + 0.048 * S, L.deckY + 0.006 * S, spoonZ);
  animGroup.add(spoonBowl);
  spoonBowlGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.deckY + L.potH * 0.45, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [L.potX, L.potBaseY + L.potH * 1.42, L.potZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_teapot_set',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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