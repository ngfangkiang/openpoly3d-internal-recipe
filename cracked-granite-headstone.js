// Asset: cracked_granite_headstone | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Sculpted Gothic arched granite tombstone with fractured crown, recessed carved epitaph, moss pads, and optional wrought-iron fence & lantern.

export const meta = {
  id: 'cracked_granite_headstone',
  name: 'Cracked Granite Headstone',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_lantern', 'customizable_colorway', 'equippable_sockets'],
  sceneTags: ['graveyard', 'headstone', 'tombstone', 'granite', 'gothic', 'cemetery', 'ruin', 'stone'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front plinth offering ledge for candles, bouquets, or small props',
    top_stack: 'Crown apex of the headstone for perched creatures or spectral status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_granite',
      options: ['weathered_granite', 'obsidian_crypt', 'mossy_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slabHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    crackSeverity: {
      type: 'select',
      group: 'structure',
      default: 'fractured',
      options: ['weathered', 'fractured', 'split']
    },
    hasIronFenceAndLantern: {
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
      label: 'Weathered Granite Headstone',
      values: {
        colorway: 'weathered_granite',
        accentColor: '',
        slabHeight: 1.15,
        crackSeverity: 'fractured',
        hasIronFenceAndLantern: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Small Mossy Marker',
      values: {
        colorway: 'mossy_sandstone',
        accentColor: '',
        slabHeight: 0.85,
        crackSeverity: 'weathered',
        hasIronFenceAndLantern: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Split Monument',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '',
        slabHeight: 1.45,
        crackSeverity: 'split',
        hasIronFenceAndLantern: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Moonlit Crypt Vigil',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '#00E5FF',
        slabHeight: 1.20,
        crackSeverity: 'fractured',
        hasIronFenceAndLantern: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Bare Split Monument',
      values: {
        colorway: 'weathered_granite',
        accentColor: '#FF9E2C',
        slabHeight: 1.30,
        crackSeverity: 'split',
        hasIronFenceAndLantern: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wrought_iron_cemetery_gate',
    'gothic_stone_mausoleum',
    'weathered_gargoyle_plinth',
    'cemetery_iron_lamp_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile, makeGroup,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, makeFoliageAlphaTexture, makeGroundFoliageClump,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_granite', 'obsidian_crypt', 'mossy_sandstone'], 'weathered_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slabHeight = clamp(options.slabHeight, 0.85, 1.45, 1.15);
  const crackSeverity = pick(options.crackSeverity, ['weathered', 'fractured', 'split'], 'fractured');
  const hasIronFenceAndLantern = options.hasIronFenceAndLantern !== undefined ? Boolean(options.hasIronFenceAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, slabHeight, crackSeverity, hasIronFenceAndLantern, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    weathered_granite: {
      granite: '#7B838F', graniteDark: '#575E69', crack: '#2A2E36',
      soil: '#5A4A3A', moss: '#4E7D4A', iron: '#363C45', wax: '#F0E4CC', glow: '#FF9E2C'
    },
    obsidian_crypt: {
      granite: '#4F5663', graniteDark: '#363C47', crack: '#1D2128',
      soil: '#463E3A', moss: '#5E7C66', iron: '#2B3038', wax: '#E2DDD5', glow: '#00E5FF'
    },
    mossy_sandstone: {
      granite: '#9C9482', graniteDark: '#787161', crack: '#3D372E',
      soil: '#634E38', moss: '#468244', iron: '#4B453C', wax: '#F6EBD4', glow: '#FF8C42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const moundH = 0.11 * S;
  const plinthLowerH = 0.12 * S;
  const plinthUpperH = 0.11 * S;
  const plinthBaseY = moundH * 0.62;
  const plinthUpperY = plinthBaseY + plinthLowerH;
  const slabBaseY = plinthUpperY + plinthUpperH - 0.016 * S;
  const slabH = slabHeight * S;
  const slabW = 0.68 * S;
  const slabD = 0.17 * S;

  const L = strictLayout({
    S,
    smoothness: clamp(roleProfile.smoothness, 2.25, 2.55, 2.4),
    moundW: 1.32 * S,
    moundH,
    moundD: 1.04 * S,
    plinthLowerW: 1.04 * S,
    plinthLowerH,
    plinthLowerD: 0.76 * S,
    plinthUpperW: 0.84 * S,
    plinthUpperH,
    plinthUpperD: 0.44 * S,
    plinthBaseY,
    plinthUpperY,
    plinthTopY: plinthUpperY + plinthUpperH,
    slabBaseY,
    slabW,
    slabH,
    slabD,
    isFractured: crackSeverity === 'fractured' || crackSeverity === 'split',
    isSplit: crackSeverity === 'split'
  });

  const matGranite = makeMat('mat_headstone_granite', 'stone_mineral', {
    color: pal.granite, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matGraniteDark = makeMat('mat_headstone_trim', 'stone_mineral', {
    color: pal.graniteDark, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
  });
  const matCrack = makeMat('mat_headstone_crack', 'stone_mineral', {
    color: pal.crack, roughness: 0.92, metalness: 0.0
  });
  const matSoil = makeMat('mat_grave_soil', 'primary_surface', {
    color: pal.soil, roughness: 0.90, metalness: 0.0
  });
  const matMoss = makeMat('mat_grave_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.84, metalness: 0.02
  });
  const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#A8D8EE', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_vigil_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const grassTex = makeFoliageAlphaTexture('grass_tuft', {
    size: 128, seed: 19, baseColor: '#365834', tipColor: pal.moss
  });
  const matGrass = makeMat('mat_grave_grass', 'primary_surface', {
    color: '#FFFFFF', map: grassTex, alphaTest: 0.35, roughness: 0.82, metalness: 0.0,
    side: THREE.DoubleSide, aoBottom: 0.48
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_headstone_granite) matByName.mat_headstone_granite.color.set(p.granite);
    if (matByName.mat_headstone_trim) matByName.mat_headstone_trim.color.set(p.graniteDark);
    if (matByName.mat_headstone_crack) matByName.mat_headstone_crack.color.set(p.crack);
    if (matByName.mat_grave_soil) matByName.mat_grave_soil.color.set(p.soil);
    if (matByName.mat_grave_moss) matByName.mat_grave_moss.color.set(p.moss);
    if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_vigil_glow) {
      matByName.mat_vigil_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vigil_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_vigil_glow, gHex, 1.55);
    }
  });

  const moundGeo = makeRoundedBox(L.moundW, L.moundH, L.moundD, 0.045 * S, 2, 2.35, 0.92);
  const moundMesh = markNamedPart(makeMesh('headstone_earth_mound', moundGeo, matSoil));
  moundMesh.position.set(0, L.moundH * 0.5, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const plinthLowerGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthLowerW, L.plinthLowerH, L.plinthLowerD, 0.024 * S, 2, L.smoothness, 0.96)
  );
  const plinthLower = markNamedPart(makeMesh('headstone_plinth_lower', plinthLowerGeo, matGraniteDark));
  plinthLower.position.set(0, L.plinthBaseY + L.plinthLowerH * 0.5, -0.02 * S);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperD, 0.020 * S, 2, L.smoothness, 0.94)
  );
  const plinthUpper = markNamedPart(makeMesh('headstone_plinth_upper', plinthUpperGeo, matGranite));
  plinthUpper.position.set(0, L.plinthUpperY + L.plinthUpperH * 0.5, -0.06 * S);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const slabGroup = markNamedPart(makeGroup('headstone_slab_group'));
  slabGroup.position.set(0, L.slabBaseY, -0.06 * S);
  slabGroup.rotation.set(-0.022, 0.015, L.isSplit ? 0.052 : 0.032);
  animGroup.add(slabGroup);

  const hw = L.slabW * 0.5;
  const shoulderY = L.slabH * 0.66;
  const archTopY = L.slabH;
  const slabPts = [
    [-hw, 0],
    [hw, 0],
    [hw * 0.96, shoulderY * 0.55],
    [hw * 0.92, shoulderY]
  ];
  if (L.isFractured) {
    slabPts.push([hw * 0.82, shoulderY + L.slabH * 0.09]);
    slabPts.push([hw * 0.50, shoulderY + L.slabH * 0.13]);
    slabPts.push([hw * 0.34, shoulderY + L.slabH * 0.24]);
    slabPts.push([hw * 0.14, archTopY * 0.96]);
  } else {
    slabPts.push([hw * 0.78, shoulderY + L.slabH * 0.16]);
    slabPts.push([hw * 0.44, shoulderY + L.slabH * 0.28]);
  }
  slabPts.push([0, archTopY]);
  slabPts.push([-hw * 0.44, shoulderY + L.slabH * 0.28]);
  slabPts.push([-hw * 0.78, shoulderY + L.slabH * 0.16]);
  slabPts.push([-hw * 0.92, shoulderY]);
  slabPts.push([-hw * 0.96, shoulderY * 0.55]);

  const slabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slabPts, L.slabD, 0.018 * S, {
    axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.12
  }));
  const slabMesh = markNamedPart(makeMesh('headstone_slab_main', slabGeo, matGranite));
  slabGroup.add(slabMesh);
  slabGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, shoulderY * 0.92, L.slabD + 0.024 * S, 0.014 * S, 2, L.smoothness));
  for (const sgn of [-1, 1]) {
    const pil = makeMesh(`headstone_pilaster_${sgn > 0 ? 'l' : 'r'}`, pilasterGeo, matGraniteDark);
    pil.position.set(sgn * (hw * 0.92), shoulderY * 0.46, 0);
    slabGroup.add(pil);
  }
  pilasterGeo.dispose();

  const recessW = L.slabW * 0.68;
  const recessH = L.slabH * 0.46;
  const recessD = 0.036 * S;
  const recessGeo = makeRecessedPanel(recessW, recessH, recessD, 0.032 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const recessMesh = markNamedPart(makeMesh('headstone_recess_frame', recessGeo, matGraniteDark));
  recessMesh.position.set(0, L.slabH * 0.40, L.slabD * 0.5 + 0.006 * S);
  slabGroup.add(recessMesh);
  recessGeo.dispose();

  const epitaphMat = makeCanvasDecal('mat_headstone_epitaph', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.graniteDark;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.crack;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(36, 36, w - 72, h - 72);

    ctx2d.fillStyle = pal.crack;
    ctx2d.fillRect(w * 0.5 - 10, 62, 20, 96);
    ctx2d.fillRect(w * 0.5 - 40, 88, 80, 18);

    ctx2d.fillStyle = '#23272F';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.fillText('R.I.P.', w * 0.5, 224, w - 110);
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.fillText('MDCCCLXXXIV', w * 0.5, 286, w - 110);

    ctx2d.strokeStyle = '#2B303A';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(96, 336);
    ctx2d.lineTo(w - 96, 336);
    ctx2d.moveTo(126, 376);
    ctx2d.lineTo(w - 126, 376);
    ctx2d.moveTo(156, 416);
    ctx2d.lineTo(w - 156, 416);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#181B20';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.78, 22);
    ctx2d.lineTo(w * 0.62, 170);
    ctx2d.lineTo(w * 0.48, 250);
    ctx2d.lineTo(w * 0.56, 365);
    ctx2d.lineTo(w * 0.38, 488);
    ctx2d.stroke();
  }, { width: 512, height: 512, roughness: 0.88, metalness: 0.02 });
  mountSurfaceDecal('headstone_epitaph_decal', recessMesh, epitaphMat, [recessW * 0.84, recessH * 0.84], {
    face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: slabGroup
  });

  const backRecessGeo = makeRecessedPanel(recessW * 0.86, recessH * 0.82, 0.028 * S, 0.028 * S, 0.014 * S, 0.007 * S, { upAxis: '-z' });
  const backRecess = markNamedPart(makeMesh('headstone_back_panel', backRecessGeo, matGraniteDark));
  backRecess.position.set(0, L.slabH * 0.42, -(L.slabD * 0.5 + 0.004 * S));
  slabGroup.add(backRecess);
  backRecessGeo.dispose();

  const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.065 * S, 0], [0, 0.085 * S], [0.065 * S, 0], [0, -0.085 * S]],
    0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rosette = markNamedPart(makeMesh('headstone_crown_medallion', rosetteGeo, matGraniteDark));
  rosette.position.set(-0.02 * S, L.slabH * 0.78, L.slabD * 0.5 + 0.008 * S);
  slabGroup.add(rosette);
  rosetteGeo.dispose();

  const runeCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const runeCore = makeMesh('headstone_crown_gem', runeCoreGeo, matGlow, false);
  runeCore.position.set(-0.02 * S, L.slabH * 0.78, L.slabD * 0.5 + 0.024 * S);
  slabGroup.add(runeCore);
  runeCoreGeo.dispose();

  const crackDepthZ = L.slabD * 0.5 + 0.006 * S;
  const crackRadius = (L.isSplit ? 0.014 : L.isFractured ? 0.011 : 0.008) * S;
  const mainCrackPtsF = [
    [hw * 0.48, shoulderY + L.slabH * 0.14, crackDepthZ],
    [hw * 0.24, L.slabH * 0.62, crackDepthZ],
    [hw * 0.05, L.slabH * 0.48, crackDepthZ],
    [hw * 0.14, L.slabH * 0.30, crackDepthZ],
    [-hw * 0.12, L.slabH * 0.12, crackDepthZ]
  ];
  const crackMainF = markNamedPart(makeMesh(
    'headstone_crack_front',
    makeTaperedTube(mainCrackPtsF, [crackRadius * 1.25, crackRadius, crackRadius * 0.9, crackRadius * 0.75, crackRadius * 0.35], 16, 6, { profile: 'd_trim', normalHint: [0, 0, 1] }),
    matCrack
  ));
  slabGroup.add(crackMainF);

  const mainCrackPtsB = mainCrackPtsF.map(([x, y]) => [x, y, -crackDepthZ]);
  const crackMainB = makeMesh(
    'headstone_crack_back',
    makeTaperedTube(mainCrackPtsB, [crackRadius * 1.15, crackRadius * 0.9, crackRadius * 0.8, crackRadius * 0.65, crackRadius * 0.3], 14, 6, { profile: 'd_trim', normalHint: [0, 0, -1] }),
    matCrack
  );
  slabGroup.add(crackMainB);

  const branchCrackPts = [
    [hw * 0.05, L.slabH * 0.48, crackDepthZ],
    [-hw * 0.18, L.slabH * 0.52, crackDepthZ],
    [-hw * 0.42, L.slabH * 0.44, crackDepthZ]
  ];
  const crackBranch = makeMesh(
    'headstone_crack_branch',
    makeTaperedTube(branchCrackPts, [crackRadius * 0.75, crackRadius * 0.55, crackRadius * 0.25], 10, 6, { profile: 'd_trim', normalHint: [0, 0, 1] }),
    matCrack
  );
  slabGroup.add(crackBranch);

  const vinePts = [
    [-hw * 0.92, 0.02 * S, -L.slabD * 0.38],
    [-hw * 0.98, L.slabH * 0.28, -L.slabD * 0.54],
    [-hw * 0.86, L.slabH * 0.56, -L.slabD * 0.55],
    [-hw * 0.62, L.slabH * 0.78, -L.slabD * 0.52],
    [-hw * 0.28, L.slabH * 0.92, -L.slabD * 0.20],
    [-hw * 0.08, L.slabH * 0.98, L.slabD * 0.28]
  ];
  const vineMesh = markNamedPart(makeMesh(
    'headstone_ivy_vine',
    makeTaperedTube(vinePts, [0.016 * S, 0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S, 0.006 * S], 18, 6),
    matMoss
  ));
  slabGroup.add(vineMesh);

  const mossGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15, seed: 11 });
  const mossSpots = [
    ['moss_top_l', -hw * 0.46, L.slabH * 0.82, -L.slabD * 0.25, 0.92, slabGroup],
    ['moss_shoulder_l', -hw * 0.84, shoulderY * 0.98, 0.02 * S, 0.84, slabGroup],
    ['moss_plinth_l', -L.plinthUpperW * 0.38, L.plinthTopY + 0.012 * S, -0.04 * S, 1.15, animGroup],
    ['moss_plinth_r', L.plinthLowerW * 0.34, L.plinthUpperY + 0.010 * S, 0.22 * S, 1.05, animGroup],
    ['moss_back_r', L.plinthUpperW * 0.32, L.plinthTopY + 0.012 * S, -0.22 * S, 0.95, animGroup]
  ];
  for (const [mName, mx, my, mz, mScale, host] of mossSpots) {
    const mp = makeMesh(mName, mossGeo, matMoss);
    mp.position.set(mx, my, mz);
    mp.scale.setScalar(mScale);
    mp.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
    host.add(mp);
  }
  mossGeo.dispose();

  if (L.isFractured) {
    const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeBeveledExtrude(
        [[-0.095 * S, -0.055 * S], [0.085 * S, -0.045 * S], [0.105 * S, 0.052 * S], [-0.035 * S, 0.072 * S]],
        0.13 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.012 * S }
      )
    ));
    const brokenChunk = markNamedPart(makeMesh('headstone_broken_chunk', chunkGeo, matGranite));
    brokenChunk.position.set(L.plinthLowerW * 0.36, L.plinthUpperY + 0.045 * S, 0.10 * S);
    brokenChunk.rotation.set(0.14, 0.62, -0.18);
    animGroup.add(brokenChunk);
    chunkGeo.dispose();
  }

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.052 * S, {
    wSeg: 6, hSeg: 5, amp: 0.22, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.0, seed: 23
  })));
  const shardList = L.isSplit
    ? [[1, 0.42, 0.24, 1.15], [2, 0.28, 0.34, 0.85], [3, -0.44, 0.26, 0.95], [4, 0.48, -0.18, 0.90]]
    : [[1, 0.38, 0.26, 0.95], [2, -0.42, 0.28, 0.80]];
  for (const [si, sx, sz, sc] of shardList) {
    const sh = makeMesh(`headstone_shard_${si}`, shardGeo, matGraniteDark);
    sh.position.set(sx * S, L.moundH + 0.012 * S, sz * S);
    sh.scale.setScalar(sc);
    sh.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
    animGroup.add(sh);
  }
  shardGeo.dispose();

  for (const [gi, gx, gz, gyRot] of [
    [1, -0.54, 0.32, 0.3],
    [2, 0.52, 0.30, 1.4],
    [3, -0.50, -0.34, 2.2],
    [4, 0.46, -0.32, 0.9]
  ]) {
    const clump = makeGroundFoliageClump(`headstone_grass_${gi}`, matGrass, {
      blades: 5, width: 0.14 * S, height: 0.16 * S, tiltDeg: 22, shadow: false
    });
    clump.position.set(gx * S, L.moundH * 0.82, gz * S);
    clump.rotation.y = gyRot;
    animGroup.add(clump);
  }

  if (hasIronFenceAndLantern) {
    const fenceH = 0.52 * S;
    const fenceBaseY = L.plinthUpperY - 0.01 * S;
    const fxL = -L.plinthLowerW * 0.44;
    const fxR = L.plinthLowerW * 0.44;
    const fzBack = -L.plinthLowerD * 0.42;
    const fzMid = 0.08 * S;

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, fenceH, 0.036 * S, 0.007 * S, 1, 2.8));
    const finialGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.026 * S, 0.018 * S],
      [0.012 * S, 0.032 * S], [0.022 * S, 0.056 * S], [0, 0.095 * S]
    ], 8);
    const fencePosts = [
      ['l_front', fxL, fzMid],
      ['l_back', fxL, fzBack],
      ['r_back', fxR, fzBack]
    ];
    for (const [tag, px, pz] of fencePosts) {
      const post = makeMesh(`fence_post_${tag}`, postGeo, matIron);
      post.position.set(px, fenceBaseY + fenceH * 0.5, pz);
      animGroup.add(post);

      const fin = makeMesh(`fence_finial_${tag}`, finialGeo, matIron);
      fin.position.set(px, fenceBaseY + fenceH - 0.005 * S, pz);
      animGroup.add(fin);
    }
    postGeo.dispose();

    const railBotY = fenceBaseY + 0.12 * S;
    const railTopY = fenceBaseY + fenceH - 0.08 * S;
    for (const ry of [railBotY, railTopY]) {
      makeStrutBetween(`fence_rail_back_${ry > railBotY ? 'top' : 'bot'}`, [fxL, ry, fzBack], [fxR, ry, fzBack], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
      makeStrutBetween(`fence_rail_left_${ry > railBotY ? 'top' : 'bot'}`, [fxL, ry, fzBack], [fxL, ry, fzMid], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }
    for (let i = 1; i <= 4; i++) {
      const px = fxL + (fxR - fxL) * (i / 5);
      makeStrutBetween(`fence_picket_b_${i}`, [px, railBotY, fzBack], [px, railTopY + 0.07 * S, fzBack], 0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S });
    }
    for (let i = 1; i <= 2; i++) {
      const pz = fzBack + (fzMid - fzBack) * (i / 3);
      makeStrutBetween(`fence_picket_l_${i}`, [fxL, railBotY, pz], [fxL, railTopY + 0.07 * S, pz], 0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S });
    }
    finialGeo.dispose();

    const hookX = L.plinthLowerW * 0.36;
    const hookZ = L.plinthLowerD * 0.24;
    const hookBaseY = L.plinthUpperY - 0.015 * S;
    const hookPts = [
      [hookX, hookBaseY, hookZ],
      [hookX, hookBaseY + 0.42 * S, hookZ],
      [hookX + 0.02 * S, hookBaseY + 0.64 * S, hookZ + 0.02 * S],
      [hookX - 0.04 * S, hookBaseY + 0.72 * S, hookZ + 0.09 * S],
      [hookX - 0.08 * S, hookBaseY + 0.66 * S, hookZ + 0.13 * S]
    ];
    const lanternHook = markNamedPart(makeMesh(
      'vigil_lantern_hook',
      makeTaperedTube(hookPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.009 * S, 0.008 * S], 18, 6),
      matIron
    ));
    animGroup.add(lanternHook);

    const lanX = hookX - 0.08 * S;
    const lanZ = hookZ + 0.13 * S;
    const lanTopY = hookBaseY + 0.56 * S;
    const lanH = 0.16 * S;
    const lanW = 0.11 * S;

    makeStrutBetween('vigil_lantern_chain', [lanX, hookBaseY + 0.66 * S, lanZ], [lanX, lanTopY + 0.025 * S, lanZ], 0.006 * S, matIron, { parent: animGroup, embed: 0.01 * S });

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [lanW * 0.68, 0], [lanW * 0.52, 0.032 * S], [lanW * 0.20, 0.062 * S], [0, 0.072 * S]
    ], 8));
    const lanCap = markNamedPart(makeMesh('vigil_lantern_cap', lanCapGeo, matIron));
    lanCap.position.set(lanX, lanTopY - 0.03 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(lanW * 1.15, 0.026 * S, lanW * 1.15, 0.006 * S, 1, 2.8));
    const lanBase = makeMesh('vigil_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(lanX, lanTopY - lanH, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `vigil_lantern_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [lanX + sx * lanW * 0.44, lanTopY - lanH, lanZ + sz * lanW * 0.44],
          [lanX + sx * lanW * 0.44, lanTopY - 0.022 * S, lanZ + sz * lanW * 0.44],
          0.006 * S, matIron, { parent: animGroup, embed: 0.008 * S }
        );
      }
    }

    const lanGlassGeo = makeRoundedBox(lanW * 0.80, lanH - 0.036 * S, lanW * 0.80, 0.012 * S, 1, 2.4);
    const lanGlass = makeMesh('vigil_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanTopY - lanH * 0.5 - 0.008 * S, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0.012 * S], [0.020 * S, 0.032 * S], [0.010 * S, 0.056 * S], [0, 0.072 * S]
    ], 10);
    const lanFlame = markNamedPart(makeMesh('vigil_lantern_flame', flameGeo, matGlow, false));
    lanFlame.position.set(lanX, lanTopY - lanH + 0.024 * S, lanZ);
    animGroup.add(lanFlame);
    flameGeo.dispose();

    const candleGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.027 * S, 0.065 * S], [0.022 * S, 0.088 * S], [0, 0.084 * S]
    ], 10);
    const wickGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [ci, cx, cz, cScaleY] of [
      [1, -L.plinthLowerW * 0.24, L.plinthLowerD * 0.30, 1.0],
      [2, -L.plinthLowerW * 0.16, L.plinthLowerD * 0.34, 0.68]
    ]) {
      const cMesh = makeMesh(`offering_candle_${ci}`, candleGeo, matWax);
      cMesh.position.set(cx, L.plinthUpperY - 0.005 * S, cz);
      cMesh.scale.set(1, cScaleY, 1);
      animGroup.add(cMesh);

      const wick = makeMesh(`offering_candle_flame_${ci}`, wickGeo, matGlow, false);
      wick.position.set(cx, L.plinthUpperY + 0.088 * S * cScaleY, cz);
      animGroup.add(wick);
    }
    candleGeo.dispose();
    wickGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, L.plinthUpperY, L.plinthLowerD * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', slabGroup, [0, L.slabH - 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_headstone_main',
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