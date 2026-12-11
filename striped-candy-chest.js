// Asset: striped_candy_chest | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (openable_container) | Rig: hinge_mechanism
// Direction: vinyl_chibi peppermint-striped confection chest with hollow vaulted lid & candy hoard

export const meta = {
  id: 'striped_candy_chest',
  name: 'Striped Candy Chest',
  pack: 'holiday',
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
  sceneTags: ['candy', 'chest', 'holiday', 'sweet', 'fairytale', 'treasure', 'loot', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow frosted cavity for candy loot drops or glowing sugar relics',
    top_stack: 'Top crown of vaulted striped lid for stacking cupcakes, candles, or small props',
    slot_1: 'Left interior cavity slot for small sweet pickups or wrapped treats',
    slot_2: 'Right interior cavity slot for small sweet pickups or wrapped treats'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'peppermint_swirl',
      options: ['peppermint_swirl', 'berry_macaron', 'caramel_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.22,
      step: 0.05
    },
    stripeCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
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
    }
  },
  presets: {
    default_hero: {
      label: 'Peppermint Swirl Chest',
      values: { colorway: 'peppermint_swirl', accentColor: '', chestWidth: 0.94, stripeCount: 4, hasCandyHoard: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Berry Box',
      values: { colorway: 'berry_macaron', accentColor: '', chestWidth: 0.72, stripeCount: 2, hasCandyHoard: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Caramel Mint Coffer',
      values: { colorway: 'caramel_mint', accentColor: '', chestWidth: 1.22, stripeCount: 6, hasCandyHoard: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Glowing Sugar Vault',
      values: { colorway: 'berry_macaron', accentColor: '#00E5FF', chestWidth: 0.98, stripeCount: 4, hasCandyHoard: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Empty Confection Box',
      values: { colorway: 'peppermint_swirl', accentColor: '#FF9E2C', chestWidth: 1.12, stripeCount: 5, hasCandyHoard: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'peppermint_candy_key',
    'swirled_lollipop_staff',
    'frosted_gingerbread_crate',
    'sugar_crystal_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['peppermint_swirl', 'berry_macaron', 'caramel_mint'], 'peppermint_swirl');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.22, 0.94);
  const stripeCount = clampInt(options.stripeCount, 2, 6, 4);
  const hasCandyHoard = options.hasCandyHoard !== undefined ? Boolean(options.hasCandyHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chestWidth, stripeCount, hasCandyHoard, openAmount, nightMode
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
    peppermint_swirl: {
      shell: '#FFF5EC',
      stripe: '#E03B56',
      wafer: '#B87C4C',
      brass: '#E2AC44',
      lining: '#F7C6D0',
      candyAlt: '#43B89C',
      gem: '#FF3B6B'
    },
    berry_macaron: {
      shell: '#FFF0F7',
      stripe: '#B84A9E',
      wafer: '#9C6B4B',
      brass: '#E6B85C',
      lining: '#D9C2F0',
      candyAlt: '#FF8A80',
      gem: '#FF5CA8'
    },
    caramel_mint: {
      shell: '#F2FFF9',
      stripe: '#2E9E82',
      wafer: '#A66A38',
      brass: '#D99B3C',
      lining: '#F5DFC2',
      candyAlt: '#F2A33B',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.peppermint_swirl;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = 1.0;
  const baseW = chestWidth * S;
  const baseH = 0.39 * S;
  const baseD = 0.56 * S;
  const footH = 0.044 * S;
  const lidH = 0.145 * S;
  const archH = 0.13 * S;
  const wallT = 0.052 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rHandle = 0.052 * S;
  const rRivet = 0.012 * S;
  const rMedallion = 0.054 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, lidH, archH, wallT,
    lidHingeY, lidHingeZ, rHandle, rRivet, rMedallion,
    stripeCount, hasCandyHoard
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matShell = makeMat('mat_candy_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, weathering: 'none'
  });
  const matStripe = makeMat('mat_candy_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.28, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.18, weathering: 'none'
  });
  const matWafer = makeMat('mat_wafer_trim', 'wood_natural', {
    color: pal.wafer, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'woven_basket', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_candy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'none'
  });
  const matLining = makeMat('mat_interior_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold', weathering: 'none'
  });
  const matCandyAlt = makeMat('mat_candy_alt', 'secondary_trim', {
    color: pal.candyAlt, roughness: 0.18, metalness: 0.08, clearcoat: 0.4, clearcoatRoughness: 0.14, weathering: 'none'
  });
  const matGem = makeMat('mat_sugar_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.peppermint_swirl;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_candy_shell) matByName.mat_candy_shell.color.set(p.shell);
    if (matByName.mat_candy_stripe) matByName.mat_candy_stripe.color.set(p.stripe);
    if (matByName.mat_wafer_trim) matByName.mat_wafer_trim.color.set(p.wafer);
    if (matByName.mat_candy_brass) matByName.mat_candy_brass.color.set(p.brass);
    if (matByName.mat_interior_lining) matByName.mat_interior_lining.color.set(p.lining);
    if (matByName.mat_candy_alt) matByName.mat_candy_alt.color.set(p.candyAlt);
    if (matByName.mat_sugar_gem) {
      matByName.mat_sugar_gem.color.set(gHex);
      setDayEmissive(matByName.mat_sugar_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_sugar_gem, gHex, 1.40);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.72, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const liningGeo = makeRoundedBox(L.baseW - L.wallT * 2.18, 0.038 * S, L.baseD - L.wallT * 2.18, 0.012 * S, 2, smoothVal);
  const liningMesh = markNamedPart(makeMesh('chest_interior_lining', liningGeo, matLining));
  liningMesh.position.set(0, L.footH + L.baseH * 0.28 + 0.016 * S, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.026 * S, 0.048 * S, L.baseD + 0.026 * S, 0.014 * S, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('chest_wafer_plinth', plinthGeo, matWafer));
  plinthMesh.position.set(0, L.footH + 0.020 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.056 * S, L.footH * 0.45],
    [0.048 * S, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], 14);
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.baseH + 0.008 * S, 0.054 * S, 0.012 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.012 * S, 8, 16);
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.056 * S, 0.056 * S, 0.008 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`chest_foot_${sTag}_${zTag}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), 0, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${sTag}_${zTag}`, cornerPostGeo, matWafer);
      post.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(post);

      const rivetTop = makeMesh(`chest_rivet_top_${sTag}_${zTag}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.82, sz * (L.baseD * 0.5 + 0.012 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`chest_rivet_bot_${sTag}_${zTag}`, rivetGeo, matBrass);
      rivetBot.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.24, sz * (L.baseD * 0.5 + 0.012 * S));
      animGroup.add(rivetBot);
    }

    const mountPlate = makeMesh(`chest_handle_mount_${sTag}`, handleMountGeo, matBrass);
    mountPlate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(mountPlate);

    const handleRing = markNamedPart(makeMesh(`chest_handle_${sTag}`, handleRingGeo, matStripe));
    handleRing.rotation.y = Math.PI / 2;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose();
  cornerPostGeo.dispose();
  rivetGeo.dispose();
  handleRingGeo.dispose();
  handleMountGeo.dispose();

  const stripeSpanW = L.baseW - 0.16 * S;
  const stripeW = clamp(stripeSpanW / (L.stripeCount * 2.15), 0.044 * S, 0.072 * S, 0.056 * S);
  const bodyStripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(stripeW, L.baseH - 0.048 * S, 0.018 * S, 0.006 * S, 1, 2.4));
  for (let i = 0; i < L.stripeCount; i++) {
    const frac = L.stripeCount === 1 ? 0 : (i / (L.stripeCount - 1)) - 0.5;
    const sx = frac * (stripeSpanW - stripeW);
    for (const sz of [-1, 1]) {
      if (sz > 0 && Math.abs(sx) < 0.088 * S) continue;
      const zTag = sz > 0 ? 'f' : 'b';
      const stripe = makeMesh(`chest_body_stripe_${zTag}_${i + 1}`, bodyStripeGeo, matStripe);
      stripe.position.set(sx, L.footH + L.baseH * 0.52, sz * (L.baseD * 0.5 + 0.003 * S));
      animGroup.add(stripe);
    }
  }
  bodyStripeGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.095 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI / 2);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const hx = sx * L.baseW * 0.27;
    const knuckle = markNamedPart(makeMesh(`chest_hinge_knuckle_${sTag}`, hingeKnuckleGeo, matBrass));
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);

    const strap = makeMesh(`chest_hinge_strap_${sTag}`, hingeStrapGeo, matBrass);
    strap.position.set(hx, L.lidHingeY - 0.052 * S, L.lidHingeZ - 0.005 * S);
    animGroup.add(strap);
  }
  hingeKnuckleGeo.dispose();
  hingeStrapGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.078 * S, 0.056 * S],
      [0.078 * S, 0.056 * S],
      [0.064 * S, -0.058 * S],
      [0, -0.096 * S],
      [-0.064 * S, -0.058 * S]
    ],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_candy_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF5EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E03B56';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#E2AC44';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#B84A5E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SWEET VAULT', w * 0.5, h * 0.52, w - 56);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.22 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.092 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackSeal = makeCanvasDecal('mat_candy_back_seal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#E03B56';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF5EC';
    ctx2d.lineWidth = 8;
    for (let a = 0; a < 6; a++) {
      const ang = (a / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.quadraticCurveTo(
        cx + Math.cos(ang + 0.5) * w * 0.24,
        cy + Math.sin(ang + 0.5) * h * 0.24,
        cx + Math.cos(ang) * w * 0.40,
        cy + Math.sin(ang) * h * 0.40
      );
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#E2AC44';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 128, height: 128, roughness: 0.30, metalness: 0.14, clipCircle: true });
  mountSurfaceDecal('chest_back_seal', baseMesh, matBackSeal, [0.11 * S, 0.11 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, -0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasCandyHoard) {
    const moundGeo = makeSmoothBlob(L.baseW * 0.25, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.32, scaleY: 0.36, scaleZ: 0.74, seed: 19
    });
    const mound = markNamedPart(makeMesh('chest_sugar_mound', moundGeo, matLining));
    mound.position.set(0, L.footH + L.baseH * 0.62, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    const crystalCoords = [
      [1, -0.15, 0.045, 0.04],
      [2, 0.14, 0.055, -0.04],
      [3, 0.0, 0.072, 0.02]
    ];
    for (const [ci, cx, cy, cz] of crystalCoords) {
      const cMesh = makeMesh(`chest_sugar_crystal_${ci}`, crystalGeo, matGem, false);
      cMesh.position.set(cx * S, L.footH + L.baseH * 0.70 + cy * S, cz * S);
      cMesh.rotation.set(0.28 * ci, 0.65 * ci, 0.22 * ci);
      animGroup.add(cMesh);
    }
    crystalGeo.dispose();

    const bonbonGeo = makeRoundedBox(0.072 * S, 0.046 * S, 0.046 * S, 0.018 * S, 2, 2.2);
    const twistGeo = new THREE.ConeGeometry(0.022 * S, 0.036 * S, 7);
    const bonbonDefs = [
      [-0.20, 0.02, -0.07, 0.45, matStripe],
      [0.19, 0.03, 0.07, -0.52, matCandyAlt],
      [-0.07, 0.04, 0.10, 0.18, matCandyAlt],
      [0.08, 0.03, -0.10, -0.35, matStripe]
    ];
    for (let bi = 0; bi < bonbonDefs.length; bi++) {
      const [bx, by, bz, bYaw, bMat] = bonbonDefs[bi];
      const tiltX = (rand() - 0.5) * 0.12;
      const tiltZ = (rand() - 0.5) * 0.12;
      const bonbon = makeMesh(`chest_bonbon_${bi + 1}`, bonbonGeo, bMat);
      bonbon.position.set(bx * S, L.footH + L.baseH * 0.72 + by * S, bz * S);
      bonbon.rotation.set(tiltX, bYaw, tiltZ);
      animGroup.add(bonbon);

      for (const sideSign of [-1, 1]) {
        const wTag = sideSign > 0 ? 'l' : 'r';
        const twist = makeMesh(`chest_bonbon_wrap_${bi + 1}_${wTag}`, twistGeo, matBrass);
        twist.rotation.z = sideSign * Math.PI * 0.5;
        twist.position.set(
          bx * S + Math.cos(bYaw) * sideSign * 0.044 * S,
          L.footH + L.baseH * 0.72 + by * S,
          bz * S - Math.sin(bYaw) * sideSign * 0.044 * S
        );
        animGroup.add(twist);
      }
    }
    bonbonGeo.dispose();
    twistGeo.dispose();

    const stickGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.14 * S, 8);
    const lolliHeadGeo = makeLatheProfile([
      [0, -0.016 * S],
      [0.048 * S, -0.014 * S],
      [0.056 * S, 0],
      [0.048 * S, 0.014 * S],
      [0, 0.016 * S]
    ], 16);
    lolliHeadGeo.rotateX(Math.PI / 2);
    const lolliDefs = [
      [-0.12, 0.04, -0.03, -0.32, 0.28, matStripe],
      [0.11, 0.05, 0.04, 0.36, -0.24, matCandyAlt]
    ];
    for (let li = 0; li < lolliDefs.length; li++) {
      const [lx, ly, lz, lRotZ, lYaw, lMat] = lolliDefs[li];
      const basePosY = L.footH + L.baseH * 0.74 + ly * S;
      const stick = makeMesh(`chest_lollipop_stick_${li + 1}`, stickGeo, matShell);
      stick.position.set(lx * S, basePosY, lz * S);
      stick.rotation.set(0.12, lYaw, lRotZ);
      animGroup.add(stick);

      const head = markNamedPart(makeMesh(`chest_lollipop_head_${li + 1}`, lolliHeadGeo, lMat));
      head.position.set(
        lx * S - Math.sin(lRotZ) * 0.082 * S,
        basePosY + Math.cos(lRotZ) * 0.082 * S,
        lz * S
      );
      head.rotation.set(0.12, lYaw, lRotZ);
      animGroup.add(head);
    }
    stickGeo.dispose();
    lolliHeadGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    stripeW, stripeW * 1.04,
    L.lidH + 0.014 * S,
    L.baseD + 0.022 * S, L.baseD * 1.02 + 0.022 * S,
    L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (let i = 0; i < L.stripeCount; i++) {
    const frac = L.stripeCount === 1 ? 0 : (i / (L.stripeCount - 1)) - 0.5;
    const bx = frac * (stripeSpanW - stripeW);
    const band = makeMesh(`chest_lid_stripe_${i + 1}`, bandGeo, matStripe);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const crownTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.88, 0.026 * S, 0.068 * S, 0.011 * S, 2, smoothVal));
  const crownTrim = markNamedPart(makeMesh('chest_lid_icing_ridge', crownTrimGeo, matBrass));
  crownTrim.position.set(0, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5);
  lidOffset.add(crownTrim);
  crownTrimGeo.dispose();

  const medallionGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rMedallion * 0.88, -0.012 * S],
    [L.rMedallion, 0],
    [L.rMedallion * 0.88, 0.012 * S],
    [0, 0.012 * S]
  ], 16);
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const med = makeMesh(`chest_lid_medallion_${sTag}`, medallionGeo, matCandyAlt);
    med.position.set(sx * L.baseW * 0.34, L.lidH + L.archH + 0.020 * S, L.baseD * 0.5);
    lidOffset.add(med);
  }
  medallionGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.102 * S, 0.026 * S, 0.009 * S, 2, smoothVal));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.010 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.24, L.footH + L.baseH * 0.54, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.24, L.footH + L.baseH * 0.54, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.024 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_chest_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_chest_lid',
    type: 'box',
    parentNode: lidOffset,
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