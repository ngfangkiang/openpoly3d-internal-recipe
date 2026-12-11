// Asset: wooden_storage_chest | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (openable_container) | Rig: hinge_mechanism
// Hollow recessed timber trunk with iron straps, rear barrel hinges, brass padlock & stored supplies.

export const meta = {
  id: 'wooden_storage_chest',
  name: 'Wooden Storage Chest',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'openable_container', 'storage_inventory', 'customizable_colorway'],
  sceneTags: ['wooden', 'storage', 'chest', 'trunk', 'crafting', 'prop', 'container', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow chest cavity for stored items or glowing relics',
    slot_1: 'Left interior compartment slot for organized supplies',
    slot_2: 'Right interior compartment slot for organized supplies',
    top_stack: 'Top center of vaulted lid for stacking lanterns, parcels, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'dark_walnut', 'weathered_pine']
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    bandCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasStoredSupplies: {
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
      label: 'Artisan Oak Chest',
      values: {
        colorway: 'warm_oak',
        chestWidth: 0.96,
        bandCount: 2,
        hasStoredSupplies: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Pine Box',
      values: {
        colorway: 'weathered_pine',
        chestWidth: 0.72,
        bandCount: 2,
        hasStoredSupplies: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Reinforced Trunk',
      values: {
        colorway: 'dark_walnut',
        chestWidth: 1.24,
        bandCount: 3,
        hasStoredSupplies: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Lantern-Lit Supply Chest',
      values: {
        colorway: 'dark_walnut',
        chestWidth: 1.0,
        bandCount: 3,
        hasStoredSupplies: true,
        openAmount: 0.5,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Empty Storage Trunk',
      values: {
        colorway: 'weathered_pine',
        chestWidth: 1.16,
        bandCount: 3,
        hasStoredSupplies: false,
        openAmount: 0.3,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_supply_crate',
    'ironbound_storage_barrel',
    'artisan_workbench_table',
    'brass_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'dark_walnut', 'weathered_pine'], 'warm_oak');
  const chestWidth = clamp(options.chestWidth, 0.72, 1.24, 0.96);
  const bandCount = clampInt(options.bandCount, 2, 3, 2);
  const hasStoredSupplies = options.hasStoredSupplies !== undefined ? Boolean(options.hasStoredSupplies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, chestWidth, bandCount, hasStoredSupplies, openAmount, nightMode, scale: scaleVal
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
    warm_oak: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      liner: '#C8A97E',
      cloth: '#3B8C5A',
      leather: '#5A3A22',
      glow: '#FF9E2C'
    },
    dark_walnut: {
      wood: '#68442A',
      darkWood: '#462C1A',
      iron: '#2F353F',
      brass: '#E2B454',
      liner: '#9E3A42',
      cloth: '#2F6FD6',
      leather: '#452817',
      glow: '#FFB347'
    },
    weathered_pine: {
      wood: '#B48E60',
      darkWood: '#82623D',
      iron: '#4C545E',
      brass: '#C99B48',
      liner: '#D8C9B0',
      cloth: '#C93B4B',
      leather: '#6B482B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.56 * S;
  const footH = 0.042 * S;
  const wallT = 0.052 * S;
  const cavityDepth = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityDepth;
  const lidH = 0.13 * S;
  const archH = 0.11 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.011 * S;
  const rHandle = 0.052 * S;
  const rHinge = 0.015 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, rRivet, rHandle, rHinge, bandCount
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_chest_dark_wood', 'wood_natural', {
    color: pal.darkWood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_chest_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.57,
    hdrMetalness: 0.90
  });
  const matLiner = makeMat('mat_chest_liner', 'cloth_accent', {
    color: pal.liner,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCloth = makeMat('mat_supply_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_supply_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.68,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matGlow = makeMat('mat_chest_glow', 'emissive_core', {
    color: pal.glow,
    roughness: 0.12,
    metalness: 0.15,
    emissive: pal.glow,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: pal.glow,
    dayEmissiveIntensity: 0.18,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_dark_wood) matByName.mat_chest_dark_wood.color.set(p.darkWood);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_brass) matByName.mat_chest_brass.color.set(p.brass);
    if (matByName.mat_chest_liner) matByName.mat_chest_liner.color.set(p.liner);
    if (matByName.mat_supply_cloth) matByName.mat_supply_cloth.color.set(p.cloth);
    if (matByName.mat_supply_leather) matByName.mat_supply_leather.color.set(p.leather);
    if (matByName.mat_chest_glow) {
      matByName.mat_chest_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_chest_glow, p.glow, 0.18);
      setNightEmissive(matByName.mat_chest_glow, p.glow, 1.35);
    }
  });

  // Primary hollow timber base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.015 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Horizontal timber trim rails on front & back for handcrafted joinery depth
  const trimRailGeo = makeRoundedBox(L.baseW - 0.08 * S, 0.036 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  for (const [szIdx, sz] of [-1, 1].entries()) {
    for (const [yIdx, yFrac] of [0.16, 0.84].entries()) {
      const rail = makeMesh(`chest_plank_rail_${szIdx}_${yIdx}`, trimRailGeo, matDarkWood);
      rail.position.set(0, L.footH + L.baseH * yFrac, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(rail);
    }
  }
  trimRailGeo.dispose();

  // Corner sled feet, iron corner posts, and domed brass rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.008 * S, 0.115 * S, 0.012 * S, 2, 2.5));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.010 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matDarkWood);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${tag}`, cornerPostGeo, matIron);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [ryIdx, yFrac] of [0.22, 0.78].entries()) {
        const rivetF = makeMesh(`chest_corner_rivet_${tag}_${ryIdx}`, rivetGeo, matBrass);
        rivetF.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * yFrac, sz * (L.baseD * 0.5 + 0.015 * S));
        animGroup.add(rivetF);
      }
    }

    // Side forged iron handle backplates & drop rings
    const sideTag = sx > 0 ? 'l' : 'r';
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.11 * S, 0.14 * S, 0.006 * S, 1, 2.5));
    const sidePlate = markNamedPart(makeMesh(`chest_handle_plate_${sideTag}`, plateGeo, matIron));
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(sidePlate);
    plateGeo.dispose();

    const handleGeo = new THREE.TorusGeometry(L.rHandle, 0.011 * S, 8, 14);
    const handleRing = markNamedPart(makeMesh(`chest_handle_ring_${sideTag}`, handleGeo, matIron));
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.rotation.z = sx * 0.18;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(handleRing);
    handleGeo.dispose();
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  // Structural reinforcing bands (2 or 3) on front/back of base + rear hinge barrels
  const bandXs = L.bandCount === 3
    ? [-L.baseW * 0.31, 0, L.baseW * 0.31]
    : [-L.baseW * 0.28, L.baseW * 0.28];

  const baseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.010 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.078 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);

  for (const [bIdx, bx] of bandXs.entries()) {
    // Skip center front strap overlap with lock plate by stopping below lock
    const isCenterFront = L.bandCount === 3 && bIdx === 1;
    if (!isCenterFront) {
      const fStrap = makeMesh(`chest_base_strap_f_${bIdx + 1}`, baseStrapGeo, matIron);
      fStrap.position.set(bx, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.009 * S);
      animGroup.add(fStrap);

      const fRivet = makeMesh(`chest_strap_rivet_f_${bIdx + 1}`, rivetGeo, matBrass);
      fRivet.position.set(bx, L.footH + L.baseH * 0.28, L.baseD * 0.5 + 0.020 * S);
      animGroup.add(fRivet);
    }

    const bStrap = makeMesh(`chest_base_strap_b_${bIdx + 1}`, baseStrapGeo, matIron);
    bStrap.position.set(bx, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.009 * S);
    animGroup.add(bStrap);

    const bRivet = makeMesh(`chest_strap_rivet_b_${bIdx + 1}`, rivetGeo, matBrass);
    bRivet.position.set(bx, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.020 * S);
    animGroup.add(bRivet);

    const hingeBarrel = markNamedPart(makeMesh(`chest_rear_hinge_${bIdx + 1}`, hingeBarrelGeo, matBrass));
    hingeBarrel.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(hingeBarrel);
  }
  baseStrapGeo.dispose();
  hingeBarrelGeo.dispose();

  // Front brass escutcheon lock plate + hanging padlock + glowing rune gem affordance
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, 0.056 * S], [0.072 * S, 0.056 * S], [0.056 * S, -0.068 * S], [0, -0.098 * S], [-0.056 * S, -0.068 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.068 * S, 0.026 * S, 0.009 * S, 2, 2.4));
  const padlockBody = markNamedPart(makeMesh('chest_padlock_body', padlockBodyGeo, matBrass));
  padlockBody.position.set(0, L.lidHingeY - 0.118 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(padlockBody);
  padlockBodyGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 8, 12, Math.PI);
  const shackle = makeMesh('chest_padlock_shackle', shackleGeo, matIron);
  shackle.position.set(0, L.lidHingeY - 0.084 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(shackle);
  shackleGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGlow, false));
  lockGem.position.set(0, L.lidHingeY - 0.116 * S, L.baseD * 0.5 + 0.044 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // Front inventory stencil nameplate decal
  const matBadgeDecal = makeCanvasDecal('mat_chest_inventory_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2616';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F3DFC1';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUPPLIES 04', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('chest_inventory_badge', baseMesh, matBadgeDecal, [0.22 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior quilted liner pad
  const innerW = L.baseW - L.wallT * 2 - 0.016 * S;
  const innerD = L.baseD - L.wallT * 2 - 0.016 * S;
  const linerH = 0.022 * S;
  const linerGeo = makeRoundedBox(innerW, linerH, innerD, 0.008 * S, 1, 2.2);
  const linerMesh = markNamedPart(makeMesh('chest_interior_liner', linerGeo, matLiner));
  linerMesh.position.set(0, L.cavityFloorY + linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Stored supplies (divider, rolled cloth bundles with leather straps, wooden box, glowing supply vial)
  if (hasStoredSupplies) {
    const supplyBaseY = L.cavityFloorY + linerH;

    const dividerGeo = makeRoundedBox(0.022 * S, L.cavityDepth * 0.62, innerD - 0.012 * S, 0.005 * S, 1, 2.4);
    const divider = markNamedPart(makeMesh('chest_interior_divider', dividerGeo, matDarkWood));
    divider.position.set(-0.02 * S, supplyBaseY + L.cavityDepth * 0.30, 0);
    animGroup.add(divider);
    dividerGeo.dispose();

    // Left compartment: stacked cloth/parchment rolls tied with leather bands
    const rRoll = 0.044 * S;
    const rollLen = Math.max(0.18 * S, innerW * 0.38);
    const rollGeo = new THREE.CylinderGeometry(rRoll, rRoll, rollLen, 12);
    rollGeo.rotateZ(Math.PI * 0.5);
    const tieGeo = new THREE.TorusGeometry(rRoll + 0.003 * S, 0.007 * S, 6, 12);
    tieGeo.rotateY(Math.PI * 0.5);

    const rollCoords = [
      [1, -innerW * 0.27, supplyBaseY + rRoll, -0.055 * S],
      [2, -innerW * 0.27, supplyBaseY + rRoll, 0.055 * S],
      [3, -innerW * 0.27, supplyBaseY + rRoll + rRoll * 1.72, 0.0]
    ];
    for (const [rIdx, rx, ry, rz] of rollCoords) {
      const roll = makeMesh(`chest_cloth_roll_${rIdx}`, rollGeo, rIdx === 3 ? matLiner : matCloth);
      roll.position.set(rx, ry, rz);
      roll.rotation.y = (rand() - 0.5) * 0.06;
      animGroup.add(roll);

      const tie = makeMesh(`chest_roll_tie_${rIdx}`, tieGeo, matLeather);
      tie.position.set(rx, ry, rz);
      animGroup.add(tie);
    }
    rollGeo.dispose();
    tieGeo.dispose();

    // Right compartment: small wooden tool box + coiled rope + glowing lantern crystal vial
    const miniBoxW = Math.max(0.14 * S, innerW * 0.26);
    const miniBoxH = 0.11 * S;
    const miniBoxD = 0.16 * S;
    const miniBoxGeo = makeRoundedBox(miniBoxW, miniBoxH, miniBoxD, 0.010 * S, 1, 2.4);
    const miniBox = markNamedPart(makeMesh('chest_supply_box', miniBoxGeo, matDarkWood));
    miniBox.position.set(innerW * 0.24, supplyBaseY + miniBoxH * 0.5, -0.065 * S);
    miniBox.rotation.y = 0.06;
    animGroup.add(miniBox);
    miniBoxGeo.dispose();

    const ropeGeo = new THREE.TorusGeometry(0.068 * S, 0.016 * S, 8, 14);
    ropeGeo.rotateX(Math.PI * 0.5);
    const ropeCoil = makeMesh('chest_supply_rope', ropeGeo, matLeather);
    ropeCoil.position.set(innerW * 0.16, supplyBaseY + 0.018 * S, 0.105 * S);
    animGroup.add(ropeCoil);
    ropeGeo.dispose();

    const vialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    const vialMesh = markNamedPart(makeMesh('chest_supply_vial', vialGeo, matGlow, false));
    vialMesh.scale.set(0.85, 1.35, 0.85);
    vialMesh.position.set(innerW * 0.30, supplyBaseY + 0.062 * S, 0.095 * S);
    animGroup.add(vialMesh);
    vialGeo.dispose();

    const capGeo = new THREE.CylinderGeometry(0.020 * S, 0.024 * S, 0.028 * S, 10);
    const capMesh = makeMesh('chest_supply_vial_cap', capGeo, matBrass);
    capMesh.position.set(innerW * 0.30, supplyBaseY + 0.125 * S, 0.095 * S);
    animGroup.add(capMesh);
    capGeo.dispose();
  }

  // Zeroed Rest Pose Lid Hinge & Preview Offset
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Hollow vaulted timber lid
  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true,
    wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top crown ridge plank accent for crisp top_down readability
  const crownRidgeGeo = makeRoundedBox(L.baseW - 0.06 * S, 0.018 * S, 0.064 * S, 0.006 * S, 1, 2.3);
  const crownRidge = makeMesh('chest_lid_crown_plank', crownRidgeGeo, matDarkWood);
  crownRidge.position.set(0, L.lidH + L.archH - 0.004 * S, L.baseD * 0.5);
  lidOffset.add(crownRidge);
  crownRidgeGeo.dispose();

  // Hollow vaulted iron lid bands + top domed brass rivets
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.066 * S, 0.070 * S, L.lidH + 0.016 * S, L.baseD + 0.024 * S, L.baseD + 0.028 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of bandXs.entries()) {
    const band = makeMesh(`chest_lid_band_${bIdx + 1}`, lidBandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [rzIdx, zOff] of [-0.14 * S, 0.14 * S].entries()) {
      const topRivet = makeMesh(`chest_lid_rivet_${bIdx + 1}_${rzIdx + 1}`, rivetGeo, matBrass);
      topRivet.position.set(bx, L.lidH + L.archH * 0.88, L.baseD * 0.5 + zOff);
      lidOffset.add(topRivet);
    }
  }
  lidBandGeo.dispose();
  rivetGeo.dispose();

  // Front lid brass hasp clasp
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.098 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.014 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.10 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-innerW * 0.25, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [innerW * 0.25, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.006 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_chest_body',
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