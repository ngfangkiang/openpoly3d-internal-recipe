// Asset: aluminum_tent_stakes | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'aluminum_tent_stakes',
  name: 'Aluminum Tent Stakes',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'camping_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'tent', 'stakes', 'aluminum', 'gear', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of bundled tent stakes for stacking lightweight camp accessories',
    slot_1: 'Front organizer mat slot holding the hero loose aluminum tent stake'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_red',
      options: ['alpine_red', 'forest_gold', 'arctic_cyan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stakeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    stakeCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasPullerAndPouch: {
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
      label: 'Alpine Red 6-Pack',
      values: { colorway: 'alpine_red', accentColor: '', stakeLength: 0.36, stakeCount: 6, hasPullerAndPouch: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight 4-Pack',
      values: { colorway: 'forest_gold', accentColor: '', stakeLength: 0.26, stakeCount: 4, hasPullerAndPouch: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition 8-Pack Kit',
      values: { colorway: 'arctic_cyan', accentColor: '', stakeLength: 0.48, stakeCount: 8, hasPullerAndPouch: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Glow Camp Bundle',
      values: { colorway: 'alpine_red', accentColor: '#00E5FF', stakeLength: 0.38, stakeCount: 6, hasPullerAndPouch: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Snow Stake Bundle',
      values: { colorway: 'forest_gold', accentColor: '#FF9E2C', stakeLength: 0.42, stakeCount: 8, hasPullerAndPouch: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_rubber_mallet',
    'canvas_dome_tent',
    'brass_camp_lantern',
    'paracord_guyline_spool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_red', 'forest_gold', 'arctic_cyan'], 'alpine_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stakeLength = clamp(options.stakeLength, 0.26, 0.48, 0.36);
  const stakeCountRaw = clampInt(options.stakeCount, 4, 8, 6);
  const stakeCount = stakeCountRaw <= 4 ? 4 : (stakeCountRaw >= 8 ? 8 : 6);
  const hasPullerAndPouch = options.hasPullerAndPouch !== undefined ? Boolean(options.hasPullerAndPouch) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stakeLength, stakeCount, hasPullerAndPouch, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    alpine_red: { alum: '#C93B4B', canvas: '#7A6B52', pouch: '#3B5E4A', leather: '#5A3A22', cord: '#FF9E2C', brass: '#D4A24C' },
    forest_gold: { alum: '#D4A24C', canvas: '#5E6B52', pouch: '#4A3C2C', leather: '#4B2E1A', cord: '#7CF25C', brass: '#C89B42' },
    arctic_cyan: { alum: '#2F88C8', canvas: '#5D6673', pouch: '#2E3A4D', leather: '#4D3829', cord: '#00E5FF', brass: '#B8C4D0' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_red;
  const cordHex = resolveHex(accentColor, pal.cord);

  const S = scaleVal;
  const rStake = 0.018 * S;
  const rPack = rStake * 1.08;
  const shaftLen = stakeLength * S;
  const tipLen = 0.044 * S;
  const headLen = 0.036 * S;
  const loopLen = 0.042 * S;
  const matH = 0.015 * S;
  const baseRowCount = stakeCount === 8 ? 4 : 3;
  const baseHalfSpan = (baseRowCount - 1) * rPack * 1.02;
  const bundleHalfD = baseHalfSpan + rPack;
  const zBundle = hasPullerAndPouch ? 0.022 * S : -0.024 * S;
  const zLoose = zBundle + bundleHalfD + rStake * 2.4 + 0.028 * S;
  const zRear = zBundle - bundleHalfD - 0.072 * S;
  const matW = shaftLen + tipLen + headLen + loopLen + 0.11 * S;
  const matD = hasPullerAndPouch
    ? (zLoose + rStake * 1.8) - (zRear - 0.068 * S) + 0.048 * S
    : (zLoose + rStake * 1.8) - (zBundle - bundleHalfD) + 0.075 * S;
  const matCenterZ = hasPullerAndPouch
    ? ((zLoose + rStake * 1.8) + (zRear - 0.068 * S)) * 0.5
    : ((zLoose + rStake * 1.8) + (zBundle - bundleHalfD)) * 0.5;
  const pyramidRows = stakeCount === 4 ? [3, 1] : (stakeCount === 6 ? [3, 2, 1] : [4, 3, 1]);
  const bundleTopY = matH + rPack + (pyramidRows.length - 1) * rPack * Math.sqrt(3) + rStake;

  const L = strictLayout({
    S, rStake, rPack, shaftLen, tipLen, headLen, loopLen, matH,
    baseRowCount, baseHalfSpan, bundleHalfD, zBundle, zLoose, zRear,
    matW, matD, matCenterZ, bundleTopY,
    rStrap: 0.0045 * S, rPouch: 0.036 * S, rHandle: 0.015 * S
  });

  const matAlum = makeMat('mat_stake_alum', 'primary_surface', {
    color: pal.alum, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matSteel = makeMat('mat_stake_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_stake_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCanvas = makeMat('mat_stake_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset
  });
  const matPouch = makeMat('mat_stake_pouch', 'cloth_accent', {
    color: pal.pouch, roughness: 0.68, metalness: 0.04, microKind: 'cloth'
  });
  const matLeather = makeMat('mat_stake_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
  });
  const matWood = makeMat('mat_puller_wood', 'wood_natural', {
    color: '#9C6B3F', roughness: 0.74, metalness: 0.02
  });
  const matCord = makeMat('mat_stake_cord', 'emissive_core', {
    color: cordHex, roughness: 0.34, metalness: 0.04,
    emissive: cordHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: cordHex, dayEmissiveIntensity: 0.16,
    nightEmissive: cordHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_red;
    const cHex = rHex(applied.accentColor, p.cord);
    if (matByName.mat_stake_alum) matByName.mat_stake_alum.color.set(p.alum);
    if (matByName.mat_stake_canvas) matByName.mat_stake_canvas.color.set(p.canvas);
    if (matByName.mat_stake_pouch) matByName.mat_stake_pouch.color.set(p.pouch);
    if (matByName.mat_stake_leather) matByName.mat_stake_leather.color.set(p.leather);
    if (matByName.mat_stake_brass) matByName.mat_stake_brass.color.set(p.brass);
    if (matByName.mat_stake_cord) {
      matByName.mat_stake_cord.color.set(cHex);
      setDayEmissive(matByName.mat_stake_cord, cHex, 0.16);
      setNightEmissive(matByName.mat_stake_cord, cHex, 1.40);
    }
  });

  const matGeo = makeRoundedBox(L.matW, L.matH, L.matD, 0.006 * S, 2, 2.3);
  const canvasMatMesh = markNamedPart(makeMesh('stake_canvas_mat', matGeo, matCanvas));
  canvasMatMesh.position.set(0, L.matH * 0.5, L.matCenterZ);
  animGroup.add(canvasMatMesh);
  matGeo.dispose();

  const hemGeo = makeRoundedBox(L.matW + 0.006 * S, L.matH * 1.18, 0.014 * S, 0.005 * S, 1, 2.4);
  for (const [hTag, hz] of [['front', L.matCenterZ + L.matD * 0.5 - 0.004 * S], ['back', L.matCenterZ - L.matD * 0.5 + 0.004 * S]]) {
    const hem = makeMesh(`canvas_hem_${hTag}`, hemGeo, matLeather);
    hem.position.set(0, L.matH * 0.58, hz);
    animGroup.add(hem);
  }
  hemGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.matH + 0.005 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cName = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.matW * 0.5 - 0.016 * S);
      const cz = L.matCenterZ + sz * (L.matD * 0.5 - 0.016 * S);
      const corner = makeMesh(`mat_corner_${cName}`, cornerGeo, matLeather);
      corner.position.set(cx, L.matH * 0.54, cz);
      animGroup.add(corner);

      const rivet = makeMesh(`mat_rivet_${cName}`, rivetGeo, matBrass);
      rivet.position.set(cx, L.matH + 0.003 * S, cz);
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const matPatchDecal = makeCanvasDecal('mat_gear_patch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3C2A1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AL-7075 Y-STAKE', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CAMPING GEAR KIT', w * 0.5, h * 0.72, w - 28);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.08 });

  mountSurfaceDecal('canvas_brand_patch', canvasMatMesh, matPatchDecal, [0.115 * S, 0.056 * S], {
    face: '+y',
    offsetUV: [L.matW * 0.5 - 0.082 * S, -(L.zLoose - L.matCenterZ)],
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const yBeamPts = [];
  const finHalfW = 0.0032 * S;
  const rCore = 0.0068 * S;
  for (let k = 0; k < 3; k++) {
    const a = (k * Math.PI * 2) / 3 + Math.PI * 0.5;
    const aPrev = a - Math.PI / 3;
    const ca = Math.cos(a), sa = Math.sin(a);
    const px = -sa, py = ca;
    yBeamPts.push([Math.cos(aPrev) * rCore, Math.sin(aPrev) * rCore]);
    yBeamPts.push([ca * L.rStake - px * finHalfW, sa * L.rStake - py * finHalfW]);
    yBeamPts.push([ca * L.rStake + px * finHalfW, sa * L.rStake + py * finHalfW]);
  }
  const stakeShaftGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yBeamPts, L.shaftLen, 0.0016 * S, {
    axis: 'x', cornerRadius: 0.0012 * S, bevelSegments: 1
  }));

  const stakeTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rStake * 0.66, 0], [L.rStake * 0.52, L.tipLen * 0.32],
    [L.rStake * 0.24, L.tipLen * 0.72], [0.0018 * S, L.tipLen], [0, L.tipLen]
  ], 10));

  const stakeHeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rStake * 0.88, 0], [L.rStake * 1.08, L.headLen * 0.24],
    [L.rStake * 0.62, L.headLen * 0.42], [L.rStake * 0.62, L.headLen * 0.62],
    [L.rStake * 1.12, L.headLen * 0.74], [L.rStake * 1.08, L.headLen * 0.90],
    [L.rStake * 0.72, L.headLen], [0, L.headLen]
  ], 12));

  const pullLoopPts = [
    [-L.shaftLen * 0.5 - L.headLen * 0.76, 0, -0.004 * S],
    [-L.shaftLen * 0.5 - L.headLen - L.loopLen * 0.48, 0.003 * S, -0.011 * S],
    [-L.shaftLen * 0.5 - L.headLen - L.loopLen, 0.004 * S, 0],
    [-L.shaftLen * 0.5 - L.headLen - L.loopLen * 0.48, 0.003 * S, 0.011 * S],
    [-L.shaftLen * 0.5 - L.headLen * 0.76, 0, 0.004 * S]
  ];
  const pullLoopGeo = makeTaperedTube(pullLoopPts, 0.0026 * S, 12, 6, { profile: 'round' });
  const glowBeadGeo = makeRoundedBox(0.013 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);

  const buildStakeInstance = (tag, px, py, pz, rotX, rotY) => {
    const g = new THREE.Group();
    g.name = `stake_group_${tag}`;
    g.position.set(px, py, pz);
    g.rotation.set(rotX, rotY, 0);

    const shaft = makeMesh(`stake_shaft_${tag}`, stakeShaftGeo, matAlum);
    g.add(shaft);

    const tip = makeMesh(`stake_tip_${tag}`, stakeTipGeo, matSteel);
    tip.rotation.z = -Math.PI * 0.5;
    tip.position.set(L.shaftLen * 0.5 - 0.008 * S, 0, 0);
    g.add(tip);

    const head = makeMesh(`stake_head_${tag}`, stakeHeadGeo, matAlum);
    head.rotation.z = Math.PI * 0.5;
    head.position.set(-L.shaftLen * 0.5 + 0.008 * S, 0, 0);
    g.add(head);

    const loop = makeMesh(`stake_cord_loop_${tag}`, pullLoopGeo, matCord, false);
    g.add(loop);

    const bead = makeMesh(`stake_glow_bead_${tag}`, glowBeadGeo, matCord, false);
    bead.position.set(-L.shaftLen * 0.5 - L.headLen - L.loopLen * 0.96, 0.004 * S, 0);
    g.add(bead);

    animGroup.add(g);
    return g;
  };

  let sIdx = 0;
  for (let row = 0; row < pyramidRows.length; row++) {
    const countInRow = pyramidRows[row];
    const yRow = L.matH + L.rPack + row * L.rPack * Math.sqrt(3);
    for (let i = 0; i < countInRow; i++) {
      sIdx += 1;
      const zOff = (i - (countInRow - 1) * 0.5) * (L.rPack * 2.04);
      const xJitter = (rand() - 0.5) * 0.008 * S;
      const rollJitter = (rand() - 0.5) * 0.22;
      const inst = buildStakeInstance(`b${sIdx}`, xJitter + 0.012 * S, yRow, L.zBundle + zOff, rollJitter, 0);
      if (sIdx === 1) markNamedPart(inst);
    }
  }

  const heroStake = buildStakeInstance('hero_loose', -0.020 * S, L.matH + L.rStake * 0.96, L.zLoose, 0.12, 0.06);
  markNamedPart(heroStake);

  stakeShaftGeo.dispose();
  stakeTipGeo.dispose();
  stakeHeadGeo.dispose();
  pullLoopGeo.dispose();
  glowBeadGeo.dispose();

  const strapClear = 0.005 * S;
  const topYStrap = L.bundleTopY + strapClear;
  const botYStrap = L.matH + 0.004 * S;
  const midYStrap = (botYStrap + topYStrap) * 0.54;
  const halfBaseW = L.bundleHalfD + strapClear;
  const halfMidW = L.bundleHalfD * 0.62 + strapClear;
  const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.010 * S, 0.026 * S, 0.003 * S, 1, 2.8));
  const bucklePinGeo = makeRoundedBox(0.016 * S, 0.005 * S, 0.005 * S, 0.0015 * S, 1, 2.4);

  for (const [bIdx, bx] of [[1, -L.shaftLen * 0.24], [2, L.shaftLen * 0.24]]) {
    const strapPts = [
      [bx, botYStrap, L.zBundle - halfBaseW],
      [bx, botYStrap, L.zBundle],
      [bx, botYStrap, L.zBundle + halfBaseW],
      [bx, midYStrap, L.zBundle + halfMidW],
      [bx, topYStrap, L.zBundle],
      [bx, midYStrap, L.zBundle - halfMidW]
    ];
    const strapGeo = makeTaperedTube(strapPts, L.rStrap, 20, 6, {
      closed: true, profile: 'strap', aspect: 2.2, normalHint: [1, 0, 0]
    });
    const strapMesh = makeMesh(`bundle_cinch_strap_${bIdx}`, strapGeo, matLeather);
    if (bIdx === 1) markNamedPart(strapMesh);
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckle = makeMesh(`bundle_strap_buckle_${bIdx}`, buckleFrameGeo, matBrass);
    buckle.position.set(bx, topYStrap + 0.003 * S, L.zBundle);
    animGroup.add(buckle);

    const pin = makeMesh(`bundle_strap_pin_${bIdx}`, bucklePinGeo, matSteel);
    pin.position.set(bx, topYStrap + 0.006 * S, L.zBundle);
    animGroup.add(pin);
  }
  buckleFrameGeo.dispose();
  bucklePinGeo.dispose();

  if (hasPullerAndPouch) {
    const pouchLen = Math.min(L.shaftLen * 0.56, 0.22 * S);
    const pouchX = -L.shaftLen * 0.22;
    const pouchBodyGeo = makeRoundedBox(pouchLen, L.rPouch * 1.15, L.rPouch * 2.1, 0.014 * S, 2, 2.35);
    const pouchBody = markNamedPart(makeMesh('stake_carry_pouch', pouchBodyGeo, matPouch));
    pouchBody.position.set(pouchX, L.matH + L.rPouch * 0.56, L.zRear);
    pouchBody.rotation.y = -0.04;
    animGroup.add(pouchBody);
    pouchBodyGeo.dispose();

    const cuffGeo = makeLatheProfile([
      [0, 0], [L.rPouch * 0.58, 0], [L.rPouch * 0.42, 0.016 * S],
      [L.rPouch * 0.72, 0.036 * S], [L.rPouch * 0.58, 0.038 * S], [0, 0.032 * S]
    ], 12);
    const cuff = makeMesh('pouch_drawstring_cuff', cuffGeo, matPouch);
    cuff.rotation.z = -Math.PI * 0.5;
    cuff.position.set(pouchX + pouchLen * 0.5 - 0.008 * S, L.matH + L.rPouch * 0.56, L.zRear);
    animGroup.add(cuff);
    cuffGeo.dispose();

    const pouchCordGeo = makeTaperedTube([
      [pouchX + pouchLen * 0.5 + 0.010 * S, L.matH + L.rPouch * 0.56, L.zRear - 0.008 * S],
      [pouchX + pouchLen * 0.5 + 0.046 * S, L.matH + L.rPouch * 0.44, L.zRear - 0.016 * S],
      [pouchX + pouchLen * 0.5 + 0.062 * S, L.matH + L.rPouch * 0.36, L.zRear],
      [pouchX + pouchLen * 0.5 + 0.046 * S, L.matH + L.rPouch * 0.44, L.zRear + 0.016 * S],
      [pouchX + pouchLen * 0.5 + 0.010 * S, L.matH + L.rPouch * 0.56, L.zRear + 0.008 * S]
    ], 0.0028 * S, 12, 6, { profile: 'round' });
    animGroup.add(makeMesh('pouch_drawstring_cord', pouchCordGeo, matCord, false));
    pouchCordGeo.dispose();

    const toggleGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5);
    const toggle = makeMesh('pouch_cord_toggle', toggleGeo, matCord, false);
    toggle.position.set(pouchX + pouchLen * 0.5 + 0.036 * S, L.matH + L.rPouch * 0.46, L.zRear);
    animGroup.add(toggle);
    toggleGeo.dispose();

    const pullerX = L.shaftLen * 0.24;
    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.rHandle * 1.5, 0.095 * S, 0.007 * S, 2, 2.35));
    const pullerHandle = markNamedPart(makeMesh('stake_puller_handle', handleGeo, matWood));
    pullerHandle.position.set(pullerX + 0.048 * S, L.matH + L.rHandle * 0.72, L.zRear);
    pullerHandle.rotation.y = 0.06;
    animGroup.add(pullerHandle);
    handleGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.rHandle * 1.15, 0.022 * S, 0.004 * S, 1, 2.8));
    const ferrule = makeMesh('stake_puller_ferrule', ferruleGeo, matBrass);
    ferrule.position.set(pullerX + 0.034 * S, L.matH + L.rHandle * 0.72, L.zRear);
    animGroup.add(ferrule);
    ferruleGeo.dispose();

    const hookGeo = makeTaperedTube([
      [pullerX + 0.038 * S, L.matH + L.rHandle * 0.72, L.zRear],
      [pullerX - 0.026 * S, L.matH + L.rHandle * 0.72, L.zRear],
      [pullerX - 0.048 * S, L.matH + L.rHandle * 0.72, L.zRear - 0.014 * S],
      [pullerX - 0.038 * S, L.matH + L.rHandle * 0.72, L.zRear - 0.030 * S],
      [pullerX - 0.022 * S, L.matH + L.rHandle * 0.72, L.zRear - 0.022 * S]
    ], 0.0052 * S, 14, 8, { profile: 'round' });
    animGroup.add(makeMesh('stake_puller_hook', hookGeo, matSteel));
    hookGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.bundleTopY, L.zBundle], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-0.020 * S, L.matH + L.rStake, L.zLoose], [0, 0, 0], {
    provides: 'tool',
    accepts: ['prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_tent_stakes_kit',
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