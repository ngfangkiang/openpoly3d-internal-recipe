// Asset: arrow_fletching_crate | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Openable timber arrow-fletching crate with hollow vaulted lid, stacked arrow bundles,
// feather & resin crafting bay, and optional side fletching jig + floor quiver bucket.

export const meta = {
  id: 'arrow_fletching_crate',
  name: 'Arrow Fletching Crate',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'archery', 'fletching', 'arrows', 'crate', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside crate cavity for arrow bundles, wax tins, or crafting pickups',
    top_stack: 'Top center of crate lid for stacking finished quivers, bowstrings, or small props',
    slot_1: 'Side crafting shelf mount for a fletching tool, lantern, or extra quiver'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_pine',
      options: ['ranger_pine', 'royal_yew', 'dark_ironwood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.78,
      max: 1.24,
      step: 0.04
    },
    arrowBundleCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 1,
      max: 4,
      step: 1
    },
    hasSideJigRack: {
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
      label: 'Ranger Fletching Crate',
      values: {
        colorway: 'ranger_pine',
        accentColor: '',
        crateWidth: 0.98,
        arrowBundleCount: 3,
        hasSideJigRack: true,
        openAmount: 0.55,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Sealed Supply Crate',
      values: {
        colorway: 'dark_ironwood',
        accentColor: '',
        crateWidth: 0.78,
        arrowBundleCount: 1,
        hasSideJigRack: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Master Fletcher Chest',
      values: {
        colorway: 'royal_yew',
        accentColor: '',
        crateWidth: 1.24,
        arrowBundleCount: 4,
        hasSideJigRack: true,
        openAmount: 0.80,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Watch Lantern Crate',
      values: {
        colorway: 'dark_ironwood',
        accentColor: '#FF9E2C',
        crateWidth: 1.02,
        arrowBundleCount: 3,
        hasSideJigRack: true,
        openAmount: 0.65,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Field Munitions Box',
      values: {
        colorway: 'royal_yew',
        accentColor: '#3B8C5A',
        crateWidth: 1.12,
        arrowBundleCount: 2,
        hasSideJigRack: false,
        openAmount: 0.25,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'archery_target_stand',
    'fletcher_workbench',
    'wooden_bow_rack',
    'quiver_arrow_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFeatherGeo,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_pine', 'royal_yew', 'dark_ironwood'], 'ranger_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.78, 1.24, 0.98);
  const arrowBundleCount = clampInt(options.arrowBundleCount, 1, 4, 3);
  const hasSideJigRack = options.hasSideJigRack !== undefined ? Boolean(options.hasSideJigRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, crateWidth, arrowBundleCount, hasSideJigRack, openAmount, nightMode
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
    ranger_pine:   { wood: '#9C6B3F', woodDark: '#6E4726', lining: '#3B5C42', leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', feather: '#C93B4B', shaft: '#DFC397', glow: '#FF9E2C' },
    royal_yew:     { wood: '#8B4F2B', woodDark: '#5C3119', lining: '#2F4F7E', leather: '#4D2C1A', iron: '#3E4652', brass: '#E2B44E', feather: '#2F6FD6', shaft: '#E6CFA8', glow: '#FFAE38' },
    dark_ironwood: { wood: '#5C4838', woodDark: '#3E2F24', lining: '#4C3648', leather: '#3B281B', iron: '#2C323B', brass: '#BFA054', feather: '#3B8C5A', shaft: '#D5BE95', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_pine;
  const featherHex = resolveHex(accentColor, pal.feather);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const baseW = crateWidth * S;
  const baseH = 0.42 * S;
  const baseD = 0.58 * S;
  const skidH = 0.052 * S;
  const wallT = 0.048 * S;
  const lidH = 0.088 * S;
  const archH = 0.072 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const cavityDepth = baseH * 0.80;
  const cavityFloorY = skidH + baseH - cavityDepth;
  const dividerX = innerW * 0.20;
  const rShaft = 0.0095 * S;
  const rQuiver = 0.115 * S;
  const quiverH = 0.44 * S;
  const quiverX = -(baseW * 0.5 + rQuiver + 0.042 * S);
  const quiverZ = 0.05 * S;
  const rLantern = 0.048 * S;
  const shelfW = 0.20 * S;
  const shelfD = 0.28 * S;
  const shelfY = skidH + baseH * 0.58;
  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, lidH, archH,
    lidHingeY, lidHingeZ, innerW, innerD, cavityDepth, cavityFloorY,
    dividerX, rShaft, rQuiver, quiverH, quiverX, quiverZ,
    rLantern, shelfW, shelfD, shelfY, arrowBundleCount, hasSideJigRack
  });

  const smooth = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.6, 2.35);
  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_crate_batten', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matShaft = makeMat('mat_arrow_shaft', 'wood_natural', {
    color: pal.shaft, roughness: 0.66, metalness: 0.02
  });
  const matLining = makeMat('mat_felt_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_leather_strap', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
  });
  const matFeather = makeMat('mat_fletch_feather', 'primary_surface', {
    color: featherHex, roughness: 0.50, metalness: 0.02
  });
  const matFeatherCream = makeMat('mat_fletch_cream', 'secondary_trim', {
    color: '#FFF6E5', roughness: 0.54, metalness: 0.02
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_pine;
    const fHex = rHex(applied.accentColor, p.feather);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_batten) matByName.mat_crate_batten.color.set(p.woodDark);
    if (matByName.mat_arrow_shaft) matByName.mat_arrow_shaft.color.set(p.shaft);
    if (matByName.mat_felt_lining) matByName.mat_felt_lining.color.set(p.lining);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_fletch_feather) matByName.mat_fletch_feather.color.set(fHex);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  // 1. Floor Skid Runners (y = 0) & Hollow Crate Body
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.skidH, L.baseD + 0.036 * S, 0.012 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matWoodDark));
    skid.position.set(sx * (L.baseW * 0.5 - 0.11 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_body_shell', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Horizontal front/back framing battens & side cleats (protrude 0.015 m, zero coplanar Z-fighting)
  const fbBattenGeo = makeRoundedBox(L.baseW - 0.08 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, smooth);
  for (const sz of [-1, 1]) {
    for (const [bIdx, by] of [[1, L.skidH + 0.055 * S], [2, L.skidH + L.baseH - 0.055 * S]]) {
      const batten = makeMesh(`crate_batten_${sz > 0 ? 'f' : 'b'}_${bIdx}`, fbBattenGeo, matWoodDark);
      batten.position.set(0, by, sz * (L.baseD * 0.5 + 0.009 * S));
      animGroup.add(batten);
    }
  }
  fbBattenGeo.dispose();

  const sideBattenGeo = makeRoundedBox(0.018 * S, 0.042 * S, L.baseD - 0.08 * S, 0.006 * S, 1, smooth);
  for (const sx of [-1, 1]) {
    for (const [bIdx, by] of [[1, L.skidH + 0.055 * S], [2, L.skidH + L.baseH - 0.055 * S]]) {
      const sb = makeMesh(`crate_side_batten_${sx > 0 ? 'l' : 'r'}_${bIdx}`, sideBattenGeo, matWoodDark);
      sb.position.set(sx * (L.baseW * 0.5 + 0.009 * S), by, 0);
      animGroup.add(sb);
    }
  }
  sideBattenGeo.dispose();

  // Forged iron corner brackets, chunky 1.5x brass rivets & side carry handles
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH + 0.012 * S, 0.058 * S, 0.010 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const handlePlateGeo = makeRoundedBox(0.016 * S, 0.085 * S, 0.13 * S, 0.005 * S, 1, smooth);
  const handleRingGeo = new THREE.TorusGeometry(0.046 * S, 0.011 * S, 8, 14);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`crate_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
      corner.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(corner);

      for (const [rIdx, ry] of [[1, L.skidH + 0.068 * S], [2, L.skidH + L.baseH - 0.068 * S]]) {
        const riv = makeMesh(`crate_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${rIdx}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.baseW * 0.5 - 0.014 * S), ry, sz * (L.baseD * 0.5 + 0.016 * S));
        animGroup.add(riv);
      }
    }

    const plate = makeMesh(`crate_handle_plate_${sx > 0 ? 'l' : 'r'}`, handlePlateGeo, matIron);
    plate.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.skidH + L.baseH * 0.48, sx > 0 && hasSideJigRack ? -0.15 * S : 0);
    animGroup.add(plate);

    const ring = makeMesh(`crate_handle_ring_${sx > 0 ? 'l' : 'r'}`, handleRingGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.baseW * 0.5 + 0.024 * S), L.skidH + L.baseH * 0.44, sx > 0 && hasSideJigRack ? -0.15 * S : 0);
    animGroup.add(ring);
  }
  cornerGeo.dispose(); handlePlateGeo.dispose(); handleRingGeo.dispose();

  // Rear forged strap hinges (back_34 detail, aligned with lid_pivot at lidHingeY / lidHingeZ)
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.14 * S, 0.018 * S, 0.005 * S, 1, smooth));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.072 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const strap = makeMesh(`rear_hinge_strap_${hIdx}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidHingeY - 0.075 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(strap);

    const knuckle = makeMesh(`rear_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeStrapGeo.dispose(); hingeKnuckleGeo.dispose();

  // Front brass lock escutcheon + stenciled shipping crest decal
  const lockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.062 * S, 0.048 * S], [0.062 * S, 0.048 * S], [0.048 * S, -0.052 * S], [0, -0.076 * S], [-0.048 * S, -0.052 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_lock_plate', lockGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(lockPlate);
  lockGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_fletching_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3C2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(44, h * 0.34);
    ctx2d.lineTo(w - 44, h * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w - 36, h * 0.34);
    ctx2d.lineTo(w - 64, h * 0.22);
    ctx2d.lineTo(w - 64, h * 0.46);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(44, h * 0.34);
    ctx2d.lineTo(68, h * 0.20);
    ctx2d.lineTo(94, h * 0.20);
    ctx2d.lineTo(74, h * 0.34);
    ctx2d.lineTo(94, h * 0.48);
    ctx2d.lineTo(68, h * 0.48);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLETCHING', w * 0.5, h * 0.72, w - 56);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matStencilDecal, [0.34 * S, 0.15 * S], {
    face: '+z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Interior Felt Liner, Wooden Compartment Dividers & Arrow Bundles
  const linerGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.018 * S, L.innerD - 0.016 * S, 0.004 * S, 1, 2.2);
  const linerMesh = markNamedPart(makeMesh('crate_felt_liner', linerGeo, matLining));
  linerMesh.position.set(0, L.cavityFloorY + 0.009 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const divH = L.cavityDepth * 0.78;
  const divMainGeo = makeRoundedBox(0.020 * S, divH, L.innerD - 0.018 * S, 0.004 * S, 1, smooth);
  const divMain = markNamedPart(makeMesh('crate_divider_main', divMainGeo, matWoodDark));
  divMain.position.set(L.dividerX, L.cavityFloorY + 0.018 * S + divH * 0.5, 0);
  animGroup.add(divMain);
  divMainGeo.dispose();

  const rightBayW = L.innerW * 0.5 - L.dividerX - 0.022 * S;
  const rightBayCenterX = L.dividerX + 0.012 * S + rightBayW * 0.5;
  const divSubGeo = makeRoundedBox(rightBayW, divH * 0.75, 0.018 * S, 0.004 * S, 1, smooth);
  const divSub = makeMesh('crate_divider_sub', divSubGeo, matWoodDark);
  divSub.position.set(rightBayCenterX, L.cavityFloorY + 0.018 * S + divH * 0.375, 0.02 * S);
  animGroup.add(divSub);
  divSubGeo.dispose();

  // Reusable arrow components for interior stacked bundles (running along X axis)
  const arrowBayW = (L.dividerX - 0.024 * S) - (-L.innerW * 0.5 + 0.018 * S);
  const arrowBayCenterX = (-L.innerW * 0.5 + 0.018 * S) + arrowBayW * 0.5;
  const arrowLen = arrowBayW * 0.88;
  const shaftGeo = new THREE.CylinderGeometry(L.rShaft, L.rShaft * 0.92, arrowLen, 7);
  shaftGeo.rotateZ(-Math.PI * 0.5);

  const broadheadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.020 * S], [0.056 * S, 0], [0, -0.020 * S], [-0.012 * S, 0]],
    0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const vaneGeo = makeBeveledExtrude(
    [[0, 0], [0.018 * S, 0.022 * S], [0.082 * S, 0.018 * S], [0.095 * S, 0]],
    0.004 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }
  );

  // Analytical stacked arrow bundles (pyramid rows inside arrow bay, zero clipping)
  const bundleSlots = [
    { y: L.cavityFloorY + 0.056 * S, z: -0.105 * S },
    { y: L.cavityFloorY + 0.056 * S, z: 0.105 * S },
    { y: L.cavityFloorY + 0.138 * S, z: -0.045 * S },
    { y: L.cavityFloorY + 0.138 * S, z: 0.075 * S }
  ];
  const rBundleRing = 0.036 * S;
  const strapPts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    strapPts.push([0, Math.sin(a) * rBundleRing, Math.cos(a) * rBundleRing]);
  }
  const bundleStrapGeo = makeTaperedTube(strapPts, 0.0075 * S, 14, 6, { closed: true, profile: 'strap', aspect: 1.8 });

  const localArrowOffsets = [
    [0, -L.rShaft * 1.1, -L.rShaft * 1.15],
    [0, -L.rShaft * 1.1, L.rShaft * 1.15],
    [0, L.rShaft * 0.9, -L.rShaft * 1.85],
    [0, L.rShaft * 0.9, 0],
    [0, L.rShaft * 0.9, L.rShaft * 1.85]
  ];

  for (let b = 0; b < L.arrowBundleCount; b++) {
    const slot = bundleSlots[b];
    const bGroup = markNamedPart(makeGroup(`arrow_bundle_${b + 1}`));
    bGroup.position.set(arrowBayCenterX, slot.y, slot.z);
    bGroup.rotation.y = (rand() - 0.5) * 0.06;
    animGroup.add(bGroup);

    for (const [aIdx, [ox, oy, oz]] of localArrowOffsets.entries()) {
      const sh = makeMesh(`bundle_${b + 1}_shaft_${aIdx + 1}`, shaftGeo, matShaft);
      sh.position.set(ox, oy, oz);
      bGroup.add(sh);

      const tip = makeMesh(`bundle_${b + 1}_tip_${aIdx + 1}`, broadheadGeo, matIron);
      tip.position.set(arrowLen * 0.5 - 0.004 * S, oy, oz);
      bGroup.add(tip);

      const fMat = aIdx % 2 === 0 ? matFeather : matFeatherCream;
      for (const [vIdx, ang] of [[1, 0], [2, (Math.PI * 2) / 3], [3, (Math.PI * 4) / 3]]) {
        const vane = makeMesh(`bundle_${b + 1}_vane_${aIdx + 1}_${vIdx}`, vaneGeo, fMat);
        vane.position.set(-arrowLen * 0.5 + 0.012 * S, oy, oz);
        vane.rotation.x = ang;
        bGroup.add(vane);
      }
    }

    for (const [sIdx, sx] of [[1, -arrowLen * 0.16], [2, arrowLen * 0.16]]) {
      const strap = makeMesh(`bundle_${b + 1}_strap_${sIdx}`, bundleStrapGeo, matLeather);
      strap.position.set(sx, 0, 0);
      bGroup.add(strap);
    }
  }
  shaftGeo.dispose(); broadheadGeo.dispose(); vaneGeo.dispose(); bundleStrapGeo.dispose();

  // Right Bay Rear: Wooden Feather Cup + 5 Fanned Fletching Feathers
  const rCup = Math.min(rightBayW * 0.34, 0.072 * S);
  const cupH = 0.14 * S;
  const cupGeo = makeLatheProfile([
    [0, 0], [rCup * 0.84, 0], [rCup, cupH * 0.45], [rCup * 0.96, cupH],
    [rCup * 0.78, cupH], [rCup * 0.76, cupH * 0.20], [0, cupH * 0.20]
  ], 14);
  const cupMesh = markNamedPart(makeMesh('feather_supply_cup', cupGeo, matWoodDark));
  cupMesh.position.set(rightBayCenterX, L.cavityFloorY + 0.018 * S, -0.105 * S);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const plumeGeo = makeFeatherGeo(0.21 * S, 0.044 * S, 0.007 * S, { droop: 0.022 * S, side: 'l', style: 'avian_organic' });
  plumeGeo.rotateX(-Math.PI * 0.5);
  for (let f = 0; f < 5; f++) {
    const a = (f / 5) * Math.PI * 2 + 0.2;
    const plume = makeMesh(`spare_feather_${f + 1}`, plumeGeo, f % 2 === 0 ? matFeather : matFeatherCream);
    plume.position.set(
      rightBayCenterX + Math.cos(a) * rCup * 0.36,
      L.cavityFloorY + 0.08 * S,
      -0.105 * S + Math.sin(a) * rCup * 0.36
    );
    plume.rotation.set(0.18 * Math.sin(a), a, -0.22 * Math.cos(a));
    animGroup.add(plume);
  }
  plumeGeo.dispose();

  // Right Bay Front: Beeswax / Pine-Resin Pot & Waxed Linen Thread Spool
  const rPot = Math.min(rightBayW * 0.28, 0.056 * S);
  const potH = 0.11 * S;
  const potGeo = makeLatheProfile([
    [0, 0], [rPot * 0.85, 0], [rPot, potH * 0.55], [rPot * 0.88, potH], [0, potH]
  ], 14);
  const potMesh = markNamedPart(makeMesh('resin_wax_pot', potGeo, matBrass));
  potMesh.position.set(rightBayCenterX - rightBayW * 0.16, L.cavityFloorY + 0.018 * S, 0.13 * S);
  animGroup.add(potMesh);
  potGeo.dispose();

  const waxCoreGeo = new THREE.CylinderGeometry(rPot * 0.72, rPot * 0.72, 0.016 * S, 12);
  const waxCore = makeMesh('resin_wax_pool', waxCoreGeo, matGlow, false);
  waxCore.position.set(rightBayCenterX - rightBayW * 0.16, L.cavityFloorY + 0.018 * S + potH + 0.004 * S, 0.13 * S);
  animGroup.add(waxCore);
  waxCoreGeo.dispose();

  const rSpool = Math.min(rightBayW * 0.22, 0.042 * S);
  const spoolH = 0.10 * S;
  const spoolGeo = makeLatheProfile([
    [0, 0], [rSpool, 0], [rSpool, 0.016 * S], [rSpool * 0.76, 0.022 * S],
    [rSpool * 0.76, spoolH - 0.022 * S], [rSpool, spoolH - 0.016 * S], [rSpool, spoolH], [0, spoolH]
  ], 12);
  const spoolMesh = markNamedPart(makeMesh('bowstring_spool', spoolGeo, matFeatherCream));
  spoolMesh.position.set(rightBayCenterX + rightBayW * 0.22, L.cavityFloorY + 0.018 * S, 0.13 * S);
  animGroup.add(spoolMesh);
  spoolGeo.dispose();

  // 3. Articulated Hinged Hollow Vaulted Lid (Zeroed Rest Pose + makeOffsetGroup)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW + 0.016 * S, L.baseW + 0.020 * S, L.lidH, L.baseD + 0.016 * S, L.baseD + 0.020 * S, L.archH, {
    hollow: true, wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('crate_lid_shell', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.056 * S, 0.060 * S, L.lidH + 0.014 * S, L.baseD + 0.030 * S, L.baseD + 0.034 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const band = makeMesh(`lid_iron_band_${bIdx}`, bandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const topRiv = makeMesh(`lid_band_rivet_${bIdx}`, rivetGeo, matBrass);
    topRiv.position.set(bx, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5);
    lidOffset.add(topRiv);
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // Top-down hero crest plate on lid ridge & front hinged brass hasp
  const ridgePlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.018 * S, 0.085 * S, 0.006 * S, 1, smooth));
  const ridgePlaque = makeMesh('lid_top_plaque', ridgePlaqueGeo, matBrass);
  ridgePlaque.position.set(0, L.lidH + L.archH - 0.002 * S, L.baseD * 0.5);
  lidOffset.add(ridgePlaque);
  ridgePlaqueGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.096 * S, 0.022 * S, 0.006 * S, 1, smooth));
  const hasp = markNamedPart(makeMesh('lid_front_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.016 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Underside lid fletching knife mounted in leather loop (visible when open)
  const knifeHandleGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.024 * S, 0.007 * S, 1, smooth);
  const knifeHandle = makeMesh('lid_fletch_knife_handle', knifeHandleGeo, matLeather);
  knifeHandle.position.set(-0.08 * S, L.lidH + L.archH * 0.36, L.baseD * 0.5);
  lidOffset.add(knifeHandle);
  knifeHandleGeo.dispose();

  const knifeBladeGeo = makeBeveledExtrude(
    [[0, 0.012 * S], [0.13 * S, 0.004 * S], [0.14 * S, -0.006 * S], [0, -0.012 * S]],
    0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }
  );
  const knifeBlade = makeMesh('lid_fletch_knife_blade', knifeBladeGeo, matIron);
  knifeBlade.position.set(-0.025 * S, L.lidH + L.archH * 0.36, L.baseD * 0.5);
  lidOffset.add(knifeBlade);
  knifeBladeGeo.dispose();

  // 4. Optional Hero Asymmetry: Side Fletching Jig + Work Lantern (+X) & Floor Quiver Bucket (-X)
  let quiverGroup = null;
  if (L.hasSideJigRack) {
    const rackGroup = markNamedPart(makeGroup('side_fletching_jig_rack'));
    animGroup.add(rackGroup);

    const shelfX = L.baseW * 0.5 + L.shelfW * 0.5 + 0.004 * S;
    const shelfGeo = makeRoundedBox(L.shelfW, 0.028 * S, L.shelfD, 0.006 * S, 1, smooth);
    const shelfMesh = makeMesh('side_jig_shelf', shelfGeo, matWoodDark);
    shelfMesh.position.set(shelfX, L.shelfY, 0.06 * S);
    rackGroup.add(shelfMesh);
    shelfGeo.dispose();

    for (const [stIdx, sz] of [[1, -0.04 * S], [2, 0.16 * S]]) {
      makeStrutBetween(
        `side_shelf_brace_${stIdx}`,
        [L.baseW * 0.5 - 0.012 * S, L.shelfY - 0.15 * S, sz],
        [L.baseW * 0.5 + L.shelfW * 0.78, L.shelfY - 0.008 * S, sz],
        0.012 * S, matIron, { embed: 0.014 * S, parent: rackGroup }
      );
    }

    // Brass fletching jig clamp holding an upright work-in-progress arrow
    const jigBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.024 * S, 0.085 * S, 0.006 * S, 1, smooth));
    const jigBase = makeMesh('fletching_jig_base', jigBaseGeo, matBrass);
    jigBase.position.set(shelfX, L.shelfY + 0.024 * S, -0.01 * S);
    rackGroup.add(jigBase);
    jigBaseGeo.dispose();

    const jigArmGeo = makeRoundedBox(0.018 * S, 0.18 * S, 0.028 * S, 0.005 * S, 1, smooth);
    const jigArm = makeMesh('fletching_jig_clamp', jigArmGeo, matIron);
    jigArm.position.set(shelfX + 0.028 * S, L.shelfY + 0.11 * S, -0.01 * S);
    rackGroup.add(jigArm);
    jigArmGeo.dispose();

    const wipShaftGeo = new THREE.CylinderGeometry(L.rShaft, L.rShaft * 0.9, 0.36 * S, 7);
    const wipShaft = makeMesh('jig_wip_arrow_shaft', wipShaftGeo, matShaft);
    wipShaft.position.set(shelfX, L.shelfY + 0.20 * S, -0.01 * S);
    rackGroup.add(wipShaft);
    wipShaftGeo.dispose();

    const wipVaneGeo = makeBeveledExtrude(
      [[0, 0], [0.020 * S, 0.022 * S], [0.020 * S, 0.088 * S], [0, 0.098 * S]],
      0.004 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }
    );
    const wipVane = makeMesh('jig_wip_feather_vane', wipVaneGeo, matFeather);
    wipVane.position.set(shelfX + 0.008 * S, L.shelfY + 0.10 * S, -0.01 * S);
    rackGroup.add(wipVane);
    wipVaneGeo.dispose();

    // Compact brass work lantern on front of side shelf (localized nightEmissive focal point)
    const lx = shelfX;
    const lz = 0.135 * S;
    const lanternBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern, 0], [L.rLantern * 0.92, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const lanternBase = makeMesh('work_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(lx, L.shelfY + 0.014 * S, lz);
    rackGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.78, L.rLantern * 0.78, 0.105 * S, 12);
    const lanternGlass = makeMesh('work_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(lx, L.shelfY + 0.092 * S, lz);
    rackGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternCoreGeo = new THREE.OctahedronGeometry(0.022 * S, 1);
    const lanternCore = makeMesh('work_lantern_flame', lanternCoreGeo, matGlow, false);
    lanternCore.position.set(lx, L.shelfY + 0.088 * S, lz);
    rackGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.06, 0], [L.rLantern * 0.65, 0.036 * S], [0.014 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const lanternCap = makeMesh('work_lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(lx, L.shelfY + 0.144 * S, lz);
    rackGroup.add(lanternCap);
    lanternCapGeo.dispose();

    // Floor-standing leather quiver bucket on -X side (sum-of-radii spaced, resting flat at y = 0)
    quiverGroup = markNamedPart(makeGroup('floor_quiver_bucket'));
    quiverGroup.position.set(L.quiverX, 0, L.quiverZ);
    animGroup.add(quiverGroup);

    const quiverBodyGeo = makeLatheProfile([
      [0, 0], [L.rQuiver * 0.86, 0], [L.rQuiver, L.quiverH * 0.65], [L.rQuiver * 1.04, L.quiverH],
      [L.rQuiver * 0.86, L.quiverH], [L.rQuiver * 0.82, L.quiverH * 0.18], [0, L.quiverH * 0.18]
    ], 16);
    const quiverBody = makeMesh('quiver_bucket_shell', quiverBodyGeo, matLeather);
    quiverGroup.add(quiverBody);
    quiverBodyGeo.dispose();

    const qBandGeo = new THREE.TorusGeometry(L.rQuiver * 0.99, 0.011 * S, 8, 16);
    qBandGeo.rotateX(Math.PI * 0.5);
    for (const [qbIdx, qy] of [[1, L.quiverH * 0.24], [2, L.quiverH * 0.84]]) {
      const qBand = makeMesh(`quiver_brass_hoop_${qbIdx}`, qBandGeo, matBrass);
      qBand.position.y = qy;
      quiverGroup.add(qBand);
    }
    qBandGeo.dispose();

    const tallShaftGeo = new THREE.CylinderGeometry(L.rShaft, L.rShaft * 0.92, 0.62 * S, 7);
    const tallVaneGeo = makeFeatherGeo(0.14 * S, 0.036 * S, 0.006 * S, { droop: 0.010 * S, side: 'r', style: 'avian_organic' });
    tallVaneGeo.rotateX(-Math.PI * 0.5);
    for (const [qaIdx, [ax, az, tiltX, tiltZ]] of [
      [-0.032 * S, -0.020 * S, -0.05, 0.06],
      [0.034 * S, -0.015 * S, -0.04, -0.05],
      [0.002 * S, 0.036 * S, 0.06, 0.02]
    ].entries()) {
      const aNode = makeGroup(`quiver_arrow_${qaIdx + 1}`);
      aNode.position.set(ax, L.quiverH * 0.25, az);
      aNode.rotation.set(tiltX, qaIdx * 1.4, tiltZ);
      quiverGroup.add(aNode);

      const qShaft = makeMesh(`quiver_arrow_shaft_${qaIdx + 1}`, tallShaftGeo, matShaft);
      qShaft.position.y = 0.28 * S;
      aNode.add(qShaft);

      for (const [vIdx, va] of [[1, 0], [2, 2.09], [3, 4.18]]) {
        const qVane = makeMesh(`quiver_arrow_vane_${qaIdx + 1}_${vIdx}`, tallVaneGeo, qaIdx === 1 ? matFeatherCream : matFeather);
        qVane.position.y = 0.45 * S;
        qVane.rotation.y = va;
        aNode.add(qVane);
      }
    }
    tallShaftGeo.dispose(); tallVaneGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [
    L.hasSideJigRack ? L.baseW * 0.5 + L.shelfW * 0.5 : L.baseW * 0.5 + 0.06 * S,
    L.hasSideJigRack ? L.shelfY + 0.02 * S : L.skidH + L.baseH * 0.5,
    0.06 * S
  ], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_crate_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (quiverGroup) {
    addAutoCollider(quiverGroup, {
      name: 'col_quiver_side',
      type: 'capsule',
      parentNode: animGroup,
      axis: 'y',
      layer: 'prop'
    });
  }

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