// Asset: card_squirrel_statue | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi playing-card squirrel statue on a stepped suit-emblem plinth.
// Static diorama prop with customizable card fan arch, tilted royal crown, and night glow.

export const meta = {
  id: 'card_squirrel_statue',
  name: 'Card Squirrel Statue',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'decorative_statue', 'customizable_colorway', 'night_accent_glow'],
  sceneTags: ['statue', 'squirrel', 'playing_card', 'boardgame', 'fairytale', 'trophy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown finial anchor for floating status icons or small props',
    front_entry: 'Front ground approach anchor facing the statue plaque',
    slot_1: 'Front-left plinth deck ledge for placing a small token or pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_gilded',
      options: ['ivory_gilded', 'crimson_royal', 'jade_antique']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    statueHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.85,
      max: 1.65,
      step: 0.05
    },
    cardFanCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 5,
      step: 1
    },
    hasCrown: {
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
      label: 'Ivory Gilded Ace',
      values: { colorway: 'ivory_gilded', accentColor: '', statueHeight: 1.25, cardFanCount: 3, hasCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Jade Figurine',
      values: { colorway: 'jade_antique', accentColor: '', statueHeight: 0.85, cardFanCount: 0, hasCrown: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Royal Throne Statue',
      values: { colorway: 'crimson_royal', accentColor: '', statueHeight: 1.60, cardFanCount: 5, hasCrown: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Gala Illuminated',
      values: { colorway: 'crimson_royal', accentColor: '#00E5FF', statueHeight: 1.30, cardFanCount: 3, hasCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Uncrowned Fan Arch Statue',
      values: { colorway: 'jade_antique', accentColor: '#FF9E2C', statueHeight: 1.15, cardFanCount: 5, hasCrown: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'playing_card_archway',
    'acorn_brass_trophy',
    'checkered_garden_pedestal',
    'wooden_dice_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeVinylHead, evalVinylHeadPoint, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_gilded', 'crimson_royal', 'jade_antique'], 'ivory_gilded');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const statueHeight = clamp(options.statueHeight, 0.85, 1.65, 1.25);
  const cardFanCount = clampInt(options.cardFanCount, 0, 5, 3);
  const hasCrown = options.hasCrown !== undefined ? Boolean(options.hasCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, statueHeight, cardFanCount, hasCrown, nightMode, scale: scaleVal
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
    ivory_gilded: {
      body: '#EFE7D8',
      belly: '#FFF8EC',
      plinth: '#6E4726',
      brass: '#D4A24C',
      suit: '#C93B4B',
      card: '#FFF6E5',
      iris: '#5B3A24',
      gem: '#FF9E2C'
    },
    crimson_royal: {
      body: '#C67B4E',
      belly: '#F6DFC6',
      plinth: '#3A414A',
      brass: '#E6B84C',
      suit: '#2F6FD6',
      card: '#F9F3E8',
      iris: '#23395B',
      gem: '#00E5FF'
    },
    jade_antique: {
      body: '#5E9E84',
      belly: '#D7EDE2',
      plinth: '#525964',
      brass: '#B88A44',
      suit: '#C93B4B',
      card: '#F4ECDD',
      iris: '#2E4C40',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_gilded;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const hRatio = statueHeight / 1.25;
  const footH = 0.032 * S;
  const plinthW = 0.64 * S;
  const plinthD = 0.60 * S;
  const plinthLowerH = 0.11 * S * (0.85 + 0.15 * hRatio);
  const plinthUpperW = plinthW - 0.092 * S;
  const plinthUpperD = plinthD - 0.092 * S;
  const plinthUpperH = 0.088 * S * (0.85 + 0.15 * hRatio);
  const plinthTopY = footH + plinthLowerH + plinthUpperH;

  const bodyH = 0.42 * S * hRatio;
  const rBody = 0.16 * S;
  const bodyBaseY = plinthTopY - 0.012 * S;
  const headH = 0.29 * S * (0.76 + 0.24 * hRatio);
  const headCenterY = bodyBaseY + bodyH + headH * 0.34;
  const headZ = 0.032 * S;

  const cardW = 0.25 * S;
  const cardH = 0.35 * S * (0.84 + 0.16 * hRatio);
  const cardD = 0.024 * S;
  const cardCenterY = bodyBaseY + bodyH * 0.50;
  const cardCenterZ = rBody + 0.082 * S;

  const fanCardW = 0.21 * S;
  const fanCardH = 0.36 * S * (0.86 + 0.14 * hRatio);
  const fanCardD = 0.018 * S;
  const fanOriginY = plinthTopY + 0.15 * S * hRatio;
  const fanOriginZ = -plinthUpperD * 0.33;

  const L = strictLayout({
    S, hRatio, footH, plinthW, plinthD, plinthLowerH,
    plinthUpperW, plinthUpperD, plinthUpperH, plinthTopY,
    bodyH, rBody, bodyBaseY, headH, headCenterY, headZ,
    cardW, cardH, cardD, cardCenterY, cardCenterZ,
    fanCardW, fanCardH, fanCardD, fanOriginY, fanOriginZ,
    cardFanCount, hasCrown
  });

  const matPlinth = makeMat('mat_statue_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBody = makeMat('mat_statue_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matBelly = makeMat('mat_statue_belly', 'secondary_trim', {
    color: pal.belly,
    roughness: 0.50,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_statue_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSuit = makeMat('mat_statue_suit', 'secondary_trim', {
    color: pal.suit,
    roughness: 0.36,
    metalness: 0.10
  });
  const matCard = makeMat('mat_statue_card', 'cloth_accent', {
    color: pal.card,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matGem = makeMat('mat_statue_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_gilded;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_statue_plinth) matByName.mat_statue_plinth.color.set(p.plinth);
    if (matByName.mat_statue_body) matByName.mat_statue_body.color.set(p.body);
    if (matByName.mat_statue_belly) matByName.mat_statue_belly.color.set(p.belly);
    if (matByName.mat_statue_brass) matByName.mat_statue_brass.color.set(p.brass);
    if (matByName.mat_statue_suit) matByName.mat_statue_suit.color.set(p.suit);
    if (matByName.mat_statue_card) matByName.mat_statue_card.color.set(p.card);
    if (matByName.mat_statue_gem) {
      matByName.mat_statue_gem.color.set(gHex);
      setDayEmissive(matByName.mat_statue_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_statue_gem, gHex, 1.35);
    }
  });

  // ---- 1. Stepped Plinth, Feet, Molding & Nameplate ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.012 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.068 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthD, 0.022 * S, 2, 2.4, 0.96));
  const plinthLower = markNamedPart(makeMesh('plinth_lower', plinthLowerGeo, matPlinth));
  plinthLower.position.set(0, L.footH + L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthUpperW + 0.036 * S, 0.022 * S, L.plinthUpperD + 0.036 * S, 0.008 * S, 2, 2.6));
  const trimBand = makeMesh('plinth_brass_molding', trimBandGeo, matBrass);
  trimBand.position.set(0, L.footH + L.plinthLowerH + 0.004 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperD, 0.018 * S, 2, 2.4, 0.97));
  const plinthUpper = markNamedPart(makeMesh('plinth_upper', plinthUpperGeo, matPlinth));
  plinthUpper.position.set(0, L.footH + L.plinthLowerH + L.plinthUpperH * 0.5, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  // Front brass plaque + decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.066 * S, 0.022 * S, 0.006 * S, 2, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.footH + L.plinthLowerH * 0.52, L.plinthD * 0.5 + 0.004 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ACE SQUIRREL', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.24 });
  mountSurfaceDecal('plinth_plaque_label', plaqueMesh, matPlaqueDecal, [0.225 * S, 0.050 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear ornate brass medallion (back_34 detail)
  const rearMedallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.012 * S], [0.036 * S, 0.022 * S], [0, 0.024 * S]
  ], 16));
  const rearMedallion = makeMesh('plinth_rear_medallion', rearMedallionGeo, matBrass);
  rearMedallion.rotation.x = -Math.PI * 0.5;
  rearMedallion.position.set(0, L.footH + L.plinthLowerH * 0.52, -L.plinthD * 0.5 + 0.004 * S);
  animGroup.add(rearMedallion);
  rearMedallionGeo.dispose();

  // Four corner suit-gem bezels on upper plinth
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.038 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const pipCorners = [
    ['fl', -L.plinthUpperW * 0.36, L.plinthUpperD * 0.5 + 0.004 * S, 0],
    ['fr', L.plinthUpperW * 0.36, L.plinthUpperD * 0.5 + 0.004 * S, 0],
    ['bl', -L.plinthUpperW * 0.36, -L.plinthUpperD * 0.5 - 0.004 * S, Math.PI],
    ['br', L.plinthUpperW * 0.36, -L.plinthUpperD * 0.5 - 0.004 * S, Math.PI]
  ];
  for (const [tag, px, pz, ry] of pipCorners) {
    const bezel = makeMesh(`plinth_bezel_${tag}`, bezelGeo, matBrass);
    bezel.position.set(px, L.footH + L.plinthLowerH + L.plinthUpperH * 0.54, pz);
    bezel.rotation.y = ry;
    animGroup.add(bezel);

    const pip = makeMesh(`plinth_pip_${tag}`, pipGeo, matGem, false);
    pip.position.set(px, L.footH + L.plinthLowerH + L.plinthUpperH * 0.54, pz + (ry === 0 ? 0.010 * S : -0.010 * S));
    pip.rotation.y = Math.PI * 0.25;
    animGroup.add(pip);
  }
  bezelGeo.dispose();
  pipGeo.dispose();

  // Asymmetric decorative brass acorn token resting on plinth front-right corner
  const tokenGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.042 * S, 0.016 * S], [0.036 * S, 0.048 * S],
    [0.044 * S, 0.056 * S], [0.032 * S, 0.072 * S], [0.008 * S, 0.084 * S], [0, 0.086 * S]
  ], 14);
  const acornToken = markNamedPart(makeMesh('plinth_acorn_token', tokenGeo, matBrass));
  acornToken.position.set(-L.plinthUpperW * 0.34, L.plinthTopY - 0.006 * S, L.plinthUpperD * 0.27);
  acornToken.rotation.set(0.04, 0.35, -0.08);
  animGroup.add(acornToken);
  tokenGeo.dispose();

  // ---- 2. Sculpted Squirrel Torso, Ruff Collar & Haunches ----
  const torsoGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.88, 0.006 * S],
    [L.rBody * 1.04, L.bodyH * 0.22],
    [L.rBody * 0.96, L.bodyH * 0.48],
    [L.rBody * 0.78, L.bodyH * 0.74],
    [L.rBody * 0.58, L.bodyH * 0.92],
    [L.rBody * 0.42, L.bodyH],
    [0, L.bodyH + 0.008 * S]
  ], 22, [1.0, 1.0, 0.94]);
  const torsoMesh = markNamedPart(makeMesh('squirrel_torso', torsoGeo, matBody));
  torsoMesh.position.set(0, L.bodyBaseY, 0);
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  // Sculpted cream belly patch embedded smoothly on front torso
  const bellyGeo = makeSmoothBlob(L.rBody * 0.70, {
    wSeg: 14, hSeg: 12, amp: 0.02, freq: 2.0, scaleX: 0.92, scaleY: 1.32 * L.hRatio, scaleZ: 0.65, seed: 3
  });
  const bellyMesh = makeMesh('squirrel_belly', bellyGeo, matBelly);
  bellyMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.44, L.rBody * 0.44);
  animGroup.add(bellyMesh);
  bellyGeo.dispose();

  // Royal pleated card-guard ruff collar around neck
  const collarRingGeo = new THREE.TorusGeometry(L.rBody * 0.56, 0.028 * S, 10, 20);
  const collarRing = markNamedPart(makeMesh('squirrel_ruff_collar', collarRingGeo, matSuit));
  collarRing.rotation.x = Math.PI * 0.5 + 0.10;
  collarRing.position.set(0, L.bodyBaseY + L.bodyH * 0.94, 0.012 * S);
  animGroup.add(collarRing);
  collarRingGeo.dispose();

  const frillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.044 * S, 0.008 * S, 1, 2.4));
  const frillCount = 10;
  for (let i = 0; i < frillCount; i++) {
    const ang = (i / frillCount) * Math.PI * 2;
    const frill = makeMesh(`squirrel_collar_frill_${i + 1}`, frillGeo, i % 2 === 0 ? matBelly : matBrass);
    frill.position.set(
      Math.sin(ang) * L.rBody * 0.62,
      L.bodyBaseY + L.bodyH * 0.92,
      0.012 * S + Math.cos(ang) * L.rBody * 0.60
    );
    frill.rotation.set(0.22 * Math.cos(ang), ang, -0.22 * Math.sin(ang));
    animGroup.add(frill);
  }
  frillGeo.dispose();

  // Neck bridge cylinder deeply linking torso and head
  const neckGeo = makeLatheProfile([
    [0, 0], [L.rBody * 0.42, 0], [L.rBody * 0.36, 0.08 * S], [0, 0.08 * S]
  ], 12);
  const neckMesh = makeMesh('squirrel_neck_bridge', neckGeo, matBody);
  neckMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.90, L.headZ * 0.5);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  // Haunches & hind paws planted solidly on plinth top
  const haunchGeo = makeSmoothBlob(0.095 * S, {
    wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.2, scaleX: 0.85, scaleY: 1.05, scaleZ: 1.20, seed: 5
  });
  const hindPawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.044 * S, 0.145 * S, 0.016 * S, 2, 2.3));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const haunch = makeMesh(`squirrel_haunch_${side}`, haunchGeo, matBody);
    haunch.position.set(sx * (L.rBody * 0.78), L.bodyBaseY + 0.092 * S, -0.012 * S);
    haunch.rotation.y = sx * 0.18;
    animGroup.add(haunch);

    const hindPaw = markNamedPart(makeMesh(`squirrel_hind_paw_${side}`, hindPawGeo, matBody));
    hindPaw.position.set(sx * (L.rBody * 0.76), L.plinthTopY + 0.016 * S, 0.068 * S);
    hindPaw.rotation.y = sx * 0.28;
    animGroup.add(hindPaw);
  }
  haunchGeo.dispose();
  hindPawGeo.dispose();

  // ---- 3. Sculpted Squirrel Head, Cheeks, Eyes, Ears & Asymmetric Crown ----
  const headGeo = makeVinylHead(L.headH, 24);
  const headMesh = markNamedPart(makeMesh('squirrel_head', headGeo, matBody));
  headMesh.position.set(0, L.headCenterY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Chubby cheeks & cute muzzle
  const cheekGeo = makeSmoothBlob(L.headH * 0.24, {
    wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.08, scaleY: 0.88, scaleZ: 0.92, seed: 11
  });
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const pt = evalVinylHeadPoint(L.headH, sx * 34, -22, -0.012 * S);
    const cheek = makeMesh(`squirrel_cheek_${side}`, cheekGeo, matBelly);
    cheek.position.set(pt[0], L.headCenterY + pt[1], L.headZ + pt[2]);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const snoutPt = evalVinylHeadPoint(L.headH, 0, -14, -0.006 * S);
  const muzzleGeo = makeSmoothBlob(L.headH * 0.17, {
    wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.25, scaleY: 0.86, scaleZ: 1.05, seed: 13
  });
  const muzzle = makeMesh('squirrel_muzzle', muzzleGeo, matBelly);
  muzzle.position.set(snoutPt[0], L.headCenterY + snoutPt[1], L.headZ + snoutPt[2] + 0.014 * S);
  animGroup.add(muzzle);
  muzzleGeo.dispose();

  const noseGeo = makeSmoothBlob(L.headH * 0.068, {
    wSeg: 8, hSeg: 6, amp: 0.01, freq: 2.0, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.95, seed: 17
  });
  const nose = makeMesh('squirrel_nose', noseGeo, matSuit);
  nose.position.set(snoutPt[0], L.headCenterY + snoutPt[1] + L.headH * 0.042, L.headZ + snoutPt[2] + 0.044 * S);
  animGroup.add(nose);
  noseGeo.dispose();

  // Glossy stylized eyes seated into vinyl head surface
  const rEye = L.headH * 0.135;
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const eyePt = evalVinylHeadPoint(L.headH, sx * 27, 4, -0.008 * S);
    const eyeRes = buildStylizedEye(`squirrel_eye_${side}`, {
      radius: rEye,
      irisColor: pal.iris,
      scleraColor: '#FFFDF8',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      depthScale: 0.65,
      showLash: false,
      showEyelid: false
    });
    eyeRes.group.position.set(eyePt[0], L.headCenterY + eyePt[1], L.headZ + eyePt[2]);
    eyeRes.group.rotation.y = sx * 0.36;
    animGroup.add(eyeRes.group);
  }

  // Pointed tufted squirrel ears
  const earShape = [
    [0, 0], [0.042 * S, 0.025 * S], [0.036 * S, 0.095 * S], [0, 0.138 * S],
    [-0.036 * S, 0.095 * S], [-0.042 * S, 0.025 * S]
  ];
  const earOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earShape, 0.024 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const earInnerGeo = makeBeveledExtrude(
    earShape.map(([x, y]) => [x * 0.58, y * 0.62 + 0.016 * S]),
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  );
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const earPt = evalVinylHeadPoint(L.headH, sx * 44, 48, -0.018 * S);
    const earOuter = markNamedPart(makeMesh(`squirrel_ear_${side}`, earOuterGeo, matBody));
    earOuter.position.set(earPt[0], L.headCenterY + earPt[1], L.headZ + earPt[2]);
    earOuter.rotation.set(-0.12, sx * 0.24, -sx * (0.22 + (rand() - 0.5) * 0.05));
    animGroup.add(earOuter);

    const earInner = makeMesh(`squirrel_ear_inner_${side}`, earInnerGeo, matBelly);
    earInner.position.set(earPt[0], L.headCenterY + earPt[1], L.headZ + earPt[2] + 0.011 * S);
    earInner.rotation.copy(earOuter.rotation);
    animGroup.add(earInner);
  }
  earOuterGeo.dispose();
  earInnerGeo.dispose();

  // Optional asymmetric tilted royal playing-card crown (structure knob)
  if (hasCrown) {
    const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.078 * S, 0.056 * S], [0.064 * S, 0.062 * S], [0, 0.056 * S]
    ], 16));
    const crownPt = evalVinylHeadPoint(L.headH, 16, 76, -0.016 * S);
    const crownBand = markNamedPart(makeMesh('squirrel_crown', crownBandGeo, matBrass));
    crownBand.position.set(crownPt[0], L.headCenterY + crownPt[1], L.headZ + crownPt[2]);
    crownBand.rotation.set(0.06, 0.12, -0.18);
    animGroup.add(crownBand);
    crownBandGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.018 * S, 0.052 * S, 6)));
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const spire = makeMesh(`squirrel_crown_spire_${i + 1}`, spireGeo, matBrass);
      spire.position.set(Math.sin(a) * 0.062 * S, 0.070 * S, Math.cos(a) * 0.062 * S);
      crownBand.add(spire);
    }
    spireGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const crownGem = markNamedPart(makeMesh('squirrel_crown_gem', crownGemGeo, matGem, false));
    crownGem.position.set(0, 0.092 * S, 0);
    crownBand.add(crownGem);
    crownGemGeo.dispose();
  }

  // ---- 4. Iconic Plush S-Curved Squirrel Tail ----
  const tailPts = [
    [0, L.bodyBaseY + L.bodyH * 0.24, -L.rBody * 0.56],
    [0, L.bodyBaseY + L.bodyH * 0.30, -L.rBody * 1.18],
    [0, L.bodyBaseY + L.bodyH * 0.66, -L.rBody * 1.48],
    [0, L.bodyBaseY + L.bodyH * 1.06, -L.rBody * 1.38],
    [0, L.bodyBaseY + L.bodyH * 1.24, -L.rBody * 0.96],
    [0, L.bodyBaseY + L.bodyH * 1.12, -L.rBody * 0.66]
  ];
  const tailRadii = [0.058 * S, 0.098 * S, 0.132 * S, 0.142 * S, 0.114 * S, 0.056 * S];
  const tailGeo = makeTaperedTube(tailPts, tailRadii, 22, 14, {
    profile: 'round',
    capEnds: true,
    normalHint: [1, 0, 0]
  });
  const tailMesh = markNamedPart(makeMesh('squirrel_tail', tailGeo, matBody));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  // Sculpted cream tail stripe accent along inner curve
  const tailStripePts = [
    [0, L.bodyBaseY + L.bodyH * 0.38, -L.rBody * 1.12],
    [0, L.bodyBaseY + L.bodyH * 0.72, -L.rBody * 1.36],
    [0, L.bodyBaseY + L.bodyH * 1.06, -L.rBody * 1.24]
  ];
  const tailStripeGeo = makeTaperedTube(tailStripePts, [0.044 * S, 0.068 * S, 0.052 * S], 12, 10, {
    profile: 'round',
    capEnds: true,
    normalHint: [1, 0, 0]
  });
  const tailStripe = makeMesh('squirrel_tail_stripe', tailStripeGeo, matBelly);
  animGroup.add(tailStripe);
  tailStripeGeo.dispose();

  // ---- 5. Hero Held Playing Card, Pedestal Peg & Clasping Forearms ----
  const heroCardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.008 * S, 2, 2.8));
  const heroCard = markNamedPart(makeMesh('hero_playing_card', heroCardGeo, matCard));
  heroCard.position.set(0, L.cardCenterY, L.cardCenterZ);
  heroCard.rotation.set(-0.08, 0, 0.02);
  animGroup.add(heroCard);
  heroCardGeo.dispose();

  // Brass card-rest peg anchoring hero card firmly to upper plinth (zero floating)
  makeStrutBetween(
    'hero_card_support_peg',
    [0, L.plinthTopY - 0.010 * S, L.cardCenterZ - 0.010 * S],
    [0, L.cardCenterY - L.cardH * 0.44, L.cardCenterZ + 0.006 * S],
    [0.022 * S, 0.016 * S],
    matBrass,
    { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
  );

  // Crisp 256x384 Ace of Acorn-Spades front decal
  const matCardFrontDecal = makeCanvasDecal('mat_hero_card_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);

    // Corner Ace indices
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A', 46, 56, 36);
    ctx2d.fillText('A', w - 46, h - 54, 36);

    // Central spade-acorn emblem
    ctx2d.fillStyle = '#232830';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.28);
    ctx2d.bezierCurveTo(w * 0.84, h * 0.48, w * 0.78, h * 0.68, w * 0.5, h * 0.62);
    ctx2d.bezierCurveTo(w * 0.22, h * 0.68, w * 0.16, h * 0.48, w * 0.5, h * 0.28);
    ctx2d.fill();
    ctx2d.fillRect(w * 0.5 - 12, h * 0.58, 24, 52);

    // Gold inner acorn diamond highlight
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.40);
    ctx2d.lineTo(w * 0.58, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.58);
    ctx2d.lineTo(w * 0.42, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 384, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('hero_card_front_art', heroCard, matCardFrontDecal, [L.cardW * 0.90, L.cardH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: heroCard
  });

  // Ornate card back decal for back_34 fidelity
  const matCardBackDecal = makeCanvasDecal('mat_hero_card_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#8F2434';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#F5D68A';
    ctx2d.lineWidth = 4;
    for (let y = 40; y < h - 40; y += 44) {
      for (let x = 40; x < w - 40; x += 44) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, y - 14);
        ctx2d.lineTo(x + 14, y);
        ctx2d.lineTo(x, y + 14);
        ctx2d.lineTo(x - 14, y);
        ctx2d.closePath();
        ctx2d.stroke();
      }
    }
  }, { width: 256, height: 384, roughness: 0.46, metalness: 0.14 });

  mountSurfaceDecal('hero_card_back_art', heroCard, matCardBackDecal, [L.cardW * 0.90, L.cardH * 0.90], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: heroCard
  });

  // Clasping forelimbs & paws gripping left/right edges of hero playing card
  const forePawGeo = makeSmoothBlob(0.036 * S, {
    wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 0.82, scaleZ: 1.15, seed: 21
  });
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const armPts = [
      [sx * (L.rBody * 0.72), L.bodyBaseY + L.bodyH * 0.72, 0.015 * S],
      [sx * (L.rBody * 0.95), L.cardCenterY + 0.02 * S, L.cardCenterZ * 0.56],
      [sx * (L.cardW * 0.50 + 0.010 * S), L.cardCenterY + 0.01 * S, L.cardCenterZ + 0.004 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.044 * S, 0.036 * S, 0.028 * S], 12, 10, {
      profile: 'round',
      capEnds: true
    });
    const armMesh = markNamedPart(makeMesh(`squirrel_arm_${side}`, armGeo, matBody));
    animGroup.add(armMesh);
    armGeo.dispose();

    const paw = makeMesh(`squirrel_fore_paw_${side}`, forePawGeo, matBody);
    paw.position.set(sx * (L.cardW * 0.50 + 0.006 * S), L.cardCenterY + 0.01 * S, L.cardCenterZ + 0.012 * S);
    animGroup.add(paw);
  }
  forePawGeo.dispose();

  // ---- 6. Optional Fanned Playing-Card Throne Arch (Structure Knob) ----
  if (cardFanCount > 0) {
    // Brass cradle bar & post connecting card fan arch into upper plinth
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.056 * S, 0.068 * S, 0.012 * S, 2, 2.5));
    const cradle = markNamedPart(makeMesh('card_fan_cradle', cradleGeo, matBrass));
    cradle.position.set(0, L.plinthTopY + 0.020 * S, L.fanOriginZ);
    animGroup.add(cradle);
    cradleGeo.dispose();

    makeStrutBetween(
      'card_fan_pillar',
      [0, L.plinthTopY, L.fanOriginZ],
      [0, L.fanOriginY + 0.06 * S, L.fanOriginZ],
      [0.032 * S, 0.026 * S],
      matBrass,
      { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    );

    const fanCardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fanCardW, L.fanCardH, L.fanCardD, 0.006 * S, 2, 2.8));
    const fanPipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const maxSpreadRad = cardFanCount === 1 ? 0 : Math.min(0.88, 0.24 * (cardFanCount - 1));

    for (let i = 0; i < cardFanCount; i++) {
      const t = cardFanCount === 1 ? 0 : (i / (cardFanCount - 1)) * 2 - 1; // -1..+1
      const angZ = -t * maxSpreadRad;
      const zStagger = -Math.abs(t) * 0.022 * S - (i % 2) * 0.014 * S;
      const fanPivotX = Math.sin(-angZ) * 0.24 * S;
      const fanPivotY = L.fanOriginY + Math.cos(angZ) * 0.24 * S;

      const cardMesh = markNamedPart(makeMesh(`fan_card_${i + 1}`, fanCardGeo, i % 2 === 0 ? matCard : matSuit));
      cardMesh.position.set(fanPivotX, fanPivotY, L.fanOriginZ + zStagger);
      cardMesh.rotation.set(0.06, 0, angZ);
      animGroup.add(cardMesh);

      mountSurfaceDecal(`fan_card_back_${i + 1}`, cardMesh, matCardBackDecal, [L.fanCardW * 0.84, L.fanCardH * 0.84], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        parent: cardMesh
      });

      const suitPip = makeMesh(`fan_card_pip_${i + 1}`, fanPipGeo, i === Math.floor(cardFanCount / 2) ? matGem : matBrass, false);
      suitPip.position.set(0, L.fanCardH * 0.24, L.fanCardD * 0.5 + 0.008 * S);
      cardMesh.add(suitPip);

      // Bridge every fan card cleanly to the central brass cradle
      makeStrutBetween(
        `fan_card_arm_${i + 1}`,
        [0, L.plinthTopY + 0.032 * S, L.fanOriginZ],
        [fanPivotX * 0.65, fanPivotY - L.fanCardH * 0.28, L.fanOriginZ + zStagger],
        0.014 * S,
        matBrass,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }
    fanCardGeo.dispose();
    fanPipGeo.dispose();
  }

  // ---- 7. Sockets & Colliders ----
  const topY = L.headCenterY + L.headH * 0.52 + (hasCrown ? 0.11 * S : 0.02 * S);
  addSocket('top_stack', animGroup, [0, topY, L.headZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [L.plinthUpperW * 0.34, L.plinthTopY, L.plinthUpperD * 0.27], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthLower, plinthUpper], {
    name: 'col_statue_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([torsoMesh, headMesh, heroCard, tailMesh], {
    name: 'col_statue_sculpture',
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