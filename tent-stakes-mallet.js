// Asset: tent_stakes_mallet | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Grounded waxed-canvas camping stake roll with chunky rubber-head mallet, forged J-hook stakes, luminous night caps, and optional guyline spool.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'tent_stakes_mallet',
  name: 'Tent Stakes & Mallet Kit',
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
  affordances: ['placeable_floor', 'crafting_outdoor_station', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'mallet', 'tent_stakes', 'gear', 'tool', 'kit'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the unrolled canvas mat for stacking small camp accessories or lanterns',
    slot_1: 'Mallet handle grip anchor for equipping or staging the camping mallet tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_canvas',
      options: ['ranger_canvas', 'alpine_orange', 'heritage_leather']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    malletLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    stakeCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasGuylineSpool: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Canvas Camp Kit',
      values: { colorway: 'ranger_canvas', accentColor: '', malletLength: 0.36, stakeCount: 4, hasGuylineSpool: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Minimal Kit',
      values: { colorway: 'heritage_leather', accentColor: '', malletLength: 0.28, stakeCount: 2, hasGuylineSpool: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Basecamp Set',
      values: { colorway: 'alpine_orange', accentColor: '', malletLength: 0.46, stakeCount: 6, hasGuylineSpool: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Luminous Night Camp Kit',
      values: { colorway: 'alpine_orange', accentColor: '#00E5FF', malletLength: 0.38, stakeCount: 5, hasGuylineSpool: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Heritage Leather Trio',
      values: { colorway: 'heritage_leather', accentColor: '#FF9E2C', malletLength: 0.42, stakeCount: 3, hasGuylineSpool: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'canvas_dome_tent',
    'camp_brass_lantern',
    'folding_camp_stool',
    'firewood_bundle_axe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_canvas', 'alpine_orange', 'heritage_leather'], 'ranger_canvas');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const malletLength = clamp(options.malletLength, 0.28, 0.46, 0.36);
  const stakeCount = clampInt(options.stakeCount, 2, 6, 4);
  const hasGuylineSpool = options.hasGuylineSpool !== undefined ? Boolean(options.hasGuylineSpool) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, malletLength, stakeCount, hasGuylineSpool, nightMode, scale: scaleVal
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
    ranger_canvas: {
      canvas: '#4D6B4F',
      pocket: '#3E5740',
      leather: '#6E4427',
      wood: '#A67244',
      rubber: '#2E333B',
      steel: '#AEB9C6',
      brass: '#D4A24C',
      cord: '#E86A2C',
      glow: '#39FF88'
    },
    alpine_orange: {
      canvas: '#C95A2B',
      pocket: '#A3441E',
      leather: '#4B3629',
      wood: '#B68352',
      rubber: '#282C34',
      steel: '#BCC7D4',
      brass: '#E2B24E',
      cord: '#FFD13B',
      glow: '#00E5FF'
    },
    heritage_leather: {
      canvas: '#A88964',
      pocket: '#8C6E4C',
      leather: '#5A3620',
      wood: '#8A5A32',
      rubber: '#343840',
      steel: '#9DA8B5',
      brass: '#C9963E',
      cord: '#C93B4B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_canvas;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const malletLen = malletLength * S;
  const matW = (0.46 + stakeCount * 0.026) * S;
  const matD = Math.max(0.44 * S, malletLen + 0.10 * S);
  const matH = 0.022 * S;
  const rBolster = 0.044 * S;
  const rHead = 0.038 * S;
  const headW = 0.132 * S;
  const rHandle = 0.0155 * S;
  const rStake = 0.0085 * S;
  const stakeLen = 0.23 * S;
  const pocketW = matW * 0.48;
  const pocketD = 0.165 * S;
  const pocketH = 0.016 * S;
  const pocketCenterX = -matW * 0.21;
  const pocketCenterZ = -matD * 0.08;
  const malletX = matW * 0.26;
  const malletHeadZ = -matD * 0.24;

  const L = strictLayout({
    S, malletLen, matW, matD, matH, rBolster, rHead, headW, rHandle,
    rStake, stakeLen, pocketW, pocketD, pocketH, pocketCenterX, pocketCenterZ,
    malletX, malletHeadZ, stakeCount, hasGuylineSpool: hasGuylineSpool ? 1 : 0
  });

  const matCanvas = makeMat('mat_canvas_base', 'cloth_accent', {
    color: pal.canvas, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matPocket = makeMat('mat_canvas_pocket', 'cloth_accent', {
    color: pal.pocket, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_leather_strap', 'primary_surface', {
    color: pal.leather, roughness: 0.70, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matWood = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matRubber = makeMat('mat_rubber_head', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCord = makeMat('mat_cord_accent', 'cloth_accent', {
    color: pal.cord, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matGlow = makeMat('mat_glow_ring', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_canvas;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_canvas_base) matByName.mat_canvas_base.color.set(p.canvas);
    if (matByName.mat_canvas_pocket) matByName.mat_canvas_pocket.color.set(p.pocket);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.wood);
    if (matByName.mat_rubber_head) matByName.mat_rubber_head.color.set(p.rubber);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_cord_accent) matByName.mat_cord_accent.color.set(p.cord);
    if (matByName.mat_glow_ring) {
      matByName.mat_glow_ring.color.set(gHex);
      setDayEmissive(matByName.mat_glow_ring, gHex, 0.14);
      setNightEmissive(matByName.mat_glow_ring, gHex, 1.45);
    }
  });

  // 1. Waxed Canvas Roll-Up Mat & Rear Bolster
  const matGeo = makeRoundedBox(L.matW, L.matH, L.matD, 0.009 * S, 2, 2.35);
  const matMesh = markNamedPart(makeMesh('canvas_roll_mat', matGeo, matCanvas));
  matMesh.position.set(0, L.matH * 0.5, 0);
  animGroup.add(matMesh);
  matGeo.dispose();

  const trimBorderGeo = makeRoundedBox(L.matW + 0.008 * S, L.matH * 0.58, L.matD + 0.008 * S, 0.006 * S, 1, 2.4);
  const trimBorder = makeMesh('canvas_edge_binding', trimBorderGeo, matLeather);
  trimBorder.position.set(0, L.matH * 0.42, 0);
  animGroup.add(trimBorder);
  trimBorderGeo.dispose();

  const bolsterLen = L.matW * 0.94;
  const bolsterGeo = makeLatheProfile([
    [0, -bolsterLen * 0.5],
    [L.rBolster * 0.84, -bolsterLen * 0.5],
    [L.rBolster, -bolsterLen * 0.46],
    [L.rBolster * 0.96, 0],
    [L.rBolster, bolsterLen * 0.46],
    [L.rBolster * 0.84, bolsterLen * 0.5],
    [0, bolsterLen * 0.5]
  ], lodSeg(18, 12));
  const bolsterMesh = markNamedPart(makeMesh('canvas_roll_bolster', bolsterGeo, matPocket));
  bolsterMesh.rotation.z = -Math.PI * 0.5;
  const bolsterY = L.matH + L.rBolster * 0.68;
  const bolsterZ = -L.matD * 0.5 + L.rBolster * 0.96;
  bolsterMesh.position.set(0, bolsterY, bolsterZ);
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  // Rear leather cinch straps, brass buckles & rear D-rings (Back-3/4 detail)
  const strapSeg = lodSeg(18, 12);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.012 * S, 0.028 * S, 0.003 * S, 1, 2.6));
  const dRingGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12);
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const [si, sx] of [[-1, -L.matW * 0.27], [1, L.matW * 0.27]]) {
    const sideTag = si < 0 ? 'l' : 'r';
    const rStrap = L.rBolster + 0.0045 * S;
    const strapPts = [];
    for (let k = 0; k <= 12; k++) {
      const ang = (k / 12) * Math.PI * 2;
      strapPts.push([sx, bolsterY + Math.sin(ang) * rStrap, bolsterZ + Math.cos(ang) * rStrap]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.012 * S, strapSeg, 6, {
      closed: true, profile: 'strap', aspect: 0.36, normalHint: [1, 0, 0]
    });
    const strapMesh = makeMesh(`cinch_strap_${sideTag}`, strapGeo, matLeather);
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckle = makeMesh(`cinch_buckle_${sideTag}`, buckleGeo, matBrass);
    buckle.position.set(sx, bolsterY + L.rBolster * 0.78, bolsterZ + L.rBolster * 0.72);
    buckle.rotation.x = 0.72;
    animGroup.add(buckle);

    const rearPatchGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.010 * S, 0.004 * S, 1, 2.4);
    const rearPatch = makeMesh(`rear_patch_${sideTag}`, rearPatchGeo, matLeather);
    rearPatch.position.set(sx, bolsterY, bolsterZ - L.rBolster - 0.002 * S);
    animGroup.add(rearPatch);
    rearPatchGeo.dispose();

    const dRing = makeMesh(`rear_dring_${sideTag}`, dRingGeo, matBrass);
    dRing.position.set(sx, bolsterY - 0.008 * S, bolsterZ - L.rBolster - 0.010 * S);
    dRing.rotation.x = 0.35;
    animGroup.add(dRing);

    const rivet = makeMesh(`rear_rivet_${sideTag}`, rivetGeo, matBrass);
    rivet.position.set(sx, bolsterY + 0.007 * S, bolsterZ - L.rBolster - 0.007 * S);
    animGroup.add(rivet);
  }
  buckleGeo.dispose();
  dRingGeo.dispose();

  // 2. Stitched Stake Pocket Strip & Forged J-Hook Tent Stakes
  const pocketGeo = makeRoundedBox(L.pocketW, L.pocketH, L.pocketD, 0.006 * S, 2, 2.35);
  const pocketMesh = markNamedPart(makeMesh('stake_pocket_strip', pocketGeo, matPocket));
  pocketMesh.position.set(L.pocketCenterX, L.matH + L.pocketH * 0.38, L.pocketCenterZ);
  animGroup.add(pocketMesh);
  pocketGeo.dispose();

  const pocketLipGeo = makeRoundedBox(L.pocketW + 0.006 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const pocketLip = makeMesh('stake_pocket_trim', pocketLipGeo, matLeather);
  pocketLip.position.set(L.pocketCenterX, L.matH + L.pocketH * 0.68, L.pocketCenterZ + L.pocketD * 0.5 - 0.006 * S);
  animGroup.add(pocketLip);
  pocketLipGeo.dispose();

  const stakeShaftGeo = makeLatheProfile([
    [0, 0],
    [L.rStake * 0.25, 0.022 * S],
    [L.rStake * 0.92, 0.048 * S],
    [L.rStake, L.stakeLen * 0.92],
    [L.rStake * 1.12, L.stakeLen],
    [0, L.stakeLen]
  ], lodSeg(10, 8));
  const hookPts = [
    [-L.rStake * 0.8, 0],
    [L.rStake * 0.9, 0],
    [L.rStake * 1.1, 0.036 * S],
    [0.032 * S, 0.046 * S],
    [0.042 * S, 0.032 * S],
    [0.030 * S, 0.018 * S],
    [0.018 * S, 0.028 * S],
    [L.rStake * 0.6, 0.024 * S],
    [-L.rStake * 0.8, 0.024 * S]
  ];
  const stakeHookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hookPts, L.rStake * 1.65, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const glowRingGeo = new THREE.TorusGeometry(L.rStake * 1.28, 0.0042 * S, 8, 14);
  const dividerGeo = makeRoundedBox(0.006 * S, L.pocketH + 0.006 * S, L.pocketD - 0.014 * S, 0.002 * S, 1, 2.3);

  const usableSpan = L.pocketW * 0.80;
  const stakeStartX = L.pocketCenterX - usableSpan * 0.5;
  const stakeStep = L.stakeCount > 1 ? usableSpan / (L.stakeCount - 1) : 0;
  const stakeBaseZ = L.pocketCenterZ - L.pocketD * 0.42;
  const stakeY = L.matH + L.pocketH * 0.72 + L.rStake * 0.68;

  for (let i = 0; i < L.stakeCount; i++) {
    const sx = L.stakeCount > 1 ? stakeStartX + i * stakeStep : L.pocketCenterX;
    const microYaw = (rand() - 0.5) * 0.045;
    const stakeGroup = makeGroup(`tent_stake_${i + 1}_group`);
    stakeGroup.position.set(sx, stakeY, stakeBaseZ);
    stakeGroup.rotation.y = microYaw;
    animGroup.add(stakeGroup);

    const shaft = markNamedPart(makeMesh(`tent_stake_${i + 1}`, stakeShaftGeo, matSteel));
    shaft.rotation.x = Math.PI * 0.5;
    stakeGroup.add(shaft);

    const hook = makeMesh(`tent_stake_hook_${i + 1}`, stakeHookGeo, matSteel);
    hook.position.set(0, 0, L.stakeLen - 0.006 * S);
    hook.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5);
    stakeGroup.add(hook);

    const glowRing = makeMesh(`tent_stake_glow_${i + 1}`, glowRingGeo, matGlow, false);
    glowRing.position.set(0, 0, L.stakeLen - 0.018 * S);
    stakeGroup.add(glowRing);

    const loopPts = [
      [0, 0, L.stakeLen + 0.004 * S],
      [0.012 * S, 0.005 * S, L.stakeLen + 0.028 * S],
      [0, 0.002 * S, L.stakeLen + 0.044 * S],
      [-0.012 * S, 0.005 * S, L.stakeLen + 0.028 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.0032 * S, 10, 6, { closed: true });
    const pullLoop = makeMesh(`tent_stake_loop_${i + 1}`, loopGeo, matCord);
    stakeGroup.add(pullLoop);
    loopGeo.dispose();

    if (i < L.stakeCount - 1) {
      const divX = sx + stakeStep * 0.5;
      const divider = makeMesh(`pocket_stitch_rib_${i + 1}`, dividerGeo, matLeather);
      divider.position.set(divX, L.matH + L.pocketH * 0.52, L.pocketCenterZ);
      animGroup.add(divider);
    }
  }
  stakeShaftGeo.dispose();
  stakeHookGeo.dispose();
  glowRingGeo.dispose();
  dividerGeo.dispose();

  // 3. Hero Chunky Camping Mallet (resting diagonally on the right side of the canvas mat)
  const malletHeadY = L.matH + L.rHead * 0.90;
  const malletButtY = L.matH + L.rHandle * 0.88;
  const handleReach = L.malletLen * 0.84;
  const malletPitch = Math.atan2(malletHeadY - malletButtY, handleReach);
  const malletYaw = -0.14;

  const malletRoot = markNamedPart(makeGroup('camping_mallet_root'));
  malletRoot.position.set(L.malletX, malletHeadY, L.malletHeadZ);
  malletRoot.rotation.set(malletPitch, malletYaw, 0);
  animGroup.add(malletRoot);

  const malletBody = makeGroup('camping_mallet_body');
  malletBody.rotation.x = Math.PI * 0.5;
  malletRoot.add(malletBody);

  // Mallet rubber head barrel (watertight lathe along X via rotation.z = -PI/2)
  const headGeo = makeLatheProfile([
    [0, -L.headW * 0.5],
    [L.rHead * 0.86, -L.headW * 0.5],
    [L.rHead * 0.98, -L.headW * 0.44],
    [L.rHead, -L.headW * 0.24],
    [L.rHead * 0.94, 0],
    [L.rHead, L.headW * 0.24],
    [L.rHead * 0.98, L.headW * 0.44],
    [L.rHead * 0.86, L.headW * 0.5],
    [0, L.headW * 0.5]
  ], lodSeg(20, 14));
  const malletHead = markNamedPart(makeMesh('mallet_rubber_head', headGeo, matRubber));
  malletHead.rotation.z = -Math.PI * 0.5;
  malletBody.add(malletHead);
  headGeo.dispose();

  // Dual brass striking-face rim bands & forged steel center collar
  const faceBandGeo = new THREE.TorusGeometry(L.rHead * 0.96, 0.0045 * S, 8, lodSeg(18, 12));
  for (const [side, sx] of [['l', -L.headW * 0.36], ['r', L.headW * 0.36]]) {
    const band = makeMesh(`mallet_head_band_${side}`, faceBandGeo, matBrass);
    band.rotation.y = Math.PI * 0.5;
    band.position.set(sx, 0, 0);
    malletBody.add(band);
  }
  faceBandGeo.dispose();

  const collarW = L.headW * 0.38;
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -collarW * 0.5],
    [L.rHead * 1.04, -collarW * 0.5],
    [L.rHead * 1.08, -collarW * 0.36],
    [L.rHead * 1.08, collarW * 0.36],
    [L.rHead * 1.04, collarW * 0.5],
    [0, collarW * 0.5]
  ], lodSeg(18, 12)));
  const malletCollar = markNamedPart(makeMesh('mallet_steel_collar', collarGeo, matSteel));
  malletCollar.rotation.z = -Math.PI * 0.5;
  malletBody.add(malletCollar);
  collarGeo.dispose();

  for (let ri = 0; ri < 4; ri++) {
    const ang = (ri / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rMesh = makeMesh(`mallet_collar_rivet_${ri + 1}`, rivetGeo, matBrass);
    rMesh.position.set(0, Math.cos(ang) * (L.rHead * 1.06), Math.sin(ang) * (L.rHead * 1.06));
    malletBody.add(rMesh);
  }
  rivetGeo.dispose();

  // Rear forged steel stake-puller claw (mounted on -Y of malletBody -> -Z aft, curving -Z -> +Y up)
  const clawPts = [
    [-0.012 * S, 0],
    [0.014 * S, 0],
    [0.020 * S, -0.028 * S],
    [0.008 * S, -0.056 * S],
    [-0.024 * S, -0.064 * S],
    [-0.032 * S, -0.052 * S],
    [-0.010 * S, -0.044 * S],
    [-0.004 * S, -0.024 * S],
    [-0.014 * S, -0.014 * S]
  ];
  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.016 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const malletClaw = markNamedPart(makeMesh('mallet_puller_claw', clawGeo, matSteel));
  malletClaw.position.set(0, -L.rHead * 0.88, 0);
  malletBody.add(malletClaw);
  clawGeo.dispose();

  // Sculpted Hickory Handle (along +Y in malletBody -> +Z in world)
  const handleGeo = makeLatheProfile([
    [0, -L.rHead * 0.45],
    [L.rHandle * 0.95, -L.rHead * 0.45],
    [L.rHandle * 1.08, L.rHead * 0.95],
    [L.rHandle * 0.86, handleReach * 0.28],
    [L.rHandle * 0.98, handleReach * 0.62],
    [L.rHandle * 1.18, handleReach * 0.94],
    [L.rHandle * 1.02, handleReach],
    [0, handleReach]
  ], lodSeg(16, 10));
  const malletHandle = markNamedPart(makeMesh('mallet_hickory_handle', handleGeo, matWood));
  malletBody.add(malletHandle);
  handleGeo.dispose();

  // Neck ferrule ring & spiral leather grip wrap
  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.rHead * 0.82],
    [L.rHandle * 1.24, L.rHead * 0.82],
    [L.rHandle * 1.24, L.rHead * 1.25],
    [L.rHandle * 1.08, L.rHead * 1.32],
    [0, L.rHead * 1.32]
  ], lodSeg(14, 10)));
  const neckCollar = makeMesh('mallet_neck_ferrule', neckCollarGeo, matBrass);
  malletBody.add(neckCollar);
  neckCollarGeo.dispose();

  const gripY0 = handleReach * 0.46;
  const gripY1 = handleReach * 0.88;
  const gripWrapGeo = wrapRibbonOnSurface(
    (_y, t) => L.rHandle * (0.94 + 0.16 * t),
    gripY0, gripY1,
    { turns: 4.5, samples: 44, thickness: 0.004 * S, width: 0.018 * S, embed: 0.0012 * S, profile: 'strap' }
  );
  const malletGrip = markNamedPart(makeMesh('mallet_leather_grip', gripWrapGeo, matLeather));
  malletBody.add(malletGrip);
  gripWrapGeo.dispose();

  // Butt pommel cap, luminous night ring & braided paracord wrist lanyard
  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, handleReach - 0.012 * S],
    [L.rHandle * 1.22, handleReach - 0.012 * S],
    [L.rHandle * 1.26, handleReach + 0.006 * S],
    [L.rHandle * 0.96, handleReach + 0.018 * S],
    [0, handleReach + 0.018 * S]
  ], lodSeg(14, 10)));
  const malletPommel = markNamedPart(makeMesh('mallet_butt_pommel', pommelGeo, matBrass));
  malletBody.add(malletPommel);
  pommelGeo.dispose();

  const handleGlowGeo = new THREE.TorusGeometry(L.rHandle * 1.18, 0.0038 * S, 8, 16);
  const handleGlow = makeMesh('mallet_night_collar', handleGlowGeo, matGlow, false);
  handleGlow.rotation.x = Math.PI * 0.5;
  handleGlow.position.set(0, handleReach - 0.015 * S, 0);
  malletBody.add(handleGlow);
  handleGlowGeo.dispose();

  const lanyardPts = [
    [0, handleReach + 0.012 * S, 0],
    [0.022 * S, handleReach + 0.044 * S, 0.003 * S],
    [0.008 * S, handleReach + 0.072 * S, 0.005 * S],
    [-0.020 * S, handleReach + 0.056 * S, 0.004 * S],
    [-0.012 * S, handleReach + 0.024 * S, 0.002 * S]
  ];
  const lanyardGeo = makeTaperedTube(lanyardPts, 0.0042 * S, 14, 6, { closed: true });
  const malletLanyard = markNamedPart(makeMesh('mallet_wrist_lanyard', lanyardGeo, matCord));
  malletBody.add(malletLanyard);
  lanyardGeo.dispose();

  // 4. Optional Guyline Cord Spool & Anodized Tensioner
  if (hasGuylineSpool) {
    const spoolX = -L.matW * 0.28;
    const spoolZ = L.matD * 0.30;
    const spoolH = 0.012 * S;
    const spoolPts = [
      [-0.048 * S, -0.024 * S],
      [-0.018 * S, -0.014 * S],
      [0.018 * S, -0.014 * S],
      [0.048 * S, -0.024 * S],
      [0.052 * S, 0.024 * S],
      [0.018 * S, 0.014 * S],
      [-0.018 * S, 0.014 * S],
      [-0.052 * S, 0.024 * S]
    ];
    const spoolGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoolPts, spoolH, 0.0025 * S, {
      axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const spoolMesh = markNamedPart(makeMesh('guyline_cord_spool', spoolGeo, matWood));
    spoolMesh.position.set(spoolX, L.matH + spoolH * 0.38, spoolZ);
    spoolMesh.rotation.y = 0.24;
    animGroup.add(spoolMesh);
    spoolGeo.dispose();

    const coilGroup = makeGroup('guyline_cord_coils');
    coilGroup.position.set(spoolX, L.matH + spoolH * 0.56, spoolZ);
    coilGroup.rotation.y = 0.24;
    animGroup.add(coilGroup);

    for (let ci = 0; ci < 5; ci++) {
      const cx = (-0.016 + ci * 0.008) * S;
      const coilPts = [
        [cx, 0.007 * S, -0.016 * S],
        [cx, 0.007 * S, 0.016 * S],
        [cx, -0.005 * S, 0.016 * S],
        [cx, -0.005 * S, -0.016 * S]
      ];
      const coilGeo = makeTaperedTube(coilPts, 0.0036 * S, 12, 6, { closed: true });
      const coil = makeMesh(`guyline_coil_${ci + 1}`, coilGeo, matCord);
      coilGroup.add(coil);
      coilGeo.dispose();
    }

    const tensGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5));
    const tensioner = markNamedPart(makeMesh('guyline_tensioner_tab', tensGeo, matBrass));
    tensioner.position.set(spoolX + 0.088 * S, L.matH + 0.003 * S, spoolZ + 0.018 * S);
    tensioner.rotation.y = -0.42;
    animGroup.add(tensioner);
    tensGeo.dispose();
  }

  // 5. Stitched Waxed-Canvas Camp Kit Stamp Decal (unobstructed front apron)
  const matBadgeDecal = makeCanvasDecal('mat_camp_kit_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B24E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2B24E';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.72);
    ctx2d.lineTo(w * 0.25, h * 0.28);
    ctx2d.lineTo(w * 0.34, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP KIT', w * 0.40, h * 0.42, w * 0.50);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('STAKE & MALLET', w * 0.40, h * 0.70, w * 0.50);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('camp_kit_badge_decal', matMesh, matBadgeDecal, [0.135 * S, 0.068 * S], {
    face: '+y',
    offsetUV: [L.matW * 0.02, -L.matD * 0.35],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Standard Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.matH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', malletRoot, [0, 0, handleReach * 0.66], [0, 0, 0], {
    accepts: ['tool', 'prop_small'],
    provides: 'tool'
  });
  addAutoCollider(animGroup, {
    name: 'col_tent_stakes_mallet',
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