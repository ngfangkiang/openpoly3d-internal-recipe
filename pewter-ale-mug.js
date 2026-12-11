// Asset: pewter_ale_mug | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Persona: dwarf_veteran
// Massing: Stepped pewter tankard + brass hoops + S-scroll handle + heraldic medallion + foam crown & oak coaster

export const meta = {
  id: 'pewter_ale_mug',
  name: 'Pewter Ale Mug',
  pack: 'food_pack',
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
  affordances: ['collectible_pickup', 'consumable_drink', 'tavern_prop', 'customizable_colorway'],
  sceneTags: ['mug', 'tankard', 'ale', 'pewter', 'tavern', 'drink', 'food', 'medieval', 'dwarf', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of mass anchor for character hand pickup or tavern table placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tavern_pewter',
      options: ['tavern_pewter', 'gilded_mead', 'iron_stout']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mugHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.04
    },
    hasFoamCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWoodenCoaster: {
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
      label: 'Tavern Pewter Tankard',
      values: { colorway: 'tavern_pewter', accentColor: '', mugHeight: 0.36, hasFoamCrown: true, hasWoodenCoaster: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Half-Pint Iron Stout',
      values: { colorway: 'iron_stout', accentColor: '', mugHeight: 0.28, hasFoamCrown: false, hasWoodenCoaster: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Mead Stein',
      values: { colorway: 'gilded_mead', accentColor: '', mugHeight: 0.44, hasFoamCrown: true, hasWoodenCoaster: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Hearthglow Night Ale',
      values: { colorway: 'tavern_pewter', accentColor: '#FF9E2C', mugHeight: 0.38, hasFoamCrown: true, hasWoodenCoaster: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Coaster Mead Cup',
      values: { colorway: 'gilded_mead', accentColor: '#00E5FF', mugHeight: 0.32, hasFoamCrown: false, hasWoodenCoaster: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_tavern_barrel',
    'roasted_turkey_platter',
    'hearth_bread_loaf',
    'brass_tavern_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tavern_pewter', 'gilded_mead', 'iron_stout'], 'tavern_pewter');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mugHeight = clamp(options.mugHeight, 0.28, 0.44, 0.36);
  const hasFoamCrown = options.hasFoamCrown !== undefined ? Boolean(options.hasFoamCrown) : true;
  const hasWoodenCoaster = options.hasWoodenCoaster !== undefined ? Boolean(options.hasWoodenCoaster) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, mugHeight, hasFoamCrown, hasWoodenCoaster, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    hostRoleTrack: 'dwarf_veteran'
  });

  const PALETTES = {
    tavern_pewter: { pewter: '#949EA9', darkPewter: '#515964', brass: '#D4A24C', ale: '#D9821E', foam: '#FFF6E5', wood: '#8B5A32' },
    gilded_mead:   { pewter: '#AAB3BD', darkPewter: '#5D6570', brass: '#E6B84C', ale: '#F2B027', foam: '#FFF9EC', wood: '#9C6B3F' },
    iron_stout:    { pewter: '#606873', darkPewter: '#363C45', brass: '#B87A42', ale: '#9E4B18', foam: '#F5E6CC', wood: '#6E4726' }
  };
  const pal = PALETTES[colorway] || PALETTES.tavern_pewter;
  const aleHex = resolveHex(accentColor, pal.ale);

  const coasterH = hasWoodenCoaster ? 0.026 * S : 0;
  const baseY = hasWoodenCoaster ? coasterH - 0.002 * S : 0;
  const bodyH = mugHeight * S;
  const rFoot = 0.144 * S;
  const rLower = 0.126 * S;
  const rRim = 0.112 * S;
  const rCoaster = 0.182 * S;
  const rMedallion = 0.052 * S;
  const rimY = baseY + bodyH;
  const aleTopY = rimY - 0.020 * S;

  const L = strictLayout({
    S, coasterH, baseY, bodyH, rFoot, rLower, rRim, rCoaster, rMedallion, rimY, aleTopY
  });

  const matPewter = makeMat('mat_mug_pewter', 'primary_surface', {
    color: pal.pewter,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matDarkPewter = makeMat('mat_mug_dark_pewter', 'secondary_trim', {
    color: pal.darkPewter,
    roughness: 0.42,
    metalness: 0.48,
    hdrMetalness: 0.80,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_mug_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matAle = makeMat('mat_mug_ale', 'emissive_core', {
    color: aleHex,
    roughness: 0.12,
    metalness: 0.06,
    emissive: aleHex,
    emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: aleHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: aleHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matFoam = makeMat('mat_mug_foam', 'organic_skin', {
    color: pal.foam,
    roughness: 0.78,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_mug_coaster_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'wood'
  });

  const matCrestDecal = makeCanvasDecal('mat_mug_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3A414A';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.24);
    ctx2d.lineTo(cx + w * 0.11, cy - w * 0.04);
    ctx2d.lineTo(cx + w * 0.04, cy + w * 0.18);
    ctx2d.lineTo(cx - w * 0.04, cy + w * 0.18);
    ctx2d.lineTo(cx - w * 0.11, cy - w * 0.04);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALE', cx, cy + w * 0.25, w * 0.52);
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.24
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tavern_pewter;
    const aHex = rHex(applied.accentColor, p.ale);
    if (matByName.mat_mug_pewter) matByName.mat_mug_pewter.color.set(p.pewter);
    if (matByName.mat_mug_dark_pewter) matByName.mat_mug_dark_pewter.color.set(p.darkPewter);
    if (matByName.mat_mug_brass) matByName.mat_mug_brass.color.set(p.brass);
    if (matByName.mat_mug_foam) matByName.mat_mug_foam.color.set(p.foam);
    if (matByName.mat_mug_coaster_wood) matByName.mat_mug_coaster_wood.color.set(p.wood);
    if (matByName.mat_mug_ale) {
      matByName.mat_mug_ale.color.set(aHex);
      setDayEmissive(matByName.mat_mug_ale, aHex, 0.18);
      setNightEmissive(matByName.mat_mug_ale, aHex, 1.25);
    }
  });

  const evalOuterR = (relY) => {
    const yStart = 0.036 * S;
    const yEnd = L.bodyH - 0.022 * S;
    const u = Math.max(0, Math.min(1, (relY - yStart) / Math.max(0.01, yEnd - yStart)));
    return L.rLower * (1 - u) + L.rRim * u + 0.011 * S * Math.sin(u * Math.PI);
  };

  const latheSeg = lodSeg(22, 14);
  const bodyPts = [
    [0, L.baseY],
    [L.rFoot * 0.96, L.baseY],
    [L.rFoot, L.baseY + 0.014 * S],
    [L.rFoot * 0.94, L.baseY + 0.032 * S],
    [L.rLower, L.baseY + 0.038 * S]
  ];
  for (let i = 1; i <= 7; i++) {
    const relY = 0.038 * S + (i / 7) * (L.bodyH - 0.060 * S);
    bodyPts.push([evalOuterR(relY), L.baseY + relY]);
  }
  bodyPts.push(
    [L.rRim * 1.05, L.rimY - 0.008 * S],
    [L.rRim * 1.02, L.rimY],
    [L.rRim * 0.89, L.rimY],
    [L.rRim * 0.87, L.rimY - 0.062 * S],
    [0, L.rimY - 0.064 * S]
  );
  const bodyGeo = makeLatheProfile(bodyPts, latheSeg, null, 38);
  const bodyMesh = markNamedPart(makeMesh('mug_pewter_body', bodyGeo, matPewter));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFoot * 0.92, L.baseY + 0.004 * S],
    [L.rFoot + 0.006 * S, L.baseY + 0.008 * S],
    [L.rFoot + 0.005 * S, L.baseY + 0.026 * S],
    [L.rFoot * 0.90, L.baseY + 0.030 * S]
  ], latheSeg));
  animGroup.add(markNamedPart(makeMesh('mug_foot_ring', footRingGeo, matBrass)));
  footRingGeo.dispose();

  const makeHoop = (name, relY, bandH, mat) => {
    const r0 = evalOuterR(relY - bandH * 0.5);
    const r1 = evalOuterR(relY + bandH * 0.5);
    const rMid = evalOuterR(relY) + 0.008 * S;
    const hGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [r0 - 0.003 * S, L.baseY + relY - bandH * 0.5],
      [rMid, L.baseY + relY - bandH * 0.34],
      [rMid + 0.002 * S, L.baseY + relY],
      [rMid, L.baseY + relY + bandH * 0.34],
      [r1 - 0.003 * S, L.baseY + relY + bandH * 0.5]
    ], latheSeg));
    animGroup.add(markNamedPart(makeMesh(name, hGeo, mat)));
    hGeo.dispose();
  };

  const lowerBandY = L.bodyH * 0.24;
  const upperBandY = L.bodyH * 0.78;
  makeHoop('mug_lower_band', lowerBandY, 0.028 * S, matBrass);
  makeHoop('mug_upper_band', upperBandY, 0.026 * S, matBrass);

  const lipCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRim * 0.96, L.rimY - 0.020 * S],
    [L.rRim * 1.08, L.rimY - 0.014 * S],
    [L.rRim * 1.08, L.rimY - 0.002 * S],
    [L.rRim * 0.94, L.rimY + 0.002 * S]
  ], latheSeg));
  animGroup.add(markNamedPart(makeMesh('mug_lip_collar', lipCollarGeo, matDarkPewter)));
  lipCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const rivetAngles = [0.55, 1.35, 2.35, 3.85, 4.95, 5.75];
  for (let i = 0; i < rivetAngles.length; i++) {
    const a = rivetAngles[i];
    const rLow = evalOuterR(lowerBandY) + 0.009 * S;
    const rivL = makeMesh(`mug_lower_rivet_${i + 1}`, rivetGeo, matBrass);
    rivL.position.set(Math.sin(a) * rLow, L.baseY + lowerBandY, Math.cos(a) * rLow);
    animGroup.add(rivL);

    if (i % 2 === 0) {
      const rUp = evalOuterR(upperBandY) + 0.009 * S;
      const rivU = makeMesh(`mug_upper_rivet_${i + 1}`, rivetGeo, matBrass);
      rivU.position.set(Math.sin(a) * rUp, L.baseY + upperBandY, Math.cos(a) * rUp);
      animGroup.add(rivU);
    }
  }
  rivetGeo.dispose();

  const hTopY = L.baseY + L.bodyH * 0.80;
  const hBotY = L.baseY + L.bodyH * 0.22;
  const rTopWall = evalOuterR(L.bodyH * 0.80);
  const rBotWall = evalOuterR(L.bodyH * 0.22);
  const handlePts = [
    [-(rTopWall - 0.016 * S), hTopY, 0],
    [-(rTopWall + 0.048 * S), hTopY + 0.018 * S, 0],
    [-(rTopWall + 0.096 * S), L.baseY + L.bodyH * 0.64, 0],
    [-(rTopWall + 0.088 * S), L.baseY + L.bodyH * 0.40, 0],
    [-(rBotWall + 0.044 * S), hBotY - 0.010 * S, 0],
    [-(rBotWall - 0.016 * S), hBotY + 0.006 * S, 0]
  ];
  const handleRadii = [0.018 * S, 0.020 * S, 0.017 * S, 0.016 * S, 0.017 * S, 0.015 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, lodSeg(18, 12), lodSeg(10, 6), {
    profile: 'd_trim',
    aspect: 1.35,
    normalHint: [0, 0, 1]
  });
  animGroup.add(markNamedPart(makeMesh('mug_handle_scroll', handleGeo, matDarkPewter)));
  handleGeo.dispose();

  const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.046 * S, 0.048 * S, 0.008 * S, 1, 2.8));
  const mountTop = makeMesh('mug_handle_mount_top', mountGeo, matBrass);
  mountTop.position.set(-rTopWall - 0.002 * S, hTopY, 0);
  animGroup.add(mountTop);

  const mountBot = makeMesh('mug_handle_mount_bot', mountGeo, matBrass);
  mountBot.position.set(-rBotWall - 0.002 * S, hBotY + 0.004 * S, 0);
  animGroup.add(mountBot);
  mountGeo.dispose();

  const thumbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [-0.038 * S, 0.016 * S], [-0.048 * S, 0.042 * S], [-0.024 * S, 0.046 * S], [0.006 * S, 0.020 * S]],
    0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const thumbRest = markNamedPart(makeMesh('mug_thumb_rest', thumbGeo, matBrass));
  thumbRest.position.set(-(rTopWall + 0.026 * S), hTopY + 0.008 * S, 0);
  animGroup.add(thumbRest);
  thumbGeo.dispose();

  const crestY = L.baseY + L.bodyH * 0.51;
  const rCrestWall = evalOuterR(L.bodyH * 0.51);
  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [L.rMedallion, -0.014 * S],
    [L.rMedallion * 1.04, 0.006 * S],
    [L.rMedallion * 0.94, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(18, 12)));
  const medallionMesh = markNamedPart(makeMesh('mug_crest_bezel', medallionGeo, matBrass));
  medallionMesh.rotation.x = Math.PI / 2;
  medallionMesh.position.set(0, crestY, rCrestWall + 0.006 * S);
  animGroup.add(medallionMesh);
  medallionGeo.dispose();

  mountSurfaceDecal('mug_crest_decal', medallionMesh, matCrestDecal, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const crestGem = markNamedPart(makeMesh('mug_crest_gem', crestGemGeo, matAle, false));
  crestGem.position.set(0, crestY + L.rMedallion * 0.98, rCrestWall + 0.014 * S);
  crestGem.scale.set(1.0, 1.25, 0.72);
  animGroup.add(crestGem);
  crestGemGeo.dispose();

  const stampY = L.baseY + L.bodyH * 0.50;
  const rBackWall = evalOuterR(L.bodyH * 0.50);
  const stampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.016 * S, 0.006 * S, 1, 2.8));
  const backStamp = markNamedPart(makeMesh('mug_back_hallmark', stampGeo, matDarkPewter));
  backStamp.position.set(0, stampY, -(rBackWall + 0.002 * S));
  animGroup.add(backStamp);
  stampGeo.dispose();

  const aleGeo = makeLatheProfile([
    [0, L.aleTopY - 0.028 * S],
    [L.rRim * 0.85, L.aleTopY - 0.028 * S],
    [L.rRim * 0.87, L.aleTopY],
    [L.rRim * 0.76, L.aleTopY + 0.004 * S],
    [0, L.aleTopY + 0.005 * S]
  ], lodSeg(18, 12));
  animGroup.add(markNamedPart(makeMesh('mug_ale_liquid', aleGeo, matAle, false)));
  aleGeo.dispose();

  const bubGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [bi, bx, bz, bs] of [
    [1, 0.036, 0.028, 1.0],
    [2, -0.028, 0.042, 0.85],
    [3, 0.048, -0.026, 0.75],
    [4, -0.040, -0.034, 0.90]
  ]) {
    const bub = makeMesh(`mug_ale_bubble_${bi}`, bubGeo, matFoam, false);
    bub.position.set(bx * S, L.aleTopY + 0.004 * S, bz * S);
    bub.scale.set(bs, bs * 0.65, bs);
    animGroup.add(bub);
  }
  bubGeo.dispose();

  if (hasFoamCrown) {
    const foamDomeGeo = makeSmoothBlob(L.rRim * 0.86, {
      wSeg: 14, hSeg: 10, amp: 0.12, freq: 3.4, scaleX: 1.04, scaleY: 0.56, scaleZ: 1.02, seed: 11
    });
    const foamDome = markNamedPart(makeMesh('mug_foam_crown', foamDomeGeo, matFoam));
    foamDome.position.set(0.004 * S, L.rimY + 0.012 * S, 0.003 * S);
    animGroup.add(foamDome);
    foamDomeGeo.dispose();

    const puffSpecs = [
      [1,  0.048, 0.028,  0.036, 0.046, 17],
      [2, -0.044, 0.032,  0.032, 0.042, 23],
      [3,  0.036, 0.026, -0.046, 0.044, 31],
      [4, -0.032, 0.024, -0.042, 0.040, 41],
      [5,  0.006, 0.048, -0.006, 0.048, 53]
    ];
    for (const [pi, px, py, pz, rPuff, pSeed] of puffSpecs) {
      const pGeo = makeSmoothBlob(rPuff * S, {
        wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 1.12, scaleY: 0.82, scaleZ: 1.08, seed: pSeed
      });
      const puff = makeMesh(`mug_foam_puff_${pi}`, pGeo, matFoam);
      puff.position.set(px * S, L.rimY + py * S, pz * S);
      puff.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
      animGroup.add(puff);
      pGeo.dispose();
    }

    const dripAngles = [0.72, 2.55, 4.15];
    for (let i = 0; i < dripAngles.length; i++) {
      const a = dripAngles[i];
      const dropLen = (0.048 + (i % 2) * 0.022) * S;
      const sx = Math.sin(a);
      const cz = Math.cos(a);
      const dripPts = [];
      for (let k = 0; k <= 4; k++) {
        const t = k / 4;
        const yAbs = L.rimY + 0.008 * S - t * dropLen;
        const rSurface = k === 0 ? L.rRim * 0.96 : evalOuterR(yAbs - L.baseY) + 0.008 * S;
        dripPts.push([sx * rSurface, yAbs, cz * rSurface]);
      }
      const dripGeo = makeTaperedTube(dripPts, [0.015 * S, 0.014 * S, 0.011 * S, 0.012 * S, 0.009 * S], 8, 6);
      animGroup.add(makeMesh(`mug_foam_drip_${i + 1}`, dripGeo, matFoam));
      dripGeo.dispose();
    }
  }

  if (hasWoodenCoaster) {
    const octPts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      octPts.push([Math.cos(a) * L.rCoaster, Math.sin(a) * L.rCoaster]);
    }
    const coasterGeo = makeBeveledExtrude(octPts, L.coasterH, 0.005 * S, {
      axis: 'y',
      cornerRadius: 0.018 * S,
      bevelSegments: 2
    });
    const coasterMesh = markNamedPart(makeMesh('mug_oak_coaster', coasterGeo, matWood));
    coasterMesh.position.set(0, L.coasterH * 0.5, 0);
    animGroup.add(coasterMesh);
    coasterGeo.dispose();

    const coasterRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rFoot + 0.008 * S, L.coasterH - 0.003 * S],
      [L.rFoot + 0.020 * S, L.coasterH - 0.003 * S],
      [L.rFoot + 0.018 * S, L.coasterH + 0.005 * S],
      [L.rFoot + 0.008 * S, L.coasterH + 0.005 * S]
    ], latheSeg));
    animGroup.add(makeMesh('mug_coaster_inlay', coasterRimGeo, matBrass));
    coasterRimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const a = (i * 0.5 + 0.25) * Math.PI;
      const stud = makeMesh(`mug_coaster_stud_${i + 1}`, studGeo, matBrass);
      stud.position.set(Math.cos(a) * L.rCoaster * 0.84, L.coasterH, Math.sin(a) * L.rCoaster * 0.84);
      stud.scale.set(1.0, 0.55, 1.0);
      animGroup.add(stud);
    }
    studGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.baseY + L.bodyH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_pewter_ale_mug',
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