// Asset: farm_scarecrow_post | Pack: farm | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi
// Primary: plinth mound, gnarled cross-post, burlap scarecrow, straw hat, lantern & perched crow

export const meta = {
  id: 'farm_scarecrow_post',
  name: 'Farm Scarecrow Post',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.88,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_prop', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['farm', 'scarecrow', 'harvest', 'pumpkin', 'rural', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front soil edge for baskets, watering cans, or harvest crates',
    roof_mount: 'Crown peak of the straw hat for tiny birds, butterflies, or status icons',
    familiar_perch: 'Left crossbar perch for crows, owls, or farm familiars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'autumn_harvest',
      options: ['autumn_harvest', 'sunflower_meadow', 'midnight_patch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.65,
      max: 2.45,
      step: 0.10
    },
    hasLanternAndCrow: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Autumn Harvest Scarecrow',
      values: { colorway: 'autumn_harvest', accentColor: '', postHeight: 2.05, hasLanternAndCrow: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Meadow Post',
      values: { colorway: 'sunflower_meadow', accentColor: '', postHeight: 1.65, hasLanternAndCrow: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Harvest Guardian',
      values: { colorway: 'autumn_harvest', accentColor: '', postHeight: 2.45, hasLanternAndCrow: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lantern Lit Midnight Patch',
      values: { colorway: 'midnight_patch', accentColor: '#FF9E2C', postHeight: 2.15, hasLanternAndCrow: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Bare Sunflower Post',
      values: { colorway: 'sunflower_meadow', accentColor: '#FF9E2C', postHeight: 2.25, hasLanternAndCrow: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'farm_wooden_windmill',
    'farm_pumpkin_wagon',
    'farm_hay_bale_stack',
    'farm_red_barn_coop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['autumn_harvest', 'sunflower_meadow', 'midnight_patch'], 'autumn_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.65, 2.45, 2.05);
  const hasLanternAndCrow = options.hasLanternAndCrow !== undefined ? Boolean(options.hasLanternAndCrow) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, postHeight, hasLanternAndCrow, nightMode, scale: S });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    autumn_harvest: {
      shirt: '#C94A38', patch: '#3B6E8C', scarf: '#D9822B', hat: '#D8B36A', hatBand: '#8C3128',
      head: '#DFC397', pumpkin: '#E67B24', grass: '#5C9E42', wood: '#865833', glow: '#FF9E2C'
    },
    sunflower_meadow: {
      shirt: '#3E7CB1', patch: '#D9A53B', scarf: '#C93B4B', hat: '#E5C67E', hatBand: '#3B8C5A',
      head: '#E4CCA2', pumpkin: '#EA8C2A', grass: '#56A846', wood: '#96653C', glow: '#FFB833'
    },
    midnight_patch: {
      shirt: '#4A436B', patch: '#8C4A3B', scarf: '#C76D2C', hat: '#6A5847', hatBand: '#9B3A4E',
      head: '#D4B68C', pumpkin: '#D9641E', grass: '#3E6E42', wood: '#5C402B', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.autumn_harvest;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.14 * S;
  const rPlinth = 0.56 * S;
  const totalH = postHeight * S;
  const rPostBot = 0.068 * S;
  const rPostTop = 0.050 * S;
  const crossY = plinthH + totalH * 0.64;
  const crossHalfW = 0.64 * S;
  const rCross = 0.042 * S;
  const torsoH = 0.58 * S;
  const torsoW = 0.44 * S;
  const torsoD = 0.28 * S;
  const torsoCenterY = crossY - 0.16 * S;
  const headY = crossY + 0.25 * S;
  const rHead = 0.185 * S;
  const hatBaseY = headY + rHead * 0.62;
  const hatTopY = hatBaseY + 0.34 * S;

  const L = strictLayout({
    S, plinthH, rPlinth, totalH, rPostBot, rPostTop,
    crossY, crossHalfW, rCross, torsoH, torsoW, torsoD,
    torsoCenterY, headY, rHead, hatBaseY, hatTopY
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matSoil = makeMat('mat_scarecrow_soil', 'stone_mineral', { color: '#6A4B34', roughness: 0.90, metalness: 0.02 });
  const matStone = makeMat('mat_scarecrow_stone', 'stone_mineral', { color: '#7A8088', roughness: 0.88, metalness: 0.02 });
  const matGrass = makeMat('mat_scarecrow_grass', 'primary_surface', { color: pal.grass, roughness: 0.86, metalness: 0.02 });
  const matWood = makeMat('mat_scarecrow_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark' });
  const matStraw = makeMat('mat_scarecrow_straw', 'cloth_accent', { color: '#E2BA5B', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
  const matRope = makeMat('mat_scarecrow_rope', 'secondary_trim', { color: '#C6A672', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
  const matShirt = makeMat('mat_scarecrow_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
  const matPatch = makeMat('mat_scarecrow_patch', 'secondary_trim', { color: pal.patch, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
  const matScarf = makeMat('mat_scarecrow_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
  const matHat = makeMat('mat_scarecrow_hat', 'cloth_accent', { color: pal.hat, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket' });
  const matHatBand = makeMat('mat_scarecrow_hatband', 'secondary_trim', { color: pal.hatBand, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
  const matHead = makeMat('mat_scarecrow_head', 'organic_skin', { color: pal.head, roughness: 0.68, metalness: 0.02, microKind: 'cloth' });
  const matPumpkin = makeMat('mat_scarecrow_pumpkin', 'organic_skin', { color: pal.pumpkin, roughness: 0.46, metalness: 0.03 });
  const matBlush = makeMat('mat_scarecrow_blush', 'organic_skin', { color: '#E87B70', roughness: 0.56, metalness: 0.02 });
  const matButton = makeMat('mat_scarecrow_button', 'metal_hardware', { color: '#242830', roughness: 0.18, metalness: 0.28, hdrMetalness: 0.45 });
  const matCrow = makeMat('mat_scarecrow_crow', 'organic_skin', { color: '#2A2F3A', roughness: 0.40, metalness: 0.08 });
  const matBeak = makeMat('mat_scarecrow_beak', 'secondary_trim', { color: '#E8A832', roughness: 0.36, metalness: 0.06 });
  const matBrass = makeMat('mat_scarecrow_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_scarecrow_iron', 'metal_hardware', { color: '#383E48', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
  const matGlass = makeMat('mat_scarecrow_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_scarecrow_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.autumn_harvest;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scarecrow_shirt) matByName.mat_scarecrow_shirt.color.set(p.shirt);
    if (matByName.mat_scarecrow_patch) matByName.mat_scarecrow_patch.color.set(p.patch);
    if (matByName.mat_scarecrow_scarf) matByName.mat_scarecrow_scarf.color.set(p.scarf);
    if (matByName.mat_scarecrow_hat) matByName.mat_scarecrow_hat.color.set(p.hat);
    if (matByName.mat_scarecrow_hatband) matByName.mat_scarecrow_hatband.color.set(p.hatBand);
    if (matByName.mat_scarecrow_head) matByName.mat_scarecrow_head.color.set(p.head);
    if (matByName.mat_scarecrow_pumpkin) matByName.mat_scarecrow_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_scarecrow_grass) matByName.mat_scarecrow_grass.color.set(p.grass);
    if (matByName.mat_scarecrow_wood) matByName.mat_scarecrow_wood.color.set(p.wood);
    if (matByName.mat_scarecrow_lantern_core) {
      matByName.mat_scarecrow_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_scarecrow_lantern_core, gHex, 0.24);
      setNightEmissive(matByName.mat_scarecrow_lantern_core, gHex, 1.55);
    }
  });

  const moundGeo = makeLatheProfile([
    [0, 0], [L.rPlinth * 0.96, 0], [L.rPlinth, L.plinthH * 0.28],
    [L.rPlinth * 0.94, L.plinthH * 0.68], [L.rPlinth * 0.72, L.plinthH * 0.94],
    [L.rPlinth * 0.34, L.plinthH * 1.12], [0, L.plinthH * 1.18]
  ], 18);
  const moundMesh = markNamedPart(makeMesh('scarecrow_earth_plinth', moundGeo, matSoil));
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const turfGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.35, scaleY: 0.56, scaleZ: 1.25, seed: 3 });
  for (const [ti, tx, tz, ts] of [
    [1, 0.30 * S, 0.22 * S, 1.0], [2, -0.32 * S, -0.18 * S, 0.92],
    [3, 0.24 * S, -0.28 * S, 0.88], [4, -0.22 * S, 0.28 * S, 0.84]
  ]) {
    const turf = makeMesh(`plinth_grass_tuft_${ti}`, turfGeo, matGrass);
    turf.position.set(tx, L.plinthH * 0.84, tz);
    turf.scale.setScalar(ts);
    turf.rotation.y = ti * 1.4;
    animGroup.add(turf);
  }
  turfGeo.dispose();

  const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.0, seed: 11 })));
  for (const [ri, rx, rz, ry] of [[1, 0.16 * S, 0.34 * S, 0.5], [2, -0.36 * S, 0.06 * S, 1.9], [3, 0.08 * S, -0.34 * S, 2.7]]) {
    const rock = makeMesh(`plinth_stone_${ri}`, rockGeo, matStone);
    rock.position.set(rx, L.plinthH * 0.78, rz);
    rock.rotation.set(0.08, ry, -0.06);
    animGroup.add(rock);
  }
  rockGeo.dispose();

  const buildPumpkin = (name, px, pz, rPump, rotY) => {
    const hPump = rPump * 1.38;
    const pGeo = makeLatheProfile([
      [0, 0], [rPump * 0.58, 0], [rPump * 0.96, hPump * 0.24], [rPump * 1.04, hPump * 0.52],
      [rPump * 0.92, hPump * 0.80], [rPump * 0.48, hPump * 0.98], [0, hPump * 0.92]
    ], 14);
    const pMesh = markNamedPart(makeMesh(name, pGeo, matPumpkin));
    pMesh.position.set(px, L.plinthH * 0.76, pz);
    pMesh.rotation.y = rotY;
    animGroup.add(pMesh);
    pGeo.dispose();

    const stemPts = [[0, hPump * 0.86, 0], [0.015 * S, hPump * 1.08, 0.008 * S], [0.042 * S, hPump * 1.18, 0.018 * S]];
    const stemGeo = makeTaperedTube(stemPts, [rPump * 0.18, rPump * 0.13, rPump * 0.09], 8, 7);
    const stem = makeMesh(`${name}_stem`, stemGeo, matGrass);
    stem.position.set(px, L.plinthH * 0.76, pz);
    stem.rotation.y = rotY;
    animGroup.add(stem);
    stemGeo.dispose();
  };
  buildPumpkin('harvest_pumpkin_main', -0.26 * S, 0.20 * S, 0.155 * S, 0.45);
  buildPumpkin('harvest_pumpkin_small', -0.10 * S, 0.30 * S, 0.105 * S, -0.85);

  const postTiltZ = (rand() - 0.5) * 0.045;
  const postGeo = makeLatheProfile([
    [0, 0], [L.rPostBot * 1.18, 0], [L.rPostBot, L.totalH * 0.12],
    [L.rPostBot * 0.92, L.totalH * 0.48], [L.rPostTop * 1.05, L.totalH * 0.84],
    [L.rPostTop, L.totalH * 0.96], [0, L.totalH]
  ], 10);
  const postMesh = markNamedPart(makeMesh('scarecrow_main_post', postGeo, matWood));
  postMesh.position.set(0, L.plinthH * 0.70, 0);
  postMesh.rotation.z = postTiltZ;
  animGroup.add(postMesh);
  postGeo.dispose();

  const crossGeo = makeLatheProfile([
    [0, -L.crossHalfW], [L.rCross * 0.86, -L.crossHalfW + 0.018 * S],
    [L.rCross, -L.crossHalfW * 0.45], [L.rCross * 1.06, 0],
    [L.rCross, L.crossHalfW * 0.45], [L.rCross * 0.86, L.crossHalfW - 0.018 * S],
    [0, L.crossHalfW]
  ], 10);
  const crossMesh = markNamedPart(makeMesh('scarecrow_crossbar', crossGeo, matWood));
  crossMesh.position.set(0, L.crossY, -0.015 * S);
  crossMesh.rotation.set(0, 0, -Math.PI * 0.5 + 0.03);
  animGroup.add(crossMesh);
  crossGeo.dispose();

  makeStrutBetween('post_knee_brace', [0, L.crossY - 0.28 * S, -0.015 * S], [0.24 * S, L.crossY, -0.015 * S], [0.024 * S, 0.022 * S], matWood, { parent: animGroup, embed: 0.025 * S });

  const lashPtsA = [
    [-0.08 * S, L.crossY - 0.06 * S, 0.048 * S], [0, L.crossY, 0.064 * S], [0.08 * S, L.crossY + 0.06 * S, 0.048 * S],
    [0.08 * S, L.crossY + 0.06 * S, -0.068 * S], [0, L.crossY, -0.080 * S], [-0.08 * S, L.crossY - 0.06 * S, -0.068 * S]
  ];
  const lashMesh = makeMesh('crossbar_rope_lashing', makeTaperedTube(lashPtsA, 0.018 * S, 16, 7, { closed: true }), matRope);
  animGroup.add(lashMesh);

  const signPlank = markNamedPart(makeMesh('farm_post_sign', makeRoundedBox(0.46 * S, 0.16 * S, 0.038 * S, 0.012 * S, 2, smoothVal), matWood));
  signPlank.position.set(0.03 * S, L.plinthH + L.totalH * 0.30, L.rPostBot + 0.012 * S);
  signPlank.rotation.z = -0.06;
  animGroup.add(signPlank);

  const nailGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const dx of [-0.035 * S, 0.035 * S]) {
    const nail = makeMesh(`sign_nail_${dx > 0 ? 'l' : 'r'}`, nailGeo, matIron);
    nail.position.set(0.03 * S + dx, L.plinthH + L.totalH * 0.30, L.rPostBot + 0.030 * S);
    animGroup.add(nail);
  }
  nailGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_farm_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5E3D22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST', w * 0.5, h * 0.52, w - 56);
  }, { width: 512, height: 192, roughness: 0.72, metalness: 0.04 });
  mountSurfaceDecal('farm_sign_label', signPlank, matSignDecal, [0.40 * S, 0.12 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const torsoGeo = makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.065 * S, 2, smoothVal, 0.88);
  const torsoMesh = markNamedPart(makeMesh('scarecrow_tunic_torso', torsoGeo, matShirt));
  torsoMesh.position.set(0, L.torsoCenterY, 0);
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  const pocketDecalMat = makeCanvasDecal('mat_tunic_patch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.patch;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF2D6';
    ctx2d.lineWidth = 12;
    ctx2d.setLineDash([22, 16]);
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.setLineDash([]);
    ctx2d.strokeStyle = '#2A221C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.25, h * 0.5);
    ctx2d.lineTo(w * 0.75, h * 0.5);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.76, metalness: 0.02 });
  mountSurfaceDecal('tunic_front_pocket', torsoMesh, pocketDecalMat, [0.14 * S, 0.14 * S], {
    face: '+z', offsetUV: [0.09 * S, -0.08 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('tunic_back_patch', torsoMesh, pocketDecalMat, [0.16 * S, 0.14 * S], {
    face: '-z', offsetUV: [-0.07 * S, 0.05 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  const patchMesh = makeMesh('tunic_shoulder_patch', makeRoundedBox(0.13 * S, 0.11 * S, 0.024 * S, 0.008 * S, 1, 2.5), matPatch);
  patchMesh.position.set(-0.11 * S, L.torsoCenterY + 0.13 * S, L.torsoD * 0.45);
  patchMesh.rotation.z = 0.12;
  animGroup.add(patchMesh);

  const beltPts = [];
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    beltPts.push([Math.cos(ang) * (L.torsoW * 0.51), L.torsoCenterY - 0.10 * S, Math.sin(ang) * (L.torsoD * 0.53)]);
  }
  const beltMesh = markNamedPart(makeMesh('scarecrow_rope_belt', makeTaperedTube(beltPts, 0.024 * S, 24, 8, { closed: true }), matRope));
  animGroup.add(beltMesh);

  const beltKnot = makeMesh('rope_belt_knot', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.10 }), matRope);
  beltKnot.position.set(0.11 * S, L.torsoCenterY - 0.11 * S, L.torsoD * 0.54);
  animGroup.add(beltKnot);
  const beltTail = makeMesh('rope_belt_tail', makeTaperedTube(
    [[0.11 * S, L.torsoCenterY - 0.11 * S, L.torsoD * 0.54], [0.14 * S, L.torsoCenterY - 0.24 * S, L.torsoD * 0.56], [0.16 * S, L.torsoCenterY - 0.34 * S, L.torsoD * 0.53]],
    [0.018 * S, 0.015 * S, 0.010 * S], 10, 6
  ), matRope);
  animGroup.add(beltTail);

  const sleeveGeo = makeLatheProfile([
    [0, 0], [0.105 * S, 0], [0.112 * S, 0.08 * S], [0.095 * S, 0.24 * S],
    [0.108 * S, 0.36 * S], [0.068 * S, 0.38 * S], [0, 0.38 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const slv = markNamedPart(makeMesh(`scarecrow_sleeve_${sgn > 0 ? 'l' : 'r'}`, sleeveGeo, matShirt));
    slv.position.set(sgn * (L.torsoW * 0.36), L.crossY - 0.015 * S, 0);
    slv.rotation.z = sgn > 0 ? -Math.PI * 0.5 + 0.03 : Math.PI * 0.5 + 0.03;
    animGroup.add(slv);

    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 + 0.3;
      const sx0 = sgn * (L.torsoW * 0.36 + 0.34 * S);
      const sx1 = sx0 + sgn * (0.14 * S + (k % 2) * 0.03 * S);
      const strawGeo = makeTaperedTube([
        [sx0, L.crossY - 0.015 * S + Math.sin(a) * 0.04 * S, Math.cos(a) * 0.04 * S],
        [sx1, L.crossY - 0.035 * S + Math.sin(a) * 0.09 * S, Math.cos(a) * 0.08 * S]
      ], [0.018 * S, 0.007 * S], 6, 6);
      animGroup.add(makeMesh(`cuff_straw_${sgn > 0 ? 'l' : 'r'}_${k}`, strawGeo, matStraw));
      strawGeo.dispose();
    }
  }
  sleeveGeo.dispose();

  for (let h = 0; h < 8; h++) {
    const ang = (h / 8) * Math.PI * 2 + 0.2;
    const bx = Math.cos(ang) * (L.torsoW * 0.42);
    const bz = Math.sin(ang) * (L.torsoD * 0.42);
    const hemStraw = makeMesh(`hem_straw_${h}`, makeTaperedTube([
      [bx, L.torsoCenterY - L.torsoH * 0.44, bz],
      [bx * 1.18, L.torsoCenterY - L.torsoH * 0.64 - (h % 2) * 0.03 * S, bz * 1.18]
    ], [0.022 * S, 0.009 * S], 6, 6), matStraw);
    animGroup.add(hemStraw);
  }

  const scarfCollarPts = [];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    scarfCollarPts.push([Math.cos(a) * (L.rHead * 0.80), L.crossY + 0.095 * S, Math.sin(a) * (L.rHead * 0.76)]);
  }
  const scarfCollar = markNamedPart(makeMesh('scarecrow_scarf_collar', makeTaperedTube(scarfCollarPts, 0.038 * S, 20, 8, { closed: true }), matScarf));
  animGroup.add(scarfCollar);

  const bandanaPts = [[-0.14 * S, 0.04 * S], [0.14 * S, 0.04 * S], [0.02 * S, -0.18 * S], [-0.04 * S, -0.17 * S]];
  const bandanaGeo = makeBeveledExtrude(bandanaPts, 0.034 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.018 * S });
  const bandanaFront = makeMesh('scarf_bandana_front', bandanaGeo, matScarf);
  bandanaFront.position.set(0, L.crossY + 0.05 * S, L.torsoD * 0.47);
  bandanaFront.rotation.x = -0.14;
  animGroup.add(bandanaFront);
  const bandanaBack = makeMesh('scarf_bandana_back', bandanaGeo, matScarf);
  bandanaBack.position.set(0, L.crossY + 0.05 * S, -L.torsoD * 0.47);
  bandanaBack.rotation.set(0.16, Math.PI, 0);
  animGroup.add(bandanaBack);
  bandanaGeo.dispose();

  const headGeo = makeLatheProfile([
    [0, -L.rHead * 0.92], [L.rHead * 0.62, -L.rHead * 0.86], [L.rHead * 0.98, -L.rHead * 0.42],
    [L.rHead * 1.04, 0], [L.rHead * 0.94, L.rHead * 0.50], [L.rHead * 0.60, L.rHead * 0.88], [0, L.rHead * 0.98]
  ], 18);
  const headMesh = markNamedPart(makeMesh('scarecrow_burlap_head', headGeo, matHead));
  headMesh.position.set(0, L.headY, 0);
  headMesh.rotation.z = -0.05;
  animGroup.add(headMesh);
  headGeo.dispose();

  const btnGeo = new THREE.CylinderGeometry(0.032 * S, 0.034 * S, 0.018 * S, 10);
  for (const sgn of [-1, 1]) {
    const eye = markNamedPart(makeMesh(`scarecrow_button_eye_${sgn > 0 ? 'l' : 'r'}`, btnGeo, matButton));
    eye.position.set(sgn * 0.068 * S, L.headY + 0.025 * S, L.rHead * 0.96);
    eye.rotation.set(Math.PI * 0.5, 0, sgn * 0.16);
    animGroup.add(eye);

    const blush = makeMesh(`scarecrow_cheek_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.030 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.2, scaleY: 0.75, scaleZ: 0.45 }), matBlush);
    blush.position.set(sgn * 0.105 * S, L.headY - 0.028 * S, L.rHead * 0.85);
    blush.rotation.y = sgn * 0.48;
    animGroup.add(blush);
  }
  btnGeo.dispose();

  const noseGeo = makeBeveledExtrude([[0, 0.036 * S], [0.032 * S, -0.024 * S], [-0.032 * S, -0.024 * S]], 0.026 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S });
  const noseMesh = makeMesh('scarecrow_stitched_nose', noseGeo, matPatch);
  noseMesh.position.set(0, L.headY - 0.012 * S, L.rHead * 0.98);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const smilePts = [
    [-0.088 * S, L.headY - 0.048 * S, L.rHead * 0.84],
    [-0.044 * S, L.headY - 0.078 * S, L.rHead * 0.95],
    [0, L.headY - 0.086 * S, L.rHead * 0.98],
    [0.044 * S, L.headY - 0.078 * S, L.rHead * 0.95],
    [0.088 * S, L.headY - 0.048 * S, L.rHead * 0.84]
  ];
  animGroup.add(makeMesh('scarecrow_smile_stitch', makeTaperedTube(smilePts, 0.009 * S, 14, 6), matButton));

  for (let sh = 0; sh < 6; sh++) {
    const a = Math.PI * 0.18 + (sh / 5) * Math.PI * 1.64;
    const hx = Math.sin(a) * (L.rHead * 0.88);
    const hz = Math.cos(a) * (L.rHead * 0.88);
    if (hz > L.rHead * 0.42) continue;
    const tuft = makeMesh(`head_straw_tuft_${sh}`, makeTaperedTube([
      [hx * 0.82, L.hatBaseY + 0.01 * S, hz * 0.82],
      [hx * 1.28, L.hatBaseY - 0.06 * S, hz * 1.28]
    ], [0.022 * S, 0.009 * S], 6, 6), matStraw);
    animGroup.add(tuft);
  }

  const hatTiltZ = -0.12;
  const hatTiltX = -0.06;
  const hatGeo = makeLatheProfile([
    [0, -0.01 * S], [L.rHead * 0.88, -0.01 * S], [L.rHead * 1.92, -0.04 * S],
    [L.rHead * 1.98, 0.01 * S], [L.rHead * 1.22, 0.06 * S], [L.rHead * 0.96, 0.14 * S],
    [L.rHead * 0.72, 0.28 * S], [L.rHead * 0.34, 0.35 * S], [0, 0.37 * S]
  ], 20);
  const hatMesh = markNamedPart(makeMesh('scarecrow_straw_hat', hatGeo, matHat));
  hatMesh.position.set(0.015 * S, L.hatBaseY, -0.01 * S);
  hatMesh.rotation.set(hatTiltX, 0, hatTiltZ);
  animGroup.add(hatMesh);
  hatGeo.dispose();

  const bandGeo = makeLatheProfile([
    [L.rHead * 0.96, 0.065 * S], [L.rHead * 1.12, 0.075 * S],
    [L.rHead * 1.04, 0.135 * S], [L.rHead * 0.92, 0.135 * S]
  ], 18);
  const hatBand = makeMesh('scarecrow_hat_band', bandGeo, matHatBand);
  hatBand.position.copy(hatMesh.position);
  hatBand.rotation.copy(hatMesh.rotation);
  animGroup.add(hatBand);
  bandGeo.dispose();

  const flowerCore = makeMesh('hat_sunflower_core', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleZ: 0.55 }), matWood);
  flowerCore.position.set(0.18 * S, L.hatBaseY + 0.08 * S, 0.12 * S);
  flowerCore.rotation.set(0, 0.65, hatTiltZ);
  animGroup.add(flowerCore);
  const petalGeo = makeRoundedBox(0.028 * S, 0.056 * S, 0.012 * S, 0.006 * S, 1, 2.4);
  for (let fp = 0; fp < 6; fp++) {
    const a = (fp / 6) * Math.PI * 2;
    const pet = makeMesh(`hat_sunflower_petal_${fp}`, petalGeo, matStraw);
    pet.position.set(
      flowerCore.position.x + Math.cos(a) * 0.034 * S,
      flowerCore.position.y + Math.sin(a) * 0.034 * S,
      flowerCore.position.z + 0.006 * S
    );
    pet.rotation.set(0, 0.65, a - Math.PI * 0.5);
    animGroup.add(pet);
  }
  petalGeo.dispose();

  if (hasLanternAndCrow) {
    const lantX = -L.crossHalfW * 0.84;
    const lantTopY = L.crossY - 0.16 * S;
    const lantH = 0.24 * S;
    const rLant = 0.078 * S;

    makeStrutBetween('lantern_chain', [lantX, L.crossY - 0.01 * S, -0.015 * S], [lantX, lantTopY, -0.015 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.018 * S });

    const lantCapGeo = makeLatheProfile([
      [0, 0], [rLant * 1.18, 0], [rLant * 1.12, 0.032 * S], [rLant * 0.52, 0.078 * S], [0, 0.088 * S]
    ], 12);
    const lantCap = markNamedPart(makeMesh('farm_lantern_cap', lantCapGeo, matBrass));
    lantCap.position.set(lantX, lantTopY - 0.068 * S, -0.015 * S);
    animGroup.add(lantCap);
    lantCapGeo.dispose();

    const lantBaseGeo = makeLatheProfile([
      [0, 0], [rLant * 0.92, 0], [rLant * 1.08, 0.032 * S], [rLant * 0.98, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const lantBase = makeMesh('farm_lantern_base', lantBaseGeo, matBrass);
    lantBase.position.set(lantX, lantTopY - lantH - 0.055 * S, -0.015 * S);
    animGroup.add(lantBase);
    lantBaseGeo.dispose();

    const lantGlass = makeMesh('farm_lantern_glass', new THREE.CylinderGeometry(rLant * 0.86, rLant * 0.78, lantH * 0.84, 12), matGlass, false);
    lantGlass.position.set(lantX, lantTopY - 0.068 * S - lantH * 0.42, -0.015 * S);
    animGroup.add(lantGlass);

    const flameGeo = makeLatheProfile([
      [0, 0], [rLant * 0.36, 0.02 * S], [rLant * 0.42, 0.055 * S], [rLant * 0.22, 0.105 * S], [0, 0.135 * S]
    ], 10);
    const flameCore = markNamedPart(makeMesh('farm_lantern_flame', flameGeo, matLanternCore, false));
    flameCore.position.set(lantX, lantTopY - lantH - 0.012 * S, -0.015 * S);
    animGroup.add(flameCore);
    flameGeo.dispose();

    for (let g = 0; g < 4; g++) {
      const a = (g / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = lantX + Math.cos(a) * (rLant * 0.98);
      const gz = -0.015 * S + Math.sin(a) * (rLant * 0.98);
      makeStrutBetween(`lantern_guard_${g}`, [gx, lantTopY - 0.058 * S, gz], [gx, lantTopY - lantH - 0.020 * S, gz], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
    }

    const crowX = L.crossHalfW * 0.78;
    const crowY = L.crossY + L.rCross + 0.088 * S;
    const crowZ = -0.015 * S;
    const crowBody = markNamedPart(makeMesh('perched_crow_body', makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.92, scaleY: 0.96, scaleZ: 1.32, seed: 5 }), matCrow));
    crowBody.position.set(crowX, crowY, crowZ);
    crowBody.rotation.set(-0.22, -0.35, 0);
    animGroup.add(crowBody);

    const crowHead = makeMesh('perched_crow_head', makeSmoothBlob(0.060 * S, { wSeg: 10, hSeg: 8, amp: 0.04 }), matCrow);
    crowHead.position.set(crowX - 0.025 * S, crowY + 0.082 * S, crowZ + 0.062 * S);
    animGroup.add(crowHead);

    const beakGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.014 * S, 0.042 * S], [0, 0.068 * S]], 8);
    const crowBeak = makeMesh('perched_crow_beak', beakGeo, matBeak);
    crowBeak.position.set(crowX - 0.045 * S, crowY + 0.076 * S, crowZ + 0.108 * S);
    crowBeak.rotation.set(Math.PI * 0.52, 0, 0.35);
    animGroup.add(crowBeak);
    beakGeo.dispose();

    const crowTail = makeMesh('perched_crow_tail', makeBeveledExtrude([[-0.032 * S, 0], [0.032 * S, 0], [0.048 * S, -0.11 * S], [-0.048 * S, -0.11 * S]], 0.014 * S, 0.004 * S, { axis: 'y' }), matCrow);
    crowTail.position.set(crowX + 0.035 * S, crowY - 0.03 * S, crowZ - 0.085 * S);
    crowTail.rotation.set(-0.35, -0.35, 0);
    animGroup.add(crowTail);

    for (const sgn of [-1, 1]) {
      const wing = makeMesh(`perched_crow_wing_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.085 * S, 0.145 * S, 0.012 * S, 1, 2.4), matCrow);
      wing.position.set(crowX + sgn * 0.068 * S, crowY + 0.005 * S, crowZ - 0.012 * S);
      wing.rotation.set(-0.22, -0.35, sgn * 0.18);
      animGroup.add(wing);

      makeStrutBetween(`crow_leg_${sgn > 0 ? 'l' : 'r'}`, [crowX + sgn * 0.032 * S, crowY - 0.055 * S, crowZ], [crowX + sgn * 0.034 * S, L.crossY + L.rCross * 0.72, crowZ], 0.010 * S, matBeak, { parent: animGroup, embed: 0.014 * S });
    }
  }

  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0.015 * S, L.hatTopY, -0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('familiar_perch', animGroup, [L.crossHalfW * 0.78, L.crossY + L.rCross, -0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_scarecrow_main',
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