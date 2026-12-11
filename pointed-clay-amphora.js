// Asset: pointed_clay_amphora | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center
// Sculpted pointed terracotta amphora with hollow mouth, twin strap handles, tripod stand, and wax-sealed cork.

export const meta = {
  id: 'pointed_clay_amphora',
  name: 'Pointed Clay Amphora',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_prop', 'storage_vessel', 'customizable_colorway'],
  sceneTags: ['amphora', 'pottery', 'terracotta', 'clay', 'dungeon', 'ancient', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of amphora rim or stopper for stacking small props or candles',
    interior_socket: 'Inside amphora neck cavity for liquid VFX, herbs, or hidden loot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_classic',
      options: ['terracotta_classic', 'aegean_cobalt', 'obsidian_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellyRatio: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasTripodStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRopeAndSeal: {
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Terracotta Amphora',
      values: {
        colorway: 'terracotta_classic',
        accentColor: '',
        bellyRatio: 1.0,
        hasTripodStand: true,
        hasRopeAndSeal: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Slim Unsealed Clay Jar',
      values: {
        colorway: 'terracotta_classic',
        accentColor: '',
        bellyRatio: 0.80,
        hasTripodStand: false,
        hasRopeAndSeal: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Aegean Cobalt Vessel',
      values: {
        colorway: 'aegean_cobalt',
        accentColor: '',
        bellyRatio: 1.25,
        hasTripodStand: true,
        hasRopeAndSeal: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Arcane Obsidian Relic',
      values: {
        colorway: 'obsidian_relic',
        accentColor: '#00E5FF',
        bellyRatio: 1.05,
        hasTripodStand: true,
        hasRopeAndSeal: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Sealed Floor Amphora',
      values: {
        colorway: 'aegean_cobalt',
        accentColor: '#FF9E2C',
        bellyRatio: 1.15,
        hasTripodStand: false,
        hasRopeAndSeal: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_amphora_rack',
    'terracotta_oil_lamp',
    'greek_marble_pedestal',
    'woven_merchant_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_classic', 'aegean_cobalt', 'obsidian_relic'], 'terracotta_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellyRatio = clamp(options.bellyRatio, 0.80, 1.25, 1.0);
  const hasTripodStand = options.hasTripodStand !== undefined ? Boolean(options.hasTripodStand) : true;
  const hasRopeAndSeal = options.hasRopeAndSeal !== undefined ? Boolean(options.hasRopeAndSeal) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellyRatio, hasTripodStand, hasRopeAndSeal, nightMode, scale: scaleVal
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
    terracotta_classic: {
      clay: '#C86D4A',
      glaze: '#4A2B1D',
      wood: '#8C5E35',
      bronze: '#C99648',
      cork: '#B5895A',
      rope: '#C9B086',
      wax: '#B8333A',
      core: '#FF9E2C',
      friezeBg: '#9E4B2E',
      friezeInk: '#F4DFC0'
    },
    aegean_cobalt: {
      clay: '#D9AE82',
      glaze: '#24589C',
      wood: '#7A5230',
      bronze: '#D4A850',
      cork: '#B08458',
      rope: '#D4C29E',
      wax: '#2F6FD6',
      core: '#00E5FF',
      friezeBg: '#1F4B85',
      friezeInk: '#F5E8D0'
    },
    obsidian_relic: {
      clay: '#43464E',
      glaze: '#232730',
      wood: '#564030',
      bronze: '#B89552',
      cork: '#7A624B',
      rope: '#8D8272',
      wax: '#7E2E52',
      core: '#00E5FF',
      friezeBg: '#272C36',
      friezeInk: '#D4A850'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_classic;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const toeY = hasTripodStand ? 0.055 * S : 0.0;
  const bodyH = 0.86 * S;
  const rimY = toeY + bodyH;
  const rBelly = 0.215 * bellyRatio * S;
  const rShoulder = 0.195 * bellyRatio * S;
  const rNeck = 0.068 * S;
  const rRim = 0.098 * S;
  const rToe = 0.024 * S;
  const standRingY = toeY + bodyH * 0.24;
  const rStandRing = (0.042 + 0.115 * bellyRatio) * S;
  const rFootSpread = Math.max(rStandRing + 0.095 * S, 0.245 * S);
  const L = strictLayout({
    S, toeY, bodyH, rimY, rBelly, rShoulder, rNeck, rRim, rToe,
    standRingY, rStandRing, rFootSpread
  });

  const matClay = makeMat('mat_amphora_clay', 'stone_mineral', {
    color: pal.clay,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.28,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matGlaze = makeMat('mat_amphora_glaze', 'secondary_trim', {
    color: pal.glaze,
    roughness: 0.24,
    metalness: 0.08,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18
  });
  const matWood = makeMat('mat_amphora_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matBronze = makeMat('mat_amphora_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matCork = makeMat('mat_amphora_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matRope = makeMat('mat_amphora_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matWax = makeMat('mat_amphora_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.36,
    metalness: 0.04
  });
  const matCore = makeMat('mat_amphora_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_classic;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_amphora_clay) matByName.mat_amphora_clay.color.set(p.clay);
    if (matByName.mat_amphora_glaze) matByName.mat_amphora_glaze.color.set(p.glaze);
    if (matByName.mat_amphora_wood) matByName.mat_amphora_wood.color.set(p.wood);
    if (matByName.mat_amphora_bronze) matByName.mat_amphora_bronze.color.set(p.bronze);
    if (matByName.mat_amphora_cork) matByName.mat_amphora_cork.color.set(p.cork);
    if (matByName.mat_amphora_rope) matByName.mat_amphora_rope.color.set(p.rope);
    if (matByName.mat_amphora_wax) matByName.mat_amphora_wax.color.set(p.wax);
    if (matByName.mat_amphora_core) {
      matByName.mat_amphora_core.color.set(cHex);
      setDayEmissive(matByName.mat_amphora_core, cHex, 0.16);
      setNightEmissive(matByName.mat_amphora_core, cHex, 1.45);
    }
  });

  const vesselGroup = makeGroup('amphora_vessel_group');
  animGroup.add(vesselGroup);

  const bodyProfile = [
    [0, L.toeY],
    [L.rToe * 0.65, L.toeY + 0.004 * S],
    [L.rToe, L.toeY + 0.022 * S],
    [L.rToe * 1.18, L.toeY + 0.052 * S],
    [L.rBelly * 0.36, L.toeY + L.bodyH * 0.14],
    [L.rBelly * 0.62, L.toeY + L.bodyH * 0.26],
    [L.rBelly * 0.88, L.toeY + L.bodyH * 0.42],
    [L.rBelly, L.toeY + L.bodyH * 0.56],
    [L.rShoulder, L.toeY + L.bodyH * 0.68],
    [L.rNeck * 1.38, L.toeY + L.bodyH * 0.77],
    [L.rNeck, L.toeY + L.bodyH * 0.84],
    [L.rNeck * 1.04, L.toeY + L.bodyH * 0.94],
    [L.rRim, L.toeY + L.bodyH * 0.968],
    [L.rRim * 1.02, L.rimY - 0.010 * S],
    [L.rRim * 0.86, L.rimY],
    [L.rNeck * 0.74, L.rimY - 0.008 * S],
    [L.rNeck * 0.68, L.rimY - 0.14 * S],
    [0, L.rimY - 0.155 * S]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, lodSeg(28, 18), null, 45);
  const bodyMesh = markNamedPart(makeMesh('amphora_body', bodyGeo, matClay));
  vesselGroup.add(bodyMesh);
  bodyGeo.dispose();

  const toeCapGeo = makeLatheProfile([
    [0, L.toeY - 0.001 * S],
    [L.rToe * 0.72, L.toeY + 0.004 * S],
    [L.rToe * 1.08, L.toeY + 0.024 * S],
    [L.rToe * 1.24, L.toeY + 0.050 * S],
    [L.rToe * 0.95, L.toeY + 0.056 * S],
    [0, L.toeY + 0.056 * S]
  ], lodSeg(18, 12));
  const toeCap = markNamedPart(makeMesh('amphora_toe_cap', toeCapGeo, matGlaze));
  vesselGroup.add(toeCap);
  toeCapGeo.dispose();

  const makeClayBand = (name, yCenter, rOuter, bandH, mat) => {
    const halfH = bandH * 0.5;
    const bandGeo = makeLatheProfile([
      [0, yCenter - halfH],
      [rOuter - 0.008 * S, yCenter - halfH],
      [rOuter, yCenter - halfH * 0.55],
      [rOuter + 0.004 * S, yCenter],
      [rOuter, yCenter + halfH * 0.55],
      [rOuter - 0.008 * S, yCenter + halfH],
      [0, yCenter + halfH]
    ], lodSeg(24, 16));
    const mesh = markNamedPart(makeMesh(name, bandGeo, mat));
    vesselGroup.add(mesh);
    bandGeo.dispose();
    return mesh;
  };

  makeClayBand('amphora_toe_collar', L.toeY + L.bodyH * 0.14, L.rBelly * 0.36 + 0.010 * S, 0.026 * S, matGlaze);
  makeClayBand('amphora_belly_band', L.toeY + L.bodyH * 0.56, L.rBelly + 0.008 * S, 0.030 * S, matGlaze);
  makeClayBand('amphora_shoulder_band', L.toeY + L.bodyH * 0.72, L.rShoulder * 0.85 + 0.009 * S, 0.024 * S, matGlaze);
  makeClayBand('amphora_neck_collar', L.toeY + L.bodyH * 0.84, L.rNeck + 0.011 * S, 0.022 * S, matGlaze);

  const handlePadGeo = makeSmoothBlob(0.026 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.15, scaleY: 0.90, scaleZ: 1.15, seed: 11
  });
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const hPts = [
      [sx * (L.rNeck * 0.86), L.rimY - 0.052 * S, 0],
      [sx * (L.rNeck + 0.052 * S), L.rimY - 0.044 * S, 0],
      [sx * (L.rShoulder * 0.96 + 0.036 * S), L.toeY + L.bodyH * 0.82, 0],
      [sx * (L.rShoulder * 0.98 + 0.022 * S), L.toeY + L.bodyH * 0.72, 0],
      [sx * (L.rShoulder * 0.82), L.toeY + L.bodyH * 0.66, 0]
    ];
    const hGeo = makeTaperedTube(
      hPts,
      [0.019 * S, 0.017 * S, 0.016 * S, 0.018 * S, 0.021 * S],
      lodSeg(20, 12),
      lodSeg(10, 8),
      { profile: 'strap', aspect: 0.58, normalHint: [0, 0, 1] }
    );
    const handle = markNamedPart(makeMesh(`amphora_handle_${sideTag}`, hGeo, matClay));
    vesselGroup.add(handle);
    hGeo.dispose();

    const topPad = makeMesh(`amphora_handle_pad_top_${sideTag}`, handlePadGeo, matClay);
    topPad.position.set(sx * (L.rNeck + 0.002 * S), L.rimY - 0.052 * S, 0);
    vesselGroup.add(topPad);

    const botPad = makeMesh(`amphora_handle_pad_bot_${sideTag}`, handlePadGeo, matClay);
    botPad.position.set(sx * (L.rShoulder * 0.90), L.toeY + L.bodyH * 0.665, 0);
    vesselGroup.add(botPad);
  }
  handlePadGeo.dispose();

  const medallionY = L.toeY + L.bodyH * 0.675;
  const medallionZ = L.rShoulder * 0.96;
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.034 * S, 0.028 * S],
      [0.034 * S, 0.028 * S],
      [0.042 * S, 0],
      [0.034 * S, -0.028 * S],
      [-0.034 * S, -0.028 * S],
      [-0.042 * S, 0]
    ],
    0.018 * S,
    0.005 * S,
    { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const bezelMesh = markNamedPart(makeMesh('amphora_medallion_bezel', bezelGeo, matBronze));
  bezelMesh.position.set(0, medallionY, medallionZ);
  bezelMesh.rotation.x = -0.34;
  vesselGroup.add(bezelMesh);
  bezelGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const gemMesh = markNamedPart(makeMesh('amphora_rune_gem', gemGeo, matCore, false));
  gemMesh.position.set(0, medallionY + 0.004 * S, medallionZ + 0.014 * S);
  gemMesh.rotation.set(0.25, Math.PI * 0.25, 0.15);
  vesselGroup.add(gemMesh);
  gemGeo.dispose();

  const matFriezeDecal = makeCanvasDecal('mat_amphora_frieze_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.friezeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.friezeInk;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 8, w - 12, h - 16);
    ctx2d.beginPath();
    ctx2d.moveTo(10, 24);
    ctx2d.lineTo(w - 10, 24);
    ctx2d.moveTo(10, h - 24);
    ctx2d.lineTo(w - 10, h - 24);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    const step = 32;
    for (let x = 18; x < w - 24; x += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 32);
      ctx2d.lineTo(x, 34);
      ctx2d.lineTo(x + 22, 34);
      ctx2d.lineTo(x + 22, h - 42);
      ctx2d.lineTo(x + 10, h - 42);
      ctx2d.lineTo(x + 10, 48);
      ctx2d.stroke();
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.06 });

  const friezeW = L.rBelly * 1.15;
  const friezeH = 0.095 * S;
  mountSurfaceDecal('amphora_front_frieze', bodyMesh, matFriezeDecal, [friezeW, friezeH], {
    face: '+z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: vesselGroup
  });
  mountSurfaceDecal('amphora_back_frieze', bodyMesh, matFriezeDecal, [friezeW, friezeH], {
    face: '-z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: vesselGroup
  });

  if (hasRopeAndSeal) {
    const corkGeo = makeLatheProfile([
      [0, L.rimY - 0.048 * S],
      [L.rNeck * 0.64, L.rimY - 0.046 * S],
      [L.rNeck * 0.72, L.rimY - 0.004 * S],
      [L.rNeck * 0.80, L.rimY + 0.026 * S],
      [L.rNeck * 0.72, L.rimY + 0.034 * S],
      [0, L.rimY + 0.035 * S]
    ], lodSeg(18, 12));
    const corkMesh = markNamedPart(makeMesh('amphora_cork_stopper', corkGeo, matCork));
    vesselGroup.add(corkMesh);
    corkGeo.dispose();

    const waxCapGeo = makeSmoothBlob(L.rNeck * 0.82, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.2, scaleX: 1.04, scaleY: 0.30, scaleZ: 1.04, seed: 23
    });
    const waxCap = markNamedPart(makeMesh('amphora_wax_seal', waxCapGeo, matWax));
    waxCap.position.set(0, L.rimY + 0.032 * S, 0);
    vesselGroup.add(waxCap);
    waxCapGeo.dispose();

    const dripGeo = makeSmoothBlob(0.013 * S, {
      wSeg: 8, hSeg: 8, amp: 0.08, freq: 2.4, scaleX: 0.75, scaleY: 1.75, scaleZ: 0.75, seed: 31
    });
    for (const [di, angDeg, dropOff] of [[1, 28, 0.006], [2, -135, 0.009]]) {
      const ang = angDeg * Math.PI / 180;
      const drip = makeMesh(`amphora_wax_drip_${di}`, dripGeo, matWax);
      drip.position.set(Math.sin(ang) * (L.rRim * 0.82), L.rimY + 0.006 * S - dropOff * S, Math.cos(ang) * (L.rRim * 0.82));
      vesselGroup.add(drip);
    }
    dripGeo.dispose();

    const ropeRingPts = [];
    const ropeSegs = 16;
    const ropeY = L.toeY + L.bodyH * 0.79;
    const rRopeLoop = L.rNeck * 1.18 + 0.009 * S;
    for (let i = 0; i < ropeSegs; i++) {
      const a = (i / ropeSegs) * Math.PI * 2;
      ropeRingPts.push([Math.cos(a) * rRopeLoop, ropeY + Math.sin(a * 2) * 0.004 * S, Math.sin(a) * rRopeLoop]);
    }
    const ropeLoopGeo = makeTaperedTube(ropeRingPts, 0.012 * S, lodSeg(24, 14), 8, { closed: true, profile: 'round' });
    const ropeLoop = markNamedPart(makeMesh('amphora_rope_neck', ropeLoopGeo, matRope));
    vesselGroup.add(ropeLoop);
    ropeLoopGeo.dispose();

    const tagCordGeo = makeTaperedTube([
      [L.rNeck * 1.12, ropeY, 0.025 * S],
      [L.rShoulder * 0.82, ropeY - 0.065 * S, 0.068 * S],
      [L.rShoulder * 0.90, ropeY - 0.135 * S, 0.085 * S]
    ], 0.0065 * S, 10, 6, { profile: 'round' });
    const tagCord = makeMesh('amphora_tag_cord', tagCordGeo, matRope);
    vesselGroup.add(tagCord);
    tagCordGeo.dispose();

    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.024 * S, 0.032 * S], [0.024 * S, 0.032 * S], [0.028 * S, -0.026 * S], [0, -0.038 * S], [-0.028 * S, -0.026 * S]],
      0.010 * S,
      0.003 * S,
      { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const tagMesh = markNamedPart(makeMesh('amphora_merchant_tag', tagGeo, matClay));
    tagMesh.position.set(L.rShoulder * 0.91, ropeY - 0.155 * S, 0.088 * S);
    tagMesh.rotation.set(-0.18, 0.62, -0.12 + (rand() - 0.5) * 0.06);
    vesselGroup.add(tagMesh);
    tagGeo.dispose();
  }

  let standGroup = null;
  if (hasTripodStand) {
    standGroup = makeGroup('amphora_tripod_stand');
    animGroup.add(standGroup);

    const ringThick = 0.028 * S;
    const ringH = 0.044 * S;
    const rInner = L.rStandRing - 0.008 * S;
    const rOuter = L.rStandRing + ringThick;
    const standRingGeo = makeLatheProfile([
      [rInner, L.standRingY - ringH * 0.5],
      [rOuter, L.standRingY - ringH * 0.42],
      [rOuter + 0.004 * S, L.standRingY],
      [rOuter, L.standRingY + ringH * 0.42],
      [rInner, L.standRingY + ringH * 0.5],
      [rInner - 0.003 * S, L.standRingY],
      [rInner, L.standRingY - ringH * 0.5]
    ], lodSeg(24, 16));
    const standRing = markNamedPart(makeMesh('stand_upper_ring', standRingGeo, matWood));
    standGroup.add(standRing);
    standRingGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.009 * S, 2, 2.5));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.052 * S, 0.042 * S, 0.007 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

    const legAngles = [30, 150, 270].map((d) => (d * Math.PI) / 180);
    const bracePts = [];

    for (let i = 0; i < 3; i++) {
      const ang = legAngles[i];
      const cx = Math.cos(ang);
      const sz = Math.sin(ang);
      const pTop = [cx * (rOuter - 0.004 * S), L.standRingY + 0.042 * S, sz * (rOuter - 0.004 * S)];
      const pMid = [cx * (rOuter + 0.020 * S), L.standRingY - 0.025 * S, sz * (rOuter + 0.020 * S)];
      const pBot = [cx * L.rFootSpread, 0.018 * S, sz * L.rFootSpread];

      const legGeo = makeTaperedTube([pTop, pMid, pBot], [0.021 * S, 0.023 * S, 0.020 * S], 10, 8, { profile: 'rect' });
      const leg = markNamedPart(makeMesh(`stand_leg_${i + 1}`, legGeo, matWood));
      standGroup.add(leg);
      legGeo.dispose();

      const foot = makeMesh(`stand_foot_${i + 1}`, footGeo, matBronze);
      foot.position.set(pBot[0], 0.018 * S, pBot[2]);
      foot.rotation.y = -ang;
      standGroup.add(foot);

      const clampBracket = makeMesh(`stand_clamp_${i + 1}`, clampGeo, matBronze);
      clampBracket.position.set(cx * (rOuter + 0.004 * S), L.standRingY, sz * (rOuter + 0.004 * S));
      clampBracket.rotation.y = -ang;
      standGroup.add(clampBracket);

      for (const [ri, ry] of [[1, 0.014 * S], [2, -0.014 * S]]) {
        const rivet = makeMesh(`stand_rivet_${i + 1}_${ri}`, rivetGeo, matBronze);
        rivet.position.set(cx * (rOuter + 0.026 * S), L.standRingY + ry, sz * (rOuter + 0.026 * S));
        standGroup.add(rivet);
      }

      const braceT = 0.56;
      bracePts.push([
        pMid[0] + (pBot[0] - pMid[0]) * braceT,
        pMid[1] + (pBot[1] - pMid[1]) * braceT,
        pMid[2] + (pBot[2] - pMid[2]) * braceT
      ]);
    }

    for (let i = 0; i < 3; i++) {
      const pA = bracePts[i];
      const pB = bracePts[(i + 1) % 3];
      makeStrutBetween(`stand_brace_${i + 1}`, pA, pB, 0.013 * S, matWood, {
        embed: 0.012 * S,
        radialSeg: 8,
        parent: standGroup
      });
    }

    footGeo.dispose();
    clampGeo.dispose();
    rivetGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.rimY + (hasRopeAndSeal ? 0.038 * S : 0.0), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.rimY - 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(vesselGroup, {
    name: 'col_amphora_vessel',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (standGroup) {
    addAutoCollider(standGroup, {
      name: 'col_amphora_stand',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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