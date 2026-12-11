// Asset: viking_rune_totem | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Stylized vinyl_chibi Norse carved guardian totem on a stepped cairn plinth with glowing runes,
// winged scrollboards, optional horned Valknut crown, mounted round shields, banner, and iron brazier.

export const meta = {
  id: 'viking_rune_totem',
  name: 'Viking Rune Totem',
  pack: 'viking_nordic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_shrine', 'night_runes', 'customizable_colorway'],
  sceneTags: ['viking', 'nordic', 'totem', 'rune', 'shrine', 'monument', 'vinyl_chibi'],
  region: ['nordic'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ritual zone facing the carved Viking totem',
    roof_mount: 'Crown apex atop the totem pillar for birds, banners, or aura VFX',
    top_stack: 'Offering bowl pedestal at the front of the stone cairn plinth'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fjord_oak',
      options: ['fjord_oak', 'frost_ash', 'valhalla_gilt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.4,
      step: 0.2
    },
    hasSideShieldsAndBrazier: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHornedCrown: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Fjord Oak Totem',
      values: {
        colorway: 'fjord_oak',
        accentColor: '',
        totemHeight: 3.4,
        hasSideShieldsAndBrazier: true,
        hasHornedCrown: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Weathered Waymarker',
      values: {
        colorway: 'frost_ash',
        accentColor: '',
        totemHeight: 2.6,
        hasSideShieldsAndBrazier: false,
        hasHornedCrown: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Valhalla Shrine',
      values: {
        colorway: 'valhalla_gilt',
        accentColor: '',
        totemHeight: 4.4,
        hasSideShieldsAndBrazier: true,
        hasHornedCrown: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Frost Rune Night Shrine',
      values: {
        colorway: 'frost_ash',
        accentColor: '#00E5FF',
        totemHeight: 3.6,
        hasSideShieldsAndBrazier: true,
        hasHornedCrown: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Horned Solo Pillar',
      values: {
        colorway: 'valhalla_gilt',
        accentColor: '#FF9E2C',
        totemHeight: 3.2,
        hasSideShieldsAndBrazier: false,
        hasHornedCrown: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'viking_longhouse',
    'nordic_rune_stone',
    'viking_mead_barrel',
    'nordic_watchtower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fjord_oak', 'frost_ash', 'valhalla_gilt'], 'fjord_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 2.6, 4.4, 3.4);
  const hasSideShieldsAndBrazier = options.hasSideShieldsAndBrazier !== undefined ? Boolean(options.hasSideShieldsAndBrazier) : true;
  const hasHornedCrown = options.hasHornedCrown !== undefined ? Boolean(options.hasHornedCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, totemHeight, hasSideShieldsAndBrazier, hasHornedCrown, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    fjord_oak: {
      wood: '#8A5B36', woodDark: '#5B391E', stone: '#76808C', iron: '#383F49',
      brass: '#D4A24C', cloth: '#B8363E', horn: '#EAE0CC', moss: '#4C8B48', rune: '#00E5FF'
    },
    frost_ash: {
      wood: '#8C8377', woodDark: '#4D4843', stone: '#8392A3', iron: '#2F3640',
      brass: '#B8C4D0', cloth: '#2F6FD6', horn: '#EEF5FB', moss: '#5C8F78', rune: '#00E5FF'
    },
    valhalla_gilt: {
      wood: '#7A4725', woodDark: '#4C2A14', stone: '#6E7775', iron: '#3A414A',
      brass: '#E6B84C', cloth: '#9E2F3B', horn: '#F2E4C6', moss: '#56A846', rune: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.fjord_oak;
  const runeHex = resolveHex(accentColor, pal.rune);
  const emberHex = '#FF9E2C';

  const plinthH1 = 0.24 * S;
  const plinthH2 = 0.20 * S;
  const plinthW1 = 2.05 * S;
  const plinthD1 = 1.92 * S;
  const plinthW2 = 1.48 * S;
  const plinthD2 = 1.38 * S;
  const plinthTopY = plinthH1 + plinthH2 - 0.02 * S;
  const pillarH = totemHeight * S;
  const rPillarBase = 0.36 * S;
  const rPillarMid = 0.30 * S;
  const rPillarTop = 0.25 * S;
  const pillarTopY = plinthTopY + pillarH;

  const L = strictLayout({
    S,
    plinthH1,
    plinthH2,
    plinthW1,
    plinthD1,
    plinthW2,
    plinthD2,
    plinthTopY,
    pillarH,
    rPillarBase,
    rPillarMid,
    rPillarTop,
    pillarTopY,
    tierRuneY: plinthTopY + pillarH * 0.25,
    tierMidY: plinthTopY + pillarH * 0.56,
    tierUpperY: plinthTopY + pillarH * 0.82,
    rShield: 0.32 * S,
    rBrazier: 0.22 * S,
    smooth: clamp(roleProfile.smoothness, 2.25, 2.6, 2.42)
  });

  const evalPillarRadius = (y) => {
    const t = clamp((y - L.plinthTopY) / L.pillarH, 0, 1, 0.5);
    if (t < 0.14) return L.rPillarBase - (L.rPillarBase - L.rPillarMid) * (t / 0.14);
    return L.rPillarMid - (L.rPillarMid - L.rPillarTop) * ((t - 0.14) / 0.86);
  };

  const matWood = makeMat('mat_totem_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark'
  });
  const matWoodDark = makeMat('mat_totem_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matIron = makeMat('mat_totem_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_totem_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matHorn = makeMat('mat_totem_horn', 'organic_skin', {
    color: pal.horn, roughness: 0.46, metalness: 0.04, microKind: 'horn_bone'
  });
  const matMoss = makeMat('mat_totem_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.02
  });
  const matRune = makeMat('mat_totem_rune_glow', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_totem_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.18,
    metalness: 0.05,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fjord_oak;
    const rGlow = rHex(applied.accentColor, p.rune);
    if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
    if (matByName.mat_totem_wood_dark) matByName.mat_totem_wood_dark.color.set(p.woodDark);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_iron) matByName.mat_totem_iron.color.set(p.iron);
    if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
    if (matByName.mat_totem_cloth) matByName.mat_totem_cloth.color.set(p.cloth);
    if (matByName.mat_totem_horn) matByName.mat_totem_horn.color.set(p.horn);
    if (matByName.mat_totem_moss) matByName.mat_totem_moss.color.set(p.moss);
    if (matByName.mat_totem_rune_glow) {
      matByName.mat_totem_rune_glow.color.set(rGlow);
      setDayEmissive(matByName.mat_totem_rune_glow, rGlow, 0.22);
      setNightEmissive(matByName.mat_totem_rune_glow, rGlow, 1.45);
    }
    if (matByName.mat_totem_ember) {
      setDayEmissive(matByName.mat_totem_ember, emberHex, 0.35);
      setNightEmissive(matByName.mat_totem_ember, emberHex, 1.55);
    }
  });

  const plinthBaseGeo = makeRoundedBox(L.plinthW1, L.plinthH1, L.plinthD1, 0.08 * S, 2, L.smooth, 0.94);
  const plinthBase = markNamedPart(makeMesh('totem_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthUpperGeo = makeRoundedBox(L.plinthW2, L.plinthH2, L.plinthD2, 0.06 * S, 2, L.smooth, 0.93);
  const plinthUpper = markNamedPart(makeMesh('totem_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.02 * S, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const cairnRockSpecs = [
    [-0.74, -0.64, 0.19, 1.2, 0.78, 1.05],
    [0.72, -0.66, 0.17, 1.1, 0.85, 1.15],
    [-0.76, 0.58, 0.16, 1.15, 0.74, 0.95],
    [0.76, 0.62, 0.15, 1.05, 0.72, 1.1]
  ];
  for (const [ci, [rx, rz, rRock, sx, sy, sz]] of cairnRockSpecs.entries()) {
    const rawRock = makeSmoothBlob(rRock * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + ci
    });
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
    const rock = makeMesh(`cairn_stone_${ci + 1}`, rockGeo, matStone);
    rock.position.set(rx * S, L.plinthH1 + rRock * sy * 0.42 * S, rz * S);
    rock.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI, (rand() - 0.5) * 0.10);
    animGroup.add(rock);
    rockGeo.dispose();
  }

  const mossGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.35, scaleY: 0.58, scaleZ: 1.15, seed: 23 });
  for (const [mi, mx, my, mz] of [
    [1, -0.58 * S, L.plinthTopY - 0.02 * S, -0.44 * S],
    [2, 0.54 * S, L.plinthH1 + 0.04 * S, -0.56 * S]
  ]) {
    const moss = makeMesh(`totem_moss_${mi}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    animGroup.add(moss);
  }
  mossGeo.dispose();

  const pillarPts = [
    [0, 0],
    [L.rPillarBase * 1.14, 0],
    [L.rPillarBase * 1.08, L.pillarH * 0.06],
    [L.rPillarBase * 0.96, L.pillarH * 0.14],
    [L.rPillarMid * 1.02, L.pillarH * 0.36],
    [L.rPillarMid * 0.95, L.pillarH * 0.44],
    [L.rPillarMid * 0.98, L.pillarH * 0.66],
    [L.rPillarTop * 1.05, L.pillarH * 0.72],
    [L.rPillarTop * 0.98, L.pillarH * 0.94],
    [L.rPillarTop * 1.06, L.pillarH * 0.985],
    [L.rPillarTop * 0.92, L.pillarH],
    [0, L.pillarH]
  ];
  const pillarGeo = makeLatheProfile(pillarPts, 18);
  const pillarMesh = markNamedPart(makeMesh('totem_main_pillar', pillarGeo, matWood));
  pillarMesh.position.set(0, L.plinthTopY - 0.03 * S, 0);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  const collarFracs = [0.13, 0.43, 0.71, 0.94];
  for (const [bi, frac] of collarFracs.entries()) {
    const cy = L.plinthTopY + L.pillarH * frac;
    const rCollar = evalPillarRadius(cy) + 0.028 * S;
    const bandH = 0.095 * S;
    const bandPts = [
      [0, -bandH * 0.5],
      [rCollar * 0.96, -bandH * 0.5],
      [rCollar, -bandH * 0.34],
      [rCollar, bandH * 0.34],
      [rCollar * 0.96, bandH * 0.5],
      [0, bandH * 0.5]
    ];
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bandPts, 18));
    const band = makeMesh(`totem_iron_collar_${bi + 1}`, bandGeo, bi === 3 ? matBrass : matIron);
    band.position.set(0, cy, 0);
    animGroup.add(band);
    bandGeo.dispose();

    for (let ri = 0; ri < 4; ri++) {
      const ang = (ri * Math.PI) * 0.5 + Math.PI * 0.25;
      const rv = makeMesh(`collar_${bi + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.cos(ang) * (rCollar + 0.004 * S), cy, Math.sin(ang) * (rCollar + 0.004 * S));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const runeDecalMat = makeCanvasDecal('mat_viking_rune_tablet', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 18;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.72, h * 0.40);
    ctx2d.lineTo(w * 0.5, h * 0.54);
    ctx2d.moveTo(w * 0.5, h * 0.44);
    ctx2d.lineTo(w * 0.28, h * 0.62);
    ctx2d.moveTo(w * 0.5, h * 0.56);
    ctx2d.lineTo(w * 0.72, h * 0.74);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 512,
    roughness: 0.34,
    metalness: 0.16,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 0.95 : 0.12,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const rAtRune = evalPillarRadius(L.tierRuneY);
  const plaqueGeo = makeRecessedPanel(0.32 * S, 0.58 * S, 0.10 * S, 0.042 * S, 0.036 * S, 0.012 * S);
  const frontPlaque = markNamedPart(makeMesh('totem_rune_plaque_front', plaqueGeo, matWoodDark));
  frontPlaque.position.set(0, L.tierRuneY, rAtRune + 0.018 * S);
  animGroup.add(frontPlaque);

  mountSurfaceDecal('totem_rune_decal_front', frontPlaque, runeDecalMat, [0.22 * S, 0.46 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.036 * S, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const backPlaque = makeMesh('totem_rune_plaque_back', plaqueGeo, matWoodDark);
  backPlaque.position.set(0, L.tierRuneY, -(rAtRune + 0.018 * S));
  backPlaque.rotation.y = Math.PI;
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  mountSurfaceDecal('totem_rune_decal_back', backPlaque, runeDecalMat, [0.22 * S, 0.46 * S], {
    face: '-z', insideRecess: true, recessDepth: 0.036 * S, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  const frontCrystal = markNamedPart(makeMesh('totem_rune_crystal', crystalGeo, matRune, false));
  frontCrystal.position.set(0, L.plinthTopY + L.pillarH * 0.43, evalPillarRadius(L.plinthTopY + L.pillarH * 0.43) + 0.044 * S);
  frontCrystal.scale.set(0.85, 1.35, 0.65);
  animGroup.add(frontCrystal);
  crystalGeo.dispose();

  const rAtMid = evalPillarRadius(L.tierMidY);
  const wolfBrowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.16 * S, 0.22 * S, 0.035 * S, 2, L.smooth));
  const wolfBrow = markNamedPart(makeMesh('totem_guardian_brow', wolfBrowGeo, matWoodDark));
  wolfBrow.position.set(0, L.tierMidY + 0.14 * S, rAtMid + 0.03 * S);
  animGroup.add(wolfBrow);
  wolfBrowGeo.dispose();

  const wolfSnoutGeo = makeRoundedBox(0.30 * S, 0.22 * S, 0.24 * S, 0.045 * S, 2, L.smooth, 0.86);
  const wolfSnout = makeMesh('totem_guardian_snout', wolfSnoutGeo, matWood);
  wolfSnout.position.set(0, L.tierMidY - 0.04 * S, rAtMid + 0.08 * S);
  animGroup.add(wolfSnout);
  wolfSnoutGeo.dispose();

  const wolfJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.12 * S, 0.20 * S, 0.03 * S, 2, L.smooth));
  const wolfJaw = makeMesh('totem_guardian_jaw', wolfJawGeo, matWoodDark);
  wolfJaw.position.set(0, L.tierMidY - 0.20 * S, rAtMid + 0.04 * S);
  animGroup.add(wolfJaw);
  wolfJawGeo.dispose();

  const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const fangGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.016 * S, -0.055 * S], [0, -0.095 * S]], 8);
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.28 * S, 0.16 * S, 0.025 * S, 2, L.smooth));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const eye = makeMesh(`guardian_eye_${tag}`, eyeGemGeo, matRune, false);
    eye.position.set(sgn * 0.13 * S, L.tierMidY + 0.05 * S, rAtMid + 0.11 * S);
    eye.scale.set(1.15, 0.72, 0.65);
    animGroup.add(eye);

    const fang = makeMesh(`guardian_fang_${tag}`, fangGeo, matHorn);
    fang.position.set(sgn * 0.095 * S, L.tierMidY - 0.11 * S, rAtMid + 0.145 * S);
    animGroup.add(fang);

    const cheek = makeMesh(`guardian_cheek_${tag}`, cheekGeo, matBrass);
    cheek.position.set(sgn * 0.23 * S, L.tierMidY - 0.02 * S, rAtMid + 0.02 * S);
    cheek.rotation.y = sgn * 0.35;
    animGroup.add(cheek);
  }
  eyeGemGeo.dispose();
  fangGeo.dispose();
  cheekGeo.dispose();

  const wingPts = [
    [0, -0.26 * S],
    [0.24 * S, -0.20 * S],
    [0.52 * S, -0.04 * S],
    [0.58 * S, 0.16 * S],
    [0.36 * S, 0.26 * S],
    [0.18 * S, 0.18 * S],
    [0, 0.24 * S]
  ];
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.09 * S, 0.018 * S, {
    axis: 'z', cornerRadius: 0.028 * S, bevelSegments: 2
  }));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wing = markNamedPart(makeMesh(`totem_scroll_wing_${tag}`, wingGeo, matWoodDark));
    wing.position.set(sgn * (rAtMid - 0.05 * S), L.tierMidY + 0.06 * S, -0.02 * S);
    if (sgn < 0) wing.rotation.y = Math.PI;
    animGroup.add(wing);
  }
  wingGeo.dispose();

  const rAtUpper = evalPillarRadius(L.tierUpperY);
  const helmBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.17 * S, 0.56 * S, 0.055 * S, 2, L.smooth));
  const helmBand = markNamedPart(makeMesh('totem_upper_helm', helmBandGeo, matIron));
  helmBand.position.set(0, L.tierUpperY + 0.06 * S, 0);
  animGroup.add(helmBand);
  helmBandGeo.dispose();

  const noseGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.24 * S, 0.08 * S, 0.018 * S, 2, L.smooth));
  const noseGuard = makeMesh('totem_helm_noseguard', noseGuardGeo, matBrass);
  noseGuard.position.set(0, L.tierUpperY - 0.04 * S, rAtUpper + 0.055 * S);
  animGroup.add(noseGuard);
  noseGuardGeo.dispose();

  const beardPts = [
    [-0.18 * S, 0.08 * S],
    [0.18 * S, 0.08 * S],
    [0.13 * S, -0.14 * S],
    [0, -0.26 * S],
    [-0.13 * S, -0.14 * S]
  ];
  const beardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beardPts, 0.09 * S, 0.018 * S, {
    axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2
  }));
  const beard = makeMesh('totem_upper_beard', beardGeo, matWoodDark);
  beard.position.set(0, L.tierUpperY - 0.15 * S, rAtUpper + 0.025 * S);
  animGroup.add(beard);
  beardGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.14 * S, 0.54 * S, 0.045 * S, 2, L.smooth, 0.90));
  const topCap = markNamedPart(makeMesh('totem_crown_cap', capGeo, matWoodDark));
  topCap.position.set(0, L.pillarTopY + 0.02 * S, 0);
  animGroup.add(topCap);
  capGeo.dispose();

  if (hasHornedCrown) {
    const hornSocketGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.088 * S, 0.08 * S], [0, 0.08 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const sock = makeMesh(`crown_horn_socket_${tag}`, hornSocketGeo, matBrass);
      sock.position.set(sgn * (rAtUpper + 0.01 * S), L.tierUpperY + 0.08 * S, 0);
      sock.rotation.z = -sgn * Math.PI * 0.5;
      animGroup.add(sock);

      const hornPts = [
        [sgn * (rAtUpper - 0.02 * S), L.tierUpperY + 0.08 * S, 0],
        [sgn * (rAtUpper + 0.24 * S), L.tierUpperY + 0.12 * S, 0.04 * S],
        [sgn * (rAtUpper + 0.44 * S), L.tierUpperY + 0.30 * S, 0.08 * S],
        [sgn * (rAtUpper + 0.48 * S), L.tierUpperY + 0.58 * S, 0.05 * S],
        [sgn * (rAtUpper + 0.36 * S), L.tierUpperY + 0.78 * S, 0.01 * S]
      ];
      const hornGeo = makeTaperedTube(hornPts, [0.072 * S, 0.062 * S, 0.048 * S, 0.030 * S, 0.010 * S], 14, 10, { capEnds: true });
      const horn = markNamedPart(makeMesh(`crown_viking_horn_${tag}`, hornGeo, matHorn));
      animGroup.add(horn);
      hornGeo.dispose();
    }
    hornSocketGeo.dispose();

    const finialPts = [
      [0, 0],
      [0.24 * S, 0.14 * S],
      [0.14 * S, 0.36 * S],
      [0, 0.50 * S],
      [-0.14 * S, 0.36 * S],
      [-0.24 * S, 0.14 * S]
    ];
    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finialPts, 0.08 * S, 0.018 * S, {
      axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2
    }));
    const finial = markNamedPart(makeMesh('totem_valknut_finial', finialGeo, matBrass));
    finial.position.set(0, L.pillarTopY + 0.06 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const crownGem = makeMesh('totem_crown_gem', crownGemGeo, matRune, false);
    crownGem.position.set(0, L.pillarTopY + 0.30 * S, 0);
    animGroup.add(crownGem);
    crownGemGeo.dispose();
  }

  const bowlPts = [
    [0, 0],
    [0.14 * S, 0],
    [0.19 * S, 0.08 * S],
    [0.21 * S, 0.15 * S],
    [0.17 * S, 0.15 * S],
    [0.14 * S, 0.06 * S],
    [0, 0.06 * S]
  ];
  const offeringBowlGeo = makeLatheProfile(bowlPts, 14);
  const offeringBowl = markNamedPart(makeMesh('totem_offering_bowl', offeringBowlGeo, matStone));
  const bowlZ = L.plinthD2 * 0.5 + 0.05 * S;
  offeringBowl.position.set(0, L.plinthH1 - 0.01 * S, bowlZ);
  animGroup.add(offeringBowl);
  offeringBowlGeo.dispose();

  if (hasSideShieldsAndBrazier) {
    const shieldDecalMat = makeCanvasDecal('mat_viking_shield_swirl', (ctx2d, w, h) => {
      const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
      ctx2d.fillStyle = pal.cloth;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#F2E4C6';
      for (let q = 0; q < 4; q++) {
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, rad, q * Math.PI * 0.5, q * Math.PI * 0.5 + Math.PI * 0.25);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.strokeStyle = '#383F49';
      ctx2d.lineWidth = 22;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
      ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.62, metalness: 0.08 });

    const shieldDiscGeo = makeLatheProfile([
      [0, -0.028 * S],
      [L.rShield, -0.028 * S],
      [L.rShield * 1.03, 0],
      [L.rShield, 0.028 * S],
      [0, 0.028 * S]
    ], 18);
    const umboGeo = makeLatheProfile([
      [0, 0],
      [0.085 * S, 0],
      [0.072 * S, 0.048 * S],
      [0.036 * S, 0.075 * S],
      [0, 0.082 * S]
    ], 12);

    const shieldY = L.tierRuneY + 0.14 * S;
    const rAtShield = evalPillarRadius(shieldY);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const shX = sgn * (rAtShield + 0.12 * S);
      const shZ = 0.06 * S;
      makeStrutBetween(`shield_mount_bar_${tag}`, [sgn * (rAtShield - 0.04 * S), shieldY, shZ], [shX, shieldY, shZ], 0.032 * S, matIron, {
        parent: animGroup, embed: 0.02 * S
      });
      const shield = markNamedPart(makeMesh(`viking_round_shield_${tag}`, shieldDiscGeo, matWoodDark));
      shield.position.set(shX, shieldY, shZ);
      shield.rotation.z = -sgn * Math.PI * 0.5;
      animGroup.add(shield);

      const umbo = makeMesh(`viking_shield_umbo_${tag}`, umboGeo, matBrass);
      umbo.position.set(shX + sgn * 0.026 * S, shieldY, shZ);
      umbo.rotation.z = -sgn * Math.PI * 0.5;
      animGroup.add(umbo);

      mountSurfaceDecal(`viking_shield_paint_${tag}`, shield, shieldDecalMat, [L.rShield * 1.72, L.rShield * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
      });
    }
    shieldDiscGeo.dispose();
    umboGeo.dispose();

    const brazX = L.plinthW1 * 0.5 - L.rBrazier - 0.10 * S;
    const brazZ = L.plinthD1 * 0.5 - L.rBrazier - 0.10 * S;
    const brazTopY = L.plinthH1 + 0.44 * S;
    for (let li = 0; li < 3; li++) {
      const ang = li * (Math.PI * 2 / 3) + 0.4;
      makeStrutBetween(
        `brazier_leg_${li + 1}`,
        [brazX + Math.cos(ang) * 0.16 * S, L.plinthH1 - 0.02 * S, brazZ + Math.sin(ang) * 0.16 * S],
        [brazX + Math.cos(ang) * 0.11 * S, brazTopY, brazZ + Math.sin(ang) * 0.11 * S],
        0.022 * S,
        matIron,
        { parent: animGroup, embed: 0.015 * S }
      );
    }
    const brazBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.12 * S, 0.01 * S],
      [L.rBrazier, 0.10 * S],
      [L.rBrazier * 1.06, 0.16 * S],
      [L.rBrazier * 0.86, 0.16 * S],
      [0.11 * S, 0.06 * S],
      [0, 0.05 * S]
    ], 14));
    const brazier = markNamedPart(makeMesh('totem_iron_brazier', brazBowlGeo, matIron));
    brazier.position.set(brazX, brazTopY - 0.03 * S, brazZ);
    animGroup.add(brazier);
    brazBowlGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.12 * S, {
      wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 41
    })));
    const emberMound = makeMesh('totem_brazier_embers', emberGeo, matEmber, false);
    emberMound.position.set(brazX, brazTopY + 0.08 * S, brazZ);
    animGroup.add(emberMound);
    emberGeo.dispose();

    const armY = L.tierUpperY - 0.24 * S;
    const armOutX = -(evalPillarRadius(armY) + 0.56 * S);
    makeStrutBetween('banner_outrigger_beam', [-evalPillarRadius(armY) + 0.04 * S, armY, 0], [armOutX, armY, 0], 0.042 * S, matWoodDark, {
      parent: animGroup, embed: 0.03 * S
    });
    const armCap = makeMesh('banner_beam_finial', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.12 * S, 0.12 * S, 0.025 * S, 1, L.smooth)), matBrass);
    armCap.position.set(armOutX - 0.02 * S, armY, 0);
    animGroup.add(armCap);

    const bannerX = armOutX + 0.24 * S;
    const bannerTopY = armY - 0.12 * S;
    for (const dx of [-0.11 * S, 0.11 * S]) {
      makeStrutBetween(`banner_chain_${dx > 0 ? 'in' : 'out'}`, [bannerX + dx, armY - 0.02 * S, 0], [bannerX + dx, bannerTopY + 0.01 * S, 0], 0.012 * S, matIron, {
        parent: animGroup, embed: 0.015 * S
      });
    }
    const bannerBar = makeMesh('banner_top_rod', makeRoundedBox(0.38 * S, 0.036 * S, 0.036 * S, 0.01 * S, 1, L.smooth), matBrass);
    bannerBar.position.set(bannerX, bannerTopY, 0);
    animGroup.add(bannerBar);

    const bannerGeo = makeSubdividedSheet(0.32 * S, 0.78 * S, 0.014 * S, {
      segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.82, curveZ: 0.045 * S, pleatAmp: 0.016 * S, pleatCount: 2, centered: false
    });
    const banner = markNamedPart(makeMesh('totem_nordic_banner', bannerGeo, matCloth));
    banner.receiveShadow = false;
    banner.position.set(bannerX, bannerTopY, 0);
    animGroup.add(banner);
    bannerGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, L.plinthH1, L.plinthD1 * 0.5 + 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.pillarTopY + (hasHornedCrown ? 0.56 * S : 0.10 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.plinthH1 + 0.14 * S, bowlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthBase, plinthUpper], {
    name: 'col_totem_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([pillarMesh, topCap], {
    name: 'col_totem_pillar',
    type: 'capsule',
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