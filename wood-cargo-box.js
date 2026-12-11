// Asset: wood_cargo_box | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized wooden freight crate with hollow cavity, hinged battened lid, iron corner braces, rope handles, and stencil decals

export const meta = {
  id: 'wood_cargo_box',
  name: 'Wood Cargo Box',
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
  affordances: ['placeable_floor', 'openable_container', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['cargo', 'crate', 'wood', 'box', 'storage', 'supply', 'logistics', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow cargo cavity for stored supplies, loot, or tools',
    slot_1: 'Left interior cargo bay slot for small pickups or canisters',
    slot_2: 'Right interior cargo bay slot for small pickups or parcels',
    top_stack: 'Top center of closed lid for stacking smaller crates, lanterns, or parcels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_freight',
      options: ['pine_freight', 'aged_teak', 'military_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.00,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasCargoContents: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pine Freight Crate',
      values: { colorway: 'pine_freight', accentColor: '', boxWidth: 1.00, hasCargoContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Box',
      values: { colorway: 'aged_teak', accentColor: '', boxWidth: 0.75, hasCargoContents: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Supply Crate',
      values: { colorway: 'military_olive', accentColor: '', boxWidth: 1.25, hasCargoContents: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Cargo',
      values: { colorway: 'military_olive', accentColor: '#00E5FF', boxWidth: 1.05, hasCargoContents: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Empty Crate',
      values: { colorway: 'aged_teak', accentColor: '#FF9E2C', boxWidth: 1.15, hasCargoContents: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_pallet_stack',
    'iron_bound_barrel',
    'hand_truck_dolly',
    'shipping_manifest_clipboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_freight', 'aged_teak', 'military_olive'], 'pine_freight');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.75, 1.25, 1.00);
  const hasCargoContents = options.hasCargoContents !== undefined ? Boolean(options.hasCargoContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasCargoContents, openAmount, nightMode, scale: scaleVal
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
    pine_freight:   { wood: '#B07B4B', frame: '#855732', iron: '#3A414A', brass: '#D4A24C', rope: '#C8AE82', cloth: '#D9C8A9', seal: '#FF9E2C', ink: '#3B2818' },
    aged_teak:      { wood: '#7E5030', frame: '#5B371F', iron: '#313740', brass: '#C79242', rope: '#B89B6E', cloth: '#9E4B3A', seal: '#FF3B6B', ink: '#26180F' },
    military_olive: { wood: '#5E6B47', frame: '#444F34', iron: '#2D333B', brass: '#C9A44B', rope: '#A69878', cloth: '#7A7158', seal: '#00E5FF', ink: '#E6D8A8' }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_freight;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.58 * S;
  const baseD = 0.72 * S;
  const skidH = 0.056 * S;
  const wallT = 0.055 * S;
  const cavityDepth = baseH * 0.78;
  const cavityFloorY = skidH + baseH - cavityDepth;
  const lidH = 0.072 * S;
  const lidW = baseW + 0.036 * S;
  const lidD = baseD + 0.036 * S;
  const battenH = 0.026 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2.2;
  const innerD = baseD - wallT * 2.2;
  const rRivet = 0.011 * S;
  const rRope = 0.014 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, cavityDepth, cavityFloorY,
    lidH, lidW, lidD, battenH, lidHingeY, lidHingeZ, innerW, innerD, rRivet, rRope
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const matWoodMain = makeMat('mat_cargo_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodFrame = makeMat('mat_cargo_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.73, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_cargo_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_cargo_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_cargo_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
  });
  const matCargoWrap = makeMat('mat_cargo_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matSeal = makeMat('mat_cargo_seal', 'emissive_core', {
    color: sealHex, roughness: 0.14, metalness: 0.16,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.16,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_freight;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_cargo_wood) matByName.mat_cargo_wood.color.set(p.wood);
    if (matByName.mat_cargo_frame) matByName.mat_cargo_frame.color.set(p.frame);
    if (matByName.mat_cargo_iron) matByName.mat_cargo_iron.color.set(p.iron);
    if (matByName.mat_cargo_brass) matByName.mat_cargo_brass.color.set(p.brass);
    if (matByName.mat_cargo_rope) matByName.mat_cargo_rope.color.set(p.rope);
    if (matByName.mat_cargo_cloth) matByName.mat_cargo_cloth.color.set(p.cloth);
    if (matByName.mat_cargo_seal) {
      matByName.mat_cargo_seal.color.set(sHex);
      setDayEmissive(matByName.mat_cargo_seal, sHex, 0.16);
      setNightEmissive(matByName.mat_cargo_seal, sHex, 1.35);
    }
  });

  // 1. Pallet Skid Runners (3 longitudinal feet on y = 0)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.skidH + 0.012 * S, L.baseD + 0.016 * S, 0.012 * S, 2, smooth));
  for (const [idx, sx] of [[-1, -L.baseW * 0.39], [0, 0], [1, L.baseW * 0.39]]) {
    const skid = makeMesh(`cargo_skid_${idx + 1}`, skidGeo, matWoodFrame);
    skid.position.set(sx, (L.skidH + 0.012 * S) * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Hollow Recessed Crate Body (upAxis: '+y' true cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('cargo_box_body', baseGeo, matWoodMain));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 3. Stepped Frame Rails & Corner Battens (zero coplanar overlap)
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.008 * S, 0.068 * S, 0.012 * S, 2, smooth));
  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.09 * S, 0.064 * S, 0.026 * S, 0.008 * S, 2, smooth));
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.064 * S, L.baseD - 0.09 * S, 0.008 * S, 2, smooth));
  const ironCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.088 * S, 0.082 * S, 0.010 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.baseW * 0.5 - 0.020 * S);
      const pz = sz * (L.baseD * 0.5 - 0.020 * S);

      const post = makeMesh(`cargo_post_${sideTag}`, cornerPostGeo, matWoodFrame);
      post.position.set(px, L.skidH + L.baseH * 0.5, pz);
      animGroup.add(post);

      for (const [ti, ty] of [[0, L.skidH + 0.044 * S], [1, L.skidH + L.baseH - 0.044 * S]]) {
        const bracket = makeMesh(`cargo_bracket_${sideTag}_${ti}`, ironCornerGeo, matIron);
        bracket.position.set(px, ty, pz);
        animGroup.add(bracket);

        const rFront = makeMesh(`cargo_rivet_z_${sideTag}_${ti}`, rivetGeo, matBrass);
        rFront.position.set(px - sx * 0.010 * S, ty, pz + sz * 0.041 * S);
        animGroup.add(rFront);

        const rSide = makeMesh(`cargo_rivet_x_${sideTag}_${ti}`, rivetGeo, matBrass);
        rSide.position.set(px + sx * 0.041 * S, ty, pz - sz * 0.010 * S);
        animGroup.add(rSide);
      }
    }

    // Side horizontal rails (+X / -X)
    for (const [ri, ry] of [[0, L.skidH + 0.044 * S], [1, L.skidH + L.baseH - 0.044 * S]]) {
      const sRail = makeMesh(`cargo_side_rail_${sx > 0 ? 'l' : 'r'}_${ri}`, sideRailGeo, matWoodFrame);
      sRail.position.set(sx * (L.baseW * 0.5 + 0.008 * S), ry, 0);
      animGroup.add(sRail);
    }

    // Side diagonal timber cross-brace
    const diagX = sx * (L.baseW * 0.5 + 0.004 * S);
    const diagY0 = L.skidH + 0.072 * S;
    const diagY1 = L.skidH + L.baseH - 0.072 * S;
    const diagZ = L.baseD * 0.5 - 0.068 * S;
    makeStrutBetween(
      `cargo_side_brace_${sx > 0 ? 'l' : 'r'}`,
      [diagX, diagY0, -diagZ],
      [diagX, diagY1, diagZ],
      0.022 * S, matWoodFrame, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    // Side forged D-ring mounts + sculpted hemp rope loop handle
    const handleX = sx * (L.baseW * 0.5 + 0.016 * S);
    const handleY = L.skidH + L.baseH * 0.54;
    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, 0.16 * S, 0.006 * S, 1, 2.5));
    const mountPlate = markNamedPart(makeMesh(`cargo_handle_plate_${sx > 0 ? 'l' : 'r'}`, mountPlateGeo, matIron));
    mountPlate.position.set(handleX, handleY, 0);
    animGroup.add(mountPlate);
    mountPlateGeo.dispose();

    const ropePts = [
      [handleX, handleY, -0.055 * S],
      [handleX + sx * 0.042 * S, handleY - 0.048 * S, -0.042 * S],
      [handleX + sx * 0.052 * S, handleY - 0.072 * S, 0],
      [handleX + sx * 0.042 * S, handleY - 0.048 * S, 0.042 * S],
      [handleX, handleY, 0.055 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 14, 8, { capEnds: true });
    const ropeMesh = markNamedPart(makeMesh(`cargo_rope_handle_${sx > 0 ? 'l' : 'r'}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }

  // Front & Back horizontal rails (+Z / -Z)
  for (const sz of [-1, 1]) {
    for (const [ri, ry] of [[0, L.skidH + 0.044 * S], [1, L.skidH + L.baseH - 0.044 * S]]) {
      const fbRail = makeMesh(`cargo_fb_rail_${sz > 0 ? 'f' : 'b'}_${ri}`, fbRailGeo, matWoodFrame);
      fbRail.position.set(0, ry, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(fbRail);
    }
  }

  // Back-3/4 visual richness: X-cross diagonal timber braces on rear face (-Z)
  const backZ = -L.baseD * 0.5 - 0.004 * S;
  const backX = L.baseW * 0.5 - 0.068 * S;
  const backY0 = L.skidH + 0.072 * S;
  const backY1 = L.skidH + L.baseH - 0.072 * S;
  makeStrutBetween('cargo_back_brace_a', [-backX, backY0, backZ], [backX, backY1, backZ], 0.020 * S, matWoodFrame, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
  makeStrutBetween('cargo_back_brace_b', [backX, backY0, backZ - 0.007 * S], [-backX, backY1, backZ - 0.007 * S], 0.020 * S, matWoodFrame, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });

  cornerPostGeo.dispose(); fbRailGeo.dispose(); sideRailGeo.dispose(); ironCornerGeo.dispose();

  // 4. Front Lock Escutcheon, Brass Padlock & Localized Beacon Seal (+Z)
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.065 * S, 0.050 * S], [0.065 * S, 0.050 * S], [0.052 * S, -0.058 * S], [0, -0.078 * S], [-0.052 * S, -0.058 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('cargo_lock_plate', escutcheonGeo, matIron));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(lockPlate);
  escutcheonGeo.dispose();

  const padlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.064 * S, 0.028 * S, 0.009 * S, 2, 2.5));
  const padlock = markNamedPart(makeMesh('cargo_padlock_body', padlockGeo, matBrass));
  padlock.position.set(0, L.lidHingeY - 0.088 * S, L.baseD * 0.5 + 0.036 * S);
  animGroup.add(padlock);
  padlockGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 8, 12, Math.PI);
  const shackle = makeMesh('cargo_padlock_shackle', shackleGeo, matIron);
  shackle.position.set(0, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.036 * S);
  animGroup.add(shackle);
  shackleGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const sealGem = markNamedPart(makeMesh('cargo_transit_seal', sealGeo, matSeal, false));
  sealGem.position.set(0, L.lidHingeY - 0.088 * S, L.baseD * 0.5 + 0.051 * S);
  animGroup.add(sealGem);
  sealGeo.dispose();

  // 5. Front Shipping Stencil Decal (unobstructed center plank panel)
  const matFrontStencil = makeCanvasDecal('mat_cargo_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CARGO #04', w * 0.5, h * 0.36, w - 56);
    ctx2d.fillRect(36, h * 0.56, w - 72, 6);
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('HANDLE WITH CARE', w * 0.5, h * 0.74, w - 56);
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('cargo_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.56, L.baseH * 0.44], {
    face: '+z',
    offsetUV: [0, -0.045 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Optional Interior Cargo Supplies (strictly below lidHingeY - 0.018*S)
  if (hasCargoContents) {
    const linerGeo = makeRoundedBox(L.innerW * 0.96, 0.026 * S, L.innerD * 0.96, 0.008 * S, 1, 2.3);
    const liner = markNamedPart(makeMesh('cargo_interior_liner', linerGeo, matCargoWrap));
    liner.position.set(0, L.cavityFloorY + 0.013 * S, 0);
    animGroup.add(liner);
    linerGeo.dispose();

    const parcelW = L.innerW * 0.44;
    const parcelH = 0.16 * S;
    const parcelD = L.innerD * 0.56;
    const parcelGeo = bakeConvexEdgeHighlight(makeRoundedBox(parcelW, parcelH, parcelD, 0.018 * S, 2, 2.3));
    const parcel = markNamedPart(makeMesh('cargo_supply_parcel', parcelGeo, matCargoWrap));
    parcel.position.set(-L.innerW * 0.21, L.cavityFloorY + 0.024 * S + parcelH * 0.5, -0.03 * S);
    parcel.rotation.y = (rand() - 0.5) * 0.12;
    animGroup.add(parcel);
    parcelGeo.dispose();

    const strapGeo = makeRoundedBox(parcelW + 0.012 * S, parcelH + 0.012 * S, 0.032 * S, 0.005 * S, 1, 2.5);
    const strap = makeMesh('cargo_parcel_strap', strapGeo, matRope);
    strap.position.copy(parcel.position);
    strap.rotation.copy(parcel.rotation);
    animGroup.add(strap);
    strapGeo.dispose();

    // Sealed cylindrical supply canister (watertight lathe profile)
    const rCan = Math.min(L.innerW * 0.14, 0.088 * S);
    const canH = 0.24 * S;
    const canGeo = makeLatheProfile([
      [0, 0], [rCan * 0.92, 0], [rCan, 0.02 * S], [rCan, canH - 0.02 * S],
      [rCan * 0.88, canH], [rCan * 0.52, canH + 0.018 * S], [0, canH + 0.018 * S]
    ], 14, null, 40);
    const canMesh = markNamedPart(makeMesh('cargo_supply_canister', canGeo, matIron));
    canMesh.position.set(L.innerW * 0.24, L.cavityFloorY + 0.024 * S, 0.04 * S);
    animGroup.add(canMesh);
    canGeo.dispose();

    const canBandGeo = new THREE.TorusGeometry(rCan + 0.003 * S, 0.009 * S, 8, 16);
    const canBand = makeMesh('cargo_canister_ring', canBandGeo, matBrass);
    canBand.rotation.x = Math.PI / 2;
    canBand.position.set(L.innerW * 0.24, L.cavityFloorY + 0.024 * S + canH * 0.55, 0.04 * S);
    animGroup.add(canBand);
    canBandGeo.dispose();

    // Small wooden supply block stacked beside canister
    const blockH = 0.11 * S;
    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.28, blockH, L.innerD * 0.30, 0.012 * S, 2, 2.4));
    const block = makeMesh('cargo_supply_subbox', blockGeo, matWoodFrame);
    block.position.set(L.innerW * 0.20, L.cavityFloorY + 0.024 * S + blockH * 0.5, -L.innerD * 0.24);
    block.rotation.y = 0.16;
    animGroup.add(block);
    blockGeo.dispose();
  }

  // 7. Articulated Hinged Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.014 * S, 2, smooth));
  const lidMesh = markNamedPart(makeMesh('cargo_lid_slab', lidSlabGeo, matWoodMain));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidSlabGeo.dispose();

  // Top-down visual richness: 3 stepped timber battens + corner iron caps
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.battenH, L.lidD - 0.03 * S, 0.008 * S, 2, smooth));
  for (const [bi, bx] of [[0, -L.lidW * 0.38], [1, 0], [2, L.lidW * 0.38]]) {
    const batten = makeMesh(`cargo_lid_batten_${bi}`, battenGeo, matWoodFrame);
    batten.position.set(bx, L.lidH + L.battenH * 0.5 - 0.004 * S, L.baseD * 0.5);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  // Twin forged iron strap hinges at rear rim (-Z -> +Y)
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.18 * S, 0.005 * S, 1, 2.5));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.084 * S, 10);
  for (const [hi, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const strap = makeMesh(`cargo_hinge_strap_${hi}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidH + 0.008 * S, 0.08 * S);
    lidOffset.add(strap);

    const barrel = makeMesh(`cargo_hinge_barrel_${hi}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(hx, 0, -0.016 * S);
    lidOffset.add(barrel);

    const hRivet = makeMesh(`cargo_hinge_rivet_${hi}`, rivetGeo, matBrass);
    hRivet.position.set(hx, L.lidH + 0.018 * S, 0.12 * S);
    lidOffset.add(hRivet);
  }
  hingeStrapGeo.dispose(); hingeBarrelGeo.dispose();

  // Lid corner iron protectors + front latch hasp
  const lidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, L.lidH + 0.012 * S, 0.084 * S, 0.010 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`cargo_lid_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCapGeo, matIron);
      cap.position.set(sx * (L.lidW * 0.5 - 0.032 * S), L.lidH * 0.5, L.baseD * 0.5 + sz * (L.lidD * 0.5 - 0.032 * S));
      lidOffset.add(cap);
    }
  }
  lidCapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, 0.022 * S, 0.007 * S, 1, 2.6));
  const hasp = markNamedPart(makeMesh('cargo_lid_hasp', haspGeo, matIron));
  hasp.position.set(0, 0.006 * S, L.baseD + 0.022 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();
  rivetGeo.dispose();

  // Top-down stencil decal on lid slab
  const matTopStencil = makeCanvasDecal('mat_cargo_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THIS SIDE UP', w * 0.5, h * 0.5, w - 44);
  }, { width: 384, height: 128, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('cargo_top_stencil', lidMesh, matTopStencil, [L.lidW * 0.34, L.lidD * 0.22], {
    face: '+y',
    offsetUV: [L.lidW * 0.19, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.cavityFloorY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.24, L.cavityFloorY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.battenH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cargo_box_body',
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