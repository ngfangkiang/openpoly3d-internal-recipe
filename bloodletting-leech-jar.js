// Asset: bloodletting_leech_jar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Victorian apothecary bloodletting leech jar with hinged perforated brass lid,
// vivarium brine pool, sculpted medicinal leeches, and optional counter tray.

export const meta = {
  id: 'bloodletting_leech_jar',
  name: 'Bloodletting Leech Jar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'apothecary_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'apothecary', 'leech', 'jar', 'victorian', 'alchemy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside jar cavity above the brine pool for specimen or alchemy pickups',
    top_stack: 'Top finial crown of the closed perforated brass lid'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'victorian_brass',
      options: ['victorian_brass', 'plague_iron', 'royal_porcelain']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.05
    },
    specimenKit: {
      type: 'select',
      group: 'structure',
      default: 'full_apothecary',
      options: ['full_apothecary', 'jar_only', 'empty_vessel']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Victorian Apothecary Jar',
      values: { colorway: 'victorian_brass', accentColor: '', jarHeight: 0.62, specimenKit: 'full_apothecary', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Plague Vessel',
      values: { colorway: 'plague_iron', accentColor: '', jarHeight: 0.48, specimenKit: 'empty_vessel', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Royal Specimen Jar',
      values: { colorway: 'royal_porcelain', accentColor: '', jarHeight: 0.78, specimenKit: 'full_apothecary', openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nocturnal Apothecary Jar',
      values: { colorway: 'plague_iron', accentColor: '#FF3B6B', jarHeight: 0.64, specimenKit: 'jar_only', openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Countertop Leech Urn',
      values: { colorway: 'royal_porcelain', accentColor: '#FF9E2C', jarHeight: 0.72, specimenKit: 'jar_only', openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'plague_doctor_satchel',
    'apothecary_mortar_pestle',
    'brass_bloodletting_lancet_case',
    'hanging_herb_drying_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['victorian_brass', 'plague_iron', 'royal_porcelain'], 'victorian_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarHeight = clamp(options.jarHeight, 0.48, 0.78, 0.62);
  const specimenKit = pick(options.specimenKit, ['full_apothecary', 'jar_only', 'empty_vessel'], 'full_apothecary');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarHeight, specimenKit, openAmount, nightMode, scale: scaleVal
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
    victorian_brass: {
      wood: '#5E3B24',
      metal: '#D4A24C',
      iron: '#3A414A',
      glass: '#A8D8C8',
      brine: '#254D42',
      leech: '#2C2228',
      leechStripe: '#8C323B',
      stone: '#6B7278',
      cork: '#B08558',
      gem: '#D92B4B'
    },
    plague_iron: {
      wood: '#3E2E26',
      metal: '#7E8996',
      iron: '#282E36',
      glass: '#9AB8C2',
      brine: '#1F3B3A',
      leech: '#1E2422',
      leechStripe: '#6E2A38',
      stone: '#58606A',
      cork: '#96724E',
      gem: '#00E5FF'
    },
    royal_porcelain: {
      wood: '#7A4E2D',
      metal: '#E2B454',
      iron: '#453830',
      glass: '#C4E4F2',
      brine: '#2C5852',
      leech: '#33242E',
      leechStripe: '#B8424A',
      stone: '#7E848C',
      cork: '#BC9264',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.victorian_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const hasBrineAndLeeches = specimenKit !== 'empty_vessel';
  const hasTray = specimenKit === 'full_apothecary';

  const S = scaleVal;
  const footH = 0.028 * S;
  const plinthH = 0.044 * S;
  const jarH = jarHeight * S;
  const rBelly = clamp(jarHeight * 0.29, 0.145, 0.22, 0.18) * S;
  const rFoot = rBelly * 0.74;
  const rNeck = rBelly * 0.58;
  const rPlinth = rFoot * 1.24;
  const jarBaseY = footH + plinthH;
  const bellyY = jarBaseY + jarH * 0.44;
  const neckY = jarBaseY + jarH * 0.84;
  const neckTopY = jarBaseY + jarH;
  const lidH = 0.115 * S;
  const finialH = 0.056 * S;
  const trayH = 0.036 * S;
  const trayW = rPlinth * 2.0 + 0.24 * S;
  const trayD = rPlinth * 2.0 + 0.08 * S;
  const rPhial = 0.044 * S;
  const phialX = -(rPlinth + rPhial + 0.032 * S);
  const phialZ = 0.032 * S;
  const jarOffsetX = hasTray ? 0.068 * S : 0;

  const L = strictLayout({
    S, footH, plinthH, jarH, rBelly, rFoot, rNeck, rPlinth,
    jarBaseY, bellyY, neckY, neckTopY, lidH, finialH,
    trayH, trayW, trayD, rPhial, phialX, phialZ, jarOffsetX
  });

  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_iron_dark', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer'
  });
  const matBrine = makeMat('mat_brine_liquid', 'primary_surface', {
    color: pal.brine,
    roughness: 0.14,
    metalness: 0.08
  });
  const matLeech = makeMat('mat_leech_skin', 'organic_skin', {
    color: pal.leech,
    roughness: 0.38,
    metalness: 0.04,
    microTexture: true,
    microKind: 'scales'
  });
  const matLeechStripe = makeMat('mat_leech_stripe', 'secondary_trim', {
    color: pal.leechStripe,
    roughness: 0.42,
    metalness: 0.04
  });
  const matStone = makeMat('mat_pebble_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02
  });
  const matCork = makeMat('mat_cork_stopper', 'wood_natural', {
    color: pal.cork,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matSealGem = makeMat('mat_seal_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.victorian_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.metal);
    if (matByName.mat_iron_dark) matByName.mat_iron_dark.color.set(p.iron);
    if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
    if (matByName.mat_brine_liquid) matByName.mat_brine_liquid.color.set(p.brine);
    if (matByName.mat_leech_skin) matByName.mat_leech_skin.color.set(p.leech);
    if (matByName.mat_leech_stripe) matByName.mat_leech_stripe.color.set(p.leechStripe);
    if (matByName.mat_pebble_stone) matByName.mat_pebble_stone.color.set(p.stone);
    if (matByName.mat_cork_stopper) matByName.mat_cork_stopper.color.set(p.cork);
    if (matByName.mat_seal_gem) {
      matByName.mat_seal_gem.color.set(gHex);
      setDayEmissive(matByName.mat_seal_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_seal_gem, gHex, 1.35);
    }
  });

  const radialSeg = lodSeg(24, 14);
  const footGeo = new THREE.SphereGeometry(L.footH * 0.62, 10, 8);

  if (hasTray) {
    const trayGeo = makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.014 * S, 2, 2.35, 0.96);
    const trayMesh = markNamedPart(makeMesh('apothecary_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.010 * S, 0.036 * S, 0.008 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const ft = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
        ft.position.set(sx * (L.trayW * 0.5 - 0.042 * S), L.footH * 0.55, sz * (L.trayD * 0.5 - 0.042 * S));
        animGroup.add(ft);

        const cnr = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
        cnr.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.012 * S));
        animGroup.add(cnr);
      }
    }
    cornerGeo.dispose();
  } else {
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const ft = makeMesh(`plinth_foot_${i + 1}`, footGeo, matBrass);
      ft.position.set(Math.cos(ang) * L.rPlinth * 0.78, L.footH * 0.55, Math.sin(ang) * L.rPlinth * 0.78);
      animGroup.add(ft);
    }
  }
  footGeo.dispose();

  const plinthProfile = [
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.25],
    [L.rPlinth * 0.94, L.plinthH * 0.65],
    [L.rFoot * 1.06, L.plinthH],
    [0, L.plinthH]
  ];
  const plinthGeo = makeLatheProfile(plinthProfile, radialSeg, null, 28);
  const plinthMesh = markNamedPart(makeMesh('jar_plinth', plinthGeo, matWood));
  plinthMesh.position.set(L.jarOffsetX, L.footH, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthRimGeo = new THREE.TorusGeometry(L.rPlinth * 0.96, 0.0085 * S, 8, radialSeg);
  const plinthRim = makeMesh('jar_plinth_brass_rim', plinthRimGeo, matBrass);
  plinthRim.rotation.x = Math.PI / 2;
  plinthRim.position.set(L.jarOffsetX, L.footH + L.plinthH * 0.38, 0);
  animGroup.add(plinthRim);
  plinthRimGeo.dispose();

  const evalJarRadius = (u) => {
    if (u <= 0.14) return L.rFoot + (L.rBelly * 0.92 - L.rFoot) * (u / 0.14);
    if (u <= 0.48) return L.rBelly * (0.92 + 0.08 * Math.sin(((u - 0.14) / 0.34) * Math.PI * 0.5));
    if (u <= 0.80) {
      const k = (u - 0.48) / 0.32;
      return L.rBelly - (L.rBelly - L.rNeck * 0.94) * (k * k * (3 - 2 * k));
    }
    const k = (u - 0.80) / 0.20;
    return L.rNeck * (0.94 + 0.10 * k);
  };

  const jarProfile = [[0, 0]];
  const profileSteps = 18;
  for (let i = 0; i <= profileSteps; i++) {
    const u = i / profileSteps;
    jarProfile.push([evalJarRadius(u), u * L.jarH]);
  }
  jarProfile.push([L.rNeck * 0.90, L.jarH]);
  jarProfile.push([0, L.jarH * 0.97]);

  const glassGeo = makeLatheProfile(jarProfile, radialSeg, null, 40);
  const glassMesh = markNamedPart(makeMesh('leech_jar_glass', glassGeo, matGlass, false));
  glassMesh.position.set(L.jarOffsetX, L.jarBaseY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  if (hasBrineAndLeeches) {
    const brineH = L.jarH * 0.44;
    const brineProfile = [[0, 0.014 * S]];
    for (let i = 0; i <= 10; i++) {
      const u = (i / 10) * 0.44;
      const rIn = Math.max(0.02 * S, evalJarRadius(u) - 0.016 * S);
      brineProfile.push([rIn, Math.max(0.014 * S, u * L.jarH)]);
    }
    brineProfile.push([0, brineH - 0.004 * S]);
    const brineGeo = makeLatheProfile(brineProfile, radialSeg, null, 35);
    const brineMesh = markNamedPart(makeMesh('jar_brine_pool', brineGeo, matBrine, false));
    brineMesh.position.set(L.jarOffsetX, L.jarBaseY, 0);
    animGroup.add(brineMesh);
    brineGeo.dispose();

    const rMeniscus = evalJarRadius(0.44) - 0.018 * S;
    const meniscusGeo = new THREE.TorusGeometry(rMeniscus * 0.96, 0.006 * S, 8, radialSeg);
    const meniscus = makeMesh('jar_brine_meniscus', meniscusGeo, matBrine, false);
    meniscus.rotation.x = Math.PI / 2;
    meniscus.position.set(L.jarOffsetX, L.jarBaseY + brineH, 0);
    animGroup.add(meniscus);
    meniscusGeo.dispose();

    const stoneSpecs = [
      { id: 1, x: -0.022 * S, y: brineH + 0.004 * S, z: -0.012 * S, r: 0.052 * S, sx: 1.25, sy: 0.72, sz: 1.05, seed: 11 },
      { id: 2, x: 0.036 * S, y: brineH - 0.004 * S, z: 0.024 * S, r: 0.036 * S, sx: 1.15, sy: 0.65, sz: 0.92, seed: 23 },
      { id: 3, x: -0.044 * S, y: brineH - 0.006 * S, z: 0.030 * S, r: 0.028 * S, sx: 1.1, sy: 0.62, sz: 1.0, seed: 37 }
    ];
    for (const st of stoneSpecs) {
      const pGeo = makeSmoothBlob(st.r, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.8, scaleX: st.sx, scaleY: st.sy, scaleZ: st.sz, seed: st.seed });
      const pMesh = makeMesh(`jar_river_stone_${st.id}`, pGeo, matStone, false);
      pMesh.position.set(L.jarOffsetX + st.x, L.jarBaseY + st.y, st.z);
      animGroup.add(pMesh);
      pGeo.dispose();
    }

    const rWallMid = evalJarRadius(0.60) - 0.024 * S;
    const leechCurves = [
      {
        id: 1,
        pts: [
          [-0.048 * S, brineH + 0.010 * S, -0.018 * S],
          [-0.026 * S, brineH + 0.046 * S, 0.004 * S],
          [0.008 * S, brineH + 0.052 * S, 0.018 * S],
          [0.034 * S, brineH + 0.026 * S, 0.026 * S]
        ],
        radii: [0.008 * S, 0.017 * S, 0.016 * S, 0.007 * S]
      },
      {
        id: 2,
        pts: [
          [rWallMid * 0.72, brineH + 0.005 * S, rWallMid * 0.42],
          [rWallMid * 0.78, brineH + 0.055 * S, rWallMid * 0.20],
          [rWallMid * 0.68, brineH + 0.115 * S, -rWallMid * 0.06],
          [rWallMid * 0.56, brineH + 0.155 * S, -rWallMid * 0.18]
        ],
        radii: [0.007 * S, 0.015 * S, 0.014 * S, 0.006 * S]
      },
      {
        id: 3,
        pts: [
          [-rWallMid * 0.66, brineH + 0.008 * S, rWallMid * 0.46],
          [-rWallMid * 0.74, brineH + 0.068 * S, rWallMid * 0.28],
          [-rWallMid * 0.64, brineH + 0.128 * S, rWallMid * 0.04],
          [-rWallMid * 0.48, brineH + 0.168 * S, -rWallMid * 0.10]
        ],
        radii: [0.007 * S, 0.015 * S, 0.013 * S, 0.006 * S]
      },
      {
        id: 4,
        pts: [
          [-0.025 * S, brineH + 0.006 * S, -rWallMid * 0.68],
          [0.012 * S, brineH + 0.062 * S, -rWallMid * 0.72],
          [0.032 * S, brineH + 0.118 * S, -rWallMid * 0.56],
          [0.014 * S, brineH + 0.165 * S, -rWallMid * 0.42]
        ],
        radii: [0.007 * S, 0.014 * S, 0.013 * S, 0.006 * S]
      }
    ];

    for (const lc of leechCurves) {
      const worldPts = lc.pts.map(([x, y, z]) => [L.jarOffsetX + x, L.jarBaseY + y, z]);
      const bodyGeo = makeTaperedTube(worldPts, lc.radii, 14, 8, { profile: 'round', capEnds: true });
      const bodyMesh = makeMesh(`medicinal_leech_${lc.id}`, bodyGeo, matLeech, false);
      animGroup.add(bodyMesh);
      bodyGeo.dispose();

      const midPt = worldPts[1];
      const bandGeo = new THREE.SphereGeometry(lc.radii[1] * 0.92, 8, 6);
      const bandMesh = makeMesh(`leech_band_${lc.id}`, bandGeo, matLeechStripe, false);
      bandMesh.position.set(midPt[0], midPt[1] + 0.004 * S, midPt[2]);
      bandMesh.scale.set(1.06, 0.65, 1.06);
      animGroup.add(bandMesh);
      bandGeo.dispose();
    }
  }

  const girdleGeo = new THREE.TorusGeometry(L.rFoot * 1.03, 0.013 * S, 8, radialSeg);
  const girdle = makeMesh('jar_lower_girdle', girdleGeo, matBrass);
  girdle.rotation.x = Math.PI / 2;
  girdle.position.set(L.jarOffsetX, L.jarBaseY + 0.016 * S, 0);
  animGroup.add(girdle);
  girdleGeo.dispose();

  const collarProfile = [
    [L.rNeck * 0.96, -0.024 * S],
    [L.rNeck * 1.12, -0.022 * S],
    [L.rNeck * 1.16, 0],
    [L.rNeck * 1.12, 0.024 * S],
    [L.rNeck * 0.94, 0.024 * S],
    [L.rNeck * 0.92, -0.024 * S]
  ];
  const collarGeo = makeLatheProfile(collarProfile, radialSeg, null, 28);
  const collarMesh = markNamedPart(makeMesh('jar_neck_collar', collarGeo, matBrass));
  collarMesh.position.set(L.jarOffsetX, L.neckTopY - 0.022 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  const strapAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  for (let i = 0; i < strapAngles.length; i++) {
    const ang = strapAngles[i];
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const strapPts = [];
    for (let k = 0; k <= 8; k++) {
      const u = 0.03 + (k / 8) * 0.91;
      const rOut = evalJarRadius(u) + 0.010 * S;
      strapPts.push([L.jarOffsetX + ca * rOut, L.jarBaseY + u * L.jarH, sa * rOut]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.0095 * S, 12, 6, { profile: 'strap', aspect: 0.55, capEnds: true });
    const strapMesh = makeMesh(`jar_cage_strap_${i + 1}`, strapGeo, matBrass);
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const rBot = evalJarRadius(0.06) + 0.014 * S;
    const rvBot = makeMesh(`jar_strap_rivet_bot_${i + 1}`, rivetGeo, matIron);
    rvBot.position.set(L.jarOffsetX + ca * rBot, L.jarBaseY + 0.06 * L.jarH, sa * rBot);
    animGroup.add(rvBot);

    const rTop = evalJarRadius(0.92) + 0.015 * S;
    const rvTop = makeMesh(`jar_strap_rivet_top_${i + 1}`, rivetGeo, matIron);
    rvTop.position.set(L.jarOffsetX + ca * rTop, L.jarBaseY + 0.92 * L.jarH, sa * rTop);
    animGroup.add(rvTop);
  }
  rivetGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, 0.056 * S, 0.008 * S, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(0.038 * S, 0.0085 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const boss = makeMesh(`jar_handle_boss_${tag}`, bossGeo, matBrass);
    boss.position.set(L.jarOffsetX + sx * (L.rBelly + 0.006 * S), L.bellyY, 0);
    animGroup.add(boss);

    const ring = makeMesh(`jar_handle_ring_${tag}`, ringGeo, matIron);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(L.jarOffsetX + sx * (L.rBelly + 0.022 * S), L.bellyY - 0.022 * S, 0);
    animGroup.add(ring);
  }
  bossGeo.dispose();
  ringGeo.dispose();

  const plaqueW = L.rBelly * 1.05;
  const plaqueH = L.jarH * 0.24;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.007 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('jar_label_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(L.jarOffsetX, L.bellyY - 0.012 * S, L.rBelly + 0.012 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_apothecary_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE2C6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A2E1B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#9C3B3B';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#2B1B12';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LEECHES', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = '#7A262A';
    ctx2d.font = 'italic 16px Georgia, serif';
    ctx2d.fillText('HIRUDO MEDICINALIS', w * 0.5, h * 0.72, w - 48);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('jar_front_label', plaqueMesh, matLabelDecal, [plaqueW * 0.88, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.028 * S], [0.032 * S, 0.028 * S], [0.024 * S, -0.032 * S], [0, -0.048 * S], [-0.024 * S, -0.032 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const latchMesh = markNamedPart(makeMesh('jar_front_latch', latchGeo, matBrass));
  latchMesh.position.set(L.jarOffsetX, L.neckTopY - 0.032 * S, L.rNeck * 1.12);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const sealGem = makeMesh('jar_seal_gem', sealGemGeo, matSealGem, false);
  sealGem.position.set(L.jarOffsetX, L.neckTopY - 0.030 * S, L.rNeck * 1.12 + 0.018 * S);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const hingeKnuckle = makeMesh('jar_rear_hinge_knuckle', hingeKnuckleGeo, matIron);
  hingeKnuckle.position.set(L.jarOffsetX, L.neckTopY - 0.004 * S, -(L.rNeck * 1.12));
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.jarOffsetX, L.neckTopY, -L.rNeck * 1.08], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidCenterZ = L.rNeck * 1.08;
  const lidProfile = [
    [0, 0.004 * S],
    [L.rNeck * 0.90, 0.004 * S],
    [L.rNeck * 0.90, -0.010 * S],
    [L.rNeck * 1.14, -0.004 * S],
    [L.rNeck * 1.16, 0.014 * S],
    [L.rNeck * 1.04, L.lidH * 0.36],
    [L.rNeck * 0.78, L.lidH * 0.72],
    [L.rNeck * 0.36, L.lidH * 0.96],
    [0, L.lidH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, radialSeg, null, 32);
  const lidMesh = markNamedPart(makeMesh('jar_perforated_lid', lidGeo, matBrass));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ventRingGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 8);
  const ventCount = 6;
  const rVentOrbit = L.rNeck * 0.64;
  for (let i = 0; i < ventCount; i++) {
    const ang = (i / ventCount) * Math.PI * 2;
    const vx = Math.cos(ang) * rVentOrbit;
    const vz = lidCenterZ + Math.sin(ang) * rVentOrbit;
    const vent = makeMesh(`lid_breath_vent_${i + 1}`, ventRingGeo, matIron);
    vent.position.set(vx, L.lidH * 0.74, vz);
    vent.rotation.set(Math.sin(ang) * 0.45, 0, -Math.cos(ang) * 0.45);
    lidOffset.add(vent);
  }
  ventRingGeo.dispose();

  const finialProfile = [
    [0, 0],
    [0.022 * S, 0],
    [0.014 * S, L.finialH * 0.30],
    [0.024 * S, L.finialH * 0.62],
    [0.015 * S, L.finialH * 0.88],
    [0, L.finialH]
  ];
  const finialGeo = makeLatheProfile(finialProfile, 14, null, 28);
  const finialMesh = markNamedPart(makeMesh('lid_acorn_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.lidH - 0.006 * S, lidCenterZ);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const hasp = makeMesh('lid_front_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.014 * S, lidCenterZ + L.rNeck * 1.14);
  lidOffset.add(hasp);
  haspGeo.dispose();

  if (hasTray) {
    const phialBaseY = L.footH + L.trayH - 0.004 * S;
    const phialH = 0.135 * S;
    const phialProfile = [
      [0, 0],
      [L.rPhial * 0.86, 0],
      [L.rPhial, phialH * 0.34],
      [L.rPhial * 0.92, phialH * 0.62],
      [L.rPhial * 0.46, phialH * 0.82],
      [L.rPhial * 0.56, phialH],
      [0, phialH]
    ];
    const phialGlassGeo = makeLatheProfile(phialProfile, 16, null, 34);
    const phialGlass = markNamedPart(makeMesh('tonic_phial_glass', phialGlassGeo, matGlass, false));
    phialGlass.position.set(L.phialX, phialBaseY, L.phialZ);
    animGroup.add(phialGlass);
    phialGlassGeo.dispose();

    const tonicProfile = [
      [0, 0.008 * S],
      [L.rPhial * 0.72, 0.008 * S],
      [L.rPhial * 0.82, phialH * 0.34],
      [L.rPhial * 0.74, phialH * 0.56],
      [0, phialH * 0.56]
    ];
    const tonicGeo = makeLatheProfile(tonicProfile, 14, null, 30);
    const tonicMesh = makeMesh('tonic_phial_liquid', tonicGeo, matSealGem, false);
    tonicMesh.position.set(L.phialX, phialBaseY, L.phialZ);
    animGroup.add(tonicMesh);
    tonicGeo.dispose();

    const corkProfile = [
      [0, 0],
      [L.rPhial * 0.36, 0],
      [L.rPhial * 0.48, 0.028 * S],
      [0, 0.028 * S]
    ];
    const corkGeo = makeLatheProfile(corkProfile, 12, null, 24);
    const corkMesh = makeMesh('tonic_phial_cork', corkGeo, matCork);
    corkMesh.position.set(L.phialX, phialBaseY + phialH - 0.006 * S, L.phialZ);
    animGroup.add(corkMesh);
    corkGeo.dispose();

    for (const sgn of [-1, 1]) {
      const fPts = [
        [L.phialX - 0.010 * S, phialBaseY + 0.008 * S, -0.095 * S],
        [L.phialX + sgn * 0.012 * S, phialBaseY + 0.010 * S, -0.048 * S],
        [L.phialX + sgn * 0.005 * S, phialBaseY + 0.008 * S, -0.008 * S]
      ];
      const fGeo = makeTaperedTube(fPts, [0.0045 * S, 0.0055 * S, 0.003 * S], 10, 6, { profile: 'strap', aspect: 0.5, capEnds: true });
      const fMesh = makeMesh(`apothecary_forceps_${sgn > 0 ? 'l' : 'r'}`, fGeo, matBrass);
      animGroup.add(fMesh);
      fGeo.dispose();
    }
  }

  addSocket('interior_socket', animGroup, [L.jarOffsetX, L.bellyY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.finialH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_leech_jar_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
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