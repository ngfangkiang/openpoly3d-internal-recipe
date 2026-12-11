// Asset: glass_apothecary_jar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (alchemical_vessel) | Rig: handheld_showcase
// Layered blown glass, opaque luminous tincture, botanicals, cork finial, and Victorian brass bail.

export const meta = {
  id: 'glass_apothecary_jar',
  name: 'Glass Apothecary Jar',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_potion', 'alchemical_vessel', 'customizable_colorway'],
  sceneTags: ['apothecary', 'jar', 'glass', 'alchemy', 'potion', 'herbal', 'loot', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for picking up or equipping the glass apothecary jar'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'herbal_emerald',
      options: ['herbal_emerald', 'amber_tincture', 'moonlight_elixir']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.22,
      max: 0.42,
      step: 0.02
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.38,
      max: 0.88,
      step: 0.05
    },
    hasBrassClaspAndTag: {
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
      label: 'Herbal Emerald Apothecary',
      values: {
        colorway: 'herbal_emerald',
        accentColor: '',
        bodyHeight: 0.30,
        fillRatio: 0.72,
        hasBrassClaspAndTag: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Amber Salve Jar',
      values: {
        colorway: 'amber_tincture',
        accentColor: '',
        bodyHeight: 0.22,
        fillRatio: 0.45,
        hasBrassClaspAndTag: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Moonlight Specimen Jar',
      values: {
        colorway: 'moonlight_elixir',
        accentColor: '',
        bodyHeight: 0.42,
        fillRatio: 0.88,
        hasBrassClaspAndTag: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Luminous Midnight Elixir',
      values: {
        colorway: 'moonlight_elixir',
        accentColor: '#00E5FF',
        bodyHeight: 0.32,
        fillRatio: 0.78,
        hasBrassClaspAndTag: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Tall Unclasped Tincture Jar',
      values: {
        colorway: 'amber_tincture',
        accentColor: '#FF9E2C',
        bodyHeight: 0.38,
        fillRatio: 0.58,
        hasBrassClaspAndTag: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'brass_apothecary_scale',
    'alchemist_mortar_pestle',
    'herbal_drying_bundle',
    'corked_specimen_vial_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['herbal_emerald', 'amber_tincture', 'moonlight_elixir'], 'herbal_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.22, 0.42, 0.30);
  const fillRatio = clamp(options.fillRatio, 0.38, 0.88, 0.72);
  const hasBrassClaspAndTag = options.hasBrassClaspAndTag !== undefined ? Boolean(options.hasBrassClaspAndTag) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    bodyHeight,
    fillRatio,
    hasBrassClaspAndTag,
    nightMode,
    scale: scaleVal
  });

  const rarity = colorway === 'moonlight_elixir' ? 'legendary' : colorway === 'herbal_emerald' ? 'epic' : 'rare';
  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity
  });

  const PALETTES = {
    herbal_emerald: {
      glass: '#D6F3EE',
      liquid: '#2E9E6E',
      spore: '#7CFF9B',
      herb: '#245E3B',
      brass: '#D4A24C',
      cork: '#9C6B3F',
      wax: '#B8333E',
      parchment: '#F3E6CC',
      labelInk: '#3A2818',
      labelCode: 'NO. 07'
    },
    amber_tincture: {
      glass: '#F2EAD8',
      liquid: '#D97B29',
      spore: '#FFC857',
      herb: '#5A4A24',
      brass: '#C9963E',
      cork: '#8B5A32',
      wax: '#7E2A32',
      parchment: '#EFE0BE',
      labelInk: '#3B2314',
      labelCode: 'NO. 14'
    },
    moonlight_elixir: {
      glass: '#D4ECFF',
      liquid: '#4B5FE8',
      spore: '#00E5FF',
      herb: '#2B3E6B',
      brass: '#B8C4D0',
      cork: '#7A5438',
      wax: '#5E2B7A',
      parchment: '#EBF0F7',
      labelInk: '#1F2A44',
      labelCode: 'NO. 99'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.herbal_emerald;
  const liqHex = resolveHex(accentColor, pal.liquid);
  const sporeHex = resolveHex(accentColor, pal.spore);

  const S = scaleVal;
  const jarH = bodyHeight * S;
  const neckH = 0.068 * S;
  const L = strictLayout({
    S,
    jarH,
    neckH,
    totalGlassH: jarH + neckH,
    rBase: 0.112 * S,
    rBelly: 0.132 * S,
    rShoulder: 0.124 * S,
    rNeck: 0.076 * S,
    rLip: 0.092 * S,
    stopperH: 0.088 * S,
    fillRatio,
    hasBrassClaspAndTag
  });

  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    side: THREE.FrontSide,
    depthWrite: false,
    renderOrder: 4
  });
  const matLiquid = makeMat('mat_jar_liquid', 'emissive_core', {
    color: liqHex,
    roughness: 0.14,
    metalness: 0.06,
    emissive: liqHex,
    emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: liqHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: liqHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matSpore = makeMat('mat_jar_spore', 'emissive_core', {
    color: sporeHex,
    roughness: 0.16,
    metalness: 0.05,
    emissive: sporeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.36,
    dayEmissive: sporeHex,
    dayEmissiveIntensity: 0.36,
    nightEmissive: sporeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matHerb = makeMat('mat_jar_herb', 'organic_skin', {
    color: pal.herb,
    roughness: 0.64,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matCork = makeMat('mat_jar_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matWax = makeMat('mat_jar_wax', 'cloth_accent', {
    color: pal.wax,
    roughness: 0.42,
    metalness: 0.04
  });
  const matParchment = makeMat('mat_jar_parchment', 'secondary_trim', {
    color: pal.parchment,
    roughness: 0.82,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matTwine = makeMat('mat_jar_twine', 'cloth_accent', {
    color: '#8C6E4B',
    roughness: 0.88,
    metalness: 0.0
  });

  const matLabelDecal = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.parchment;
    ctx2d.beginPath();
    ctx2d.roundRect(10, 10, w - 20, h - 20, 16);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.roundRect(18, 18, w - 36, h - 36, 10);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.roundRect(26, 26, w - 52, h - 52, 6);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.labelInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('APOTHECARY', w * 0.5, h * 0.34, w - 76);

    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(46, h * 0.50);
    ctx2d.lineTo(w - 46, h * 0.50);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.wax;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.50, 7, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 22px Georgia, serif';
    ctx2d.fillText(pal.labelCode, w * 0.5, h * 0.70, w - 76);
  }, { width: 256, height: 192, roughness: 0.78, metalness: 0.02, renderOrder: 6 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.herbal_emerald;
    const lHex = rHex(applied.accentColor, p.liquid);
    const sHex = rHex(applied.accentColor, p.spore);
    if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
    if (matByName.mat_jar_herb) matByName.mat_jar_herb.color.set(p.herb);
    if (matByName.mat_jar_cork) matByName.mat_jar_cork.color.set(p.cork);
    if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
    if (matByName.mat_jar_wax) matByName.mat_jar_wax.color.set(p.wax);
    if (matByName.mat_jar_parchment) matByName.mat_jar_parchment.color.set(p.parchment);
    if (matByName.mat_jar_liquid) {
      matByName.mat_jar_liquid.color.set(lHex);
      setDayEmissive(matByName.mat_jar_liquid, lHex, 0.22);
      setNightEmissive(matByName.mat_jar_liquid, lHex, 1.25);
    }
    if (matByName.mat_jar_spore) {
      matByName.mat_jar_spore.color.set(sHex);
      setDayEmissive(matByName.mat_jar_spore, sHex, 0.36);
      setNightEmissive(matByName.mat_jar_spore, sHex, 1.45);
    }
  });

  const outerKnots = [
    [L.rBase * 0.92, 0],
    [L.rBase, 0.012 * S],
    [L.rBase * 0.97, 0.024 * S],
    [L.rBelly * 0.97, L.jarH * 0.16],
    [L.rBelly, L.jarH * 0.48],
    [L.rShoulder, L.jarH * 0.80],
    [L.rShoulder * 0.85, L.jarH * 0.92],
    [L.rNeck, L.jarH],
    [L.rNeck * 0.98, L.jarH + L.neckH * 0.66],
    [L.rLip, L.jarH + L.neckH * 0.82],
    [L.rLip, L.jarH + L.neckH * 0.95],
    [L.rNeck * 0.86, L.totalGlassH]
  ];

  const evalOuterR = (y) => {
    if (y <= outerKnots[0][1]) return outerKnots[0][0];
    for (let i = 0; i < outerKnots.length - 1; i++) {
      const [r0, y0] = outerKnots[i];
      const [r1, y1] = outerKnots[i + 1];
      if (y <= y1) {
        const t = (y - y0) / Math.max(1e-5, y1 - y0);
        return r0 + (r1 - r0) * t;
      }
    }
    return outerKnots[outerKnots.length - 1][0];
  };

  const glassPts = [[0, 0], ...outerKnots, [0, L.totalGlassH]];
  const glassGeo = makeLatheProfile(glassPts, 20);
  const glassMesh = markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const liqBotY = 0.016 * S;
  const liqMaxY = L.jarH * 0.86;
  const liqTopY = liqBotY + (liqMaxY - liqBotY) * L.fillRatio;
  const liqPts = [[0, liqBotY]];
  const liqSteps = 6;
  for (let i = 0; i <= liqSteps; i++) {
    const y = liqBotY + (liqTopY - liqBotY) * (i / liqSteps);
    liqPts.push([evalOuterR(y) * 0.84, y]);
  }
  liqPts.push([0, liqTopY]);
  const liqGeo = makeLatheProfile(liqPts, 18);
  animGroup.add(markNamedPart(makeMesh('jar_inner_liquid', liqGeo, matLiquid, false)));
  liqGeo.dispose();

  const rMeniscus = evalOuterR(liqTopY) * 0.83;
  const meniscusGeo = makeLatheProfile([
    [rMeniscus * 0.86, liqTopY - 0.002 * S],
    [rMeniscus * 1.01, liqTopY - 0.002 * S],
    [rMeniscus * 1.01, liqTopY + 0.006 * S],
    [rMeniscus * 0.90, liqTopY + 0.004 * S]
  ], 18);
  animGroup.add(makeMesh('jar_liquid_meniscus', meniscusGeo, matSpore, false));
  meniscusGeo.dispose();

  const stem1Top = Math.min(liqTopY - 0.018 * S, L.jarH * 0.72);
  const stem1Geo = makeTaperedTube([
    [-0.024 * S, liqBotY + 0.008 * S, -0.012 * S],
    [-0.010 * S, liqBotY + (stem1Top - liqBotY) * 0.45, 0.014 * S],
    [0.018 * S, stem1Top, -0.006 * S]
  ], [0.007 * S, 0.0055 * S, 0.0035 * S], 10, 6);
  animGroup.add(markNamedPart(makeMesh('jar_herb_stem_1', stem1Geo, matHerb, false)));
  stem1Geo.dispose();

  const stem2Top = Math.min(liqTopY - 0.022 * S, L.jarH * 0.58);
  const stem2Geo = makeTaperedTube([
    [0.022 * S, liqBotY + 0.008 * S, 0.016 * S],
    [0.014 * S, liqBotY + (stem2Top - liqBotY) * 0.50, -0.010 * S],
    [-0.016 * S, stem2Top, -0.018 * S]
  ], [0.0065 * S, 0.005 * S, 0.003 * S], 10, 6);
  animGroup.add(makeMesh('jar_herb_stem_2', stem2Geo, matHerb, false));
  stem2Geo.dispose();

  const leafGeo = makeSmoothBlob(0.024 * S, {
    wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.4, scaleX: 1.35, scaleY: 0.34, scaleZ: 0.72, seed: 11
  });
  for (const [li, lx, lf, lz, rx, ry, rz] of [
    [1, -0.026, 0.36, 0.014, 0.35, 0.4, 0.5],
    [2, 0.024, 0.54, -0.012, -0.25, 1.8, -0.4],
    [3, -0.012, 0.68, -0.022, 0.42, -0.9, 0.3],
    [4, 0.022, 0.28, 0.020, -0.30, 2.4, -0.5]
  ]) {
    const ly = liqBotY + (liqTopY - liqBotY) * lf;
    const leaf = makeMesh(`jar_herb_leaf_${li}`, leafGeo, matHerb, false);
    leaf.position.set(lx * S, Math.min(liqTopY - 0.022 * S, ly), lz * S);
    leaf.rotation.set(rx + (rand() - 0.5) * 0.12, ry, rz);
    animGroup.add(leaf);
  }
  leafGeo.dispose();

  const corePivotY = liqBotY + (liqTopY - liqBotY) * 0.52;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, corePivotY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
  }));

  const sporeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  for (const [si, sx, sy, sz, ss] of [
    [1, 0.028, 0.024, 0.022, 1.0],
    [2, -0.032, -0.016, 0.016, 0.88],
    [3, 0.014, -0.028, -0.026, 0.82],
    [4, -0.018, 0.030, -0.022, 0.76]
  ]) {
    const sp = makeMesh(`jar_elixir_spore_${si}`, sporeGeo, matSpore, false);
    const clampedY = clamp(sy * S, -(corePivotY - liqBotY - 0.02 * S), liqTopY - corePivotY - 0.02 * S, 0);
    sp.position.set(sx * S, clampedY, sz * S);
    sp.scale.setScalar(ss);
    corePivot.add(sp);
  }
  sporeGeo.dispose();

  const corkBotY = L.jarH + L.neckH * 0.28;
  const corkTopY = L.totalGlassH + 0.026 * S;
  const corkGeo = makeLatheProfile([
    [0, corkBotY],
    [L.rNeck * 0.78, corkBotY],
    [L.rNeck * 0.86, L.totalGlassH],
    [L.rNeck * 0.94, corkTopY - 0.004 * S],
    [L.rNeck * 0.88, corkTopY],
    [0, corkTopY]
  ], 16);
  animGroup.add(markNamedPart(makeMesh('jar_cork_plug', corkGeo, matCork)));
  corkGeo.dispose();

  const stopperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, corkTopY - 0.004 * S],
    [L.rNeck * 0.96, corkTopY - 0.004 * S],
    [L.rNeck * 1.00, corkTopY + 0.010 * S],
    [L.rNeck * 0.68, corkTopY + 0.018 * S],
    [0, corkTopY + 0.018 * S]
  ], 16));
  animGroup.add(markNamedPart(makeMesh('jar_stopper_collar', stopperCollarGeo, matBrass)));
  stopperCollarGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, corkTopY + 0.014 * S],
    [L.rNeck * 0.42, corkTopY + 0.014 * S],
    [L.rNeck * 0.36, corkTopY + 0.032 * S],
    [L.rNeck * 0.76, corkTopY + 0.044 * S],
    [L.rNeck * 0.74, corkTopY + 0.058 * S],
    [L.rNeck * 0.34, corkTopY + 0.068 * S],
    [0, corkTopY + 0.072 * S]
  ], 16));
  animGroup.add(markNamedPart(makeMesh('jar_stopper_finial', finialGeo, matBrass)));
  finialGeo.dispose();

  const waxDripGeo = makeSmoothBlob(0.018 * S, {
    wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.0, scaleX: 1.1, scaleY: 1.45, scaleZ: 0.55, seed: 23
  });
  for (const [wi, angDeg, dropOff] of [[1, -24, 0.006], [2, 152, 0.010]]) {
    const a = (angDeg * Math.PI) / 180;
    const rW = L.rLip + 0.002 * S;
    const drip = makeMesh(`jar_wax_drip_${wi}`, waxDripGeo, matWax);
    drip.position.set(Math.sin(a) * rW, L.totalGlassH - dropOff * S, Math.cos(a) * rW);
    drip.rotation.y = a;
    animGroup.add(drip);
  }
  waxDripGeo.dispose();

  const twineY1 = L.jarH + L.neckH * 0.36;
  const twineY2 = L.jarH + L.neckH * 0.50;
  for (const [ti, ty] of [[1, twineY1], [2, twineY2]]) {
    const rT = evalOuterR(ty) + 0.005 * S;
    const ringPts = [];
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      ringPts.push([Math.cos(a) * rT, ty + Math.sin(a * 2) * 0.002 * S, Math.sin(a) * rT]);
    }
    const twineGeo = makeTaperedTube(ringPts, 0.0055 * S, 18, 6, { closed: true });
    animGroup.add(makeMesh(`jar_neck_twine_${ti}`, twineGeo, matTwine));
    twineGeo.dispose();
  }

  const knotAng = (62 * Math.PI) / 180;
  const rKnot = evalOuterR(twineY1) + 0.009 * S;
  const knotGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 1.15, scaleY: 0.9, scaleZ: 0.85, seed: 5 });
  const knotMesh = makeMesh('jar_neck_knot', knotGeo, matTwine);
  knotMesh.position.set(Math.sin(knotAng) * rKnot, (twineY1 + twineY2) * 0.5, Math.cos(knotAng) * rKnot);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const labelW = Math.min(L.rBelly * 1.18, 0.148 * S);
  const labelH = Math.min(L.jarH * 0.44, 0.112 * S);
  const labelOffsetV = (L.jarH * 0.48) - L.totalGlassH * 0.5;
  mountSurfaceDecal('jar_front_label', glassMesh, matLabelDecal, [labelW, labelH], {
    face: '+z',
    offsetUV: [0, labelOffsetV],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.hasBrassClaspAndTag) {
    const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBase + 0.007 * S, 0],
      [L.rBase + 0.010 * S, 0.018 * S],
      [L.rBase + 0.004 * S, 0.026 * S],
      [L.rBase * 0.86, 0.026 * S],
      [0, 0.008 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('jar_base_pedestal_ring', baseRingGeo, matBrass)));
    baseRingGeo.dispose();

    const clawTopY = L.jarH * 0.24;
    for (let i = 0; i < 4; i++) {
      const a = (i * 0.5 + 0.25) * Math.PI;
      const ca = Math.cos(a), sa = Math.sin(a);
      const clawPts = [];
      for (let k = 0; k <= 5; k++) {
        const y = 0.014 * S + (clawTopY - 0.014 * S) * (k / 5);
        const r = evalOuterR(y) + 0.007 * S;
        clawPts.push([ca * r, y, sa * r]);
      }
      const clawGeo = makeTaperedTube(clawPts, [0.0085 * S, 0.0075 * S, 0.0065 * S, 0.0055 * S, 0.0045 * S, 0.003 * S], 10, 6, { profile: 'strap' });
      animGroup.add(makeMesh(`jar_foot_claw_${i + 1}`, clawGeo, matBrass));
      clawGeo.dispose();
    }

    const bandY0 = L.jarH + L.neckH * 0.06;
    const bandY1 = L.jarH + L.neckH * 0.30;
    const rBand = evalOuterR((bandY0 + bandY1) * 0.5) + 0.005 * S;
    const neckBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rBand - 0.005 * S, bandY0],
      [rBand + 0.006 * S, bandY0 + 0.003 * S],
      [rBand + 0.006 * S, bandY1 - 0.003 * S],
      [rBand - 0.005 * S, bandY1]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('jar_neck_brass_band', neckBandGeo, matBrass)));
    neckBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const a = (i * 0.5 + 0.25) * Math.PI;
      const riv = makeMesh(`jar_neck_rivet_${i + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.cos(a) * (rBand + 0.006 * S), (bandY0 + bandY1) * 0.5, Math.sin(a) * (rBand + 0.006 * S));
      animGroup.add(riv);
    }
    rivetGeo.dispose();

    const lugY = (bandY0 + bandY1) * 0.5;
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`jar_bail_hinge_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
      lug.position.set(sx * (rBand + 0.008 * S), lugY, 0);
      animGroup.add(lug);
    }
    lugGeo.dispose();

    const rLugX = rBand + 0.014 * S;
    const rLipClear = L.rLip + 0.016 * S;
    const bailTopY = corkTopY + 0.078 * S;
    const bailGeo = makeTaperedTube([
      [-rLugX, lugY, 0],
      [-rLipClear, L.totalGlassH + 0.006 * S, 0],
      [-L.rNeck * 0.85, bailTopY - 0.006 * S, 0],
      [0, bailTopY, 0],
      [L.rNeck * 0.85, bailTopY - 0.006 * S, 0],
      [rLipClear, L.totalGlassH + 0.006 * S, 0],
      [rLugX, lugY, 0]
    ], 0.0048 * S, 18, 6);
    animGroup.add(markNamedPart(makeMesh('jar_wire_bail', bailGeo, matBrass)));
    bailGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.6));
    const latch = makeMesh('jar_rear_clasp_lever', latchGeo, matBrass);
    latch.position.set(0, lugY - 0.010 * S, -(rBand + 0.010 * S));
    latch.rotation.x = 0.18;
    animGroup.add(latch);
    latchGeo.dispose();

    const tagH = 0.056 * S;
    const tagW = 0.040 * S;
    const tagCenterY = L.jarH * 0.64;
    const tagTopY = tagCenterY + tagH * 0.5;
    const tagBotY = tagCenterY - tagH * 0.5;
    let maxSpanR = 0;
    for (let k = 0; k <= 6; k++) {
      const y = tagBotY + (tagTopY - tagBotY) * (k / 6);
      maxSpanR = Math.max(maxSpanR, evalOuterR(y));
    }
    const rTag = maxSpanR + 0.012 * S;
    const sinK = Math.sin(knotAng);
    const cosK = Math.cos(knotAng);

    const cordPts = [
      [sinK * rKnot, (twineY1 + twineY2) * 0.5, cosK * rKnot],
      [sinK * (evalOuterR(L.jarH * 0.94) + 0.012 * S), L.jarH * 0.94, cosK * (evalOuterR(L.jarH * 0.94) + 0.012 * S)],
      [sinK * rTag, tagTopY + 0.004 * S, cosK * rTag]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0032 * S, 8, 6);
    animGroup.add(makeMesh('jar_hanging_tag_cord', cordGeo, matTwine));
    cordGeo.dispose();

    const tagGeo = makeRoundedBox(tagW, tagH, 0.006 * S, 0.002 * S, 1, 2.4);
    const tagMesh = markNamedPart(makeMesh('jar_hanging_tag', tagGeo, matParchment));
    tagMesh.position.set(sinK * rTag, tagCenterY, cosK * rTag);
    tagMesh.rotation.y = knotAng;
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const sealGeo = new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.005 * S, 10);
    const sealMesh = makeMesh('jar_tag_wax_seal', sealGeo, matWax);
    sealMesh.position.set(sinK * (rTag + 0.0045 * S), tagCenterY - 0.008 * S, cosK * (rTag + 0.0045 * S));
    sealMesh.rotation.set(Math.PI * 0.5, 0, -knotAng);
    animGroup.add(sealMesh);
    sealGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.jarH * 0.50, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_jar_main',
    type: 'capsule',
    axis: 'y',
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