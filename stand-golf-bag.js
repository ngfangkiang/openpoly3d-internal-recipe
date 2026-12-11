// Asset: stand_golf_bag | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Stylized Stand Golf Bag with articulated telescoping dual kick-stand legs, 4-way padded divider,
// layered zippered pockets, hinged rear rangefinder pod, backpack harness, clubs, umbrella & towel.

export const meta = {
  id: 'stand_golf_bag',
  name: 'Stand Golf Bag',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['golf', 'sports', 'outdoor', 'bag', 'stand', 'camping_outdoor', 'recreation', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top 4-way divider cavity for extra golf clubs or long sporting tools',
    top_stack: 'Top of hinged rear rangefinder pod lid for small accessories or markers',
    slot_1: 'Side brass D-ring clip for hanging towels, rangefinders, or bag tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_emerald',
      options: ['tour_emerald', 'coastal_navy', 'sunset_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.78,
      max: 1.05,
      step: 0.03
    },
    clubSetCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 0,
      max: 7,
      step: 1
    },
    hasUmbrellaAndTowel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    standDeploy: {
      type: 'number',
      group: 'state',
      default: 0.75,
      min: 0.0,
      max: 1.0,
      step: 0.15
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Tour Pro Stand Bag',
      values: {
        colorway: 'tour_emerald',
        accentColor: '',
        bagHeight: 0.90,
        clubSetCount: 5,
        hasUmbrellaAndTowel: true,
        standDeploy: 0.75,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Par-3 Sunday Bag',
      values: {
        colorway: 'coastal_navy',
        accentColor: '',
        bagHeight: 0.78,
        clubSetCount: 0,
        hasUmbrellaAndTowel: false,
        standDeploy: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Championship Full Tour Bag',
      values: {
        colorway: 'sunset_crimson',
        accentColor: '',
        bagHeight: 1.05,
        clubSetCount: 7,
        hasUmbrellaAndTowel: true,
        standDeploy: 1.0,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Twilight Glow Range Bag',
      values: {
        colorway: 'coastal_navy',
        accentColor: '#00E5FF',
        bagHeight: 0.93,
        clubSetCount: 4,
        hasUmbrellaAndTowel: true,
        standDeploy: 0.85,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Upright Minimalist Carry Bag',
      values: {
        colorway: 'sunset_crimson',
        accentColor: '#FF9E2C',
        bagHeight: 0.87,
        clubSetCount: 3,
        hasUmbrellaAndTowel: false,
        standDeploy: 0.0,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'golf_driver_club',
    'golf_ball_sleeve',
    'golf_tee_pouch',
    'golf_putting_flag'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSubdividedSheet,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_emerald', 'coastal_navy', 'sunset_crimson'], 'tour_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagHeight = clamp(options.bagHeight, 0.78, 1.05, 0.90);
  const clubSetCount = clampInt(options.clubSetCount, 0, 7, 5);
  const hasUmbrellaAndTowel = options.hasUmbrellaAndTowel !== undefined ? Boolean(options.hasUmbrellaAndTowel) : true;
  const standDeploy = clamp(options.standDeploy, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bagHeight, clubSetCount, hasUmbrellaAndTowel, standDeploy, nightMode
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
    tour_emerald: {
      primary: '#2B6E4F',
      trim: '#F2EAD9',
      accent: '#C93B4B',
      rubber: '#2B3038',
      carbon: '#3A414A',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      glow: '#FF9E2C'
    },
    coastal_navy: {
      primary: '#264673',
      trim: '#E8EEF5',
      accent: '#3B8C5A',
      rubber: '#262C36',
      carbon: '#363E4A',
      brass: '#D9A74A',
      steel: '#C0CCD8',
      glow: '#00E5FF'
    },
    sunset_crimson: {
      primary: '#A83242',
      trim: '#FFF4E2',
      accent: '#2F5FA8',
      rubber: '#2C2E35',
      carbon: '#3D424C',
      brass: '#E0AE52',
      steel: '#B8C4D0',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_emerald;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = bagHeight / 0.90;
  const rScale = 0.90 + 0.10 * S;
  const bagH = bagHeight;
  const baseH = 0.075 * S;
  const cuffH = 0.095 * S;
  const rBagX = 0.122 * rScale;
  const rBagZ = 0.145 * rScale;
  const rTopX = 0.114 * rScale;
  const rTopZ = 0.132 * rScale;
  const bodyBotY = baseH - 0.012 * S;
  const bodyTopY = bagH - cuffH + 0.014 * S;
  const podW = 0.135 * rScale;
  const podH = 0.088 * S;
  const podD = 0.082 * rScale;
  const podY = bagH * 0.68;
  const podZ = -rBagZ - podD * 0.34;
  const podHingeY = podY + podH * 0.5;
  const podHingeZ = podZ - podD * 0.5;
  const podLidH = 0.024 * S;
  const legMountY = bagH * 0.78;
  const legMountX = rBagX * 0.58;
  const legMountZ = -rBagZ - 0.016 * rScale;
  const legPitchRad = standDeploy * 0.44;
  const legSplayRad = standDeploy * 0.24;
  const footPadH = 0.024 * S;

  const L = strictLayout({
    S, rScale, bagH, baseH, cuffH,
    rBagX, rBagZ, rTopX, rTopZ, bodyBotY, bodyTopY,
    podW, podH, podD, podY, podZ, podHingeY, podHingeZ, podLidH,
    legMountY, legMountX, legMountZ, legPitchRad, legSplayRad, footPadH,
    clubSetCount, hasUmbrellaAndTowel: hasUmbrellaAndTowel ? 1 : 0, standDeploy
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matPrimary = makeMat('mat_bag_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.35
  });
  const matTrim = makeMat('mat_bag_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.62,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.30
  });
  const matAccent = makeMat('mat_bag_accent', 'cloth_accent', {
    color: pal.accent,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.32
  });
  const matRubber = makeMat('mat_bag_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.28
  });
  const matLining = makeMat('mat_bag_lining', 'cloth_accent', {
    color: '#20242B',
    roughness: 0.90,
    metalness: 0.01
  });
  const matCarbon = makeMat('mat_bag_carbon', 'metal_hardware', {
    color: pal.carbon,
    roughness: 0.34,
    metalness: 0.44,
    hdrMetalness: 0.68,
    microTexture: true,
    microKind: 'carbon_weave',
    normalScale: 0.26
  });
  const matSteel = makeMat('mat_club_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_bag_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWoodGrip = makeMat('mat_umbrella_wood', 'wood_natural', {
    color: '#8B5A32',
    roughness: 0.70,
    metalness: 0.03
  });
  const matGlow = makeMat('mat_bag_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_golf_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2A26';
    ctx2d.beginPath();
    ctx2d.roundRect(10, 10, w - 20, h - 20, 20);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2EAD9';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.roundRect(20, 20, w - 40, h - 40, 12);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.24, h * 0.50, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2EAD9';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LINKS PRO', w * 0.60, h * 0.42, w * 0.58);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('TOUR STAND', w * 0.60, h * 0.68, w * 0.54);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_emerald;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bag_primary) matByName.mat_bag_primary.color.set(p.primary);
    if (matByName.mat_bag_trim) matByName.mat_bag_trim.color.set(p.trim);
    if (matByName.mat_bag_accent) matByName.mat_bag_accent.color.set(p.accent);
    if (matByName.mat_bag_rubber) matByName.mat_bag_rubber.color.set(p.rubber);
    if (matByName.mat_bag_carbon) matByName.mat_bag_carbon.color.set(p.carbon);
    if (matByName.mat_bag_brass) matByName.mat_bag_brass.color.set(p.brass);
    if (matByName.mat_club_steel) matByName.mat_club_steel.color.set(p.steel);
    if (matByName.mat_bag_glow) {
      matByName.mat_bag_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bag_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_bag_glow, gHex, 1.35);
    }
  });

  // 1. Primary Molded Rubber Base Cup & Stand Heel Pedal
  const baseProfile = [
    [0, 0],
    [L.rBagX * 0.94, 0],
    [L.rBagX * 1.04, L.baseH * 0.22],
    [L.rBagX * 1.06, L.baseH * 0.65],
    [L.rBagX * 1.02, L.baseH],
    [0, L.baseH]
  ];
  const baseGeo = makeLatheProfile(baseProfile, lodSeg(22, 12), [1.0, 1.0, L.rBagZ / L.rBagX]);
  const baseMesh = markNamedPart(makeMesh('bag_base_cup', baseGeo, matRubber));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const heelPedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * L.rScale, 0.026 * S, 0.052 * L.rScale, 0.008 * S, 2, 2.5));
  const heelPedal = makeMesh('bag_stand_pedal', heelPedalGeo, matCarbon);
  heelPedal.position.set(0, 0.015 * S, -L.rBagZ - 0.012 * L.rScale);
  animGroup.add(heelPedal);
  heelPedalGeo.dispose();

  // 2. Main Sculpted Tapered Bag Body (Loft Surface)
  const makeBagOval = (rx, rz, rearFlat) => {
    const pts = [];
    const n = lodSeg(20, 12);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      let px = Math.cos(a) * rx;
      let pz = Math.sin(a) * rz;
      if (pz < 0) pz *= (1.0 - rearFlat);
      pts.push([px, pz]);
    }
    return pts;
  };
  const bodyPath = [
    [0, L.bodyBotY, 0],
    [0, L.bodyBotY + (L.bodyTopY - L.bodyBotY) * 0.35, 0.004 * S],
    [0, L.bodyBotY + (L.bodyTopY - L.bodyBotY) * 0.72, 0.002 * S],
    [0, L.bodyTopY, 0]
  ];
  const bodyStations = [
    { t: 0.0, profile: makeBagOval(L.rBagX * 0.98, L.rBagZ * 0.98, 0.04) },
    { t: 0.35, profile: makeBagOval(L.rBagX * 1.03, L.rBagZ * 1.02, 0.06) },
    { t: 0.72, profile: makeBagOval(L.rBagX * 0.97, L.rBagZ * 0.96, 0.08) },
    { t: 1.0, profile: makeBagOval(L.rTopX, L.rTopZ, 0.06) }
  ];
  const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
    tubularSeg: lodSeg(14, 8),
    radialSeg: lodSeg(20, 12),
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const bodyMesh = markNamedPart(makeMesh('bag_main_body', bodyGeo, matPrimary));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Contrast leather trim bands encircling lower & upper waist
  const bandProfileBot = [
    [L.rBagX * 1.00, 0],
    [L.rBagX * 1.055, 0.006 * S],
    [L.rBagX * 1.055, 0.022 * S],
    [L.rBagX * 1.00, 0.028 * S],
    [L.rBagX * 0.98, 0.028 * S],
    [L.rBagX * 0.98, 0]
  ];
  const trimBandGeo = makeLatheProfile(bandProfileBot, lodSeg(20, 12), [1.0, 1.0, L.rBagZ / L.rBagX]);
  const lowerTrimBand = makeMesh('bag_lower_trim_band', trimBandGeo, matTrim);
  lowerTrimBand.position.set(0, L.baseH - 0.004 * S, 0);
  animGroup.add(lowerTrimBand);
  const upperTrimBand = makeMesh('bag_upper_trim_band', trimBandGeo, matTrim);
  upperTrimBand.position.set(0, L.bodyTopY - 0.032 * S, 0);
  upperTrimBand.scale.set(0.96, 1.0, 0.94);
  animGroup.add(upperTrimBand);
  trimBandGeo.dispose();

  // 3. Hollow 4-Way Padded Top Divider Cuff & Cross Dividers
  const rCuffOut = L.rTopX * 1.09;
  const rCuffIn = L.rTopX * 0.84;
  const cuffProfile = [
    [0, 0],
    [L.rTopX * 0.98, 0],
    [rCuffOut, L.cuffH * 0.25],
    [rCuffOut * 1.02, L.cuffH * 0.78],
    [(rCuffOut + rCuffIn) * 0.5, L.cuffH],
    [rCuffIn, L.cuffH * 0.88],
    [rCuffIn * 0.96, L.cuffH * 0.22],
    [0, L.cuffH * 0.22]
  ];
  const cuffGeo = makeLatheProfile(cuffProfile, lodSeg(22, 12), [1.0, 1.0, L.rTopZ / L.rTopX]);
  const cuffMesh = markNamedPart(makeMesh('bag_top_cuff', cuffGeo, matRubber));
  cuffMesh.position.set(0, L.bagH - L.cuffH, 0);
  animGroup.add(cuffMesh);
  cuffGeo.dispose();

  const innerFloorGeo = makeLatheProfile([[0, 0], [rCuffIn * 0.98, 0], [rCuffIn * 0.98, 0.014 * S], [0, 0.014 * S]], lodSeg(16, 10), [1.0, 1.0, L.rTopZ / L.rTopX]);
  const innerFloor = makeMesh('bag_cuff_lining', innerFloorGeo, matLining);
  innerFloor.position.set(0, L.bagH - L.cuffH * 0.76, 0);
  animGroup.add(innerFloor);
  innerFloorGeo.dispose();

  const divXGeo = makeRoundedBox(rCuffIn * 1.94, 0.044 * S, 0.016 * L.rScale, 0.005 * S, 1, 2.4);
  const divX = makeMesh('bag_divider_x', divXGeo, matLining);
  divX.position.set(0, L.bagH - 0.036 * S, 0);
  animGroup.add(divX);
  divXGeo.dispose();

  const divZGeo = makeRoundedBox(0.016 * L.rScale, 0.044 * S, rCuffIn * 1.94 * (L.rTopZ / L.rTopX), 0.005 * S, 1, 2.4);
  const divZ = makeMesh('bag_divider_z', divZGeo, matLining);
  divZ.position.set(0, L.bagH - 0.036 * S, 0);
  animGroup.add(divZ);
  divZGeo.dispose();

  // Twin Integrated Top Cuff Assist Handles
  for (const sgn of [-1, 1]) {
    const hPts = [
      [sgn * (rCuffOut * 0.92), L.bagH - L.cuffH * 0.70, -0.045 * L.rScale],
      [sgn * (rCuffOut + 0.024 * L.rScale), L.bagH - L.cuffH * 0.48, -0.020 * L.rScale],
      [sgn * (rCuffOut + 0.024 * L.rScale), L.bagH - L.cuffH * 0.48, 0.020 * L.rScale],
      [sgn * (rCuffOut * 0.92), L.bagH - L.cuffH * 0.70, 0.045 * L.rScale]
    ];
    const hGeo = makeTaperedTube(hPts, 0.011 * L.rScale, lodSeg(10, 6), lodSeg(8, 6), { profile: 'round' });
    const hMesh = makeMesh(`bag_cuff_handle_${sgn > 0 ? 'l' : 'r'}`, hGeo, matRubber);
    animGroup.add(hMesh);
    hGeo.dispose();
  }

  // 4. Layered Front & Side Zippered Pockets
  const ballPocketW = 0.165 * L.rScale;
  const ballPocketH = 0.245 * S;
  const ballPocketD = 0.088 * L.rScale;
  const ballPocketGeo = makeRoundedBox(ballPocketW, ballPocketH, ballPocketD, 0.022 * L.rScale, 2, smooth, 0.93);
  const ballPocket = markNamedPart(makeMesh('pocket_ball_front', ballPocketGeo, matTrim));
  ballPocket.position.set(0, L.baseH + ballPocketH * 0.52, L.rBagZ + ballPocketD * 0.28);
  animGroup.add(ballPocket);
  ballPocketGeo.dispose();

  // Curved Brass Zipper Welt & Pull on Ball Pocket
  const zipArcPts = [
    [-ballPocketW * 0.38, L.baseH + ballPocketH * 0.30, L.rBagZ + ballPocketD * 0.68],
    [-ballPocketW * 0.36, L.baseH + ballPocketH * 0.78, L.rBagZ + ballPocketD * 0.70],
    [0, L.baseH + ballPocketH * 0.88, L.rBagZ + ballPocketD * 0.71],
    [ballPocketW * 0.36, L.baseH + ballPocketH * 0.78, L.rBagZ + ballPocketD * 0.70],
    [ballPocketW * 0.38, L.baseH + ballPocketH * 0.30, L.rBagZ + ballPocketD * 0.68]
  ];
  const zipArcGeo = makeTaperedTube(zipArcPts, 0.0055 * L.rScale, lodSeg(14, 8), 6, { profile: 'round' });
  const zipArc = makeMesh('pocket_ball_zipper', zipArcGeo, matBrass);
  animGroup.add(zipArc);
  zipArcGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * L.rScale, 0.028 * S, 0.007 * L.rScale, 0.003 * S, 1, 2.4));
  const pullBall = makeMesh('pocket_ball_zip_pull', pullGeo, matBrass);
  pullBall.position.set(0, L.baseH + ballPocketH * 0.85, L.rBagZ + ballPocketD * 0.76);
  animGroup.add(pullBall);

  // Front Embroidered Crest Decal on Ball Pocket
  mountSurfaceDecal('bag_front_crest_decal', ballPocket, matCrestDecal, [ballPocketW * 0.72, ballPocketH * 0.34], {
    face: '+z',
    offsetUV: [0, -0.020 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Front Mid Tee Pocket
  const teePocketW = 0.142 * L.rScale;
  const teePocketH = 0.165 * S;
  const teePocketD = 0.064 * L.rScale;
  const teePocketGeo = makeRoundedBox(teePocketW, teePocketH, teePocketD, 0.018 * L.rScale, 2, smooth, 0.94);
  const teePocket = markNamedPart(makeMesh('pocket_tee_mid', teePocketGeo, matAccent));
  teePocket.position.set(0, L.baseH + ballPocketH + teePocketH * 0.56, L.rBagZ + teePocketD * 0.24);
  animGroup.add(teePocket);
  teePocketGeo.dispose();

  // Glowing Twilight Reflective Pip / Badge Strip on Tee Pocket
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(teePocketW * 0.58, 0.018 * S, 0.014 * L.rScale, 0.005 * S, 1, 2.4));
  const badgeMesh = makeMesh('pocket_tee_glow_badge', badgeGeo, matGlow, false);
  badgeMesh.position.set(0, L.baseH + ballPocketH + teePocketH * 0.62, L.rBagZ + teePocketD * 0.70);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  // Front Upper Vertical Spine Grab Handle
  const spineHandlePts = [
    [0, L.bagH * 0.60, L.rBagZ * 0.92],
    [0, L.bagH * 0.65, L.rBagZ + 0.048 * L.rScale],
    [0, L.bagH * 0.78, L.rBagZ + 0.044 * L.rScale],
    [0, L.bagH * 0.83, L.rTopZ * 0.94]
  ];
  const spineHandleGeo = makeTaperedTube(spineHandlePts, 0.013 * L.rScale, lodSeg(12, 8), lodSeg(8, 6), { profile: 'round' });
  const spineHandle = markNamedPart(makeMesh('bag_spine_handle', spineHandleGeo, matRubber));
  animGroup.add(spineHandle);
  spineHandleGeo.dispose();

  // Side Full-Length Apparel Pocket (-X)
  const apparelW = 0.072 * L.rScale;
  const apparelH = L.bagH * 0.54;
  const apparelD = 0.165 * L.rScale;
  const apparelGeo = makeRoundedBox(apparelW, apparelH, apparelD, 0.020 * L.rScale, 2, smooth, 0.92);
  const apparelPocket = markNamedPart(makeMesh('pocket_apparel_r', apparelGeo, matPrimary));
  apparelPocket.position.set(-(L.rBagX + apparelW * 0.22), L.baseH + apparelH * 0.54, 0.008 * L.rScale);
  animGroup.add(apparelPocket);
  apparelGeo.dispose();

  const apparelStripeGeo = makeRoundedBox(0.012 * L.rScale, apparelH * 0.80, 0.032 * L.rScale, 0.004 * S, 1, 2.4);
  const apparelStripe = makeMesh('pocket_apparel_stripe', apparelStripeGeo, matTrim);
  apparelStripe.position.set(-(L.rBagX + apparelW * 0.68), L.baseH + apparelH * 0.54, 0.012 * L.rScale);
  animGroup.add(apparelStripe);
  apparelStripeGeo.dispose();

  const pullApparel = makeMesh('pocket_apparel_zip_pull', pullGeo, matBrass);
  pullApparel.position.set(-(L.rBagX + apparelW * 0.74), L.baseH + apparelH * 0.78, 0.045 * L.rScale);
  animGroup.add(pullApparel);

  // Side Cooler / Ball-Sleeve Pocket (+X)
  const coolerW = 0.068 * L.rScale;
  const coolerH = L.bagH * 0.36;
  const coolerD = 0.145 * L.rScale;
  const coolerGeo = makeRoundedBox(coolerW, coolerH, coolerD, 0.018 * L.rScale, 2, smooth, 0.94);
  const coolerPocket = markNamedPart(makeMesh('pocket_cooler_l', coolerGeo, matPrimary));
  coolerPocket.position.set(L.rBagX + coolerW * 0.22, L.baseH + coolerH * 0.54, 0.010 * L.rScale);
  animGroup.add(coolerPocket);
  coolerGeo.dispose();

  const coolerTrimGeo = makeRoundedBox(0.012 * L.rScale, 0.024 * S, coolerD * 0.82, 0.004 * S, 1, 2.4);
  const coolerTrim = makeMesh('pocket_cooler_trim', coolerTrimGeo, matAccent);
  coolerTrim.position.set(L.rBagX + coolerW * 0.68, L.baseH + coolerH * 0.82, 0.010 * L.rScale);
  animGroup.add(coolerTrim);
  coolerTrimGeo.dispose();

  // Side Brass Accessory D-Ring (+X upper flank)
  const dRingGeo = new THREE.TorusGeometry(0.020 * L.rScale, 0.0045 * L.rScale, 8, 14);
  const dRing = markNamedPart(makeMesh('bag_towel_dring', dRingGeo, matBrass));
  dRing.rotation.y = Math.PI / 2;
  dRing.position.set(L.rBagX + 0.022 * L.rScale, L.bagH * 0.72, 0.055 * L.rScale);
  animGroup.add(dRing);
  dRingGeo.dispose();
  pullGeo.dispose();

  // 5. Rear Hinged Hard-Shell Rangefinder Pod (lid_pivot at Z <= baseCenter.z)
  const podBaseGeo = makeRecessedPanel(L.podW, L.podH, L.podD, 0.014 * L.rScale, L.podH * 0.65, 0.006 * S, { upAxis: '+y' });
  const podBase = markNamedPart(makeMesh('rangefinder_pod_base', podBaseGeo, matCarbon));
  podBase.position.set(0, L.podY, L.podZ);
  animGroup.add(podBase);
  podBaseGeo.dispose();

  // Interior Rangefinder Unit Inside Hollow Pod
  const rfUnitGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.56, L.podH * 0.42, L.podD * 0.48, 0.006 * S, 1, 2.4));
  const rfUnit = makeMesh('rangefinder_device', rfUnitGeo, matTrim);
  rfUnit.position.set(0, L.podY - L.podH * 0.08, L.podZ);
  animGroup.add(rfUnit);
  rfUnitGeo.dispose();

  const rfLensGeo = new THREE.CylinderGeometry(0.010 * L.rScale, 0.010 * L.rScale, 0.012 * S, 10);
  const rfLens = makeMesh('rangefinder_status_led', rfLensGeo, matGlow, false);
  rfLens.position.set(L.podW * 0.14, L.podY + L.podH * 0.15, L.podZ);
  animGroup.add(rfLens);
  rfLensGeo.dispose();

  const lidOpenRad = standDeploy * 0.35;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.podHingeY, L.podHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: standDeploy * 0.25
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-lidOpenRad, 0, 0] });

  const podLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 1.04, L.podLidH, L.podD * 1.04, 0.007 * S, 1, 2.5));
  const podLid = markNamedPart(makeMesh('rangefinder_pod_lid', podLidGeo, matTrim));
  podLid.position.set(0, L.podLidH * 0.5, L.podD * 0.5);
  lidOffset.add(podLid);
  podLidGeo.dispose();

  const podClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * L.rScale, 0.018 * S, 0.010 * L.rScale, 0.003 * S, 1, 2.4));
  const podClasp = makeMesh('rangefinder_pod_clasp', podClaspGeo, matBrass);
  podClasp.position.set(0, -0.004 * S, L.podD + 0.006 * L.rScale);
  lidOffset.add(podClasp);
  podClaspGeo.dispose();

  // 6. Rear Quilted Hip Pad & Dual Ergonomic Backpack Harness Straps
  const hipPadGeo = makeRoundedBox(0.165 * L.rScale, 0.215 * S, 0.036 * L.rScale, 0.014 * L.rScale, 2, 2.3);
  const hipPad = markNamedPart(makeMesh('bag_lumbar_hip_pad', hipPadGeo, matRubber));
  hipPad.position.set(0, L.bagH * 0.36, -L.rBagZ - 0.008 * L.rScale);
  animGroup.add(hipPad);
  hipPadGeo.dispose();

  const strapAnchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * L.rScale, 0.024 * S, 0.018 * L.rScale, 0.005 * S, 1, 2.4));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const strapPts = [
      [sgn * (L.rBagX * 0.44), L.bagH * 0.80, -L.rBagZ * 0.86],
      [sgn * (L.rBagX * 0.96), L.bagH * 0.66, -L.rBagZ - 0.048 * L.rScale],
      [sgn * (L.rBagX * 1.04), L.bagH * 0.44, -L.rBagZ - 0.056 * L.rScale],
      [sgn * (L.rBagX * 0.62), L.bagH * 0.24, -L.rBagZ - 0.012 * L.rScale]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.016 * L.rScale, lodSeg(14, 8), lodSeg(8, 6), {
      profile: 'strap',
      aspect: 2.4,
      normalHint: [sgn * 0.4, 0, -1]
    });
    const strapMesh = markNamedPart(makeMesh(`bag_shoulder_strap_${tag}`, strapGeo, matAccent));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const anchorTop = makeMesh(`bag_strap_buckle_top_${tag}`, strapAnchorGeo, matBrass);
    anchorTop.position.set(sgn * (L.rBagX * 0.44), L.bagH * 0.80, -L.rBagZ * 0.92);
    animGroup.add(anchorTop);

    const anchorBot = makeMesh(`bag_strap_buckle_bot_${tag}`, strapAnchorGeo, matBrass);
    anchorBot.position.set(sgn * (L.rBagX * 0.62), L.bagH * 0.24, -L.rBagZ - 0.010 * L.rScale);
    animGroup.add(anchorBot);
  }
  strapAnchorGeo.dispose();

  // 7. Articulated Dual Telescoping Carbon-Fiber Stand Legs (Zeroed Rest Pose + Floor-Locked Extension)
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legMountX * 2.35, 0.056 * S, 0.048 * L.rScale, 0.010 * S, 1, 2.5));
  const standYoke = markNamedPart(makeMesh('stand_hinge_bracket', yokeGeo, matCarbon));
  standYoke.position.set(0, L.legMountY, L.legMountZ + 0.012 * L.rScale);
  animGroup.add(standYoke);
  yokeGeo.dispose();

  const cosTilt = Math.cos(L.legPitchRad) * Math.cos(L.legSplayRad);
  const retractedLen = L.legMountY - L.footPadH * 1.15;
  const targetLen = standDeploy > 0.02
    ? (L.legMountY - L.footPadH * 0.5) / Math.max(0.55, cosTilt)
    : retractedLen;
  const upperTubeLen = retractedLen * 0.62;
  const rLegOuter = 0.0105 * L.rScale;
  const rLegInner = 0.0078 * L.rScale;

  const legOffsets = [];
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const legPivot = markNamedPart(mountPivotAtLocal(`stand_leg_${tag}_pivot`, animGroup, [sgn * L.legMountX, L.legMountY, L.legMountZ], {
      role: 'stand_leg_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [0, 32], z: sgn > 0 ? [0, 20] : [-20, 0] },
      defaultOpenRatio: standDeploy
    }));
    const legOffset = makeOffsetGroup(legPivot, `stand_leg_${tag}_offset`, {
      rot: [L.legPitchRad, 0, sgn * L.legSplayRad]
    });
    legOffsets.push(legOffset);

    // Upper outer carbon barrel
    const outerTubeGeo = makeTaperedTube([[0, 0.012 * S, 0], [0, -upperTubeLen, 0]], [rLegOuter, rLegOuter * 0.96], 6, 8, { profile: 'round' });
    const outerTube = makeMesh(`stand_leg_outer_${tag}`, outerTubeGeo, matCarbon);
    legOffset.add(outerTube);
    outerTubeGeo.dispose();

    // Machined brass locking collar
    const collarGeo = makeLatheProfile([
      [0, 0], [rLegOuter * 1.32, 0], [rLegOuter * 1.32, 0.024 * S], [0, 0.024 * S]
    ], 10);
    const collar = makeMesh(`stand_leg_collar_${tag}`, collarGeo, matBrass);
    collar.position.set(0, -upperTubeLen - 0.006 * S, 0);
    legOffset.add(collar);
    collarGeo.dispose();

    // Inner telescoping carbon rod reaching cleanly to floor pad
    const innerTubeGeo = makeTaperedTube([[0, -upperTubeLen + 0.02 * S, 0], [0, -targetLen, 0]], [rLegInner, rLegInner * 0.92], 6, 8, { profile: 'round' });
    const innerTube = makeMesh(`stand_leg_inner_${tag}`, innerTubeGeo, matSteel);
    legOffset.add(innerTube);
    innerTubeGeo.dispose();

    // Molded anti-slip rubber foot pad
    const footPadGeo = makeRoundedBox(0.032 * L.rScale, L.footPadH, 0.038 * L.rScale, 0.007 * S, 1, 2.4);
    const footPad = makeMesh(`stand_leg_foot_${tag}`, footPadGeo, matRubber);
    footPad.position.set(0, -targetLen, 0);
    footPad.rotation.set(-L.legPitchRad, 0, -sgn * L.legSplayRad);
    legOffset.add(footPad);
    footPadGeo.dispose();

    // Actuator linkage rod from base heel pedal to leg collar
    const collarWorldY = L.legMountY - upperTubeLen * cosTilt;
    const collarWorldX = sgn * (L.legMountX + upperTubeLen * Math.sin(L.legSplayRad));
    const collarWorldZ = L.legMountZ - upperTubeLen * Math.sin(L.legPitchRad) * Math.cos(L.legSplayRad);
    makeStrutBetween(
      `stand_actuator_rod_${tag}`,
      [sgn * 0.028 * L.rScale, 0.020 * S, -L.rBagZ - 0.014 * L.rScale],
      [collarWorldX, collarWorldY, collarWorldZ],
      0.0042 * L.rScale,
      matSteel,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 8. Golf Clubs Seated in 4-Way Top Divider (0..7 via clubSetCount)
  const CLUB_LAYOUTS = [
    { kind: 'driver', x: -0.042, z: -0.048, len: 0.34, tiltX: -0.09, tiltZ: 0.08, yaw: 0.35 },
    { kind: 'wood',   x: 0.040,  z: -0.044, len: 0.29, tiltX: -0.08, tiltZ: -0.07, yaw: -0.30 },
    { kind: 'iron',   x: -0.048, z: 0.022,  len: 0.25, tiltX: 0.05,  tiltZ: 0.10, yaw: 0.55 },
    { kind: 'iron',   x: 0.002,  z: 0.032,  len: 0.22, tiltX: 0.07,  tiltZ: 0.01, yaw: 0.12 },
    { kind: 'putter', x: 0.046,  z: 0.044,  len: 0.18, tiltX: 0.09,  tiltZ: -0.09, yaw: -0.45 },
    { kind: 'hybrid', x: 0.000,  z: -0.054, len: 0.27, tiltX: -0.10, tiltZ: 0.00, yaw: 0.05 },
    { kind: 'iron',   x: -0.036, z: 0.056,  len: 0.20, tiltX: 0.10,  tiltZ: 0.07, yaw: 0.40 }
  ];

  const ironBladePts = [
    [-0.006 * L.rScale, 0],
    [0.058 * L.rScale, -0.006 * S],
    [0.064 * L.rScale, 0.028 * S],
    [0.012 * L.rScale, 0.038 * S],
    [-0.006 * L.rScale, 0.020 * S]
  ];
  const ironHeadGeo = clubSetCount > 0
    ? bakeConvexEdgeHighlight(makeBeveledExtrude(ironBladePts, 0.014 * L.rScale, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }))
    : null;

  for (let i = 0; i < clubSetCount; i++) {
    const spec = CLUB_LAYOUTS[i];
    const clubGroup = K.makeGroup(`golf_club_${i + 1}`);
    clubGroup.position.set(spec.x * L.rScale, L.bagH - L.cuffH * 0.65, spec.z * L.rScale);
    clubGroup.rotation.set(spec.tiltX, spec.yaw, spec.tiltZ);
    animGroup.add(clubGroup);

    const shaftLen = spec.len * S;
    const rShaft = 0.0052 * L.rScale;
    const shaftMat = (spec.kind === 'driver' || spec.kind === 'wood' || spec.kind === 'hybrid') ? matCarbon : matSteel;
    const shaftGeo = makeTaperedTube([[0, -0.04 * S, 0], [0, shaftLen, 0]], [rShaft * 1.15, rShaft * 0.85], 4, 7, { profile: 'round' });
    clubGroup.add(makeMesh(`golf_club_shaft_${i + 1}`, shaftGeo, shaftMat));
    shaftGeo.dispose();

    const ferruleGeo = makeLatheProfile([[0, 0], [rShaft * 1.45, 0], [rShaft * 1.35, 0.018 * S], [0, 0.018 * S]], 8);
    const ferrule = makeMesh(`golf_club_ferrule_${i + 1}`, ferruleGeo, matRubber);
    ferrule.position.set(0, shaftLen - 0.012 * S, 0);
    clubGroup.add(ferrule);
    ferruleGeo.dispose();

    if (spec.kind === 'driver' || spec.kind === 'wood' || spec.kind === 'hybrid') {
      const headScale = spec.kind === 'driver' ? 1.0 : (spec.kind === 'wood' ? 0.82 : 0.70);
      const headGeo = makeSmoothBlob(0.042 * L.rScale * headScale, {
        wSeg: 12, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 1.35, scaleY: 0.74, scaleZ: 1.12, seed: 11 + i
      });
      const headMat = spec.kind === 'driver' ? matAccent : (spec.kind === 'wood' ? matTrim : matCarbon);
      const headMesh = makeMesh(`golf_club_head_${i + 1}`, headGeo, headMat);
      headMesh.position.set(0.028 * L.rScale * headScale, shaftLen + 0.014 * S, 0.008 * L.rScale);
      clubGroup.add(headMesh);
      headGeo.dispose();
    } else if (spec.kind === 'putter') {
      const putterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * L.rScale, 0.022 * S, 0.024 * L.rScale, 0.005 * S, 1, 2.5));
      const putterMesh = makeMesh(`golf_club_head_${i + 1}`, putterGeo, matBrass);
      putterMesh.position.set(0.028 * L.rScale, shaftLen + 0.006 * S, 0);
      clubGroup.add(putterMesh);
      putterGeo.dispose();
    } else if (ironHeadGeo) {
      const ironMesh = makeMesh(`golf_club_head_${i + 1}`, ironHeadGeo, matSteel);
      ironMesh.position.set(0, shaftLen - 0.006 * S, 0);
      clubGroup.add(ironMesh);
    }
  }
  if (ironHeadGeo) ironHeadGeo.dispose();

  // 9. Optional Side Golf Umbrella & Draped Microfiber Towel
  if (hasUmbrellaAndTowel) {
    const umbX = L.rBagX + 0.046 * L.rScale;
    const umbZ = -0.042 * L.rScale;
    const umbProfile = [
      [0, 0],
      [0.006 * L.rScale, 0.04 * S],
      [0.022 * L.rScale, 0.14 * S],
      [0.028 * L.rScale, 0.42 * S],
      [0.024 * L.rScale, 0.62 * S],
      [0.010 * L.rScale, 0.67 * S],
      [0, 0.67 * S]
    ];
    const umbGeo = makeLatheProfile(umbProfile, lodSeg(12, 8));
    const umbMesh = markNamedPart(makeMesh('side_golf_umbrella', umbGeo, matAccent));
    umbMesh.position.set(umbX, L.baseH + 0.02 * S, umbZ);
    animGroup.add(umbMesh);
    umbGeo.dispose();

    const umbHandleGeo = makeRoundedBox(0.024 * L.rScale, 0.095 * S, 0.024 * L.rScale, 0.008 * S, 1, 2.3);
    const umbHandle = makeMesh('side_umbrella_handle', umbHandleGeo, matWoodGrip);
    umbHandle.position.set(umbX, L.baseH + 0.725 * S, umbZ);
    animGroup.add(umbHandle);
    umbHandleGeo.dispose();

    const umbLoopGeo = new THREE.TorusGeometry(0.028 * L.rScale, 0.005 * L.rScale, 6, 12);
    const umbLoop = makeMesh('side_umbrella_loop', umbLoopGeo, matTrim);
    umbLoop.rotation.x = Math.PI / 2;
    umbLoop.position.set(umbX - 0.006 * L.rScale, L.bagH * 0.56, umbZ);
    animGroup.add(umbLoop);
    umbLoopGeo.dispose();

    const towelGeo = makeSubdividedSheet(0.092 * L.rScale, 0.235 * S, 0.008 * L.rScale, {
      segX: 6,
      segY: 8,
      topWidthRatio: 0.42,
      bottomWidthRatio: 1.05,
      curveZ: 0.014 * L.rScale,
      pleatAmp: 0.008 * L.rScale,
      pleatCount: 3,
      centered: false
    });
    const towelMesh = markNamedPart(makeMesh('side_golf_towel', towelGeo, matTrim));
    towelMesh.position.set(L.rBagX + 0.044 * L.rScale, L.bagH * 0.70, 0.055 * L.rScale);
    towelMesh.rotation.y = Math.PI * 0.48;
    animGroup.add(towelMesh);
    towelGeo.dispose();
  }

  // 10. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bagH - 0.05 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.podLidH, L.podD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBagX + 0.036 * L.rScale, L.bagH * 0.72, 0.055 * L.rScale], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([baseMesh, bodyMesh, cuffMesh, ballPocket], {
    name: 'col_golf_bag_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  if (standDeploy > 0.05) {
    addAutoCollider(legOffsets, {
      name: 'col_golf_bag_stand',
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