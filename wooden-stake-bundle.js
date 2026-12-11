// Asset: wooden_stake_bundle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Pyramid-stacked sharpened wooden stakes on timber skids with perimeter leather straps, brass buckles, mallet, and ward charm.

export const meta = {
  id: 'wooden_stake_bundle',
  name: 'Wooden Stake Bundle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'barricade_supply', 'customizable_colorway'],
  sceneTags: ['crafting', 'wood', 'stakes', 'bundle', 'camp', 'survival', 'defense', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top apex of the stake bundle for stacking small camp supplies or lanterns',
    front_entry: 'Front-facing interaction anchor beside the supply tag and mallet',
    slot_1: 'Side tool rest slot beside the front skid for a mallet or hatchet'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'seasoned_oak',
      options: ['seasoned_oak', 'charred_ash', 'silver_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bundleLength: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    stackRows: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasMalletAndTag: {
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
      label: 'Seasoned Oak Bundle',
      values: { colorway: 'seasoned_oak', accentColor: '', bundleLength: 1.08, stackRows: 3, hasMalletAndTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Trio',
      values: { colorway: 'silver_birch', accentColor: '', bundleLength: 0.85, stackRows: 2, hasMalletAndTag: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Barricade Stack',
      values: { colorway: 'charred_ash', accentColor: '', bundleLength: 1.35, stackRows: 4, hasMalletAndTag: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Camp Ward Bundle',
      values: { colorway: 'charred_ash', accentColor: '#FF9E2C', bundleLength: 1.15, stackRows: 3, hasMalletAndTag: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Silver Birch Pile',
      values: { colorway: 'silver_birch', accentColor: '#00E5FF', bundleLength: 1.00, stackRows: 4, hasMalletAndTag: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_mallet_tool',
    'camp_rope_coil',
    'timber_palisade_section',
    'iron_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['seasoned_oak', 'charred_ash', 'silver_birch'], 'seasoned_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bundleLength = clamp(options.bundleLength, 0.85, 1.35, 1.08);
  const stackRows = clampInt(options.stackRows, 2, 4, 3);
  const hasMalletAndTag = options.hasMalletAndTag !== undefined ? Boolean(options.hasMalletAndTag) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bundleLength, stackRows, hasMalletAndTag, nightMode, scale: scaleVal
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
    seasoned_oak: {
      bark: '#7B4F2B',
      heartwood: '#D9B17C',
      skid: '#59381E',
      leather: '#5A3620',
      rope: '#C4A476',
      brass: '#D4A24C',
      iron: '#3E4550',
      gem: '#FF9E2C'
    },
    charred_ash: {
      bark: '#4B3E36',
      heartwood: '#B89B78',
      skid: '#342B26',
      leather: '#3E281C',
      rope: '#9F8A6B',
      brass: '#C89242',
      iron: '#2F353F',
      gem: '#FF5E3A'
    },
    silver_birch: {
      bark: '#C9C0B0',
      heartwood: '#E8D2A9',
      skid: '#6D543D',
      leather: '#6B4228',
      rope: '#D3B88C',
      brass: '#E0B254',
      iron: '#4E5864',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.seasoned_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const stakeLen = bundleLength * S;
  const rStake = 0.052 * S;
  const tipLen = Math.min(0.24 * S, stakeLen * 0.24);
  const pitchZ = rStake * 2.08;
  const rowStepY = rStake * Math.sqrt(3) * 1.03;
  const skidH = 0.056 * S;
  const skidW = 0.088 * S;
  const bottomSpanZ = (stackRows - 1) * pitchZ;
  const bottomHalfZ = bottomSpanZ * 0.5;
  const skidD = bottomSpanZ + rStake * 2.0 + 0.14 * S;
  const skidX = stakeLen * 0.28;
  const strapX = stakeLen * 0.16;
  const yRow0 = skidH + rStake - 0.006 * S;
  const yApex = yRow0 + (stackRows - 1) * rowStepY;
  const rWrap = rStake + 0.005 * S;
  const rStrap = 0.011 * S;
  const rRope = 0.013 * S;
  const rMalletHead = 0.054 * S;
  const rMalletButt = 0.018 * S;
  const malletHandleLen = 0.34 * S;

  const L = strictLayout({
    S, stakeLen, rStake, tipLen, pitchZ, rowStepY,
    skidH, skidW, skidD, skidX, strapX,
    bottomSpanZ, bottomHalfZ, yRow0, yApex,
    rWrap, rStrap, rRope, rMalletHead, rMalletButt, malletHandleLen
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matBark = makeMat('mat_stake_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matHeartwood = makeMat('mat_stake_heartwood', 'wood_natural', {
    color: pal.heartwood, roughness: 0.70, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matSkid = makeMat('mat_skid_wood', 'wood_natural', {
    color: pal.skid, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_strap_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.64, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_buckle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_band_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWardGem = makeMat('mat_ward_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.seasoned_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_stake_bark) matByName.mat_stake_bark.color.set(p.bark);
    if (matByName.mat_stake_heartwood) matByName.mat_stake_heartwood.color.set(p.heartwood);
    if (matByName.mat_skid_wood) matByName.mat_skid_wood.color.set(p.skid);
    if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.leather);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_buckle_brass) matByName.mat_buckle_brass.color.set(p.brass);
    if (matByName.mat_band_iron) matByName.mat_band_iron.color.set(p.iron);
    if (matByName.mat_ward_gem) {
      matByName.mat_ward_gem.color.set(gHex);
      setDayEmissive(matByName.mat_ward_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_ward_gem, gHex, 1.35);
    }
  });

  // 1. Primary Ground Skids & End Chocks (rest flat at y = 0)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.012 * S, 2, smoothVal));
  const chockH = 0.044 * S;
  const chockD = 0.056 * S;
  const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW * 0.86, chockH, chockD, 0.010 * S, 2, smoothVal, 0.84));
  const nailGeo = new THREE.SphereGeometry(0.008 * S, 6, 5);

  for (const [si, sx] of [-1, 1].entries()) {
    const tag = sx < 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`bundle_skid_${tag}`, skidGeo, matSkid));
    skid.position.set(sx * L.skidX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const chockZ = sz * (L.bottomHalfZ + L.rStake + chockD * 0.5 + 0.008 * S);
      const chock = makeMesh(`skid_chock_${tag}_${zTag}`, chockGeo, matSkid);
      chock.position.set(sx * L.skidX, L.skidH + chockH * 0.5 - 0.010 * S, chockZ);
      animGroup.add(chock);

      const nail = makeMesh(`skid_nail_${tag}_${zTag}_${si}`, nailGeo, matIron);
      nail.position.set(sx * L.skidX, L.skidH + chockH - 0.012 * S, chockZ);
      animGroup.add(nail);
    }
  }
  skidGeo.dispose();
  chockGeo.dispose();
  nailGeo.dispose();

  // 2. Pyramid-Stacked Sharpened Wooden Stakes (Watertight Bark Shaft + Faceted Whittled Tip + Cut Butt Cap)
  const shaftSeg = lodSeg(10, 8);
  const tipSeg = lodSeg(7, 6);
  const stakesGroup = makeGroup('stakes_stack');
  animGroup.add(stakesGroup);

  let stakeIndex = 0;
  for (let rowIdx = 0; rowIdx < stackRows; rowIdx++) {
    const countInRow = stackRows - rowIdx;
    const rowY = L.yRow0 + rowIdx * L.rowStepY;

    for (let colIdx = 0; colIdx < countInRow; colIdx++) {
      stakeIndex++;
      const zPos = (colIdx - (countInRow - 1) * 0.5) * L.pitchZ;
      const lenJitter = (rand() - 0.5) * 0.055 * S;
      const thisLen = L.stakeLen + lenJitter;
      const halfL = thisLen * 0.5;
      const shaftEnd = halfL - L.tipLen;
      const xShift = (rand() - 0.5) * 0.024 * S;
      const rVar = L.rStake * (0.96 + rand() * 0.07);
      const rollAng = rand() * Math.PI * 2;
      const microYaw = (rand() - 0.5) * 0.018;

      const stakeNode = makeGroup(`stake_${stakeIndex}`);
      stakeNode.position.set(xShift, rowY, zPos);
      stakeNode.rotation.set(rollAng, microYaw, 0);
      stakesGroup.add(stakeNode);

      const shaftGeo = makeLatheProfile([
        [0, -halfL],
        [rVar * 0.92, -halfL],
        [rVar * 1.02, -halfL + 0.035 * S],
        [rVar * 0.96, -halfL * 0.30],
        [rVar * 1.01, halfL * 0.16],
        [rVar * 0.95, shaftEnd],
        [rVar * 0.84, shaftEnd + 0.016 * S],
        [0, shaftEnd + 0.016 * S]
      ], shaftSeg);
      const shaftMesh = makeMesh(`stake_shaft_${stakeIndex}`, shaftGeo, matBark);
      shaftMesh.rotation.z = -Math.PI * 0.5;
      stakeNode.add(shaftMesh);
      shaftGeo.dispose();

      const rawTipGeo = makeLatheProfile([
        [0, shaftEnd - 0.014 * S],
        [rVar * 0.93, shaftEnd - 0.008 * S],
        [rVar * 0.88, shaftEnd + 0.012 * S],
        [rVar * 0.54, shaftEnd + L.tipLen * 0.52],
        [rVar * 0.16, halfL - 0.018 * S],
        [0, halfL]
      ], tipSeg);
      const tipGeo = bakeConvexEdgeHighlight(makeFaceted(rawTipGeo), 0.14, 0.25);
      const tipMesh = makeMesh(`stake_tip_${stakeIndex}`, tipGeo, matHeartwood);
      tipMesh.rotation.z = -Math.PI * 0.5;
      stakeNode.add(tipMesh);
      tipGeo.dispose();

      const buttGeo = makeLatheProfile([
        [0, -halfL - 0.004 * S],
        [rVar * 0.80, -halfL - 0.004 * S],
        [rVar * 0.82, -halfL + 0.008 * S],
        [0, -halfL + 0.008 * S]
      ], shaftSeg);
      const buttMesh = makeMesh(`stake_butt_${stakeIndex}`, buttGeo, matHeartwood);
      buttMesh.rotation.z = -Math.PI * 0.5;
      stakeNode.add(buttMesh);
      buttGeo.dispose();
    }
  }

  // 3. Perimeter Leather Binding Straps, Brass Buckles & Top Rope Carry Loop
  const buildStrapPoints = (xPos) => {
    const pts = [];
    const corners = [
      { cz: L.bottomHalfZ, cy: L.yRow0, a0: -Math.PI * 0.5, a1: Math.PI / 6 },
      { cz: 0, cy: L.yApex, a0: Math.PI / 6, a1: Math.PI * 5 / 6 },
      { cz: -L.bottomHalfZ, cy: L.yRow0, a0: Math.PI * 5 / 6, a1: Math.PI * 1.5 }
    ];
    for (const c of corners) {
      for (let i = 0; i < 4; i++) {
        const a = c.a0 + (c.a1 - c.a0) * (i / 3);
        pts.push([xPos, c.cy + Math.sin(a) * L.rWrap, c.cz + Math.cos(a) * L.rWrap]);
      }
    }
    return pts;
  };

  const buckleFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, -0.022 * S], [0.026 * S, -0.022 * S], [0.026 * S, 0.022 * S], [-0.026 * S, 0.022 * S]],
    0.014 * S, 0.004 * S, {
      axis: 'z',
      cornerRadius: 0.006 * S,
      bevelSegments: 1,
      holes: [[[-0.015 * S, -0.011 * S], [0.015 * S, -0.011 * S], [0.015 * S, 0.011 * S], [-0.015 * S, 0.011 * S]]]
    }
  ));
  const pinGeo = new THREE.CylinderGeometry(0.0038 * S, 0.0038 * S, 0.036 * S, 6);
  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const anchorRingGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12);

  const frontSlopeZ = L.bottomHalfZ * 0.55 + Math.cos(Math.PI / 6) * (L.rWrap + 0.008 * S);
  const frontSlopeY = (L.yRow0 * 0.55 + L.yApex * 0.45) + Math.sin(Math.PI / 6) * (L.rWrap + 0.008 * S);

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const xPos = sx * L.strapX;
    const strapGeo = makeTaperedTube(buildStrapPoints(xPos), L.rStrap, {
      tubularSeg: lodSeg(32, 24),
      radialSeg: 8,
      closed: true,
      profile: 'strap',
      aspect: 2.3,
      normalHint: [1, 0, 0]
    });
    const strapMesh = markNamedPart(makeMesh(`bundle_strap_${tag}`, strapGeo, matLeather));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const bGroup = makeGroup(`buckle_group_${tag}_${zTag}`);
      bGroup.position.set(xPos, frontSlopeY, sz * frontSlopeZ);
      bGroup.rotation.set(sz > 0 ? -Math.PI / 6 : Math.PI / 6, sz > 0 ? 0 : Math.PI, 0);
      animGroup.add(bGroup);

      const frame = makeMesh(`strap_buckle_${tag}_${zTag}`, buckleFrameGeo, matBrass);
      bGroup.add(frame);

      const pin = makeMesh(`strap_buckle_pin_${tag}_${zTag}`, pinGeo, matIron);
      pin.position.set(0, 0, 0.006 * S);
      bGroup.add(pin);

      const rivet = makeMesh(`strap_rivet_${tag}_${zTag}`, rivetGeo, matBrass);
      rivet.position.set(0, -0.028 * S, 0.004 * S);
      bGroup.add(rivet);
    }

    const keeper = makeMesh(`strap_top_keeper_${tag}`, keeperGeo, matBrass);
    keeper.position.set(xPos, L.yApex + L.rWrap + 0.004 * S, 0);
    animGroup.add(keeper);

    const ring = makeMesh(`carry_ring_${tag}`, anchorRingGeo, matIron);
    ring.position.set(xPos, L.yApex + L.rWrap + 0.020 * S, 0);
    ring.rotation.y = Math.PI * 0.5;
    animGroup.add(ring);
  }
  buckleFrameGeo.dispose();
  pinGeo.dispose();
  keeperGeo.dispose();
  rivetGeo.dispose();
  anchorRingGeo.dispose();

  // Top Hemp Carry Handle Loop bridging the two strap rings
  const handleBaseY = L.yApex + L.rWrap + 0.024 * S;
  const handleArchY = handleBaseY + 0.088 * S;
  const handleGeo = makeTaperedTube([
    [-L.strapX, handleBaseY, 0],
    [-L.strapX * 0.65, handleArchY - 0.012 * S, 0.006 * S],
    [0, handleArchY, 0],
    [L.strapX * 0.65, handleArchY - 0.012 * S, -0.006 * S],
    [L.strapX, handleBaseY, 0]
  ], [L.rRope * 0.85, L.rRope, L.rRope * 1.18, L.rRope, L.rRope * 0.85], {
    tubularSeg: lodSeg(20, 14),
    radialSeg: 8,
    profile: 'round'
  });
  const handleMesh = markNamedPart(makeMesh('bundle_carry_rope', handleGeo, matRope));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Secondary Rope Wraps around the handle grip center
  const gripWrapGeo = new THREE.TorusGeometry(L.rRope * 1.32, 0.0055 * S, 6, 12);
  for (const [wi, wx] of [-0.026 * S, 0, 0.026 * S].entries()) {
    const wrap = makeMesh(`carry_grip_wrap_${wi + 1}`, gripWrapGeo, matLeather);
    wrap.position.set(wx, handleArchY - Math.abs(wx) * 0.08, 0);
    wrap.rotation.y = Math.PI * 0.5;
    animGroup.add(wrap);
  }
  gripWrapGeo.dispose();

  // 4. Optional Hero Asymmetry: Wooden Driving Mallet, Supply Tag Decal & Brass Ward Charm
  if (hasMalletAndTag) {
    // 4a. Wooden Mallet resting cleanly on floor in front of bundle (sum-of-radii cleared)
    const malletZ = L.bottomHalfZ + L.rStake + L.rMalletHead + 0.048 * S;
    const malletTiltZ = -Math.atan2(L.rMalletHead - L.rMalletButt, L.malletHandleLen);
    const malletGroup = markNamedPart(makeGroup('stake_mallet'));
    malletGroup.position.set(-L.stakeLen * 0.20, 0, malletZ);
    malletGroup.rotation.set(0, 0.24, malletTiltZ);
    animGroup.add(malletGroup);

    const malletHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.rMalletHead * 2.0, L.rMalletHead * 2.0, 0.016 * S, 2, 2.2));
    const malletHead = makeMesh('mallet_head', malletHeadGeo, matSkid);
    malletHead.position.set(0, L.rMalletHead, 0);
    malletGroup.add(malletHead);
    malletHeadGeo.dispose();

    const mBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.rMalletHead * 2.04, L.rMalletHead * 2.04, 0.008 * S, 1, 2.6));
    for (const [bi, bx] of [-0.036 * S, 0.036 * S].entries()) {
      const mBand = makeMesh(`mallet_band_${bi + 1}`, mBandGeo, matIron);
      mBand.position.set(bx, L.rMalletHead, 0);
      malletGroup.add(mBand);
    }
    mBandGeo.dispose();

    const handleShaftGeo = makeLatheProfile([
      [0, 0.035 * S],
      [0.016 * S, 0.035 * S],
      [0.014 * S, L.malletHandleLen * 0.45],
      [L.rMalletButt, L.malletHandleLen - 0.025 * S],
      [L.rMalletButt * 0.85, L.malletHandleLen],
      [0, L.malletHandleLen]
    ], lodSeg(10, 8));
    const handleShaft = makeMesh('mallet_handle', handleShaftGeo, matHeartwood);
    handleShaft.position.set(0, L.rMalletHead, 0);
    handleShaft.rotation.z = -Math.PI * 0.5;
    malletGroup.add(handleShaft);
    handleShaftGeo.dispose();

    // 4b. Hanging Wooden Supply Tag with 256px Canvas Decal (front-right buckle)
    const tagAnchorX = L.strapX;
    const tagAnchorY = frontSlopeY - 0.022 * S;
    const tagAnchorZ = frontSlopeZ + 0.014 * S;
    const tagRing = makeMesh('supply_tag_ring', new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 6, 12), matBrass);
    tagRing.position.set(tagAnchorX, tagAnchorY, tagAnchorZ);
    animGroup.add(tagRing);

    const tagW = 0.135 * S;
    const tagH = 0.088 * S;
    const tagD = 0.014 * S;
    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, tagD, 0.006 * S, 1, 2.6));
    const tagMesh = markNamedPart(makeMesh('supply_tag_plaque', tagGeo, matHeartwood));
    tagMesh.position.set(tagAnchorX, tagAnchorY - tagH * 0.52, tagAnchorZ + 0.016 * S);
    tagMesh.rotation.set(-0.22, -0.08, 0.06);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const totalStakes = (stackRows * (stackRows + 1)) / 2;
    const matTagDecal = makeCanvasDecal('mat_supply_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8D2A9';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#5A3620';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#3E281C';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('STAKES', w * 0.5, h * 0.36, w - 44);
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillStyle = '#8B4513';
      ctx2d.fillText(`QTY x${totalStakes}`, w * 0.5, h * 0.70, w - 44);
    }, { width: 256, height: 168, roughness: 0.72, metalness: 0.02 });

    mountSurfaceDecal('supply_tag_label', tagMesh, matTagDecal, [tagW * 0.88, tagH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // 4c. Hanging Brass Ward Charm with Localized Day/Night Emissive Core (front-left buckle)
    const charmX = -L.strapX;
    const charmY = frontSlopeY - 0.024 * S;
    const charmZ = frontSlopeZ + 0.018 * S;
    const charmRing = makeMesh('ward_charm_ring', new THREE.TorusGeometry(0.013 * S, 0.0035 * S, 6, 12), matBrass);
    charmRing.position.set(charmX, charmY, charmZ);
    animGroup.add(charmRing);

    const charmCapGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0.006 * S],
      [0.014 * S, 0.022 * S],
      [0, 0.026 * S]
    ], 8);
    const charmCap = makeMesh('ward_charm_cap', charmCapGeo, matBrass);
    charmCap.position.set(charmX, charmY - 0.032 * S, charmZ + 0.006 * S);
    animGroup.add(charmCap);
    charmCapGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const charmGem = markNamedPart(makeMesh('ward_charm_gem', gemGeo, matWardGem, false));
    charmGem.position.set(charmX, charmY - 0.052 * S, charmZ + 0.006 * S);
    charmGem.scale.set(0.85, 1.35, 0.85);
    animGroup.add(charmGem);
    gemGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, handleArchY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.yRow0, L.bottomHalfZ + L.rStake + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.skidX, L.skidH + 0.02 * S, L.bottomHalfZ + L.rStake + 0.10 * S], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee']
  });

  addAutoCollider(animGroup, {
    name: 'col_wooden_stake_bundle',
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