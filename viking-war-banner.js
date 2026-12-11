// Asset: viking_war_banner | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped Nordic stone plinth + tapered iron-bound oak mast + horned crossbar + skinned 512px raven banner + optional bossed shield, ember braziers & runestone.

export const meta = {
  id: 'viking_war_banner',
  name: 'Viking War Banner',
  pack: 'viking_nordic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_marker', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['viking', 'nordic', 'banner', 'flag', 'standard', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front plinth approach marker for rallying troops or placing offerings',
    roof_mount: 'Mast finial crown mount for status VFX or perched ravens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'raven_crimson',
      options: ['raven_crimson', 'fjord_cobalt', 'valhalla_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.5,
      max: 4.0,
      step: 0.25
    },
    hasShieldAndBraziers: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Raven Crimson War Standard',
      values: { colorway: 'raven_crimson', accentColor: '', bannerHeight: 3.2, hasShieldAndBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Scout Fjord Pennant',
      values: { colorway: 'fjord_cobalt', accentColor: '', bannerHeight: 2.5, hasShieldAndBraziers: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Jarl Battle Banner',
      values: { colorway: 'valhalla_emerald', accentColor: '', bannerHeight: 4.0, hasShieldAndBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ember Hearth Banner',
      values: { colorway: 'raven_crimson', accentColor: '#FF9E2C', bannerHeight: 3.5, hasShieldAndBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Fjord Outpost Standard',
      values: { colorway: 'fjord_cobalt', accentColor: '#00E5FF', bannerHeight: 3.0, hasShieldAndBraziers: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'viking_longhouse',
    'viking_rune_stone',
    'viking_watchtower',
    'viking_hearth_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeSmoothBlob,
    makeSubdividedSheet, makeTaperedTube, makeDiamondBlade, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    bindAutoSkinByAxis, inferWorldTerrainRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['raven_crimson', 'fjord_cobalt', 'valhalla_emerald'], 'raven_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.5, 4.0, 3.2);
  const hasShieldAndBraziers = options.hasShieldAndBraziers !== undefined ? Boolean(options.hasShieldAndBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, hasShieldAndBraziers, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'nature_structure',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    raven_crimson:    { cloth: '#A62C38', clothDark: '#691922', wood: '#7A4F2C', stone: '#757E8A', iron: '#383F49', brass: '#D4A24C', glow: '#FF9E2C' },
    fjord_cobalt:     { cloth: '#285A9E', clothDark: '#193968', wood: '#6A472B', stone: '#7C8794', iron: '#343B45', brass: '#C8A65C', glow: '#00E5FF' },
    valhalla_emerald: { cloth: '#2D6E4E', clothDark: '#1B4732', wood: '#734B28', stone: '#6E7874', iron: '#3A4048', brass: '#DFB04E', glow: '#FFBE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.raven_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const poleTopY = bannerHeight * S;
  const plinthBotH = 0.16 * S;
  const plinthTopH = 0.14 * S;
  const plinthTopY = plinthBotH + plinthTopH;
  const rPlinthBot = 0.64 * S;
  const rPlinthTop = 0.44 * S;
  const rPoleBot = 0.072 * S;
  const rPoleTop = 0.048 * S;
  const crossbarY = poleTopY - 0.34 * S;
  const crossbarW = 1.26 * S;
  const rCrossbar = 0.040 * S;
  const bannerW = 0.94 * S;
  const bannerClothH = clamp(bannerHeight * 0.50, 1.18, 1.92, 1.56) * S;
  const clothTopY = crossbarY - 0.048 * S;
  const clothZ = rPoleTop + 0.030 * S;
  const rShield = 0.24 * S;
  const shieldZ = clothZ + 0.042 * S;
  const brazierX = crossbarW * 0.45;
  const brazierChainDrop = 0.34 * S;
  const rBrazier = 0.095 * S;

  const L = strictLayout({
    S,
    poleTopY,
    plinthBotH,
    plinthTopH,
    plinthTopY,
    rPlinthBot,
    rPlinthTop,
    rPoleBot,
    rPoleTop,
    crossbarY,
    crossbarW,
    rCrossbar,
    bannerW,
    bannerClothH,
    clothTopY,
    clothZ,
    rShield,
    shieldZ,
    brazierX,
    brazierChainDrop,
    rBrazier
  });

  const matStone = makeMat('mat_viking_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_viking_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matClothTrim = makeMat('mat_viking_cloth_trim', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_viking_leather', 'secondary_trim', {
    color: '#5A3A22', roughness: 0.70, metalness: 0.04, microKind: 'leather'
  });
  const matIron = makeMat('mat_viking_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_viking_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matMoss = makeMat('mat_viking_moss', 'primary_surface', {
    color: '#4F7A46', roughness: 0.88, metalness: 0.02
  });
  const matGlow = makeMat('mat_viking_ember_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matBannerCloth = makeCanvasDecal('mat_viking_banner_cloth', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cloth;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = pal.clothDark;
    ctx2d.fillRect(0, 0, w, h * 0.08);
    ctx2d.fillRect(0, h * 0.90, w, h * 0.10);
    ctx2d.fillRect(0, 0, w * 0.09, h);
    ctx2d.fillRect(w * 0.91, 0, w * 0.09, h);

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(w * 0.11, h * 0.09, w * 0.78, h * 0.80);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.145, h * 0.12, w * 0.71, h * 0.74);

    // Nordic knotwork diamonds along top & bottom bands
    ctx2d.fillStyle = pal.brass;
    for (let i = 0; i < 6; i++) {
      const dx = w * (0.18 + i * 0.128);
      for (const dy of [h * 0.04, h * 0.945]) {
        ctx2d.beginPath();
        ctx2d.moveTo(dx, dy - 10);
        ctx2d.lineTo(dx + 12, dy);
        ctx2d.lineTo(dx, dy + 10);
        ctx2d.lineTo(dx - 12, dy);
        ctx2d.closePath();
        ctx2d.fill();
      }
    }

    // Central Nordic ring + stylized raven silhouette
    const cx = w * 0.5;
    const cy = h * 0.46;
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.27, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#1D222A';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.15);
    ctx2d.lineTo(cx + w * 0.06, cy - h * 0.11);
    ctx2d.lineTo(cx + w * 0.23, cy - h * 0.14);
    ctx2d.lineTo(cx + w * 0.19, cy - h * 0.02);
    ctx2d.lineTo(cx + w * 0.07, cy + h * 0.04);
    ctx2d.lineTo(cx + w * 0.11, cy + h * 0.16);
    ctx2d.lineTo(cx, cy + h * 0.11);
    ctx2d.lineTo(cx - w * 0.11, cy + h * 0.16);
    ctx2d.lineTo(cx - w * 0.07, cy + h * 0.04);
    ctx2d.lineTo(cx - w * 0.19, cy - h * 0.02);
    ctx2d.lineTo(cx - w * 0.23, cy - h * 0.14);
    ctx2d.lineTo(cx - w * 0.06, cy - h * 0.11);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    ctx2d.stroke();

    // Lower rune triad
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 7;
    ctx2d.lineCap = 'round';
    const ry = h * 0.76;
    for (const rx of [w * 0.34, w * 0.50, w * 0.66]) {
      ctx2d.beginPath();
      ctx2d.moveTo(rx, ry - 26);
      ctx2d.lineTo(rx, ry + 26);
      ctx2d.moveTo(rx, ry - 12);
      ctx2d.lineTo(rx + 16, ry - 24);
      ctx2d.moveTo(rx, ry + 4);
      ctx2d.lineTo(rx - 14, ry - 8);
      ctx2d.stroke();
    }
  }, { width: 512, height: 512, roughness: 0.80, metalness: 0.02, transparent: false, doubleSide: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.raven_crimson;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_viking_stone) matByName.mat_viking_stone.color.set(p.stone);
    if (matByName.mat_viking_wood) matByName.mat_viking_wood.color.set(p.wood);
    if (matByName.mat_viking_cloth_trim) matByName.mat_viking_cloth_trim.color.set(p.cloth);
    if (matByName.mat_viking_iron) matByName.mat_viking_iron.color.set(p.iron);
    if (matByName.mat_viking_brass) matByName.mat_viking_brass.color.set(p.brass);
    if (matByName.mat_viking_ember_glow) {
      matByName.mat_viking_ember_glow.color.set(g);
      setDayEmissive(matByName.mat_viking_ember_glow, g, 0.20);
      setNightEmissive(matByName.mat_viking_ember_glow, g, 1.55);
    }
    if (matByName.mat_viking_rune_decal) {
      setDayEmissive(matByName.mat_viking_rune_decal, g, 0.14);
      setNightEmissive(matByName.mat_viking_rune_decal, g, 1.35);
    }
  });

  // ---- 1. Stepped Nordic Stone Plinth & Base Anchors ----
  const plinthBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot * 0.96, L.plinthBotH * 0.72],
    [L.rPlinthBot * 0.88, L.plinthBotH],
    [0, L.plinthBotH]
  ], 8, null, 32));
  const plinthBot = markNamedPart(makeMesh('banner_plinth_base', plinthBotGeo, matStone));
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthBotH - 0.01 * S],
    [L.rPlinthTop, L.plinthBotH - 0.01 * S],
    [L.rPlinthTop * 0.94, L.plinthTopY - 0.02 * S],
    [L.rPlinthTop * 0.84, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8, null, 32));
  const plinthTop = markNamedPart(makeMesh('banner_plinth_tier', plinthTopGeo, matStone));
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  // Base iron socket collar + 4 diagonal iron anchor struts
  const socketCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthTopY - 0.02 * S],
    [L.rPoleBot * 2.1, L.plinthTopY - 0.02 * S],
    [L.rPoleBot * 1.9, L.plinthTopY + 0.06 * S],
    [L.rPoleBot * 1.35, L.plinthTopY + 0.18 * S],
    [L.rPoleBot * 1.25, L.plinthTopY + 0.24 * S],
    [0, L.plinthTopY + 0.24 * S]
  ], 10, null, 30));
  const socketCollar = markNamedPart(makeMesh('banner_base_socket', socketCollarGeo, matIron));
  animGroup.add(socketCollar);
  socketCollarGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.020 * S, 0.024 * S, 0.032 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    makeStrutBetween(
      `base_brace_${i + 1}`,
      [ca * (L.rPlinthTop * 0.72), L.plinthTopY - 0.01 * S, sa * (L.rPlinthTop * 0.72)],
      [ca * (L.rPoleBot * 0.85), L.plinthTopY + 0.44 * S, sa * (L.rPoleBot * 0.85)],
      [0.026 * S, 0.020 * S],
      matIron,
      { parent: animGroup, embed: 0.022 * S }
    );
    const bolt = makeMesh(`plinth_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(ca * (L.rPlinthTop * 0.72), L.plinthTopY + 0.01 * S, sa * (L.rPlinthTop * 0.72));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Asymmetric plinth scatter (mossy boulders on rear-left, clamped inside plinth)
  const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 11
  })));
  const mossGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.1, seed: 5 });
  for (const [ri, rx, ry, rz, sc] of [
    [1, 0.34 * S, L.plinthBotH + 0.03 * S, -0.22 * S, 1.0],
    [2, 0.20 * S, L.plinthBotH + 0.02 * S, -0.34 * S, 0.75]
  ]) {
    const rock = makeMesh(`plinth_boulder_${ri}`, rockGeo, matStone);
    rock.position.set(rx, ry, rz);
    rock.scale.setScalar(sc);
    rock.rotation.set(0.05 * (rand() - 0.5), ri * 1.1, 0.05 * (rand() - 0.5));
    animGroup.add(rock);
  }
  const mossPatch = makeMesh('plinth_moss_tuft', mossGeo, matMoss);
  mossPatch.position.set(0.32 * S, L.plinthBotH + 0.095 * S, -0.20 * S);
  animGroup.add(mossPatch);
  rockGeo.dispose();
  mossGeo.dispose();

  // ---- 2. Tapered Oak Mast, Iron Bands & Spearhead Finial ----
  const poleGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.04 * S],
    [L.rPoleBot, L.plinthTopY - 0.04 * S],
    [L.rPoleBot * 0.88, L.plinthTopY + (L.poleTopY - L.plinthTopY) * 0.45],
    [L.rPoleTop, L.poleTopY],
    [0, L.poleTopY]
  ], 12, null, 40);
  const poleMesh = markNamedPart(makeMesh('banner_oak_mast', poleGeo, matWood));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  // Iron reinforcing bands along mast
  const bandFracs = [0.28, 0.56, 0.80];
  for (let b = 0; b < bandFracs.length; b++) {
    const by = L.plinthTopY + (L.poleTopY - L.plinthTopY) * bandFracs[b];
    const rAtY = L.rPoleBot + (L.rPoleTop - L.rPoleBot) * bandFracs[b];
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.036 * S],
      [rAtY + 0.011 * S, -0.036 * S],
      [rAtY + 0.014 * S, 0],
      [rAtY + 0.011 * S, 0.036 * S],
      [0, 0.036 * S]
    ], 10, null, 30));
    const band = makeMesh(`mast_iron_band_${b + 1}`, bandGeo, matIron);
    band.position.set(0, by, 0);
    animGroup.add(band);
    bandGeo.dispose();
  }

  // Spearhead crown finial at mast top
  const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleTop * 1.45, 0],
    [L.rPoleTop * 1.55, 0.05 * S],
    [L.rPoleTop * 1.15, 0.11 * S],
    [0, 0.11 * S]
  ], 10, null, 30));
  const finialCollar = markNamedPart(makeMesh('banner_finial_collar', finialCollarGeo, matBrass));
  finialCollar.position.set(0, L.poleTopY - 0.02 * S, 0);
  animGroup.add(finialCollar);
  finialCollarGeo.dispose();

  const spearGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.36 * S, 0.055 * S, 0.095 * S, 0.032 * S, 0.34));
  const spearFinial = markNamedPart(makeMesh('banner_spear_finial', spearGeo, matIron));
  spearFinial.position.set(0, L.poleTopY + 0.07 * S, 0);
  animGroup.add(spearFinial);
  spearGeo.dispose();

  for (const sgn of [-1, 1]) {
    const wingGeo = makeTaperedTube(
      [
        [sgn * 0.025 * S, L.poleTopY + 0.10 * S, 0],
        [sgn * 0.12 * S, L.poleTopY + 0.13 * S, 0],
        [sgn * 0.16 * S, L.poleTopY + 0.22 * S, 0]
      ],
      [0.018 * S, 0.015 * S, 0.006 * S],
      8, 6, { capEnds: true }
    );
    animGroup.add(makeMesh(`finial_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matBrass));
    wingGeo.dispose();
  }

  // ---- 3. Crossbar, Horn Finials, Braces & Rear Clamp ----
  const crossbarGeo = makeLatheProfile([
    [0, -L.crossbarW * 0.5],
    [L.rCrossbar * 0.88, -L.crossbarW * 0.5],
    [L.rCrossbar, -L.crossbarW * 0.22],
    [L.rCrossbar, L.crossbarW * 0.22],
    [L.rCrossbar * 0.88, L.crossbarW * 0.5],
    [0, L.crossbarW * 0.5]
  ], 10, null, 36);
  const crossbarMesh = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matWood));
  crossbarMesh.rotation.z = -Math.PI * 0.5;
  crossbarMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  // Crossbar end caps & curved Nordic horn finials + diagonal struts
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.25, 0],
    [L.rCrossbar * 1.32, 0.045 * S],
    [L.rCrossbar * 1.05, 0.095 * S],
    [0, 0.095 * S]
  ], 10, null, 30));
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`crossbar_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matIron);
    cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sgn * (L.crossbarW * 0.5 - 0.02 * S), L.crossbarY, 0);
    animGroup.add(cap);

    const hornGeo = makeTaperedTube(
      [
        [sgn * (L.crossbarW * 0.5 + 0.04 * S), L.crossbarY, 0],
        [sgn * (L.crossbarW * 0.5 + 0.14 * S), L.crossbarY + 0.05 * S, 0.02 * S],
        [sgn * (L.crossbarW * 0.5 + 0.17 * S), L.crossbarY + 0.17 * S, 0.04 * S]
      ],
      [0.030 * S, 0.021 * S, 0.007 * S],
      8, 8, { capEnds: true }
    );
    animGroup.add(makeMesh(`crossbar_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBrass));
    hornGeo.dispose();

    makeStrutBetween(
      `crossbar_brace_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.rPoleTop * 0.75), L.crossbarY - 0.30 * S, 0],
      [sgn * (L.crossbarW * 0.28), L.crossbarY - 0.01 * S, 0],
      0.020 * S,
      matIron,
      { parent: animGroup, embed: 0.022 * S }
    );
  }
  capGeo.dispose();

  // Center junction iron clamp + rear decorative rivets & war-horn loop (back_34 detail)
  const junctionPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.12 * S, 0.018 * S, 2, 2.5));
  const junctionClamp = markNamedPart(makeMesh('crossbar_center_clamp', junctionPlateGeo, matIron));
  junctionClamp.position.set(0, L.crossbarY, 0);
  animGroup.add(junctionClamp);
  junctionPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rr = makeMesh(`rear_clamp_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rr.position.set(sx * 0.055 * S, L.crossbarY + sy * 0.055 * S, -0.062 * S);
      animGroup.add(rr);
    }
  }
  const rearStrapGeo = makeTaperedTube(
    [
      [0.05 * S, L.crossbarY - 0.04 * S, -0.055 * S],
      [0.08 * S, L.crossbarY - 0.22 * S, -0.095 * S],
      [-0.04 * S, L.crossbarY - 0.34 * S, -0.085 * S],
      [-0.05 * S, L.crossbarY - 0.04 * S, -0.055 * S]
    ],
    0.012 * S, 10, 6, { profile: 'strap', capEnds: true }
  );
  animGroup.add(makeMesh('rear_leather_lanyard', rearStrapGeo, matLeather));
  rearStrapGeo.dispose();

  // ---- 4. Skinned Flowing Banner Cloth & Hanging Rings ----
  const ringGeo = new THREE.TorusGeometry(0.050 * S, 0.011 * S, 8, 14);
  for (let i = 0; i < 4; i++) {
    const rx = (-0.36 + i * 0.24) * L.bannerW;
    const ring = makeMesh(`banner_hang_ring_${i + 1}`, ringGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, L.crossbarY - 0.008 * S, 0.014 * S);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.clothTopY, L.clothZ], {
    role: 'cloth_chain',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-22, 22], y: [-16, 16], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 6.5, swayHz: 0.6 }
  }));

  const clothGeo = makeSubdividedSheet(L.bannerW, L.bannerClothH, 0.014 * S, {
    segX: 10,
    segY: 14,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.76,
    curveZ: 0.052 * S,
    slopeZ: 0.018 * S,
    wrapCurvX: 0.16,
    pleatAmp: 0.015 * S,
    pleatCount: 3,
    centered: false
  });
  const clothRig = bindAutoSkinByAxis('viking_banner_cloth', clothGeo, matBannerCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  clothRig.mesh.receiveShadow = false;
  markNamedPart(clothRig.mesh);
  clothGeo.dispose();

  // Decorative cloth side streamers hanging from outer crossbar collars
  const streamerGeo = makeRoundedBox(0.068 * S, 0.42 * S, 0.014 * S, 0.006 * S, 2, 2.4, 0.72);
  for (const sgn of [-1, 1]) {
    const streamer = makeMesh(`crossbar_streamer_${sgn > 0 ? 'l' : 'r'}`, streamerGeo, matClothTrim);
    streamer.position.set(sgn * (L.bannerW * 0.5 + 0.065 * S), L.crossbarY - 0.23 * S, 0.01 * S);
    streamer.rotation.z = sgn * 0.06;
    animGroup.add(streamer);
  }
  streamerGeo.dispose();

  // ---- 5. Optional Hero Shield, Hanging Ember Braziers & Carved Runestone ----
  if (hasShieldAndBraziers) {
    // Viking Round Bossed Shield centered on front crossbar junction
    const shieldGeo = makeLatheProfile([
      [0, -0.016 * S],
      [L.rShield, -0.016 * S],
      [L.rShield, 0.016 * S],
      [0, 0.016 * S]
    ], 18, null, 35);
    const shieldMesh = markNamedPart(makeMesh('viking_crest_shield', shieldGeo, matWood));
    shieldMesh.rotation.x = Math.PI * 0.5;
    shieldMesh.position.set(0, L.crossbarY + 0.01 * S, L.shieldZ);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const shieldRimGeo = new THREE.TorusGeometry(L.rShield, 0.020 * S, 8, 20);
    const shieldRim = makeMesh('viking_shield_rim', shieldRimGeo, matIron);
    shieldRim.position.set(0, L.crossbarY + 0.01 * S, L.shieldZ);
    animGroup.add(shieldRim);
    shieldRimGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.082 * S, 0],
      [0.072 * S, 0.026 * S],
      [0.044 * S, 0.056 * S],
      [0, 0.066 * S]
    ], 12, null, 32));
    const shieldBoss = markNamedPart(makeMesh('viking_shield_boss', bossGeo, matBrass));
    shieldBoss.rotation.x = Math.PI * 0.5;
    shieldBoss.position.set(0, L.crossbarY + 0.01 * S, L.shieldZ + 0.012 * S);
    animGroup.add(shieldBoss);
    bossGeo.dispose();

    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const sr = makeMesh(`shield_rivet_${k + 1}`, rivetGeo, matBrass);
      sr.position.set(Math.cos(a) * (L.rShield - 0.022 * S), L.crossbarY + 0.01 * S + Math.sin(a) * (L.rShield - 0.022 * S), L.shieldZ + 0.018 * S);
      animGroup.add(sr);
    }

    const shieldDecalMat = makeCanvasDecal('mat_viking_shield_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      for (let q = 0; q < 8; q++) {
        ctx2d.fillStyle = q % 2 === 0 ? pal.cloth : '#E8DCC6';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, w * 0.48, q * Math.PI * 0.25, (q + 1) * Math.PI * 0.25);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
      ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.06, clipCircle: true });
    mountSurfaceDecal('viking_shield_paint', shieldMesh, shieldDecalMat, [L.rShield * 1.76, L.rShield * 1.76], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Twin hanging iron ember braziers on crossbar ends
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.075 * S],
      [L.rBrazier * 0.45, -0.075 * S],
      [L.rBrazier, -0.015 * S],
      [L.rBrazier * 1.06, 0.025 * S],
      [L.rBrazier * 0.78, 0.025 * S],
      [0, -0.03 * S]
    ], 10, null, 30));
    const capLanternGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBrazier * 0.92, 0],
      [L.rBrazier * 0.52, 0.062 * S],
      [0, 0.085 * S]
    ], 10, null, 30));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBrazier * 0.56, 0)));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * L.brazierX;
      const bTopY = L.crossbarY - L.brazierChainDrop;
      const bBowlY = bTopY - 0.14 * S;

      makeStrutBetween(
        `brazier_chain_${tag}`,
        [bx, L.crossbarY - 0.01 * S, 0],
        [bx, bTopY + 0.06 * S, 0],
        0.012 * S,
        matIron,
        { parent: animGroup, embed: 0.02 * S }
      );

      const capMesh = makeMesh(`brazier_cap_${tag}`, capLanternGeo, matIron);
      capMesh.position.set(bx, bTopY, 0);
      animGroup.add(capMesh);

      const bowlMesh = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
      bowlMesh.position.set(bx, bBowlY, 0);
      animGroup.add(bowlMesh);

      const emberMesh = makeMesh(`brazier_ember_${tag}`, emberGeo, matGlow, false);
      emberMesh.position.set(bx, bBowlY + 0.055 * S, 0);
      emberMesh.rotation.y = sgn * 0.4;
      animGroup.add(emberMesh);

      for (let c = 0; c < 4; c++) {
        const ca = Math.cos(c * Math.PI * 0.5 + Math.PI * 0.25);
        const sa = Math.sin(c * Math.PI * 0.5 + Math.PI * 0.25);
        makeStrutBetween(
          `brazier_rib_${tag}_${c + 1}`,
          [bx + ca * (L.rBrazier * 0.84), bBowlY + 0.015 * S, sa * (L.rBrazier * 0.84)],
          [bx + ca * (L.rBrazier * 0.72), bTopY + 0.01 * S, sa * (L.rBrazier * 0.72)],
          0.009 * S,
          matIron,
          { parent: animGroup, embed: 0.014 * S }
        );
      }
    }
    bowlGeo.dispose();
    capLanternGeo.dispose();
    emberGeo.dispose();

    // Hero asymmetric carved runestone on front-right of plinth (strictly inside rPlinthBot)
    const runeStoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.14 * S, 0],
        [0.14 * S, 0],
        [0.12 * S, 0.40 * S],
        [0.03 * S, 0.54 * S],
        [-0.10 * S, 0.48 * S]
      ],
      0.11 * S,
      0.016 * S,
      { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 }
    ));
    const runeStone = markNamedPart(makeMesh('plinth_runestone', runeStoneGeo, matStone));
    runeStone.position.set(-0.34 * S, L.plinthBotH - 0.025 * S, 0.24 * S);
    runeStone.rotation.set(-0.04, 0.36, 0.06);
    animGroup.add(runeStone);
    runeStoneGeo.dispose();

    const matRuneDecal = makeCanvasDecal('mat_viking_rune_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 14;
      ctx2d.lineCap = 'round';
      ctx2d.lineJoin = 'round';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.14);
      ctx2d.lineTo(w * 0.5, h * 0.86);
      ctx2d.moveTo(w * 0.5, h * 0.26);
      ctx2d.lineTo(w * 0.76, h * 0.42);
      ctx2d.lineTo(w * 0.5, h * 0.56);
      ctx2d.moveTo(w * 0.5, h * 0.46);
      ctx2d.lineTo(w * 0.26, h * 0.30);
      ctx2d.moveTo(w * 0.5, h * 0.68);
      ctx2d.lineTo(w * 0.74, h * 0.82);
      ctx2d.stroke();
    }, {
      width: 256,
      height: 256,
      roughness: 0.22,
      metalness: 0.05,
      emissive: glowHex,
      emissiveIntensity: nightMode ? 1.35 : 0.14,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.14,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.35,
      nightUseAccent: true
    });
    mountSurfaceDecal('runestone_glow_glyph', runeStone, matRuneDecal, [0.16 * S, 0.30 * S], {
      face: '+z',
      offsetUV: [0, 0.02 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }
  rivetGeo.dispose();

  // ---- 6. Sockets & Analytical Collider ----
  addSocket('front_entry', animGroup, [0, 0, L.rPlinthBot + 0.25 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.poleTopY + 0.38 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_viking_banner_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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