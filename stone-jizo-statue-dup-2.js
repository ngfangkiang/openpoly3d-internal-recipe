// Asset: stone_jizo_statue | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Roadside stone Jizo guardian statue on a mossy lotus dais with cloth bib, optional kasa hat, and mini toro lantern.
export const meta = {
  id: 'stone_jizo_statue',
  name: 'Stone Jizo Statue',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'roadside_shrine', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['feudal_japan', 'jizo', 'statue', 'shrine', 'stone', 'moss', 'vinyl_chibi'],
  region: ['JP'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front offering approach point in front of the stone dais',
    roof_mount: 'Top crown of the statue or kasa hat for perched birds, butterflies, or snow VFX',
    slot_1: 'Offering tray surface on the plinth for small incense, flowers, or food pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'weathered_basalt', 'warm_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    statueHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    hasKasaHat: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLanternAndOfferings: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Roadside Jizo',
      values: {
        colorway: 'mossy_granite',
        accentColor: '',
        statueHeight: 1.15,
        hasKasaHat: true,
        hasLanternAndOfferings: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Small Bare Trail Jizo',
      values: {
        colorway: 'warm_sandstone',
        accentColor: '',
        statueHeight: 0.90,
        hasKasaHat: false,
        hasLanternAndOfferings: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Basalt Guardian',
      values: {
        colorway: 'weathered_basalt',
        accentColor: '',
        statueHeight: 1.45,
        hasKasaHat: true,
        hasLanternAndOfferings: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Twilight Lantern Shrine',
      values: {
        colorway: 'mossy_granite',
        accentColor: '#FF9E2C',
        statueHeight: 1.20,
        hasKasaHat: true,
        hasLanternAndOfferings: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Sandstone Offering Shrine',
      values: {
        colorway: 'warm_sandstone',
        accentColor: '#FF9E2C',
        statueHeight: 1.10,
        hasKasaHat: false,
        hasLanternAndOfferings: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'feudal_stone_toro_lantern',
    'feudal_wooden_torii_gate',
    'feudal_bamboo_water_basin',
    'feudal_mossy_stepping_stones'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeSubdividedSheet, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'weathered_basalt', 'warm_sandstone'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const statueHeight = clamp(options.statueHeight, 0.90, 1.45, 1.15);
  const hasKasaHat = options.hasKasaHat !== undefined ? Boolean(options.hasKasaHat) : true;
  const hasLanternAndOfferings = options.hasLanternAndOfferings !== undefined ? Boolean(options.hasLanternAndOfferings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, statueHeight, hasKasaHat, hasLanternAndOfferings, nightMode, scale: scaleVal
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
    mossy_granite:    { stone: '#868E96', stoneDark: '#5E666F', moss: '#4E8B45', bib: '#C93B4B', straw: '#C8A566', glow: '#FF9E2C' },
    weathered_basalt: { stone: '#636A73', stoneDark: '#444A52', moss: '#3F7A48', bib: '#B8323E', straw: '#B89458', glow: '#FFAE42' },
    warm_sandstone:   { stone: '#A99982', stoneDark: '#7F705D', moss: '#648E48', bib: '#D1453B', straw: '#D4B475', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hScale = statueHeight / 1.15;
  const plinthW = 0.94 * S;
  const plinthH = 0.095 * S;
  const plinthD = 0.88 * S;
  const daisLowerW = 0.54 * S;
  const daisLowerH = 0.13 * S;
  const daisLowerD = 0.52 * S;
  const daisUpperW = 0.44 * S;
  const daisUpperH = 0.075 * S;
  const daisUpperD = 0.42 * S;
  const lotusY = plinthH + daisLowerH + daisUpperH - 0.024 * S;
  const lotusH = 0.095 * S;
  const robeBaseY = lotusY + lotusH - 0.018 * S;
  const robeH = 0.46 * S * hScale;
  const rRobeBot = 0.165 * S;
  const rRobeMid = 0.152 * S;
  const rRobeTop = 0.118 * S;
  const neckY = robeBaseY + robeH - 0.012 * S;
  const rHead = 0.132 * S;
  const headCenterY = neckY + rHead * 0.98;
  const haloBaseY = lotusY + 0.02 * S;
  const haloH = (headCenterY + rHead * 1.12) - haloBaseY;
  const haloZ = -(rRobeBot * 0.86 + 0.026 * S);
  const bibW = 0.22 * S;
  const bibH = 0.21 * S * Math.min(1.12, hScale);
  const rLanternCap = 0.105 * S;
  const lanternX = -(plinthW * 0.5 - rLanternCap - 0.035 * S);
  const lanternZ = plinthD * 0.5 - rLanternCap - 0.045 * S;
  const offerTrayW = 0.21 * S;
  const offerTrayD = 0.17 * S;
  const offerX = plinthW * 0.5 - offerTrayW * 0.5 - 0.04 * S;
  const offerZ = plinthD * 0.5 - offerTrayD * 0.5 - 0.05 * S;

  const L = strictLayout({
    S, hScale,
    plinthW, plinthH, plinthD,
    daisLowerW, daisLowerH, daisLowerD,
    daisUpperW, daisUpperH, daisUpperD,
    lotusY, lotusH,
    robeBaseY, robeH, rRobeBot, rRobeMid, rRobeTop,
    neckY, rHead, headCenterY,
    haloBaseY, haloH, haloZ,
    bibW, bibH,
    rLanternCap, lanternX, lanternZ,
    offerTrayW, offerTrayD, offerX, offerZ,
    hasKasaHat, hasLanternAndOfferings
  });

  const matStone = makeMat('mat_jizo_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.90,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_jizo_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.88,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matMoss = makeMat('mat_jizo_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.86,
    metalness: 0.02
  });
  const matBib = makeMat('mat_jizo_bib', 'cloth_accent', {
    color: pal.bib,
    roughness: 0.80,
    metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matStraw = makeMat('mat_jizo_straw', 'wood_natural', {
    color: pal.straw,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matMikan = makeMat('mat_jizo_mikan', 'organic_skin', {
    color: '#F28C28',
    roughness: 0.42,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_jizo_brass', 'metal_hardware', {
    color: '#D4A24C',
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_jizo_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_jizo_stone) matByName.mat_jizo_stone.color.set(p.stone);
    if (matByName.mat_jizo_stone_dark) matByName.mat_jizo_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_jizo_moss) matByName.mat_jizo_moss.color.set(p.moss);
    if (matByName.mat_jizo_bib) matByName.mat_jizo_bib.color.set(p.bib);
    if (matByName.mat_jizo_straw) matByName.mat_jizo_straw.color.set(p.straw);
    if (matByName.mat_jizo_glow) {
      matByName.mat_jizo_glow.color.set(gHex);
      setDayEmissive(matByName.mat_jizo_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_jizo_glow, gHex, 1.45);
    }
  });

  // 1. Stepping-stone diorama plinth & stepped dais
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.042 * S, 2, 2.35));
  const plinthMesh = markNamedPart(makeMesh('jizo_plinth_base', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const daisLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.daisLowerW, L.daisLowerH, L.daisLowerD, 0.028 * S, 2, 2.45, 0.94));
  const daisLowerMesh = markNamedPart(makeMesh('jizo_dais_lower', daisLowerGeo, matStone));
  daisLowerMesh.position.set(0, L.plinthH + L.daisLowerH * 0.5 - 0.012 * S, -0.02 * S);
  animGroup.add(daisLowerMesh);
  daisLowerGeo.dispose();

  const daisUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.daisUpperW, L.daisUpperH, L.daisUpperD, 0.024 * S, 2, 2.45, 0.96));
  const daisUpperMesh = markNamedPart(makeMesh('jizo_dais_upper', daisUpperGeo, matStoneDark));
  daisUpperMesh.position.set(0, L.plinthH + L.daisLowerH + L.daisUpperH * 0.5 - 0.022 * S, -0.02 * S);
  animGroup.add(daisUpperMesh);
  daisUpperGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_jizo_dais_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.stoneDark,
      primaryColor: '#D6D2C4',
      accentColor: pal.moss
    });
  }, { width: 512, height: 512, roughness: 0.82, metalness: 0.04, clipCircle: true });
  mountSurfaceDecal('jizo_dais_medallion', daisLowerMesh, matCrestDecal, [0.095 * S, 0.095 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Carved lotus pedestal core + 8 rounded stone petals
  const lotusCoreGeo = makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.178 * S, L.lotusH * 0.45],
    [0.188 * S, L.lotusH * 0.82],
    [0.162 * S, L.lotusH],
    [0, L.lotusH]
  ], 18, null, 35);
  const lotusCore = markNamedPart(makeMesh('jizo_lotus_core', lotusCoreGeo, matStone));
  lotusCore.position.set(0, L.lotusY, -0.02 * S);
  animGroup.add(lotusCore);
  lotusCoreGeo.dispose();

  const petalGeo = makeSmoothBlob(0.058 * S, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.4, scaleX: 1.05, scaleY: 0.82, scaleZ: 0.46, seed: 11
  });
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const petal = makeMesh(`jizo_lotus_petal_${i + 1}`, petalGeo, matStone);
    petal.position.set(
      Math.sin(ang) * 0.168 * S,
      L.lotusY + L.lotusH * 0.56,
      -0.02 * S + Math.cos(ang) * 0.168 * S
    );
    petal.rotation.set(-0.22, ang, 0);
    animGroup.add(petal);
  }
  petalGeo.dispose();

  // 3. Carved stone mandorla (kohai) halo slab behind statue
  const haloPts = [
    [-0.145 * S, 0],
    [-0.185 * S, L.haloH * 0.28],
    [-0.175 * S, L.haloH * 0.64],
    [-0.105 * S, L.haloH * 0.88],
    [0, L.haloH],
    [0.105 * S, L.haloH * 0.88],
    [0.175 * S, L.haloH * 0.64],
    [0.185 * S, L.haloH * 0.28],
    [0.145 * S, 0]
  ];
  const haloGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(haloPts, 0.044 * S, 0.014 * S, {
    axis: 'z',
    cornerRadius: 0.032 * S,
    bevelSegments: 2
  }));
  const haloMesh = markNamedPart(makeMesh('jizo_halo_back', haloGeo, matStoneDark));
  haloMesh.position.set(0, L.haloBaseY, L.haloZ);
  animGroup.add(haloMesh);
  haloGeo.dispose();

  // 4. Sculpted Jizo robe torso, sleeves, praying hands, neck, and serene head
  const robeGeo = makeLatheProfile([
    [0, 0],
    [L.rRobeBot, 0],
    [L.rRobeBot * 1.03, L.robeH * 0.16],
    [L.rRobeMid, L.robeH * 0.52],
    [L.rRobeTop * 1.12, L.robeH * 0.84],
    [L.rRobeTop * 0.84, L.robeH],
    [0, L.robeH]
  ], 22, [1.04, 1.0, 0.94], 38);
  const robeMesh = markNamedPart(makeMesh('jizo_robe_body', robeGeo, matStone));
  robeMesh.position.set(0, L.robeBaseY, -0.02 * S);
  animGroup.add(robeMesh);
  robeGeo.dispose();

  const sleeveGeo = makeSmoothBlob(0.088 * S, {
    wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 0.78, scaleY: 1.48, scaleZ: 1.08, seed: 21
  });
  const handGeo = makeRoundedBox(0.042 * S, 0.085 * S, 0.068 * S, 0.018 * S, 2, 2.4);
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const sleeve = makeMesh(`jizo_sleeve_${side}`, sleeveGeo, matStone);
    sleeve.position.set(sgn * 0.132 * S, L.robeBaseY + L.robeH * 0.56, 0.018 * S);
    sleeve.rotation.set(0.28, sgn * 0.35, -sgn * 0.24);
    animGroup.add(sleeve);

    const hand = makeMesh(`jizo_hand_${side}`, handGeo, matStone);
    hand.position.set(sgn * 0.022 * S, L.robeBaseY + L.robeH * 0.62, L.rRobeMid * 0.94 + 0.015 * S);
    hand.rotation.set(-0.22, -sgn * 0.16, sgn * 0.08);
    animGroup.add(hand);
  }
  sleeveGeo.dispose();
  handGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, 0],
    [0.072 * S, 0],
    [0.064 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 14, null, 35);
  const neckMesh = makeMesh('jizo_neck', neckGeo, matStone);
  neckMesh.position.set(0, L.neckY - 0.012 * S, -0.015 * S);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const headGeo = makeSmoothBlob(L.rHead, {
    wSeg: 18, hSeg: 14, amp: 0.018, freq: 2.0, scaleX: 1.02, scaleY: 1.06, scaleZ: 0.98, seed: 3
  });
  const headMesh = markNamedPart(makeMesh('jizo_head', headGeo, matStone));
  headMesh.position.set(0, L.headCenterY, -0.012 * S);
  animGroup.add(headMesh);
  headGeo.dispose();

  const earGeo = makeSmoothBlob(0.032 * S, {
    wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.55, scaleY: 1.55, scaleZ: 0.72, seed: 9
  });
  for (const sgn of [-1, 1]) {
    const ear = makeMesh(`jizo_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matStone);
    ear.position.set(sgn * (L.rHead * 0.96), L.headCenterY - 0.014 * S, -0.014 * S);
    ear.rotation.z = sgn * 0.12;
    animGroup.add(ear);
  }
  earGeo.dispose();

  // Serene carved stone facial features (peaceful closed eyes, nose, gentle smile, urna)
  const noseGeo = makeSmoothBlob(0.016 * S, {
    wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.85, scaleY: 1.15, scaleZ: 0.92, seed: 5
  });
  const nose = makeMesh('jizo_nose', noseGeo, matStone);
  nose.position.set(0, L.headCenterY - 0.008 * S, -0.012 * S + L.rHead * 0.96);
  animGroup.add(nose);
  noseGeo.dispose();

  for (const sgn of [-1, 1]) {
    const eyeArcGeo = makeTaperedTube([
      [sgn * 0.024 * S, L.headCenterY + 0.008 * S, -0.012 * S + L.rHead * 0.92],
      [sgn * 0.046 * S, L.headCenterY + 0.002 * S, -0.012 * S + L.rHead * 0.88],
      [sgn * 0.068 * S, L.headCenterY + 0.011 * S, -0.012 * S + L.rHead * 0.80]
    ], 0.0055 * S, 8, 6);
    const eyeArc = makeMesh(`jizo_eye_${sgn > 0 ? 'l' : 'r'}`, eyeArcGeo, matStoneDark, false);
    animGroup.add(eyeArc);
    eyeArcGeo.dispose();
  }

  const smileGeo = makeTaperedTube([
    [-0.028 * S, L.headCenterY - 0.036 * S, -0.012 * S + L.rHead * 0.88],
    [0, L.headCenterY - 0.044 * S, -0.012 * S + L.rHead * 0.93],
    [0.028 * S, L.headCenterY - 0.036 * S, -0.012 * S + L.rHead * 0.88]
  ], 0.005 * S, 8, 6);
  const smile = makeMesh('jizo_smile', smileGeo, matStoneDark, false);
  animGroup.add(smile);
  smileGeo.dispose();

  const urnaGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const urna = makeMesh('jizo_urna', urnaGeo, matBrass, false);
  urna.position.set(0, L.headCenterY + 0.042 * S, -0.012 * S + L.rHead * 0.93);
  animGroup.add(urna);
  urnaGeo.dispose();

  // 5. Iconic red cloth bib (Yodarekake), neck collar & back tie knot/ribbons
  const bibGeo = makeSubdividedSheet(L.bibW, L.bibH, 0.012 * S, {
    segX: 10,
    segY: 8,
    topWidthRatio: 0.62,
    bottomWidthRatio: 1.06,
    curveZ: 0.022 * S,
    slopeZ: 0.026 * S,
    wrapCurvX: 1.85 / S,
    pleatAmp: 0.006 * S,
    pleatCount: 4,
    centered: true
  });
  const bibMesh = markNamedPart(makeMesh('jizo_bib_front', bibGeo, matBib));
  bibMesh.position.set(0, L.neckY - L.bibH * 0.44, L.rRobeTop * 0.92 + 0.028 * S);
  animGroup.add(bibMesh);
  bibGeo.dispose();

  const collarPts = [];
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * Math.PI * 2;
    collarPts.push([
      Math.sin(a) * 0.088 * S,
      L.neckY + 0.004 * S - Math.cos(a) * 0.008 * S,
      -0.014 * S + Math.cos(a) * 0.086 * S
    ]);
  }
  const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 18, 8, { closed: true, profile: 'strap', aspect: 0.72 });
  const collarMesh = makeMesh('jizo_bib_collar', collarGeo, matBib);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const knotGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.25, scaleY: 0.9, scaleZ: 0.85, seed: 15 });
  const knotMesh = makeMesh('jizo_bib_knot', knotGeo, matBib);
  knotMesh.position.set(0, L.neckY + 0.006 * S, -0.014 * S - 0.092 * S);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  for (const sgn of [-1, 1]) {
    const ribGeo = makeTaperedTube([
      [sgn * 0.012 * S, L.neckY + 0.002 * S, -0.014 * S - 0.094 * S],
      [sgn * 0.044 * S, L.neckY - 0.062 * S, -0.014 * S - 0.112 * S],
      [sgn * 0.058 * S, L.neckY - 0.135 * S, -0.014 * S - 0.105 * S]
    ], [0.012 * S, 0.015 * S, 0.011 * S], 10, 6, { profile: 'ribbon', aspect: 0.42 });
    const rib = makeMesh(`jizo_bib_ribbon_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matBib);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  // 6. Optional woven straw rain hat (Kasa)
  let topCrownY = L.headCenterY + L.rHead * 1.06;
  if (L.hasKasaHat) {
    const kasaH = 0.145 * S;
    const kasaR = 0.245 * S;
    const kasaGeo = makeLatheProfile([
      [0, kasaH * 0.12],
      [kasaR * 0.92, 0.012 * S],
      [kasaR, 0.018 * S],
      [kasaR * 0.98, 0.036 * S],
      [kasaR * 0.62, kasaH * 0.62],
      [kasaR * 0.24, kasaH * 0.94],
      [0, kasaH]
    ], 22, null, 34);
    const kasaMesh = markNamedPart(makeMesh('jizo_kasa_hat', kasaGeo, matStraw));
    kasaMesh.position.set(0, L.headCenterY + L.rHead * 0.48, -0.022 * S);
    kasaMesh.rotation.x = -0.10;
    animGroup.add(kasaMesh);
    kasaGeo.dispose();

    const kasaCrownGeo = makeLatheProfile([
      [0, 0],
      [0.052 * S, 0],
      [0.044 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 14, null, 35);
    const kasaCrown = makeMesh('jizo_kasa_finial', kasaCrownGeo, matBrass);
    kasaCrown.position.set(0, L.headCenterY + L.rHead * 0.48 + kasaH - 0.008 * S, -0.022 * S - kasaH * 0.10);
    kasaCrown.rotation.x = -0.10;
    animGroup.add(kasaCrown);
    kasaCrownGeo.dispose();

    topCrownY = L.headCenterY + L.rHead * 0.48 + kasaH + 0.022 * S;
  }

  // 7. Organic moss cushions on plinth & dais corners
  const mossSpecs = [
    [1, -0.34 * S, L.plinthH + 0.012 * S, -0.28 * S, 0.075 * S, 1.35, 0.52, 1.15],
    [2, 0.32 * S, L.plinthH + 0.010 * S, -0.26 * S, 0.068 * S, 1.25, 0.48, 1.20],
    [3, -0.19 * S, L.plinthH + L.daisLowerH - 0.004 * S, 0.17 * S, 0.048 * S, 1.15, 0.46, 0.95],
    [4, 0.20 * S, L.plinthH + L.daisLowerH - 0.006 * S, -0.19 * S, 0.052 * S, 1.10, 0.50, 1.12]
  ];
  for (const [mi, mx, my, mz, mr, sx, sy, sz] of mossSpecs) {
    const mGeo = makeSmoothBlob(mr, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 30 + mi });
    const mMesh = makeMesh(`jizo_moss_${mi}`, mGeo, matMoss);
    mMesh.position.set(mx, my, mz);
    mMesh.rotation.y = (rand() - 0.5) * 0.6;
    animGroup.add(mMesh);
    mGeo.dispose();
  }

  // 8. Optional asymmetric mini stone toro lantern + offering tray with pebbles & mikan
  if (L.hasLanternAndOfferings) {
    const lBaseY = L.plinthH - 0.010 * S;
    const lPad = makeMesh('jizo_lantern_pad', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.045 * S, 0.16 * S, 0.012 * S, 2, 2.4)), matStoneDark);
    lPad.position.set(L.lanternX, lBaseY + 0.022 * S, L.lanternZ);
    animGroup.add(lPad);

    const lPillarGeo = makeLatheProfile([
      [0, 0],
      [0.052 * S, 0],
      [0.036 * S, 0.07 * S],
      [0.044 * S, 0.14 * S],
      [0, 0.14 * S]
    ], 14, null, 35);
    const lPillar = makeMesh('jizo_lantern_pillar', lPillarGeo, matStone);
    lPillar.position.set(L.lanternX, lBaseY + 0.038 * S, L.lanternZ);
    animGroup.add(lPillar);
    lPillarGeo.dispose();

    const lDeckY = lBaseY + 0.172 * S;
    const lDeck = makeMesh('jizo_lantern_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.036 * S, 0.15 * S, 0.010 * S, 2, 2.4)), matStoneDark);
    lDeck.position.set(L.lanternX, lDeckY + 0.018 * S, L.lanternZ);
    animGroup.add(lDeck);

    const lBoxY = lDeckY + 0.030 * S;
    const lBoxH = 0.092 * S;
    const lCore = markNamedPart(makeMesh('jizo_lantern_glow_core', makeRoundedBox(0.082 * S, lBoxH, 0.082 * S, 0.014 * S, 2, 2.4), matGlow, false));
    lCore.position.set(L.lanternX, lBoxY + lBoxH * 0.5, L.lanternZ);
    animGroup.add(lCore);

    const lPostGeo = makeRoundedBox(0.020 * S, lBoxH + 0.014 * S, 0.020 * S, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const lp = makeMesh(`jizo_lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lPostGeo, matStone);
        lp.position.set(L.lanternX + sx * 0.050 * S, lBoxY + lBoxH * 0.5, L.lanternZ + sz * 0.050 * S);
        animGroup.add(lp);
      }
    }
    lPostGeo.dispose();

    const lRoofY = lBoxY + lBoxH - 0.006 * S;
    const lRoofGeo = makeLatheProfile([
      [0, 0],
      [L.rLanternCap, 0.012 * S],
      [L.rLanternCap * 0.72, 0.048 * S],
      [0.032 * S, 0.082 * S],
      [0.024 * S, 0.106 * S],
      [0, 0.122 * S]
    ], 16, null, 36);
    const lRoof = markNamedPart(makeMesh('jizo_lantern_roof', lRoofGeo, matStoneDark));
    lRoof.position.set(L.lanternX, lRoofY, L.lanternZ);
    animGroup.add(lRoof);
    lRoofGeo.dispose();

    // Left-front carved offering stone tray + stacked river pebbles + mikan + brass coin
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.offerTrayW, 0.032 * S, L.offerTrayD, 0.010 * S, 2, 2.4));
    const trayMesh = markNamedPart(makeMesh('jizo_offering_tray', trayGeo, matStone));
    trayMesh.position.set(L.offerX, L.plinthH + 0.010 * S, L.offerZ);
    trayMesh.rotation.y = -0.14;
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayTopY = L.plinthH + 0.024 * S;
    const mikanGeo = makeSmoothBlob(0.034 * S, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 1.08, scaleY: 0.86, scaleZ: 1.06, seed: 44 });
    const mikan = markNamedPart(makeMesh('jizo_offering_mikan', mikanGeo, matMikan));
    mikan.position.set(L.offerX - 0.038 * S, trayTopY + 0.026 * S, L.offerZ + 0.014 * S);
    animGroup.add(mikan);
    mikanGeo.dispose();

    const leafGeo = makeRoundedBox(0.022 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4);
    const mikanLeaf = makeMesh('jizo_offering_mikan_leaf', leafGeo, matMoss);
    mikanLeaf.position.set(L.offerX - 0.028 * S, trayTopY + 0.055 * S, L.offerZ + 0.014 * S);
    mikanLeaf.rotation.set(0.18, 0.4, -0.25);
    animGroup.add(mikanLeaf);
    leafGeo.dispose();

    const pebbleRadii = [0.028 * S, 0.022 * S, 0.016 * S];
    let pebY = trayTopY;
    for (let pi = 0; pi < pebbleRadii.length; pi++) {
      const rPeb = pebbleRadii[pi];
      const pebGeo = makeFaceted(makeSmoothBlob(rPeb, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.18, scaleY: 0.62, scaleZ: 1.06, seed: 60 + pi }));
      const peb = makeMesh(`jizo_pebble_${pi + 1}`, bakeConvexEdgeHighlight(pebGeo), pi % 2 === 0 ? matStoneDark : matStone);
      peb.position.set(L.offerX + 0.044 * S + (pi === 1 ? -0.004 * S : 0.003 * S), pebY + rPeb * 0.56, L.offerZ - 0.012 * S);
      peb.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI, (rand() - 0.5) * 0.10);
      animGroup.add(peb);
      pebGeo.dispose();
      pebY += rPeb * 1.06;
    }

    const coinGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.005 * S, 8);
    const coin = makeMesh('jizo_offering_coin', coinGeo, matBrass);
    coin.position.set(L.offerX + 0.010 * S, trayTopY + 0.002 * S, L.offerZ + 0.044 * S);
    animGroup.add(coin);
    coinGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, topCrownY, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.offerX, L.plinthH + 0.03 * S, L.offerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_jizo_statue',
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