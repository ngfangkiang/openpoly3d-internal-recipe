// Asset: candy_crate | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'candy_crate',
  name: 'Candy Crate',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['candy', 'crate', 'sweet', 'prop', 'casual', 'loot', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside candy crate cavity for bonus sweets, powerups, or glowing pickups',
    slot_1: 'Front-left interior treat slot inside crate cavity',
    slot_2: 'Front-right interior treat slot inside crate cavity',
    top_stack: 'Top center of crate lid for stacking smaller boxes, jars, or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'strawberry_wafer',
      options: ['strawberry_wafer', 'mint_choco', 'caramel_pop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.18,
      step: 0.04
    },
    hasCandyHoard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Strawberry Wafer Crate',
      values: { colorway: 'strawberry_wafer', accentColor: '', crateWidth: 0.94, hasCandyHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Mint Crate',
      values: { colorway: 'mint_choco', accentColor: '', crateWidth: 0.72, hasCandyHoard: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Caramel Candy Crate',
      values: { colorway: 'caramel_pop', accentColor: '', crateWidth: 1.18, hasCandyHoard: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Sugar Glow Crate',
      values: { colorway: 'mint_choco', accentColor: '#00E5FF', crateWidth: 0.98, hasCandyHoard: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Caramel Crate',
      values: { colorway: 'caramel_pop', accentColor: '#FF9E2C', crateWidth: 1.08, hasCandyHoard: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'peppermint_lollipop_pickup',
    'gumball_dispenser_prop',
    'sugar_wafer_fence',
    'caramel_gift_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['strawberry_wafer', 'mint_choco', 'caramel_pop'], 'strawberry_wafer');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.72, 1.18, 0.94);
  const hasCandyHoard = options.hasCandyHoard !== undefined ? Boolean(options.hasCandyHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasCandyHoard, openAmount, nightMode, scale: scaleVal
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
    strawberry_wafer: {
      wood: '#E89EB0', trim: '#FFF3E4', metal: '#E6B655',
      ribbon: '#E03B66', candyA: '#FF4E7A', candyB: '#4CD4B0',
      frosting: '#FFF6EC', gem: '#FF3B6B', decalBg: '#6B243A'
    },
    mint_choco: {
      wood: '#7BC9B3', trim: '#5B3929', metal: '#D4A857',
      ribbon: '#36A88A', candyA: '#FF85A1', candyB: '#FFD166',
      frosting: '#F3FFF9', gem: '#00E5FF', decalBg: '#2F4F48'
    },
    caramel_pop: {
      wood: '#C98548', trim: '#FFF0D6', metal: '#D9A043',
      ribbon: '#D9483B', candyA: '#FF9E2C', candyB: '#6C5CE7',
      frosting: '#FFF7E8', gem: '#FF9E2C', decalBg: '#5C3118'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.strawberry_wafer;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.50 * S;
  const baseD = 0.66 * S;
  const footH = 0.044 * S;
  const wallT = 0.056 * S;
  const lidH = 0.115 * S;
  const archH = 0.068 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rHandle = 0.054 * S;
  const rRivet = 0.012 * S;
  const rHingePin = 0.015 * S;
  const rCandy = 0.052 * S;
  const rPop = 0.068 * S;
  const rGumball = 0.036 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, lidH, archH,
    lidHingeY, lidHingeZ, rHandle, rRivet, rHingePin, rCandy, rPop, rGumball,
    hasCandyHoard, openAmount
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_crate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.04,
    microTexture: true, microKind: 'wood'
  });
  const matMetal = makeMat('mat_crate_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRibbon = makeMat('mat_crate_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.44, metalness: 0.05,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCandyA = makeMat('mat_candy_a', 'primary_surface', {
    color: pal.candyA, roughness: 0.18, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.18
  });
  const matCandyB = makeMat('mat_candy_b', 'primary_surface', {
    color: pal.candyB, roughness: 0.18, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.18
  });
  const matFrosting = makeMat('mat_candy_frosting', 'organic_skin', {
    color: pal.frosting, roughness: 0.42, metalness: 0.02
  });
  const matGem = makeMat('mat_crate_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.strawberry_wafer;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_crate_metal) matByName.mat_crate_metal.color.set(p.metal);
    if (matByName.mat_crate_ribbon) matByName.mat_crate_ribbon.color.set(p.ribbon);
    if (matByName.mat_candy_a) matByName.mat_candy_a.color.set(p.candyA);
    if (matByName.mat_candy_b) matByName.mat_candy_b.color.set(p.candyB);
    if (matByName.mat_candy_frosting) matByName.mat_candy_frosting.color.set(p.frosting);
    if (matByName.mat_crate_gem) {
      matByName.mat_crate_gem.color.set(gHex);
      setDayEmissive(matByName.mat_crate_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_crate_gem, gHex, 1.35);
    }
  });

  // 1. Hollow Crate Body
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.76, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Corner Feet, Corner Stile Posts, Brackets & 1.5x Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.014 * S, 2, 2.4));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH + 0.012 * S, 0.064 * S, 0.012 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`crate_foot_${tag}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const post = makeMesh(`crate_corner_post_${tag}`, postGeo, matTrim);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [[1, 0.18], [2, 0.82]]) {
        const rivet = makeMesh(`crate_rivet_${tag}_${ryIdx}`, rivetGeo, matMetal);
        rivet.position.set(
          sx * (L.baseW * 0.5 - 0.012 * S),
          L.footH + L.baseH * ryFrac,
          sz * (L.baseD * 0.5 + 0.018 * S)
        );
        animGroup.add(rivet);
      }
    }

    // Side Carry Handles (Embedded mount plate + torus ring)
    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.088 * S, 0.14 * S, 0.008 * S, 1, 2.6));
    const sidePlate = makeMesh(`crate_handle_plate_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matMetal);
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const handleGeo = new THREE.TorusGeometry(L.rHandle, 0.012 * S, 8, 16);
    const handle = makeMesh(`crate_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matMetal);
    handle.rotation.y = Math.PI * 0.5;
    handle.position.set(sx * (L.baseW * 0.5 + 0.020 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(handle);
    handleGeo.dispose();

    // Side Diagonal Crate Brace
    makeStrutBetween(
      `crate_side_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.baseW * 0.5 + 0.004 * S), L.footH + 0.075 * S, -L.baseD * 0.5 + 0.065 * S],
      [sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH - 0.075 * S, L.baseD * 0.5 - 0.065 * S],
      [0.016 * S, 0.016 * S],
      matTrim,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }
  footGeo.dispose();
  postGeo.dispose();
  rivetGeo.dispose();

  // Horizontal Perimeter Trim Rails (stepped clear of base walls & inset between corner posts)
  const frontRailW = L.baseW - 0.095 * S;
  const sideRailD = L.baseD - 0.095 * S;
  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontRailW, 0.044 * S, 0.022 * S, 0.007 * S, 1, 2.5));
  const lrRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, sideRailD, 0.007 * S, 1, 2.5));

  for (const [ryIdx, ryPos] of [[1, L.footH + 0.036 * S], [2, L.footH + L.baseH - 0.036 * S]]) {
    for (const sz of [-1, 1]) {
      const fbRail = makeMesh(`crate_rail_fb_${sz > 0 ? 'f' : 'b'}_${ryIdx}`, fbRailGeo, matTrim);
      fbRail.position.set(0, ryPos, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(fbRail);
    }
    for (const sx of [-1, 1]) {
      const lrRail = makeMesh(`crate_rail_lr_${sx > 0 ? 'l' : 'r'}_${ryIdx}`, lrRailGeo, matTrim);
      lrRail.position.set(sx * (L.baseW * 0.5 + 0.006 * S), ryPos, 0);
      animGroup.add(lrRail);
    }
  }
  fbRailGeo.dispose();
  lrRailGeo.dispose();

  // Rear Diagonal Brace & Twin Barrel Hinges (Back-3/4 Polish)
  makeStrutBetween(
    'crate_back_brace',
    [-L.baseW * 0.5 + 0.07 * S, L.footH + 0.075 * S, -L.baseD * 0.5 - 0.004 * S],
    [L.baseW * 0.5 - 0.07 * S, L.footH + L.baseH - 0.075 * S, -L.baseD * 0.5 - 0.004 * S],
    [0.016 * S, 0.016 * S],
    matTrim,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  const hingePinGeo = new THREE.CylinderGeometry(L.rHingePin, L.rHingePin, 0.095 * S, 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.075 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const hPin = makeMesh(`crate_hinge_pin_${hIdx}`, hingePinGeo, matMetal);
    hPin.rotation.z = Math.PI * 0.5;
    hPin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(hPin);

    const hLeaf = makeMesh(`crate_hinge_leaf_${hIdx}`, hingeLeafGeo, matMetal);
    hLeaf.position.set(hx, L.lidHingeY - 0.042 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(hLeaf);
  }
  hingePinGeo.dispose();
  hingeLeafGeo.dispose();

  // 3. Front Sugar-Gem Clasp & Lock Escutcheon
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.078 * S, 0.056 * S], [0.078 * S, 0.056 * S], [0.064 * S, -0.058 * S], [0, -0.096 * S], [-0.064 * S, -0.058 * S]],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_lock_plate', lockPlateGeo, matMetal));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const lockGem = markNamedPart(makeMesh('crate_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.030 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // 4. Front & Back Peppermint Emblem Stencil Decals
  const matBadgeDecal = makeCanvasDecal('mat_crate_badge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#FFF3E4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    const cx = 56;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6EC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 28, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.candyA;
    ctx2d.lineWidth = 6;
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * 24, cy + Math.sin(a) * 24);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF6EC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CANDY', w * 0.64, h * 0.39, w * 0.52);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#FFD166';
    ctx2d.fillText('CRATE', w * 0.64, h * 0.67, w * 0.52);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('crate_front_badge', baseMesh, matBadgeDecal, [0.34 * S, 0.17 * S], {
    face: '+z',
    offsetUV: [0, -0.072 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('crate_back_badge', baseMesh, matBadgeDecal, [0.28 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, 0.0 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Interior Frosting Cushion & Candy Hoard (Structure Knob)
  if (L.hasCandyHoard) {
    const innerW = L.baseW - L.wallT * 2 - 0.03 * S;
    const innerD = L.baseD - L.wallT * 2 - 0.03 * S;
    const cushionY = L.footH + L.baseH * 0.42;

    const cushionGeo = makeSmoothBlob(Math.min(innerW, innerD) * 0.42, {
      wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.8,
      scaleX: (innerW * 0.48) / (Math.min(innerW, innerD) * 0.42),
      scaleY: 0.44,
      scaleZ: (innerD * 0.46) / (Math.min(innerW, innerD) * 0.42),
      seed: 19
    });
    const cushion = markNamedPart(makeMesh('crate_frosting_bed', cushionGeo, matFrosting));
    cushion.position.set(0, cushionY, 0);
    animGroup.add(cushion);
    cushionGeo.dispose();

    // Wrapped Bonbon Candies (Watertight Lathe Profile)
    const bonbonGeo = makeLatheProfile([
      [0, -0.088 * S],
      [0.036 * S, -0.088 * S],
      [0.012 * S, -0.056 * S],
      [L.rCandy, -0.028 * S],
      [L.rCandy * 1.04, 0],
      [L.rCandy, 0.028 * S],
      [0.012 * S, 0.056 * S],
      [0.036 * S, 0.088 * S],
      [0, 0.088 * S]
    ], 14);

    const bonbonSpecs = [
      [-innerW * 0.24, cushionY + 0.088 * S, 0.08 * S, 0.22, matCandyA],
      [innerW * 0.22, cushionY + 0.092 * S, -0.07 * S, -0.35, matCandyB],
      [0.02 * S, cushionY + 0.098 * S, 0.11 * S, 0.55, matRibbon]
    ];
    for (let i = 0; i < bonbonSpecs.length; i++) {
      const [bx, by, bz, yaw, mat] = bonbonSpecs[i];
      const bonbon = makeMesh(`crate_bonbon_${i + 1}`, bonbonGeo, mat);
      bonbon.position.set(bx, by, bz);
      bonbon.rotation.set((rand() - 0.5) * 0.14, yaw, Math.PI * 0.5 + (rand() - 0.5) * 0.12);
      animGroup.add(bonbon);
    }
    bonbonGeo.dispose();

    // Swirl Lollipops nestled safely below closed hollow lid clearance
    const popDiscGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rPop, L.rPop, 0.028 * S, 16));
    const popRingGeo = new THREE.TorusGeometry(L.rPop * 0.56, 0.009 * S, 8, 16);
    const popSpecs = [
      [-innerW * 0.12, cushionY + 0.135 * S, -0.09 * S, 0.28, matCandyA],
      [innerW * 0.14, cushionY + 0.130 * S, 0.05 * S, -0.32, matCandyB]
    ];
    for (let i = 0; i < popSpecs.length; i++) {
      const [px, py, pz, tiltZ, mat] = popSpecs[i];
      const disc = makeMesh(`crate_lollipop_head_${i + 1}`, popDiscGeo, mat);
      disc.position.set(px, py, pz);
      disc.rotation.set(Math.PI * 0.42, 0.25 * (i === 0 ? 1 : -1), tiltZ);
      animGroup.add(disc);

      const swirl = makeMesh(`crate_lollipop_swirl_${i + 1}`, popRingGeo, matFrosting);
      swirl.position.set(px, py + 0.015 * S, pz + 0.008 * S);
      swirl.rotation.set(Math.PI * 0.08, 0.25 * (i === 0 ? 1 : -1), tiltZ);
      animGroup.add(swirl);

      makeStrutBetween(
        `crate_lollipop_stick_${i + 1}`,
        [px, py - 0.01 * S, pz],
        [px - tiltZ * 0.14 * S, cushionY + 0.01 * S, pz - 0.04 * S],
        [0.008 * S, 0.008 * S],
        matFrosting,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
    }
    popDiscGeo.dispose();
    popRingGeo.dispose();

    // Glossy Gumballs + Central Glowing Sugar Crystal
    const gumballGeo = new THREE.SphereGeometry(L.rGumball, 12, 10);
    const gumSpecs = [
      [-innerW * 0.28, cushionY + 0.072 * S, -0.10 * S, matCandyB],
      [innerW * 0.27, cushionY + 0.074 * S, 0.09 * S, matCandyA],
      [-0.04 * S, cushionY + 0.076 * S, -0.02 * S, matGem],
      [0.09 * S, cushionY + 0.072 * S, -0.12 * S, matCandyA]
    ];
    for (let i = 0; i < gumSpecs.length; i++) {
      const [gx, gy, gz, mat] = gumSpecs[i];
      const ball = makeMesh(`crate_gumball_${i + 1}`, gumballGeo, mat, mat !== matGem);
      ball.position.set(gx, gy, gz);
      animGroup.add(ball);
    }
    gumballGeo.dispose();
  }

  // 6. Hinged Hollow Vaulted Lid (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.baseW + 0.024 * S, L.baseW * 0.96, L.lidH,
    L.baseD + 0.024 * S, L.baseD * 0.96, L.archH,
    { hollow: true, wallThickness: 0.036 * S }
  );
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin Hollow Vaulted Lid Trim Bands (stepped proud to prevent Z-fighting)
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.074 * S, 0.078 * S, L.lidH + 0.016 * S,
    L.baseD + 0.044 * S, L.baseD * 0.98 + 0.022 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`crate_lid_band_${bIdx}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Front Lid Hasp
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.096 * S, 0.026 * S, 0.008 * S, 2, 2.6));
  const hasp = makeMesh('crate_lid_hasp', haspGeo, matMetal);
  hasp.position.set(0, -0.014 * S, L.baseD + 0.022 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Top-Down Hero Detail: Sculpted Candy Ribbon Bow + Center Knot + Asymmetric Tails
  const bowBaseY = L.lidH + L.archH + 0.006 * S;
  const bowCenterZ = L.baseD * 0.5;

  const bowKnotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.048 * S, 0.068 * S, 0.016 * S, 2, 2.2));
  const bowKnot = markNamedPart(makeMesh('crate_bow_knot', bowKnotGeo, matRibbon));
  bowKnot.position.set(0, bowBaseY + 0.016 * S, bowCenterZ);
  lidOffset.add(bowKnot);
  bowKnotGeo.dispose();

  for (const sx of [-1, 1]) {
    const loopPts = [
      [0, bowBaseY + 0.018 * S, bowCenterZ],
      [sx * 0.095 * S, bowBaseY + 0.068 * S, bowCenterZ + 0.024 * S],
      [sx * 0.165 * S, bowBaseY + 0.046 * S, bowCenterZ + 0.004 * S],
      [sx * 0.110 * S, bowBaseY + 0.006 * S, bowCenterZ - 0.026 * S],
      [0, bowBaseY + 0.012 * S, bowCenterZ]
    ];
    const loopGeo = makeTaperedTube(loopPts, [0.018 * S, 0.028 * S, 0.032 * S, 0.024 * S, 0.016 * S], 14, 8, {
      profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0], closed: true
    });
    const loopMesh = makeMesh(`crate_bow_loop_${sx > 0 ? 'l' : 'r'}`, loopGeo, matRibbon);
    lidOffset.add(loopMesh);
    loopGeo.dispose();
  }

  const tailPts = [
    [0.015 * S, bowBaseY + 0.012 * S, bowCenterZ + 0.018 * S],
    [0.068 * S, bowBaseY - 0.004 * S, bowCenterZ + 0.115 * S],
    [0.105 * S, bowBaseY - 0.022 * S, bowCenterZ + 0.215 * S]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.022 * S, 0.026 * S, 0.020 * S], 10, 6, {
    profile: 'ribbon', aspect: 0.32, normalHint: [0, 1, 0]
  });
  const tailMesh = makeMesh('crate_bow_tail', tailGeo, matRibbon);
  lidOffset.add(tailMesh);
  tailGeo.dispose();

  // 7. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.54, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.20, L.footH + L.baseH * 0.48, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.20, L.footH + L.baseH * 0.48, -0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.056 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_candy_crate',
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