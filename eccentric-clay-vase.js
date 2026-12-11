// Asset: eccentric_clay_vase | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted eccentric kiln-fired clay vase with asymmetric handles, dipped glaze drips, relief cord, optional coaster plinth & dried botanicals.

export const meta = {
  id: 'eccentric_clay_vase',
  name: 'Eccentric Clay Vase',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'decorative_vessel', 'customizable_colorway'],
  sceneTags: ['pottery', 'vase', 'clay', 'ceramic', 'artisan', 'craft', 'eccentric', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow vase throat for dried botanicals, scrolls, or small relic pickups',
    top_stack: 'Top rim center for cork stoppers, candles, or small decorative props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_kiln',
      options: ['terracotta_kiln', 'cobalt_celadon', 'obsidian_raku']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vaseHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.42,
      max: 0.86,
      step: 0.04
    },
    hasBotanicalStems: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCoasterPlinth: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Terracotta Kiln Vase',
      values: { colorway: 'terracotta_kiln', accentColor: '', vaseHeight: 0.62, hasBotanicalStems: true, hasCoasterPlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Celadon Vessel',
      values: { colorway: 'cobalt_celadon', accentColor: '', vaseHeight: 0.44, hasBotanicalStems: false, hasCoasterPlinth: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Raku Amphora',
      values: { colorway: 'obsidian_raku', accentColor: '', vaseHeight: 0.84, hasBotanicalStems: true, hasCoasterPlinth: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminescent Raku Vase',
      values: { colorway: 'obsidian_raku', accentColor: '#00E5FF', vaseHeight: 0.66, hasBotanicalStems: true, hasCoasterPlinth: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Pedestal Celadon',
      values: { colorway: 'cobalt_celadon', accentColor: '#FF9E2C', vaseHeight: 0.74, hasBotanicalStems: false, hasCoasterPlinth: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'artisan_pottery_wheel',
    'glazed_amphora_jar',
    'kiln_fired_bowl_stack',
    'woven_rattan_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSmoothBlob, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_kiln', 'cobalt_celadon', 'obsidian_raku'], 'terracotta_kiln');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vaseHeight = clamp(options.vaseHeight, 0.42, 0.86, 0.62);
  const hasBotanicalStems = options.hasBotanicalStems !== undefined ? Boolean(options.hasBotanicalStems) : true;
  const hasCoasterPlinth = options.hasCoasterPlinth !== undefined ? Boolean(options.hasCoasterPlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, vaseHeight, hasBotanicalStems, hasCoasterPlinth, nightMode, scale: scaleVal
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
    terracotta_kiln: {
      clayRaw: '#9C5B3C',
      clayBody: '#C46D45',
      glaze: '#2E6F78',
      wood: '#6E4726',
      rattan: '#D6B47A',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      throat: '#2B1B14',
      motifBg: '#B85F38',
      motifInk: '#FFF2DC'
    },
    cobalt_celadon: {
      clayRaw: '#9A8C7D',
      clayBody: '#7EA99E',
      glaze: '#28528A',
      wood: '#7A5434',
      rattan: '#DFC798',
      brass: '#D8B162',
      glow: '#00E5FF',
      throat: '#1C292A',
      motifBg: '#6F988E',
      motifInk: '#F4F8F2'
    },
    obsidian_raku: {
      clayRaw: '#4B484D',
      clayBody: '#353842',
      glaze: '#9E3C4F',
      wood: '#52392A',
      rattan: '#B9986E',
      brass: '#E0AD52',
      glow: '#FF3B6B',
      throat: '#18191F',
      motifBg: '#30333D',
      motifInk: '#F0CFA0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_kiln;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const vaseH = vaseHeight * S;
  const plinthH = hasCoasterPlinth ? 0.048 * S : 0;
  const footH = 0.036 * S;
  const vaseBaseY = hasCoasterPlinth ? plinthH - 0.008 * S : 0;
  const rFoot = 0.115 * S;
  const rBelly = 0.195 * S;
  const rNeck = 0.088 * S;
  const rLip = 0.118 * S;
  const rCoaster = 0.185 * S;
  const bellyY = vaseBaseY + footH + vaseH * 0.39;
  const neckY = vaseBaseY + footH + vaseH * 0.78;
  const lipY = vaseBaseY + footH + vaseH;
  const bellyShiftX = 0.026 * S;
  const bellyShiftZ = 0.012 * S;
  const neckShiftX = -0.022 * S;
  const neckShiftZ = -0.008 * S;

  const L = strictLayout({
    S, vaseH, plinthH, footH, vaseBaseY,
    rFoot, rBelly, rNeck, rLip, rCoaster,
    bellyY, neckY, lipY,
    bellyShiftX, bellyShiftZ, neckShiftX, neckShiftZ,
    hasBotanicalStems, hasCoasterPlinth
  });

  const matClayRaw = makeMat('mat_vase_clay_raw', 'stone_mineral', {
    color: pal.clayRaw, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matClayBody = makeMat('mat_vase_clay_body', 'primary_surface', {
    color: pal.clayBody, roughness: 0.62, metalness: 0.03,
    microTexture: true, microKind: 'cork', weathering: roleProfile.weatheringPreset
  });
  const matGlaze = makeMat('mat_vase_glaze', 'secondary_trim', {
    color: pal.glaze, roughness: 0.16, metalness: 0.08,
    clearcoat: 0.55, clearcoatRoughness: 0.14
  });
  const matThroat = makeMat('mat_vase_throat', 'stone_mineral', {
    color: pal.throat, roughness: 0.90, metalness: 0.0
  });
  const matWood = makeMat('mat_vase_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matRattan = makeMat('mat_vase_rattan', 'cloth_accent', {
    color: pal.rattan, roughness: 0.84, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_vase_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_vase_glow_inlay', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_kiln;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vase_clay_raw) matByName.mat_vase_clay_raw.color.set(p.clayRaw);
    if (matByName.mat_vase_clay_body) matByName.mat_vase_clay_body.color.set(p.clayBody);
    if (matByName.mat_vase_glaze) matByName.mat_vase_glaze.color.set(p.glaze);
    if (matByName.mat_vase_throat) matByName.mat_vase_throat.color.set(p.throat);
    if (matByName.mat_vase_wood) matByName.mat_vase_wood.color.set(p.wood);
    if (matByName.mat_vase_rattan) matByName.mat_vase_rattan.color.set(p.rattan);
    if (matByName.mat_vase_brass) matByName.mat_vase_brass.color.set(p.brass);
    if (matByName.mat_vase_glow_inlay) {
      matByName.mat_vase_glow_inlay.color.set(gHex);
      setDayEmissive(matByName.mat_vase_glow_inlay, gHex, 0.14);
      setNightEmissive(matByName.mat_vase_glow_inlay, gHex, 1.35);
    }
  });

  const bodyStationsDef = [
    { t: 0.00, cx: 0,                    cz: 0,                    rx: L.rFoot * 0.94,  rz: L.rFoot * 0.94 },
    { t: 0.16, cx: L.bellyShiftX * 0.42, cz: L.bellyShiftZ * 0.35, rx: L.rBelly * 0.78, rz: L.rBelly * 0.74 },
    { t: 0.39, cx: L.bellyShiftX,        cz: L.bellyShiftZ,        rx: L.rBelly * 1.05, rz: L.rBelly * 0.96 },
    { t: 0.62, cx: L.bellyShiftX * 0.36, cz: L.bellyShiftZ * 0.32, rx: L.rBelly * 0.82, rz: L.rBelly * 0.78 },
    { t: 0.78, cx: L.neckShiftX * 0.72,  cz: L.neckShiftZ * 0.70,  rx: L.rNeck,         rz: L.rNeck * 0.94 },
    { t: 0.92, cx: L.neckShiftX * 0.95,  cz: L.neckShiftZ * 0.95,  rx: L.rLip * 0.92,   rz: L.rLip * 0.89 },
    { t: 1.00, cx: L.neckShiftX,         cz: L.neckShiftZ,         rx: L.rLip,          rz: L.rLip * 0.95 }
  ];

  const evalVaseSlice = (tVal) => {
    const t = clamp(tVal, 0, 1, 0.5);
    let i = 0;
    while (i < bodyStationsDef.length - 2 && t > bodyStationsDef[i + 1].t) i++;
    const a = bodyStationsDef[i];
    const b = bodyStationsDef[i + 1];
    const f = Math.max(0, Math.min(1, (t - a.t) / Math.max(1e-5, b.t - a.t)));
    const s = f * f * (3 - 2 * f);
    return {
      cx: a.cx + (b.cx - a.cx) * s,
      cy: L.vaseBaseY + L.footH + t * L.vaseH,
      cz: a.cz + (b.cz - a.cz) * s,
      rx: a.rx + (b.rx - a.rx) * s,
      rz: a.rz + (b.rz - a.rz) * s
    };
  };

  const evalVaseSurface = (tVal, angRad, radialOffset = 0) => {
    const sl = evalVaseSlice(tVal);
    return [
      sl.cx + Math.cos(angRad) * (sl.rx + radialOffset),
      sl.cy,
      sl.cz + Math.sin(angRad) * (sl.rz + radialOffset)
    ];
  };

  let coasterMesh = null;
  if (L.hasCoasterPlinth) {
    const coasterGeo = makeLatheProfile([
      [0, 0],
      [L.rCoaster * 0.90, 0],
      [L.rCoaster * 0.98, L.plinthH * 0.25],
      [L.rCoaster, L.plinthH * 0.72],
      [L.rCoaster * 0.93, L.plinthH],
      [L.rFoot * 1.12, L.plinthH],
      [L.rFoot * 1.06, L.plinthH - 0.010 * S],
      [0, L.plinthH - 0.010 * S]
    ], lodSeg(22, 14));
    coasterMesh = markNamedPart(makeMesh('coaster_plinth', coasterGeo, matWood));
    animGroup.add(coasterMesh);
    coasterGeo.dispose();

    const braidPts = [];
    const braidCount = 18;
    for (let i = 0; i < braidCount; i++) {
      const a = (i / braidCount) * Math.PI * 2;
      const waveY = L.plinthH * 0.54 + Math.sin(a * 6) * 0.004 * S;
      braidPts.push([Math.cos(a) * (L.rCoaster + 0.006 * S), waveY, Math.sin(a) * (L.rCoaster + 0.006 * S)]);
    }
    const braidGeo = makeTaperedTube(braidPts, 0.015 * S, lodSeg(28, 16), lodSeg(8, 6), { closed: true, profile: 'round' });
    const braidMesh = markNamedPart(makeMesh('coaster_braid_rim', braidGeo, matRattan));
    animGroup.add(braidMesh);
    braidGeo.dispose();

    const footPadGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.030 * S, 0.010 * S],
      [0.022 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 10);
    for (let fi = 0; fi < 3; fi++) {
      const fa = (fi / 3) * Math.PI * 2 + Math.PI / 6;
      const fMesh = makeMesh(`coaster_foot_${fi + 1}`, footPadGeo, matBrass);
      fMesh.position.set(Math.cos(fa) * L.rCoaster * 0.72, 0, Math.sin(fa) * L.rCoaster * 0.72);
      animGroup.add(fMesh);
    }
    footPadGeo.dispose();
  }

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.96, 0],
    [L.rFoot * 1.04, L.footH * 0.42],
    [L.rFoot * 0.98, L.footH * 0.85],
    [L.rFoot * 0.92, L.footH + 0.014 * S],
    [0, L.footH + 0.014 * S]
  ], lodSeg(20, 12));
  const footMesh = markNamedPart(makeMesh('vase_foot_ring', footGeo, matClayRaw));
  footMesh.position.set(0, L.vaseBaseY, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const bodyPath = bodyStationsDef.map((st) => [st.cx, L.vaseBaseY + L.footH + st.t * L.vaseH, st.cz]);
  const bodyStations = bodyStationsDef.map((st) => ({
    t: st.t,
    profile: 'circle',
    scaleX: st.rx,
    scaleY: st.rz
  }));
  const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
    tubularSeg: lodSeg(22, 12),
    radialSeg: lodSeg(20, 12),
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothStep: true,
    smoothCapNormals: true
  });
  const bodyMesh = markNamedPart(makeMesh('vase_body', bodyGeo, matClayBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const throatDepth = L.vaseH * 0.24;
  const throatGeo = makeLatheProfile([
    [0, -throatDepth],
    [L.rNeck * 0.66, -throatDepth],
    [L.rNeck * 0.72, -throatDepth * 0.35],
    [L.rLip * 0.78, 0.004 * S]
  ], lodSeg(16, 10));
  const throatMesh = markNamedPart(makeMesh('vase_inner_throat', throatGeo, matThroat, false));
  throatMesh.userData.aoOccluder = false;
  throatMesh.position.set(L.neckShiftX, L.lipY - 0.002 * S, L.neckShiftZ);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  const lipPts = [];
  const lipCount = 20;
  for (let i = 0; i < lipCount; i++) {
    const a = (i / lipCount) * Math.PI * 2;
    const lipWave = Math.sin(a * 2 + 0.5) * 0.011 * S;
    lipPts.push([
      L.neckShiftX + Math.cos(a) * (L.rLip * 0.94),
      L.lipY + lipWave,
      L.neckShiftZ + Math.sin(a) * (L.rLip * 0.90)
    ]);
  }
  const lipGeo = makeTaperedTube(lipPts, 0.019 * S, lodSeg(26, 14), lodSeg(10, 6), { closed: true, profile: 'round' });
  const lipMesh = markNamedPart(makeMesh('vase_rolled_lip', lipGeo, matGlaze));
  animGroup.add(lipMesh);
  lipGeo.dispose();

  const collarPts = [];
  const collarCount = 20;
  for (let i = 0; i < collarCount; i++) {
    const a = (i / collarCount) * Math.PI * 2;
    const tCollar = 0.74 + Math.sin(a * 3 + 0.7) * 0.035;
    collarPts.push(evalVaseSurface(tCollar, a, 0.006 * S));
  }
  const collarGeo = makeTaperedTube(collarPts, 0.024 * S, lodSeg(24, 14), lodSeg(10, 6), { closed: true, profile: 'round' });
  const collarMesh = markNamedPart(makeMesh('vase_glaze_collar', collarGeo, matGlaze));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const dripSpecs = [
    { ang: 0.45,  t: 0.67, r: 0.022 * S, sy: 1.85 },
    { ang: 1.95,  t: 0.65, r: 0.025 * S, sy: 2.05 },
    { ang: 3.55,  t: 0.68, r: 0.020 * S, sy: 1.70 },
    { ang: 5.10,  t: 0.64, r: 0.024 * S, sy: 1.95 }
  ];
  for (const [idx, d] of dripSpecs.entries()) {
    const dripGeo = makeSmoothBlob(d.r, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6,
      scaleX: 0.82, scaleY: d.sy, scaleZ: 0.72, seed: 11 + idx * 5
    });
    const dripPos = evalVaseSurface(d.t, d.ang, -0.004 * S);
    const dripMesh = makeMesh(`vase_glaze_drip_${idx + 1}`, dripGeo, matGlaze);
    dripMesh.position.set(dripPos[0], dripPos[1], dripPos[2]);
    dripMesh.rotation.y = -d.ang;
    animGroup.add(dripMesh);
    dripGeo.dispose();
  }

  const padGeo = makeSmoothBlob(0.024 * S, {
    wSeg: 8, hSeg: 6, amp: 0.07, freq: 2.4, scaleX: 1.1, scaleY: 1.25, scaleZ: 0.75, seed: 19
  });

  const handleLStart = evalVaseSurface(0.84, 0.08, -0.015 * S);
  const handleLEnd = evalVaseSurface(0.42, 0.14, -0.016 * S);
  const handleLMid1 = [handleLStart[0] + 0.095 * S, handleLStart[1] + 0.028 * S, handleLStart[2] + 0.010 * S];
  const handleLMid2 = [handleLEnd[0] + 0.105 * S, (handleLStart[1] + handleLEnd[1]) * 0.50, handleLEnd[2] + 0.018 * S];
  const handleLGeo = makeTaperedTube(
    [handleLStart, handleLMid1, handleLMid2, handleLEnd],
    [0.016 * S, 0.021 * S, 0.019 * S, 0.017 * S],
    lodSeg(18, 10), lodSeg(10, 6),
    { profile: 'strap', aspect: 0.62, normalHint: [0, 0, 1] }
  );
  const handleLMesh = markNamedPart(makeMesh('vase_handle_l', handleLGeo, matClayBody));
  animGroup.add(handleLMesh);
  handleLGeo.dispose();

  const padLTopPos = evalVaseSurface(0.84, 0.08, 0.002 * S);
  const padLTop = makeMesh('vase_handle_l_pad_top', padGeo, matClayRaw);
  padLTop.position.set(padLTopPos[0], padLTopPos[1], padLTopPos[2]);
  animGroup.add(padLTop);

  const padLBotPos = evalVaseSurface(0.42, 0.14, 0.002 * S);
  const padLBot = makeMesh('vase_handle_l_pad_bot', padGeo, matClayRaw);
  padLBot.position.set(padLBotPos[0], padLBotPos[1], padLBotPos[2]);
  animGroup.add(padLBot);

  const handleRStart = evalVaseSurface(0.64, Math.PI - 0.10, -0.015 * S);
  const handleREnd = evalVaseSurface(0.32, Math.PI + 0.12, -0.016 * S);
  const handleRMid1 = [handleRStart[0] - 0.088 * S, handleRStart[1] + 0.012 * S, handleRStart[2] - 0.014 * S];
  const handleRMid2 = [handleREnd[0] - 0.072 * S, handleREnd[1] - 0.010 * S, handleREnd[2] + 0.016 * S];
  const handleRGeo = makeTaperedTube(
    [handleRStart, handleRMid1, handleRMid2, handleREnd],
    [0.015 * S, 0.020 * S, 0.018 * S, 0.016 * S],
    lodSeg(18, 10), lodSeg(10, 6),
    { profile: 'round' }
  );
  const handleRMesh = markNamedPart(makeMesh('vase_handle_r', handleRGeo, matClayBody));
  animGroup.add(handleRMesh);
  handleRGeo.dispose();

  const padRTopPos = evalVaseSurface(0.64, Math.PI - 0.10, 0.002 * S);
  const padRTop = makeMesh('vase_handle_r_pad_top', padGeo, matClayRaw);
  padRTop.position.set(padRTopPos[0], padRTopPos[1], padRTopPos[2]);
  animGroup.add(padRTop);

  const padRBotPos = evalVaseSurface(0.32, Math.PI + 0.12, 0.002 * S);
  const padRBot = makeMesh('vase_handle_r_pad_bot', padGeo, matClayRaw);
  padRBot.position.set(padRBotPos[0], padRBotPos[1], padRBotPos[2]);
  animGroup.add(padRBot);
  padGeo.dispose();

  const cordPts = [];
  const cordSamples = 24;
  for (let i = 0; i < cordSamples; i++) {
    const a = (i / cordSamples) * Math.PI * 2;
    const tCord = 0.24 + Math.sin(a * 2 - 0.4) * 0.028;
    cordPts.push(evalVaseSurface(tCord, a, 0.006 * S));
  }
  const cordGeo = makeTaperedTube(cordPts, 0.013 * S, lodSeg(28, 16), lodSeg(8, 6), { closed: true, profile: 'round' });
  const cordMesh = markNamedPart(makeMesh('vase_relief_cord', cordGeo, matClayRaw));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const medallionGeo = makeSmoothBlob(0.026 * S, {
    wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.2, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.48, seed: 31
  });
  const glowBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const medallionAngles = [0.78, 2.32, 3.92, 5.45];

  for (const [mIdx, mAng] of medallionAngles.entries()) {
    const mPos = evalVaseSurface(0.54 + (mIdx % 2) * 0.04, mAng, 0.003 * S);
    const mMesh = makeMesh(`vase_medallion_${mIdx + 1}`, medallionGeo, matBrass);
    mMesh.position.set(mPos[0], mPos[1], mPos[2]);
    mMesh.rotation.y = Math.PI * 0.5 - mAng;
    animGroup.add(mMesh);

    const gPos = evalVaseSurface(0.54 + (mIdx % 2) * 0.04, mAng, 0.013 * S);
    const gMesh = makeMesh(`vase_glow_inlay_${mIdx + 1}`, glowBeadGeo, matGlow, false);
    gMesh.position.set(gPos[0], gPos[1], gPos[2]);
    gMesh.rotation.set(0.35 * (mIdx + 1), mAng, 0.25);
    animGroup.add(gMesh);
  }
  medallionGeo.dispose();
  glowBeadGeo.dispose();

  const matMotifDecal = makeCanvasDecal('mat_vase_motif_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.motifBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.motifInk;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    for (let k = 0; k < 56; k++) {
      const t = k / 55;
      const rad = t * w * 0.31;
      const ang = t * Math.PI * 5.2;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (k === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = pal.brass;
    for (let d = 0; d < 8; d++) {
      const da = (d / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(da) * w * 0.35, cy + Math.sin(da) * w * 0.35, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 256, roughness: 0.45, metalness: 0.08, clipCircle: true });

  mountSurfaceDecal('vase_front_motif', bodyMesh, matMotifDecal, [0.145 * S, 0.145 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [L.bellyShiftX * 0.6, -L.vaseH * 0.06],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('vase_back_motif', bodyMesh, matMotifDecal, [0.115 * S, 0.115 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [-L.bellyShiftX * 0.4, -L.vaseH * 0.04],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.hasBotanicalStems) {
    const stemAnchorY = L.lipY - throatDepth * 0.55;
    const stemConfigs = [
      {
        pts: [
          [L.neckShiftX, stemAnchorY, L.neckShiftZ],
          [L.neckShiftX - 0.025 * S, L.lipY + 0.08 * S, L.neckShiftZ + 0.015 * S],
          [L.neckShiftX - 0.085 * S, L.lipY + 0.22 * S, L.neckShiftZ + 0.045 * S],
          [L.neckShiftX - 0.135 * S, L.lipY + 0.31 * S, L.neckShiftZ + 0.055 * S]
        ],
        podScale: 1.12
      },
      {
        pts: [
          [L.neckShiftX + 0.012 * S, stemAnchorY, L.neckShiftZ - 0.008 * S],
          [L.neckShiftX + 0.040 * S, L.lipY + 0.10 * S, L.neckShiftZ - 0.020 * S],
          [L.neckShiftX + 0.095 * S, L.lipY + 0.20 * S, L.neckShiftZ - 0.048 * S],
          [L.neckShiftX + 0.125 * S, L.lipY + 0.26 * S, L.neckShiftZ - 0.055 * S]
        ],
        podScale: 0.96
      },
      {
        pts: [
          [L.neckShiftX - 0.008 * S, stemAnchorY, L.neckShiftZ + 0.012 * S],
          [L.neckShiftX + 0.006 * S, L.lipY + 0.11 * S, L.neckShiftZ + 0.028 * S],
          [L.neckShiftX + 0.022 * S, L.lipY + 0.25 * S, L.neckShiftZ + 0.018 * S],
          [L.neckShiftX + 0.010 * S, L.lipY + 0.36 * S, L.neckShiftZ - 0.005 * S]
        ],
        podScale: 1.04
      }
    ];

    const podGeo = makeSmoothBlob(0.026 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 0.85, scaleY: 1.38, scaleZ: 0.85, seed: 47
    });
    const berryGeo = makeSmoothBlob(0.017 * S, {
      wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.0, seed: 53
    });
    const leafGeo = makeCurvedPatch(0.052 * S, 0.115 * S, 0.006 * S, 0.85, 1.15, { segX: 5, segY: 6, oval: 0.85 });

    for (const [sIdx, sc] of stemConfigs.entries()) {
      const stemGeo = makeTaperedTube(
        sc.pts,
        [0.010 * S, 0.0085 * S, 0.0065 * S, 0.0045 * S],
        lodSeg(14, 8), lodSeg(8, 6),
        { profile: 'round' }
      );
      const stemMesh = markNamedPart(makeMesh(`botanical_stem_${sIdx + 1}`, stemGeo, matWood));
      animGroup.add(stemMesh);
      stemGeo.dispose();

      const tip = sc.pts[sc.pts.length - 1];
      const mid = sc.pts[2];
      const podMesh = makeMesh(`botanical_pod_${sIdx + 1}`, podGeo, matRattan);
      podMesh.position.set(tip[0], tip[1], tip[2]);
      podMesh.scale.setScalar(sc.podScale);
      podMesh.rotation.set((rand() - 0.5) * 0.28, sIdx * 1.1, (rand() - 0.5) * 0.28);
      animGroup.add(podMesh);

      if (sIdx < 2) {
        const berryMesh = makeMesh(`botanical_berry_${sIdx + 1}`, berryGeo, matGlaze);
        berryMesh.position.set(mid[0] + (sIdx === 0 ? -0.018 * S : 0.018 * S), mid[1] + 0.012 * S, mid[2]);
        animGroup.add(berryMesh);

        const leafMesh = makeMesh(`botanical_leaf_${sIdx + 1}`, leafGeo, matRattan);
        leafMesh.position.set(sc.pts[1][0], sc.pts[1][1] + 0.02 * S, sc.pts[1][2]);
        leafMesh.rotation.set(0.45, sIdx === 0 ? -0.9 : 1.8, sIdx === 0 ? 0.55 : -0.55);
        animGroup.add(leafMesh);
      }
    }
    podGeo.dispose();
    berryGeo.dispose();
    leafGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [L.neckShiftX, L.lipY - 0.04 * S, L.neckShiftZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.neckShiftX, L.lipY + 0.006 * S, L.neckShiftZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_vase_vessel',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  if (coasterMesh) {
    addAutoCollider(coasterMesh, {
      name: 'col_vase_coaster',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}