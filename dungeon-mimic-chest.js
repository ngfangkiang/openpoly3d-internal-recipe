// Asset: dungeon_mimic_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Vinyl Chibi Mimic Chest
// Primary: hollow recessed base + vaulted hollow lid | Secondary: fangs, skinned tongue, glowing eyes

export const meta = {
  id: 'dungeon_mimic_chest',
  name: 'Dungeon Mimic Chest',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'trap_ambush', 'customizable_colorway'],
  sceneTags: ['dungeon', 'mimic', 'chest', 'monster', 'trap', 'fantasy', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside mimic maw cavity for bait treasure or glowing relic pickups',
    top_stack: 'Top center of vaulted lid for stacking candles or dungeon props',
    mouth_fx: 'Inside upper maw for breath, saliva, or cursed aura VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cursed_oak',
      options: ['cursed_oak', 'crypt_iron', 'gilded_avarice']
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
      min: 0.74,
      max: 1.18,
      step: 0.04
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasTongueAndEyes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Cursed Oak Mimic',
      values: { colorway: 'cursed_oak', accentColor: '', chestWidth: 0.94, scale: 1.0, hasTongueAndEyes: true, openAmount: 0.55, nightMode: false }
    },
    compact_min: {
      label: 'Disguised Crypt Mimic',
      values: { colorway: 'crypt_iron', accentColor: '', chestWidth: 0.74, scale: 0.80, hasTongueAndEyes: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Elder Hoard Mimic',
      values: { colorway: 'gilded_avarice', accentColor: '', chestWidth: 1.18, scale: 1.25, hasTongueAndEyes: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Abyssal Night Mimic',
      values: { colorway: 'crypt_iron', accentColor: '#00E5FF', chestWidth: 0.98, scale: 1.05, hasTongueAndEyes: true, openAmount: 0.65, nightMode: true }
    },
    alt_silhouette: {
      label: 'Ambush Snapping Coffer',
      values: { colorway: 'gilded_avarice', accentColor: '#FF3B6B', chestWidth: 1.08, scale: 0.95, hasTongueAndEyes: false, openAmount: 0.35, nightMode: false }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'dungeon_iron_key',
    'wall_mounted_torch',
    'gold_coin_pouch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeSkinnedTube, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cursed_oak', 'crypt_iron', 'gilded_avarice'], 'cursed_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.74, 1.18, 0.94);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);
  const hasTongueAndEyes = options.hasTongueAndEyes !== undefined ? Boolean(options.hasTongueAndEyes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chestWidth, scale: scaleVal, hasTongueAndEyes, openAmount, nightMode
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
    cursed_oak:     { wood: '#7A462B', trim: '#D4A24C', iron: '#363D47', flesh: '#C83E59', maw: '#3D1924', fang: '#F3E8D2', gold: '#F2B83B', eye: '#FF9E2C' },
    crypt_iron:     { wood: '#4C464E', trim: '#8F9AA8', iron: '#282E38', flesh: '#9B3B72', maw: '#27152B', fang: '#E9E2D4', gold: '#D4A84A', eye: '#00E5FF' },
    gilded_avarice: { wood: '#663426', trim: '#E5B84B', iron: '#483728', flesh: '#D6384C', maw: '#42161E', fang: '#FFF4DE', gold: '#FFCA3A', eye: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.cursed_oak;
  const eyeHex = resolveHex(accentColor, pal.eye);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.39 * S;
  const baseD = 0.58 * S;
  const footH = 0.042 * S;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const wallThick = 0.056 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const L = strictLayout({ S, baseW, baseH, baseD, footH, lidH, archH, wallThick, lidHingeY, lidHingeZ });

  const matWood = makeMat('mat_mimic_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_mimic_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matIron = makeMat('mat_mimic_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.85, weathering: 'subtle'
  });
  const matFlesh = makeMat('mat_mimic_flesh', 'organic_skin', {
    color: pal.flesh, roughness: 0.34, metalness: 0.04, microKind: 'hide_wrinkle', normalScale: 0.35
  });
  const matMaw = makeMat('mat_mimic_maw', 'cloth_accent', {
    color: pal.maw, roughness: 0.86, metalness: 0.02
  });
  const matFang = makeMat('mat_mimic_fang', 'organic_skin', {
    color: pal.fang, roughness: 0.42, metalness: 0.02, microKind: 'horn_bone', normalScale: 0.28
  });
  const matGold = makeMat('mat_mimic_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEyeGlow = makeMat('mat_mimic_eye_glow', 'emissive_core', {
    color: eyeHex, roughness: 0.12, metalness: 0.14,
    emissive: eyeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: eyeHex, dayEmissiveIntensity: 0.28,
    nightEmissive: eyeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cursed_oak;
    const eHex = rHex(applied.accentColor, p.eye);
    if (matByName.mat_mimic_wood) matByName.mat_mimic_wood.color.set(p.wood);
    if (matByName.mat_mimic_trim) matByName.mat_mimic_trim.color.set(p.trim);
    if (matByName.mat_mimic_iron) matByName.mat_mimic_iron.color.set(p.iron);
    if (matByName.mat_mimic_flesh) matByName.mat_mimic_flesh.color.set(p.flesh);
    if (matByName.mat_mimic_maw) matByName.mat_mimic_maw.color.set(p.maw);
    if (matByName.mat_mimic_fang) matByName.mat_mimic_fang.color.set(p.fang);
    if (matByName.mat_mimic_gold) matByName.mat_mimic_gold.color.set(p.gold);
    if (matByName.mat_mimic_eye_glow) {
      matByName.mat_mimic_eye_glow.color.set(eHex);
      setDayEmissive(matByName.mat_mimic_eye_glow, eHex, 0.28);
      setNightEmissive(matByName.mat_mimic_eye_glow, eHex, 1.45);
    }
  });

  // 1. Hollow Recessed Base Body
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.baseH * 0.74, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('mimic_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Clawed Feet, Corner Straps, Lower Bands, Handles & Rear Hinges
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.012 * S, 0.115 * S, 0.014 * S, 2, 2.5, 0.90));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.011 * S, 2, 2.6));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const clawGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [0.018 * S, 0.008 * S], [0.012 * S, 0.028 * S], [0, 0.044 * S]], 8
  ));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`mimic_foot_${sideTag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.baseD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      if (sz > 0) {
        const claw = makeMesh(`mimic_foot_claw_${sideTag}`, clawGeo, matFang);
        claw.position.set(sx * (L.baseW * 0.5 - 0.045 * S), 0.018 * S, L.baseD * 0.5 - 0.008 * S);
        claw.rotation.set(Math.PI * 0.44, sx * 0.25, 0);
        animGroup.add(claw);
      }

      const post = makeMesh(`mimic_corner_${sideTag}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [0.22, 0.80].entries()) {
        const rivet = makeMesh(`mimic_rivet_${sideTag}_${ryIdx}`, rivetGeo, matTrim);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }

    const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.11 * S, 0.008 * S, 1, 2.6));
    const handlePlate = makeMesh(`mimic_handle_plate_${sx > 0 ? 'l' : 'r'}`, handlePlateGeo, matTrim);
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(handlePlate);
    handlePlateGeo.dispose();

    const rHandle = 0.054 * S;
    const handleRing = makeMesh(`mimic_handle_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(rHandle, 0.012 * S, 8, 14), matIron);
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.rotation.z = sx * 0.18;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.46, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose(); cornerPostGeo.dispose(); clawGeo.dispose();

  const lowerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.07 * S, 0.046 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  for (const [szTag, sz] of [['front', 1], ['back', -1]]) {
    const band = makeMesh(`mimic_lower_band_${szTag}`, lowerBandGeo, matIron);
    band.position.set(0, L.footH + 0.055 * S, sz * (L.baseD * 0.5 + 0.004 * S));
    animGroup.add(band);
  }
  lowerBandGeo.dispose();

  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.058 * S, 0.044 * S, 0.014 * S, 2, 2.4));
  for (const [hTag, hx] of [['l', L.baseW * 0.28], ['r', -L.baseW * 0.28]]) {
    const hinge = makeMesh(`mimic_rear_hinge_${hTag}`, hingeBarrelGeo, matIron);
    hinge.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(hinge);
  }
  hingeBarrelGeo.dispose();

  // Front Lock Escutcheon + Glowing Cursed Lock Gem + Asymmetric Broken Chain
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.076 * S, 0.056 * S], [0.076 * S, 0.056 * S], [0.058 * S, -0.068 * S], [0, -0.102 * S], [-0.058 * S, -0.068 * S]],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('mimic_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.054 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGem = markNamedPart(makeMesh('mimic_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))), matEyeGlow, false));
  lockGem.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(lockGem);

  const linkGeo = new THREE.TorusGeometry(0.024 * S, 0.0075 * S, 6, 12);
  for (let ci = 0; ci < 3; ci++) {
    const link = makeMesh(`mimic_broken_chain_${ci + 1}`, linkGeo, matIron);
    link.position.set(L.baseW * 0.34 + ci * 0.012 * S, L.footH + L.baseH * 0.66 - ci * 0.036 * S, L.baseD * 0.5 + 0.024 * S);
    link.rotation.set(0.15, ci % 2 === 0 ? 0.35 : Math.PI * 0.5 + 0.25, -0.22);
    animGroup.add(link);
  }
  linkGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_mimic_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.18, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.82, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.24 });
  mountSurfaceDecal('mimic_front_crest', baseMesh, matRuneDecal, [0.24 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.075 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Interior Maw Floor, Lower Gums, Lower Fangs & Bait Gold Hoard
  const innerW = L.baseW - L.wallThick * 2.15;
  const innerD = L.baseD - L.wallThick * 2.15;
  const mawFloorGeo = makeRoundedBox(innerW, 0.045 * S, innerD, 0.012 * S, 1, 2.4);
  const mawFloor = markNamedPart(makeMesh('mimic_maw_floor', mawFloorGeo, matMaw));
  mawFloor.position.set(0, L.footH + L.baseH * 0.32, 0);
  animGroup.add(mawFloor);
  mawFloorGeo.dispose();

  const lowerGumFrontGeo = makeRoundedBox(innerW + 0.012 * S, 0.052 * S, 0.058 * S, 0.018 * S, 2, 2.2);
  const lowerGumFront = markNamedPart(makeMesh('mimic_lower_gum', lowerGumFrontGeo, matFlesh));
  lowerGumFront.position.set(0, L.lidHingeY - 0.018 * S, innerD * 0.5 - 0.022 * S);
  animGroup.add(lowerGumFront);
  lowerGumFrontGeo.dispose();

  const makeFangGeo = (rBase, hFang) => makeLatheProfile([
    [0, 0],
    [rBase, 0.008 * S],
    [rBase * 0.88, hFang * 0.32],
    [rBase * 0.52, hFang * 0.72],
    [0, hFang]
  ], 10);

  const lowerFangCount = 7;
  for (let i = 0; i < lowerFangCount; i++) {
    const t = lowerFangCount > 1 ? i / (lowerFangCount - 1) : 0.5;
    const fx = (t - 0.5) * (innerW - 0.06 * S);
    const isCanine = i === 0 || i === lowerFangCount - 1;
    const rFang = (isCanine ? 0.026 : 0.020) * S;
    const hFang = (isCanine ? 0.105 : 0.074 + (i % 2) * 0.014) * S;
    const fGeo = makeFangGeo(rFang, hFang);
    const fang = makeMesh(`mimic_lower_fang_${i + 1}`, fGeo, matFang);
    fang.position.set(fx, L.lidHingeY - 0.012 * S, innerD * 0.5 - 0.018 * S);
    fang.rotation.set(-0.16 + (rand() - 0.5) * 0.08, 0, (t - 0.5) * -0.18 + (rand() - 0.5) * 0.06);
    animGroup.add(fang);
    fGeo.dispose();
  }
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const fGeo = makeFangGeo(0.021 * S, 0.076 * S);
    const sideFang = makeMesh(`mimic_lower_side_fang_${sTag}`, fGeo, matFang);
    sideFang.position.set(sx * (innerW * 0.5 - 0.022 * S), L.lidHingeY - 0.012 * S, 0.04 * S);
    sideFang.rotation.set(0.08, 0, sx * 0.18);
    animGroup.add(sideFang);
    fGeo.dispose();
  }

  const moundGeo = makeSmoothBlob(L.baseW * 0.24, {
    wSeg: 12, hSeg: 8, amp: 0.08, freq: 3.1, scaleX: 1.32, scaleY: 0.42, scaleZ: 0.72, seed: 11
  });
  const baitMound = markNamedPart(makeMesh('mimic_bait_hoard', moundGeo, matGold));
  baitMound.position.set(0, L.footH + L.baseH * 0.54, -0.06 * S);
  animGroup.add(baitMound);
  moundGeo.dispose();

  const baitGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  for (const [gi, gx, gy, gz] of [[1, -0.13, 0.04, -0.03], [2, 0.14, 0.05, -0.08], [3, -0.02, 0.06, -0.10]]) {
    const g = makeMesh(`mimic_bait_gem_${gi}`, baitGemGeo, matEyeGlow, false);
    g.position.set(gx * S, L.footH + L.baseH * 0.62 + gy * S, gz * S);
    g.rotation.set(0.4 * gi, 0.6 * gi, 0.2 * gi);
    animGroup.add(g);
  }
  baitGemGeo.dispose();

  // 4. Articulated Skinned Curling Tongue (when hasTongueAndEyes)
  if (hasTongueAndEyes) {
    const tonguePivot = markNamedPart(makeBonePivot('tongue_pivot', animGroup, [0, L.footH + L.baseH * 0.62, -0.04 * S], {
      role: 'tongue_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-25, 35], y: [-35, 35], z: [-20, 20] }
    }));

    const tonguePoints = openAmount >= 0.22
      ? [
          [0, -0.02 * S, -0.04 * S],
          [0.01 * S, 0.07 * S, 0.12 * S],
          [0.04 * S, 0.10 * S, 0.28 * S],
          [0.09 * S, 0.03 * S, 0.43 * S],
          [0.12 * S, -0.09 * S, 0.49 * S],
          [0.07 * S, -0.14 * S, 0.44 * S]
        ]
      : [
          [0, -0.02 * S, -0.04 * S],
          [0.02 * S, 0.02 * S, 0.05 * S],
          [0.06 * S, 0.01 * S, 0.13 * S],
          [0.02 * S, -0.01 * S, 0.17 * S]
        ];
    const tongueRadii = openAmount >= 0.22
      ? [0.062 * S, 0.056 * S, 0.048 * S, 0.038 * S, 0.026 * S, 0.014 * S]
      : [0.054 * S, 0.046 * S, 0.034 * S, 0.018 * S];

    const tongueRig = makeSkinnedTube('mimic_tongue', tonguePoints, tongueRadii, matFlesh, {
      boneCount: 3,
      bonePrefix: 'tongue',
      parent: tonguePivot,
      profile: 'ribbon',
      aspect: 0.44,
      normalHint: [0, 1, 0],
      tubularSeg: 18,
      radialSeg: 10
    });
    markNamedPart(tongueRig.mesh);
  }

  // 5. Hinged Hollow Vaulted Lid, Upper Fangs & Glowing Eyes
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.16, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('mimic_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.076 * S, L.lidH + 0.016 * S, L.baseD + 0.024 * S, L.baseD + 0.028 * S, L.archH + 0.015 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`mimic_lid_band_${bIdx}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.04 * S, 0.024 * S, 0.062 * S, 0.008 * S, 1, 2.6));
  const lidSpine = makeMesh('mimic_lid_spine', spineGeo, matIron);
  lidSpine.position.set(0, L.lidH + L.archH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(lidSpine);
  spineGeo.dispose();

  for (const [rIdx, rx] of [-0.36, -0.12, 0.12, 0.36].entries()) {
    const sRivet = makeMesh(`mimic_spine_rivet_${rIdx + 1}`, rivetGeo, matTrim);
    sRivet.position.set(rx * L.baseW, L.lidH + L.archH + 0.016 * S, L.baseD * 0.5);
    lidOffset.add(sRivet);
  }
  rivetGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.098 * S, 0.026 * S, 0.009 * S, 2, 2.6));
  const lidHasp = markNamedPart(makeMesh('mimic_lid_hasp', haspGeo, matTrim));
  lidHasp.position.set(0, -0.010 * S, L.baseD + 0.018 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  const upperGumGeo = makeRoundedBox(innerW + 0.010 * S, 0.048 * S, 0.056 * S, 0.016 * S, 2, 2.2);
  const upperGum = markNamedPart(makeMesh('mimic_upper_gum', upperGumGeo, matFlesh));
  upperGum.position.set(0, 0.016 * S, L.baseD - L.wallThick * 0.85);
  lidOffset.add(upperGum);
  upperGumGeo.dispose();

  const upperFangCount = 8;
  for (let i = 0; i < upperFangCount; i++) {
    const t = upperFangCount > 1 ? i / (upperFangCount - 1) : 0.5;
    const fx = (t - 0.5) * (innerW - 0.04 * S);
    const isCanine = i === 1 || i === upperFangCount - 2;
    const rFang = (isCanine ? 0.025 : 0.019) * S;
    const hFang = (isCanine ? 0.112 : 0.072 + ((i + 1) % 2) * 0.016) * S;
    const fGeo = makeFangGeo(rFang, hFang);
    const fang = makeMesh(`mimic_upper_fang_${i + 1}`, fGeo, matFang);
    fang.position.set(fx, 0.012 * S, L.baseD - L.wallThick * 0.78);
    fang.rotation.set(Math.PI + 0.14 + (rand() - 0.5) * 0.08, 0, (t - 0.5) * 0.16 + (rand() - 0.5) * 0.06);
    lidOffset.add(fang);
    fGeo.dispose();
  }
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const fGeo = makeFangGeo(0.020 * S, 0.074 * S);
    const sideFang = makeMesh(`mimic_upper_side_fang_${sTag}`, fGeo, matFang);
    sideFang.position.set(sx * (innerW * 0.5 - 0.024 * S), 0.012 * S, L.baseD * 0.62);
    sideFang.rotation.set(Math.PI - 0.06, 0, sx * -0.18);
    lidOffset.add(sideFang);
    fGeo.dispose();
  }

  // Expressive Mimic Eyes & Furrowed Brows on Front Vaulted Face
  if (hasTongueAndEyes) {
    const rEye = 0.056 * S;
    const eyeY = L.lidH * 0.88;
    const eyeZ = L.baseD - 0.012 * S;
    const eyeSocketGeo = makeSmoothBlob(rEye * 1.18, { wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.5, scaleX: 1.15, scaleY: 0.96, scaleZ: 0.68, seed: 5 });
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(rEye * 2.5, 0.030 * S, 0.044 * S, 0.010 * S, 2, 2.4));
    const eyeRingGeo = new THREE.TorusGeometry(rEye * 0.82, 0.008 * S, 8, 16);

    for (const [eTag, sx] of [['l', 1], ['r', -1]]) {
      const ex = sx * L.baseW * 0.165;
      const socket = makeMesh(`mimic_eye_socket_${eTag}`, eyeSocketGeo, matFlesh);
      socket.position.set(ex, eyeY, eyeZ - 0.008 * S);
      lidOffset.add(socket);

      const eyeObj = buildStylizedEye(`mimic_eye_${eTag}`, {
        radius: rEye,
        irisColor: eyeHex,
        scleraColor: '#FFF3D6',
        pupilShape: 'slit',
        highlightStyle: 'anime_dual',
        showLash: false,
        showEyelid: true,
        eyelidColor: pal.flesh,
        skinMat: matFlesh
      });
      eyeObj.group.position.set(ex, eyeY, eyeZ + 0.010 * S);
      eyeObj.group.rotation.set(-0.24, sx * 0.16, 0);
      lidOffset.add(eyeObj.group);

      const glowRing = makeMesh(`mimic_eye_glow_ring_${eTag}`, eyeRingGeo, matEyeGlow, false);
      glowRing.position.set(ex, eyeY, eyeZ + 0.022 * S);
      glowRing.rotation.set(-0.24, sx * 0.16, 0);
      lidOffset.add(glowRing);

      const brow = makeMesh(`mimic_brow_${eTag}`, browGeo, matIron);
      brow.position.set(ex, eyeY + rEye * 0.92, eyeZ + 0.006 * S);
      brow.rotation.set(-0.26, sx * 0.14, sx * 0.24);
      lidOffset.add(brow);
    }
    eyeSocketGeo.dispose(); browGeo.dispose(); eyeRingGeo.dispose();

    const rSmallEye = 0.032 * S;
    const thirdSocketGeo = makeSmoothBlob(rSmallEye * 1.18, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.1, scaleY: 0.95, scaleZ: 0.65, seed: 9 });
    const thirdSocket = makeMesh('mimic_eye_socket_third', thirdSocketGeo, matFlesh);
    thirdSocket.position.set(-L.baseW * 0.05, eyeY + 0.072 * S, eyeZ - 0.038 * S);
    lidOffset.add(thirdSocket);
    thirdSocketGeo.dispose();

    const thirdEye = buildStylizedEye('mimic_eye_third', {
      radius: rSmallEye,
      irisColor: eyeHex,
      scleraColor: '#FFF3D6',
      pupilShape: 'slit',
      highlightStyle: 'single',
      showLash: false,
      showEyelid: false,
      skinMat: matFlesh
    });
    thirdEye.group.position.set(-L.baseW * 0.05, eyeY + 0.076 * S, eyeZ - 0.026 * S);
    thirdEye.group.rotation.set(-0.46, -0.08, 0);
    lidOffset.add(thirdEye.group);
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('mouth_fx', lidOffset, [0, 0.04 * S, L.baseD * 0.72], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_mimic_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_mimic_lid',
    type: 'box',
    parentNode: lidPivot,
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