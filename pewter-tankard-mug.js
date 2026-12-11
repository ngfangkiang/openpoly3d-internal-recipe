// Asset: pewter_tankard_mug | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Dwarf-veteran medieval pewter tankard with hinged domed lid, thumb-lift billet, leather-wrapped S-scroll handle, heraldic crest, and overflowing ale foam.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'pewter_tankard_mug',
  name: 'Pewter Tankard Mug',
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
  affordances: ['collectible_pickup', 'consumable_drink', 'customizable_colorway'],
  sceneTags: ['tankard', 'mug', 'pewter', 'ale', 'tavern', 'drink', 'medieval', 'food', 'pickup', 'dwarf_veteran'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of gravity for pickup interaction and tabletop placement',
    grip: 'Leather-wrapped S-scroll handle grip anchor for hand attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_pewter',
      options: ['aged_pewter', 'gilded_tavern', 'forged_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasHingedLid: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFoamCrown: {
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
      label: 'Tavern Pewter Tankard',
      values: { colorway: 'aged_pewter', accentColor: '', bodyHeight: 0.36, hasHingedLid: true, hasFoamCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Half-Pint Mug',
      values: { colorway: 'forged_iron', accentColor: '', bodyHeight: 0.28, hasHingedLid: false, hasFoamCrown: false, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Gilded Stein',
      values: { colorway: 'gilded_tavern', accentColor: '', bodyHeight: 0.44, hasHingedLid: true, hasFoamCrown: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Mead Tankard',
      values: { colorway: 'forged_iron', accentColor: '#FF9E2C', bodyHeight: 0.38, hasHingedLid: true, hasFoamCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sealed Royal Tankard',
      values: { colorway: 'gilded_tavern', accentColor: '#FF3B6B', bodyHeight: 0.34, hasHingedLid: true, hasFoamCrown: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'oak_tavern_barrel',
    'rustic_bread_loaf',
    'roast_turkey_platter',
    'brass_tavern_candle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_pewter', 'gilded_tavern', 'forged_iron'], 'aged_pewter');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.28, 0.44, 0.36);
  const hasHingedLid = options.hasHingedLid !== undefined ? Boolean(options.hasHingedLid) : true;
  const hasFoamCrown = options.hasFoamCrown !== undefined ? Boolean(options.hasFoamCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasHingedLid, hasFoamCrown, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    aged_pewter: {
      pewter: '#8F98A3',
      trim: '#C8A054',
      dark: '#454C56',
      leather: '#5A3A22',
      ale: '#E58E26',
      foam: '#FFF5E1'
    },
    gilded_tavern: {
      pewter: '#A6AFB9',
      trim: '#E2B448',
      dark: '#544436',
      leather: '#6E3F24',
      ale: '#F2A92C',
      foam: '#FFF8EB'
    },
    forged_iron: {
      pewter: '#5D6570',
      trim: '#9BA5B2',
      dark: '#323840',
      leather: '#3E2B1E',
      ale: '#D97B24',
      foam: '#F6EBD8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_pewter;
  const aleHex = resolveHex(accentColor, pal.ale);

  const S = scaleVal;
  const bodyH = bodyHeight * S;
  const rFoot = 0.126 * S;
  const rBot = 0.112 * S;
  const rMid = 0.100 * S;
  const rTop = 0.092 * S;
  const rLip = 0.100 * S;
  const wallThick = 0.011 * S;
  const innerBotY = 0.036 * S;
  const aleTopY = bodyH - 0.030 * S;
  const lidDomeH = 0.066 * S;
  const lidHingeY = bodyH + 0.006 * S;
  const lidHingeZ = -(rLip + 0.008 * S);
  const lidOpenRatio = hasHingedLid && hasFoamCrown ? 0.62 : 0.0;
  const rCrest = 0.044 * S;
  const crestY = bodyH * 0.54;
  const L = strictLayout({
    S, bodyH, rFoot, rBot, rMid, rTop, rLip, wallThick, innerBotY,
    aleTopY, lidDomeH, lidHingeY, lidHingeZ, lidOpenRatio, rCrest, crestY
  });

  const evalOuterR = (y) => {
    const u = Math.max(0, Math.min(1, (y - 0.030 * S) / Math.max(0.05 * S, L.bodyH - 0.048 * S)));
    if (u <= 0.5) {
      const k = u * 2;
      return L.rBot + (L.rMid - L.rBot) * k;
    }
    const k = (u - 0.5) * 2;
    return L.rMid + (L.rTop - L.rMid) * k;
  };

  const matPewter = makeMat('mat_tankard_pewter', 'primary_surface', {
    color: pal.pewter,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_tankard_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_tankard_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.44,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matLeather = makeMat('mat_tankard_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matFoam = makeMat('mat_tankard_foam', 'organic_skin', {
    color: pal.foam,
    roughness: 0.82,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matAle = makeMat('mat_tankard_ale', 'emissive_core', {
    color: aleHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: aleHex,
    emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: aleHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: aleHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_tankard_gem', 'emissive_core', {
    color: aleHex,
    roughness: 0.10,
    metalness: 0.18,
    emissive: aleHex,
    emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: aleHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: aleHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_pewter;
    const gHex = rHex(applied.accentColor, p.ale);
    if (matByName.mat_tankard_pewter) matByName.mat_tankard_pewter.color.set(p.pewter);
    if (matByName.mat_tankard_trim) matByName.mat_tankard_trim.color.set(p.trim);
    if (matByName.mat_tankard_dark) matByName.mat_tankard_dark.color.set(p.dark);
    if (matByName.mat_tankard_leather) matByName.mat_tankard_leather.color.set(p.leather);
    if (matByName.mat_tankard_foam) matByName.mat_tankard_foam.color.set(p.foam);
    if (matByName.mat_tankard_ale) {
      matByName.mat_tankard_ale.color.set(gHex);
      setDayEmissive(matByName.mat_tankard_ale, gHex, 0.22);
      setNightEmissive(matByName.mat_tankard_ale, gHex, 1.25);
    }
    if (matByName.mat_tankard_gem) {
      matByName.mat_tankard_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tankard_gem, gHex, 0.25);
      setNightEmissive(matByName.mat_tankard_gem, gHex, 1.45);
    }
  });

  const bodyPts = [
    [0, 0],
    [L.rFoot * 0.96, 0],
    [L.rFoot, 0.010 * S],
    [L.rFoot * 0.98, 0.024 * S],
    [L.rBot * 1.04, 0.032 * S],
    [L.rBot, 0.044 * S],
    [L.rMid * 1.01, L.bodyH * 0.50],
    [L.rTop, L.bodyH - 0.022 * S],
    [L.rLip, L.bodyH - 0.008 * S],
    [L.rLip, L.bodyH],
    [L.rTop - L.wallThick, L.bodyH],
    [L.rTop - L.wallThick, L.bodyH - 0.022 * S],
    [L.rMid - L.wallThick, L.bodyH * 0.50],
    [L.rBot - L.wallThick * 1.25, L.innerBotY],
    [0, L.innerBotY]
  ];
  const bodyGeo = makeLatheProfile(bodyPts, 22);
  const bodyMesh = markNamedPart(makeMesh('tankard_pewter_body', bodyGeo, matPewter));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBot * 0.98, 0.024 * S],
    [L.rFoot * 1.03, 0.026 * S],
    [L.rFoot * 1.03, 0.038 * S],
    [L.rBot * 0.98, 0.042 * S]
  ], 22));
  animGroup.add(makeMesh('tankard_foot_shadow_ring', footRingGeo, matDark));
  footRingGeo.dispose();

  const bandSpecs = [
    ['tankard_band_lower', L.bodyH * 0.24, 0.022 * S, 0.008 * S],
    ['tankard_band_mid', L.bodyH * 0.54, 0.018 * S, 0.007 * S],
    ['tankard_band_lip', L.bodyH - 0.034 * S, 0.020 * S, 0.008 * S]
  ];
  for (const [bName, by, bh, bOut] of bandSpecs) {
    const r0 = evalOuterR(by - bh * 0.5);
    const r1 = evalOuterR(by + bh * 0.5);
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [r0 - 0.002 * S, by - bh * 0.5],
      [r0 + bOut, by - bh * 0.34],
      [r1 + bOut, by + bh * 0.34],
      [r1 - 0.002 * S, by + bh * 0.5]
    ], 22));
    animGroup.add(markNamedPart(makeMesh(bName, bandGeo, matTrim)));
    bandGeo.dispose();
  }

  const rivetGeo = new THREE.SphereGeometry(0.0072 * S, 8, 6);
  const rivetAngles = [0.62, 1.32, 2.22, -0.62, -1.32, -2.22];
  let rIdx = 1;
  for (const by of [L.bodyH * 0.24, L.bodyH - 0.034 * S]) {
    const rBase = evalOuterR(by) + 0.008 * S;
    for (const ang of rivetAngles) {
      const riv = makeMesh(`tankard_rivet_${rIdx++}`, rivetGeo, matTrim);
      riv.position.set(Math.sin(ang) * rBase, by, Math.cos(ang) * rBase);
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  const crestPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    crestPts.push([Math.cos(a) * L.rCrest, Math.sin(a) * L.rCrest]);
  }
  const crestPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.018 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const crestPlate = markNamedPart(makeMesh('tankard_crest_plate', crestPlateGeo, matTrim));
  const crestSurfaceZ = evalOuterR(L.crestY);
  crestPlate.position.set(0, L.crestY, crestSurfaceZ + 0.005 * S);
  animGroup.add(crestPlate);
  crestPlateGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_tankard_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#39404A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#DFB254';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 52);
    ctx2d.lineTo(cx + 36, cy - 10);
    ctx2d.lineTo(cx + 22, cy + 44);
    ctx2d.lineTo(cx - 22, cy + 44);
    ctx2d.lineTo(cx - 36, cy - 10);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#39404A';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALE', cx, cy + 4, w * 0.46);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('tankard_crest_decal', crestPlate, matCrestDecal, [L.rCrest * 1.62, L.rCrest * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const crestGem = makeMesh('tankard_crest_gem', crestGemGeo, matGem, false);
  crestGem.position.set(0, L.crestY + L.rCrest * 0.96, crestSurfaceZ + 0.014 * S);
  animGroup.add(crestGem);
  crestGemGeo.dispose();

  const hTopY = L.bodyH * 0.85;
  const hBotY = L.bodyH * 0.22;
  const hOutZ = -(L.rBot + 0.088 * S);
  const handlePts = [
    [0, hTopY, -(evalOuterR(hTopY) - 0.014 * S)],
    [0, hTopY + 0.014 * S, -(evalOuterR(hTopY) + 0.048 * S)],
    [0, hTopY - 0.032 * S, hOutZ],
    [0, L.bodyH * 0.52, hOutZ - 0.008 * S],
    [0, hBotY + 0.044 * S, hOutZ + 0.010 * S],
    [0, hBotY - 0.006 * S, -(evalOuterR(hBotY) + 0.042 * S)],
    [0, hBotY + 0.008 * S, -(evalOuterR(hBotY) - 0.014 * S)]
  ];
  const handleRadii = [0.016 * S, 0.018 * S, 0.016 * S, 0.015 * S, 0.014 * S, 0.015 * S, 0.014 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 20, 10, {
    profile: 'd_trim', aspect: 1.32, normalHint: [0, 0, -1]
  });
  animGroup.add(markNamedPart(makeMesh('tankard_handle_scroll', handleGeo, matDark)));
  handleGeo.dispose();

  const gripPts = [
    [0, L.bodyH * 0.67, hOutZ - 0.004 * S],
    [0, L.bodyH * 0.52, hOutZ - 0.008 * S],
    [0, L.bodyH * 0.37, hOutZ + 0.003 * S]
  ];
  const gripGeo = makeTaperedTube(gripPts, [0.0185 * S, 0.0195 * S, 0.0185 * S], 10, 10, {
    profile: 'round'
  });
  animGroup.add(markNamedPart(makeMesh('tankard_handle_leather', gripGeo, matLeather)));
  gripGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(0.0185 * S, 0.0045 * S, 8, 12);
  const topCollar = makeMesh('tankard_handle_collar_top', collarGeo, matTrim);
  topCollar.position.set(0, L.bodyH * 0.67, hOutZ - 0.004 * S);
  topCollar.rotation.x = Math.PI * 0.5;
  animGroup.add(topCollar);

  const botCollar = makeMesh('tankard_handle_collar_bot', collarGeo, matTrim);
  botCollar.position.set(0, L.bodyH * 0.37, hOutZ + 0.003 * S);
  botCollar.rotation.x = Math.PI * 0.5;
  animGroup.add(botCollar);
  collarGeo.dispose();

  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.022 * S, 0.022 * S], [0.022 * S, 0.022 * S], [0.016 * S, -0.016 * S], [0, -0.030 * S], [-0.016 * S, -0.016 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const escTop = makeMesh('tankard_handle_escutcheon_top', escGeo, matTrim);
  escTop.position.set(0, hTopY, -(evalOuterR(hTopY) + 0.003 * S));
  animGroup.add(escTop);

  const escBot = makeMesh('tankard_handle_escutcheon_bot', escGeo, matTrim);
  escBot.position.set(0, hBotY, -(evalOuterR(hBotY) + 0.003 * S));
  animGroup.add(escBot);
  escGeo.dispose();

  const rAleTop = evalOuterR(L.aleTopY) - L.wallThick - 0.002 * S;
  const rAleBot = L.rBot - L.wallThick * 1.35;
  const aleGeo = makeLatheProfile([
    [0, L.innerBotY + 0.006 * S],
    [rAleBot, L.innerBotY + 0.006 * S],
    [rAleTop, L.aleTopY],
    [rAleTop * 0.55, L.aleTopY - 0.005 * S],
    [0, L.aleTopY - 0.007 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('tankard_ale_liquid', aleGeo, matAle, false)));
  aleGeo.dispose();

  if (hasFoamCrown) {
    const foamMainGeo = makeSmoothBlob(rAleTop * 0.96, {
      wSeg: 14, hSeg: 10, amp: 0.12, freq: 3.2, scaleX: 1.05, scaleY: 0.52, scaleZ: 1.05, seed: 11
    });
    const foamMain = markNamedPart(makeMesh('tankard_foam_crown', foamMainGeo, matFoam));
    foamMain.position.set(0, L.bodyH + 0.010 * S, 0.006 * S);
    animGroup.add(foamMain);
    foamMainGeo.dispose();

    const puffSpecs = [
      [1, 0.044, 0.022, 0.036, 0.038],
      [2, -0.046, 0.020, 0.030, 0.036],
      [3, 0.012, 0.034, -0.024, 0.040],
      [4, -0.022, 0.028, 0.048, 0.034],
      [5, 0.056, 0.012, -0.016, 0.032],
      [6, -0.052, 0.014, -0.022, 0.030]
    ];
    for (const [pi, px, py, pz, pr] of puffSpecs) {
      const pGeo = makeSmoothBlob(pr * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.8, seed: 20 + pi });
      const puff = makeMesh(`tankard_foam_puff_${pi}`, pGeo, matFoam);
      puff.position.set(px * S, L.bodyH + py * S, pz * S);
      puff.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
      animGroup.add(puff);
      pGeo.dispose();
    }

    const dripSpecs = [
      [1, 0.72, 0.092 * S, 0.014 * S],
      [2, -0.84, 0.070 * S, 0.012 * S],
      [3, 1.85, 0.058 * S, 0.011 * S]
    ];
    for (const [di, ang, dLen, dRad] of dripSpecs) {
      const sx = Math.sin(ang);
      const cz = Math.cos(ang);
      const dripPts = [
        [sx * (L.rLip - 0.008 * S), L.bodyH + 0.010 * S, cz * (L.rLip - 0.008 * S)],
        [sx * (L.rLip + 0.006 * S), L.bodyH - 0.006 * S, cz * (L.rLip + 0.006 * S)],
        [sx * (evalOuterR(L.bodyH - dLen * 0.5) + 0.005 * S), L.bodyH - dLen * 0.5, cz * (evalOuterR(L.bodyH - dLen * 0.5) + 0.005 * S)],
        [sx * (evalOuterR(L.bodyH - dLen) + 0.005 * S), L.bodyH - dLen, cz * (evalOuterR(L.bodyH - dLen) + 0.005 * S)]
      ];
      const dripGeo = makeTaperedTube(dripPts, [dRad * 1.1, dRad * 0.9, dRad * 0.72, dRad * 0.95], 10, 8, { profile: 'round' });
      animGroup.add(makeMesh(`tankard_foam_drip_${di}`, dripGeo, matFoam));
      dripGeo.dispose();
    }
  }

  if (hasHingedLid) {
    const knuckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.020 * S, -0.016 * S], [0.020 * S, -0.016 * S], [0.020 * S, 0.012 * S], [-0.020 * S, 0.012 * S]
    ], 0.030 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const knuckle = makeMesh('tankard_hinge_knuckle', knuckleGeo, matDark);
    knuckle.position.set(0, L.lidHingeY - 0.010 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
    knuckleGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.048 * S, 8);
    pinGeo.rotateZ(Math.PI * 0.5);
    const hingePin = makeMesh('tankard_hinge_pin', pinGeo, matTrim);
    hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
    animGroup.add(hingePin);
    pinGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-105, 0] },
      defaultOpenRatio: L.lidOpenRatio
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.lidOpenRatio * 1.65, 0, 0] });
    const lidCenterZ = -L.lidHingeZ;

    const lidGeo = makeLatheProfile([
      [0, L.lidDomeH - 0.012 * S],
      [L.rLip * 0.60, L.lidDomeH - 0.018 * S],
      [L.rLip * 0.88, 0.006 * S],
      [L.rLip * 1.04, 0.002 * S],
      [L.rLip * 1.06, 0.014 * S],
      [L.rLip * 0.86, 0.022 * S],
      [L.rLip * 0.74, 0.044 * S],
      [L.rLip * 0.34, L.lidDomeH],
      [0, L.lidDomeH]
    ], 22);
    const lidDome = markNamedPart(makeMesh('tankard_lid_dome', lidGeo, matPewter));
    lidDome.position.set(0, 0, lidCenterZ);
    lidOffset.add(lidDome);
    lidGeo.dispose();

    const lidRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rLip * 0.98, 0.004 * S],
      [L.rLip * 1.09, 0.006 * S],
      [L.rLip * 1.09, 0.016 * S],
      [L.rLip * 0.96, 0.018 * S]
    ], 22));
    const lidRim = makeMesh('tankard_lid_rim', lidRimGeo, matTrim);
    lidRim.position.set(0, 0, lidCenterZ);
    lidOffset.add(lidRim);
    lidRimGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.lidDomeH - 0.004 * S],
      [0.020 * S, L.lidDomeH - 0.002 * S],
      [0.012 * S, L.lidDomeH + 0.010 * S],
      [0.022 * S, L.lidDomeH + 0.022 * S],
      [0.016 * S, L.lidDomeH + 0.036 * S],
      [0, L.lidDomeH + 0.044 * S]
    ], 14));
    const finial = markNamedPart(makeMesh('tankard_lid_finial', finialGeo, matTrim));
    finial.position.set(0, 0, lidCenterZ);
    lidOffset.add(finial);
    finialGeo.dispose();

    const strapGeo = makeTaperedTube([
      [0, 0.004 * S, -0.004 * S],
      [0, 0.016 * S, 0.022 * S],
      [0, 0.026 * S, lidCenterZ * 0.55]
    ], [0.012 * S, 0.011 * S, 0.009 * S], 8, 8, { profile: 'strap' });
    lidOffset.add(makeMesh('tankard_lid_strap', strapGeo, matTrim));
    strapGeo.dispose();

    const thumbGeo = makeTaperedTube([
      [0, 0.004 * S, 0.004 * S],
      [0, 0.028 * S, -0.018 * S],
      [0, 0.050 * S, -0.040 * S]
    ], [0.010 * S, 0.011 * S, 0.013 * S], 8, 8, { profile: 'strap' });
    lidOffset.add(markNamedPart(makeMesh('tankard_thumb_lift', thumbGeo, matTrim)));
    thumbGeo.dispose();

    const acornGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const acorn = makeMesh(`tankard_thumb_acorn_${sideTag}`, acornGeo, matTrim);
      acorn.position.set(sx * 0.014 * S, 0.052 * S, -0.042 * S);
      acorn.scale.set(0.95, 1.15, 0.95);
      lidOffset.add(acorn);
    }
    acornGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', animGroup, [0, L.bodyH * 0.50, hOutZ], [0, 0, 0], {
    provides: 'prop_small'
  });
  addAutoCollider(animGroup, {
    name: 'col_tankard_body',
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