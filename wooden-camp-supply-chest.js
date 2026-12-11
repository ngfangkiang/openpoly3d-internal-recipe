// Asset: wooden_camp_supply_chest | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy artisan wooden camp supply chest with hollow vaulted lid, leather cinch straps, side camp lantern, and interior gear.

export const meta = {
  id: 'wooden_camp_supply_chest',
  name: 'Wooden Camp Supply Chest',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'chest', 'supply', 'wood', 'prop', 'survival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow chest cavity for camp gear, loot pickups, or status VFX',
    slot_1: 'Left interior supply bay for rolled gear or small props',
    slot_2: 'Right interior supply bay for rations, tools, or pickups',
    top_stack: 'Top center of vaulted lid for stacking lanterns, maps, or camp cookware'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_expedition',
      options: ['pine_expedition', 'cedar_ranger', 'weathered_birch']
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
    hasSupplyLoadout: {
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
      label: 'Pine Expedition Chest',
      values: { colorway: 'pine_expedition', accentColor: '', chestWidth: 0.94, hasSupplyLoadout: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Birch Box',
      values: { colorway: 'weathered_birch', accentColor: '', chestWidth: 0.72, hasSupplyLoadout: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Ranger Supply Trunk',
      values: { colorway: 'cedar_ranger', accentColor: '', chestWidth: 1.22, hasSupplyLoadout: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Camp Lantern Trunk',
      values: { colorway: 'cedar_ranger', accentColor: '#FF9E2C', chestWidth: 0.98, hasSupplyLoadout: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Camp Locker',
      values: { colorway: 'weathered_birch', accentColor: '#3B8C5A', chestWidth: 1.12, hasSupplyLoadout: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_brass_lantern',
    'rolled_canvas_bedroll',
    'cast_iron_camp_pot',
    'pine_log_bench'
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
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_expedition', 'cedar_ranger', 'weathered_birch'], 'pine_expedition');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.22, 0.94);
  const hasSupplyLoadout = options.hasSupplyLoadout !== undefined ? Boolean(options.hasSupplyLoadout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasSupplyLoadout, openAmount, nightMode, scale: scaleVal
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
    pine_expedition: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      leather: '#5A3A22',
      canvas: '#3B8C5A',
      blanket: '#C93B4B',
      rope: '#C7A977',
      tin: '#B8C4D0',
      beacon: '#FF9E2C'
    },
    cedar_ranger: {
      wood: '#7E4A2B',
      woodDark: '#522E1A',
      iron: '#2F3540',
      brass: '#E2B455',
      leather: '#472B18',
      canvas: '#2E6F40',
      blanket: '#2F6FD6',
      rope: '#D4BA8A',
      tin: '#A7B5C2',
      beacon: '#FF9E2C'
    },
    weathered_birch: {
      wood: '#B7976F',
      woodDark: '#826748',
      iron: '#48505A',
      brass: '#C99846',
      leather: '#66452B',
      canvas: '#527868',
      blanket: '#D96B43',
      rope: '#DEC99E',
      tin: '#C2CCD6',
      beacon: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_expedition;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.37 * S;
  const baseD = 0.56 * S;
  const skidH = 0.042 * S;
  const wallThick = 0.052 * S;
  const recessDepth = baseH * 0.74;
  const cavityFloorY = skidH + baseH - recessDepth;
  const innerW = baseW - wallThick * 2 - 0.02 * S;
  const innerD = baseD - wallThick * 2 - 0.02 * S;
  const lidH = 0.13 * S;
  const archH = 0.11 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const strapX = baseW * 0.29;
  const rRoll = Math.min(0.082 * S, innerD * 0.22);
  const rCan = Math.min(0.052 * S, innerD * 0.16);
  const rRope = Math.min(0.072 * S, innerD * 0.19);
  const rLantern = 0.042 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallThick, recessDepth, cavityFloorY,
    innerW, innerD, lidH, archH, lidHingeY, lidHingeZ, strapX,
    rRoll, rCan, rRope, rLantern
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_camp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_camp_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_camp_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_camp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_camp_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matCanvas = makeMat('mat_camp_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBlanket = makeMat('mat_camp_blanket', 'cloth_accent', {
    color: pal.blanket, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_camp_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matTin = makeMat('mat_camp_tin', 'metal_hardware', {
    color: pal.tin, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matBeacon = makeMat('mat_camp_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_expedition;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_camp_wood) matByName.mat_camp_wood.color.set(p.wood);
    if (matByName.mat_camp_wood_dark) matByName.mat_camp_wood_dark.color.set(p.woodDark);
    if (matByName.mat_camp_iron) matByName.mat_camp_iron.color.set(p.iron);
    if (matByName.mat_camp_brass) matByName.mat_camp_brass.color.set(p.brass);
    if (matByName.mat_camp_leather) matByName.mat_camp_leather.color.set(p.leather);
    if (matByName.mat_camp_canvas) matByName.mat_camp_canvas.color.set(p.canvas);
    if (matByName.mat_camp_blanket) matByName.mat_camp_blanket.color.set(p.blanket);
    if (matByName.mat_camp_rope) matByName.mat_camp_rope.color.set(p.rope);
    if (matByName.mat_camp_tin) matByName.mat_camp_tin.color.set(p.tin);
    if (matByName.mat_camp_beacon) {
      matByName.mat_camp_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_camp_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_camp_beacon, bHex, 1.45);
    }
  });

  // 1. Hollow Wooden Chest Base & Bottom Skids
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.015 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.skidH + 0.010 * S, L.baseD + 0.022 * S, 0.012 * S, 2, smoothVal));
  const skidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, L.skidH * 0.78, 0.044 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skidX = sx * (L.baseW * 0.5 - 0.115 * S);
    const skid = markNamedPart(makeMesh(`chest_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(skidX, L.skidH * 0.5 + 0.004 * S, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`chest_skid_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, skidCapGeo, matIron);
      cap.position.set(skidX, L.skidH * 0.44, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(cap);
    }
  }
  skidGeo.dispose();
  skidCapGeo.dispose();

  // Plank relief battens (front & back) + corner iron L-guards + rivets
  const fbBattenGeo = makeRoundedBox(L.baseW - 0.09 * S, 0.028 * S, 0.014 * S, 0.005 * S, 1, 2.6);
  const sideBattenGeo = makeRoundedBox(0.014 * S, 0.028 * S, L.baseD - 0.09 * S, 0.005 * S, 1, 2.6);
  for (const [bi, byFrac] of [[1, 0.24], [2, 0.74]]) {
    const yPos = L.skidH + L.baseH * byFrac;
    for (const sz of [-1, 1]) {
      const fb = makeMesh(`chest_batten_fb_${bi}_${sz > 0 ? 'f' : 'b'}`, fbBattenGeo, matWoodDark);
      fb.position.set(0, yPos, sz * (L.baseD * 0.5 + 0.004 * S));
      animGroup.add(fb);
    }
    for (const sx of [-1, 1]) {
      const sb = makeMesh(`chest_batten_side_${bi}_${sx > 0 ? 'l' : 'r'}`, sideBattenGeo, matWoodDark);
      sb.position.set(sx * (L.baseW * 0.5 + 0.004 * S), yPos, 0);
      animGroup.add(sb);
    }
  }
  fbBattenGeo.dispose();
  sideBattenGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.012 * S, 0.056 * S, 0.011 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`chest_corner_${cTag}`, cornerGeo, matIron);
      corner.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(corner);

      for (const [ri, ry] of [[1, 0.18], [2, 0.82]]) {
        const rv = makeMesh(`chest_corner_rivet_${cTag}_${ri}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.skidH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.012 * S));
        animGroup.add(rv);
      }
    }
  }
  cornerGeo.dispose();

  // Vertical leather straps + brass buckles (front & rear) + rear forged strap hinges
  const vStrapGeo = makeRoundedBox(0.054 * S, L.baseH + 0.008 * S, 0.018 * S, 0.006 * S, 1, 2.5);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.076 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.strapX;
    for (const sz of [-1, 1]) {
      const strap = makeMesh(`chest_strap_${sTag}_${sz > 0 ? 'f' : 'b'}`, vStrapGeo, matLeather);
      strap.position.set(xPos, L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(strap);
    }
    const buckle = markNamedPart(makeMesh(`chest_buckle_${sTag}`, buckleGeo, matBrass));
    buckle.position.set(xPos, L.skidH + L.baseH * 0.56, L.baseD * 0.5 + 0.016 * S);
    animGroup.add(buckle);

    const knuckle = makeMesh(`chest_rear_hinge_${sTag}`, hingeKnuckleGeo, matIron);
    knuckle.position.set(xPos, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  vStrapGeo.dispose();
  buckleGeo.dispose();
  hingeKnuckleGeo.dispose();

  // Side carry handles (forged iron plates + rings)
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.13 * S, 0.007 * S, 1, 2.6));
  const handleRingGeo = new THREE.TorusGeometry(0.054 * S, 0.012 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`chest_handle_plate_${sTag}`, handlePlateGeo, matIron);
    plate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.skidH + L.baseH * 0.50, 0);
    animGroup.add(plate);

    const ring = markNamedPart(makeMesh(`chest_handle_ring_${sTag}`, handleRingGeo, matIron));
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.baseW * 0.5 + 0.020 * S), L.skidH + L.baseH * 0.45, 0);
    animGroup.add(ring);
  }
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  // Front sculpted lock escutcheon + glowing camp beacon lock jewel
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.066 * S, 0.052 * S], [0.066 * S, 0.052 * S], [0.052 * S, -0.062 * S], [0, -0.092 * S], [-0.052 * S, -0.062 * S]],
    0.020 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matIron));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGem = markNamedPart(makeMesh('chest_lock_beacon', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matBeacon, false));
  lockGem.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(lockGem);

  // Stenciled Camp Supply Crest Decal on front face
  const matCampStencil = makeCanvasDecal('mat_camp_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2614';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    // Stylized pine emblem
    ctx2d.fillStyle = '#56A846';
    ctx2d.beginPath();
    ctx2d.moveTo(46, 24);
    ctx2d.lineTo(66, 60);
    ctx2d.lineTo(26, 60);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(46, 42);
    ctx2d.lineTo(72, 84);
    ctx2d.lineTo(20, 84);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP', 86, 46, w - 104);
    ctx2d.fillStyle = '#E2C285';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SUPPLY', 86, 80, w - 104);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.08 });
  mountSurfaceDecal('chest_front_stencil', baseMesh, matCampStencil, [0.24 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Asymmetric Side Focal Accent: Mini Brass Camp Lantern hung on +X front-side iron hook
  const lanternX = L.baseW * 0.5 + 0.068 * S;
  const lanternTopY = L.skidH + L.baseH * 0.78;
  const lanternZ = L.baseD * 0.24;
  makeStrutBetween('lantern_hook_arm', [L.baseW * 0.5 - 0.012 * S, lanternTopY + 0.02 * S, lanternZ], [lanternX, lanternTopY + 0.02 * S, lanternZ], [0.008 * S, 0.007 * S], matIron, { parent: animGroup });
  makeStrutBetween('lantern_hook_drop', [lanternX, lanternTopY + 0.024 * S, lanternZ], [lanternX, lanternTopY - 0.016 * S, lanternZ], 0.006 * S, matIron, { parent: animGroup });

  const lanternCapGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.85, 0.028 * S], [L.rLantern * 0.35, 0.044 * S], [0, 0.048 * S]
  ], 12);
  const lanternCap = markNamedPart(makeMesh('side_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternX, lanternTopY - 0.056 * S, lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternCoreGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 0.72, 0.006 * S], [L.rLantern * 0.84, 0.044 * S], [L.rLantern * 0.70, 0.082 * S], [0, 0.086 * S]
  ], 12);
  const lanternCore = markNamedPart(makeMesh('side_lantern_glow', lanternCoreGeo, matBeacon, false));
  lanternCore.position.set(lanternX, lanternTopY - 0.140 * S, lanternZ);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 1.08, 0], [L.rLantern * 1.12, 0.024 * S], [L.rLantern * 0.88, 0.036 * S], [0, 0.038 * S]
  ], 12);
  const lanternBase = makeMesh('side_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternTopY - 0.174 * S, lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  // 2. Interior Canvas Liner & Optional Camp Supply Loadout
  const linerGeo = makeRoundedBox(L.innerW, 0.018 * S, L.innerD, 0.006 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('chest_interior_liner', linerGeo, matCanvas));
  linerMesh.position.set(0, L.cavityFloorY + 0.009 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  if (hasSupplyLoadout) {
    const floorTopY = L.cavityFloorY + 0.018 * S;
    const rollLen = Math.min(L.innerW * 0.44, 0.36 * S);
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5], [L.rRoll * 0.94, -rollLen * 0.5], [L.rRoll, -rollLen * 0.42],
      [L.rRoll * 1.02, 0], [L.rRoll, rollLen * 0.42], [L.rRoll * 0.94, rollLen * 0.5], [0, rollLen * 0.5]
    ], 14);
    rollGeo.rotateZ(Math.PI * 0.5);
    const blanketRoll = markNamedPart(makeMesh('supply_blanket_roll', rollGeo, matBlanket));
    blanketRoll.position.set(-L.innerW * 0.24, floorTopY + L.rRoll * 0.96, -L.innerD * 0.10);
    blanketRoll.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(blanketRoll);
    rollGeo.dispose();

    const rollTieGeo = new THREE.TorusGeometry(L.rRoll * 1.03, 0.009 * S, 6, 14);
    for (const [ti, txOff] of [[1, -rollLen * 0.28], [2, rollLen * 0.28]]) {
      const tie = makeMesh(`supply_blanket_tie_${ti}`, rollTieGeo, matLeather);
      tie.rotation.y = Math.PI * 0.5;
      tie.position.set(-L.innerW * 0.24 + txOff, floorTopY + L.rRoll * 0.96, -L.innerD * 0.10);
      animGroup.add(tie);
    }
    rollTieGeo.dispose();

    // Two tin ration cans cleanly spaced on front-right
    const canH = 0.115 * S;
    const canGeo = makeLatheProfile([
      [0, 0], [L.rCan, 0], [L.rCan, canH], [L.rCan * 0.92, canH + 0.006 * S], [0, canH + 0.006 * S]
    ], 14);
    const canLidGeo = makeLatheProfile([
      [0, 0], [L.rCan * 0.96, 0], [L.rCan * 0.96, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const canPositions = [
      [L.innerW * 0.24 - L.rCan * 1.18, L.innerD * 0.22],
      [L.innerW * 0.24 + L.rCan * 1.18, L.innerD * 0.20]
    ];
    for (const [ci, [cx, cz]] of canPositions.entries()) {
      const can = markNamedPart(makeMesh(`supply_ration_can_${ci + 1}`, canGeo, matTin));
      can.position.set(cx, floorTopY, cz);
      animGroup.add(can);
      const canLid = makeMesh(`supply_ration_lid_${ci + 1}`, canLidGeo, matBrass);
      canLid.position.set(cx, floorTopY + canH, cz);
      animGroup.add(canLid);
    }
    canGeo.dispose();
    canLidGeo.dispose();

    // Coiled camp rope on rear-right
    const coilGeo = new THREE.TorusGeometry(L.rRope, 0.018 * S, 8, 16);
    coilGeo.rotateX(Math.PI * 0.5);
    for (const [ri, ry] of [[1, 0.018 * S], [2, 0.050 * S], [3, 0.082 * S]]) {
      const coil = makeMesh(`supply_rope_coil_${ri}`, coilGeo, matRope);
      coil.position.set(L.innerW * 0.24, floorTopY + ry, -L.innerD * 0.20);
      animGroup.add(coil);
    }
    coilGeo.dispose();

    // Brass camp compass resting on front-left
    const compassGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.052 * S, 0.016 * S], [0.044 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const compass = markNamedPart(makeMesh('supply_camp_compass', compassGeo, matBrass));
    compass.position.set(-L.innerW * 0.22, floorTopY, L.innerD * 0.24);
    animGroup.add(compass);
    compassGeo.dispose();

    const compassPip = makeMesh('supply_compass_pip', new THREE.SphereGeometry(0.010 * S, 8, 6), matBeacon, false);
    compassPip.position.set(-L.innerW * 0.22, floorTopY + 0.030 * S, L.innerD * 0.24);
    animGroup.add(compassPip);
  }

  // 3. Zeroed Hinged Hollow Vaulted Lid Assembly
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
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin hollow vaulted leather cinch bands + brass rivets on lid
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.064 * S, 0.068 * S, L.lidH + 0.016 * S, L.baseD + 0.024 * S, L.baseD + 0.028 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bi, bx] of [[1, -L.strapX], [2, L.strapX]]) {
    const band = makeMesh(`chest_lid_strap_${bi}`, bandGeo, matLeather);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const topRivet = makeMesh(`chest_lid_top_rivet_${bi}`, rivetGeo, matBrass);
    topRivet.position.set(bx, L.lidH + L.archH + 0.014 * S, L.baseD * 0.5);
    lidOffset.add(topRivet);
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // Top-center crest plaque (top_down focal detail) + front brass hasp
  const topPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.016 * S, 0.095 * S, 0.006 * S, 1, 2.8));
  const topPlaque = markNamedPart(makeMesh('chest_lid_top_plaque', topPlaqueGeo, matBrass));
  topPlaque.position.set(0, L.lidH + L.archH + 0.006 * S, L.baseD * 0.5);
  lidOffset.add(topPlaque);
  topPlaqueGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.092 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.014 * S, L.baseD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 4. Strongly-Bound Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.25, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.25, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_camp_chest_body',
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