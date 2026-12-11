// Asset: ceramic_chopstick_rest | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi ceramic bridge chopstick rest with optional lacquered chopsticks & woven coaster.
export const meta = {
  id: 'ceramic_chopstick_rest',
  name: 'Ceramic Chopstick Rest',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tableware_prop', 'customizable_colorway'],
  sceneTags: ['ceramic', 'chopstick_rest', 'tableware', 'dining', 'porcelain', 'food', 'pickup', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for tabletop placement or character hand pickup',
    top_rest: 'Concave ceramic saddle cradle for resting chopsticks or dining utensils'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'blue_white_porcelain',
      options: ['blue_white_porcelain', 'celadon_jade', 'kintsugi_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    restWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasChopsticks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCoasterMat: {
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
      label: 'Blue & White Porcelain',
      values: { colorway: 'blue_white_porcelain', accentColor: '', restWidth: 0.34, hasChopsticks: true, hasCoasterMat: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Celadon Rest',
      values: { colorway: 'celadon_jade', accentColor: '', restWidth: 0.26, hasChopsticks: false, hasCoasterMat: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Kintsugi Dining Set',
      values: { colorway: 'kintsugi_obsidian', accentColor: '', restWidth: 0.44, hasChopsticks: true, hasCoasterMat: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lantern-Lit Kintsugi',
      values: { colorway: 'kintsugi_obsidian', accentColor: '#FF9E2C', restWidth: 0.36, hasChopsticks: true, hasCoasterMat: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Celadon Rest on Tray',
      values: { colorway: 'celadon_jade', accentColor: '#D4A24C', restWidth: 0.38, hasChopsticks: false, hasCoasterMat: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_ramen_bowl',
    'glazed_tea_cup',
    'bamboo_steamer_basket',
    'porcelain_soy_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLoftSurface, makeRoundedBox, makeRecessedPanel,
    makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['blue_white_porcelain', 'celadon_jade', 'kintsugi_obsidian'], 'blue_white_porcelain');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const restWidth = clamp(options.restWidth, 0.26, 0.44, 0.34);
  const hasChopsticks = options.hasChopsticks !== undefined ? Boolean(options.hasChopsticks) : true;
  const hasCoasterMat = options.hasCoasterMat !== undefined ? Boolean(options.hasCoasterMat) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, restWidth, hasChopsticks, hasCoasterMat, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    blue_white_porcelain: {
      ceramic: '#F4F6F8', glazeTrim: '#2B5EA8', stoneFoot: '#C8B9A6',
      gold: '#D4A24C', stickWood: '#5A3320', coaster: '#8E643B', motif: '#26539A', glow: '#FF9E2C'
    },
    celadon_jade: {
      ceramic: '#A8C9B8', glazeTrim: '#5B8A72', stoneFoot: '#B8A894',
      gold: '#CFA152', stickWood: '#6E4726', coaster: '#7A5434', motif: '#3E6E58', glow: '#FFE082'
    },
    kintsugi_obsidian: {
      ceramic: '#2D323B', glazeTrim: '#454D5A', stoneFoot: '#5E5852',
      gold: '#E6B84C', stickWood: '#3A2318', coaster: '#4F3727', motif: '#E6B84C', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.blue_white_porcelain;
  const glowHex = resolveHex(accentColor, pal.glow);

  const coasterFootH = hasCoasterMat ? 0.012 * S : 0;
  const coasterH = hasCoasterMat ? 0.024 * S : 0;
  const coasterRecess = hasCoasterMat ? 0.008 * S : 0;
  const restBaseY = hasCoasterMat ? (coasterFootH + coasterH - coasterRecess) : 0;
  const restW = restWidth * S;
  const halfW = restW * 0.5;
  const midHalfH = 0.020 * S;
  const endHalfH = 0.030 * S;
  const midHalfD = 0.042 * S;
  const endHalfD = 0.056 * S;
  const saddleMidY = 0.038 * S;
  const endRise = 0.024 * S;
  const footH = 0.024 * S;
  const coasterW = restW + 0.11 * S;
  const coasterD = 0.24 * S;
  const rStickRear = 0.0105 * S;
  const rStickTip = 0.0048 * S;
  const stickLen = 0.44 * S;

  const L = strictLayout({
    S, coasterFootH, coasterH, coasterRecess, restBaseY,
    restW, halfW, midHalfH, endHalfH, midHalfD, endHalfD,
    saddleMidY, endRise, footH, coasterW, coasterD,
    rStickRear, rStickTip, stickLen
  });

  const matCeramic = makeMat('mat_rest_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.16, metalness: 0.04,
    clearcoat: 0.72, clearcoatRoughness: 0.12, hdrClearcoat: 0.90, surfaceFinish: 'glossy'
  });
  const matGlazeTrim = makeMat('mat_rest_glaze_trim', 'secondary_trim', {
    color: pal.glazeTrim, roughness: 0.22, metalness: 0.05,
    clearcoat: 0.55, clearcoatRoughness: 0.16
  });
  const matStoneFoot = makeMat('mat_rest_stone_foot', 'stone_mineral', {
    color: pal.stoneFoot, roughness: 0.88, metalness: 0.0, microKind: 'stone'
  });
  const matGold = makeMat('mat_rest_gold_trim', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matStickWood = makeMat('mat_chopstick_wood', 'wood_natural', {
    color: pal.stickWood, roughness: 0.42, metalness: 0.04, microKind: 'wood'
  });
  const matCoaster = makeMat('mat_coaster_bamboo', 'wood_natural', {
    color: pal.coaster, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
  });
  const matGlowStud = makeMat('mat_rest_crest_stud', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.22,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.blue_white_porcelain;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rest_ceramic) matByName.mat_rest_ceramic.color.set(p.ceramic);
    if (matByName.mat_rest_glaze_trim) matByName.mat_rest_glaze_trim.color.set(p.glazeTrim);
    if (matByName.mat_rest_stone_foot) matByName.mat_rest_stone_foot.color.set(p.stoneFoot);
    if (matByName.mat_rest_gold_trim) matByName.mat_rest_gold_trim.color.set(p.gold);
    if (matByName.mat_chopstick_wood) matByName.mat_chopstick_wood.color.set(p.stickWood);
    if (matByName.mat_coaster_bamboo) matByName.mat_coaster_bamboo.color.set(p.coaster);
    if (matByName.mat_rest_crest_stud) {
      matByName.mat_rest_crest_stud.color.set(gHex);
      setDayEmissive(matByName.mat_rest_crest_stud, gHex, 0.12);
      setNightEmissive(matByName.mat_rest_crest_stud, gHex, 1.25);
    }
  });

  const evalBridgeSlice = (x) => {
    const u = Math.min(1, Math.abs(x) / L.halfW);
    const lift = u * u;
    const cy = L.restBaseY + L.saddleMidY + lift * L.endRise;
    const hy = L.midHalfH + lift * (L.endHalfH - L.midHalfH);
    const hz = L.midHalfD + lift * (L.endHalfD - L.midHalfD);
    return { cy, hy, hz, topY: cy + hy, botY: cy - hy };
  };

  const sBridge = [];
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    const cu = Math.cos(ang);
    const cv = Math.sin(ang);
    const su = Math.sign(cu) * Math.pow(Math.abs(cu), 0.78);
    const sv = Math.sign(cv) * Math.pow(Math.abs(cv), 0.78);
    sBridge.push([su, sv]);
  }

  const bridgePath = [];
  const bridgeStations = [];
  const stationCount = 11;
  for (let i = 0; i < stationCount; i++) {
    const t = i / (stationCount - 1);
    const x = -L.halfW + t * L.restW;
    const sl = evalBridgeSlice(x);
    const endPinch = (i === 0 || i === stationCount - 1) ? 0.82 : 1.0;
    bridgePath.push([x, sl.cy, 0]);
    bridgeStations.push({
      t,
      profile: sBridge,
      scaleX: sl.hy * endPinch,
      scaleY: sl.hz * endPinch
    });
  }

  const bridgeGeo = makeLoftSurface(bridgePath, bridgeStations, {
    tubularSeg: 20, radialSeg: 16, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const restBodyMesh = markNamedPart(makeMesh('rest_ceramic_body', bridgeGeo, matCeramic));
  animGroup.add(restBodyMesh);
  bridgeGeo.dispose();

  const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.010 * S, L.endHalfD * 1.48, 0.010 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const fx = sx * L.halfW * 0.66;
    const footMesh = markNamedPart(makeMesh(`rest_unglazed_foot_${side}`, footGeo, matStoneFoot));
    footMesh.position.set(fx, L.restBaseY + (L.footH + 0.010 * S) * 0.5, 0);
    animGroup.add(footMesh);
  }
  footGeo.dispose();

  const underArchGeo = makeRoundedBox(L.restW * 0.44, 0.014 * S, L.midHalfD * 1.25, 0.006 * S, 1, 2.3);
  const underArch = makeMesh('rest_kiln_stamp_plinth', underArchGeo, matStoneFoot);
  underArch.position.set(0, L.restBaseY + L.saddleMidY - L.midHalfH + 0.002 * S, 0);
  animGroup.add(underArch);
  underArchGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.endHalfH * 0.72, 0.002 * S], [L.endHalfH * 0.86, 0.012 * S],
    [L.endHalfH * 0.56, 0.022 * S], [0, 0.024 * S]
  ], 14, [1.0, 1.0, L.endHalfD / L.endHalfH]));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const slEnd = evalBridgeSlice(sx * L.halfW);
    const cap = markNamedPart(makeMesh(`rest_end_cap_${side}`, endCapGeo, matGlazeTrim));
    cap.position.set(sx * (L.halfW - 0.006 * S), slEnd.cy, 0);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const xRim = sx * L.halfW * 0.72;
    const slRim = evalBridgeSlice(xRim);
    const rimPts = [];
    for (let k = 0; k < 16; k++) {
      const [su, sv] = sBridge[k];
      rimPts.push([xRim, slRim.cy + su * (slRim.hy + 0.004 * S), sv * (slRim.hz + 0.004 * S)]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.0055 * S, 16, 6, { closed: true, profile: 'd_trim' });
    animGroup.add(makeMesh(`rest_glaze_rim_${side}`, rimGeo, matGlazeTrim));
    rimGeo.dispose();

    const xGold = sx * L.halfW * 0.40;
    const slGold = evalBridgeSlice(xGold);
    const goldPts = [];
    for (let k = 0; k < 16; k++) {
      const [su, sv] = sBridge[k];
      goldPts.push([xGold, slGold.cy + su * (slGold.hy + 0.0038 * S), sv * (slGold.hz + 0.0038 * S)]);
    }
    const goldGeo = makeTaperedTube(goldPts, 0.0042 * S, 16, 6, { closed: true, profile: 'strap' });
    animGroup.add(makeMesh(`rest_gold_inlay_${side}`, goldGeo, matGold));
    goldGeo.dispose();
  }

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const ridgePts = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const x = -L.halfW * 0.56 + t * (L.restW * 0.56);
      const sl = evalBridgeSlice(x);
      ridgePts.push([x, sl.topY + 0.0015 * S, sz * (sl.hz * 0.72)]);
    }
    const ridgeGeo = makeTaperedTube(ridgePts, [0.004 * S, 0.0055 * S, 0.004 * S], 12, 6, { profile: 'round' });
    animGroup.add(makeMesh(`rest_saddle_ridge_${tag}`, ridgeGeo, matGlazeTrim));
    ridgeGeo.dispose();
  }

  const slCenter = evalBridgeSlice(0);
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.007 * S], [0.015 * S, 0.010 * S], [0, 0.010 * S]
  ], 14));
  const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const med = markNamedPart(makeMesh(`rest_center_medallion_${tag}`, medGeo, matGold));
    med.position.set(0, slCenter.cy, sz * (slCenter.hz - 0.002 * S));
    med.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    animGroup.add(med);

    const stud = makeMesh(`rest_crest_gem_${tag}`, studGeo, matGlowStud, false);
    stud.position.set(0, slCenter.cy, sz * (slCenter.hz + 0.009 * S));
    animGroup.add(stud);
  }
  medGeo.dispose();
  studGeo.dispose();

  const matPorcelainMotif = makeCanvasDecal('mat_porcelain_motif_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.motif;
    ctx2d.fillStyle = pal.motif;
    ctx2d.lineWidth = 7;
    for (let ring = 0; ring < 3; ring++) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.78, 28 + ring * 26, Math.PI * 1.15, Math.PI * 1.85);
      ctx2d.stroke();
    }
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 + Math.cos(a) * 24, h * 0.34 + Math.sin(a) * 24, 14, 8, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.gold;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.20, metalness: 0.12 });

  mountSurfaceDecal('rest_top_glaze_decal', restBodyMesh, matPorcelainMotif, [L.restW * 0.26, L.midHalfD * 1.05], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    mountSurfaceDecal(`rest_flank_motif_${tag}`, restBodyMesh, matPorcelainMotif, [L.restW * 0.20, L.midHalfH * 1.15], {
      face: sz > 0 ? '+z' : '-z',
      offsetUV: [L.halfW * 0.52 * sz, 0],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  if (hasCoasterMat) {
    const coasterGeo = makeRecessedPanel(L.coasterW, L.coasterH, L.coasterD, 0.022 * S, L.coasterRecess, 0.008 * S, { upAxis: '+y' });
    const coasterMesh = markNamedPart(makeMesh('coaster_base_tray', coasterGeo, matCoaster));
    coasterMesh.position.set(0, L.coasterFootH + L.coasterH * 0.5, 0);
    animGroup.add(coasterMesh);
    coasterGeo.dispose();

    const pegGeo = makeRoundedBox(0.036 * S, L.coasterFootH + 0.006 * S, 0.036 * S, 0.006 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const peg = makeMesh(`coaster_corner_peg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pegGeo, matStickWood);
        peg.position.set(sx * (L.coasterW * 0.5 - 0.036 * S), (L.coasterFootH + 0.006 * S) * 0.5, sz * (L.coasterD * 0.5 - 0.036 * S));
        animGroup.add(peg);
      }
    }
    pegGeo.dispose();

    const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.008 * S, L.coasterD - 0.050 * S, 0.002 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const strip = makeMesh(`coaster_brass_inlay_${sx > 0 ? 'l' : 'r'}`, inlayGeo, matGold);
      strip.position.set(sx * (L.coasterW * 0.5 - 0.012 * S), L.coasterFootH + L.coasterH + 0.001 * S, 0);
      animGroup.add(strip);
    }
    inlayGeo.dispose();

    const slatGeo = makeRoundedBox(L.coasterW - 0.056 * S, 0.004 * S, 0.024 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
      const zSlat = -L.coasterD * 0.30 + i * (L.coasterD * 0.20);
      const slat = makeMesh(`coaster_weave_slat_${i + 1}`, slatGeo, matCoaster);
      slat.position.set(0, L.restBaseY + 0.001 * S, zSlat);
      animGroup.add(slat);
    }
    slatGeo.dispose();
  }

  if (hasChopsticks) {
    const zRear = -L.stickLen * 0.54;
    const zFront = L.stickLen * 0.46;
    const stickOffsets = [
      { idx: 1, xAtRest: -0.026 * S, yawSpread: -0.026 },
      { idx: 2, xAtRest: 0.026 * S, yawSpread: 0.022 }
    ];
    for (const st of stickOffsets) {
      const slContact = evalBridgeSlice(st.xAtRest);
      const yAtRest = slContact.topY + L.rStickTip * 1.42;
      const yRear = Math.max(L.restBaseY + L.rStickRear + 0.006 * S, yAtRest - 0.036 * S);
      const yFront = yAtRest + (yAtRest - yRear) * (zFront / Math.abs(zRear));
      const xRear = st.xAtRest + Math.sin(st.yawSpread) * zRear;
      const xFront = st.xAtRest + Math.sin(st.yawSpread) * zFront;

      const pts = [
        [xRear, yRear, zRear],
        [st.xAtRest, yAtRest, 0],
        [xFront, yFront, zFront]
      ];
      const stickGeo = makeTaperedTube(pts, [L.rStickRear, (L.rStickRear + L.rStickTip) * 0.52, L.rStickTip], 14, 8, {
        profile: 'round', capEnds: true
      });
      animGroup.add(markNamedPart(makeMesh(`chopstick_${st.idx}_shaft`, stickGeo, matStickWood)));
      stickGeo.dispose();

      const tCollar0 = 0.14;
      const tCollar1 = 0.21;
      const lerpP = (t) => [
        xRear + (xFront - xRear) * t,
        yRear + (yFront - yRear) * t,
        zRear + (zFront - zRear) * t
      ];
      const collarGeo = makeTaperedTube([lerpP(tCollar0), lerpP(tCollar1)], L.rStickRear * 1.08, 6, 8, {
        profile: 'round', capEnds: true
      });
      animGroup.add(makeMesh(`chopstick_${st.idx}_collar`, collarGeo, matGold));
      collarGeo.dispose();

      const pommelGeo = makeTaperedTube([lerpP(0.0), lerpP(0.04)], [L.rStickRear * 0.88, L.rStickRear * 1.06], 6, 8, {
        profile: 'round', capEnds: true
      });
      animGroup.add(makeMesh(`chopstick_${st.idx}_pommel`, pommelGeo, matGold));
      pommelGeo.dispose();

      const gripGeo = makeTaperedTube([lerpP(0.84), lerpP(0.89)], L.rStickTip * 1.24, 6, 8, {
        profile: 'round', capEnds: true
      });
      animGroup.add(makeMesh(`chopstick_${st.idx}_tip_ring`, gripGeo, matGlazeTrim));
      gripGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.restBaseY + L.saddleMidY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_rest', animGroup, [0, slCenter.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addAutoCollider(animGroup, {
    name: 'col_chopstick_rest_main',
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