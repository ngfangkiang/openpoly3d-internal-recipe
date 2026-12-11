// Asset: soy_sauce_bottle_set | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi tabletop soy sauce & vinegar dispenser set with recessed tray and accompaniments.
export const meta = {
  id: 'soy_sauce_bottle_set',
  name: 'Soy Sauce Bottle Set',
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
  affordances: ['collectible_pickup', 'tabletop_condiment', 'customizable_colorway'],
  sceneTags: ['soy_sauce', 'condiment', 'bottle', 'dining', 'asian', 'food', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for carrying or placing the soy sauce bottle set',
    slot_1: 'Front tabletop slot for pairing extra garnishes or chopstick rests'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_izakaya',
      options: ['classic_izakaya', 'imperial_lacquer', 'artisan_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.40,
      max: 0.90,
      step: 0.05
    },
    hasSideAccompaniments: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWoodenTray: {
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
      label: 'Classic Izakaya Set',
      values: { colorway: 'classic_izakaya', accentColor: '', fillRatio: 0.78, hasSideAccompaniments: true, hasWoodenTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Duo Bottles',
      values: { colorway: 'artisan_ceramic', accentColor: '', fillRatio: 0.45, hasSideAccompaniments: false, hasWoodenTray: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Imperial Banquet Set',
      values: { colorway: 'imperial_lacquer', accentColor: '', fillRatio: 0.90, hasSideAccompaniments: true, hasWoodenTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Izakaya Night',
      values: { colorway: 'imperial_lacquer', accentColor: '#FF9E2C', fillRatio: 0.72, hasSideAccompaniments: true, hasWoodenTray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Coaster Tabletop Spread',
      values: { colorway: 'artisan_ceramic', accentColor: '#E0483E', fillRatio: 0.65, hasSideAccompaniments: true, hasWoodenTray: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'ramen_noodle_bowl',
    'bamboo_steamer_dumplings',
    'ceramic_tea_pot_set',
    'wooden_sushi_platter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferPropVfxRoleProfile, makeGroup,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_izakaya', 'imperial_lacquer', 'artisan_ceramic'], 'classic_izakaya');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.40, 0.90, 0.78);
  const hasSideAccompaniments = options.hasSideAccompaniments !== undefined ? Boolean(options.hasSideAccompaniments) : true;
  const hasWoodenTray = options.hasWoodenTray !== undefined ? Boolean(options.hasWoodenTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillRatio, hasSideAccompaniments, hasWoodenTray, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_izakaya: {
      wood: '#8F5D34',
      woodDark: '#5D391D',
      capPrimary: '#C9342B',
      capSecondary: '#F2E7D3',
      ceramic: '#EAE1D0',
      ceramicTrim: '#2D3A4B',
      brass: '#D4A24C',
      paper: '#FBF3E2',
      chili: '#E84A27',
      glow: '#FF9E2C'
    },
    imperial_lacquer: {
      wood: '#3A1E1B',
      woodDark: '#241110',
      capPrimary: '#B8292F',
      capSecondary: '#D9A74A',
      ceramic: '#2A2322',
      ceramicTrim: '#D4A24C',
      brass: '#E6B84C',
      paper: '#F7E7CE',
      chili: '#FF4E2A',
      glow: '#FFAE34'
    },
    artisan_ceramic: {
      wood: '#B08556',
      woodDark: '#7C5732',
      capPrimary: '#355E6B',
      capSecondary: '#DFC9A6',
      ceramic: '#DCE4E1',
      ceramicTrim: '#5C7680',
      brass: '#C49A52',
      paper: '#F6F0E4',
      chili: '#D9432B',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_izakaya;
  const capHex = resolveHex(accentColor, pal.capPrimary);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const trayW = 0.48 * S;
  const trayD = 0.38 * S;
  const trayH = 0.048 * S;
  const trayBorder = 0.024 * S;
  const trayRecess = 0.024 * S;
  const trayFootH = 0.016 * S;
  const coasterH = 0.012 * S;
  const surfaceY = hasWoodenTray ? (trayFootH + trayH - trayRecess) : coasterH;

  const rSoyBase = 0.070 * S;
  const rSoyNeck = 0.026 * S;
  const soyBodyH = 0.205 * S;
  const soyNeckH = 0.052 * S;
  const soyX = -0.110 * S;
  const soyZ = -0.056 * S;

  const rVinBase = 0.060 * S;
  const rVinNeck = 0.023 * S;
  const vinBodyH = 0.172 * S;
  const vinNeckH = 0.046 * S;
  const vinX = 0.105 * S;
  const vinZ = -0.062 * S;

  const rDish = 0.048 * S;
  const dishH = 0.028 * S;
  const dishX = -0.088 * S;
  const dishZ = 0.096 * S;

  const rChili = 0.044 * S;
  const chiliH = 0.078 * S;
  const chiliX = 0.098 * S;
  const chiliZ = 0.086 * S;

  const rPickPot = 0.022 * S;
  const pickPotH = 0.064 * S;
  const pickPotX = 0.0;
  const pickPotZ = 0.088 * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, trayBorder, trayRecess, trayFootH, coasterH, surfaceY,
    rSoyBase, rSoyNeck, soyBodyH, soyNeckH, soyX, soyZ,
    rVinBase, rVinNeck, vinBodyH, vinNeckH, vinX, vinZ,
    rDish, dishH, dishX, dishZ,
    rChili, chiliH, chiliX, chiliZ,
    rPickPot, pickPotH, pickPotX, pickPotZ,
    hasSideAccompaniments, hasWoodenTray
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_tray_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matCoaster = makeMat('mat_bamboo_coaster', 'wood_natural', {
    color: '#C9A36A', roughness: 0.80, metalness: 0.0, microKind: 'woven_basket'
  });
  const matCork = makeMat('mat_bottle_cork', 'wood_natural', {
    color: '#A57548', roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
    color: '#E8F6FA', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matSoyLiquid = makeMat('mat_soy_liquid', 'organic_skin', {
    color: '#2B1107', roughness: 0.10, metalness: 0.08, clearcoat: 0.7, clearcoatRoughness: 0.08
  });
  const matVinLiquid = makeMat('mat_vinegar_liquid', 'organic_skin', {
    color: '#D88E22', roughness: 0.12, metalness: 0.06, clearcoat: 0.6, clearcoatRoughness: 0.10
  });
  const matCapPrimary = makeMat('mat_cap_primary', 'secondary_trim', {
    color: capHex, roughness: 0.36, metalness: 0.04
  });
  const matCapSecondary = makeMat('mat_cap_secondary', 'secondary_trim', {
    color: pal.capSecondary, roughness: 0.38, metalness: 0.04
  });
  const matCeramic = makeMat('mat_ceramic_ware', 'primary_surface', {
    color: pal.ceramic, roughness: 0.32, metalness: 0.04
  });
  const matCeramicTrim = makeMat('mat_ceramic_trim', 'secondary_trim', {
    color: pal.ceramicTrim, roughness: 0.42, metalness: 0.06
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_paper_label', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.0, microKind: 'cloth'
  });
  const matGarnish = makeMat('mat_scallion_garnish', 'organic_skin', {
    color: '#4F9E3F', roughness: 0.54, metalness: 0.0
  });
  const matChiliOil = makeMat('mat_chili_oil_core', 'emissive_core', {
    color: pal.chili, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: pal.chili, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_izakaya;
    const cHex = rHex(applied.accentColor, p.capPrimary);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_wood_dark) matByName.mat_tray_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cap_primary) matByName.mat_cap_primary.color.set(cHex);
    if (matByName.mat_cap_secondary) matByName.mat_cap_secondary.color.set(p.capSecondary);
    if (matByName.mat_ceramic_ware) matByName.mat_ceramic_ware.color.set(p.ceramic);
    if (matByName.mat_ceramic_trim) matByName.mat_ceramic_trim.color.set(p.ceramicTrim);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_paper_label) matByName.mat_paper_label.color.set(p.paper);
    if (matByName.mat_chili_oil_core) {
      matByName.mat_chili_oil_core.color.set(p.chili);
      setDayEmissive(matByName.mat_chili_oil_core, p.chili, 0.14);
      setNightEmissive(matByName.mat_chili_oil_core, gHex, 1.25);
    }
  });

  // ---- 1. Recessed Wooden Caddy Tray OR Woven Coasters ----
  if (L.hasWoodenTray) {
    const trayGeo = makeRecessedPanel(
      L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.008 * S, { upAxis: '+y' }
    );
    const trayMesh = markNamedPart(makeMesh('condiment_tray_base', trayGeo, matWood));
    trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.trayFootH + 0.006 * S, 0.052 * S, 0.008 * S, 1, 2.4));
    const pinGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWoodDark);
        foot.position.set(sx * (L.trayW * 0.5 - 0.036 * S), (L.trayFootH + 0.006 * S) * 0.5, sz * (L.trayD * 0.5 - 0.036 * S));
        animGroup.add(foot);

        const pin = makeMesh(`tray_corner_pin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matBrass);
        pin.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.trayFootH + L.trayH + 0.002 * S, sz * (L.trayD * 0.5 - 0.012 * S));
        animGroup.add(pin);
      }

      const hPts = [
        [sx * (L.trayW * 0.5 - 0.008 * S), L.trayFootH + L.trayH * 0.58, -0.068 * S],
        [sx * (L.trayW * 0.5 + 0.020 * S), L.trayFootH + L.trayH * 0.72, -0.044 * S],
        [sx * (L.trayW * 0.5 + 0.022 * S), L.trayFootH + L.trayH * 0.74, 0.044 * S],
        [sx * (L.trayW * 0.5 - 0.008 * S), L.trayFootH + L.trayH * 0.58, 0.068 * S]
      ];
      const handleGeo = makeTaperedTube(hPts, 0.0075 * S, 12, 8);
      animGroup.add(makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass));
      handleGeo.dispose();
    }
    footGeo.dispose();
    pinGeo.dispose();

    const matTrayPlaque = makeCanvasDecal('mat_tray_front_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B1810';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F7E7CE';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SHOYU HOUSE', w * 0.5, h * 0.52, w - 34);
    }, {
      width: 256, height: 64, roughness: 0.36, metalness: 0.18,
      dayEmissive: '#3A210D', dayEmissiveIntensity: 0.05,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    mountSurfaceDecal('tray_front_nameplate', trayMesh, matTrayPlaque, [0.15 * S, 0.032 * S], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const matRearStamp = makeCanvasDecal('mat_tray_rear_stamp', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#4A2B14';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#4A2B14';
      ctx2d.font = 'bold 22px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CRAFT', w * 0.5, h * 0.52, w * 0.58);
    }, { width: 128, height: 128, roughness: 0.28, metalness: 0.45, clipCircle: true });
    mountSurfaceDecal('tray_rear_stamp', trayMesh, matRearStamp, [0.032 * S, 0.032 * S], {
      face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });
  } else {
    const soyCoasterGeo = makeLatheProfile([
      [0, 0], [L.rSoyBase * 1.16, 0], [L.rSoyBase * 1.20, L.coasterH * 0.65],
      [L.rSoyBase * 1.12, L.coasterH], [0, L.coasterH]
    ], 18);
    const soyCoaster = markNamedPart(makeMesh('soy_bamboo_coaster', soyCoasterGeo, matCoaster));
    soyCoaster.position.set(L.soyX, 0, L.soyZ);
    animGroup.add(soyCoaster);
    soyCoasterGeo.dispose();

    const vinCoasterGeo = makeLatheProfile([
      [0, 0], [L.rVinBase * 1.16, 0], [L.rVinBase * 1.20, L.coasterH * 0.65],
      [L.rVinBase * 1.12, L.coasterH], [0, L.coasterH]
    ], 18);
    const vinCoaster = makeMesh('vinegar_bamboo_coaster', vinCoasterGeo, matCoaster);
    vinCoaster.position.set(L.vinX, 0, L.vinZ);
    animGroup.add(vinCoaster);
    vinCoasterGeo.dispose();
  }

  // ---- 2. Hero Soy Sauce Dispenser Bottle ----
  const soyGroup = makeGroup('soy_bottle_group');
  soyGroup.position.set(L.soyX, L.surfaceY, L.soyZ);
  animGroup.add(soyGroup);

  const evalSoyOuterR = (y) => {
    const u = Math.max(0, Math.min(1, y / L.soyBodyH));
    if (u < 0.14) return L.rSoyBase * (0.86 + 0.14 * (u / 0.14));
    return L.rSoyBase * (1 - (u - 0.14) / 0.86) + L.rSoyNeck * ((u - 0.14) / 0.86);
  };

  const soyGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rSoyBase * 0.86, 0],
    [L.rSoyBase, L.soyBodyH * 0.14],
    [L.rSoyBase * 0.84, L.soyBodyH * 0.44],
    [L.rSoyBase * 0.60, L.soyBodyH * 0.78],
    [L.rSoyNeck, L.soyBodyH],
    [L.rSoyNeck, L.soyBodyH + L.soyNeckH * 0.80],
    [L.rSoyNeck * 1.18, L.soyBodyH + L.soyNeckH],
    [0, L.soyBodyH + L.soyNeckH]
  ], 20);
  soyGroup.add(markNamedPart(makeMesh('soy_bottle_glass', soyGlassGeo, matGlass, false)));
  soyGlassGeo.dispose();

  const soyLiqBotY = 0.014 * S;
  const soyLiqTopY = soyLiqBotY + (L.soyBodyH - 0.026 * S) * fillRatio;
  const soyLiqGeo = makeLatheProfile([
    [0, soyLiqBotY],
    [evalSoyOuterR(soyLiqBotY) * 0.84, soyLiqBotY],
    [evalSoyOuterR(L.soyBodyH * 0.14) * 0.88, Math.min(soyLiqTopY * 0.55, L.soyBodyH * 0.18)],
    [evalSoyOuterR(soyLiqTopY * 0.75) * 0.87, soyLiqTopY * 0.75],
    [evalSoyOuterR(soyLiqTopY) * 0.86, soyLiqTopY],
    [0, soyLiqTopY]
  ], 18);
  soyGroup.add(markNamedPart(makeMesh('soy_bottle_liquid', soyLiqGeo, matSoyLiquid)));
  soyLiqGeo.dispose();

  const soyMeniscusGeo = makeLatheProfile([
    [0, soyLiqTopY + 0.001 * S],
    [evalSoyOuterR(soyLiqTopY) * 0.84, soyLiqTopY + 0.001 * S],
    [evalSoyOuterR(soyLiqTopY) * 0.86, soyLiqTopY + 0.005 * S],
    [0, soyLiqTopY + 0.003 * S]
  ], 16);
  soyGroup.add(makeMesh('soy_bottle_meniscus', soyMeniscusGeo, matSoyLiquid, false));
  soyMeniscusGeo.dispose();

  const soyBandY0 = L.soyBodyH * 0.22;
  const soyBandY1 = L.soyBodyH * 0.62;
  const soyBandR0 = evalSoyOuterR(soyBandY0);
  const soyBandR1 = evalSoyOuterR(soyBandY1);
  const soyBandGeo = makeLatheProfile([
    [soyBandR0 - 0.001 * S, soyBandY0],
    [soyBandR0 + 0.0035 * S, soyBandY0],
    [soyBandR1 + 0.0035 * S, soyBandY1],
    [soyBandR1 - 0.001 * S, soyBandY1],
    [soyBandR0 - 0.001 * S, soyBandY0]
  ], 20);
  const soyBandMesh = markNamedPart(makeMesh('soy_bottle_label_band', soyBandGeo, matPaper));
  soyGroup.add(soyBandMesh);
  soyBandGeo.dispose();

  const matSoyLabelDecal = makeCanvasDecal('mat_soy_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FBF3E2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9342B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#C9342B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 28, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FBF3E2';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOY', w * 0.5, h * 0.35, 48);
    ctx2d.fillStyle = '#2B1810';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('SHOYU', w * 0.5, h * 0.72, w - 56);
  }, { width: 256, height: 256, roughness: 0.76, metalness: 0.02 });
  mountSurfaceDecal('soy_bottle_label_decal', soyBandMesh, matSoyLabelDecal, [0.068 * S, 0.068 * S], {
    face: '+z', surfaceOffset: 0.004 * S, conformToSurface: 'auto', parent: soyGroup
  });

  const soyCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rSoyNeck * 0.96, L.soyBodyH + 0.004 * S],
    [L.rSoyNeck * 1.24, L.soyBodyH + 0.008 * S],
    [L.rSoyNeck * 1.24, L.soyBodyH + 0.026 * S],
    [L.rSoyNeck * 0.96, L.soyBodyH + 0.030 * S]
  ], 16));
  soyGroup.add(makeMesh('soy_bottle_neck_collar', soyCollarGeo, matBrass));
  soyCollarGeo.dispose();

  const soyCapY0 = L.soyBodyH + 0.024 * S;
  const soyCapGeo = makeLatheProfile([
    [0, soyCapY0],
    [L.rSoyNeck * 1.32, soyCapY0],
    [L.rSoyNeck * 1.38, soyCapY0 + 0.018 * S],
    [L.rSoyNeck * 1.22, soyCapY0 + 0.044 * S],
    [L.rSoyNeck * 0.72, soyCapY0 + 0.056 * S],
    [0, soyCapY0 + 0.058 * S]
  ], 18);
  soyGroup.add(markNamedPart(makeMesh('soy_bottle_cap_body', soyCapGeo, matCapPrimary)));
  soyCapGeo.dispose();

  const soyCapTopRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, soyCapY0 + 0.054 * S],
    [L.rSoyNeck * 0.64, soyCapY0 + 0.054 * S],
    [L.rSoyNeck * 0.54, soyCapY0 + 0.064 * S],
    [0, soyCapY0 + 0.064 * S]
  ], 14));
  soyGroup.add(makeMesh('soy_bottle_cap_top_ring', soyCapTopRingGeo, matBrass));
  soyCapTopRingGeo.dispose();

  for (const sx of [-1, 1]) {
    const spoutPts = [
      [sx * L.rSoyNeck * 0.65, soyCapY0 + 0.024 * S, 0],
      [sx * L.rSoyNeck * 1.55, soyCapY0 + 0.036 * S, 0],
      [sx * L.rSoyNeck * 2.15, soyCapY0 + 0.052 * S, 0]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.0095 * S, 0.0075 * S, 0.0055 * S], 10, 8);
    soyGroup.add(makeMesh(`soy_bottle_spout_${sx > 0 ? 'l' : 'r'}`, spoutGeo, matCapPrimary));
    spoutGeo.dispose();
  }

  // ---- 3. Companion Rice Vinegar Bottle ----
  const vinGroup = makeGroup('vinegar_bottle_group');
  vinGroup.position.set(L.vinX, L.surfaceY, L.vinZ);
  animGroup.add(vinGroup);

  const evalVinOuterR = (y) => {
    const u = Math.max(0, Math.min(1, y / L.vinBodyH));
    if (u < 0.28) return L.rVinBase * (0.84 + 0.16 * Math.sin((u / 0.28) * Math.PI * 0.5));
    return L.rVinBase * (1 - (u - 0.28) / 0.72) + L.rVinNeck * ((u - 0.28) / 0.72);
  };

  const vinGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rVinBase * 0.84, 0],
    [L.rVinBase, L.vinBodyH * 0.28],
    [L.rVinBase * 0.82, L.vinBodyH * 0.62],
    [L.rVinNeck, L.vinBodyH],
    [L.rVinNeck, L.vinBodyH + L.vinNeckH * 0.80],
    [L.rVinNeck * 1.18, L.vinBodyH + L.vinNeckH],
    [0, L.vinBodyH + L.vinNeckH]
  ], 18);
  vinGroup.add(markNamedPart(makeMesh('vinegar_bottle_glass', vinGlassGeo, matGlass, false)));
  vinGlassGeo.dispose();

  const vinLiqBotY = 0.014 * S;
  const vinLiqTopY = vinLiqBotY + (L.vinBodyH - 0.026 * S) * Math.max(0.38, fillRatio - 0.06);
  const vinLiqGeo = makeLatheProfile([
    [0, vinLiqBotY],
    [evalVinOuterR(vinLiqBotY) * 0.84, vinLiqBotY],
    [evalVinOuterR(L.vinBodyH * 0.28) * 0.88, Math.min(vinLiqTopY * 0.55, L.vinBodyH * 0.28)],
    [evalVinOuterR(vinLiqTopY) * 0.86, vinLiqTopY],
    [0, vinLiqTopY]
  ], 16);
  vinGroup.add(markNamedPart(makeMesh('vinegar_bottle_liquid', vinLiqGeo, matVinLiquid)));
  vinLiqGeo.dispose();

  const vinBandY0 = L.vinBodyH * 0.24;
  const vinBandY1 = L.vinBodyH * 0.60;
  const vinBandR0 = evalVinOuterR(vinBandY0);
  const vinBandR1 = evalVinOuterR(vinBandY1);
  const vinBandGeo = makeLatheProfile([
    [vinBandR0 - 0.001 * S, vinBandY0],
    [vinBandR0 + 0.003 * S, vinBandY0],
    [vinBandR1 + 0.003 * S, vinBandY1],
    [vinBandR1 - 0.001 * S, vinBandY1],
    [vinBandR0 - 0.001 * S, vinBandY0]
  ], 18);
  const vinBandMesh = makeMesh('vinegar_bottle_label_band', vinBandGeo, matPaper);
  vinGroup.add(vinBandMesh);
  vinBandGeo.dispose();

  const matVinLabelDecal = makeCanvasDecal('mat_vinegar_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7E7CE';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C98A28';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4A2E14';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OSU', w * 0.5, h * 0.52, w * 0.62);
  }, { width: 128, height: 128, roughness: 0.78, metalness: 0.02, clipCircle: true });
  mountSurfaceDecal('vinegar_bottle_label_decal', vinBandMesh, matVinLabelDecal, [0.048 * S, 0.048 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, conformToSurface: 'auto', parent: vinGroup
  });

  const vinCorkCollarGeo = makeLatheProfile([
    [L.rVinNeck * 0.96, L.vinBodyH + 0.003 * S],
    [L.rVinNeck * 1.24, L.vinBodyH + 0.008 * S],
    [L.rVinNeck * 1.24, L.vinBodyH + 0.024 * S],
    [L.rVinNeck * 0.96, L.vinBodyH + 0.028 * S]
  ], 14);
  vinGroup.add(makeMesh('vinegar_bottle_cork_collar', vinCorkCollarGeo, matCork));
  vinCorkCollarGeo.dispose();

  const vinCapY0 = L.vinBodyH + 0.022 * S;
  const vinCapGeo = makeLatheProfile([
    [0, vinCapY0],
    [L.rVinNeck * 1.28, vinCapY0],
    [L.rVinNeck * 1.32, vinCapY0 + 0.016 * S],
    [L.rVinNeck * 1.10, vinCapY0 + 0.038 * S],
    [0, vinCapY0 + 0.044 * S]
  ], 16);
  vinGroup.add(markNamedPart(makeMesh('vinegar_bottle_cap_body', vinCapGeo, matCapSecondary)));
  vinCapGeo.dispose();

  const vinSpoutGeo = makeTaperedTube([
    [0, vinCapY0 + 0.022 * S, L.rVinNeck * 0.55],
    [0, vinCapY0 + 0.034 * S, L.rVinNeck * 1.45],
    [0, vinCapY0 + 0.048 * S, L.rVinNeck * 2.00]
  ], [0.0085 * S, 0.0068 * S, 0.005 * S], 10, 8);
  vinGroup.add(makeMesh('vinegar_bottle_spout', vinSpoutGeo, matBrass));
  vinSpoutGeo.dispose();

  const vinFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, vinCapY0 + 0.041 * S],
    [L.rVinNeck * 0.48, vinCapY0 + 0.044 * S],
    [L.rVinNeck * 0.34, vinCapY0 + 0.056 * S],
    [0, vinCapY0 + 0.058 * S]
  ], 12));
  vinGroup.add(makeMesh('vinegar_bottle_cap_finial', vinFinialGeo, matBrass));
  vinFinialGeo.dispose();

  // ---- 4. Side Accompaniments: Dipping Dish, Chili Oil Jar & Toothpick Pot ----
  if (L.hasSideAccompaniments) {
    const sideBaseY = L.hasWoodenTray ? L.surfaceY : 0;

    // 4A. Ceramic Soy Dipping Dish (Front-Left)
    const dishGroup = makeGroup('dipping_dish_group');
    dishGroup.position.set(L.dishX, sideBaseY, L.dishZ);
    animGroup.add(dishGroup);

    const dishGeo = makeLatheProfile([
      [0, 0],
      [L.rDish * 0.64, 0],
      [L.rDish * 0.94, L.dishH * 0.62],
      [L.rDish, L.dishH],
      [L.rDish * 0.88, L.dishH],
      [L.rDish * 0.74, L.dishH * 0.44],
      [0, L.dishH * 0.36]
    ], 18);
    dishGroup.add(markNamedPart(makeMesh('soy_dipping_dish', dishGeo, matCeramic)));
    dishGeo.dispose();

    const dishRimGeo = makeLatheProfile([
      [L.rDish * 0.87, L.dishH - 0.003 * S],
      [L.rDish * 1.01, L.dishH - 0.002 * S],
      [L.rDish * 1.01, L.dishH + 0.002 * S],
      [L.rDish * 0.87, L.dishH + 0.002 * S]
    ], 18);
    dishGroup.add(makeMesh('soy_dipping_dish_rim', dishRimGeo, matCeramicTrim));
    dishRimGeo.dispose();

    const dishPoolGeo = makeLatheProfile([
      [0, L.dishH * 0.38],
      [L.rDish * 0.72, L.dishH * 0.42],
      [L.rDish * 0.76, L.dishH * 0.66],
      [0, L.dishH * 0.66]
    ], 16);
    dishGroup.add(makeMesh('soy_dipping_pool', dishPoolGeo, matSoyLiquid, false));
    dishPoolGeo.dispose();

    const garnishGeo = new THREE.TorusGeometry(0.0065 * S, 0.0022 * S, 6, 10);
    for (const [gi, gx, gz] of [[1, -0.012, 0.006], [2, 0.011, -0.008], [3, 0.002, 0.012]]) {
      const ring = makeMesh(`dipping_scallion_${gi}`, garnishGeo, matGarnish, false);
      ring.rotation.set(Math.PI * 0.5 + (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.2, 0);
      ring.position.set(gx * S, L.dishH * 0.68, gz * S);
      dishGroup.add(ring);
    }
    garnishGeo.dispose();

    // 4B. Chili Oil (Rayu) Ceramic Jar + Mini Bamboo Spoon (Front-Right)
    const chiliGroup = makeGroup('chili_jar_group');
    chiliGroup.position.set(L.chiliX, sideBaseY, L.chiliZ);
    animGroup.add(chiliGroup);

    const chiliJarGeo = makeLatheProfile([
      [0, 0],
      [L.rChili * 0.72, 0],
      [L.rChili, L.chiliH * 0.48],
      [L.rChili * 0.86, L.chiliH * 0.88],
      [L.rChili * 0.78, L.chiliH],
      [L.rChili * 0.64, L.chiliH],
      [L.rChili * 0.64, L.chiliH * 0.76],
      [0, L.chiliH * 0.72]
    ], 18);
    chiliGroup.add(markNamedPart(makeMesh('chili_oil_jar', chiliJarGeo, matCeramic)));
    chiliJarGeo.dispose();

    const chiliBandGeo = makeLatheProfile([
      [L.rChili * 0.99, L.chiliH * 0.38],
      [L.rChili * 1.04, L.chiliH * 0.40],
      [L.rChili * 1.04, L.chiliH * 0.56],
      [L.rChili * 0.99, L.chiliH * 0.58]
    ], 18);
    chiliGroup.add(makeMesh('chili_jar_accent_band', chiliBandGeo, matCeramicTrim));
    chiliBandGeo.dispose();

    const chiliCoreGeo = makeLatheProfile([
      [0, L.chiliH * 0.74],
      [L.rChili * 0.62, L.chiliH * 0.76],
      [L.rChili * 0.63, L.chiliH * 0.94],
      [0, L.chiliH * 0.95]
    ], 14);
    chiliGroup.add(markNamedPart(makeMesh('chili_oil_surface', chiliCoreGeo, matChiliOil, false)));
    chiliCoreGeo.dispose();

    const chiliLidGeo = makeLatheProfile([
      [0, L.chiliH * 0.96],
      [L.rChili * 0.82, L.chiliH * 0.96],
      [L.rChili * 0.74, L.chiliH + 0.014 * S],
      [L.rChili * 0.24, L.chiliH + 0.016 * S],
      [L.rChili * 0.28, L.chiliH + 0.028 * S],
      [0, L.chiliH + 0.032 * S]
    ], 16);
    const chiliLid = makeMesh('chili_jar_wooden_lid', chiliLidGeo, matWood);
    chiliLid.position.set(-0.006 * S, 0.002 * S, -0.004 * S);
    chiliLid.rotation.z = 0.08;
    chiliGroup.add(chiliLid);
    chiliLidGeo.dispose();

    const spoonGeo = makeTaperedTube([
      [0.008 * S, L.chiliH * 0.78, 0.004 * S],
      [0.022 * S, L.chiliH + 0.018 * S, 0.010 * S],
      [0.032 * S, L.chiliH + 0.040 * S, 0.014 * S]
    ], [0.0055 * S, 0.0040 * S, 0.0032 * S], 8, 6);
    chiliGroup.add(makeMesh('chili_jar_bamboo_spoon', spoonGeo, matCoaster));
    spoonGeo.dispose();

    // 4C. Ceramic Toothpick Pot (Front-Center)
    const pickGroup = makeGroup('toothpick_pot_group');
    pickGroup.position.set(L.pickPotX, sideBaseY, L.pickPotZ);
    animGroup.add(pickGroup);

    const pickPotGeo = makeLatheProfile([
      [0, 0],
      [L.rPickPot * 0.82, 0],
      [L.rPickPot, L.pickPotH * 0.45],
      [L.rPickPot * 0.88, L.pickPotH],
      [L.rPickPot * 0.70, L.pickPotH],
      [L.rPickPot * 0.68, L.pickPotH * 0.22],
      [0, L.pickPotH * 0.20]
    ], 14);
    pickGroup.add(markNamedPart(makeMesh('toothpick_pot', pickPotGeo, matCeramic)));
    pickPotGeo.dispose();

    const pickGeo = makeLatheProfile([
      [0, 0], [0.0018 * S, 0], [0.0018 * S, 0.068 * S], [0, 0.078 * S]
    ], 6);
    for (const [pi, px, pz, rx, rz] of [
      [1, -0.004, 0.003, 0.06, 0.07],
      [2, 0.005, -0.002, -0.05, -0.08],
      [3, 0.001, 0.005, 0.08, -0.04],
      [4, -0.003, -0.005, -0.07, 0.05]
    ]) {
      const stick = makeMesh(`bamboo_toothpick_${pi}`, pickGeo, matCoaster, false);
      stick.position.set(px * S, L.pickPotH * 0.22, pz * S);
      stick.rotation.set(rx, 0, rz);
      pickGroup.add(stick);
    }
    pickGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.surfaceY + L.soyBodyH * 0.42, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('slot_1', animGroup, [0, L.surfaceY, L.trayD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_soy_sauce_set_main',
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