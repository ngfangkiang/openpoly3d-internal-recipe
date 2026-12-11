// Asset: wooden_coal_bin | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_coal_bin',
  name: 'Wooden Coal Bin',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'openable_container', 'resource_storage', 'customizable_colorway'],
  sceneTags: ['coal', 'bin', 'wooden', 'forge', 'workshop', 'crafting', 'storage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow coal bin cavity for coal pickups or glowing ember VFX',
    top_stack: 'Top center of hinged wooden lid for stacking buckets, tools, or small props',
    slot_1: 'Front apron staging spot for a coal bucket or hearth tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forge_oak',
      options: ['forge_oak', 'soot_pine', 'brass_victorian']
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.22,
      step: 0.05
    },
    hasCoalPile: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideShovel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Forge Oak Coal Bin',
      values: { colorway: 'forge_oak', binWidth: 0.94, hasCoalPile: true, hasSideShovel: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Bunker',
      values: { colorway: 'soot_pine', binWidth: 0.72, hasCoalPile: false, hasSideShovel: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Victorian Bin',
      values: { colorway: 'brass_victorian', binWidth: 1.22, hasCoalPile: true, hasSideShovel: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Hearth Embers',
      values: { colorway: 'soot_pine', binWidth: 0.98, hasCoalPile: true, hasSideShovel: false, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Shovel Bunker',
      values: { colorway: 'brass_victorian', binWidth: 1.12, hasCoalPile: false, hasSideShovel: true, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_coal_shovel',
    'iron_coal_bucket',
    'stone_forge_hearth',
    'stacked_firewood_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forge_oak', 'soot_pine', 'brass_victorian'], 'forge_oak');
  const binWidth = clamp(options.binWidth, 0.72, 1.22, 0.94);
  const hasCoalPile = options.hasCoalPile !== undefined ? Boolean(options.hasCoalPile) : true;
  const hasSideShovel = options.hasSideShovel !== undefined ? Boolean(options.hasSideShovel) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, binWidth, hasCoalPile, hasSideShovel, openAmount, nightMode, scale: scaleVal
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
    forge_oak: {
      wood: '#8E5E36', woodDark: '#5F3C20', iron: '#3A414A', brass: '#D4A24C',
      coal: '#262A30', ember: '#FF7A24', glass: '#B8E0F6'
    },
    soot_pine: {
      wood: '#6B5542', woodDark: '#47372B', iron: '#323842', brass: '#A98A54',
      coal: '#1F2329', ember: '#FF5E1A', glass: '#A7CFE8'
    },
    brass_victorian: {
      wood: '#7A4628', woodDark: '#4F2B18', iron: '#3D444E', brass: '#E2B456',
      coal: '#252930', ember: '#FF9E2C', glass: '#CBE9FA'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forge_oak;

  const S = scaleVal;
  const binW = binWidth * S;
  const binH = 0.50 * S;
  const binD = 0.60 * S;
  const skidH = 0.052 * S;
  const skidW = 0.088 * S;
  const wallT = 0.052 * S;
  const cavityD = binH * 0.78;
  const lidThick = 0.048 * S;
  const lidOverhang = 0.026 * S;
  const lidW = binW + lidOverhang * 2;
  const lidD = binD + lidOverhang * 1.4;
  const lidHingeY = skidH + binH;
  const lidHingeZ = -binD * 0.5;
  const slatH = 0.112 * S;
  const slatT = 0.016 * S;
  const rRivet = 0.010 * S;
  const rHinge = 0.018 * S;
  const rHandle = 0.012 * S;
  const rLantern = 0.048 * S;

  const L = strictLayout({
    S, binW, binH, binD, skidH, skidW, wallT, cavityD,
    lidThick, lidOverhang, lidW, lidD, lidHingeY, lidHingeZ,
    slatH, slatT, rRivet, rHinge, rHandle, rLantern
  });

  const smooth = roleProfile.smoothness || 2.35;
  const wPreset = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_bin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: wPreset
  });
  const matWoodDark = makeMat('mat_bin_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: wPreset
  });
  const matIron = makeMat('mat_bin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: wPreset
  });
  const matBrass = makeMat('mat_bin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCoal = makeMat('mat_bin_coal', 'stone_mineral', {
    color: pal.coal, roughness: 0.88, metalness: 0.04,
    microTexture: true, microKind: 'stone'
  });
  const matGlass = makeMat('mat_bin_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matEmber = makeMat('mat_bin_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.22, metalness: 0.05,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forge_oak;
    if (matByName.mat_bin_wood) matByName.mat_bin_wood.color.set(p.wood);
    if (matByName.mat_bin_wood_dark) matByName.mat_bin_wood_dark.color.set(p.woodDark);
    if (matByName.mat_bin_iron) matByName.mat_bin_iron.color.set(p.iron);
    if (matByName.mat_bin_brass) matByName.mat_bin_brass.color.set(p.brass);
    if (matByName.mat_bin_coal) matByName.mat_bin_coal.color.set(p.coal);
    if (matByName.mat_bin_glass) matByName.mat_bin_glass.color.set(p.glass);
    if (matByName.mat_bin_ember) {
      matByName.mat_bin_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_bin_ember, p.ember, 0.16);
      setNightEmissive(matByName.mat_bin_ember, p.ember, 1.55);
    }
  });

  // --- Primary: Floor Skids & Hollow Recessed Wooden Bin Body ---
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.binD + 0.044 * S, 0.010 * S, 2, smooth);
  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const skid = markNamedPart(makeMesh(`bin_skid_${sideIdx === 0 ? 'r' : 'l'}`, skidGeo, matWoodDark));
    skid.position.set(sx * (L.binW * 0.5 - L.skidW * 0.72), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const crossCleatGeo = makeRoundedBox(L.binW - L.skidW * 1.9, L.skidH * 0.65, 0.068 * S, 0.008 * S, 2, smooth);
  for (const [ci, cz] of [-L.binD * 0.34, L.binD * 0.34].entries()) {
    const cleat = makeMesh(`bin_base_cleat_${ci + 1}`, crossCleatGeo, matWoodDark);
    cleat.position.set(0, L.skidH * 0.68, cz);
    animGroup.add(cleat);
  }
  crossCleatGeo.dispose();

  const baseGeo = makeRecessedPanel(L.binW, L.binH, L.binD, L.wallT, L.cavityD, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('bin_body', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.binH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // --- Secondary: Exterior Plank Slats (Front, Back, Left, Right) ---
  const frontSlatGeo = makeRoundedBox(L.binW - 0.088 * S, L.slatH, L.slatT, 0.006 * S, 2, smooth);
  const sideSlatGeo = makeRoundedBox(L.slatT, L.slatH, L.binD - 0.088 * S, 0.006 * S, 2, smooth);
  const slatRows = [0.20, 0.50, 0.80];

  for (const [rowIdx, frac] of slatRows.entries()) {
    const sy = L.skidH + L.binH * frac;
    const matSlat = rowIdx === 1 ? matWood : matWoodDark;

    for (const [fzIdx, fz] of [-1, 1].entries()) {
      const plank = makeMesh(`bin_plank_${fz > 0 ? 'f' : 'b'}_${rowIdx + 1}`, frontSlatGeo, matSlat);
      plank.position.set(0, sy, fz * (L.binD * 0.5 + L.slatT * 0.38));
      plank.rotation.z = (rand() - 0.5) * 0.022;
      animGroup.add(plank);
    }

    for (const [sxIdx, sx] of [-1, 1].entries()) {
      const sidePlank = makeMesh(`bin_plank_${sx > 0 ? 'l' : 'r'}_${rowIdx + 1}`, sideSlatGeo, matSlat);
      sidePlank.position.set(sx * (L.binW * 0.5 + L.slatT * 0.38), sy, 0);
      sidePlank.rotation.x = (rand() - 0.5) * 0.022;
      animGroup.add(sidePlank);
    }
  }
  frontSlatGeo.dispose();
  sideSlatGeo.dispose();

  // --- Secondary: Forged Iron Corner Posts, Lower Trim Band & Domed Rivets ---
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.binH + 0.012 * S, 0.056 * S, 0.010 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = makeMesh(`bin_corner_post_${tag}`, cornerPostGeo, matIron);
      post.position.set(sx * (L.binW * 0.5 - 0.012 * S), L.skidH + L.binH * 0.5, sz * (L.binD * 0.5 - 0.012 * S));
      animGroup.add(post);

      for (const [ri, rFrac] of [0.18, 0.50, 0.82].entries()) {
        const riv = makeMesh(`bin_corner_rivet_${tag}_${ri + 1}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.binW * 0.5 - 0.010 * S), L.skidH + L.binH * rFrac, sz * (L.binD * 0.5 + 0.018 * S));
        animGroup.add(riv);
      }
    }
  }
  cornerPostGeo.dispose();

  // --- Secondary: Front Stenciled Nameplate Plaque & Decal ---
  const plaqueGeo = makeRoundedBox(0.30 * S, 0.115 * S, 0.022 * S, 0.008 * S, 2, smooth);
  const plaqueMesh = markNamedPart(makeMesh('bin_front_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(0, L.skidH + L.binH * 0.50, L.binD * 0.5 + L.slatT + 0.008 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  for (const sx of [-1, 1]) {
    const pRiv = makeMesh(`bin_plaque_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    pRiv.position.set(sx * 0.128 * S, L.skidH + L.binH * 0.50, L.binD * 0.5 + L.slatT + 0.020 * S);
    animGroup.add(pRiv);
  }

  const matLabelDecal = makeCanvasDecal('mat_bin_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1E15';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F3DFB8';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COAL', w * 0.5, h * 0.54, w - 40);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.14 });
  mountSurfaceDecal('bin_front_stencil', plaqueMesh, matLabelDecal, [0.24 * S, 0.088 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Secondary: Front Iron Hasp Strike Plate ---
  const strikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.036 * S], [0.044 * S, 0.036 * S], [0.034 * S, -0.042 * S], [0, -0.058 * S], [-0.034 * S, -0.042 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const strikePlate = markNamedPart(makeMesh('bin_latch_strike', strikeGeo, matIron));
  strikePlate.position.set(0, L.lidHingeY - 0.048 * S, L.binD * 0.5 + L.slatT + 0.006 * S);
  animGroup.add(strikePlate);
  strikeGeo.dispose();

  const latchStaple = makeMesh('bin_latch_staple', new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 12), matBrass);
  latchStaple.rotation.y = Math.PI / 2;
  latchStaple.position.set(0, L.lidHingeY - 0.056 * S, L.binD * 0.5 + L.slatT + 0.022 * S);
  animGroup.add(latchStaple);

  // --- Secondary: Left-Side (+X) Forged Carry Ring & Mini Forge Lantern ---
  const ringPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.084 * S, 0.084 * S, 0.006 * S, 2, smooth));
  const ringPlateL = makeMesh('bin_handle_plate_l', ringPlateGeo, matIron);
  ringPlateL.position.set(L.binW * 0.5 + L.slatT * 0.85, L.skidH + L.binH * 0.50, -0.09 * S);
  animGroup.add(ringPlateL);
  ringPlateGeo.dispose();

  const handleRingL = makeMesh('bin_carry_ring_l', new THREE.TorusGeometry(0.048 * S, L.rHandle, 8, 16), matIron);
  handleRingL.rotation.y = Math.PI / 2;
  handleRingL.position.set(L.binW * 0.5 + L.slatT + 0.014 * S, L.skidH + L.binH * 0.45, -0.09 * S);
  animGroup.add(handleRingL);

  const lanternX = L.binW * 0.5 + 0.095 * S;
  const lanternZ = 0.13 * S;
  const lanternTopY = L.skidH + L.binH * 0.72;
  makeStrutBetween(
    'bin_lantern_arm',
    [L.binW * 0.5 - 0.010 * S, lanternTopY + 0.020 * S, lanternZ],
    [lanternX, lanternTopY + 0.020 * S, lanternZ],
    0.010 * S, matIron, { embed: 0.014 * S, parent: animGroup }
  );
  makeStrutBetween(
    'bin_lantern_brace',
    [L.binW * 0.5 - 0.010 * S, lanternTopY - 0.050 * S, lanternZ],
    [lanternX - 0.020 * S, lanternTopY + 0.016 * S, lanternZ],
    0.008 * S, matIron, { embed: 0.012 * S, parent: animGroup }
  );

  const lanternCapGeo = makeLatheProfile([
    [0, 0.00], [L.rLantern * 1.15, 0.00], [L.rLantern * 0.78, 0.026 * S], [L.rLantern * 0.35, 0.042 * S], [0, 0.044 * S]
  ], 12);
  const lanternCap = markNamedPart(makeMesh('bin_lantern_cap', lanternCapGeo, matIron));
  lanternCap.position.set(lanternX, lanternTopY - 0.026 * S, lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0.00], [L.rLantern * 0.92, 0.00], [L.rLantern * 1.05, 0.022 * S], [0, 0.024 * S]
  ], 12);
  const lanternBase = makeMesh('bin_lantern_base', lanternBaseGeo, matIron);
  lanternBase.position.set(lanternX, lanternTopY - 0.132 * S, lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.78, L.rLantern * 0.72, 0.088 * S, 12);
  const lanternGlass = makeMesh('bin_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternTopY - 0.068 * S, lanternZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
  const lanternCore = makeMesh('bin_lantern_core', lanternCoreGeo, matEmber, false);
  lanternCore.position.set(lanternX, lanternTopY - 0.070 * S, lanternZ);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  // --- Structure Knob 1: Interior Coal Pile & Glowing Embers ---
  if (hasCoalPile) {
    const moundGeo = makeSmoothBlob(L.binW * 0.32, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.2, scaleX: 1.24, scaleY: 0.42, scaleZ: 0.72, seed: 19
    });
    const coalMound = markNamedPart(makeMesh('bin_coal_mound', moundGeo, matCoal));
    coalMound.position.set(0, L.skidH + L.binH * 0.56, 0);
    animGroup.add(coalMound);
    moundGeo.dispose();

    const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.052 * S, 0)));
    const chunkCoords = [
      [-0.22, 0.02, 0.08, 1.05], [-0.11, 0.05, -0.07, 1.15], [0.02, 0.06, 0.06, 1.10],
      [0.14, 0.04, -0.05, 1.00], [0.23, 0.01, 0.07, 0.92], [-0.16, 0.04, -0.11, 0.88],
      [0.08, 0.05, 0.11, 0.95], [-0.04, 0.07, -0.02, 1.08], [0.19, 0.02, -0.10, 0.85]
    ];
    for (const [ci, [cx, cy, cz, cScale]] of chunkCoords.entries()) {
      const scaledX = cx * (L.binW / 0.94);
      const chunk = makeMesh(`bin_coal_chunk_${ci + 1}`, chunkGeo, matCoal);
      chunk.position.set(scaledX, L.skidH + L.binH * 0.68 + cy * S, cz * S);
      chunk.scale.set(cScale, cScale * 0.76, cScale * 0.92);
      chunk.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
      animGroup.add(chunk);
    }
    chunkGeo.dispose();

    const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
    const emberSpots = [
      [-0.08, 0.055, 0.04],
      [0.09, 0.050, -0.03],
      [0.00, 0.068, 0.02]
    ];
    for (const [ei, [ex, ey, ez]] of emberSpots.entries()) {
      const emb = makeMesh(`bin_coal_ember_${ei + 1}`, emberGeo, matEmber, false);
      emb.position.set(ex * (L.binW / 0.94), L.skidH + L.binH * 0.69 + ey * S, ez * S);
      emb.rotation.set(0.4 * ei, 0.9 * ei, 0.3 * ei);
      animGroup.add(emb);
    }
    emberGeo.dispose();
  }

  // --- Structure Knob 2: Right-Side (-X) Mounted Coal Shovel ---
  if (hasSideShovel) {
    const shovelX = -(L.binW * 0.5 + 0.048 * S);
    const shovelBaseY = L.skidH + 0.065 * S;

    const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.024 * S, 0.030 * S, 0.006 * S, 2, smooth));
    for (const [hi, hz] of [-0.08 * S, 0.08 * S].entries()) {
      const hook = makeMesh(`bin_shovel_bracket_${hi + 1}`, hookGeo, matIron);
      hook.position.set(-(L.binW * 0.5 + 0.022 * S), L.skidH + L.binH * 0.62, hz);
      animGroup.add(hook);
    }
    hookGeo.dispose();

    const scoopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.165 * S, 0.148 * S, 0.008 * S, 2, smooth));
    const scoopMesh = markNamedPart(makeMesh('bin_shovel_scoop', scoopGeo, matIron));
    scoopMesh.position.set(shovelX, shovelBaseY + 0.082 * S, 0);
    animGroup.add(scoopMesh);
    scoopGeo.dispose();

    const scoopLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.150 * S, 0.016 * S, 0.005 * S, 2, smooth));
    for (const sz of [-1, 1]) {
      const lip = makeMesh(`bin_shovel_lip_${sz > 0 ? 'f' : 'b'}`, scoopLipGeo, matIron);
      lip.position.set(shovelX - 0.008 * S, shovelBaseY + 0.088 * S, sz * 0.068 * S);
      animGroup.add(lip);
    }
    scoopLipGeo.dispose();

    const shaftLen = 0.25 * S;
    const shaftGeo = makeLatheProfile([
      [0, 0], [0.017 * S, 0], [0.016 * S, shaftLen * 0.15], [0.014 * S, shaftLen], [0, shaftLen]
    ], 10);
    const shaftMesh = makeMesh('bin_shovel_shaft', shaftGeo, matWoodDark);
    shaftMesh.position.set(shovelX, shovelBaseY + 0.155 * S, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.019 * S, 0.042 * S], [0, 0.042 * S]
    ], 10);
    const ferruleMesh = makeMesh('bin_shovel_ferrule', ferruleGeo, matBrass);
    ferruleMesh.position.set(shovelX, shovelBaseY + 0.148 * S, 0);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const gripBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, smooth));
    const gripBar = makeMesh('bin_shovel_grip', gripBarGeo, matIron);
    gripBar.position.set(shovelX, shovelBaseY + 0.155 * S + shaftLen + 0.008 * S, 0);
    animGroup.add(gripBar);
    gripBarGeo.dispose();
  }

  // --- Articulated Hinged Lid (lid_pivot -> lid_open_offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.014 * S, 2, smooth);
  const lidMesh = markNamedPart(makeMesh('bin_lid_panel', lidGeo, matWood));
  lidMesh.position.set(0, L.lidThick * 0.5, L.lidD * 0.5 - L.lidOverhang * 0.35);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidPlankGeo = makeRoundedBox(L.lidW - 0.048 * S, 0.014 * S, (L.lidD - 0.072 * S) * 0.30, 0.005 * S, 2, smooth);
  for (const [lpi, lpFrac] of [0.22, 0.52, 0.82].entries()) {
    const lPlank = makeMesh(`bin_lid_plank_${lpi + 1}`, lidPlankGeo, lpi === 1 ? matWoodDark : matWood);
    lPlank.position.set(0, L.lidThick + 0.004 * S, L.lidD * lpFrac - L.lidOverhang * 0.35);
    lidOffset.add(lPlank);
  }
  lidPlankGeo.dispose();

  // Rear iron strap hinges + knuckles right on hinge axis
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, L.lidD * 0.74, 0.006 * S, 2, smooth));
  const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.088 * S, 10);
  for (const [hi, hx] of [-L.binW * 0.30, L.binW * 0.30].entries()) {
    const tag = hi === 0 ? 'r' : 'l';
    const strap = makeMesh(`bin_lid_strap_${tag}`, strapGeo, matIron);
    strap.position.set(hx, L.lidThick + 0.010 * S, L.lidD * 0.36);
    lidOffset.add(strap);

    const knuckle = makeMesh(`bin_hinge_knuckle_${tag}`, knuckleGeo, matIron);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(hx, 0, 0);
    lidPivot.add(knuckle);

    for (const [ri, rz] of [0.18, 0.48, 0.72].entries()) {
      const sRiv = makeMesh(`bin_strap_rivet_${tag}_${ri + 1}`, rivetGeo, matBrass);
      sRiv.position.set(hx, L.lidThick + 0.020 * S, L.lidD * rz);
      lidOffset.add(sRiv);
    }
  }
  strapGeo.dispose();
  knuckleGeo.dispose();
  rivetGeo.dispose();

  // Front lid pull handle & hinged hasp tab
  const handlePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.024 * S, 0.006 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    const hPost = makeMesh(`bin_lid_handle_post_${sx > 0 ? 'l' : 'r'}`, handlePostGeo, matIron);
    hPost.position.set(sx * 0.095 * S, L.lidThick + 0.018 * S, L.lidD - L.lidOverhang * 0.95);
    lidOffset.add(hPost);
  }
  handlePostGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.024 * S, 0.024 * S, 0.008 * S, 2, smooth));
  const handleBar = markNamedPart(makeMesh('bin_lid_handle', handleBarGeo, matBrass));
  handleBar.position.set(0, L.lidThick + 0.040 * S, L.lidD - L.lidOverhang * 0.95);
  lidOffset.add(handleBar);
  handleBarGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.072 * S, 0.018 * S, 0.006 * S, 2, smooth));
  const haspMesh = makeMesh('bin_lid_hasp', haspGeo, matBrass);
  haspMesh.position.set(0, -0.012 * S, L.lidD - L.lidOverhang * 0.25);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.skidH + L.binH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.018 * S, L.lidD * 0.5 - L.lidOverhang * 0.35], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, 0, L.binD * 0.5 + 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(baseMesh, {
    name: 'col_bin_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_bin_lid',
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