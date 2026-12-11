// Asset: candy_treasure_chest | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Style: vinyl_chibi

export const meta = {
  id: 'candy_treasure_chest',
  name: 'Candy Treasure Chest',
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
  sceneTags: ['candy', 'chest', 'fairytale', 'sweet', 'loot', 'prop', 'minigame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow chest cavity for primary candy loot or glowing reward pickups',
    slot_1: 'Left interior cavity slot for secondary treat pickups',
    slot_2: 'Right interior cavity slot for secondary treat pickups',
    top_stack: 'Top center of vaulted lid for stacking small props or rewards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'strawberry_cream',
      options: ['strawberry_cream', 'mint_choco', 'caramel_berry']
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.22,
      step: 0.05
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasCandyHoard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFrostingBow: {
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
      label: 'Strawberry Cream Chest',
      values: { colorway: 'strawberry_cream', chestWidth: 0.94, scale: 1.0, hasCandyHoard: true, hasFrostingBow: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Mini Mint Candy Box',
      values: { colorway: 'mint_choco', chestWidth: 0.72, scale: 0.75, hasCandyHoard: false, hasFrostingBow: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Caramel Jackpot',
      values: { colorway: 'caramel_berry', chestWidth: 1.22, scale: 1.25, hasCandyHoard: true, hasFrostingBow: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Glowing Sugar Vault',
      values: { colorway: 'mint_choco', chestWidth: 0.96, scale: 1.0, hasCandyHoard: true, hasFrostingBow: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Empty Gift Coffer',
      values: { colorway: 'caramel_berry', chestWidth: 1.12, scale: 1.0, hasCandyHoard: false, hasFrostingBow: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'giant_swirl_lollipop',
    'gingerbread_coin_pouch',
    'peppermint_lamp_post',
    'sugar_crystal_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['strawberry_cream', 'mint_choco', 'caramel_berry'], 'strawberry_cream');
  const chestWidth = clamp(options.chestWidth, 0.72, 1.22, 0.94);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasCandyHoard = options.hasCandyHoard !== undefined ? Boolean(options.hasCandyHoard) : true;
  const hasFrostingBow = options.hasFrostingBow !== undefined ? Boolean(options.hasFrostingBow) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, chestWidth, scale: scaleVal, hasCandyHoard, hasFrostingBow, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    strawberry_cream: {
      wafer: '#D69A64', icing: '#FFF6E5', gloss: '#FF5C8A',
      velvet: '#9E2A58', brass: '#E6B24C', gem: '#FF3B6B'
    },
    mint_choco: {
      wafer: '#6B442A', icing: '#A6F0D1', gloss: '#FF7096',
      velvet: '#2A6B5D', brass: '#D9A74A', gem: '#00E5FF'
    },
    caramel_berry: {
      wafer: '#B87236', icing: '#FFE6B8', gloss: '#9B4DCA',
      velvet: '#6E2B7A', brass: '#F2C14E', gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.strawberry_cream;

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.38 * S;
  const baseD = 0.56 * S;
  const wallThick = 0.056 * S;
  const recessD = baseH * 0.74;
  const footH = 0.042 * S;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH - recessD;
  const innerHalfW = baseW * 0.5 - wallThick;
  const innerHalfD = baseD * 0.5 - wallThick;
  const L = strictLayout({
    S, baseW, baseH, baseD, wallThick, recessD, footH, lidH, archH,
    lidHingeY, lidHingeZ, cavityFloorY, innerHalfW, innerHalfD,
    hasCandyHoard, hasFrostingBow
  });

  const smoothVal = Math.min(2.6, Math.max(2.15, roleProfile.smoothness || 2.35));
  const matWafer = makeMat('mat_candy_wafer', 'wood_natural', {
    color: pal.wafer, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', weathering: 'subtle'
  });
  const matIcing = makeMat('mat_candy_icing', 'primary_surface', {
    color: pal.icing, roughness: 0.44, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matGloss = makeMat('mat_candy_gloss', 'secondary_trim', {
    color: pal.gloss, roughness: 0.14, metalness: 0.08, surfaceFinish: 'glossy'
  });
  const matVelvet = makeMat('mat_candy_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_candy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGem = makeMat('mat_candy_gem', 'emissive_core', {
    color: pal.gem, roughness: 0.10, metalness: 0.15,
    emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: pal.gem, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.gem, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
    if (matByName.mat_candy_wafer) matByName.mat_candy_wafer.color.set(p.wafer);
    if (matByName.mat_candy_icing) matByName.mat_candy_icing.color.set(p.icing);
    if (matByName.mat_candy_gloss) matByName.mat_candy_gloss.color.set(p.gloss);
    if (matByName.mat_candy_velvet) matByName.mat_candy_velvet.color.set(p.velvet);
    if (matByName.mat_candy_brass) matByName.mat_candy_brass.color.set(p.brass);
    if (matByName.mat_candy_gem) {
      matByName.mat_candy_gem.color.set(p.gem);
      setDayEmissive(matByName.mat_candy_gem, p.gem, 0.18);
      setNightEmissive(matByName.mat_candy_gem, p.gem, 1.35);
    }
  });

  // 1. Hollow wafer chest base + interior velvet lining
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWafer));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const liningGeo = makeRoundedBox(
    L.innerHalfW * 2 - 0.012 * S, 0.026 * S, L.innerHalfD * 2 - 0.012 * S, 0.008 * S, 2, smoothVal
  );
  const liningMesh = markNamedPart(makeMesh('chest_velvet_lining', liningGeo, matVelvet));
  liningMesh.position.set(0, L.cavityFloorY + 0.013 * S, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  // 2. Gumdrop feet, frosting corner pillars, sugar-pearl rivets, side carry handles & rear hinges
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.008 * S, 0.115 * S, 0.018 * S, 2, smoothVal));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.014 * S, 2, smoothVal));
  const rPearl = 0.014 * S;
  const pearlGeo = new THREE.SphereGeometry(rPearl, 10, 8);
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.088 * S, 0.115 * S, 0.008 * S, 1, 2.5));
  const rHandle = 0.054 * S;
  const handleRingGeo = new THREE.TorusGeometry(rHandle, 0.013 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`chest_foot_${sTag}_${fTag}`, footGeo, matGloss);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${sTag}_${fTag}`, cornerPostGeo, matIcing);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [ri, yFrac] of [0.24, 0.78].entries()) {
        const rivet = makeMesh(`chest_pearl_${sTag}_${fTag}_${ri + 1}`, pearlGeo, matGloss);
        rivet.position.set(
          sx * (L.baseW * 0.5 - 0.014 * S),
          L.footH + L.baseH * yFrac,
          sz * (L.baseD * 0.5 + 0.012 * S)
        );
        animGroup.add(rivet);
      }
    }

    const plate = makeMesh(`chest_handle_plate_${sTag}`, handlePlateGeo, matBrass);
    plate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(plate);

    const handleRing = makeMesh(`chest_handle_ring_${sTag}`, handleRingGeo, matGloss);
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.49, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose(); cornerPostGeo.dispose(); pearlGeo.dispose(); handlePlateGeo.dispose(); handleRingGeo.dispose();

  // Rear barrel hinges for back-3/4 silhouette detail
  const hingeBarrelGeo = makeLatheProfile(
    [[0, -0.048 * S], [0.020 * S, -0.048 * S], [0.022 * S, -0.018 * S], [0.018 * S, 0], [0.022 * S, 0.018 * S], [0.020 * S, 0.048 * S], [0, 0.048 * S]],
    12
  );
  for (const [hi, hx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const hinge = makeMesh(`chest_rear_hinge_${hi + 1}`, hingeBarrelGeo, matBrass);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(hinge);
  }
  hingeBarrelGeo.dispose();

  // 3. Front heart-shield lock plate + glowing sugar crystal gem
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.075 * S, 0.048 * S], [-0.036 * S, 0.072 * S], [0, 0.046 * S],
      [0.036 * S, 0.072 * S], [0.075 * S, 0.048 * S],
      [0.062 * S, -0.045 * S], [0, -0.098 * S], [-0.062 * S, -0.045 * S]
    ],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const rGem = 0.028 * S;
  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // 4. Front & rear crisp canvas decals
  const matFrontDecal = makeCanvasDecal('mat_candy_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF5C8A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#E6B24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#9E2A58';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SWEET LOOT', w * 0.5, h * 0.52, w - 52);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('chest_front_banner', baseMesh, matFrontDecal, [0.28 * S, 0.10 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_candy_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FF5C8A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('★', w * 0.5, h * 0.54, w * 0.6);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('chest_rear_seal', baseMesh, matRearDecal, [0.12 * S, 0.12 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional overflowing candy hoard inside hollow cavity
  if (L.hasCandyHoard) {
    const creamMoundGeo = makeSmoothBlob(Math.min(L.innerHalfW, L.innerHalfD) * 0.85, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.2,
      scaleX: (L.innerHalfW / Math.min(L.innerHalfW, L.innerHalfD)) * 0.92,
      scaleY: 0.52,
      scaleZ: 0.86,
      seed: 11
    });
    const creamMound = markNamedPart(makeMesh('candy_cream_mound', creamMoundGeo, matIcing));
    creamMound.position.set(0, L.cavityFloorY + 0.11 * S, 0);
    animGroup.add(creamMound);
    creamMoundGeo.dispose();

    const rGumdrop = 0.044 * S;
    const gumdropGeo = makeSmoothBlob(rGumdrop, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.4, scaleX: 1.0, scaleY: 0.88, scaleZ: 1.0, seed: 3 });
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    const coinGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.011 * S, 10);

    const hoardSpecs = [
      { kind: 'gumdrop', x: -0.20, y: 0.18, z: 0.06, mat: matGloss },
      { kind: 'gumdrop', x: 0.19, y: 0.17, z: -0.05, mat: matGloss },
      { kind: 'crystal', x: -0.08, y: 0.21, z: -0.04, mat: matGem },
      { kind: 'crystal', x: 0.09, y: 0.22, z: 0.05, mat: matGem },
      { kind: 'crystal', x: 0.0, y: 0.24, z: -0.01, mat: matGem },
      { kind: 'coin', x: -0.14, y: 0.19, z: -0.08, mat: matBrass },
      { kind: 'coin', x: 0.14, y: 0.19, z: 0.08, mat: matBrass },
      { kind: 'coin', x: -0.02, y: 0.20, z: 0.09, mat: matBrass }
    ];
    for (const [idx, item] of hoardSpecs.entries()) {
      const clampedX = clamp(item.x * S, -(L.innerHalfW - 0.055 * S), L.innerHalfW - 0.055 * S, 0);
      const clampedZ = clamp(item.z * S, -(L.innerHalfD - 0.055 * S), L.innerHalfD - 0.055 * S, 0);
      const geo = item.kind === 'gumdrop' ? gumdropGeo : item.kind === 'crystal' ? crystalGeo : coinGeo;
      const m = makeMesh(`candy_hoard_${item.kind}_${idx + 1}`, geo, item.mat, item.kind !== 'crystal');
      m.position.set(clampedX, L.cavityFloorY + item.y * S, clampedZ);
      m.rotation.set((rand() - 0.5) * 0.45, rand() * Math.PI, (rand() - 0.5) * 0.45);
      animGroup.add(m);
    }

    // Mini swirled lollipop resting inside the hoard
    const stickGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.16 * S, 8);
    const lolliHeadGeo = new THREE.CylinderGeometry(0.056 * S, 0.056 * S, 0.024 * S, 14);
    const lolliStick = makeMesh('candy_lolli_stick', stickGeo, matIcing);
    lolliStick.position.set(-L.innerHalfW * 0.36, L.cavityFloorY + 0.19 * S, 0.02 * S);
    lolliStick.rotation.set(0.18, 0.25, 0.36);
    animGroup.add(lolliStick);

    const lolliHead = makeMesh('candy_lolli_head', lolliHeadGeo, matGloss);
    lolliHead.position.set(-L.innerHalfW * 0.36 - 0.028 * S, L.cavityFloorY + 0.26 * S, 0.03 * S);
    lolliHead.rotation.set(Math.PI * 0.5 + 0.18, 0.25, 0.36);
    animGroup.add(lolliHead);

    gumdropGeo.dispose(); crystalGeo.dispose(); coinGeo.dispose(); stickGeo.dispose(); lolliHeadGeo.dispose();
  }

  // 6. Zeroed lid_pivot + preview open offset + hollow vaulted lid
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.03, L.lidH, L.baseD, L.baseD * 1.03, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWafer));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hollow icing & candy bands matching vaulted lid (zero interior clipping)
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.076 * S, L.lidH + 0.016 * S,
    L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.015 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const band = makeMesh(`chest_lid_band_${bIdx + 1}`, bandGeo, matIcing);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.098 * S, 0.024 * S, 0.009 * S, 2, smoothVal));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.012 * S, L.baseD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 7. Optional sculpted fondant ribbon bow + sugar sprinkles on vaulted lid crown
  if (L.hasFrostingBow) {
    const bowY = L.lidH + L.archH + 0.004 * S;
    const bowZ = L.baseD * 0.5;
    const bowKnotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.058 * S, 0.068 * S, 0.020 * S, 2, smoothVal));
    const bowKnot = markNamedPart(makeMesh('chest_bow_knot', bowKnotGeo, matGloss));
    bowKnot.position.set(0, bowY + 0.022 * S, bowZ);
    lidOffset.add(bowKnot);
    bowKnotGeo.dispose();

    const bowLoopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.018 * S], [0.135 * S, 0.052 * S], [0.165 * S, 0.006 * S], [0.128 * S, -0.044 * S], [0, -0.024 * S]],
      0.062 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }
    ));
    for (const sx of [-1, 1]) {
      const loop = makeMesh(`chest_bow_loop_${sx > 0 ? 'l' : 'r'}`, bowLoopGeo, matGloss);
      loop.position.set(sx * 0.018 * S, bowY + 0.032 * S, bowZ);
      loop.rotation.y = sx > 0 ? 0.16 : Math.PI - 0.16;
      lidOffset.add(loop);
    }
    bowLoopGeo.dispose();

    const sprinkleGeo = makeRoundedBox(0.034 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.4);
    for (const [si, sx, sz, ry] of [
      [1, -0.16, 0.11, 0.45], [2, 0.17, 0.10, -0.52],
      [3, -0.15, -0.11, -0.35], [4, 0.16, -0.10, 0.62]
    ]) {
      const sp = makeMesh(`chest_lid_sprinkle_${si}`, sprinkleGeo, si % 2 === 0 ? matGem : matBrass, false);
      sp.position.set(sx * S, bowY - 0.014 * S, bowZ + sz * S);
      sp.rotation.set(sz > 0 ? 0.28 : -0.28, ry, 0);
      lidOffset.add(sp);
    }
    sprinkleGeo.dispose();
  }

  // 8. Standard sockets & analytical physics collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerHalfW * 0.48, L.footH + L.baseH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerHalfW * 0.48, L.footH + L.baseH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + (L.hasFrostingBow ? 0.088 * S : 0.008 * S), L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_candy_chest_body',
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