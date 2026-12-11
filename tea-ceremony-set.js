// Asset: tea_ceremony_set | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Stylized Japanese tea ceremony tray with kyusu teapot, glowing ember warmer, yunomi cups, and optional matcha kit.
// Archetype: loot_pickup | Rig: handheld_showcase | Align: auto-bottom

export const meta = {
  id: 'tea_ceremony_set',
  name: 'Tea Ceremony Set',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_set', 'customizable_colorway'],
  sceneTags: ['tea', 'ceremony', 'matcha', 'teapot', 'tray', 'food', 'japanese', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of the wooden tea tray for carrying or tabletop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kyoto_matcha',
      options: ['kyoto_matcha', 'celadon_jade', 'imperial_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.66,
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
    hasMatchaKit: {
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
      label: 'Kyoto Matcha Set',
      values: { colorway: 'kyoto_matcha', accentColor: '', trayWidth: 0.56, cupCount: 2, hasMatchaKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Tea Tray',
      values: { colorway: 'celadon_jade', accentColor: '', trayWidth: 0.46, cupCount: 1, hasMatchaKit: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Tea Gathering',
      values: { colorway: 'imperial_lacquer', accentColor: '', trayWidth: 0.66, cupCount: 3, hasMatchaKit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlight Tea Warmth',
      values: { colorway: 'imperial_lacquer', accentColor: '#FF9E2C', trayWidth: 0.58, cupCount: 2, hasMatchaKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Celadon Pair',
      values: { colorway: 'celadon_jade', accentColor: '#56A846', trayWidth: 0.52, cupCount: 3, hasMatchaKit: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wagashi_sweet_plate',
    'bamboo_incense_burner',
    'ceramic_bento_box',
    'paper_tea_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kyoto_matcha', 'celadon_jade', 'imperial_lacquer'], 'kyoto_matcha');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.46, 0.66, 0.56);
  const cupCount = clampInt(options.cupCount, 1, 3, 2);
  const hasMatchaKit = options.hasMatchaKit !== undefined ? Boolean(options.hasMatchaKit) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, trayWidth, cupCount, hasMatchaKit, nightMode, scale: S });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    kyoto_matcha: {
      wood: '#7E5230',
      mat: '#C9B482',
      ceramic: '#3E4A44',
      stoneware: '#5C5047',
      bamboo: '#C9A462',
      brass: '#D4A24C',
      tea: '#5A8F3D',
      caddy: '#3A2322',
      ember: '#FF8C2A',
      plaqueBg: '#3A2618'
    },
    celadon_jade: {
      wood: '#9C6B3F',
      mat: '#D4C39A',
      ceramic: '#8FB9A8',
      stoneware: '#6D655E',
      bamboo: '#D4B374',
      brass: '#C9A65B',
      tea: '#6AA146',
      caddy: '#2F4D44',
      ember: '#FF9E2C',
      plaqueBg: '#463322'
    },
    imperial_lacquer: {
      wood: '#4A1F1E',
      mat: '#B99F6E',
      ceramic: '#2D3138',
      stoneware: '#463E3A',
      bamboo: '#CCA158',
      brass: '#E2B34B',
      tea: '#4F8435',
      caddy: '#8C2323',
      ember: '#FF7A24',
      plaqueBg: '#2B1414'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.kyoto_matcha;
  const teaHex = resolveHex(accentColor, pal.tea);
  const emberHex = resolveHex(accentColor, pal.ember);

  const trayW = trayWidth * S;
  const trayD = trayWidth * 0.68 * S;
  const trayFootH = 0.018 * S;
  const trayWallH = 0.036 * S;
  const trayBorder = 0.022 * S;
  const trayRecessDepth = 0.018 * S;
  const trayFloorY = trayFootH + trayWallH - trayRecessDepth;
  const innerW = trayW - trayBorder * 2;
  const innerD = trayD - trayBorder * 2;
  const matH = 0.005 * S;
  const deckY = trayFloorY + matH;

  const rWarmer = 0.056 * S;
  const warmerH = 0.024 * S;
  const rPot = 0.066 * S;
  const potH = 0.094 * S;
  const potX = -innerW * 0.28;
  const potZ = -innerD * 0.17;

  const rBowl = 0.046 * S;
  const bowlH = 0.054 * S;
  const bowlX = innerW * 0.05;
  const bowlZ = -innerD * 0.17;

  const rCaddy = 0.028 * S;
  const caddyH = 0.062 * S;
  const caddyX = innerW * 0.34;
  const caddyZ = -innerD * 0.21;

  const rWhisk = 0.024 * S;
  const whiskH = 0.082 * S;
  const whiskX = innerW * 0.35;
  const whiskZ = innerD * 0.23;

  const rSaucer = 0.033 * S;
  const saucerH = 0.008 * S;
  const rCup = 0.025 * S;
  const cupH = 0.046 * S;
  const cupZ = innerD * 0.25;

  const L = strictLayout({
    S, trayW, trayD, trayFootH, trayWallH, trayBorder, trayRecessDepth,
    trayFloorY, innerW, innerD, matH, deckY,
    rWarmer, warmerH, rPot, potH, potX, potZ,
    rBowl, bowlH, bowlX, bowlZ,
    rCaddy, caddyH, caddyX, caddyZ,
    rWhisk, whiskH, whiskX, whiskZ,
    rSaucer, saucerH, rCup, cupH, cupZ
  });

  const matTrayWood = makeMat('mat_tea_tray_wood', 'wood_natural', {
    color: pal.wood,
    roughness: colorway === 'imperial_lacquer' ? 0.56 : 0.72,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWovenMat = makeMat('mat_tea_woven_mat', 'cloth_accent', {
    color: pal.mat, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
  });
  const matCeramic = makeMat('mat_tea_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.34, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.22
  });
  const matStoneware = makeMat('mat_tea_stoneware', 'stone_mineral', {
    color: pal.stoneware, roughness: 0.84, metalness: 0.02, microKind: 'stone'
  });
  const matCaddy = makeMat('mat_tea_caddy', 'secondary_trim', {
    color: pal.caddy, roughness: 0.30, metalness: 0.06, clearcoat: 0.45, clearcoatRoughness: 0.18
  });
  const matBamboo = makeMat('mat_tea_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.66, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_tea_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTeaLiquid = makeMat('mat_tea_liquid', 'organic_skin', {
    color: teaHex, roughness: 0.12, metalness: 0.04, transparent: false
  });
  const matEmber = makeMat('mat_tea_ember', 'emissive_core', {
    color: emberHex, roughness: 0.18, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.18,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kyoto_matcha;
    const tHex = rHex(applied.accentColor, p.tea);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_tea_tray_wood) matByName.mat_tea_tray_wood.color.set(p.wood);
    if (matByName.mat_tea_woven_mat) matByName.mat_tea_woven_mat.color.set(p.mat);
    if (matByName.mat_tea_ceramic) matByName.mat_tea_ceramic.color.set(p.ceramic);
    if (matByName.mat_tea_stoneware) matByName.mat_tea_stoneware.color.set(p.stoneware);
    if (matByName.mat_tea_caddy) matByName.mat_tea_caddy.color.set(p.caddy);
    if (matByName.mat_tea_bamboo) matByName.mat_tea_bamboo.color.set(p.bamboo);
    if (matByName.mat_tea_brass) matByName.mat_tea_brass.color.set(p.brass);
    if (matByName.mat_tea_liquid) matByName.mat_tea_liquid.color.set(tHex);
    if (matByName.mat_tea_ember) {
      matByName.mat_tea_ember.color.set(eHex);
      setDayEmissive(matByName.mat_tea_ember, eHex, 0.18);
      setNightEmissive(matByName.mat_tea_ember, eHex, 1.55);
    }
  });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayWallH, L.trayD, L.trayBorder, L.trayRecessDepth, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tea_tray_base', trayGeo, matTrayWood));
  trayMesh.position.set(0, L.trayFootH + L.trayWallH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const wovenMatGeo = makeRoundedBox(L.innerW - 0.014 * S, L.matH, L.innerD - 0.014 * S, 0.002 * S, 1, 2.5);
  const wovenMatMesh = markNamedPart(makeMesh('tea_tray_bamboo_mat', wovenMatGeo, matWovenMat));
  wovenMatMesh.position.set(0, L.trayFloorY + L.matH * 0.5, 0);
  animGroup.add(wovenMatMesh);
  wovenMatGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.trayFootH + 0.006 * S, 0.044 * S, 0.006 * S, 1, 2.6, 0.88));
  const cornerInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.trayWallH + 0.004 * S, 0.032 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matStoneware);
      foot.position.set(sx * (L.trayW * 0.5 - 0.036 * S), L.trayFootH * 0.5 + 0.003 * S, sz * (L.trayD * 0.5 - 0.036 * S));
      animGroup.add(foot);

      const inlay = makeMesh(`tray_corner_brass_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerInlayGeo, matBrass);
      inlay.position.set(sx * (L.trayW * 0.5 - 0.013 * S), L.trayFootH + L.trayWallH * 0.5, sz * (L.trayD * 0.5 - 0.013 * S));
      animGroup.add(inlay);
    }

    const handlePts = [
      [sx * (L.trayW * 0.5 - 0.004 * S), L.trayFootH + L.trayWallH * 0.55, -0.055 * S],
      [sx * (L.trayW * 0.5 + 0.022 * S), L.trayFootH + L.trayWallH * 0.62, -0.042 * S],
      [sx * (L.trayW * 0.5 + 0.026 * S), L.trayFootH + L.trayWallH * 0.64, 0],
      [sx * (L.trayW * 0.5 + 0.022 * S), L.trayFootH + L.trayWallH * 0.62, 0.042 * S],
      [sx * (L.trayW * 0.5 - 0.004 * S), L.trayFootH + L.trayWallH * 0.55, 0.055 * S]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, 0.0055 * S, 12, 8));
    animGroup.add(makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass));
    handleGeo.dispose();

    for (const sz of [-1, 1]) {
      const mountGeo = makeRoundedBox(0.010 * S, 0.016 * S, 0.016 * S, 0.003 * S, 1, 2.5);
      const mount = makeMesh(`tray_handle_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mountGeo, matBrass);
      mount.position.set(sx * (L.trayW * 0.5 + 0.002 * S), L.trayFootH + L.trayWallH * 0.55, sz * 0.055 * S);
      animGroup.add(mount);
      mountGeo.dispose();
    }
  }
  footGeo.dispose();
  cornerInlayGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_tea_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHANOYU', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('tray_front_plaque', trayMesh, matPlaqueDecal, [0.115 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const warmerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rWarmer * 0.92, 0], [L.rWarmer, L.warmerH * 0.45],
    [L.rWarmer * 0.96, L.warmerH], [L.rWarmer * 0.72, L.warmerH],
    [L.rWarmer * 0.68, L.warmerH * 0.32], [0, L.warmerH * 0.32]
  ], 16));
  const warmerMesh = markNamedPart(makeMesh('teapot_warmer_brazier', warmerGeo, matStoneware));
  warmerMesh.position.set(L.potX, L.deckY - 0.002 * S, L.potZ);
  animGroup.add(warmerMesh);
  warmerGeo.dispose();

  const emberGeo = makeSmoothBlob(L.rWarmer * 0.46, {
    wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: 11
  });
  const emberMesh = markNamedPart(makeMesh('teapot_warmer_ember', emberGeo, matEmber, false));
  emberMesh.position.set(L.potX, L.deckY + L.warmerH * 0.48, L.potZ);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const ventGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const vent = makeMesh(`warmer_ember_vent_${i + 1}`, ventGeo, matEmber, false);
    vent.position.set(L.potX + Math.cos(a) * (L.rWarmer * 0.96), L.deckY + L.warmerH * 0.46, L.potZ + Math.sin(a) * (L.rWarmer * 0.96));
    vent.rotation.y = -a + Math.PI * 0.5;
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const potBaseY = L.deckY + L.warmerH - 0.003 * S;
  const potGeo = makeLatheProfile([
    [0, 0], [L.rPot * 0.66, 0], [L.rPot * 0.72, L.potH * 0.12],
    [L.rPot, L.potH * 0.42], [L.rPot * 0.96, L.potH * 0.64],
    [L.rPot * 0.70, L.potH * 0.88], [L.rPot * 0.58, L.potH],
    [L.rPot * 0.48, L.potH], [0, L.potH * 0.86]
  ], 20);
  const potMesh = markNamedPart(makeMesh('kyusu_teapot_body', potGeo, matCeramic));
  potMesh.position.set(L.potX, potBaseY, L.potZ);
  animGroup.add(potMesh);
  potGeo.dispose();

  const potBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPot * 0.98, L.potH * 0.46], [L.rPot * 1.03, L.potH * 0.48],
    [L.rPot * 1.03, L.potH * 0.56], [L.rPot * 0.98, L.potH * 0.58]
  ], 20));
  const potBand = makeMesh('kyusu_teapot_band', potBandGeo, matBrass);
  potBand.position.set(L.potX, potBaseY, L.potZ);
  animGroup.add(potBand);
  potBandGeo.dispose();

  const lidGeo = makeLatheProfile([
    [0, L.potH * 0.92], [L.rPot * 0.46, L.potH * 0.92],
    [L.rPot * 0.54, L.potH * 1.01], [L.rPot * 0.36, L.potH * 1.12],
    [0, L.potH * 1.16]
  ], 18);
  const lidMesh = markNamedPart(makeMesh('kyusu_teapot_lid', lidGeo, matCeramic));
  lidMesh.position.set(L.potX, potBaseY, L.potZ);
  animGroup.add(lidMesh);
  lidGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.013 * S, 0.010 * S], [0.011 * S, 0.018 * S], [0, 0.021 * S]
  ], 12));
  const knobMesh = makeMesh('kyusu_lid_knob', knobGeo, matBrass);
  knobMesh.position.set(L.potX, potBaseY + L.potH * 1.13, L.potZ);
  animGroup.add(knobMesh);
  knobGeo.dispose();

  const spoutDirX = 0.80;
  const spoutDirZ = 0.60;
  const spoutPts = [
    [L.potX + spoutDirX * L.rPot * 0.72, potBaseY + L.potH * 0.42, L.potZ + spoutDirZ * L.rPot * 0.72],
    [L.potX + spoutDirX * (L.rPot + 0.024 * S), potBaseY + L.potH * 0.54, L.potZ + spoutDirZ * (L.rPot + 0.024 * S)],
    [L.potX + spoutDirX * (L.rPot + 0.044 * S), potBaseY + L.potH * 0.82, L.potZ + spoutDirZ * (L.rPot + 0.044 * S)],
    [L.potX + spoutDirX * (L.rPot + 0.056 * S), potBaseY + L.potH * 0.94, L.potZ + spoutDirZ * (L.rPot + 0.056 * S)]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.018 * S, 0.013 * S, 0.010 * S, 0.0085 * S], 12, 10);
  animGroup.add(markNamedPart(makeMesh('kyusu_teapot_spout', spoutGeo, matCeramic)));
  spoutGeo.dispose();

  const handleArchPts = [
    [L.potX - L.rPot * 0.76, potBaseY + L.potH * 0.74, L.potZ],
    [L.potX - L.rPot * 0.82, potBaseY + L.potH * 1.32, L.potZ],
    [L.potX, potBaseY + L.potH * 1.62, L.potZ],
    [L.potX + L.rPot * 0.82, potBaseY + L.potH * 1.32, L.potZ],
    [L.potX + L.rPot * 0.76, potBaseY + L.potH * 0.74, L.potZ]
  ];
  const potHandleGeo = makeTaperedTube(handleArchPts, [0.0055 * S, 0.007 * S, 0.0085 * S, 0.007 * S, 0.0055 * S], 16, 8);
  animGroup.add(markNamedPart(makeMesh('kyusu_arched_handle', potHandleGeo, matBamboo)));
  potHandleGeo.dispose();

  const potLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`kyusu_handle_lug_${sx > 0 ? 'l' : 'r'}`, potLugGeo, matBrass);
    lug.position.set(L.potX + sx * L.rPot * 0.76, potBaseY + L.potH * 0.74, L.potZ);
    animGroup.add(lug);
  }
  potLugGeo.dispose();

  const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rSaucer * 0.74, 0], [L.rSaucer, L.saucerH],
    [L.rSaucer * 0.82, L.saucerH], [L.rSaucer * 0.68, L.saucerH * 0.45], [0, L.saucerH * 0.45]
  ], 16));
  const cupGeo = makeLatheProfile([
    [0, 0], [L.rCup * 0.68, 0], [L.rCup * 0.72, L.cupH * 0.14],
    [L.rCup, L.cupH * 0.56], [L.rCup * 0.96, L.cupH],
    [L.rCup * 0.82, L.cupH], [L.rCup * 0.78, L.cupH * 0.76], [0, L.cupH * 0.76]
  ], 16);
  const cupLiqGeo = makeLatheProfile([
    [0, L.cupH * 0.72], [L.rCup * 0.80, L.cupH * 0.72], [L.rCup * 0.81, L.cupH * 0.82], [0, L.cupH * 0.82]
  ], 14);
  const cupRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCup * 0.95, L.cupH * 0.88], [L.rCup * 1.01, L.cupH * 0.90],
    [L.rCup * 1.01, L.cupH * 0.98], [L.rCup * 0.94, L.cupH * 0.98]
  ], 16));

  let cupXList;
  if (hasMatchaKit) {
    cupXList = cupCount === 1
      ? [-L.innerW * 0.08]
      : cupCount === 2
        ? [-L.innerW * 0.25, L.innerW * 0.04]
        : [-L.innerW * 0.31, -L.innerW * 0.09, L.innerW * 0.13];
  } else {
    cupXList = cupCount === 1
      ? [L.innerW * 0.12]
      : cupCount === 2
        ? [-L.innerW * 0.12, L.innerW * 0.18]
        : [-L.innerW * 0.26, L.innerW * 0.02, L.innerW * 0.30];
  }

  for (let i = 0; i < cupXList.length; i++) {
    const cx = cupXList[i];
    const cz = L.cupZ + (i % 2 === 1 ? -0.008 * S : 0.006 * S);
    const yaw = (rand() - 0.5) * 0.18;

    const saucer = makeMesh(`yunomi_saucer_${i + 1}`, saucerGeo, matTrayWood);
    saucer.position.set(cx, L.deckY - 0.001 * S, cz);
    animGroup.add(saucer);

    const cup = markNamedPart(makeMesh(`yunomi_cup_${i + 1}`, cupGeo, matCeramic));
    cup.position.set(cx, L.deckY + L.saucerH * 0.42, cz);
    cup.rotation.y = yaw;
    animGroup.add(cup);

    const liq = makeMesh(`yunomi_tea_${i + 1}`, cupLiqGeo, matTeaLiquid, false);
    liq.position.set(cx, L.deckY + L.saucerH * 0.42, cz);
    animGroup.add(liq);

    const rim = makeMesh(`yunomi_rim_${i + 1}`, cupRimGeo, matBrass);
    rim.position.set(cx, L.deckY + L.saucerH * 0.42, cz);
    animGroup.add(rim);
  }
  saucerGeo.dispose();
  cupGeo.dispose();
  cupLiqGeo.dispose();
  cupRimGeo.dispose();

  if (hasMatchaKit) {
    const bowlGeo = makeLatheProfile([
      [0, 0], [L.rBowl * 0.58, 0], [L.rBowl * 0.62, L.bowlH * 0.16],
      [L.rBowl * 0.96, L.bowlH * 0.52], [L.rBowl, L.bowlH * 0.94],
      [L.rBowl * 0.92, L.bowlH], [L.rBowl * 0.84, L.bowlH],
      [L.rBowl * 0.78, L.bowlH * 0.68], [0, L.bowlH * 0.68]
    ], 18);
    const bowlMesh = markNamedPart(makeMesh('matcha_chawan_bowl', bowlGeo, matStoneware));
    bowlMesh.position.set(L.bowlX, L.deckY - 0.001 * S, L.bowlZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const matchaLiqGeo = makeLatheProfile([
      [0, L.bowlH * 0.66], [L.rBowl * 0.82, L.bowlH * 0.66],
      [L.rBowl * 0.83, L.bowlH * 0.78], [0, L.bowlH * 0.79]
    ], 16);
    const matchaLiq = makeMesh('matcha_chawan_liquid', matchaLiqGeo, matTeaLiquid, false);
    matchaLiq.position.set(L.bowlX, L.deckY, L.bowlZ);
    animGroup.add(matchaLiq);
    matchaLiqGeo.dispose();

    const foamGeo = makeSmoothBlob(0.011 * S, {
      wSeg: 8, hSeg: 6, amp: 0.08, freq: 3.0, scaleX: 1.25, scaleY: 0.38, scaleZ: 1.15, seed: 5
    });
    for (const [fi, fx, fz] of [[1, -0.012, 0.008], [2, 0.014, -0.006], [3, 0.002, 0.014]]) {
      const foam = makeMesh(`matcha_foam_puff_${fi}`, foamGeo, matTeaLiquid, false);
      foam.position.set(L.bowlX + fx * S, L.deckY + L.bowlH * 0.79, L.bowlZ + fz * S);
      animGroup.add(foam);
    }
    foamGeo.dispose();

    const scoopPts = [
      [L.bowlX - 0.050 * S, L.deckY + L.bowlH + 0.004 * S, L.bowlZ - 0.014 * S],
      [L.bowlX - 0.010 * S, L.deckY + L.bowlH + 0.005 * S, L.bowlZ - 0.002 * S],
      [L.bowlX + 0.032 * S, L.deckY + L.bowlH + 0.006 * S, L.bowlZ + 0.010 * S],
      [L.bowlX + 0.048 * S, L.deckY + L.bowlH + 0.001 * S, L.bowlZ + 0.015 * S]
    ];
    const scoopGeo = makeTaperedTube(scoopPts, [0.0045 * S, 0.005 * S, 0.006 * S, 0.008 * S], 12, 6, { profile: 'strap' });
    animGroup.add(markNamedPart(makeMesh('chashaku_bamboo_scoop', scoopGeo, matBamboo)));
    scoopGeo.dispose();

    const caddyGeo = makeLatheProfile([
      [0, 0], [L.rCaddy * 0.72, 0], [L.rCaddy, L.caddyH * 0.42],
      [L.rCaddy * 0.98, L.caddyH * 0.68], [L.rCaddy * 0.88, L.caddyH * 0.72], [0, L.caddyH * 0.72]
    ], 16);
    const caddyMesh = markNamedPart(makeMesh('natsume_tea_caddy', caddyGeo, matCaddy));
    caddyMesh.position.set(L.caddyX, L.deckY - 0.001 * S, L.caddyZ);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const caddyLidGeo = makeLatheProfile([
      [0, L.caddyH * 0.68], [L.rCaddy * 1.02, L.caddyH * 0.68],
      [L.rCaddy * 1.02, L.caddyH * 0.92], [L.rCaddy * 0.84, L.caddyH], [0, L.caddyH]
    ], 16);
    const caddyLid = makeMesh('natsume_caddy_lid', caddyLidGeo, matCaddy);
    caddyLid.position.set(L.caddyX, L.deckY - 0.001 * S, L.caddyZ);
    animGroup.add(caddyLid);
    caddyLidGeo.dispose();

    const caddyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCaddy * 1.01, L.caddyH * 0.65], [L.rCaddy * 1.06, L.caddyH * 0.66],
      [L.rCaddy * 1.06, L.caddyH * 0.72], [L.rCaddy * 1.01, L.caddyH * 0.73]
    ], 16));
    const caddyBand = makeMesh('natsume_gold_band', caddyBandGeo, matBrass);
    caddyBand.position.set(L.caddyX, L.deckY - 0.001 * S, L.caddyZ);
    animGroup.add(caddyBand);
    caddyBandGeo.dispose();

    const holderGeo = makeLatheProfile([
      [0, 0], [L.rWhisk * 0.84, 0], [L.rWhisk * 0.74, L.whiskH * 0.22],
      [L.rWhisk * 0.56, L.whiskH * 0.34], [0, L.whiskH * 0.34]
    ], 14);
    const holderMesh = markNamedPart(makeMesh('chasen_whisk_holder', holderGeo, matCeramic));
    holderMesh.position.set(L.whiskX, L.deckY - 0.001 * S, L.whiskZ);
    animGroup.add(holderMesh);
    holderGeo.dispose();

    const whiskHandleGeo = makeLatheProfile([
      [0, L.whiskH * 0.68], [L.rWhisk * 0.52, L.whiskH * 0.68],
      [L.rWhisk * 0.48, L.whiskH], [0, L.whiskH]
    ], 12);
    const whiskHandle = markNamedPart(makeMesh('chasen_whisk_handle', whiskHandleGeo, matBamboo));
    whiskHandle.position.set(L.whiskX, L.deckY, L.whiskZ);
    animGroup.add(whiskHandle);
    whiskHandleGeo.dispose();

    for (let t = 0; t < 8; t++) {
      const a = (t / 8) * Math.PI * 2;
      const c = Math.cos(a), s = Math.sin(a);
      const tinePts = [
        [L.whiskX + c * L.rWhisk * 0.46, L.deckY + L.whiskH * 0.70, L.whiskZ + s * L.rWhisk * 0.46],
        [L.whiskX + c * L.rWhisk * 0.96, L.deckY + L.whiskH * 0.46, L.whiskZ + s * L.rWhisk * 0.96],
        [L.whiskX + c * L.rWhisk * 0.80, L.deckY + L.whiskH * 0.14, L.whiskZ + s * L.rWhisk * 0.80]
      ];
      const tineGeo = makeTaperedTube(tinePts, [0.0032 * S, 0.0028 * S, 0.0020 * S], 8, 5);
      animGroup.add(makeMesh(`chasen_whisk_tine_${t + 1}`, tineGeo, matBamboo));
      tineGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.deckY + 0.04 * S, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_tea_set_main',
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