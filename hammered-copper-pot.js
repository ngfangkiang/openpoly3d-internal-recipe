// Asset: hammered_copper_pot | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan double-walled hammered copper cooking pot with articulated brass-hinged lid, riveted handles, and optional hearth trivet.

export const meta = {
  id: 'hammered_copper_pot',
  name: 'Hammered Copper Pot',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['copper', 'pot', 'cookware', 'artisan', 'crafting', 'kitchen', 'hearth', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside tin-lined pot cavity for ingredients, ladle props, or simmering steam VFX',
    top_stack: 'Top center of lid handle crown for stacking small bowls or kitchen props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'burnished_copper',
      options: ['burnished_copper', 'aged_verdigris', 'tinned_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.20,
      max: 0.34,
      step: 0.02
    },
    hasTrivetAndStew: {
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
      label: 'Burnished Copper Pot',
      values: { colorway: 'burnished_copper', accentColor: '', potRadius: 0.26, hasTrivetAndStew: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Empty Saucepot',
      values: { colorway: 'tinned_hearth', accentColor: '', potRadius: 0.20, hasTrivetAndStew: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Feast Cauldron',
      values: { colorway: 'burnished_copper', accentColor: '', potRadius: 0.34, hasTrivetAndStew: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Simmering Hearth Pot',
      values: { colorway: 'aged_verdigris', accentColor: '#FF9E2C', potRadius: 0.28, hasTrivetAndStew: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Uncovered Kettle',
      values: { colorway: 'aged_verdigris', accentColor: '#FF6B2B', potRadius: 0.32, hasTrivetAndStew: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'cast_iron_skillet',
    'wooden_herb_mortar',
    'copper_tea_kettle',
    'stone_hearth_oven'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeRoundedBox, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['burnished_copper', 'aged_verdigris', 'tinned_hearth'], 'burnished_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potRadius = clamp(options.potRadius, 0.20, 0.34, 0.26);
  const hasTrivetAndStew = options.hasTrivetAndStew !== undefined ? Boolean(options.hasTrivetAndStew) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potRadius, hasTrivetAndStew, openAmount, nightMode, scale: scaleVal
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
    burnished_copper: {
      copper: '#C96D3B',
      copperBand: '#AD5528',
      tin: '#C8D0D8',
      brass: '#D8A64A',
      iron: '#3A404A',
      wood: '#7A4B28',
      stew: '#E58A2E',
      ember: '#FF7A1C'
    },
    aged_verdigris: {
      copper: '#9E6146',
      copperBand: '#5E8A7A',
      tin: '#B6C0C8',
      brass: '#C49A4E',
      iron: '#333840',
      wood: '#5E3B22',
      stew: '#D87E2A',
      ember: '#FF8C24'
    },
    tinned_hearth: {
      copper: '#D47B46',
      copperBand: '#B96434',
      tin: '#D4DCE4',
      brass: '#DFB458',
      iron: '#454C56',
      wood: '#8C5932',
      stew: '#EFA038',
      ember: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.burnished_copper;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBelly = potRadius * S;
  const rBase = rBelly * 0.78;
  const rRim = rBelly * 0.90;
  const wallThick = 0.020 * S;
  const rInner = rRim - wallThick;
  const potH = (0.28 + (potRadius - 0.20) * 0.45) * S;
  const trivetH = hasTrivetAndStew ? 0.115 * S : 0;
  const potBaseY = trivetH;
  const lidHingeY = potBaseY + potH;
  const lidHingeZ = -(rRim + 0.016 * S);
  const lidCrownH = 0.088 * S;
  const lidHandleH = 0.068 * S;
  const rTrivet = rBase * 0.96;

  const L = strictLayout({
    S, rBelly, rBase, rRim, wallThick, rInner, potH,
    trivetH, potBaseY, lidHingeY, lidHingeZ, lidCrownH, lidHandleH, rTrivet
  });

  const matCopper = makeMat('mat_copper_body', 'primary_surface', {
    color: pal.copper,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.55,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matCopperBand = makeMat('mat_copper_hammered', 'secondary_trim', {
    color: pal.copperBand,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.75,
    weathering: 'subtle'
  });
  const matTin = makeMat('mat_tin_lining', 'secondary_trim', {
    color: pal.tin,
    roughness: 0.32,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.52,
    metalness: 0.48,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.45
  });
  const matWood = makeMat('mat_wood_grip', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matCharcoal = makeMat('mat_hearth_charcoal', 'stone_mineral', {
    color: '#343238',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matHerb = makeMat('mat_stew_herb', 'cloth_accent', {
    color: '#56A846',
    roughness: 0.82,
    metalness: 0.02
  });
  const matCarrot = makeMat('mat_stew_carrot', 'cloth_accent', {
    color: '#E86A28',
    roughness: 0.74,
    metalness: 0.02
  });
  const matStew = makeMat('mat_stew_broth', 'emissive_core', {
    color: pal.stew,
    roughness: 0.14,
    metalness: 0.08,
    emissive: pal.stew,
    emissiveIntensity: nightMode ? 0.55 : 0.10,
    dayEmissive: pal.stew,
    dayEmissiveIntensity: 0.10,
    nightEmissive: pal.stew,
    nightEmissiveIntensity: 0.55
  });
  const matEmber = makeMat('mat_ember_glow', 'emissive_core', {
    color: emberHex,
    roughness: 0.44,
    metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.burnished_copper;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_copper_body) matByName.mat_copper_body.color.set(p.copper);
    if (matByName.mat_copper_hammered) matByName.mat_copper_hammered.color.set(p.copperBand);
    if (matByName.mat_tin_lining) matByName.mat_tin_lining.color.set(p.tin);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_wood_grip) matByName.mat_wood_grip.color.set(p.wood);
    if (matByName.mat_stew_broth) {
      matByName.mat_stew_broth.color.set(p.stew);
      setDayEmissive(matByName.mat_stew_broth, p.stew, 0.10);
      setNightEmissive(matByName.mat_stew_broth, p.stew, 0.55);
    }
    if (matByName.mat_ember_glow) {
      matByName.mat_ember_glow.color.set(eHex);
      setDayEmissive(matByName.mat_ember_glow, eHex, 0.25);
      setNightEmissive(matByName.mat_ember_glow, eHex, 1.55);
    }
  });

  // 1. Primary Double-Walled Hollow Hammered Copper Vessel
  const potProfile = [
    [0, 0],
    [L.rBase * 0.92, 0],
    [L.rBase, 0.012 * S],
    [L.rBelly * 0.95, L.potH * 0.18],
    [L.rBelly, L.potH * 0.44],
    [L.rBelly * 0.985, L.potH * 0.68],
    [L.rRim * 0.99, L.potH * 0.88],
    [L.rRim + 0.014 * S, L.potH * 0.95],
    [L.rRim + 0.016 * S, L.potH],
    [L.rRim - 0.002 * S, L.potH + 0.006 * S],
    [L.rInner, L.potH - 0.006 * S],
    [L.rInner * 1.02, L.potH * 0.55],
    [L.rBase - L.wallThick, 0.032 * S],
    [0, 0.026 * S]
  ];
  const potBodyGeo = makeLatheProfile(potProfile, 28, null, 38);
  const potBodyMesh = markNamedPart(makeMesh('copper_pot_body', potBodyGeo, matCopper));
  potBodyMesh.position.set(0, L.potBaseY, 0);
  potBodyMesh.userData.aoOccluder = false;
  animGroup.add(potBodyMesh);
  potBodyGeo.dispose();

  // Inner brushed tin lining cup (stepped clear of inner copper wall to prevent Z-fighting)
  const tinProfile = [
    [0, 0.034 * S],
    [L.rBase - L.wallThick - 0.008 * S, 0.036 * S],
    [L.rInner * 0.985, L.potH * 0.52],
    [L.rInner - 0.007 * S, L.potH - 0.018 * S],
    [L.rInner - 0.013 * S, L.potH - 0.018 * S],
    [L.rInner * 0.96, L.potH * 0.52],
    [L.rBase - L.wallThick - 0.016 * S, 0.044 * S],
    [0, 0.042 * S]
  ];
  const tinGeo = makeLatheProfile(tinProfile, 24, null, 35);
  const tinMesh = markNamedPart(makeMesh('pot_tin_lining', tinGeo, matTin));
  tinMesh.position.set(0, L.potBaseY, 0);
  tinMesh.userData.aoOccluder = false;
  animGroup.add(tinMesh);
  tinGeo.dispose();

  // Sculpted chased copper belly collar band & foot ring
  const bellyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBelly * 0.96, L.potH * 0.68],
    [L.rBelly * 1.015, L.potH * 0.70],
    [L.rBelly * 1.022, L.potH * 0.74],
    [L.rBelly * 1.015, L.potH * 0.78],
    [L.rBelly * 0.95, L.potH * 0.80]
  ], 28, null, 32));
  const bellyBand = markNamedPart(makeMesh('pot_belly_band', bellyBandGeo, matCopperBand));
  bellyBand.position.set(0, L.potBaseY, 0);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const footCollarGeo = makeLatheProfile([
    [L.rBase * 0.92, 0.004 * S],
    [L.rBase + 0.010 * S, 0.010 * S],
    [L.rBase + 0.012 * S, 0.026 * S],
    [L.rBase * 0.98, 0.036 * S]
  ], 24, null, 30);
  const footCollar = makeMesh('pot_foot_collar', footCollarGeo, matCopperBand);
  footCollar.position.set(0, L.potBaseY, 0);
  animGroup.add(footCollar);
  footCollarGeo.dispose();

  // Tactile hand-hammered copper dimple medallions around belly (staggered 2 rows)
  const dimpleGeo = makeFaceted(new THREE.SphereGeometry(0.026 * S, 6, 4));
  dimpleGeo.scale(1.0, 0.82, 0.42);
  const dimpleCount = 12;
  for (let i = 0; i < dimpleCount; i++) {
    const ang = (i / dimpleCount) * Math.PI * 2;
    const isUpper = i % 2 === 0;
    const yFrac = isUpper ? 0.50 : 0.34;
    const rLocal = isUpper ? L.rBelly * 0.992 : L.rBelly * 0.975;
    const dimple = makeMesh(`pot_hammer_dimple_${i + 1}`, dimpleGeo, matCopperBand, false);
    dimple.position.set(Math.sin(ang) * rLocal, L.potBaseY + L.potH * yFrac, Math.cos(ang) * rLocal);
    dimple.rotation.y = ang;
    animGroup.add(dimple);
  }
  dimpleGeo.dispose();

  // 2. Front Artisan Maker's Brass Medallion (+Z) with 256px Circular Decal
  const rPlaque = 0.056 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rPlaque, 0],
    [rPlaque * 1.03, 0.006 * S],
    [rPlaque * 0.94, 0.014 * S],
    [0, 0.014 * S]
  ], 20, null, 28));
  plaqueGeo.rotateX(Math.PI * 0.5);
  const frontPlaque = markNamedPart(makeMesh('pot_front_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.potBaseY + L.potH * 0.48, L.rBelly - 0.004 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_copper_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#522914';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E4B452';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C96D3B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CU · 99', w * 0.5, h * 0.44, w * 0.58);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ARTISAN', w * 0.5, h * 0.62, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('pot_maker_crest', frontPlaque, matMakerDecal, [rPlaque * 1.65, rPlaque * 1.65], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Twin Cast-Brass Riveted Side Loop Handles (+X / -X) with Walnut Grip Sleeves
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.046 * S, 0.036 * S],
      [0.046 * S, 0.036 * S],
      [0.036 * S, -0.028 * S],
      [0, -0.044 * S],
      [-0.036 * S, -0.028 * S]
    ],
    0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const gripSleeveGeo = makeLatheProfile([
    [0, -0.042 * S],
    [0.015 * S, -0.038 * S],
    [0.020 * S, 0],
    [0.015 * S, 0.038 * S],
    [0, 0.042 * S]
  ], 12, null, 30);
  gripSleeveGeo.rotateX(Math.PI * 0.5);

  const handleY = L.potBaseY + L.potH * 0.72;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`pot_handle_plate_${tag}`, escutcheonGeo, matBrass));
    plate.position.set(sx * (L.rBelly * 0.975), handleY, 0);
    animGroup.add(plate);

    for (const [ri, rz, ry] of [[1, -0.024, 0.016], [2, 0.024, 0.016], [3, 0, -0.020]]) {
      const rvt = makeMesh(`pot_handle_rivet_${tag}_${ri}`, rivetGeo, matBrass, false);
      rvt.position.set(sx * (L.rBelly * 0.975 + 0.012 * S), handleY + ry * S, rz * S);
      animGroup.add(rvt);
    }

    const loopPts = [
      [sx * (L.rBelly * 0.94), handleY - 0.008 * S, -0.034 * S],
      [sx * (L.rBelly + 0.068 * S), handleY + 0.018 * S, -0.048 * S],
      [sx * (L.rBelly + 0.082 * S), handleY + 0.032 * S, 0],
      [sx * (L.rBelly + 0.068 * S), handleY + 0.018 * S, 0.048 * S],
      [sx * (L.rBelly * 0.94), handleY - 0.008 * S, 0.034 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.011 * S, 16, 8, { profile: 'round', capEnds: true });
    const loopMesh = markNamedPart(makeMesh(`pot_side_handle_${tag}`, loopGeo, matBrass));
    animGroup.add(loopMesh);
    loopGeo.dispose();

    const sleeve = makeMesh(`pot_handle_wood_${tag}`, gripSleeveGeo, matWood);
    sleeve.position.set(sx * (L.rBelly + 0.080 * S), handleY + 0.030 * S, 0);
    animGroup.add(sleeve);
  }
  escutcheonGeo.dispose();
  gripSleeveGeo.dispose();

  // 4. Rear Cast-Brass Hinge Bracket (-Z, back_34 focal detail)
  const hingeMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.056 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const hingeMount = markNamedPart(makeMesh('pot_rear_hinge_mount', hingeMountGeo, matBrass));
  hingeMount.position.set(0, L.lidHingeY - 0.028 * S, L.lidHingeZ + 0.012 * S);
  animGroup.add(hingeMount);
  hingeMountGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.105 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  const hingeBarrel = makeMesh('pot_hinge_barrel', hingeBarrelGeo, matBrass);
  hingeBarrel.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  for (const [ri, rx] of [[1, -0.030 * S], [2, 0.030 * S]]) {
    const rvt = makeMesh(`pot_hinge_rivet_${ri}`, rivetGeo, matBrass, false);
    rvt.position.set(rx, L.lidHingeY - 0.032 * S, L.lidHingeZ - 0.002 * S);
    animGroup.add(rvt);
  }
  rivetGeo.dispose();

  // 5. Optional Forged Iron Hearth Trivet + Glowing Embers + Simmering Stew & Ladle
  if (hasTrivetAndStew) {
    const trivetRingGeo = makeLatheProfile([
      [L.rTrivet - 0.018 * S, L.trivetH - 0.022 * S],
      [L.rTrivet + 0.012 * S, L.trivetH - 0.022 * S],
      [L.rTrivet + 0.016 * S, L.trivetH + 0.008 * S],
      [L.rTrivet - 0.014 * S, L.trivetH + 0.008 * S],
      [L.rTrivet - 0.018 * S, L.trivetH - 0.022 * S]
    ], 24, null, 28);
    const trivetRing = markNamedPart(makeMesh('hearth_trivet_ring', trivetRingGeo, matIron));
    animGroup.add(trivetRing);
    trivetRingGeo.dispose();

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.044 * S, 0.006 * S, 1, 2.8));
    for (let li = 0; li < 3; li++) {
      const ang = (li / 3) * Math.PI * 2 + Math.PI / 6;
      const sx = Math.sin(ang);
      const cz = Math.cos(ang);
      const legPts = [
        [sx * (L.rTrivet + 0.004 * S), L.trivetH - 0.008 * S, cz * (L.rTrivet + 0.004 * S)],
        [sx * (L.rTrivet + 0.036 * S), L.trivetH * 0.56, cz * (L.rTrivet + 0.036 * S)],
        [sx * (L.rTrivet + 0.028 * S), 0.008 * S, cz * (L.rTrivet + 0.028 * S)]
      ];
      const legGeo = makeTaperedTube(legPts, [0.013 * S, 0.012 * S, 0.014 * S], 12, 8, { profile: 'round', capEnds: true });
      const legMesh = markNamedPart(makeMesh(`hearth_trivet_leg_${li + 1}`, legGeo, matIron));
      animGroup.add(legMesh);
      legGeo.dispose();

      const pad = makeMesh(`hearth_trivet_pad_${li + 1}`, footPadGeo, matIron);
      pad.position.set(sx * (L.rTrivet + 0.028 * S), 0.008 * S, cz * (L.rTrivet + 0.028 * S));
      pad.rotation.y = ang;
      animGroup.add(pad);
    }
    footPadGeo.dispose();

    // Shallow iron ember pan & glowing hearth coals
    const emberPanGeo = makeLatheProfile([
      [0, 0.004 * S],
      [L.rTrivet * 0.78, 0.004 * S],
      [L.rTrivet * 0.86, 0.026 * S],
      [L.rTrivet * 0.80, 0.028 * S],
      [L.rTrivet * 0.72, 0.014 * S],
      [0, 0.014 * S]
    ], 18, null, 32);
    const emberPan = markNamedPart(makeMesh('hearth_ember_pan', emberPanGeo, matIron));
    animGroup.add(emberPan);
    emberPanGeo.dispose();

    const coalGeo = makeFaceted(makeSmoothBlob(0.032 * S, { wSeg: 7, hSeg: 5, amp: 0.14, freq: 2.8, scaleX: 1.15, scaleY: 0.65, scaleZ: 0.95, seed: 11 }));
    for (const [ci, cx, cz, isGlow] of [
      [1, -0.045, 0.030, true],
      [2, 0.042, 0.025, true],
      [3, 0.005, -0.042, true],
      [4, -0.008, 0.008, true],
      [5, -0.068, -0.028, false],
      [6, 0.064, -0.032, false]
    ]) {
      const coal = makeMesh(`hearth_coal_${ci}`, coalGeo, isGlow ? matEmber : matCharcoal, !isGlow);
      coal.position.set(cx * S, 0.026 * S, cz * S);
      coal.rotation.set((rand() - 0.5) * 0.3, ci * 1.1, (rand() - 0.5) * 0.3);
      animGroup.add(coal);
    }
    coalGeo.dispose();

    // Simmering golden stew surface & garnishes inside hollow cavity
    const stewY = L.potBaseY + L.potH * 0.66;
    const stewGeo = makeLatheProfile([
      [0, -0.018 * S],
      [L.rInner * 0.93, -0.014 * S],
      [L.rInner * 0.94, 0.004 * S],
      [L.rInner * 0.55, 0.009 * S],
      [0, 0.011 * S]
    ], 22, null, 40);
    const stewMesh = markNamedPart(makeMesh('pot_simmering_stew', stewGeo, matStew, false));
    stewMesh.position.set(0, stewY, 0);
    animGroup.add(stewMesh);
    stewGeo.dispose();

    const carrotGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.012 * S, 8);
    for (const [vi, vx, vz] of [[1, -0.065, 0.040], [2, 0.055, -0.035], [3, 0.015, 0.068]]) {
      const veg = makeMesh(`stew_carrot_${vi}`, carrotGeo, matCarrot, false);
      veg.position.set(vx * S, stewY + 0.009 * S, vz * S);
      veg.rotation.set(0.18 * vi, vi * 0.9, -0.14);
      animGroup.add(veg);
    }
    carrotGeo.dispose();

    const herbGeo = makeRoundedBox(0.034 * S, 0.008 * S, 0.020 * S, 0.003 * S, 1, 2.4);
    for (const [hi, hx, hz] of [[1, -0.022, -0.048], [2, 0.062, 0.028]]) {
      const herb = makeMesh(`stew_herb_${hi}`, herbGeo, matHerb, false);
      herb.position.set(hx * S, stewY + 0.011 * S, hz * S);
      herb.rotation.y = hi * 1.3;
      animGroup.add(herb);
    }
    herbGeo.dispose();

    // Small wooden stirring ladle stowed cleanly below the lid dome
    const ladlePts = [
      [-0.075 * S, stewY - 0.012 * S, -0.025 * S],
      [0.010 * S, stewY + 0.016 * S, 0.012 * S],
      [0.095 * S, stewY + 0.044 * S, 0.048 * S]
    ];
    const ladleShaftGeo = makeTaperedTube(ladlePts, [0.009 * S, 0.008 * S, 0.011 * S], 10, 8, { profile: 'round', capEnds: true });
    const ladleShaft = markNamedPart(makeMesh('stew_wooden_ladle', ladleShaftGeo, matWood));
    animGroup.add(ladleShaft);
    ladleShaftGeo.dispose();
  }

  // 6. Articulated Domed Hammered Copper Lid (Zeroed Rest Pose `lid_pivot`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidProfile = [
    [0, L.lidCrownH - 0.014 * S],
    [L.rInner * 0.72, L.lidCrownH * 0.56],
    [L.rInner - 0.006 * S, 0.004 * S],
    [L.rInner - 0.006 * S, -0.014 * S],
    [L.rInner - 0.016 * S, -0.014 * S],
    [L.rInner - 0.016 * S, 0.006 * S],
    [L.rRim + 0.016 * S, 0.004 * S],
    [L.rRim + 0.018 * S, 0.016 * S],
    [L.rRim * 0.94, 0.028 * S],
    [L.rRim * 0.78, L.lidCrownH * 0.56],
    [L.rRim * 0.48, L.lidCrownH * 0.88],
    [L.rRim * 0.22, L.lidCrownH],
    [0, L.lidCrownH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, 28, null, 34);
  const lidMesh = markNamedPart(makeMesh('copper_pot_lid', lidGeo, matCopper));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Concentric stepped brass lid ring (top_down polish)
  const lidRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRim * 0.44, L.lidCrownH * 0.84],
    [L.rRim * 0.54, L.lidCrownH * 0.86],
    [L.rRim * 0.52, L.lidCrownH * 0.92],
    [L.rRim * 0.42, L.lidCrownH * 0.90]
  ], 24, null, 30));
  const lidRing = makeMesh('lid_crown_ring', lidRingGeo, matCopperBand);
  lidRing.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidRing);
  lidRingGeo.dispose();

  // Brass hinge strap connecting lid_pivot barrel cleanly into lid rim
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.072 * S, 0.004 * S, 1, 2.8));
  const hingeStrap = makeMesh('lid_hinge_strap', hingeStrapGeo, matBrass);
  hingeStrap.position.set(0, 0.016 * S, 0.032 * S);
  lidOffset.add(hingeStrap);
  hingeStrapGeo.dispose();

  // Top brass arch handle + turned walnut grip sleeve
  const lidArchPts = [
    [-0.072 * S, L.lidCrownH - 0.006 * S, lidCenterZ],
    [-0.064 * S, L.lidCrownH + L.lidHandleH * 0.72, lidCenterZ],
    [0, L.lidCrownH + L.lidHandleH, lidCenterZ],
    [0.064 * S, L.lidCrownH + L.lidHandleH * 0.72, lidCenterZ],
    [0.072 * S, L.lidCrownH - 0.006 * S, lidCenterZ]
  ];
  const lidArchGeo = makeTaperedTube(lidArchPts, 0.010 * S, 16, 8, { profile: 'round', capEnds: true });
  const lidArch = markNamedPart(makeMesh('lid_top_handle', lidArchGeo, matBrass));
  lidOffset.add(lidArch);
  lidArchGeo.dispose();

  const topGripGeo = makeLatheProfile([
    [0, -0.044 * S],
    [0.014 * S, -0.040 * S],
    [0.018 * S, 0],
    [0.014 * S, 0.040 * S],
    [0, 0.044 * S]
  ], 12, null, 30);
  topGripGeo.rotateZ(Math.PI * 0.5);
  const topGrip = makeMesh('lid_handle_wood', topGripGeo, matWood);
  topGrip.position.set(0, L.lidCrownH + L.lidHandleH - 0.002 * S, lidCenterZ);
  lidOffset.add(topGrip);
  topGripGeo.dispose();

  // Front brass thumb-lift tab (+Z openable affordance)
  const thumbTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.030 * S, 0], [0.030 * S, 0], [0.022 * S, 0.032 * S], [-0.022 * S, 0.032 * S]],
    0.012 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const thumbTab = markNamedPart(makeMesh('lid_thumb_tab', thumbTabGeo, matBrass));
  thumbTab.position.set(0, 0.014 * S, lidCenterZ + L.rRim + 0.008 * S);
  lidOffset.add(thumbTab);
  thumbTabGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.potBaseY + L.potH * 0.68, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidCrownH + L.lidHandleH + 0.016 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_copper_pot_body',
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