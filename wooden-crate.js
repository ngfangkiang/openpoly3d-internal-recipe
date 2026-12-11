// Asset: wooden_crate | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Reinforced stylized wooden cargo crate with hollow recessed interior, hinged lid, forged corner hardware, and toggleable supply cargo.
// Rig: hinge_mechanism (lid_pivot) | Alignment: bottom-only | 4-View Polish

export const meta = {
  id: 'wooden_crate',
  name: 'Reinforced Wooden Crate',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'destructible_cover', 'customizable_colorway'],
  sceneTags: ['dungeon', 'crate', 'wooden', 'cargo', 'storage', 'prop', 'supply'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate cavity for loot pickups, potions, or quest items',
    top_stack: 'Top center of the hinged lid for stacking smaller crates, lanterns, or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'weathered_pine', 'ironbound_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateSize: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.20,
      step: 0.06
    },
    braceStyle: {
      type: 'select',
      group: 'structure',
      default: 'diagonal_x',
      options: ['diagonal_x', 'single_diag', 'minimal']
    },
    hasInteriorCargo: {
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
      label: 'Warm Oak Supply Crate',
      values: { colorway: 'warm_oak', accentColor: '', crateSize: 0.96, braceStyle: 'diagonal_x', hasInteriorCargo: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Pine Box',
      values: { colorway: 'weathered_pine', accentColor: '', crateSize: 0.72, braceStyle: 'minimal', hasInteriorCargo: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Ironbound Cargo Crate',
      values: { colorway: 'ironbound_cedar', accentColor: '', crateSize: 1.20, braceStyle: 'diagonal_x', hasInteriorCargo: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Supply Crate (Night)',
      values: { colorway: 'ironbound_cedar', accentColor: '#00E5FF', crateSize: 1.02, braceStyle: 'single_diag', hasInteriorCargo: true, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Braced Empty Cedar Crate',
      values: { colorway: 'weathered_pine', accentColor: '#FF9E2C', crateSize: 0.84, braceStyle: 'single_diag', hasInteriorCargo: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_supply_barrel',
    'iron_crowbar_tool',
    'dungeon_supply_pallet',
    'brass_cargo_lantern'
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
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'weathered_pine', 'ironbound_cedar'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateSize = clamp(options.crateSize, 0.72, 1.20, 0.96);
  const braceStyle = pick(options.braceStyle, ['diagonal_x', 'single_diag', 'minimal'], 'diagonal_x');
  const hasInteriorCargo = options.hasInteriorCargo !== undefined ? Boolean(options.hasInteriorCargo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, crateSize, braceStyle, hasInteriorCargo, openAmount, nightMode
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
    warm_oak:        { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cloth: '#C7A97B', seal: '#FF9E2C' },
    weathered_pine:  { wood: '#B38B59', woodDark: '#7C5D39', iron: '#4B535E', brass: '#C49A52', cloth: '#D5C3A1', seal: '#3FB950' },
    ironbound_cedar: { wood: '#7D4B2D', woodDark: '#52301C', iron: '#2E343D', brass: '#D9A74A', cloth: '#9E8568', seal: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = crateSize;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const skidH = 0.056 * S;
  const boxW = 0.92 * S;
  const boxH = 0.74 * S;
  const boxD = 0.92 * S;
  const wallT = 0.068 * S;
  const cavityD = boxH * 0.80;
  const cavityFloorY = skidH + boxH - cavityD;
  const lidH = 0.088 * S;
  const lidHingeY = skidH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const postW = 0.092 * S;
  const postOut = 0.022 * S;
  const innerSpan = boxW - postW * 2 - 0.012 * S;

  const L = strictLayout({
    S, smooth, skidH, boxW, boxH, boxD, wallT, cavityD, cavityFloorY,
    lidH, lidHingeY, lidHingeZ, postW, postOut, innerSpan
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_crate_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_crate_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_crate_leather', 'secondary_trim', {
    color: '#5A3A22', roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_crate_vial_glass', 'glass_clear', {
    color: '#D6F2FF', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matSealGem = makeMat('mat_crate_seal_gem', 'emissive_core', {
    color: sealHex, roughness: 0.12, metalness: 0.15,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.20,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_wood_dark) matByName.mat_crate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_cloth) matByName.mat_crate_cloth.color.set(p.cloth);
    if (matByName.mat_crate_seal_gem) {
      matByName.mat_crate_seal_gem.color.set(sHex);
      setDayEmissive(matByName.mat_crate_seal_gem, sHex, 0.20);
      setNightEmissive(matByName.mat_crate_seal_gem, sHex, 1.35);
    }
  });

  // 1. Bottom Timber Skid Runners + Iron Skid Shoes
  const skidGeo = makeRoundedBox(0.13 * S, L.skidH, L.boxD * 0.94, 0.012 * S, 2, L.smooth);
  const skidShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.142 * S, L.skidH * 0.65, 0.08 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const skidX = sx * (L.boxW * 0.5 - 0.11 * S);
    const skid = markNamedPart(makeMesh(`crate_skid_${sideTag}`, skidGeo, matWoodDark));
    skid.position.set(skidX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`crate_skid_shoe_${sideTag}_${sz > 0 ? 'f' : 'b'}`, skidShoeGeo, matIron);
      shoe.position.set(skidX, L.skidH * 0.34, sz * (L.boxD * 0.47 - 0.03 * S));
      animGroup.add(shoe);
    }
  }
  skidGeo.dispose();
  skidShoeGeo.dispose();

  // 2. Hollow Recessed Crate Base Body
  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.cavityD, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 3. Four Vertical Corner Posts, Forged Iron L-Brackets & Chunky Rivets
  const postGeo = makeRoundedBox(L.postW, L.boxH + 0.006 * S, L.postW, 0.012 * S, 2, L.smooth);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.105 * S, L.postW + 0.022 * S, 0.010 * S, 1, 3.0));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.boxW * 0.5 - L.postW * 0.5 + L.postOut);
      const pz = sz * (L.boxD * 0.5 - L.postW * 0.5 + L.postOut);

      const post = makeMesh(`crate_corner_post_${tag}`, postGeo, matWoodDark);
      post.position.set(px, L.skidH + L.boxH * 0.5, pz);
      animGroup.add(post);

      for (const [bTag, by] of [['bot', L.skidH + 0.056 * S], ['top', L.skidH + L.boxH - 0.056 * S]]) {
        const bracket = makeMesh(`crate_bracket_${tag}_${bTag}`, bracketGeo, matIron);
        bracket.position.set(px, by, pz);
        animGroup.add(bracket);

        const rivZ = makeMesh(`crate_rivet_z_${tag}_${bTag}`, rivetGeo, matBrass);
        rivZ.position.set(px, by, pz + sz * (L.postW * 0.5 + 0.011 * S));
        animGroup.add(rivZ);

        const rivX = makeMesh(`crate_rivet_x_${tag}_${bTag}`, rivetGeo, matBrass);
        rivX.position.set(px + sx * (L.postW * 0.5 + 0.011 * S), by, pz);
        animGroup.add(rivX);
      }
    }
  }
  postGeo.dispose();
  bracketGeo.dispose();

  // 4. Four-Face Perimeter Rails, Plank Slats & Structural Bracing (braceStyle knob)
  const railH = 0.082 * S;
  const railThick = 0.028 * S;
  const railGeo = makeRoundedBox(L.innerSpan + 0.028 * S, railH, railThick, 0.008 * S, 1, L.smooth);
  const slatThick = 0.014 * S;
  const slatH = (L.boxH - railH * 2 - 0.036 * S) / 3;
  const slatGeo = makeRoundedBox(L.innerSpan + 0.016 * S, slatH - 0.008 * S, slatThick, 0.005 * S, 1, L.smooth);

  const diagSpanW = L.innerSpan - 0.016 * S;
  const diagSpanH = L.boxH - railH * 2 - 0.012 * S;
  const diagLen = Math.hypot(diagSpanW, diagSpanH) - 0.02 * S;
  const diagAng = Math.atan2(diagSpanH, diagSpanW);
  const diagPrimaryGeo = makeRoundedBox(diagLen, 0.072 * S, 0.024 * S, 0.007 * S, 1, L.smooth);
  const diagSecondGeo = makeRoundedBox(diagLen, 0.068 * S, 0.016 * S, 0.006 * S, 1, L.smooth);
  const tiePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.052 * S, 0], [0, 0.052 * S], [0.052 * S, 0], [0, -0.052 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));

  const faceConfigs = [
    { name: 'front', rotY: 0, dist: L.boxD * 0.5 },
    { name: 'back', rotY: Math.PI, dist: L.boxD * 0.5 },
    { name: 'left', rotY: Math.PI * 0.5, dist: L.boxW * 0.5 },
    { name: 'right', rotY: -Math.PI * 0.5, dist: L.boxW * 0.5 }
  ];

  for (const fc of faceConfigs) {
    const faceGrp = new THREE.Group();
    faceGrp.name = `crate_face_${fc.name}`;
    faceGrp.rotation.y = fc.rotY;
    animGroup.add(faceGrp);

    for (const [rTag, ry] of [['bot', L.skidH + railH * 0.5 + 0.008 * S], ['top', L.skidH + L.boxH - railH * 0.5 - 0.008 * S]]) {
      const rail = makeMesh(`crate_rail_${fc.name}_${rTag}`, railGeo, matWoodDark);
      rail.position.set(0, ry, fc.dist + railThick * 0.38);
      faceGrp.add(rail);
    }

    for (let si = 0; si < 3; si++) {
      const sy = L.skidH + railH + 0.018 * S + slatH * (si + 0.5);
      const slat = makeMesh(`crate_slat_${fc.name}_${si + 1}`, slatGeo, si === 1 ? matWood : matWoodDark);
      slat.position.set(0, sy, fc.dist + slatThick * 0.35);
      slat.rotation.z = (rand() - 0.5) * 0.022;
      faceGrp.add(slat);
    }

    const midY = L.skidH + L.boxH * 0.5;
    if (braceStyle === 'single_diag' || braceStyle === 'diagonal_x') {
      const diagA = makeMesh(`crate_brace_a_${fc.name}`, diagPrimaryGeo, matWoodDark);
      diagA.position.set(0, midY, fc.dist + 0.019 * S);
      diagA.rotation.z = diagAng;
      faceGrp.add(diagA);
    }
    if (braceStyle === 'diagonal_x') {
      const diagB = makeMesh(`crate_brace_b_${fc.name}`, diagSecondGeo, matWood);
      diagB.position.set(0, midY, fc.dist + 0.011 * S);
      diagB.rotation.z = -diagAng;
      faceGrp.add(diagB);

      const tiePlate = makeMesh(`crate_tie_plate_${fc.name}`, tiePlateGeo, matIron);
      tiePlate.position.set(0, midY, fc.dist + 0.032 * S);
      faceGrp.add(tiePlate);

      const tieRivet = makeMesh(`crate_tie_rivet_${fc.name}`, rivetGeo, matBrass);
      tieRivet.position.set(0, midY, fc.dist + 0.044 * S);
      faceGrp.add(tieRivet);
    }
  }
  railGeo.dispose();
  slatGeo.dispose();
  diagPrimaryGeo.dispose();
  diagSecondGeo.dispose();
  tiePlateGeo.dispose();

  // 5. Side Forged Pull-Handles (+X and -X)
  const rRing = 0.052 * S;
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.095 * S, 0.006 * S, 1, 2.8));
  const handleRingGeo = new THREE.TorusGeometry(rRing, 0.011 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const hMount = markNamedPart(makeMesh(`crate_handle_mount_${sTag}`, handleMountGeo, matIron));
    hMount.position.set(sx * (L.boxW * 0.5 + 0.022 * S), L.skidH + L.boxH * 0.72, 0);
    animGroup.add(hMount);

    const hRing = makeMesh(`crate_handle_ring_${sTag}`, handleRingGeo, matBrass);
    hRing.rotation.y = Math.PI * 0.5;
    hRing.position.set(sx * (L.boxW * 0.5 + 0.036 * S), L.skidH + L.boxH * 0.72 - rRing * 0.65, 0);
    animGroup.add(hRing);
  }
  handleMountGeo.dispose();
  handleRingGeo.dispose();

  // 6. Front Lock Escutcheon, Arcane Seal Gem Affordance & Unobstructed Cargo Manifest Plaque
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.052 * S], [0.068 * S, 0.052 * S], [0.056 * S, -0.058 * S], [0, -0.088 * S], [-0.056 * S, -0.058 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_lock_plate', lockPlateGeo, matIron));
  lockPlate.position.set(0, L.lidHingeY - 0.056 * S, L.boxD * 0.5 + 0.024 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const sealGem = markNamedPart(makeMesh('crate_seal_gem', sealGemGeo, matSealGem, false));
  sealGem.position.set(0, L.lidHingeY - 0.056 * S, L.boxD * 0.5 + 0.042 * S);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  const plaqueW = 0.30 * S;
  const plaqueH = 0.13 * S;
  const plaqueGeo = makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.005 * S, 1, 2.5);
  const manifestPlaque = markNamedPart(makeMesh('crate_manifest_plaque', plaqueGeo, matWood));
  manifestPlaque.position.set(0, L.skidH + 0.11 * S, L.boxD * 0.5 + 0.028 * S);
  animGroup.add(manifestPlaque);
  plaqueGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_crate_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2817';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C27A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5DEB3';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUPPLY #04', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HANDLE WITH CARE', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.08 });

  mountSurfaceDecal('crate_front_stencil', manifestPlaque, matStencilDecal, [plaqueW * 0.90, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Interior Floor Liner & Optional Supply Cargo (hasInteriorCargo knob)
  const innerW = L.boxW - L.wallT * 2 - 0.016 * S;
  const innerD = L.boxD - L.wallT * 2 - 0.016 * S;
  const linerGeo = makeRoundedBox(innerW, 0.032 * S, innerD, 0.010 * S, 1, 2.4);
  const linerMesh = makeMesh('crate_interior_liner', linerGeo, matCloth);
  linerMesh.position.set(0, L.cavityFloorY + 0.016 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  if (hasInteriorCargo) {
    const cargoFloorY = L.cavityFloorY + 0.032 * S;

    // Supply Canvas Sack (left-rear quadrant)
    const rSack = 0.165 * S;
    const sackGeo = makeSmoothBlob(rSack, {
      wSeg: 12, hSeg: 9, amp: 0.07, freq: 2.8, scaleX: 1.12, scaleY: 0.86, scaleZ: 1.05, seed: 11
    });
    const sackMesh = markNamedPart(makeMesh('crate_cargo_sack', sackGeo, matCloth));
    sackMesh.position.set(-0.15 * S, cargoFloorY + rSack * 0.78, -0.12 * S);
    animGroup.add(sackMesh);
    sackGeo.dispose();

    const sackTieGeo = new THREE.TorusGeometry(0.055 * S, 0.012 * S, 8, 14);
    const sackTie = makeMesh('crate_sack_tie', sackTieGeo, matLeather);
    sackTie.rotation.x = Math.PI * 0.5;
    sackTie.position.set(-0.15 * S, cargoFloorY + rSack * 1.48, -0.12 * S);
    animGroup.add(sackTie);
    sackTieGeo.dispose();

    // Twin Alchemical Supply Vials (front-right quadrant, sum-of-radii spaced)
    const rVial = 0.068 * S;
    const vialH = 0.24 * S;
    const vialOuterGeo = makeLatheProfile([
      [0, 0], [rVial * 0.85, 0], [rVial, vialH * 0.18], [rVial * 0.96, vialH * 0.58],
      [rVial * 0.42, vialH * 0.78], [rVial * 0.48, vialH * 0.92], [rVial * 0.36, vialH], [0, vialH]
    ], 14);
    const vialLiquidGeo = makeLatheProfile([
      [0, vialH * 0.06], [rVial * 0.78, vialH * 0.06], [rVial * 0.84, vialH * 0.22],
      [rVial * 0.80, vialH * 0.54], [0, vialH * 0.56]
    ], 12);
    const corkGeo = makeLatheProfile([
      [0, 0], [rVial * 0.34, 0], [rVial * 0.42, 0.042 * S], [0, 0.042 * S]
    ], 10);

    const vialPositions = [
      [0.16 * S, 0.14 * S],
      [0.16 * S + rVial * 2.25, -0.02 * S]
    ];
    for (const [vi, [vx, vz]] of vialPositions.entries()) {
      const clampedX = clamp(vx, -innerW * 0.42, innerW * 0.42, 0.15 * S);
      const clampedZ = clamp(vz, -innerD * 0.42, innerD * 0.42, 0.12 * S);
      const vGlass = makeMesh(`crate_vial_glass_${vi + 1}`, vialOuterGeo, matGlass, false);
      vGlass.position.set(clampedX, cargoFloorY, clampedZ);
      animGroup.add(vGlass);

      const vCore = makeMesh(`crate_vial_liquid_${vi + 1}`, vialLiquidGeo, matSealGem, false);
      vCore.position.set(clampedX, cargoFloorY, clampedZ);
      animGroup.add(vCore);

      const vCork = makeMesh(`crate_vial_cork_${vi + 1}`, corkGeo, matWoodDark);
      vCork.position.set(clampedX, cargoFloorY + vialH - 0.012 * S, clampedZ);
      animGroup.add(vCork);
    }
    vialOuterGeo.dispose();
    vialLiquidGeo.dispose();
    corkGeo.dispose();

    // Rolled Supply Bundle (front-left quadrant, clear of sack and vials)
    const rScroll = 0.056 * S;
    const scrollLen = 0.28 * S;
    const scrollGeo = makeLatheProfile([
      [0, 0], [rScroll, 0], [rScroll, scrollLen], [0, scrollLen]
    ], 12);
    const scrollMesh = makeMesh('crate_cargo_scroll', scrollGeo, matCloth);
    scrollMesh.rotation.z = -Math.PI * 0.5;
    scrollMesh.rotation.y = 0.18;
    scrollMesh.position.set(-0.24 * S, cargoFloorY + rScroll, 0.19 * S);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const strapGeo = new THREE.TorusGeometry(rScroll + 0.004 * S, 0.008 * S, 8, 14);
    const strapMesh = makeMesh('crate_scroll_strap', strapGeo, matLeather);
    strapMesh.rotation.y = Math.PI * 0.5 + 0.18;
    strapMesh.position.set(-0.10 * S, cargoFloorY + rScroll, 0.165 * S);
    animGroup.add(strapMesh);
    strapGeo.dispose();
  }

  // 8. Articulated Hinged Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidW = L.boxW + 0.048 * S;
  const lidD = L.boxD + 0.048 * S;
  const lidMainGeo = makeRoundedBox(lidW, L.lidH, lidD, 0.014 * S, 2, L.smooth);
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidMainGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidMainGeo.dispose();

  // Top-Down Lid Battens & Forged Corner Caps
  const lidBattenGeo = makeRoundedBox(0.088 * S, 0.026 * S, lidD - 0.03 * S, 0.007 * S, 1, L.smooth);
  const lidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.lidH + 0.018 * S, 0.115 * S, 0.010 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const batten = makeMesh(`crate_lid_batten_${sTag}`, lidBattenGeo, matWoodDark);
    batten.position.set(sx * (lidW * 0.32), L.lidH + 0.010 * S, L.boxD * 0.5);
    lidOffset.add(batten);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`crate_lid_corner_${sTag}_${sz > 0 ? 'f' : 'b'}`, lidCapGeo, matIron);
      cap.position.set(sx * (lidW * 0.5 - 0.048 * S), L.lidH * 0.5 + 0.004 * S, L.boxD * 0.5 + sz * (lidD * 0.5 - 0.048 * S));
      lidOffset.add(cap);
    }
  }
  lidBattenGeo.dispose();
  lidCapGeo.dispose();

  // Rear Hinges (Back-3/4 Mechanical Integrity)
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.22 * S, 0.005 * S, 1, 2.8));
  const hingePinGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.092 * S, 10);
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.boxW * 0.30);

    const hStrap = makeMesh(`crate_rear_hinge_strap_${sTag}`, hingeStrapGeo, matIron);
    hStrap.position.set(hx, L.lidH + 0.008 * S, 0.10 * S);
    lidOffset.add(hStrap);

    const hPin = makeMesh(`crate_rear_hinge_pin_${sTag}`, hingePinGeo, matBrass);
    hPin.rotation.z = Math.PI * 0.5;
    hPin.position.set(hx, 0, -0.018 * S);
    lidOffset.add(hPin);

    const hRiv = makeMesh(`crate_rear_hinge_rivet_${sTag}`, rivetGeo, matBrass);
    hRiv.position.set(hx, L.lidH + 0.020 * S, 0.16 * S);
    lidOffset.add(hRiv);
  }
  hingeStrapGeo.dispose();
  hingePinGeo.dispose();
  rivetGeo.dispose();

  // Front Lid Hasp Tongue
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.098 * S, 0.024 * S, 0.007 * S, 1, 3.0));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.012 * S, L.boxD + 0.024 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Top-Down Stencil Decal on Unobstructed Lid Center
  const matTopDecal = makeCanvasDecal('mat_crate_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5C3C20';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C27A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5DEB3';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THIS SIDE UP', w * 0.5, h * 0.5, w - 40);
  }, { width: 256, height: 128, roughness: 0.66, metalness: 0.06 });

  mountSurfaceDecal('crate_top_stencil', lidMesh, matTopDecal, [0.32 * S, 0.14 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.024 * S, L.boxD * 0.5], [0, 0, 0], {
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