// Asset: arena_wooden_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'arena_wooden_crate',
  name: 'Arena Wooden Crate',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'destructible_cover', 'loot_source', 'customizable_colorway'],
  sceneTags: ['arena', 'crate', 'wooden', 'supply', 'destructible', 'combat', 'prop', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow crate cavity for arena powerups, weapons, or supply drops',
    top_stack: 'Top center of crate lid for stacking smaller boxes, lanterns, or arena props',
    slot_1: 'Secondary interior supply slot inside the crate cavity'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_oak',
      options: ['gladiator_oak', 'iron_bastion', 'sun_sand_arena']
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
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    reinforcementStyle: {
      type: 'select',
      group: 'structure',
      default: 'diagonal_braced',
      options: ['diagonal_braced', 'iron_banded', 'stripped_light']
    },
    hasArenaSupplies: {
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
      label: 'Gladiator Supply Crate',
      values: { colorway: 'gladiator_oak', accentColor: '', crateWidth: 0.96, reinforcementStyle: 'diagonal_braced', hasArenaSupplies: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Light Field Crate',
      values: { colorway: 'sun_sand_arena', accentColor: '', crateWidth: 0.72, reinforcementStyle: 'stripped_light', hasArenaSupplies: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Ironbound Supply Box',
      values: { colorway: 'iron_bastion', accentColor: '', crateWidth: 1.24, reinforcementStyle: 'iron_banded', hasArenaSupplies: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Arena Cache',
      values: { colorway: 'iron_bastion', accentColor: '#00E5FF', crateWidth: 0.96, reinforcementStyle: 'iron_banded', hasArenaSupplies: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Sun-Bleached Crate',
      values: { colorway: 'sun_sand_arena', accentColor: '#FF9E2C', crateWidth: 1.12, reinforcementStyle: 'diagonal_braced', hasArenaSupplies: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'arena_spiked_barricade',
    'arena_oil_barrel',
    'arena_banner_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_oak', 'iron_bastion', 'sun_sand_arena'], 'gladiator_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.72, 1.24, 0.96);
  const reinforcementStyle = pick(options.reinforcementStyle, ['diagonal_braced', 'iron_banded', 'stripped_light'], 'diagonal_braced');
  const hasArenaSupplies = options.hasArenaSupplies !== undefined ? Boolean(options.hasArenaSupplies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, crateWidth, reinforcementStyle, hasArenaSupplies, openAmount, nightMode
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
    gladiator_oak:  { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', burlap: '#C6A97A', cloth: '#C93B4B', accent: '#FF9E2C' },
    iron_bastion:   { wood: '#6B523E', woodDark: '#473628', iron: '#323842', brass: '#9AA6B5', burlap: '#8E8375', cloth: '#2F6FD6', accent: '#00E5FF' },
    sun_sand_arena: { wood: '#B98C56', woodDark: '#855E34', iron: '#4B443E', brass: '#E0AF4B', burlap: '#DEC496', cloth: '#3B8C5A', accent: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_oak;
  const accentHex = resolveHex(accentColor, pal.accent);

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const weather = roleProfile.weatheringPreset || 'subtle';

  const baseW = crateWidth;
  const baseH = 0.70;
  const baseD = 0.84;
  const skidH = 0.064;
  const skidW = 0.11;
  const wallT = 0.058;
  const cavityDepth = baseH * 0.78;
  const cavityFloorY = skidH + baseH - cavityDepth;
  const lidH = 0.072;
  const lidOverhang = 0.014;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const postW = 0.076;
  const plankThick = 0.016;
  const rRivet = 0.012;
  const rHandle = 0.058;
  const rVial = 0.052;
  const rRope = 0.088;

  const L = strictLayout({
    baseW, baseH, baseD, skidH, skidW, wallT, cavityDepth, cavityFloorY,
    lidH, lidOverhang, lidHingeY, lidHingeZ, postW, plankThick,
    rRivet, rHandle, rVial, rRope
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: weather
  });
  const matWoodDark = makeMat('mat_crate_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: weather
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: weather
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBurlap = makeMat('mat_crate_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matCloth = makeMat('mat_crate_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matCork = makeMat('mat_crate_cork', 'wood_natural', {
    color: '#A67C52', roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matAccentGem = makeMat('mat_crate_accent_gem', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.15,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_oak;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_wood_dark) matByName.mat_crate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_burlap) matByName.mat_crate_burlap.color.set(p.burlap);
    if (matByName.mat_crate_cloth) matByName.mat_crate_cloth.color.set(p.cloth);
    if (matByName.mat_crate_accent_gem) {
      matByName.mat_crate_accent_gem.color.set(aHex);
      setDayEmissive(matByName.mat_crate_accent_gem, aHex, 0.18);
      setNightEmissive(matByName.mat_crate_accent_gem, aHex, 1.35);
    }
  });

  // 1. Base Skid Runners (ground-contact timber skids)
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.baseD + 0.024, 0.012, 2, smooth);
  for (const [idx, sx] of [-1, 1].entries()) {
    const skid = markNamedPart(makeMesh(`crate_skid_${idx === 0 ? 'r' : 'l'}`, skidGeo, matWoodDark));
    skid.position.set(sx * (L.baseW * 0.5 - L.skidW * 0.72), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Hollow Crate Base Cavity
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.014, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWoodDark));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 3. Exterior Horizontal Plank Slats (all 4 faces for 360-degree detail)
  const plankCount = 4;
  const plankBandH = (L.baseH - 0.06) / plankCount;
  const frontPlankGeo = makeRoundedBox(L.baseW - L.postW * 1.4, plankBandH * 0.86, L.plankThick, 0.005, 1, smooth);
  const sidePlankGeo = makeRoundedBox(L.plankThick, plankBandH * 0.86, L.baseD - L.postW * 1.4, 0.005, 1, smooth);

  for (let i = 0; i < plankCount; i++) {
    const py = L.skidH + 0.03 + plankBandH * (i + 0.5);
    for (const sz of [-1, 1]) {
      const pMesh = makeMesh(`crate_plank_${sz > 0 ? 'f' : 'b'}_${i + 1}`, frontPlankGeo, matWood);
      pMesh.position.set(0, py, sz * (L.baseD * 0.5 + L.plankThick * 0.32));
      pMesh.rotation.z = (rand() - 0.5) * 0.022;
      animGroup.add(pMesh);
    }
    for (const sx of [-1, 1]) {
      const sMesh = makeMesh(`crate_plank_${sx > 0 ? 'l' : 'r'}_${i + 1}`, sidePlankGeo, matWood);
      sMesh.position.set(sx * (L.baseW * 0.5 + L.plankThick * 0.32), py, 0);
      sMesh.rotation.x = (rand() - 0.5) * 0.022;
      animGroup.add(sMesh);
    }
  }
  frontPlankGeo.dispose();
  sidePlankGeo.dispose();

  // 4. Chunky Timber Corner Posts + Upper/Lower Frame Rails
  const postGeo = makeRoundedBox(L.postW, L.baseH + 0.012, L.postW, 0.012, 2, smooth, 0.97);
  const topRailFBGeo = makeRoundedBox(L.baseW - L.postW * 0.9, 0.056, 0.028, 0.008, 1, smooth);
  const topRailLRGeo = makeRoundedBox(0.028, 0.056, L.baseD - L.postW * 0.9, 0.008, 1, smooth);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`crate_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matWoodDark);
      post.position.set(
        sx * (L.baseW * 0.5 - L.postW * 0.32),
        L.skidH + L.baseH * 0.5,
        sz * (L.baseD * 0.5 - L.postW * 0.32)
      );
      animGroup.add(post);

      for (const ry of [L.skidH + 0.055, L.lidHingeY - 0.055]) {
        const riv = makeMesh(`crate_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ry > L.skidH + 0.2 ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(
          sx * (L.baseW * 0.5 - L.postW * 0.16),
          ry,
          sz * (L.baseD * 0.5 + 0.018)
        );
        animGroup.add(riv);
      }
    }
  }
  for (const sz of [-1, 1]) {
    for (const [rIdx, ry] of [L.skidH + 0.036, L.lidHingeY - 0.034].entries()) {
      const rail = makeMesh(`crate_rail_${sz > 0 ? 'f' : 'b'}_${rIdx === 0 ? 'bot' : 'top'}`, topRailFBGeo, matWoodDark);
      rail.position.set(0, ry, sz * (L.baseD * 0.5 + 0.014));
      animGroup.add(rail);
    }
  }
  for (const sx of [-1, 1]) {
    for (const [rIdx, ry] of [L.skidH + 0.036, L.lidHingeY - 0.034].entries()) {
      const rail = makeMesh(`crate_rail_${sx > 0 ? 'l' : 'r'}_${rIdx === 0 ? 'bot' : 'top'}`, topRailLRGeo, matWoodDark);
      rail.position.set(sx * (L.baseW * 0.5 + 0.014), ry, 0);
      animGroup.add(rail);
    }
  }
  postGeo.dispose();
  topRailFBGeo.dispose();
  topRailLRGeo.dispose();

  // 5. Structural Reinforcement Variants
  if (reinforcementStyle === 'diagonal_braced') {
    const zFace = L.baseD * 0.5 + 0.018;
    const xFace = L.baseW * 0.5 + 0.018;
    const yBot = L.skidH + 0.055;
    const yTop = L.lidHingeY - 0.055;
    const xSpan = L.baseW * 0.5 - L.postW * 0.72;
    const zSpan = L.baseD * 0.5 - L.postW * 0.72;

    for (const sz of [-1, 1]) {
      const brace = makeStrutBetween(
        `crate_diag_brace_${sz > 0 ? 'f' : 'b'}`,
        [-xSpan, yBot, sz * zFace],
        [xSpan, yTop, sz * zFace],
        [0.026, 0.026],
        matWoodDark,
        { embed: 0.012, radialSeg: 8, parent: animGroup }
      );
      brace.scale.set(1, 1, 0.55);
    }
    for (const sx of [-1, 1]) {
      const brace = makeStrutBetween(
        `crate_diag_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * xFace, yBot, -zSpan],
        [sx * xFace, yTop, zSpan],
        [0.026, 0.026],
        matWoodDark,
        { embed: 0.012, radialSeg: 8, parent: animGroup }
      );
      brace.scale.set(0.55, 1, 1);
    }

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.092, 0.092, 0.010, 1, 3.0));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const brBot = makeMesh(`crate_bracket_bot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
        brBot.position.set(sx * (L.baseW * 0.5 - 0.018), L.skidH + 0.048, sz * (L.baseD * 0.5 - 0.018));
        animGroup.add(brBot);

        const brTop = makeMesh(`crate_bracket_top_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
        brTop.position.set(sx * (L.baseW * 0.5 - 0.018), L.lidHingeY - 0.048, sz * (L.baseD * 0.5 - 0.018));
        animGroup.add(brTop);
      }
    }
    bracketGeo.dispose();
  } else if (reinforcementStyle === 'iron_banded') {
    const bandFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.056, 0.052, 0.024, 0.006, 1, 3.0));
    const bandLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.052, L.baseD + 0.056, 0.006, 1, 3.0));
    for (const [bIdx, by] of [L.skidH + 0.14, L.lidHingeY - 0.14].entries()) {
      for (const sz of [-1, 1]) {
        const band = makeMesh(`crate_iron_band_${sz > 0 ? 'f' : 'b'}_${bIdx + 1}`, bandFBGeo, matIron);
        band.position.set(0, by, sz * (L.baseD * 0.5 + 0.024));
        animGroup.add(band);
      }
      for (const sx of [-1, 1]) {
        const band = makeMesh(`crate_iron_band_${sx > 0 ? 'l' : 'r'}_${bIdx + 1}`, bandLRGeo, matIron);
        band.position.set(sx * (L.baseW * 0.5 + 0.024), by, 0);
        animGroup.add(band);
      }
    }
    bandFBGeo.dispose();
    bandLRGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.12, 0.12, 0.006, 1, 3.0));
    const ringGeo = new THREE.TorusGeometry(L.rHandle, 0.013, 8, 16);
    for (const sx of [-1, 1]) {
      const plate = makeMesh(`crate_handle_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matIron);
      plate.position.set(sx * (L.baseW * 0.5 + 0.024), L.skidH + L.baseH * 0.50, 0);
      animGroup.add(plate);

      const ring = markNamedPart(makeMesh(`crate_handle_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matBrass));
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(sx * (L.baseW * 0.5 + 0.042), L.skidH + L.baseH * 0.48, 0);
      animGroup.add(ring);
    }
    plateGeo.dispose();
    ringGeo.dispose();
  } else {
    const cleatGeo = makeRoundedBox(0.024, 0.044, 0.24, 0.008, 1, smooth);
    for (const sx of [-1, 1]) {
      const cleat = makeMesh(`crate_grip_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matWoodDark);
      cleat.position.set(sx * (L.baseW * 0.5 + 0.018), L.skidH + L.baseH * 0.56, 0);
      animGroup.add(cleat);
    }
    cleatGeo.dispose();
  }

  // 6. Front Arena Stencil Plaque + Decal (proud & unobstructed in all structure styles)
  const plaqueGeo = makeRoundedBox(0.34, 0.15, 0.022, 0.007, 1, smooth);
  const frontPlaque = markNamedPart(makeMesh('crate_front_plaque', plaqueGeo, matWood));
  frontPlaque.position.set(0, L.skidH + L.baseH * 0.48, L.baseD * 0.5 + 0.036);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matArenaStencil = makeCanvasDecal('mat_arena_crate_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B1D12';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B1D12';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.42, w - 44);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SUPPLY • 04', w * 0.5, h * 0.76, w - 48);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('crate_front_stencil', frontPlaque, matArenaStencil, [0.30, 0.125], {
    face: '+z',
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Front Interactive Clasp Lock + Glowing Arena Sigil Gem
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072, 0.062], [0.072, 0.062], [0.058, -0.058], [0, -0.092], [-0.058, -0.058]],
    0.026, 0.006, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_latch_plate', lockPlateGeo, matIron));
  lockPlate.position.set(0, L.lidHingeY - 0.052, L.baseD * 0.5 + 0.024);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028, 0)));
  const sealGem = markNamedPart(makeMesh('crate_seal_gem', sealGemGeo, matAccentGem, false));
  sealGem.position.set(0, L.lidHingeY - 0.048, L.baseD * 0.5 + 0.042);
  animGroup.add(sealGem);

  // 8. Rear Forged Iron Strap Hinges (Back-3/4 Polish)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076, 0.14, 0.022, 0.006, 1, 3.0));
  const hingePinGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.092, 10);
  for (const [hIdx, hx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const leaf = makeMesh(`crate_rear_hinge_${hIdx === 0 ? 'r' : 'l'}`, hingeLeafGeo, matIron);
    leaf.position.set(hx, L.lidHingeY - 0.068, -L.baseD * 0.5 - 0.018);
    animGroup.add(leaf);

    const pin = makeMesh(`crate_hinge_pin_${hIdx === 0 ? 'r' : 'l'}`, hingePinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, -L.baseD * 0.5 - 0.014);
    animGroup.add(pin);
  }
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();

  // 9. Interior Arena Supplies (Hollow Cavity Packing)
  if (hasArenaSupplies) {
    const padGeo = makeRoundedBox(L.baseW - L.wallT * 2.25, 0.042, L.baseD - L.wallT * 2.25, 0.012, 1, smooth);
    const padMesh = markNamedPart(makeMesh('crate_burlap_liner', padGeo, matBurlap));
    padMesh.position.set(0, L.cavityFloorY + 0.021, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    const supplyY = L.cavityFloorY + 0.040;
    const vialGeo = makeLatheProfile([
      [0, 0],
      [L.rVial * 0.85, 0],
      [L.rVial, 0.035],
      [L.rVial, 0.115],
      [L.rVial * 0.42, 0.155],
      [L.rVial * 0.42, 0.195],
      [L.rVial * 0.52, 0.205],
      [0, 0.205]
    ], 14);
    const corkGeo = makeLatheProfile([
      [0, 0],
      [L.rVial * 0.36, 0],
      [L.rVial * 0.44, 0.036],
      [0, 0.036]
    ], 10);

    for (const [vIdx, vx, vz] of [[1, -L.baseW * 0.22, 0.12], [2, -L.baseW * 0.12, -0.06]]) {
      const vial = makeMesh(`crate_supply_vial_${vIdx}`, vialGeo, matAccentGem, false);
      vial.position.set(vx, supplyY, vz);
      animGroup.add(vial);

      const cork = makeMesh(`crate_supply_cork_${vIdx}`, corkGeo, matCork);
      cork.position.set(vx, supplyY + 0.198, vz);
      animGroup.add(cork);
    }
    vialGeo.dispose();
    corkGeo.dispose();

    const ropeGeo = new THREE.TorusGeometry(L.rRope, 0.022, 8, 18);
    for (let r = 0; r < 3; r++) {
      const coil = makeMesh(`crate_supply_rope_${r + 1}`, ropeGeo, matBurlap);
      coil.rotation.x = Math.PI * 0.5;
      coil.position.set(L.baseW * 0.19, supplyY + 0.022 + r * 0.036, -0.08);
      animGroup.add(coil);
    }
    ropeGeo.dispose();

    const clothRollGeo = makeRoundedBox(0.22, 0.11, 0.14, 0.028, 2, smooth);
    const clothRoll = markNamedPart(makeMesh('crate_supply_cloth_pack', clothRollGeo, matCloth));
    clothRoll.position.set(L.baseW * 0.14, supplyY + 0.055, 0.15);
    clothRoll.rotation.y = 0.24;
    animGroup.add(clothRoll);
    clothRollGeo.dispose();

    const coreCrystal = markNamedPart(makeMesh('crate_supply_core_gem', sealGemGeo, matAccentGem, false));
    coreCrystal.scale.set(1.65, 2.0, 1.65);
    coreCrystal.position.set(0, supplyY + 0.072, 0.02);
    coreCrystal.rotation.set(0.25, 0.65, 0.18);
    animGroup.add(coreCrystal);
  }
  sealGemGeo.dispose();

  // 10. Hinged Crate Lid (Zeroed Rest Pose + Offset Preview Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidW = L.baseW + L.lidOverhang * 2;
  const lidD = L.baseD + L.lidOverhang * 2;
  const lidFrameGeo = makeRoundedBox(lidW, L.lidH, lidD, 0.014, 2, smooth);
  const lidFrame = markNamedPart(makeMesh('crate_lid_frame', lidFrameGeo, matWoodDark));
  lidFrame.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidPlankCount = 3;
  const lidPlankD = (lidD - 0.10) / lidPlankCount;
  const lidPlankGeo = makeRoundedBox(lidW - 0.09, 0.020, lidPlankD * 0.86, 0.006, 1, smooth);
  for (let i = 0; i < lidPlankCount; i++) {
    const pz = L.baseD * 0.5 - (lidD - 0.10) * 0.5 + lidPlankD * (i + 0.5);
    const lp = makeMesh(`crate_lid_plank_${i + 1}`, lidPlankGeo, matWood);
    lp.position.set(0, L.lidH + 0.006, pz);
    lidOffset.add(lp);
  }
  lidPlankGeo.dispose();

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.026, lidD + 0.012, 0.006, 1, 3.0));
  for (const [bIdx, bx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const batten = makeMesh(`crate_lid_batten_${bIdx === 0 ? 'r' : 'l'}`, battenGeo, matIron);
    batten.position.set(bx, L.lidH + 0.012, L.baseD * 0.5);
    lidOffset.add(batten);

    for (const rz of [0.10, L.baseD - 0.10]) {
      const lRiv = makeMesh(`crate_lid_rivet_${bIdx + 1}_${rz < 0.3 ? 'b' : 'f'}`, rivetGeo, matBrass);
      lRiv.position.set(bx, L.lidH + 0.028, rz);
      lidOffset.add(lRiv);
    }
  }
  battenGeo.dispose();
  rivetGeo.dispose();

  // Top-Down Arena Emblem Medallion Pad + Circular Decal
  const medPadGeo = new THREE.CylinderGeometry(0.115, 0.125, 0.018, 16);
  const medPad = markNamedPart(makeMesh('crate_lid_medallion', medPadGeo, matIron));
  medPad.position.set(0, L.lidH + 0.016, L.baseD * 0.5);
  lidOffset.add(medPad);
  medPadGeo.dispose();

  const matTopEmblem = makeCanvasDecal('mat_arena_top_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A414A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IV', w * 0.5, h * 0.52, w * 0.65);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.32, metalness: 0.45 });
  mountSurfaceDecal('crate_top_emblem_decal', medPad, matTopEmblem, [0.20, 0.20], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004,
    parent: lidOffset
  });

  // Lid Front Overhanging Hasp Tongue
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.095, 0.024, 0.007, 1, 3.0));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, 0.012, L.baseD + 0.024);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 11. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.16, L.cavityFloorY + 0.08, 0.10], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.026, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_crate_body',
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