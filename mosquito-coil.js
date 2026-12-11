// Asset: mosquito_coil | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized camping mosquito coil burner with hinged filigree lid, glowing ember, smoke wisp, and vintage matchbox.

export const meta = {
  id: 'mosquito_coil',
  name: 'Mosquito Coil Burner',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'mosquito_coil', 'incense', 'burner', 'summer', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of coil burner cavity above the spiral coil for status VFX or small inserts',
    top_stack: 'Top center of the closed ventilated safety lid for stacking light camp items',
    slot_1: 'Glowing ember tip anchor for dynamic smoke or spark particle emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_citronella',
      options: ['classic_citronella', 'bamboo_ceramic', 'camp_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilTurns: {
      type: 'number',
      group: 'proportion',
      default: 3.5,
      min: 2.5,
      max: 4.5,
      step: 0.5
    },
    hasMatchbox: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Citronella Burner',
      values: {
        colorway: 'classic_citronella',
        accentColor: '',
        coilTurns: 3.5,
        hasMatchbox: true,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Closed Compact Tin',
      values: {
        colorway: 'camp_enamel',
        accentColor: '',
        coilTurns: 2.5,
        hasMatchbox: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Veranda Ceramic',
      values: {
        colorway: 'bamboo_ceramic',
        accentColor: '',
        coilTurns: 4.5,
        hasMatchbox: true,
        openAmount: 0.9,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Night Camp Ember',
      values: {
        colorway: 'classic_citronella',
        accentColor: '#FF6A1A',
        coilTurns: 4.0,
        hasMatchbox: true,
        openAmount: 0.75,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Half-Open Porcelain Dish',
      values: {
        colorway: 'bamboo_ceramic',
        accentColor: '#FFB02E',
        coilTurns: 3.0,
        hasMatchbox: false,
        openAmount: 0.45,
        nightMode: false,
        scale: 1.1
      }
    }
  },
  relatedAssets: [
    'brass_camp_lantern',
    'foldable_camp_stool',
    'enamel_camp_mug',
    'bamboo_veranda_mat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_citronella', 'bamboo_ceramic', 'camp_enamel'], 'classic_citronella');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilTurns = clamp(options.coilTurns, 2.5, 4.5, 3.5);
  const hasMatchbox = options.hasMatchbox !== undefined ? Boolean(options.hasMatchbox) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilTurns, hasMatchbox, openAmount, nightMode, scale: scaleVal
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
    classic_citronella: {
      dish: '#2F5E4E',
      trim: '#D4A24C',
      coil: '#2E6F40',
      ember: '#FF6E1A',
      ash: '#B7BDC4',
      boxSleeve: '#D99B38',
      matchTip: '#C93B4B',
      wood: '#C89E6B'
    },
    bamboo_ceramic: {
      dish: '#E6DAC4',
      trim: '#A8763E',
      coil: '#3D7A4E',
      ember: '#FF7D24',
      ash: '#C2C7CC',
      boxSleeve: '#3B6E5C',
      matchTip: '#B8333E',
      wood: '#B98E5B'
    },
    camp_enamel: {
      dish: '#324B6E',
      trim: '#B8C4D0',
      coil: '#4A4358',
      ember: '#FF5A1F',
      ash: '#AEB5BD',
      boxSleeve: '#C94E3B',
      matchTip: '#E69A28',
      wood: '#C59A67'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_citronella;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const turnFactor = (coilTurns - 3.5) * 0.016;
  const rDishOuter = (0.175 + turnFactor) * S;
  const rDishInner = rDishOuter - 0.016 * S;
  const rDishBase = rDishOuter * 0.80;
  const footH = 0.022 * S;
  const dishH = 0.064 * S;
  const rimY = footH + dishH;
  const dishFloorY = footH + 0.018 * S;
  const coilY = dishFloorY + 0.032 * S;
  const rCoilStart = 0.017 * S;
  const rCoilEnd = rDishInner - 0.024 * S;
  const lidDomeH = 0.056 * S;
  const rLidCap = rDishOuter * 0.28;
  const mbW = 0.078 * S;
  const mbH = 0.026 * S;
  const mbD = 0.118 * S;

  const L = strictLayout({
    S, rDishOuter, rDishInner, rDishBase, footH, dishH, rimY, dishFloorY,
    coilY, rCoilStart, rCoilEnd, lidDomeH, rLidCap, mbW, mbH, mbD,
    coilTurns, hasMatchbox
  });

  const matDish = makeMat('mat_coil_dish', 'primary_surface', {
    color: pal.dish,
    roughness: 0.38,
    metalness: 0.10,
    clearcoat: 0.35,
    clearcoatRoughness: 0.25,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_coil_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCoil = makeMat('mat_coil_incense', 'stone_mineral', {
    color: pal.coil,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    aoMode: 'warm'
  });
  const matAsh = makeMat('mat_coil_ash', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.92,
    metalness: 0.0
  });
  const matEmber = makeMat('mat_coil_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.32,
    metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 2.15 : 0.65,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });
  const matSmoke = makeMat('mat_coil_smoke', 'glass_clear', {
    color: '#F2F0EC',
    roughness: 0.90,
    metalness: 0.0,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    renderOrder: 12,
    vfxVertexFade: true
  });
  const matBoxSleeve = makeMat('mat_matchbox_sleeve', 'secondary_trim', {
    color: pal.boxSleeve,
    roughness: 0.80,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_match_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matMatchTip = makeMat('mat_match_tip', 'cloth_accent', {
    color: pal.matchTip,
    roughness: 0.50,
    metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_citronella;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_coil_dish) matByName.mat_coil_dish.color.set(p.dish);
    if (matByName.mat_coil_trim) matByName.mat_coil_trim.color.set(p.trim);
    if (matByName.mat_coil_incense) matByName.mat_coil_incense.color.set(p.coil);
    if (matByName.mat_coil_ash) matByName.mat_coil_ash.color.set(p.ash);
    if (matByName.mat_matchbox_sleeve) matByName.mat_matchbox_sleeve.color.set(p.boxSleeve);
    if (matByName.mat_match_wood) matByName.mat_match_wood.color.set(p.wood);
    if (matByName.mat_match_tip) matByName.mat_match_tip.color.set(p.matchTip);
    if (matByName.mat_coil_ember) {
      matByName.mat_coil_ember.color.set(eHex);
      setDayEmissive(matByName.mat_coil_ember, eHex, 0.65);
      setNightEmissive(matByName.mat_coil_ember, eHex, 2.15);
    }
  });

  const dishGroup = makeGroup('coil_dish_assembly');
  animGroup.add(dishGroup);

  const dishProfile = [
    [0, L.footH],
    [L.rDishBase * 0.86, L.footH],
    [L.rDishBase, L.footH + 0.008 * S],
    [L.rDishOuter * 0.96, L.footH + L.dishH * 0.48],
    [L.rDishOuter, L.rimY - 0.012 * S],
    [L.rDishOuter + 0.009 * S, L.rimY - 0.004 * S],
    [L.rDishOuter + 0.003 * S, L.rimY],
    [L.rDishInner, L.rimY],
    [L.rDishInner - 0.004 * S, L.rimY - 0.012 * S],
    [L.rDishInner * 0.90, L.dishFloorY + 0.010 * S],
    [L.rDishInner * 0.72, L.dishFloorY],
    [0, L.dishFloorY]
  ];
  const dishGeo = makeLatheProfile(dishProfile, 36, null, 38);
  const dishMesh = markNamedPart(makeMesh('coil_dish_body', dishGeo, matDish));
  dishGroup.add(dishMesh);
  dishGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rDishOuter * 0.975, 0.0065 * S, 8, 36);
  const rimBand = makeMesh('dish_waist_band', rimBandGeo, matTrim);
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, L.footH + L.dishH * 0.52, 0);
  dishGroup.add(rimBand);
  rimBandGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.020 * S, 0.008 * S],
    [0.017 * S, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 14, null, 45);
  const footAngles = [Math.PI * 0.18, Math.PI * 0.82, Math.PI * 1.50];
  for (let i = 0; i < footAngles.length; i++) {
    const a = footAngles[i];
    const foot = makeMesh(`dish_foot_${i + 1}`, footGeo, matTrim);
    foot.position.set(Math.cos(a) * L.rDishBase * 0.78, 0, Math.sin(a) * L.rDishBase * 0.78);
    dishGroup.add(foot);
  }
  footGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.026 * S, 0.005 * S, 2, 2.4));
  const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 18);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ear = makeMesh(`dish_ear_${tag}`, earGeo, matTrim);
    ear.position.set(sx * (L.rDishOuter - 0.002 * S), L.footH + L.dishH * 0.58, 0);
    dishGroup.add(ear);

    const ring = makeMesh(`dish_handle_ring_${tag}`, ringGeo, matTrim);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.18;
    ring.position.set(sx * (L.rDishOuter + 0.016 * S), L.footH + L.dishH * 0.42, 0);
    dishGroup.add(ring);
  }
  earGeo.dispose();
  ringGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.018 * S, 0.004 * S, 2, 2.4));
  const frontCatch = markNamedPart(makeMesh('dish_front_catch', catchGeo, matTrim));
  frontCatch.position.set(0, L.rimY - 0.016 * S, L.rDishOuter + 0.006 * S);
  dishGroup.add(frontCatch);
  catchGeo.dispose();

  const standBaseGeo = makeLatheProfile([
    [0, L.dishFloorY - 0.005 * S],
    [0.034 * S, L.dishFloorY - 0.005 * S],
    [0.032 * S, L.dishFloorY + 0.005 * S],
    [0.016 * S, L.dishFloorY + 0.011 * S],
    [0, L.dishFloorY + 0.011 * S]
  ], 18, null, 40);
  const standBase = markNamedPart(makeMesh('coil_stand_base', standBaseGeo, matTrim));
  dishGroup.add(standBase);
  standBaseGeo.dispose();

  const spireH = (L.coilY - L.dishFloorY) + 0.018 * S;
  const spirePts = [
    [-0.014 * S, 0],
    [0.014 * S, 0],
    [0.006 * S, spireH * 0.65],
    [0, spireH],
    [-0.006 * S, spireH * 0.65]
  ];
  const spireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spirePts, 0.007 * S, 0.002 * S, {
    axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const standSpire = markNamedPart(makeMesh('coil_stand_spire', spireGeo, matTrim));
  standSpire.position.set(0, L.dishFloorY + 0.004 * S, 0);
  dishGroup.add(standSpire);
  spireGeo.dispose();

  const coilCenterGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.009 * S, 12);
  const coilCenter = makeMesh('coil_center_eye', coilCenterGeo, matCoil);
  coilCenter.position.set(0, L.coilY, 0);
  dishGroup.add(coilCenter);
  coilCenterGeo.dispose();

  const totalAngle = L.coilTurns * Math.PI * 2;
  const spiralSamples = Math.max(64, Math.round(L.coilTurns * 26));
  const spiralPts = [];
  const spiralRadii = [];
  const startTheta = 0.35;
  const spiralPitch = (L.rCoilEnd - L.rCoilStart) / L.coilTurns;
  const rCoilTube = Math.min(0.0082 * S, spiralPitch * 0.29);

  for (let i = 0; i <= spiralSamples; i++) {
    const u = i / spiralSamples;
    const theta = startTheta + u * totalAngle;
    const rad = L.rCoilStart + (L.rCoilEnd - L.rCoilStart) * u;
    const camberY = Math.sin(u * Math.PI) * 0.0025 * S;
    spiralPts.push([Math.cos(theta) * rad, L.coilY + camberY, Math.sin(theta) * rad]);
    const tipTaper = u > 0.94 ? (1.0 - (u - 0.94) * 2.5) : 1.0;
    spiralRadii.push(rCoilTube * Math.max(0.78, tipTaper));
  }

  const coilGeo = makeTaperedTube(spiralPts, spiralRadii, spiralSamples, 6, {
    profile: 'rect',
    aspect: 0.56,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const coilMesh = markNamedPart(makeMesh('mosquito_coil_spiral', coilGeo, matCoil));
  dishGroup.add(coilMesh);
  coilGeo.dispose();

  const tipPt = spiralPts[spiralPts.length - 1];
  const prevPt = spiralPts[spiralPts.length - 2];
  const dxTip = tipPt[0] - prevPt[0];
  const dzTip = tipPt[2] - prevPt[2];
  const tipLen = Math.hypot(dxTip, dzTip) || 1;
  const tx = dxTip / tipLen;
  const tz = dzTip / tipLen;

  const emberPos = [tipPt[0] + tx * 0.006 * S, tipPt[1], tipPt[2] + tz * 0.006 * S];
  const emberPts = [
    [tipPt[0] - tx * 0.003 * S, tipPt[1], tipPt[2] - tz * 0.003 * S],
    emberPos,
    [emberPos[0] + tx * 0.008 * S, emberPos[1] - 0.001 * S, emberPos[2] + tz * 0.008 * S]
  ];
  const emberGeo = makeTaperedTube(emberPts, [rCoilTube * 0.84, rCoilTube * 0.88, rCoilTube * 0.68], 8, 8, {
    profile: 'round',
    capEnds: true
  });
  const emberMesh = markNamedPart(makeMesh('coil_ember_tip', emberGeo, matEmber, false));
  dishGroup.add(emberMesh);
  emberGeo.dispose();

  const ashStart = emberPts[2];
  const ashPts = [
    [ashStart[0] - tx * 0.002 * S, ashStart[1], ashStart[2] - tz * 0.002 * S],
    [ashStart[0] + tx * 0.009 * S, ashStart[1] - 0.003 * S, ashStart[2] + tz * 0.009 * S],
    [ashStart[0] + tx * 0.017 * S, ashStart[1] - 0.009 * S, ashStart[2] + tz * 0.017 * S]
  ];
  const ashStubGeo = makeTaperedTube(ashPts, [rCoilTube * 0.66, rCoilTube * 0.56, rCoilTube * 0.36], 8, 6, {
    profile: 'round',
    capEnds: true
  });
  const ashStubMesh = makeMesh('coil_ash_stub', ashStubGeo, matAsh);
  dishGroup.add(ashStubMesh);
  ashStubGeo.dispose();

  const ashFlakeGeo = makeSmoothBlob(0.016 * S, {
    wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.4, scaleX: 1.4, scaleY: 0.28, scaleZ: 0.9, seed: 11
  });
  for (let i = 0; i < 3; i++) {
    const a = startTheta + totalAngle - 0.45 - i * 0.65;
    const rad = L.rCoilEnd * (0.72 + i * 0.09);
    const flake = makeMesh(`dish_ash_flake_${i + 1}`, ashFlakeGeo, matAsh);
    flake.position.set(Math.cos(a) * rad, L.dishFloorY + 0.002 * S, Math.sin(a) * rad);
    flake.rotation.y = rand() * Math.PI;
    dishGroup.add(flake);
  }
  ashFlakeGeo.dispose();

  const smokePts = [
    [emberPos[0], emberPos[1] + 0.001 * S, emberPos[2]],
    [emberPos[0] + 0.010 * S, emberPos[1] + 0.036 * S, emberPos[2] - 0.008 * S],
    [emberPos[0] - 0.012 * S, emberPos[1] + 0.076 * S, emberPos[2] + 0.010 * S],
    [emberPos[0] + 0.014 * S, emberPos[1] + 0.118 * S, emberPos[2] - 0.006 * S],
    [emberPos[0] + 0.004 * S, emberPos[1] + 0.155 * S, emberPos[2] + 0.008 * S]
  ];
  const smokeGeo = makeTaperedTube(
    smokePts,
    [0.0032 * S, 0.0065 * S, 0.011 * S, 0.015 * S, 0.004 * S],
    22,
    8,
    { profile: 'round', capEnds: true, vfxFadeEnds: true }
  );
  const smokePlume = markNamedPart(makeMesh('coil_smoke_plume', smokeGeo, matSmoke, false));
  smokePlume.userData.allowFloat = true;
  dishGroup.add(smokePlume);
  smokeGeo.dispose();

  const smokeWispGeo = new THREE.TorusGeometry(0.015 * S, 0.0038 * S, 6, 14);
  for (let i = 0; i < 2; i++) {
    const wisp = makeMesh(`coil_smoke_ring_${i + 1}`, smokeWispGeo, matSmoke, false);
    wisp.position.set(
      emberPos[0] + (i === 0 ? -0.006 : 0.012) * S,
      emberPos[1] + (0.095 + i * 0.048) * S,
      emberPos[2] + (i === 0 ? 0.008 : -0.005) * S
    );
    wisp.rotation.set(Math.PI * 0.44 + i * 0.12, i * 0.5, 0.18 * (i === 0 ? 1 : -1));
    wisp.scale.setScalar(1.0 + i * 0.28);
    wisp.userData.allowFloat = true;
    dishGroup.add(wisp);
  }
  smokeWispGeo.dispose();

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.022 * S, 0.022 * S, 0.005 * S, 2, 2.4));
  const hingeBase = makeMesh('lid_hinge_base', hingeBaseGeo, matTrim);
  hingeBase.position.set(0, L.rimY - 0.006 * S, -L.rDishOuter - 0.004 * S);
  dishGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.056 * S, 10);
  const hingePin = makeMesh('lid_hinge_pin', hingePinGeo, matTrim);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.rimY, -L.rDishOuter);
  dishGroup.add(hingePin);
  hingePinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.rDishOuter], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.75, 0, 0] });

  const lidCenterZ = L.rDishOuter;
  const lidRimGeo = new THREE.TorusGeometry(L.rDishOuter - 0.002 * S, 0.010 * S, 10, 36);
  const lidRim = markNamedPart(makeMesh('lid_outer_rim', lidRimGeo, matTrim));
  lidRim.rotation.x = Math.PI * 0.5;
  lidRim.position.set(0, 0.006 * S, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const lidMidRingGeo = new THREE.TorusGeometry(L.rDishOuter * 0.58, 0.0055 * S, 8, 30);
  const lidMidRing = makeMesh('lid_mid_ring', lidMidRingGeo, matTrim);
  lidMidRing.rotation.x = Math.PI * 0.5;
  lidMidRing.position.set(0, L.lidDomeH * 0.66, lidCenterZ);
  lidOffset.add(lidMidRing);
  lidMidRingGeo.dispose();

  const spokeCount = 6;
  for (let i = 0; i < spokeCount; i++) {
    const a = (i / spokeCount) * Math.PI * 2 + Math.PI / 6;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const r0 = L.rLidCap * 0.84;
    const r1 = L.rDishOuter * 0.58;
    const r2 = L.rDishOuter - 0.003 * S;
    const spokePts = [
      [ca * r0, L.lidDomeH * 0.90, lidCenterZ + sa * r0],
      [ca * r1, L.lidDomeH * 0.68, lidCenterZ + sa * r1],
      [ca * r2, 0.007 * S, lidCenterZ + sa * r2]
    ];
    const spokeGeo = makeTaperedTube(spokePts, [0.006 * S, 0.0065 * S, 0.007 * S], 10, 6, {
      profile: 'd_trim',
      normalHint: [0, 1, 0],
      capEnds: true
    });
    const spoke = makeMesh(`lid_vent_spoke_${i + 1}`, spokeGeo, matTrim);
    lidOffset.add(spoke);
    spokeGeo.dispose();
  }

  const lidCapGeo = makeLatheProfile([
    [0, L.lidDomeH - 0.010 * S],
    [L.rLidCap, L.lidDomeH - 0.008 * S],
    [L.rLidCap + 0.005 * S, L.lidDomeH - 0.002 * S],
    [L.rLidCap * 0.92, L.lidDomeH + 0.006 * S],
    [0, L.lidDomeH + 0.008 * S]
  ], 24, null, 38);
  const lidCap = markNamedPart(makeMesh('lid_center_medallion', lidCapGeo, matDish));
  lidCap.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, L.lidDomeH + 0.004 * S],
    [0.011 * S, L.lidDomeH + 0.004 * S],
    [0.008 * S, L.lidDomeH + 0.013 * S],
    [0.016 * S, L.lidDomeH + 0.022 * S],
    [0.012 * S, L.lidDomeH + 0.030 * S],
    [0, L.lidDomeH + 0.032 * S]
  ], 16, null, 40);
  const lidKnob = markNamedPart(makeMesh('lid_top_knob', knobGeo, matTrim));
  lidKnob.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidKnob);
  knobGeo.dispose();

  const matLidEmblem = makeCanvasDecal('mat_lid_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#244A3D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F5E4B8';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    for (let i = 0; i <= 54; i++) {
      const t = i / 54;
      const ang = t * Math.PI * 4.5;
      const rr = (0.06 + t * 0.28) * w;
      const px = cx + Math.cos(ang) * rr;
      const py = cy + Math.sin(ang) * rr;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.22
  });
  mountSurfaceDecal('lid_medallion_decal', lidCap, matLidEmblem, [L.rLidCap * 1.65, L.rLidCap * 1.65], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.022 * S, 0.004 * S, 2, 2.4));
  const lidLatch = makeMesh('lid_front_latch', latchGeo, matTrim);
  lidLatch.position.set(0, -0.002 * S, lidCenterZ + L.rDishOuter + 0.006 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  if (L.hasMatchbox) {
    const rMatchbox = Math.hypot(L.mbW * 0.5, L.mbD * 0.5);
    const clusterDist = L.rDishOuter + 0.012 * S + rMatchbox + 0.028 * S;
    const matchboxGroup = makeGroup('camp_matchbox_group');
    matchboxGroup.position.set(clusterDist * 0.84, 0, clusterDist * 0.54);
    matchboxGroup.rotation.y = -0.44;
    animGroup.add(matchboxGroup);

    const sleeveGeo = makeRoundedBox(L.mbW, L.mbH, L.mbD, 0.004 * S, 2, 2.5);
    const sleeveMesh = markNamedPart(makeMesh('matchbox_sleeve', sleeveGeo, matBoxSleeve));
    sleeveMesh.position.set(0, L.mbH * 0.5, 0);
    matchboxGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const trayGeo = makeRecessedPanel(
      L.mbW * 0.88,
      L.mbH * 0.82,
      L.mbD * 0.72,
      0.005 * S,
      L.mbH * 0.55,
      0.002 * S,
      { upAxis: '+y' }
    );
    const trayMesh = markNamedPart(makeMesh('matchbox_inner_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.mbH * 0.44, L.mbD * 0.34);
    matchboxGroup.add(trayMesh);
    trayGeo.dispose();

    const stickGeo = makeRoundedBox(0.0055 * S, 0.0055 * S, 0.068 * S, 0.0014 * S, 1, 2.4);
    const headGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
    const stickOffsets = [-0.016 * S, 0, 0.015 * S];
    for (let i = 0; i < stickOffsets.length; i++) {
      const sx = stickOffsets[i];
      const stick = makeMesh(`match_stick_${i + 1}`, stickGeo, matWood);
      stick.position.set(sx, L.mbH * 0.54, L.mbD * 0.36 + (i === 1 ? 0.006 * S : 0));
      stick.rotation.y = (i - 1) * 0.08;
      matchboxGroup.add(stick);

      const head = makeMesh(`match_head_${i + 1}`, headGeo, matMatchTip);
      head.position.set(sx + Math.sin((i - 1) * 0.08) * 0.034 * S, L.mbH * 0.54, L.mbD * 0.36 + (i === 1 ? 0.006 * S : 0) + 0.034 * S);
      head.scale.set(1.0, 0.9, 1.35);
      matchboxGroup.add(head);
    }
    stickGeo.dispose();
    headGeo.dispose();

    const matMatchLabel = makeCanvasDecal('mat_matchbox_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2F5E4E';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.36, 26, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#2F5E4E';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CAMP COIL', w * 0.5, h * 0.72, w - 36);
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText('CITRONELLA', w * 0.5, h * 0.87, w - 36);
    }, {
      width: 256,
      height: 192,
      roughness: 0.72,
      metalness: 0.04
    });
    mountSurfaceDecal('matchbox_top_label', sleeveMesh, matMatchLabel, [L.mbW * 0.84, L.mbD * 0.82], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: matchboxGroup
    });

    addAutoCollider(matchboxGroup, {
      name: 'col_camp_matchbox',
      type: 'box',
      parentNode: matchboxGroup,
      layer: 'prop'
    });
  }

  addSocket('interior_socket', animGroup, [0, L.coilY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.032 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [emberPos[0], emberPos[1] + 0.008 * S, emberPos[2]], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(dishGroup, {
    name: 'col_mosquito_coil_dish',
    type: 'box',
    parentNode: dishGroup,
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