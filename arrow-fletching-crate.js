// Asset: arrow_fletching_crate | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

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
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'archery', 'fletching', 'arrows', 'crate', 'wood', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of crate cavity for arrow bundles or crafting pickups',
    slot_1: 'Front-left cubby slot for fletching jig or feather bundles',
    slot_2: 'Front-right cubby slot for broadheads or sharpening stone',
    top_stack: 'Top center of lid for stacking quivers, lanterns, or small props',
    quiver_slot: 'Right flank bracket anchor for hanging an archery quiver'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_oak',
      options: ['ranger_oak', 'royal_armory', 'charred_outpost']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.80,
      max: 1.24,
      step: 0.04
    },
    hasFletchingSupplies: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideQuiverRack: {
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
      label: 'Ranger Oak Fletching Crate',
      values: {
        colorway: 'ranger_oak',
        accentColor: '',
        crateWidth: 1.02,
        hasFletchingSupplies: true,
        hasSideQuiverRack: true,
        openAmount: 0.55,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Closed Empty Field Box',
      values: {
        colorway: 'charred_outpost',
        accentColor: '',
        crateWidth: 0.80,
        hasFletchingSupplies: false,
        hasSideQuiverRack: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Royal Armory Master Crate',
      values: {
        colorway: 'royal_armory',
        accentColor: '#2F6FD6',
        crateWidth: 1.24,
        hasFletchingSupplies: true,
        hasSideQuiverRack: true,
        openAmount: 0.70,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Watch Lantern Crate',
      values: {
        colorway: 'charred_outpost',
        accentColor: '#FF9E2C',
        crateWidth: 1.06,
        hasFletchingSupplies: true,
        hasSideQuiverRack: true,
        openAmount: 0.60,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Compact Bench Supply Crate',
      values: {
        colorway: 'royal_armory',
        accentColor: '#C93B4B',
        crateWidth: 0.92,
        hasFletchingSupplies: true,
        hasSideQuiverRack: false,
        openAmount: 0.35,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'archery_fletching_bench',
    'ranger_leather_quiver',
    'forged_broadhead_bundle',
    'archery_straw_target'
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
    makeDiamondBlade, makeFeatherGeo, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_oak', 'royal_armory', 'charred_outpost'], 'ranger_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.80, 1.24, 1.02);
  const hasFletchingSupplies = options.hasFletchingSupplies !== undefined ? Boolean(options.hasFletchingSupplies) : true;
  const hasSideQuiverRack = options.hasSideQuiverRack !== undefined ? Boolean(options.hasSideQuiverRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasFletchingSupplies, hasSideQuiverRack, openAmount, nightMode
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
    ranger_oak: {
      wood: '#9A683B',
      woodDark: '#684323',
      leather: '#5C3820',
      cloth: '#2E6242',
      feather: '#C93B4B',
      featherAlt: '#F4E8D1',
      iron: '#3A414A',
      brass: '#D4A24C',
      steel: '#BCC8D4',
      ceramic: '#B06A46',
      glow: '#FF9E2C'
    },
    royal_armory: {
      wood: '#7E5230',
      woodDark: '#4F321D',
      leather: '#4B2F24',
      cloth: '#284C82',
      feather: '#2F6FD6',
      featherAlt: '#FFF4DC',
      iron: '#38404C',
      brass: '#E2B44F',
      steel: '#CBD6E2',
      ceramic: '#8D5A44',
      glow: '#FFAE38'
    },
    charred_outpost: {
      wood: '#644B38',
      woodDark: '#3E2E23',
      leather: '#463022',
      cloth: '#5F342A',
      feather: '#D86C28',
      featherAlt: '#E6D6BC',
      iron: '#2E343D',
      brass: '#B8893E',
      steel: '#A6B2BE',
      ceramic: '#7E5642',
      glow: '#FF9624'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_oak;
  const featherHex = resolveHex(accentColor, pal.feather);
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = crateWidth;
  const baseH = 0.40;
  const baseD = 0.58;
  const footH = 0.044;
  const wallThick = 0.052;
  const cavityDepth = baseH * 0.78;
  const cavityFloorY = footH + baseH - cavityDepth;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const lidH = 0.095;
  const archH = 0.072;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rShaft = 0.0092;
  const rRivet = 0.0095;
  const rHandle = 0.048;
  const rQuiver = 0.064;
  const rPot = 0.048;
  const rSpool = 0.030;
  const rLantern = 0.040;

  const L = strictLayout({
    baseW, baseH, baseD, footH, wallThick, cavityDepth, cavityFloorY,
    innerW, innerD, lidH, archH, lidHingeY, lidHingeZ,
    rShaft, rRivet, rHandle, rQuiver, rPot, rSpool, rLantern,
    hasFletchingSupplies, hasSideQuiverRack
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_crate_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matLeather = makeMat('mat_crate_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.03, microKind: 'leather'
  });
  const matCloth = makeMat('mat_crate_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matFeather = makeMat('mat_crate_feather', 'cloth_accent', {
    color: featherHex, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matFeatherAlt = makeMat('mat_crate_feather_alt', 'cloth_accent', {
    color: pal.featherAlt, roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_crate_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
  });
  const matCeramic = makeMat('mat_crate_ceramic', 'stone_mineral', {
    color: pal.ceramic, roughness: 0.44, metalness: 0.04
  });
  const matGlass = makeMat('mat_crate_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false
  });
  const matEmissive = makeMat('mat_crate_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_oak;
    const fHex = rHex(applied.accentColor, p.feather);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_wood_dark) matByName.mat_crate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_crate_leather) matByName.mat_crate_leather.color.set(p.leather);
    if (matByName.mat_crate_cloth) matByName.mat_crate_cloth.color.set(p.cloth);
    if (matByName.mat_crate_feather) matByName.mat_crate_feather.color.set(fHex);
    if (matByName.mat_crate_feather_alt) matByName.mat_crate_feather_alt.color.set(p.featherAlt);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_steel) matByName.mat_crate_steel.color.set(p.steel);
    if (matByName.mat_crate_ceramic) matByName.mat_crate_ceramic.color.set(p.ceramic);
    if (matByName.mat_crate_emissive) {
      matByName.mat_crate_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_crate_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_crate_emissive, gHex, 1.45);
    }
  });

  // 1. Hollow Base Crate Tub & Skid Runners
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.014, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base_tub', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = makeRoundedBox(0.088, L.footH, L.baseD + 0.024, 0.010, { segments: 2, smoothness: smoothVal });
  const skidShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098, L.footH * 0.85, 0.088, 0.008, { segments: 1, smoothness: 2.5 }));
  for (const [si, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = makeMesh(`crate_skid_${tag}`, skidGeo, matWoodDark);
    skid.position.set(sx * (L.baseW * 0.5 - 0.082), L.footH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`crate_skid_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, skidShoeGeo, matIron);
      shoe.position.set(sx * (L.baseW * 0.5 - 0.082), L.footH * 0.44, sz * (L.baseD * 0.5 - 0.042));
      animGroup.add(shoe);
    }
  }
  skidGeo.dispose();
  skidShoeGeo.dispose();

  // 2. Corner Brackets, Horizontal Battens, Back X-Brace & Side Carry Handles
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.baseH + 0.010, 0.056, 0.010, { segments: 2, smoothness: smoothVal }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`crate_corner_${tag}`, cornerPostGeo, matIron);
      corner.position.set(sx * (L.baseW * 0.5 - 0.018), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018));
      animGroup.add(corner);

      for (const [ri, ry] of [L.footH + L.baseH * 0.18, L.footH + L.baseH * 0.82].entries()) {
        const rivZ = makeMesh(`crate_rivet_z_${tag}_${ri}`, rivetGeo, matBrass);
        rivZ.position.set(sx * (L.baseW * 0.5 - 0.020), ry, sz * (L.baseD * 0.5 + 0.010));
        animGroup.add(rivZ);

        const rivX = makeMesh(`crate_rivet_x_${tag}_${ri}`, rivetGeo, matBrass);
        rivX.position.set(sx * (L.baseW * 0.5 + 0.010), ry, sz * (L.baseD * 0.5 - 0.020));
        animGroup.add(rivX);
      }
    }
  }
  cornerPostGeo.dispose();

  const battenHGeo = makeRoundedBox(L.baseW - 0.088, 0.046, 0.020, 0.006, { segments: 1, smoothness: smoothVal });
  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'front' : 'back';
    for (const [bi, by] of [L.footH + 0.042, L.footH + L.baseH - 0.036].entries()) {
      const bat = makeMesh(`crate_batten_${faceTag}_${bi}`, battenHGeo, matWoodDark);
      bat.position.set(0, by, sz * (L.baseD * 0.5 + 0.008));
      animGroup.add(bat);
    }
  }
  battenHGeo.dispose();

  const sideBattenGeo = makeRoundedBox(0.018, 0.044, L.baseD - 0.088, 0.006, { segments: 1, smoothness: smoothVal });
  const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.072, 0.092, 0.008, { segments: 1, smoothness: 2.4 }));
  const handleGeo = new THREE.TorusGeometry(L.rHandle, 0.010, 8, 16);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const [bi, by] of [L.footH + 0.042, L.footH + L.baseH - 0.036].entries()) {
      const sbat = makeMesh(`crate_side_batten_${sideTag}_${bi}`, sideBattenGeo, matWoodDark);
      sbat.position.set(sx * (L.baseW * 0.5 + 0.007), by, 0);
      animGroup.add(sbat);
    }
    const esc = makeMesh(`crate_handle_plate_${sideTag}`, escGeo, matIron);
    esc.position.set(sx * (L.baseW * 0.5 + 0.009), L.footH + L.baseH * 0.52, 0);
    animGroup.add(esc);

    const ring = makeMesh(`crate_handle_ring_${sideTag}`, handleGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.baseW * 0.5 + 0.020), L.footH + L.baseH * 0.47, 0);
    animGroup.add(ring);
  }
  sideBattenGeo.dispose();
  escGeo.dispose();
  handleGeo.dispose();

  // Back-face structural X-brace struts for back_34 visual richness
  const backZ = -L.baseD * 0.5 - 0.010;
  const bxSpan = L.baseW * 0.5 - 0.072;
  const byBot = L.footH + 0.068;
  const byTop = L.footH + L.baseH - 0.064;
  animGroup.add(makeStrutBetween('crate_back_brace_1', [-bxSpan, byBot, backZ], [bxSpan, byTop, backZ], 0.014, matWoodDark, { embed: 0.010 }));
  animGroup.add(makeStrutBetween('crate_back_brace_2', [bxSpan, byBot, backZ - 0.008], [-bxSpan, byTop, backZ - 0.008], 0.014, matWoodDark, { embed: 0.010 }));

  // 3. Front Brass Clasp, Glowing Focal Rune & Stencil Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.062, 0.048], [0.062, 0.048], [0.050, -0.054], [0, -0.078], [-0.050, -0.054]],
    0.020, 0.005, { axis: 'z', cornerRadius: 0.007, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_clasp_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.042, L.baseD * 0.5 + 0.012);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020, 0)));
  const claspGem = makeMesh('crate_clasp_rune', claspGemGeo, matEmissive, false);
  claspGem.position.set(0, L.lidHingeY - 0.044, L.baseD * 0.5 + 0.026);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(42, 26, 14, 0.88)';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#F0D59C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.34);
    ctx2d.lineTo(w * 0.76, h * 0.34);
    ctx2d.moveTo(w * 0.72, h * 0.26);
    ctx2d.lineTo(w * 0.78, h * 0.34);
    ctx2d.lineTo(w * 0.72, h * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F4E4C1';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLETCHER CRATE', w * 0.5, h * 0.60, w - 68);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('ARROWS · FEATHERS · WAX', w * 0.5, h * 0.78, w - 68);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.54, L.baseH * 0.52], {
    face: '+z',
    offsetUV: [0, -0.025],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // 4. Clip-On Workshop Brass Lantern (Left Front Corner, Clear of Lid Sweep)
  const lantX = -L.baseW * 0.5 - 0.068;
  const lantY = L.footH + L.baseH * 0.52;
  const lantZ = L.baseD * 0.5 - 0.095;
  animGroup.add(makeStrutBetween('lantern_arm_bracket', [-L.baseW * 0.5 + 0.008, lantY + 0.078, lantZ], [lantX, lantY + 0.078, lantZ], 0.009, matIron, { embed: 0.012 }));
  animGroup.add(makeStrutBetween('lantern_arm_brace', [-L.baseW * 0.5 + 0.008, lantY + 0.020, lantZ], [lantX + 0.022, lantY + 0.075, lantZ], 0.007, matIron, { embed: 0.010 }));

  const lantBaseGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 0.95, 0], [L.rLantern * 1.05, 0.014],
    [L.rLantern * 0.85, 0.030], [0, 0.030]
  ], 14);
  const lantCapGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 1.10, 0], [L.rLantern * 0.72, 0.026],
    [L.rLantern * 0.34, 0.044], [0, 0.048]
  ], 14);
  const lantGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.78, L.rLantern * 0.74, 0.086, 14);
  const lantFlameGeo = makeLatheProfile([
    [0, 0], [0.015, 0.012], [0.012, 0.030], [0.004, 0.046], [0, 0.052]
  ], 10);

  const lantBase = markNamedPart(makeMesh('workshop_lantern_base', lantBaseGeo, matBrass));
  lantBase.position.set(lantX, lantY - 0.062, lantZ);
  animGroup.add(lantBase);

  const lantGlass = makeMesh('workshop_lantern_glass', lantGlassGeo, matGlass, false);
  lantGlass.position.set(lantX, lantY + 0.010, lantZ);
  animGroup.add(lantGlass);

  const lantFlame = makeMesh('workshop_lantern_core', lantFlameGeo, matEmissive, false);
  lantFlame.position.set(lantX, lantY - 0.024, lantZ);
  animGroup.add(lantFlame);

  const lantCap = makeMesh('workshop_lantern_cap', lantCapGeo, matBrass);
  lantCap.position.set(lantX, lantY + 0.052, lantZ);
  animGroup.add(lantCap);

  lantBaseGeo.dispose();
  lantCapGeo.dispose();
  lantGlassGeo.dispose();
  lantFlameGeo.dispose();

  // 5. Interior Felt Lining, Compartments & Fletching Supplies
  const liningGeo = makeRoundedBox(L.innerW - 0.008, 0.014, L.innerD - 0.008, 0.004, { segments: 1, smoothness: 2.0 });
  const lining = makeMesh('crate_felt_lining', liningGeo, matCloth);
  lining.position.set(0, L.cavityFloorY + 0.007, 0);
  animGroup.add(lining);
  liningGeo.dispose();

  if (L.hasFletchingSupplies) {
    const divH = L.cavityDepth * 0.62;
    const divY = L.cavityFloorY + 0.014 + divH * 0.5;
    const longDivZ = 0.045;

    const longDivGeo = makeRoundedBox(L.innerW - 0.006, divH, 0.016, 0.003, { segments: 1, smoothness: 2.0 });
    const longDiv = makeMesh('crate_divider_long', longDivGeo, matWoodDark);
    longDiv.position.set(0, divY, longDivZ);
    animGroup.add(longDiv);
    longDivGeo.dispose();

    const frontBayD = L.innerD * 0.5 - longDivZ - 0.012;
    const frontBayCenterZ = longDivZ + 0.008 + frontBayD * 0.5;
    const shortDivGeo = makeRoundedBox(0.016, divH * 0.92, frontBayD, 0.003, { segments: 1, smoothness: 2.0 });
    for (const [di, dx] of [-L.innerW * 0.17, L.innerW * 0.17].entries()) {
      const sDiv = makeMesh(`crate_divider_cubby_${di + 1}`, shortDivGeo, matWoodDark);
      sDiv.position.set(dx, divY - 0.006, frontBayCenterZ);
      animGroup.add(sDiv);
    }
    shortDivGeo.dispose();

    // Rear Bay: Analytically Stacked Pyramid of Arrows + Feather Vanes + Broadheads + Straps
    const arrowLen = L.innerW * 0.86;
    const shaftGeo = new THREE.CylinderGeometry(L.rShaft, L.rShaft * 0.92, arrowLen, 8);
    const broadheadGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.056, 0.026, 0.022, 0.008, 0.72));
    const vaneGeo = makeFeatherGeo(0.072, 0.024, 0.004, { segL: 4, ringPts: 6, droop: 0.004, side: 'l' });

    const yRowBase = L.cavityFloorY + 0.014 + L.rShaft + 0.004;
    const zRearCenter = (-L.innerD * 0.5 + longDivZ - 0.010) * 0.5;
    const rowStepY = L.rShaft * Math.sqrt(3) * 1.08;
    const colStepZ = L.rShaft * 2.45;
    const rows = [
      { count: 4, y: yRowBase },
      { count: 3, y: yRowBase + rowStepY },
      { count: 2, y: yRowBase + rowStepY * 2 }
    ];

    let arrowIdx = 0;
    for (const row of rows) {
      for (let c = 0; c < row.count; c++) {
        arrowIdx++;
        const zPos = zRearCenter + (c - (row.count - 1) * 0.5) * colStepZ;
        const microTilt = (rand() - 0.5) * 0.035;

        const shaft = makeMesh(`arrow_shaft_${arrowIdx}`, shaftGeo, matWood);
        shaft.rotation.z = -Math.PI * 0.5;
        shaft.rotation.y = microTilt;
        shaft.position.set(0, row.y, zPos);
        animGroup.add(shaft);

        const tip = makeMesh(`arrow_head_${arrowIdx}`, broadheadGeo, matSteel);
        tip.rotation.z = -Math.PI * 0.5;
        tip.position.set(arrowLen * 0.5 + 0.008, row.y, zPos + Math.sin(-microTilt) * arrowLen * 0.5);
        animGroup.add(tip);

        const fMat = arrowIdx % 3 === 0 ? matFeatherAlt : matFeather;
        for (let v = 0; v < 2; v++) {
          const vane = makeMesh(`arrow_vane_${arrowIdx}_${v}`, vaneGeo, fMat);
          vane.rotation.y = Math.PI * 0.5;
          vane.rotation.z = v === 0 ? 0.55 : -0.55;
          vane.position.set(-arrowLen * 0.5 + 0.088, row.y + (v === 0 ? 0.004 : -0.002), zPos);
          animGroup.add(vane);
        }
      }
    }
    shaftGeo.dispose();
    broadheadGeo.dispose();
    vaneGeo.dispose();

    // Two perimeter leather tie-straps wrapping the arrow pyramid
    const strapW = colStepZ * 4.15 * 0.5;
    const strapBotY = yRowBase - L.rShaft - 0.002;
    const strapTopY = yRowBase + rowStepY * 2 + L.rShaft + 0.005;
    for (const [si, sx] of [-arrowLen * 0.22, arrowLen * 0.22].entries()) {
      const strapPts = [
        [sx, strapBotY, zRearCenter - strapW],
        [sx, strapBotY, zRearCenter + strapW],
        [sx, strapTopY, zRearCenter + strapW * 0.62],
        [sx, strapTopY, zRearCenter - strapW * 0.62]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.007, 16, 6, { closed: true, profile: 'strap', aspect: 1.8 });
      animGroup.add(makeMesh(`arrow_bundle_strap_${si + 1}`, strapGeo, matLeather));
      strapGeo.dispose();
    }

    // Front-Left Cubby: Brass Fletching Jig + Upright Feather Cup
    const leftCubbyX = -L.innerW * 0.335;
    const jigBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.022, 0.085, 0.005, { segments: 1, smoothness: 2.3 }));
    const jigBase = markNamedPart(makeMesh('fletching_jig_base', jigBaseGeo, matBrass));
    jigBase.position.set(leftCubbyX - 0.03, L.cavityFloorY + 0.025, frontBayCenterZ);
    animGroup.add(jigBase);
    jigBaseGeo.dispose();

    const jigClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.115, 0.036, 0.005, { segments: 1, smoothness: 2.3 }));
    const jigClamp = makeMesh('fletching_jig_clamp', jigClampGeo, matIron);
    jigClamp.position.set(leftCubbyX - 0.03, L.cavityFloorY + 0.086, frontBayCenterZ - 0.012);
    jigClamp.rotation.z = 0.14;
    animGroup.add(jigClamp);
    jigClampGeo.dispose();

    const featherCupGeo = makeLatheProfile([
      [0, 0], [0.030, 0], [0.036, 0.068], [0.031, 0.072], [0.024, 0.068], [0.022, 0.012], [0, 0.012]
    ], 12);
    const featherCup = makeMesh('feather_cup', featherCupGeo, matLeather);
    featherCup.position.set(leftCubbyX + 0.068, L.cavityFloorY + 0.014, frontBayCenterZ + 0.008);
    animGroup.add(featherCup);
    featherCupGeo.dispose();

    const plumeGeo = makeFeatherGeo(0.115, 0.034, 0.005, { segL: 5, ringPts: 6, droop: 0.012, side: 'l' });
    for (let f = 0; f < 5; f++) {
      const ang = (f / 5) * Math.PI * 2;
      const plume = makeMesh(`fletch_plume_${f + 1}`, plumeGeo, f % 2 === 0 ? matFeather : matFeatherAlt);
      plume.position.set(
        leftCubbyX + 0.068 + Math.cos(ang) * 0.012,
        L.cavityFloorY + 0.064,
        frontBayCenterZ + 0.008 + Math.sin(ang) * 0.012
      );
      plume.rotation.set(-Math.PI * 0.44 + (rand() - 0.5) * 0.16, ang, (rand() - 0.5) * 0.18);
      animGroup.add(plume);
    }
    plumeGeo.dispose();

    // Front-Center Cubby: Pine-Pitch Wax Pot + Applicator + Binding Thread Spool
    const potGeo = makeLatheProfile([
      [0, 0], [L.rPot * 0.80, 0], [L.rPot, 0.036], [L.rPot * 0.92, 0.080],
      [L.rPot * 0.68, 0.102], [L.rPot * 0.78, 0.116], [L.rPot * 0.60, 0.116],
      [L.rPot * 0.54, 0.092], [0, 0.092]
    ], 14);
    const waxPot = markNamedPart(makeMesh('pine_wax_pot', potGeo, matCeramic));
    waxPot.position.set(-0.042, L.cavityFloorY + 0.014, frontBayCenterZ);
    animGroup.add(waxPot);
    potGeo.dispose();

    const waxPoolGeo = new THREE.CylinderGeometry(L.rPot * 0.54, L.rPot * 0.54, 0.014, 12);
    const waxPool = makeMesh('pine_wax_surface', waxPoolGeo, matEmissive, false);
    waxPool.position.set(-0.042, L.cavityFloorY + 0.105, frontBayCenterZ);
    animGroup.add(waxPool);
    waxPoolGeo.dispose();

    const spoolGeo = makeLatheProfile([
      [0, 0], [L.rSpool, 0], [L.rSpool, 0.012], [L.rSpool * 0.68, 0.015],
      [L.rSpool * 0.68, 0.068], [L.rSpool, 0.071], [L.rSpool, 0.083], [0, 0.083]
    ], 12);
    const spool = makeMesh('sinew_thread_spool', spoolGeo, matWood);
    spool.position.set(0.056, L.cavityFloorY + 0.014, frontBayCenterZ);
    animGroup.add(spool);
    spoolGeo.dispose();

    const threadWrapGeo = new THREE.CylinderGeometry(L.rSpool * 0.84, L.rSpool * 0.84, 0.050, 12);
    const threadWrap = makeMesh('sinew_thread_wrap', threadWrapGeo, matFeatherAlt);
    threadWrap.position.set(0.056, L.cavityFloorY + 0.055, frontBayCenterZ);
    animGroup.add(threadWrap);
    threadWrapGeo.dispose();

    // Front-Right Cubby: Spare Forged Broadheads + Whetstone
    const rightCubbyX = L.innerW * 0.335;
    const stoneGeo = makeRoundedBox(0.115, 0.028, 0.052, 0.006, { segments: 1, smoothness: 2.2 });
    const whetstone = makeMesh('sharpening_whetstone', stoneGeo, matCeramic);
    whetstone.position.set(rightCubbyX, L.cavityFloorY + 0.028, frontBayCenterZ + 0.036);
    whetstone.rotation.y = 0.12;
    animGroup.add(whetstone);
    stoneGeo.dispose();

    const spareHeadGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.068, 0.032, 0.028, 0.009, 0.72));
    for (let h = 0; h < 4; h++) {
      const sh = makeMesh(`spare_broadhead_${h + 1}`, spareHeadGeo, matSteel);
      sh.rotation.x = Math.PI * 0.5;
      sh.rotation.z = -0.35 + h * 0.24;
      sh.position.set(rightCubbyX - 0.055 + h * 0.036, L.cavityFloorY + 0.024, frontBayCenterZ - 0.032);
      animGroup.add(sh);
    }
    spareHeadGeo.dispose();
  }

  // 6. Hero Asymmetric Side Quiver Rack (+X Flank, Strictly Outside Lid Width)
  if (L.hasSideQuiverRack) {
    const qX = L.baseW * 0.5 + L.rQuiver + 0.034;
    const qBotY = L.footH + 0.030;
    const qH = L.baseH * 0.84;

    const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, 0.028, 0.052, 0.005, { segments: 1, smoothness: 2.3 }));
    for (const [bi, by] of [qBotY + 0.075, qBotY + qH - 0.065].entries()) {
      const brk = makeMesh(`quiver_bracket_${bi + 1}`, brkGeo, matIron);
      brk.position.set(L.baseW * 0.5 + 0.024, by, 0);
      animGroup.add(brk);
    }
    brkGeo.dispose();

    const quiverGeo = makeLatheProfile([
      [0, 0], [L.rQuiver * 0.78, 0], [L.rQuiver * 0.90, qH * 0.28],
      [L.rQuiver, qH * 0.86], [L.rQuiver * 1.10, qH * 0.94],
      [L.rQuiver * 1.06, qH], [L.rQuiver * 0.82, qH],
      [L.rQuiver * 0.76, qH * 0.72], [0, qH * 0.72]
    ], 14);
    const quiverMesh = markNamedPart(makeMesh('side_quiver_tube', quiverGeo, matLeather));
    quiverMesh.position.set(qX, qBotY, 0);
    animGroup.add(quiverMesh);
    quiverGeo.dispose();

    const qBandGeo = new THREE.TorusGeometry(L.rQuiver * 0.98, 0.008, 8, 16);
    for (const [bi, by] of [qBotY + 0.075, qBotY + qH - 0.065].entries()) {
      const qBand = makeMesh(`quiver_band_${bi + 1}`, qBandGeo, matBrass);
      qBand.rotation.x = Math.PI * 0.5;
      qBand.position.set(qX, by, 0);
      animGroup.add(qBand);
    }
    qBandGeo.dispose();

    const qShaftGeo = new THREE.CylinderGeometry(L.rShaft, L.rShaft * 0.92, 0.28, 8);
    const qVaneGeo = makeFeatherGeo(0.080, 0.026, 0.004, { segL: 4, ringPts: 6, droop: 0.005, side: 'l' });
    const qOffsets = [[-0.016, -0.014, 0.07, 0.06], [0.018, -0.010, -0.06, 0.08], [0.0, 0.020, 0.03, -0.08]];
    for (const [qi, [ox, oz, rx, rz]] of qOffsets.entries()) {
      const qArrow = makeMesh(`quiver_arrow_${qi + 1}`, qShaftGeo, matWood);
      qArrow.position.set(qX + ox, qBotY + qH + 0.045, oz);
      qArrow.rotation.set(rx, 0, rz);
      animGroup.add(qArrow);

      const qVane = makeMesh(`quiver_vane_${qi + 1}`, qVaneGeo, qi === 1 ? matFeatherAlt : matFeather);
      qVane.position.set(qX + ox, qBotY + qH + 0.145, oz);
      qVane.rotation.set(-Math.PI * 0.45 + rx, qi * 2.1, rz);
      animGroup.add(qVane);
    }
    qShaftGeo.dispose();
    qVaneGeo.dispose();
  }

  // 7. Rear Forged Barrel Hinges & Zeroed Hinged Lid
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.078, 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.068, 0.016, 0.004, { segments: 1, smoothness: 2.3 }));
  for (const [hi, hx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const knuckle = makeMesh(`crate_hinge_knuckle_${hi + 1}`, hingeKnuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008);
    animGroup.add(knuckle);

    const leaf = makeMesh(`crate_hinge_leaf_${hi + 1}`, hingeLeafGeo, matIron);
    leaf.position.set(hx, L.lidHingeY - 0.042, L.lidHingeZ - 0.008);
    animGroup.add(leaf);
  }
  hingeKnuckleGeo.dispose();
  hingeLeafGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.01, L.lidH, L.baseD, L.baseD * 1.01, L.archH, {
    hollow: true,
    wallThickness: 0.032
  });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.064, 0.068, L.lidH + 0.014, L.baseD + 0.022, L.baseD + 0.026, L.archH + 0.012,
    { hollow: true, wallThickness: 0.022 }
  ));
  for (const [bi, bx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const band = makeMesh(`crate_lid_band_${bi + 1}`, bandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [ri, rz] of [L.baseD * 0.18, L.baseD * 0.82].entries()) {
      const lRiv = makeMesh(`crate_lid_rivet_${bi + 1}_${ri + 1}`, rivetGeo, matBrass);
      lRiv.position.set(bx, L.lidH + L.archH * 0.68, rz);
      lidOffset.add(lRiv);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.088, 0.022, 0.006, { segments: 1, smoothness: 2.3 }));
  const hasp = makeMesh('crate_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.014, L.baseD + 0.015);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Inside-Lid Spare Bowstring Coil & Retaining Leather Loops (Visible When Lid Open)
  const stringCoilGeo = new THREE.TorusGeometry(0.068, 0.008, 8, 18);
  const stringCoil = makeMesh('lid_bowstring_coil', stringCoilGeo, matFeatherAlt);
  stringCoil.rotation.x = Math.PI * 0.5;
  stringCoil.position.set(-L.baseW * 0.14, L.lidH + L.archH * 0.24, L.baseD * 0.50);
  lidOffset.add(stringCoil);
  stringCoilGeo.dispose();

  const wrenchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.018, 0.032, 0.005, { segments: 1, smoothness: 2.2 }));
  const wrench = makeMesh('lid_shaft_wrench', wrenchGeo, matWoodDark);
  wrench.position.set(L.baseW * 0.16, L.lidH + L.archH * 0.26, L.baseD * 0.50);
  lidOffset.add(wrench);
  wrenchGeo.dispose();

  const loopGeo = makeRoundedBox(0.024, 0.026, 0.048, 0.004, { segments: 1, smoothness: 2.0 });
  for (const [li, lx] of [-L.baseW * 0.14, L.baseW * 0.16].entries()) {
    const loop = makeMesh(`lid_strap_loop_${li + 1}`, loopGeo, matLeather);
    loop.position.set(lx, L.lidH + L.archH * 0.25, L.baseD * 0.50);
    lidOffset.add(loop);
  }
  loopGeo.dispose();

  // Top-Lid Guild Crest Decal (top_down polish)
  const matTopCrest = makeCanvasDecal('mat_crate_top_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.55, metalness: 0.12 });

  mountSurfaceDecal('crate_top_crest', lidMesh, matTopCrest, [0.22, 0.22], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.005,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.06, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.32, L.cavityFloorY + 0.06, L.innerD * 0.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.32, L.cavityFloorY + 0.06, L.innerD * 0.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('quiver_slot', animGroup, [L.baseW * 0.5 + 0.095, L.footH + L.baseH * 0.52, 0], [0, 0, 0], {
    accepts: ['ammo_quiver', 'prop_small']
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