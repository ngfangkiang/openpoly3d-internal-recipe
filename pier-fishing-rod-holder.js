// Asset: pier_fishing_rod_holder | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Cozy wooden pier rod-holder caddy with hollow hinged tackle box, 2-4 angled brass-rimmed rod tubes, and hanging storm lantern.
// Rig: hinge_mechanism (lid_pivot at upper-rear tackle box rim, zeroed rest pose, full-arc clearance before rear rod rack).

export const meta = {
  id: 'pier_fishing_rod_holder',
  name: 'Pier Fishing Rod Holder',
  pack: 'fishing_cozy',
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
  affordances: ['placeable_floor', 'openable_container', 'rod_storage', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['fishing', 'pier', 'dock', 'rod_holder', 'cozy', 'maritime', 'tackle', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow bait and tackle box cavity for lures, bobbers, or small pickups',
    top_stack: 'Top center of tackle box lid for stacking bait tins, mugs, or small props',
    slot_1: 'First rod holder tube mouth for docking a fishing rod or pole',
    slot_2: 'Second rod holder tube mouth for docking a fishing rod or pole',
    slot_3: 'Third rod holder tube mouth when 3 or 4 slots are active',
    slot_4: 'Fourth rod holder tube mouth when 4 slots are active'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'driftwood_brass',
      options: ['driftwood_brass', 'harbor_navy', 'cedar_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.16,
      step: 0.04
    },
    rodSlotCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasLanternAndGear: {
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
      label: 'Driftwood Brass Caddy',
      values: {
        colorway: 'driftwood_brass',
        accentColor: '',
        rackWidth: 0.92,
        rodSlotCount: 3,
        hasLanternAndGear: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Twin Harbor Rack',
      values: {
        colorway: 'harbor_navy',
        accentColor: '',
        rackWidth: 0.72,
        rodSlotCount: 2,
        hasLanternAndGear: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand 4-Rod Pier Station',
      values: {
        colorway: 'cedar_copper',
        accentColor: '',
        rackWidth: 1.16,
        rodSlotCount: 4,
        hasLanternAndGear: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Watch Lantern Rack',
      values: {
        colorway: 'harbor_navy',
        accentColor: '#FF9E2C',
        rackWidth: 0.96,
        rodSlotCount: 3,
        hasLanternAndGear: true,
        openAmount: 0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Open-Deck 4-Slot',
      values: {
        colorway: 'cedar_copper',
        accentColor: '#00E5FF',
        rackWidth: 1.04,
        rodSlotCount: 4,
        hasLanternAndGear: false,
        openAmount: 0.2,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'cozy_fishing_rod',
    'wooden_bait_bucket',
    'pier_mooring_bollard',
    'dockside_tackle_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['driftwood_brass', 'harbor_navy', 'cedar_copper'], 'driftwood_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.72, 1.16, 0.92);
  const rodSlotCount = clampInt(options.rodSlotCount, 2, 4, 3);
  const hasLanternAndGear = options.hasLanternAndGear !== undefined ? Boolean(options.hasLanternAndGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackWidth, rodSlotCount, hasLanternAndGear, openAmount, nightMode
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
    driftwood_brass: {
      wood: '#9A6D43',
      woodDark: '#6B4729',
      brass: '#D4A24C',
      iron: '#3A414A',
      rubber: '#2A2F36',
      rope: '#C9AE82',
      bobber: '#D64545',
      cream: '#F5EFE0',
      glass: '#9AD8F2',
      glow: '#FF9E2C'
    },
    harbor_navy: {
      wood: '#455E7A',
      woodDark: '#2F4156',
      brass: '#D8B15A',
      iron: '#323A44',
      rubber: '#242930',
      rope: '#D2BC92',
      bobber: '#E05246',
      cream: '#F2F4F8',
      glass: '#8FD3F4',
      glow: '#FFB140'
    },
    cedar_copper: {
      wood: '#A65D3B',
      woodDark: '#723A22',
      brass: '#C97B4B',
      iron: '#3F3A38',
      rubber: '#2B2827',
      rope: '#CBB187',
      bobber: '#3B8C5A',
      cream: '#F7F0E2',
      glass: '#9FE0EC',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.driftwood_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);
  const rackW = rackWidth;
  const rackD = 0.52;
  const skidW = 0.072;
  const skidH = 0.052;
  const skidX = rackW * 0.5 - 0.062;
  const deckH = 0.042;
  const deckTopY = skidH + deckH - 0.004;
  const postW = 0.066;
  const postD = 0.066;
  const postH = 0.86;
  const postX = rackW * 0.5 - postW * 0.5 - 0.016;
  const rearPostZ = -rackD * 0.5 + postD * 0.5 + 0.012;
  const upperBeamY = skidH + postH * 0.78;
  const midBeamY = skidH + postH * 0.44;
  const beamW = (postX - postW * 0.35) * 2;
  const beamH = 0.068;
  const beamD = 0.046;
  const boxW = rackW - 0.22;
  const boxH = 0.25;
  const boxD = 0.27;
  const boxBotY = deckTopY - 0.008;
  const boxTopY = boxBotY + boxH;
  const boxCenterZ = 0.045;
  const lidH = 0.042;
  const lidArchH = 0.024;
  const lidHingeY = boxTopY;
  const lidHingeZ = boxCenterZ - boxD * 0.5;
  const tubeLen = 0.36;
  const rTube = 0.030;
  const tubeTiltX = -0.26;
  const rRivet = 0.009;
  const rFinial = 0.028;
  const rLantern = 0.056;
  const rBobber = 0.024;
  const rRope = 0.013;

  const L = strictLayout({
    smoothVal, rackW, rackD, skidW, skidH, skidX, deckH, deckTopY,
    postW, postD, postH, postX, rearPostZ, upperBeamY, midBeamY,
    beamW, beamH, beamD, boxW, boxH, boxD, boxBotY, boxTopY, boxCenterZ,
    lidH, lidArchH, lidHingeY, lidHingeZ, tubeLen, rTube, tubeTiltX,
    rRivet, rFinial, rLantern, rBobber, rRope, rodSlotCount
  });

  const matWood = makeMat('mat_pier_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_pier_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_pier_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_rubber_lip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matBobber = makeMat('mat_bobber_red', 'primary_surface', {
    color: pal.bobber, roughness: 0.38, metalness: 0.06
  });
  const matCream = makeMat('mat_bobber_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.42, metalness: 0.04
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.driftwood_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pier_wood) matByName.mat_pier_wood.color.set(p.wood);
    if (matByName.mat_pier_wood_dark) matByName.mat_pier_wood_dark.color.set(p.woodDark);
    if (matByName.mat_pier_brass) matByName.mat_pier_brass.color.set(p.brass);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_rubber_lip) matByName.mat_rubber_lip.color.set(p.rubber);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_bobber_red) matByName.mat_bobber_red.color.set(p.bobber);
    if (matByName.mat_bobber_cream) matByName.mat_bobber_cream.color.set(p.cream);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Primary Pier Base: Twin Skids & Slatted Timber Deck
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.rackD, 0.012, 2, L.smoothVal));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`pier_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matWoodDark));
    skid.position.set(sx * L.skidX, L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const plankW = L.rackW - 0.024;
  const plankD = (L.rackD - 0.068) / 3;
  const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, L.deckH, plankD, 0.009, 2, L.smoothVal));
  for (let i = 0; i < 3; i++) {
    const pz = -L.rackD * 0.5 + 0.022 + plankD * 0.5 + i * (plankD + 0.012);
    const plank = makeMesh(`pier_deck_plank_${i + 1}`, plankGeo, matWood);
    plank.position.set(0, L.skidH + L.deckH * 0.5 - 0.004, pz);
    plank.rotation.z = (rand() - 0.5) * 0.014;
    animGroup.add(plank);
  }
  plankGeo.dispose();

  // 2. Rear Upright Stanchions, Finials, Crossbeams & Knee Braces
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.012, 2, L.smoothVal, 0.94));
  const finialGeo = makeLatheProfile([
    [0, 0], [L.rFinial * 1.15, 0], [L.rFinial * 1.15, 0.012],
    [L.rFinial * 0.72, 0.022], [L.rFinial, 0.044], [L.rFinial * 0.65, 0.064], [0, 0.074]
  ], 14);
  const ironCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.012, 0.026, L.postD + 0.012, 0.006, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  let leftPostMesh = null;
  let rightPostMesh = null;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.skidH + L.postH * 0.5 - 0.008, L.rearPostZ);
    animGroup.add(post);
    if (sx > 0) leftPostMesh = post; else rightPostMesh = post;

    const finial = makeMesh(`rack_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(sx * L.postX, L.skidH + L.postH - 0.014, L.rearPostZ);
    animGroup.add(finial);

    const baseBracket = makeMesh(`post_base_bracket_${tag}`, ironCapGeo, matIron);
    baseBracket.position.set(sx * L.postX, L.deckTopY + 0.010, L.rearPostZ);
    animGroup.add(baseBracket);

    for (const rz of [-1, 1]) {
      const rv = makeMesh(`post_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * L.postX, L.deckTopY + 0.010, L.rearPostZ + rz * (L.postD * 0.5 + 0.006));
      animGroup.add(rv);
    }

    makeStrutBetween(
      `knee_brace_${tag}`,
      [sx * L.postX, L.deckTopY - 0.008, 0.14],
      [sx * L.postX, L.skidH + L.postH * 0.46, L.rearPostZ + 0.008],
      [0.022, 0.020],
      matWoodDark,
      { embed: 0.014, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose(); finialGeo.dispose(); ironCapGeo.dispose();

  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.010, 2, L.smoothVal));
  const upperBeam = markNamedPart(makeMesh('rack_upper_beam', beamGeo, matWoodDark));
  upperBeam.position.set(0, L.upperBeamY, L.rearPostZ);
  animGroup.add(upperBeam);

  const midBeam = markNamedPart(makeMesh('rack_mid_beam', beamGeo, matWoodDark));
  midBeam.position.set(0, L.midBeamY, L.rearPostZ);
  animGroup.add(midBeam);
  beamGeo.dispose();

  // Back-view brass berth plate on upper crossbeam (-Z face)
  const matBackPlaque = makeCanvasDecal('mat_back_berth_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332518';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5EFE0';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARBOR BERTH 04', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('rack_back_plaque', upperBeam, matBackPlaque, [Math.min(0.28, L.beamW * 0.48), 0.048], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 3. Central Hollow Bait & Tackle Box + Hinged Lid
  const boxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.032, L.boxH * 0.74, 0.012, { upAxis: '+y' });
  const tackleBoxMesh = markNamedPart(makeMesh('tackle_box_base', boxGeo, matWood));
  tackleBoxMesh.position.set(0, L.boxBotY + L.boxH * 0.5, L.boxCenterZ);
  animGroup.add(tackleBoxMesh);
  boxGeo.dispose();

  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.boxH + 0.006, 0.036, 0.007, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTrim = makeMesh(`tackle_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matIron);
      cTrim.position.set(sx * (L.boxW * 0.5 - 0.012), L.boxBotY + L.boxH * 0.5, L.boxCenterZ + sz * (L.boxD * 0.5 - 0.012));
      animGroup.add(cTrim);

      const cRivet = makeMesh(`tackle_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      cRivet.position.set(sx * (L.boxW * 0.5 - 0.010), L.boxBotY + L.boxH * 0.80, L.boxCenterZ + sz * (L.boxD * 0.5 + 0.007));
      animGroup.add(cRivet);
    }
  }
  cornerTrimGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.046, 0.036], [0.046, 0.036], [0.038, -0.042], [0, -0.062], [-0.038, -0.042]],
    0.016, 0.004, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('tackle_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.boxTopY - 0.034, L.boxCenterZ + L.boxD * 0.5 + 0.006);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGem = makeMesh('tackle_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016, 0))), matGlow, false);
  lockGem.position.set(0, L.boxTopY - 0.032, L.boxCenterZ + L.boxD * 0.5 + 0.018);
  animGroup.add(lockGem);

  const matFrontCrest = makeCanvasDecal('mat_pier_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#243547';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5EFE0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIER 04', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('BAIT & TACKLE', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('tackle_front_sign', tackleBoxMesh, matFrontCrest, [Math.min(0.22, L.boxW * 0.46), 0.095], {
    face: '+z',
    offsetUV: [0, -0.048],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Interior Tackle Divider & Fishing Gear (always has divider; bobbers/lures when hasLanternAndGear)
  const dividerGeo = makeRoundedBox(0.016, L.boxH * 0.52, L.boxD - 0.072, 0.004, 1, 2.4);
  const divider = makeMesh('tackle_interior_divider', dividerGeo, matWoodDark);
  divider.position.set(0, L.boxBotY + L.boxH * 0.46, L.boxCenterZ);
  animGroup.add(divider);
  dividerGeo.dispose();

  if (hasLanternAndGear) {
    const bobTopGeo = new THREE.SphereGeometry(L.rBobber, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const bobBotGeo = new THREE.SphereGeometry(L.rBobber, 12, 8, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5);
    const lureGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.032, 0], [-0.014, 0.014], [0.022, 0.010], [0.036, 0], [0.022, -0.010], [-0.014, -0.014]],
      0.007, 0.002, { axis: 'y', cornerRadius: 0.005, bevelSegments: 1 }
    ));
    const bobFloorY = L.boxBotY + L.boxH * 0.28 + L.rBobber;
    const bobPositions = [
      [-L.boxW * 0.24, bobFloorY, L.boxCenterZ - 0.032],
      [-L.boxW * 0.14, bobFloorY, L.boxCenterZ + 0.036]
    ];
    for (let bi = 0; bi < bobPositions.length; bi++) {
      const [bx, by, bz] = bobPositions[bi];
      const bTop = makeMesh(`tackle_bobber_top_${bi + 1}`, bobTopGeo, matBobber);
      bTop.position.set(bx, by, bz);
      bTop.rotation.set(0.25 * (bi + 1), 0.4 * bi, 0.18);
      animGroup.add(bTop);

      const bBot = makeMesh(`tackle_bobber_bot_${bi + 1}`, bobBotGeo, matCream);
      bBot.position.set(bx, by, bz);
      bBot.rotation.copy(bTop.rotation);
      animGroup.add(bBot);
    }
    for (let li = 0; li < 2; li++) {
      const lure = makeMesh(`tackle_spoon_lure_${li + 1}`, lureGeo, matBrass);
      lure.position.set(L.boxW * (0.15 + li * 0.11), L.boxBotY + L.boxH * 0.29, L.boxCenterZ + (li === 0 ? -0.03 : 0.035));
      lure.rotation.y = 0.45 + li * 0.9;
      animGroup.add(lure);
    }
    bobTopGeo.dispose(); bobBotGeo.dispose(); lureGeo.dispose();
  }

  // Hinged Tackle Box Lid (Zeroed Rest Pose on lid_pivot; preview angle sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.boxW + 0.012, L.boxW + 0.016, L.lidH, L.boxD + 0.012, L.boxD + 0.016, L.lidArchH, {
    hollow: true, wallThickness: 0.022
  });
  const lidMesh = markNamedPart(makeMesh('tackle_box_lid', lidGeo, matWoodDark));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.042, 0.044, L.lidH + 0.010, L.boxD + 0.022, L.boxD + 0.024, L.lidArchH + 0.008, {
    hollow: true, wallThickness: 0.018
  }));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.048, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [bIdx, bx] of [[1, -L.boxW * 0.30], [2, L.boxW * 0.30]]) {
    const band = makeMesh(`lid_strap_band_${bIdx}`, lidBandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.boxD * 0.5);
    lidOffset.add(band);

    const knuckle = makeMesh(`lid_hinge_knuckle_${bIdx}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(bx, 0, -0.004);
    lidOffset.add(knuckle);
  }
  lidBandGeo.dispose(); hingeKnuckleGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.068, 0.018, 0.006, 1, 2.8));
  const hasp = makeMesh('tackle_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.008, L.boxD + 0.012);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 4. Angled Tubular Rod Holders (2-4 slots) with Watertight Hollow Bore & Mounting Clamps
  const tubeProfile = [
    [0, 0],
    [L.rTube * 0.96, 0],
    [L.rTube * 1.04, 0.018],
    [L.rTube, 0.026],
    [L.rTube, L.tubeLen - 0.018],
    [L.rTube + 0.009, L.tubeLen],
    [L.rTube + 0.009, L.tubeLen + 0.014],
    [L.rTube - 0.008, L.tubeLen + 0.014],
    [L.rTube - 0.009, 0.042],
    [0, 0.042]
  ];
  const rodTubeGeo = makeLatheProfile(tubeProfile, 18);
  const rubberLipGeo = new THREE.TorusGeometry(L.rTube + 0.003, 0.008, 8, 18);
  rubberLipGeo.rotateX(Math.PI * 0.5);
  const clampBandGeo = new THREE.TorusGeometry(L.rTube + 0.006, 0.007, 8, 16);
  clampBandGeo.rotateX(Math.PI * 0.5);
  const clampMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.032, 0.044, 0.006, 1, 2.6));

  const spanX = Math.max(0.28, L.beamW - 0.16);
  const tubeCenterY = (L.upperBeamY + L.midBeamY) * 0.5;
  const tubeBaseY = tubeCenterY - L.tubeLen * 0.36;
  const tubePivotZ = L.rearPostZ + L.beamD * 0.5 + L.rTube + 0.014;

  for (let i = 0; i < L.rodSlotCount; i++) {
    const t = L.rodSlotCount === 1 ? 0 : (i / (L.rodSlotCount - 1)) * 2 - 1;
    const tx = t * spanX * 0.5;
    const rollZ = -t * 0.10;

    const holderGroup = new THREE.Group();
    holderGroup.name = `rod_holder_slot_${i + 1}`;
    holderGroup.position.set(tx, tubeBaseY, tubePivotZ);
    holderGroup.rotation.set(L.tubeTiltX, 0, rollZ);
    animGroup.add(holderGroup);

    const tubeMesh = markNamedPart(makeMesh(`rod_tube_${i + 1}`, rodTubeGeo, matBrass));
    holderGroup.add(tubeMesh);

    const lipMesh = makeMesh(`rod_rubber_lip_${i + 1}`, rubberLipGeo, matRubber);
    lipMesh.position.set(0, L.tubeLen + 0.012, 0);
    holderGroup.add(lipMesh);

    for (const [ci, cy] of [[1, L.tubeLen * 0.24], [2, L.tubeLen * 0.72]]) {
      const band = makeMesh(`rod_clamp_band_${i + 1}_${ci}`, clampBandGeo, matIron);
      band.position.set(0, cy, 0);
      holderGroup.add(band);
    }

    // Bridge struts from upper & mid crossbeams into the angled tube clamps
    const mountZ = L.rearPostZ + L.beamD * 0.5 - 0.004;
    for (const [mi, my] of [[1, L.midBeamY], [2, L.upperBeamY]]) {
      const clampBlock = makeMesh(`rod_clamp_block_${i + 1}_${mi}`, clampMountGeo, matIron);
      clampBlock.position.set(tx, my, mountZ + 0.012);
      animGroup.add(clampBlock);
    }

    // Docking socket right at the mouth of each rod holder tube
    addSocket(`slot_${i + 1}`, holderGroup, [0, L.tubeLen + 0.014, 0], [0, 0, 0], {
      accepts: ['tool', 'weapon_melee', 'prop_small']
    });
  }
  rodTubeGeo.dispose(); rubberLipGeo.dispose(); clampBandGeo.dispose(); clampMountGeo.dispose();

  // 5. Hero Asymmetry & Cozy Pier Gear: Hanging Brass Storm Lantern (+X) & Mooring Cleat + Rope (-X)
  if (hasLanternAndGear) {
    const hookStartX = L.postX + L.postW * 0.42;
    const hookY = L.skidH + L.postH * 0.84;
    const hookTipX = L.postX + L.postW * 0.5 + 0.135;
    const hookPts = [
      [hookStartX - 0.018, hookY, L.rearPostZ],
      [hookStartX + 0.055, hookY + 0.036, L.rearPostZ],
      [hookTipX - 0.012, hookY + 0.032, L.rearPostZ],
      [hookTipX, hookY + 0.006, L.rearPostZ],
      [hookTipX - 0.016, hookY - 0.014, L.rearPostZ]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.010, 0.009, 0.008, 0.007, 0.006], 18, 8);
    const hookMesh = markNamedPart(makeMesh('lantern_iron_hook', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lanternTopY = hookY - 0.012;
    const lanternGroup = new THREE.Group();
    lanternGroup.name = 'pier_storm_lantern';
    lanternGroup.position.set(hookTipX - 0.008, lanternTopY, L.rearPostZ);
    animGroup.add(lanternGroup);

    const bailGeo = new THREE.TorusGeometry(0.018, 0.004, 8, 14);
    const bailMesh = makeMesh('lantern_bail_ring', bailGeo, matBrass);
    bailMesh.position.set(0, -0.016, 0);
    lanternGroup.add(bailMesh);
    bailGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.12, 0], [L.rLantern * 1.05, 0.012],
      [L.rLantern * 0.62, 0.036], [L.rLantern * 0.36, 0.052], [0, 0.058]
    ], 16);
    const capMesh = makeMesh('lantern_hood_cap', capGeo, matBrass);
    capMesh.position.set(0, -0.088, 0);
    lanternGroup.add(capMesh);
    capGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 0.88, 0.055],
      [L.rLantern * 0.76, 0.112], [0, 0.112]
    ], 16);
    const glassMesh = markNamedPart(makeMesh('lantern_glass_globe', glassGeo, matGlass, false));
    glassMesh.position.set(0, -0.198, 0);
    lanternGroup.add(glassMesh);
    glassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.014, 0.008], [0.018, 0.028], [0.010, 0.052], [0, 0.068]
    ], 12);
    const flameMesh = makeMesh('lantern_flame_core', flameGeo, matGlow, false);
    flameMesh.position.set(0, -0.184, 0);
    lanternGroup.add(flameMesh);
    flameGeo.dispose();

    const baseGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.06, 0], [L.rLantern * 1.12, 0.016],
      [L.rLantern * 0.92, 0.036], [L.rLantern * 0.78, 0.044], [0, 0.044]
    ], 16);
    const baseMesh = makeMesh('lantern_oil_base', baseGeo, matBrass);
    baseMesh.position.set(0, -0.238, 0);
    lanternGroup.add(baseMesh);
    baseGeo.dispose();

    for (let gi = 0; gi < 3; gi++) {
      const ang = (gi / 3) * Math.PI * 2 + 0.35;
      const gx = Math.cos(ang) * (L.rLantern * 0.94);
      const gz = Math.sin(ang) * (L.rLantern * 0.94);
      makeStrutBetween(
        `lantern_guard_${gi + 1}`,
        [gx, -0.204, gz],
        [gx, -0.084, gz],
        [0.0035, 0.0035],
        matIron,
        { embed: 0.006, radialSeg: 6, parent: lanternGroup }
      );
    }

    // Opposite-side (-X) forged-iron mooring cleat & hanging coiled rope
    const cleatX = -(L.postX + L.postW * 0.5);
    const cleatY = L.skidH + L.postH * 0.64;
    const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.072, 0.032, 0.005, 1, 2.6));
    const cleatBase = markNamedPart(makeMesh('pier_mooring_cleat', cleatBaseGeo, matIron));
    cleatBase.position.set(cleatX - 0.006, cleatY, L.rearPostZ);
    animGroup.add(cleatBase);
    cleatBaseGeo.dispose();

    const hornGeo = makeLatheProfile([
      [0, -0.068], [0.007, -0.064], [0.012, -0.018], [0.012, 0.018], [0.007, 0.064], [0, 0.068]
    ], 10);
    const cleatHorn = makeMesh('pier_cleat_horn', hornGeo, matIron);
    cleatHorn.position.set(cleatX - 0.028, cleatY, L.rearPostZ);
    cleatHorn.rotation.x = Math.PI * 0.5;
    animGroup.add(cleatHorn);
    hornGeo.dispose();

    const ropePts = [];
    const ropeLoops = 24;
    for (let ri = 0; ri < ropeLoops; ri++) {
      const a = (ri / ropeLoops) * Math.PI * 2;
      const rx = cleatX - 0.030 - Math.sin(a * 2) * 0.008;
      const ry = cleatY - 0.076 + Math.cos(a) * 0.088;
      const rz = L.rearPostZ + Math.sin(a) * 0.052;
      ropePts.push([rx, ry, rz]);
    }
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 28, 8, { closed: true });
    const ropeMesh = markNamedPart(makeMesh('pier_coiled_rope', ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }

  rivetGeo.dispose();

  // 6. Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.boxBotY + L.boxH * 0.56, L.boxCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([tackleBoxMesh, leftPostMesh, rightPostMesh].filter(Boolean), {
    name: 'col_rod_holder_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_tackle_lid',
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