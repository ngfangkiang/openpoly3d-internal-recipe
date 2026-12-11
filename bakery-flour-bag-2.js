// Asset: bakery_flour_bag | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan rolled-cuff bakery flour sack with overflowing flour mound, twine & wax-sealed tag, and optional wooden scoop + wheat sprigs.

export const meta = {
  id: 'bakery_flour_bag',
  name: 'Bakery Flour Bag',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_ingredient', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['bakery', 'flour', 'bag', 'sack', 'food', 'kitchen', 'ingredient', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp anchor for carrying or picking up the flour bag',
    top_stack: 'Top rim anchor for placing small bakery props or ingredient bowls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_burlap',
      options: ['artisan_burlap', 'french_linen', 'wholegrain_kraft']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillLevel: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.45,
      max: 1.0,
      step: 0.05
    },
    hasWoodenScoop: {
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
      label: 'Artisan Bakery Sack',
      values: { colorway: 'artisan_burlap', accentColor: '', fillLevel: 0.78, hasWoodenScoop: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Half-Full Bag',
      values: { colorway: 'wholegrain_kraft', accentColor: '', fillLevel: 0.45, hasWoodenScoop: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Miller Sack',
      values: { colorway: 'french_linen', accentColor: '', fillLevel: 1.0, hasWoodenScoop: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Hearth Night Sack',
      values: { colorway: 'artisan_burlap', accentColor: '#FF9E2C', fillLevel: 0.85, hasWoodenScoop: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Scoopless French Flour',
      values: { colorway: 'french_linen', accentColor: '#C93B4B', fillLevel: 0.65, hasWoodenScoop: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'artisan_sourdough_loaf',
    'wooden_rolling_pin_set',
    'bakery_butter_crock',
    'woven_bread_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
    makeRoundedBox, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_burlap', 'french_linen', 'wholegrain_kraft'], 'artisan_burlap');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillLevel = clamp(options.fillLevel, 0.45, 1.0, 0.78);
  const hasWoodenScoop = options.hasWoodenScoop !== undefined ? Boolean(options.hasWoodenScoop) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, fillLevel, hasWoodenScoop, nightMode, scale: S });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    artisan_burlap: {
      sack: '#D8BC94',
      cuff: '#E3CAA5',
      flour: '#FFF7EA',
      twine: '#A67A48',
      wood: '#A67342',
      brass: '#D4A24C',
      seal: '#C93B4B',
      wheat: '#DFB14B',
      tagBg: '#F6E8CE',
      ink: '#6B3426'
    },
    french_linen: {
      sack: '#E8E1D3',
      cuff: '#F2ECE0',
      flour: '#FCFBF7',
      twine: '#9C7B56',
      wood: '#855834',
      brass: '#D4A24C',
      seal: '#2F6FD6',
      wheat: '#E4BA58',
      tagBg: '#FAF5E8',
      ink: '#244A85'
    },
    wholegrain_kraft: {
      sack: '#BC9062',
      cuff: '#CAA072',
      flour: '#F5E7CE',
      twine: '#7C5633',
      wood: '#946236',
      brass: '#C8854B',
      seal: '#3B8C5A',
      wheat: '#D9A744',
      tagBg: '#EFE0C2',
      ink: '#2B5B3E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_burlap;
  const sealHex = resolveHex(accentColor, pal.seal);

  const sackH = (0.34 + 0.07 * fillLevel) * S;
  const rBase = 0.140 * S;
  const rBelly = (0.168 + 0.022 * fillLevel) * S;
  const rWaist = 0.136 * S;
  const rTop = 0.152 * S;
  const zSquash = 0.74;
  const twineY = sackH * 0.73;
  const cuffBotY = sackH * 0.75;
  const cuffTopY = sackH * 1.03;
  const moundY = sackH * (0.78 + 0.14 * fillLevel);

  const L = strictLayout({
    S, sackH, rBase, rBelly, rWaist, rTop, zSquash,
    twineY, cuffBotY, cuffTopY, moundY, fillLevel, hasWoodenScoop
  });

  const matSack = makeMat('mat_flour_sack', 'primary_surface', {
    color: pal.sack, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matCuff = makeMat('mat_flour_cuff', 'cloth_accent', {
    color: pal.cuff, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matFlour = makeMat('mat_flour_powder', 'organic_skin', {
    color: pal.flour, roughness: 0.90, metalness: 0.0, aoMode: 'warm'
  });
  const matTwine = makeMat('mat_sack_twine', 'secondary_trim', {
    color: pal.twine, roughness: 0.82, metalness: 0.0, microKind: 'woven_basket'
  });
  const matWood = makeMat('mat_scoop_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.66, metalness: 0.02
  });
  const matBrass = makeMat('mat_bakery_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWheat = makeMat('mat_wheat_stalk', 'secondary_trim', {
    color: pal.wheat, roughness: 0.72, metalness: 0.02
  });
  const matTag = makeMat('mat_bakery_tag', 'cloth_accent', {
    color: pal.tagBg, roughness: 0.78, metalness: 0.0
  });
  const matWaxSeal = makeMat('mat_bakery_wax_seal', 'emissive_core', {
    color: sealHex, roughness: 0.16, metalness: 0.08,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.15 : 0.0,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.0,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_burlap;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_flour_sack) matByName.mat_flour_sack.color.set(p.sack);
    if (matByName.mat_flour_cuff) matByName.mat_flour_cuff.color.set(p.cuff);
    if (matByName.mat_flour_powder) matByName.mat_flour_powder.color.set(p.flour);
    if (matByName.mat_sack_twine) matByName.mat_sack_twine.color.set(p.twine);
    if (matByName.mat_scoop_wood) matByName.mat_scoop_wood.color.set(p.wood);
    if (matByName.mat_bakery_brass) matByName.mat_bakery_brass.color.set(p.brass);
    if (matByName.mat_wheat_stalk) matByName.mat_wheat_stalk.color.set(p.wheat);
    if (matByName.mat_bakery_tag) matByName.mat_bakery_tag.color.set(p.tagBg);
    if (matByName.mat_bakery_wax_seal) {
      matByName.mat_bakery_wax_seal.color.set(sHex);
      setDayEmissive(matByName.mat_bakery_wax_seal, sHex, 0.0);
      setNightEmissive(matByName.mat_bakery_wax_seal, sHex, 1.15);
    }
  });

  const evalSackR = (y) => {
    const u = Math.max(0, Math.min(1, y / L.sackH));
    if (u < 0.34) {
      const t = u / 0.34;
      return L.rBase + (L.rBelly - L.rBase) * Math.sin(t * Math.PI * 0.5);
    }
    if (u < 0.75) {
      const t = (u - 0.34) / 0.41;
      return L.rBelly - (L.rBelly - L.rWaist) * (0.5 - 0.5 * Math.cos(t * Math.PI));
    }
    const t = (u - 0.75) / 0.25;
    return L.rWaist + (L.rTop - L.rWaist) * t;
  };

  // Primary: plump oval-section flour sack body with recessed top flour bowl
  const sackPairs = [[0, 0], [L.rBase * 0.90, 0]];
  for (let i = 1; i <= 12; i++) {
    const y = (i / 12) * L.sackH;
    sackPairs.push([evalSackR(y), y]);
  }
  sackPairs.push([L.rTop * 0.86, L.sackH], [L.rWaist * 0.78, L.sackH * 0.84], [0, L.sackH * 0.82]);
  const sackGeo = makeLatheProfile(sackPairs, 22, [1.0, 1.0, L.zSquash]);
  const sackMesh = markNamedPart(makeMesh('flour_sack_body', sackGeo, matSack));
  animGroup.add(sackMesh);
  sackGeo.dispose();

  // Rolled-down chunky burlap collar cuff around top rim
  const cuffPairs = [
    [L.rTop * 0.84, L.sackH * 0.90],
    [L.rTop * 0.88, L.cuffTopY],
    [L.rTop + 0.016 * S, L.cuffTopY + 0.005 * S],
    [L.rTop + 0.025 * S, L.sackH * 0.94],
    [L.rWaist + 0.024 * S, L.sackH * 0.83],
    [L.rWaist + 0.014 * S, L.cuffBotY],
    [L.rWaist * 0.98, L.cuffBotY + 0.012 * S],
    [L.rTop * 0.84, L.sackH * 0.90]
  ];
  const cuffGeo = makeLatheProfile(cuffPairs, 22, [1.0, 1.0, L.zSquash]);
  const cuffMesh = markNamedPart(makeMesh('flour_sack_cuff', cuffGeo, matCuff));
  animGroup.add(cuffMesh);
  cuffGeo.dispose();

  // Subtle folded cloth ripples around the rolled cuff
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI + (rand() - 0.5) * 0.15;
    const pts = [];
    for (let k = 0; k <= 4; k++) {
      const a = ang + (k - 2) * 0.14;
      const y = L.sackH * 0.88 + Math.sin(k * 0.8) * 0.010 * S;
      const rx = L.rTop + 0.022 * S;
      const rz = rx * L.zSquash;
      pts.push([Math.cos(a) * rx, y, Math.sin(a) * rz]);
    }
    const foldGeo = makeTaperedTube(pts, [0.004 * S, 0.010 * S, 0.004 * S], 8, 6);
    animGroup.add(makeMesh(`cuff_fold_${i + 1}`, foldGeo, matCuff));
    foldGeo.dispose();
  }

  // Four pinched lower burlap corner ears resting safely above y = 0
  const earGeo = makeSmoothBlob(0.036 * S, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.85, seed: 11
  });
  for (const [eName, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
    const ear = makeMesh(`sack_ear_${eName}`, earGeo, matSack);
    ear.position.set(sx * L.rBase * 0.86, 0.034 * S, sz * L.rBase * L.zSquash * 0.76);
    ear.rotation.set(sz * 0.18, sx * sz * 0.42, -sx * 0.28);
    animGroup.add(ear);
  }
  earGeo.dispose();

  // Left & right vertical stitched side seams
  for (const [sTag, sgn] of [['l', 1], ['r', -1]]) {
    const seamPts = [];
    for (let k = 0; k <= 7; k++) {
      const y = 0.036 * S + (k / 7) * (L.cuffBotY - 0.036 * S);
      seamPts.push([sgn * (evalSackR(y) + 0.003 * S), y, 0]);
    }
    const seamGeo = makeTaperedTube(seamPts, 0.0065 * S, 10, 6);
    animGroup.add(makeMesh(`sack_seam_${sTag}`, seamGeo, matCuff));
    seamGeo.dispose();
  }

  // Overflowing soft flour mound inside the rolled cuff
  const rMound = L.rTop * 0.90;
  const moundMainGeo = makeSmoothBlob(rMound, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.2,
    scaleX: 1.0, scaleY: 0.40 + 0.30 * L.fillLevel, scaleZ: L.zSquash * 0.96, seed: 23
  });
  const moundMain = markNamedPart(makeMesh('flour_mound_main', moundMainGeo, matFlour));
  moundMain.position.set(0, L.moundY, 0);
  animGroup.add(moundMain);
  moundMainGeo.dispose();

  const crestGeo = makeSmoothBlob(rMound * 0.56, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.4, scaleX: 1.05, scaleY: 0.48, scaleZ: 0.86, seed: 37
  });
  for (const [ci, cx, cy, cz, sc] of [
    [1, -0.036 * S, 0.022 * S * L.fillLevel, 0.014 * S, 1.0],
    [2, 0.042 * S, 0.016 * S * L.fillLevel, -0.018 * S, 0.88]
  ]) {
    const crest = makeMesh(`flour_mound_crest_${ci}`, crestGeo, matFlour);
    crest.position.set(cx, L.moundY + cy, cz);
    crest.scale.setScalar(sc);
    crest.rotation.y = ci * 1.1;
    animGroup.add(crest);
  }
  crestGeo.dispose();

  // Floor-resting spilled flour puffs near front-right corner
  const spillGeo = makeSmoothBlob(0.032 * S, {
    wSeg: 10, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.25, scaleY: 0.24, scaleZ: 1.10, seed: 51
  });
  for (const [si, sx, sz, sc] of [
    [1, -L.rBase * 0.88, L.rBase * L.zSquash * 1.08, 1.0],
    [2, -L.rBase * 0.54, L.rBase * L.zSquash * 1.24, 0.72],
    [3, -L.rBase * 1.12, L.rBase * L.zSquash * 0.76, 0.58]
  ]) {
    const spill = makeMesh(`flour_spill_${si}`, spillGeo, matFlour);
    spill.position.set(sx, 0.008 * S * sc, sz);
    spill.scale.setScalar(sc);
    spill.rotation.y = si * 1.4;
    animGroup.add(spill);
  }
  spillGeo.dispose();

  // Double-wrapped hemp twine cinch rope around waist below cuff
  const rTwineX = evalSackR(L.twineY) + 0.007 * S;
  const rTwineZ = rTwineX * L.zSquash;
  for (let b = 0; b < 2; b++) {
    const pts = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const wave = (b === 0 ? 1 : -1) * Math.sin(a * 2 + 0.6) * 0.006 * S;
      pts.push([Math.cos(a) * rTwineX, L.twineY + (b === 0 ? 0.007 * S : -0.007 * S) + wave, Math.sin(a) * rTwineZ]);
    }
    const twineGeo = makeTaperedTube(pts, 0.0075 * S, 24, 6, { closed: true });
    animGroup.add(makeMesh(`sack_twine_band_${b + 1}`, twineGeo, matTwine));
    twineGeo.dispose();
  }

  // Asymmetric front-left twine knot, dangling tails & wax-sealed bakery tag (strictly outside belly radius)
  const knotAng = 1.98;
  const knotX = Math.cos(knotAng) * (rTwineX + 0.008 * S);
  const knotZ = Math.sin(knotAng) * (rTwineZ + 0.008 * S);
  const knotGeo = makeSmoothBlob(0.017 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.15, scaleY: 0.90, scaleZ: 0.95, seed: 63 });
  const knotMesh = markNamedPart(makeMesh('twine_knot', knotGeo, matTwine));
  knotMesh.position.set(knotX, L.twineY, knotZ);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const maxBellyZAtKnot = Math.sin(knotAng) * (L.rBelly * L.zSquash) + 0.016 * S;
  const maxBellyXAtKnot = Math.cos(knotAng) * L.rBelly - 0.012 * S;
  const tail1Pts = [
    [knotX, L.twineY, knotZ],
    [maxBellyXAtKnot - 0.012 * S, L.twineY - 0.045 * S, maxBellyZAtKnot + 0.006 * S],
    [maxBellyXAtKnot - 0.022 * S, L.twineY - 0.105 * S, maxBellyZAtKnot + 0.010 * S]
  ];
  const tail2Pts = [
    [knotX, L.twineY, knotZ],
    [maxBellyXAtKnot + 0.018 * S, L.twineY - 0.040 * S, maxBellyZAtKnot + 0.008 * S],
    [maxBellyXAtKnot + 0.024 * S, L.twineY - 0.088 * S, maxBellyZAtKnot + 0.012 * S]
  ];
  for (const [ti, tPts] of [[1, tail1Pts], [2, tail2Pts]]) {
    const tGeo = makeTaperedTube(tPts, [0.006 * S, 0.005 * S, 0.003 * S], 10, 6);
    animGroup.add(makeMesh(`twine_tail_${ti}`, tGeo, matTwine));
    tGeo.dispose();
  }

  // Hanging parchment bakery tag + brass grommet + glossy wax seal
  const tagGroup = makeGroup('bakery_tag_group');
  tagGroup.position.set(maxBellyXAtKnot - 0.004 * S, L.twineY - 0.068 * S, maxBellyZAtKnot + 0.014 * S);
  tagGroup.rotation.set(-0.08, -0.38, -0.14);
  animGroup.add(tagGroup);

  const tagGeo = makeRoundedBox(0.054 * S, 0.074 * S, 0.009 * S, 0.0035 * S, 1, 2.4);
  const tagMesh = markNamedPart(makeMesh('bakery_hang_tag', tagGeo, matTag));
  tagGroup.add(tagMesh);
  tagGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.0075 * S, 0.0028 * S, 6, 12);
  const eyeletMesh = makeMesh('tag_eyelet', eyeletGeo, matBrass);
  eyeletMesh.position.set(0, 0.024 * S, 0.003 * S);
  tagGroup.add(eyeletMesh);
  eyeletGeo.dispose();

  const waxGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.017 * S, 0.004 * S], [0.013 * S, 0.008 * S], [0, 0.009 * S]
  ], 14);
  const waxMesh = markNamedPart(makeMesh('tag_wax_seal', waxGeo, matWaxSeal));
  waxMesh.rotation.x = Math.PI * 0.5;
  waxMesh.position.set(0, -0.010 * S, 0.0035 * S);
  tagGroup.add(waxMesh);
  waxGeo.dispose();

  // Front & back artisan bakery stamp decals
  const matFrontDecal = makeCanvasDecal('mat_flour_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(38, 38, w - 76, h - 76);

    ctx2d.fillStyle = sealHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.30, 52, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFF7EA';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.30 + 30);
    ctx2d.lineTo(w * 0.5, h * 0.30 - 30);
    ctx2d.stroke();
    for (let k = -1; k <= 1; k++) {
      const gy = h * 0.30 + k * 14;
      ctx2d.fillStyle = '#FFF7EA';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 - 12, gy, 9, 5, -0.5, 0, Math.PI * 2);
      ctx2d.ellipse(w * 0.5 + 12, gy, 9, 5, 0.5, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.ink;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.fillText('FLOUR', w * 0.5, h * 0.58, w - 110);
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('ARTISAN BAKERY', w * 0.5, h * 0.72, w - 110);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('TYPE 55 · 5 KG', w * 0.5, h * 0.84, w - 120);
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0 });

  mountSurfaceDecal('flour_front_label', sackMesh, matFrontDecal, [L.rBelly * 1.12, L.sackH * 0.50], {
    face: '+z',
    offsetUV: [0.008 * S, -0.025 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_flour_back_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.ink;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.fillText('STONE MILLED', w * 0.5, h * 0.44, w * 0.68);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('EST. 1924', w * 0.5, h * 0.60, w * 0.64);
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0, clipCircle: true });

  mountSurfaceDecal('flour_back_stamp', sackMesh, matBackDecal, [L.rBelly * 0.64, L.rBelly * 0.64], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, -0.020 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Optional structure: turned wooden flour scoop + tucked golden wheat sprigs
  if (hasWoodenScoop) {
    const scoopGroup = makeGroup('wooden_scoop_group');
    scoopGroup.position.set(0.032 * S, L.moundY + 0.032 * S * L.fillLevel, 0.008 * S);
    scoopGroup.rotation.set(0.28, -0.42, -0.52);
    animGroup.add(scoopGroup);

    const bowlGeo = makeLatheProfile([
      [0, -0.055 * S], [0.034 * S, -0.052 * S], [0.044 * S, -0.015 * S],
      [0.042 * S, 0.045 * S], [0.034 * S, 0.050 * S], [0.030 * S, -0.032 * S], [0, -0.038 * S]
    ], 16, [1.0, 1.0, 0.88]);
    const bowlMesh = markNamedPart(makeMesh('scoop_bowl', bowlGeo, matWood));
    scoopGroup.add(bowlMesh);
    bowlGeo.dispose();

    const scoopFlourGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 1.0, scaleY: 0.65, scaleZ: 0.86, seed: 79
    });
    const scoopFlour = makeMesh('scoop_flour_heap', scoopFlourGeo, matFlour);
    scoopFlour.position.set(0, 0.012 * S, 0);
    scoopGroup.add(scoopFlour);
    scoopFlourGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0.014 * S, 0.046 * S], [0.021 * S, 0.048 * S], [0.021 * S, 0.068 * S], [0.014 * S, 0.070 * S]
    ], 14));
    scoopGroup.add(makeMesh('scoop_ferrule', ferruleGeo, matBrass));
    ferruleGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, 0.066 * S], [0.014 * S, 0.066 * S], [0.012 * S, 0.095 * S],
      [0.018 * S, 0.145 * S], [0.016 * S, 0.172 * S], [0, 0.180 * S]
    ], 14);
    const handleMesh = markNamedPart(makeMesh('scoop_handle', handleGeo, matWood));
    scoopGroup.add(handleMesh);
    handleGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.011 * S, 0.003 * S, 6, 12);
    const ringMesh = makeMesh('scoop_hang_ring', ringGeo, matBrass);
    ringMesh.position.set(0, 0.186 * S, 0);
    scoopGroup.add(ringMesh);
    ringGeo.dispose();

    // Two golden wheat sprigs tucked behind the right-side twine band
    const wheatBaseX = rTwineX * 0.88;
    const wheatBaseZ = rTwineZ * 0.42;
    for (const [wi, dx, dz, leanX] of [[1, 0.0, 0.0, 0.032 * S], [2, -0.012 * S, 0.014 * S, 0.014 * S]]) {
      const stemPts = [
        [wheatBaseX + dx, L.twineY - 0.035 * S, wheatBaseZ + dz],
        [wheatBaseX + dx + leanX * 0.4, L.twineY + 0.045 * S, wheatBaseZ + dz + 0.010 * S],
        [wheatBaseX + dx + leanX, L.cuffTopY + 0.055 * S, wheatBaseZ + dz + 0.016 * S]
      ];
      const stemGeo = makeTaperedTube(stemPts, [0.0035 * S, 0.003 * S, 0.002 * S], 8, 6);
      animGroup.add(makeMesh(`wheat_stem_${wi}`, stemGeo, matWheat));
      stemGeo.dispose();

      const headGeo = makeSmoothBlob(0.014 * S, {
        wSeg: 8, hSeg: 8, amp: 0.14, freq: 4.0, scaleX: 0.72, scaleY: 2.15, scaleZ: 0.72, seed: 90 + wi
      });
      const headMesh = makeMesh(`wheat_head_${wi}`, headGeo, matWheat);
      headMesh.position.set(wheatBaseX + dx + leanX, L.cuffTopY + 0.068 * S, wheatBaseZ + dz + 0.016 * S);
      headMesh.rotation.set(0.14, wi * 0.5, -0.22 * wi);
      animGroup.add(headMesh);
      headGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.sackH * 0.50, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.cuffTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_flour_bag_main',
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