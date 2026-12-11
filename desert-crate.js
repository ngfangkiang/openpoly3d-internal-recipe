// Asset: desert_crate | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'desert_crate',
  name: 'Desert Supply Crate',
  pack: 'camping_outdoor',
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
  sceneTags: ['desert', 'arid', 'crate', 'supply', 'expedition', 'prop', 'container', 'camping'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow desert crate cavity for rations, relics, or supply pickups',
    top_stack: 'Top center of the reinforced crate lid for stacking lanterns, maps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sun_bleached_oak',
      options: ['sun_bleached_oak', 'sandstone_caravan', 'outpost_tactical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.16,
      step: 0.04
    },
    hasSupplyPack: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sun-Bleached Caravan Crate',
      values: { colorway: 'sun_bleached_oak', accentColor: '', crateWidth: 0.96, hasSupplyPack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Ammo Box',
      values: { colorway: 'outpost_tactical', accentColor: '', crateWidth: 0.76, hasSupplyPack: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Oasis Expedition Crate',
      values: { colorway: 'sandstone_caravan', accentColor: '', crateWidth: 1.16, hasSupplyPack: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Supply Crate',
      values: { colorway: 'sun_bleached_oak', accentColor: '#FF9E2C', crateWidth: 1.00, hasSupplyPack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Outpost Footlocker',
      values: { colorway: 'outpost_tactical', accentColor: '#00E5FF', crateWidth: 1.12, hasSupplyPack: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'desert_water_canteen',
    'desert_brass_lantern',
    'desert_supply_barrel',
    'desert_canvas_tent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeVaultedChestBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    drawCivilizationMotif, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sun_bleached_oak', 'sandstone_caravan', 'outpost_tactical'], 'sun_bleached_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.76, 1.16, 0.96);
  const hasSupplyPack = options.hasSupplyPack !== undefined ? Boolean(options.hasSupplyPack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasSupplyPack, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    sun_bleached_oak: {
      wood: '#C89B65',
      slat: '#8E5E34',
      brass: '#D4A24C',
      iron: '#454C56',
      leather: '#6B3F22',
      canvas: '#E2C285',
      canteen: '#3B8C5A',
      glow: '#FF9E2C'
    },
    sandstone_caravan: {
      wood: '#B98552',
      slat: '#8C4B32',
      brass: '#C99646',
      iron: '#3E3936',
      leather: '#5A3420',
      canvas: '#D9C39A',
      canteen: '#2E7D8A',
      glow: '#00E5FF'
    },
    outpost_tactical: {
      wood: '#7E7654',
      slat: '#58533B',
      brass: '#C29A49',
      iron: '#363D46',
      leather: '#7A5B3A',
      canvas: '#C8B486',
      canteen: '#566B48',
      glow: '#FF7A2F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sun_bleached_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.44 * S;
  const baseD = 0.64 * S;
  const skidH = 0.044 * S;
  const wallT = 0.052 * S;
  const cavityD = baseH * 0.78;
  const cavityFloorY = skidH + baseH - cavityD;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidH = 0.088 * S;
  const lidArchH = 0.052 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const sm = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, cavityD, cavityFloorY,
    innerW, innerD, lidH, lidArchH, lidHingeY, lidHingeZ, sm
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matSlat = makeMat('mat_crate_slat', 'secondary_trim', {
    color: pal.slat, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matLeather = makeMat('mat_crate_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matCanvas = makeMat('mat_crate_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matCanteen = makeMat('mat_crate_canteen', 'primary_surface', {
    color: pal.canteen, roughness: 0.44, metalness: 0.08
  });
  const matGlow = makeMat('mat_crate_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sun_bleached_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_slat) matByName.mat_crate_slat.color.set(p.slat);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_leather) matByName.mat_crate_leather.color.set(p.leather);
    if (matByName.mat_crate_canvas) matByName.mat_crate_canvas.color.set(p.canvas);
    if (matByName.mat_crate_canteen) matByName.mat_crate_canteen.color.set(p.canteen);
    if (matByName.mat_crate_glow) {
      matByName.mat_crate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crate_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_crate_glow, gHex, 1.35);
    }
  });

  // 1. Hollow Crate Base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Caravan Skid Runners & Iron Skid Shoes
  const skidGeo = makeRoundedBox(0.11 * S, L.skidH, L.baseD * 0.96, 0.011 * S, 2, L.sm);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.126 * S, L.skidH * 0.72, 0.088 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matSlat));
    skid.position.set(sx * (L.baseW * 0.34), L.skidH * 0.5, 0);
    animGroup.add(skid);
    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`crate_skid_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
      shoe.position.set(sx * (L.baseW * 0.34), L.skidH * 0.42, sz * (L.baseD * 0.43));
      animGroup.add(shoe);
    }
  }
  skidGeo.dispose();
  shoeGeo.dispose();

  // 3. Corner Brackets, Horizontal Frame Rails, Back Center Batten & Rivets
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.baseH + 0.012 * S, 0.062 * S, 0.012 * S, 2, L.sm));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.068 * S, 0.076 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`crate_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matSlat);
      post.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(post);

      for (const [cyIdx, cy] of [L.skidH + 0.042 * S, L.lidHingeY - 0.042 * S].entries()) {
        const cap = makeMesh(`crate_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${cyIdx + 1}`, cornerCapGeo, matBrass);
        cap.position.set(sx * (L.baseW * 0.5 - 0.012 * S), cy, sz * (L.baseD * 0.5 - 0.012 * S));
        animGroup.add(cap);

        const rivet = makeMesh(`crate_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${cyIdx + 1}`, rivetGeo, matIron);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.008 * S), cy, sz * (L.baseD * 0.5 + 0.025 * S));
        animGroup.add(rivet);
      }
    }
  }
  cornerPostGeo.dispose();
  cornerCapGeo.dispose();
  rivetGeo.dispose();

  const railFBGeo = makeRoundedBox(L.baseW - 0.08 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, L.sm);
  for (const sz of [-1, 1]) {
    for (const [rIdx, ry] of [L.skidH + 0.044 * S, L.lidHingeY - 0.044 * S].entries()) {
      const rail = makeMesh(`crate_rail_${sz > 0 ? 'f' : 'b'}_${rIdx + 1}`, railFBGeo, matSlat);
      rail.position.set(0, ry, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rail);
    }
  }
  railFBGeo.dispose();

  // Rear batten & forged hinge knuckles for Back-3/4 visual richness
  const backBattenGeo = makeRoundedBox(0.068 * S, L.baseH - 0.09 * S, 0.024 * S, 0.008 * S, 1, L.sm);
  const backBatten = makeMesh('crate_back_batten', backBattenGeo, matSlat);
  backBatten.position.set(0, L.skidH + L.baseH * 0.5, -L.baseD * 0.5 - 0.009 * S);
  animGroup.add(backBatten);
  backBattenGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.11 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.072 * S, 10);
  for (const sx of [-1, 1]) {
    const leaf = makeMesh(`crate_hinge_leaf_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matIron);
    leaf.position.set(sx * (L.baseW * 0.30), L.lidHingeY - 0.055 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(leaf);

    const barrel = makeMesh(`crate_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(sx * (L.baseW * 0.30), L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(barrel);
  }
  hingeLeafGeo.dispose();
  hingeBarrelGeo.dispose();

  // 4. Side Diagonal Cross-Braces & Rope Carry Handles (+X / -X)
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.044 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const sideX1 = sx * (L.baseW * 0.5 + 0.009 * S);
    const sideX2 = sx * (L.baseW * 0.5 + 0.017 * S);
    const zSpan = L.baseD * 0.5 - 0.065 * S;
    const yBot = L.skidH + 0.062 * S;
    const yTop = L.lidHingeY - 0.062 * S;

    makeStrutBetween(`crate_side_brace_a_${sx > 0 ? 'l' : 'r'}`, [sideX1, yBot, -zSpan], [sideX1, yTop, zSpan], 0.016 * S, matSlat, {
      embed: 0.012 * S, radialSeg: 6, parent: animGroup
    });
    makeStrutBetween(`crate_side_brace_b_${sx > 0 ? 'l' : 'r'}`, [sideX2, yBot, zSpan], [sideX2, yTop, -zSpan], 0.014 * S, matSlat, {
      embed: 0.012 * S, radialSeg: 6, parent: animGroup
    });

    for (const sz of [-1, 1]) {
      const cleat = makeMesh(`crate_handle_cleat_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cleatGeo, matIron);
      cleat.position.set(sx * (L.baseW * 0.5 + 0.014 * S), L.skidH + L.baseH * 0.58, sz * 0.082 * S);
      animGroup.add(cleat);
    }

    const ropePts = [
      [sx * (L.baseW * 0.5 + 0.016 * S), L.skidH + L.baseH * 0.58, -0.078 * S],
      [sx * (L.baseW * 0.5 + 0.046 * S), L.skidH + L.baseH * 0.46, -0.048 * S],
      [sx * (L.baseW * 0.5 + 0.052 * S), L.skidH + L.baseH * 0.43, 0],
      [sx * (L.baseW * 0.5 + 0.046 * S), L.skidH + L.baseH * 0.46, 0.048 * S],
      [sx * (L.baseW * 0.5 + 0.016 * S), L.skidH + L.baseH * 0.58, 0.078 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, 0.013 * S, 12, 8, { profile: 'round', capEnds: true });
    const ropeHandle = markNamedPart(makeMesh(`crate_handle_${sx > 0 ? 'l' : 'r'}`, ropeGeo, matLeather));
    animGroup.add(ropeHandle);
    ropeGeo.dispose();
  }
  cleatGeo.dispose();

  // 5. Front Lock Escutcheon, Glowing Oasis Clasp Gem & Desert Supply Stencil Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.072 * S, 0.048 * S],
      [0.072 * S, 0.048 * S],
      [0.056 * S, -0.058 * S],
      [0, -0.084 * S],
      [-0.056 * S, -0.058 * S]
    ],
    0.022 * S,
    0.006 * S,
    { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const lockGem = markNamedPart(makeMesh('crate_clasp_beacon', lockGemGeo, matGlow, false));
  lockGem.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.030 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(62, 41, 20, 0.86)';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#E2C285';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#E2C285';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DESERT SUPPLY', w * 0.5, h * 0.38, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('CARAVAN UNIT-07', w * 0.5, h * 0.72, w - 64);
  }, { width: 512, height: 192, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.52, 0.14 * S], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Interior Canvas Liner & Desert Supply Pack (Structure Knob)
  if (hasSupplyPack) {
    const linerGeo = makeRoundedBox(L.innerW - 0.018 * S, 0.022 * S, L.innerD - 0.018 * S, 0.008 * S, 1, 2.4);
    const linerMesh = markNamedPart(makeMesh('crate_interior_liner', linerGeo, matCanvas));
    linerMesh.position.set(0, L.cavityFloorY + 0.011 * S, 0);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const floorTopY = L.cavityFloorY + 0.022 * S;

    // Rolled desert tarp along rear-left
    const rRoll = 0.068 * S;
    const rollLen = L.innerW * 0.44;
    const rollGeo = makeLatheProfile(
      [
        [0, -rollLen * 0.5],
        [rRoll * 0.94, -rollLen * 0.5],
        [rRoll, -rollLen * 0.42],
        [rRoll * 0.97, 0],
        [rRoll, rollLen * 0.42],
        [rRoll * 0.94, rollLen * 0.5],
        [0, rollLen * 0.5]
      ],
      14
    );
    const rollMesh = markNamedPart(makeMesh('supply_canvas_roll', rollGeo, matCanvas));
    rollMesh.rotation.z = Math.PI * 0.5;
    rollMesh.rotation.y = (rand() - 0.5) * 0.06;
    rollMesh.position.set(-L.innerW * 0.22, floorTopY + rRoll * 0.92, -L.innerD * 0.22);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const strapRingGeo = new THREE.TorusGeometry(rRoll * 1.03, 0.010 * S, 8, 16);
    for (const sx of [-1, 1]) {
      const ring = makeMesh(`supply_roll_strap_${sx > 0 ? 'l' : 'r'}`, strapRingGeo, matLeather);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(-L.innerW * 0.22 + sx * rollLen * 0.28, floorTopY + rRoll * 0.92, -L.innerD * 0.22);
      animGroup.add(ring);
    }
    strapRingGeo.dispose();

    // Desert water canteen upright in front-left
    const rCanteen = 0.072 * S;
    const canteenGeo = makeLatheProfile(
      [
        [0, 0],
        [rCanteen * 0.72, 0],
        [rCanteen, 0.045 * S],
        [rCanteen * 0.96, 0.135 * S],
        [rCanteen * 0.42, 0.175 * S],
        [rCanteen * 0.34, 0.205 * S],
        [0, 0.205 * S]
      ],
      14,
      [1.0, 1.0, 0.72]
    );
    const canteenMesh = markNamedPart(makeMesh('supply_water_canteen', canteenGeo, matCanteen));
    canteenMesh.position.set(-L.innerW * 0.26, floorTopY, L.innerD * 0.20);
    canteenMesh.rotation.y = 0.28;
    animGroup.add(canteenMesh);
    canteenGeo.dispose();

    const capGeo = makeLatheProfile(
      [[0, 0], [0.028 * S, 0], [0.030 * S, 0.032 * S], [0.022 * S, 0.038 * S], [0, 0.038 * S]],
      10
    );
    const canteenCap = makeMesh('supply_canteen_cap', capGeo, matBrass);
    canteenCap.position.set(-L.innerW * 0.26, floorTopY + 0.198 * S, L.innerD * 0.20);
    animGroup.add(canteenCap);
    capGeo.dispose();

    // Desert Brass Beacon Lantern (right-rear)
    const rLantern = 0.068 * S;
    const lanX = L.innerW * 0.24;
    const lanZ = -L.innerD * 0.14;
    const lanBaseGeo = makeLatheProfile(
      [[0, 0], [rLantern, 0], [rLantern * 0.92, 0.042 * S], [rLantern * 0.72, 0.052 * S], [0, 0.052 * S]],
      12
    );
    const lanBase = markNamedPart(makeMesh('supply_lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(lanX, floorTopY, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanCoreGeo = makeLatheProfile(
      [[0, 0], [rLantern * 0.56, 0], [rLantern * 0.62, 0.065 * S], [rLantern * 0.52, 0.125 * S], [0, 0.125 * S]],
      12
    );
    const lanCore = markNamedPart(makeMesh('supply_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(lanX, floorTopY + 0.048 * S, lanZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanTopGeo = makeLatheProfile(
      [[0, 0], [rLantern * 0.88, 0], [rLantern * 0.64, 0.032 * S], [rLantern * 0.28, 0.058 * S], [0, 0.064 * S]],
      12
    );
    const lanTop = makeMesh('supply_lantern_cap', lanTopGeo, matBrass);
    lanTop.position.set(lanX, floorTopY + 0.168 * S, lanZ);
    animGroup.add(lanTop);
    lanTopGeo.dispose();

    // Analytically stacked desert map/supply scrolls (front-right, zero overlap)
    const rScroll = 0.026 * S;
    const scrollLen = L.innerW * 0.34;
    const scrollGeo = makeLatheProfile(
      [[0, -scrollLen * 0.5], [rScroll, -scrollLen * 0.5], [rScroll, scrollLen * 0.5], [0, scrollLen * 0.5]],
      10
    );
    const scrollBaseZ = L.innerD * 0.22;
    const scrollPositions = [
      [L.innerW * 0.18, floorTopY + rScroll, scrollBaseZ - rScroll * 1.05],
      [L.innerW * 0.18, floorTopY + rScroll, scrollBaseZ + rScroll * 1.05],
      [L.innerW * 0.18, floorTopY + rScroll + rScroll * Math.sqrt(3), scrollBaseZ]
    ];
    for (const [idx, [px, py, pz]] of scrollPositions.entries()) {
      const sc = makeMesh(`supply_scroll_${idx + 1}`, scrollGeo, idx === 2 ? matLeather : matCanvas);
      sc.rotation.z = Math.PI * 0.5;
      sc.position.set(px, py, pz);
      animGroup.add(sc);
    }
    scrollGeo.dispose();
  }

  // 7. Articulated Hinged Lid (Zeroed lid_pivot -> lid_open_offset)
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
    L.baseW * 1.02, L.baseW * 0.96, L.lidH,
    L.baseD * 1.02, L.baseD * 0.96, L.lidArchH,
    { hollow: true, wallThickness: 0.032 * S }
  );
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const strapBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.066 * S, L.lidH + 0.014 * S,
    L.baseD * 1.045, L.baseD * 0.985, L.lidArchH + 0.012 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.044 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  for (const [bIdx, bx] of [[-L.baseW * 0.30], [L.baseW * 0.30]].map((v, i) => [i + 1, v[0]])) {
    const band = makeMesh(`crate_lid_strap_${bIdx}`, strapBandGeo, matLeather);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const buckle = makeMesh(`crate_lid_buckle_${bIdx}`, buckleGeo, matBrass);
    buckle.position.set(bx, L.lidH * 0.36, L.baseD + 0.018 * S);
    lidOffset.add(buckle);
  }
  strapBandGeo.dispose();
  buckleGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.086 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.010 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const matTopEmblem = makeCanvasDecal('mat_crate_top_emblem', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: '#4A3118',
      primaryColor: '#E2C285',
      accentColor: '#D4A24C',
      transparentBg: true
    });
  }, { width: 256, height: 256, roughness: 0.68, metalness: 0.06, clipCircle: true });

  mountSurfaceDecal('crate_top_emblem', lidMesh, matTopEmblem, [0.24 * S, 0.24 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityD * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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