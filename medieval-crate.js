// Asset: medieval_crate | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized Medieval Supply Crate — Hollow Recessed Cavity, Hinged Planked Lid, Forged Iron Brackets & Cargo

export const meta = {
  id: 'medieval_crate',
  name: 'Medieval Supply Crate',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'stackable_surface', 'customizable_colorway'],
  sceneTags: ['medieval', 'dungeon', 'crate', 'supply', 'wood', 'storage', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate cavity for stashing loot, flasks, or quest items',
    top_stack: 'Top center of hinged lid for stacking smaller crates, lanterns, or scrolls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_merchant',
      options: ['oak_merchant', 'iron_armory', 'pine_provision']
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
      min: 0.75,
      max: 1.15,
      step: 0.05
    },
    hasCargoSupplies: {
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
      label: 'Merchant Oak Crate',
      values: { colorway: 'oak_merchant', accentColor: '', crateWidth: 0.94, hasCargoSupplies: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Crate',
      values: { colorway: 'pine_provision', accentColor: '', crateWidth: 0.75, hasCargoSupplies: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Armory Crate',
      values: { colorway: 'iron_armory', accentColor: '', crateWidth: 1.15, hasCargoSupplies: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Sealed Crate',
      values: { colorway: 'iron_armory', accentColor: '#00E5FF', crateWidth: 0.98, hasCargoSupplies: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Provision Box',
      values: { colorway: 'oak_merchant', accentColor: '#FF9E2C', crateWidth: 1.10, hasCargoSupplies: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'medieval_oak_barrel',
    'iron_padlock_key',
    'tavern_supply_sack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_merchant', 'iron_armory', 'pine_provision'], 'oak_merchant');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.75, 1.15, 0.94);
  const hasCargoSupplies = options.hasCargoSupplies !== undefined ? Boolean(options.hasCargoSupplies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasCargoSupplies, openAmount, nightMode, scale: scaleVal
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
    oak_merchant:   { woodMain: '#9C6B3F', woodFrame: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cloth: '#D8C39E', seal: '#FF9E2C' },
    iron_armory:    { woodMain: '#635143', woodFrame: '#42352C', iron: '#2E343E', brass: '#B8C4D0', cloth: '#8B4A3E', seal: '#00E5FF' },
    pine_provision: { woodMain: '#B58952', woodFrame: '#825B32', iron: '#484E57', brass: '#D9A74A', cloth: '#E6D6B8', seal: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_merchant;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const crateW = crateWidth * S;
  const crateH = 0.66 * S;
  const crateD = 0.76 * S;
  const skidH = 0.052 * S;
  const skidW = 0.105 * S;
  const wallT = 0.056 * S;
  const postW = 0.068 * S;
  const railH = 0.066 * S;
  const railProtrude = 0.018 * S;
  const braceThick = 0.014 * S;
  const lidH = 0.064 * S;
  const lidOverhang = 0.018 * S;
  const lidHingeY = skidH + crateH;
  const lidHingeZ = -crateD * 0.5;
  const bodyCenterY = skidH + crateH * 0.5;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, crateW, crateH, crateD, skidH, skidW, wallT,
    postW, railH, railProtrude, braceThick,
    lidH, lidOverhang, lidHingeY, lidHingeZ, bodyCenterY, smooth
  });

  const matWoodMain = makeMat('mat_crate_wood_main', 'wood_natural', {
    color: pal.woodMain, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodFrame = makeMat('mat_crate_wood_frame', 'secondary_trim', {
    color: pal.woodFrame, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_crate_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_crate_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
  });
  const matSeal = makeMat('mat_crate_seal', 'emissive_core', {
    color: sealHex, roughness: 0.14, metalness: 0.14,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.18,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_merchant;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_crate_wood_main) matByName.mat_crate_wood_main.color.set(p.woodMain);
    if (matByName.mat_crate_wood_frame) matByName.mat_crate_wood_frame.color.set(p.woodFrame);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_cloth) matByName.mat_crate_cloth.color.set(p.cloth);
    if (matByName.mat_crate_seal) {
      matByName.mat_crate_seal.color.set(sHex);
      setDayEmissive(matByName.mat_crate_seal, sHex, 0.18);
      setNightEmissive(matByName.mat_crate_seal, sHex, 1.35);
    }
  });

  // 1. Bottom Runner Skids (firm floor contact at y = 0)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.crateD - 0.03 * S, 0.010 * S, 2, L.smooth));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const skid = markNamedPart(makeMesh(`crate_skid_${tag}`, skidGeo, matWoodFrame));
    skid.position.set(sx * (L.crateW * 0.5 - L.skidW * 0.72), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Hollow Recessed Crate Body (upward-opening cavity)
  const bodyGeo = makeRecessedPanel(L.crateW, L.crateH, L.crateD, L.wallT, L.crateH * 0.84, 0.012 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('crate_body', bodyGeo, matWoodMain));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Corner Timber Posts, Forged Iron Corner Brackets & Domed Brass Rivets
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.crateH + 0.008 * S, L.postW, 0.011 * S, 2, L.smooth));
  const cornerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.078 * S, L.postW + 0.018 * S, 0.008 * S, 1, 2.8));
  const rRivet = 0.0105 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.crateW * 0.5 - L.postW * 0.5 + 0.014 * S);
      const pz = sz * (L.crateD * 0.5 - L.postW * 0.5 + 0.014 * S);

      const post = makeMesh(`crate_post_${sideTag}`, postGeo, matWoodFrame);
      post.position.set(px, L.bodyCenterY, pz);
      animGroup.add(post);

      for (const [tierTag, ty] of [['bot', L.skidH + 0.048 * S], ['top', L.lidHingeY - 0.048 * S]]) {
        const strap = makeMesh(`crate_bracket_${sideTag}_${tierTag}`, cornerStrapGeo, matIron);
        strap.position.set(px, ty, pz);
        animGroup.add(strap);

        const rivZ = makeMesh(`crate_rivet_z_${sideTag}_${tierTag}`, rivetGeo, matBrass);
        rivZ.position.set(px, ty, pz + sz * (L.postW * 0.5 + 0.011 * S));
        animGroup.add(rivZ);

        const rivX = makeMesh(`crate_rivet_x_${sideTag}_${tierTag}`, rivetGeo, matBrass);
        rivX.position.set(px + sx * (L.postW * 0.5 + 0.011 * S), ty, pz);
        animGroup.add(rivX);
      }
    }
  }
  postGeo.dispose();
  cornerStrapGeo.dispose();
  rivetGeo.dispose();

  // 4. Perimeter Horizontal Rails & Diagonal Cross-Braces (stepped cleanly to prevent coplanar overlap)
  const fbSpanW = L.crateW - L.postW * 1.65;
  const lrSpanD = L.crateD - L.postW * 1.65;
  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(fbSpanW, L.railH, L.railProtrude * 1.6, 0.008 * S, 1, L.smooth));
  const lrRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railProtrude * 1.6, L.railH, lrSpanD, 0.008 * S, 1, L.smooth));

  for (const [zTag, sz] of [['front', 1], ['back', -1]]) {
    for (const [yTag, ry] of [['bot', L.skidH + L.railH * 0.58], ['top', L.lidHingeY - L.railH * 0.58]]) {
      const rail = makeMesh(`crate_rail_${zTag}_${yTag}`, fbRailGeo, matWoodFrame);
      rail.position.set(0, ry, sz * (L.crateD * 0.5 + L.railProtrude * 0.35));
      animGroup.add(rail);
    }
  }
  for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [yTag, ry] of [['bot', L.skidH + L.railH * 0.58], ['top', L.lidHingeY - L.railH * 0.58]]) {
      const rail = makeMesh(`crate_rail_${xTag}_${yTag}`, lrRailGeo, matWoodFrame);
      rail.position.set(sx * (L.crateW * 0.5 + L.railProtrude * 0.35), ry, 0);
      animGroup.add(rail);
    }
  }
  fbRailGeo.dispose();
  lrRailGeo.dispose();

  const innerPanelH = L.crateH - L.railH * 2.15;
  const fbDiagLen = Math.hypot(fbSpanW - 0.04 * S, innerPanelH - 0.02 * S);
  const fbDiagAng = Math.atan2(innerPanelH - 0.02 * S, fbSpanW - 0.04 * S);
  const fbBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(fbDiagLen, 0.062 * S, L.braceThick, 0.006 * S, 1, L.smooth));
  for (const [zTag, sz] of [['front', 1], ['back', -1]]) {
    const brace = makeMesh(`crate_brace_${zTag}`, fbBraceGeo, matWoodFrame);
    brace.position.set(0, L.bodyCenterY, sz * (L.crateD * 0.5 + L.braceThick * 0.32));
    brace.rotation.z = sz * fbDiagAng;
    animGroup.add(brace);
  }
  fbBraceGeo.dispose();

  const lrDiagLen = Math.hypot(lrSpanD - 0.04 * S, innerPanelH - 0.02 * S);
  const lrDiagAng = Math.atan2(innerPanelH - 0.02 * S, lrSpanD - 0.04 * S);
  const lrBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.braceThick, 0.062 * S, lrDiagLen, 0.006 * S, 1, L.smooth));
  for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
    const brace = makeMesh(`crate_brace_${xTag}`, lrBraceGeo, matWoodFrame);
    brace.position.set(sx * (L.crateW * 0.5 + L.braceThick * 0.32), L.bodyCenterY, 0);
    brace.rotation.x = sx * lrDiagAng;
    animGroup.add(brace);
  }
  lrBraceGeo.dispose();

  // 5. Side Iron Carry Handles
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.11 * S, 0.11 * S, 0.006 * S, 1, 2.8));
  const rHandleRing = 0.050 * S;
  const handleRingGeo = new THREE.TorusGeometry(rHandleRing, 0.011 * S, 8, 16);
  for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
    const hPlate = makeMesh(`crate_handle_plate_${xTag}`, handlePlateGeo, matIron);
    hPlate.position.set(sx * (L.crateW * 0.5 + 0.012 * S), L.bodyCenterY + 0.02 * S, 0);
    animGroup.add(hPlate);

    const hRing = markNamedPart(makeMesh(`crate_handle_${xTag}`, handleRingGeo, matIron));
    hRing.rotation.y = Math.PI * 0.5;
    hRing.rotation.z = sx * 0.18;
    hRing.position.set(sx * (L.crateW * 0.5 + 0.028 * S), L.bodyCenterY - 0.015 * S, 0);
    animGroup.add(hRing);
  }
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  // 6. Front Iron Latch Keeper, Glowing Guild Wax/Crystal Seal & Nailed Manifest Plaque
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.048 * S], [0.068 * S, 0.048 * S], [0.056 * S, -0.058 * S], [0, -0.088 * S], [-0.056 * S, -0.058 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('crate_latch_plate', latchGeo, matIron));
  latchPlate.position.set(0, L.lidHingeY - 0.046 * S, L.crateD * 0.5 + 0.018 * S);
  animGroup.add(latchPlate);
  latchGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const sealMesh = markNamedPart(makeMesh('crate_guild_seal', sealGeo, matSeal, false));
  sealMesh.position.set(0, L.lidHingeY - 0.048 * S, L.crateD * 0.5 + 0.036 * S);
  sealMesh.scale.set(1.0, 1.15, 0.65);
  animGroup.add(sealMesh);
  sealGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.145 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('crate_front_plaque', plaqueGeo, matWoodMain));
  plaqueMesh.position.set(0, L.bodyCenterY - 0.03 * S, L.crateD * 0.5 + 0.016 * S);
  plaqueMesh.rotation.z = (rand() - 0.5) * 0.05;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matManifestDecal = makeCanvasDecal('mat_crate_manifest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#E5D3B3',
      primaryColor: '#5C3A21',
      accentColor: '#B87A2A',
      transparentBg: false
    });
    ctx2d.strokeStyle = '#4A2E19';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3B2312';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL SUPPLY', w * 0.5, h * 0.44, w - 40);
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillStyle = '#7A4221';
    ctx2d.fillText('LOT IV · GUILD', w * 0.5, h * 0.74, w - 48);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.04 });

  mountSurfaceDecal('crate_manifest_decal', plaqueMesh, matManifestDecal, [0.285 * S, 0.122 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Interior Medieval Cargo Supplies (Structure Knob)
  if (hasCargoSupplies) {
    const innerW = L.crateW - L.wallT * 2.2;
    const innerD = L.crateD - L.wallT * 2.2;
    const floorY = L.skidH + L.crateH * 0.22;

    const beddingGeo = makeSmoothBlob(Math.min(innerW, innerD) * 0.34, {
      wSeg: 12, hSeg: 8, amp: 0.07, freq: 3.2, scaleX: (innerW / Math.min(innerW, innerD)) * 1.15, scaleY: 0.32, scaleZ: (innerD / Math.min(innerW, innerD)) * 1.05, seed: 11
    });
    const bedding = markNamedPart(makeMesh('crate_cargo_bedding', beddingGeo, matCloth));
    bedding.position.set(0, floorY + 0.05 * S, 0);
    animGroup.add(bedding);
    beddingGeo.dispose();

    // Pyramid-stacked brass trade ingots on left side
    const ingotW = 0.16 * S;
    const ingotH = 0.064 * S;
    const ingotD = 0.088 * S;
    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(ingotW, ingotH, ingotD, 0.010 * S, 1, 2.6, 0.84));
    const baseIngotY = floorY + 0.105 * S;
    const ingotCoords = [
      [-innerW * 0.22, baseIngotY, -ingotD * 0.56],
      [-innerW * 0.22, baseIngotY, ingotD * 0.56],
      [-innerW * 0.22, baseIngotY + ingotH * 0.96, 0]
    ];
    for (const [idx, [ix, iy, iz]] of ingotCoords.entries()) {
      const ingot = makeMesh(`crate_cargo_ingot_${idx + 1}`, ingotGeo, matBrass);
      ingot.position.set(ix, iy, iz);
      ingot.rotation.y = (rand() - 0.5) * 0.08;
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    // Twin stylized medieval potion/elixir flasks on right side (watertight lathe profiles)
    const flaskProfile = [
      [0, 0], [0.052 * S, 0], [0.064 * S, 0.045 * S], [0.058 * S, 0.115 * S],
      [0.024 * S, 0.165 * S], [0.022 * S, 0.215 * S], [0.032 * S, 0.228 * S],
      [0.030 * S, 0.242 * S], [0, 0.242 * S]
    ];
    const flaskGeo = makeLatheProfile(flaskProfile, 14);
    const liquidProfile = [
      [0, 0.012 * S], [0.046 * S, 0.012 * S], [0.054 * S, 0.045 * S],
      [0.048 * S, 0.105 * S], [0, 0.108 * S]
    ];
    const liquidGeo = makeLatheProfile(liquidProfile, 12);
    const corkGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.034 * S], [0, 0.034 * S]], 10);

    for (const [fIdx, fx, fz, tilt] of [[1, innerW * 0.20, 0.08 * S, 0.05], [2, innerW * 0.24, -0.09 * S, -0.06]]) {
      const liquid = makeMesh(`crate_cargo_liquid_${fIdx}`, liquidGeo, matSeal, false);
      liquid.position.set(fx, floorY + 0.095 * S, fz);
      liquid.rotation.z = tilt;
      animGroup.add(liquid);

      const flask = makeMesh(`crate_cargo_flask_${fIdx}`, flaskGeo, matGlass);
      flask.position.set(fx, floorY + 0.095 * S, fz);
      flask.rotation.z = tilt;
      animGroup.add(flask);

      const cork = makeMesh(`crate_cargo_cork_${fIdx}`, corkGeo, matWoodFrame);
      cork.position.set(fx - Math.sin(tilt) * 0.238 * S, floorY + 0.095 * S + Math.cos(tilt) * 0.238 * S, fz);
      cork.rotation.z = tilt;
      animGroup.add(cork);
    }
    flaskGeo.dispose();
    liquidGeo.dispose();
    corkGeo.dispose();

    // Rolled parchment scroll across center-front
    const rScroll = 0.044 * S;
    const scrollLen = innerW * 0.44;
    const scrollGeo = makeLatheProfile([[0, -scrollLen * 0.5], [rScroll, -scrollLen * 0.5], [rScroll, scrollLen * 0.5], [0, scrollLen * 0.5]], 12);
    const scrollMesh = markNamedPart(makeMesh('crate_cargo_scroll', scrollGeo, matCloth));
    scrollMesh.rotation.z = Math.PI * 0.5;
    scrollMesh.rotation.y = 0.22;
    scrollMesh.position.set(0.02 * S, floorY + 0.14 * S, innerD * 0.25);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();
  }

  // 8. Hinged Planked Lid (Zeroed Rest Pose on lid_pivot, openAmount sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const totalLidW = L.crateW + L.lidOverhang * 2;
  const totalLidD = L.crateD + L.lidOverhang * 2;
  const plankCount = 4;
  const plankGap = 0.006 * S;
  const plankD = (totalLidD - plankGap * (plankCount - 1)) / plankCount;
  const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(totalLidW, L.lidH, plankD, 0.009 * S, 2, L.smooth));

  for (let i = 0; i < plankCount; i++) {
    const pz = L.crateD * 0.5 - totalLidD * 0.5 + plankD * 0.5 + i * (plankD + plankGap);
    const plank = i === 0
      ? markNamedPart(makeMesh('crate_lid_plank_1', plankGeo, matWoodMain))
      : makeMesh(`crate_lid_plank_${i + 1}`, plankGeo, matWoodMain);
    plank.position.set(0, L.lidH * 0.5, pz);
    lidOffset.add(plank);
  }
  plankGeo.dispose();

  // Top Cross-Battens & Iron Strap Hinges (back_34 + top_down silhouette detail)
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, totalLidD - 0.04 * S, 0.006 * S, 1, L.smooth));
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, totalLidD * 0.62, 0.004 * S, 1, 2.8));
  const rKnuckle = 0.018 * S;
  const knuckleGeo = new THREE.CylinderGeometry(rKnuckle, rKnuckle, 0.074 * S, 8);

  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const bx = sx * (L.crateW * 0.34);
    const batten = makeMesh(`crate_lid_batten_${tag}`, battenGeo, matWoodFrame);
    batten.position.set(bx, L.lidH + 0.010 * S, L.crateD * 0.5);
    lidOffset.add(batten);

    const strap = markNamedPart(makeMesh(`crate_hinge_strap_${tag}`, hingeStrapGeo, matIron));
    strap.position.set(bx, L.lidH + 0.024 * S, totalLidD * 0.30);
    lidOffset.add(strap);

    const knuckle = makeMesh(`crate_hinge_knuckle_${tag}`, knuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(bx, 0, -0.006 * S);
    lidOffset.add(knuckle);
  }
  battenGeo.dispose();
  hingeStrapGeo.dispose();
  knuckleGeo.dispose();

  // Front Lid Hasp Strap
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.092 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, 0.006 * S, L.crateD + L.lidOverhang + 0.010 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.skidH + L.crateH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.022 * S, L.crateD * 0.5], [0, 0, 0], {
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