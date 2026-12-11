// Asset: copper_cooking_pot | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Artisan hammered copper stockpot with hinged domed lid, riveted brass handles, optional trivet & stew.
export const meta = {
  id: 'copper_cooking_pot',
  name: 'Artisan Copper Pot',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'cooking', 'copper', 'pot', 'kitchen', 'hearth', 'artisan', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pot cavity for simmering stew, soup pickups, or steam VFX',
    top_stack: 'Top center of closed lid handle for stacking small utensils or spice jars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'burnished_copper',
      options: ['burnished_copper', 'aged_verdigris', 'hearth_iron']
    },
    potRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.36,
      step: 0.02
    },
    hasTrivetStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStew: {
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
      label: 'Burnished Hearth Pot',
      values: { colorway: 'burnished_copper', potRadius: 0.28, hasTrivetStand: true, hasStew: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Iron Pot',
      values: { colorway: 'hearth_iron', potRadius: 0.22, hasTrivetStand: false, hasStew: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Feast Stockpot',
      values: { colorway: 'burnished_copper', potRadius: 0.36, hasTrivetStand: true, hasStew: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Simmering Cauldron',
      values: { colorway: 'aged_verdigris', potRadius: 0.30, hasTrivetStand: true, hasStew: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tabletop Verdigris Pot',
      values: { colorway: 'aged_verdigris', potRadius: 0.32, hasTrivetStand: false, hasStew: true, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_soup_ladle',
    'camp_tripod_hearth',
    'glazed_ceramic_bowl',
    'cast_iron_skillet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['burnished_copper', 'aged_verdigris', 'hearth_iron'], 'burnished_copper');
  const potRadius = clamp(options.potRadius, 0.22, 0.36, 0.28);
  const hasTrivetStand = options.hasTrivetStand !== undefined ? Boolean(options.hasTrivetStand) : true;
  const hasStew = options.hasStew !== undefined ? Boolean(options.hasStew) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, potRadius, hasTrivetStand, hasStew, openAmount, nightMode, scale: scaleVal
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
      copper: '#C96E42', copperBand: '#B45A32', tin: '#C4C8CE', brass: '#D8A64A',
      iron: '#3A4049', wood: '#7E4E2B', broth: '#B95424', ember: '#FF9E2C', ash: '#47444A'
    },
    aged_verdigris: {
      copper: '#7D8B74', copperBand: '#A8623E', tin: '#B8C0C4', brass: '#C99B48',
      iron: '#343B42', wood: '#6A4428', broth: '#8C6232', ember: '#FF8C32', ash: '#424548'
    },
    hearth_iron: {
      copper: '#4B4F58', copperBand: '#B86A3E', tin: '#B6BCC4', brass: '#D4A24C',
      iron: '#2E333B', wood: '#6E4326', broth: '#A84822', ember: '#FF7E24', ash: '#3B393E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.burnished_copper;

  const S = scaleVal;
  const rBelly = potRadius * S;
  const rBase = rBelly * 0.78;
  const rNeck = rBelly * 0.87;
  const rRim = rBelly * 0.94;
  const wallT = 0.018 * S;
  const rInner = rNeck - wallT;
  const potH = (0.28 + (potRadius - 0.22) * 0.45) * S;
  const trivetH = hasTrivetStand ? 0.115 * S : 0;
  const potBaseY = trivetH;
  const lidH = 0.088 * S;
  const lidHingeY = potBaseY + potH + 0.006 * S;
  const lidHingeZ = -rRim;
  const rTrivet = rBase * 0.96;
  const stewY = potBaseY + potH * 0.74;

  const L = strictLayout({
    S, rBelly, rBase, rNeck, rRim, wallT, rInner, potH,
    trivetH, potBaseY, lidH, lidHingeY, lidHingeZ, rTrivet, stewY,
    hasTrivetStand, hasStew
  });

  const matCopper = makeMat('mat_pot_copper', 'primary_surface', {
    color: pal.copper,
    roughness: Math.min(0.30, roleProfile.roughnessLadder.metal || 0.26),
    metalness: 0.56,
    hdrMetalness: 0.90,
    clearcoat: 0.14,
    clearcoatRoughness: 0.34,
    weathering: roleProfile.weatheringPreset
  });
  const matCopperBand = makeMat('mat_pot_band', 'secondary_trim', {
    color: pal.copperBand,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matTin = makeMat('mat_pot_tin', 'secondary_trim', {
    color: pal.tin,
    roughness: 0.36,
    metalness: 0.50,
    hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_pot_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_pot_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.46,
    metalness: 0.50,
    hdrMetalness: 0.80,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_pot_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matAsh = makeMat('mat_pot_ash', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matBroth = makeMat('mat_pot_broth', 'organic_skin', {
    color: pal.broth,
    roughness: 0.14,
    metalness: 0.06,
    clearcoat: 0.45,
    clearcoatRoughness: 0.12
  });
  const matCarrot = makeMat('mat_pot_carrot', 'organic_skin', {
    color: '#E67A2E', roughness: 0.56, metalness: 0.02
  });
  const matPotato = makeMat('mat_pot_potato', 'organic_skin', {
    color: '#E4C88E', roughness: 0.68, metalness: 0.02
  });
  const matHerb = makeMat('mat_pot_herb', 'cloth_accent', {
    color: '#468F42', roughness: 0.64, metalness: 0.02
  });
  const matEmber = makeMat('mat_pot_ember', 'emissive_core', {
    color: pal.ember,
    roughness: 0.30,
    metalness: 0.08,
    emissive: pal.ember,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: pal.ember,
    dayEmissiveIntensity: 0.14,
    nightEmissive: pal.ember,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.burnished_copper;
    if (matByName.mat_pot_copper) matByName.mat_pot_copper.color.set(p.copper);
    if (matByName.mat_pot_band) matByName.mat_pot_band.color.set(p.copperBand);
    if (matByName.mat_pot_tin) matByName.mat_pot_tin.color.set(p.tin);
    if (matByName.mat_pot_brass) matByName.mat_pot_brass.color.set(p.brass);
    if (matByName.mat_pot_iron) matByName.mat_pot_iron.color.set(p.iron);
    if (matByName.mat_pot_wood) matByName.mat_pot_wood.color.set(p.wood);
    if (matByName.mat_pot_broth) matByName.mat_pot_broth.color.set(p.broth);
    if (matByName.mat_pot_ash) matByName.mat_pot_ash.color.set(p.ash);
    if (matByName.mat_pot_ember) {
      matByName.mat_pot_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_pot_ember, p.ember, 0.14);
      setNightEmissive(matByName.mat_pot_ember, p.ember, 1.45);
    }
  });

  const segRad = lodSeg(28, 18);

  // Primary: watertight double-walled copper pot vessel with rolled lip & hollow interior
  const potProfile = [
    [0, 0],
    [L.rBase * 0.90, 0],
    [L.rBase, 0.012 * S],
    [L.rBelly * 0.96, L.potH * 0.18],
    [L.rBelly, L.potH * 0.44],
    [L.rBelly * 0.96, L.potH * 0.68],
    [L.rNeck, L.potH * 0.86],
    [L.rRim, L.potH * 0.97],
    [L.rRim + 0.004 * S, L.potH + 0.005 * S],
    [L.rRim - L.wallT * 0.45, L.potH + 0.010 * S],
    [L.rInner, L.potH - 0.006 * S],
    [L.rInner + 0.016 * S, L.potH * 0.56],
    [L.rInner + 0.012 * S, L.potH * 0.24],
    [L.rBase - L.wallT * 1.1, L.wallT * 1.3],
    [0, L.wallT * 1.3]
  ];
  const potGeo = makeLatheProfile(potProfile, segRad, null, 42);
  const potMesh = markNamedPart(makeMesh('pot_body', potGeo, matCopper));
  potMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(potMesh);
  potGeo.dispose();

  // Base diffuser ring seated under pot bottom
  const baseRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.88, 0],
    [L.rBase * 0.91, 0.010 * S],
    [L.rBase * 0.82, 0.016 * S],
    [0, 0.016 * S]
  ], segRad, null, 38);
  const baseRing = markNamedPart(makeMesh('pot_base_diffuser', baseRingGeo, matIron));
  baseRing.position.set(0, Math.max(0, L.potBaseY - 0.004 * S), 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  // Tin-lined inner floor disc (visible when empty, cleanly below stew)
  const linerGeo = makeLatheProfile([
    [0, 0],
    [L.rBase - L.wallT * 1.35, 0],
    [L.rBase - L.wallT * 1.25, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(22, 14), null, 36);
  const linerMesh = makeMesh('pot_tin_lining', linerGeo, matTin);
  linerMesh.position.set(0, L.potBaseY + L.wallT * 1.25, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Raised copper-brass shoulder bead & collar band
  const bandGeo = new THREE.TorusGeometry(L.rNeck + 0.007 * S, 0.011 * S, 8, segRad);
  const bandMesh = markNamedPart(makeMesh('pot_shoulder_band', bandGeo, matCopperBand));
  bandMesh.rotation.x = Math.PI / 2;
  bandMesh.position.set(0, L.potBaseY + L.potH * 0.82, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  // Front stamped artisan maker's medallion decal on +Z belly
  const matStampDecal = makeCanvasDecal('mat_pot_stamp_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#8A4824';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B85C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D49A42';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE4A8';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COPPER', cx, cy - 16, w * 0.62);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('1892', cx, cy + 24, w * 0.48);
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.42 });

  mountSurfaceDecal('pot_front_medallion', potMesh, matStampDecal, [0.105 * S, 0.105 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Twin side riveted brass escutcheon plates + sculpted cast loop handles
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.022 * S], [0.048 * S, 0.022 * S], [0.036 * S, -0.028 * S], [-0.036 * S, -0.028 * S]],
    0.016 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plateY = L.potBaseY + L.potH * 0.68;
    const plateX = sx * (L.rBelly * 0.94);

    const plate = markNamedPart(makeMesh(`pot_handle_plate_${tag}`, plateGeo, matBrass));
    plate.position.set(plateX, plateY, 0);
    plate.rotation.z = sx * 0.14;
    animGroup.add(plate);

    for (const [rIdx, rz] of [[-1, -0.028 * S], [1, 0.028 * S]]) {
      const rv = makeMesh(`pot_handle_rivet_${tag}_${rIdx > 0 ? 'f' : 'b'}`, rivetGeo, matCopper);
      rv.position.set(sx * (L.rBelly * 0.95 + 0.007 * S), plateY - 0.004 * S, rz);
      animGroup.add(rv);
    }

    const handlePts = [
      [plateX - sx * 0.006 * S, plateY + 0.004 * S, -0.032 * S],
      [plateX + sx * 0.064 * S, plateY + 0.036 * S, -0.044 * S],
      [plateX + sx * 0.088 * S, plateY + 0.048 * S, 0],
      [plateX + sx * 0.064 * S, plateY + 0.036 * S, 0.044 * S],
      [plateX - sx * 0.006 * S, plateY + 0.004 * S, 0.032 * S]
    ];
    const handleGeo = makeTaperedTube(
      handlePts,
      [0.010 * S, 0.012 * S, 0.014 * S, 0.012 * S, 0.010 * S],
      lodSeg(18, 12), 8,
      { profile: 'round', capEnds: true }
    );
    const handleMesh = markNamedPart(makeMesh(`pot_handle_${tag}`, handleGeo, matBrass));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  plateGeo.dispose();

  // Front rim catch bracket + high-contrast ember/brass affordance stud
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.044 * S, 0.024 * S, 0.007 * S, 2, 2.4));
  const catchMesh = markNamedPart(makeMesh('pot_front_catch', catchGeo, matBrass));
  catchMesh.position.set(0, L.potBaseY + L.potH * 0.91, L.rRim - 0.002 * S);
  animGroup.add(catchMesh);
  catchGeo.dispose();

  const frontStudGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
  const frontStud = makeMesh('pot_front_affordance_stud', frontStudGeo, matEmber, false);
  frontStud.position.set(0, L.potBaseY + L.potH * 0.91, L.rRim + 0.010 * S);
  animGroup.add(frontStud);
  frontStudGeo.dispose();

  // Rear brass hinge mounting strap + cylindrical hinge barrel on -Z rim
  const lowerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.068 * S, 0.024 * S, 0.007 * S, 2, 2.4));
  const lowerStrap = markNamedPart(makeMesh('pot_hinge_lower_strap', lowerStrapGeo, matBrass));
  lowerStrap.position.set(0, L.potBaseY + L.potH * 0.88, -L.rRim + 0.002 * S);
  animGroup.add(lowerStrap);
  lowerStrapGeo.dispose();

  for (const sx of [-1, 1]) {
    const hRiv = makeMesh(`pot_hinge_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matCopper);
    hRiv.position.set(sx * 0.018 * S, L.potBaseY + L.potH * 0.85, -L.rRim - 0.011 * S);
    animGroup.add(hRiv);
  }

  const hingePinGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.082 * S, 10);
  const hingePin = markNamedPart(makeMesh('pot_hinge_knuckle', hingePinGeo, matIron));
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Structure Knob 1: Optional Simmering Stew & Chunky Vegetables inside hollow pot
  if (L.hasStew) {
    const stewGroup = makeGroup('pot_stew_group');
    animGroup.add(stewGroup);

    const brothGeo = makeLatheProfile([
      [0, 0],
      [L.rInner * 0.98, 0],
      [L.rInner * 0.98, 0.018 * S],
      [L.rInner * 0.52, 0.023 * S],
      [0, 0.025 * S]
    ], lodSeg(22, 14), null, 36);
    const brothMesh = markNamedPart(makeMesh('stew_broth_surface', brothGeo, matBroth));
    brothMesh.position.set(0, L.stewY - 0.014 * S, 0);
    stewGroup.add(brothMesh);
    brothGeo.dispose();

    const carrotGeo = new THREE.CylinderGeometry(0.026 * S, 0.024 * S, 0.016 * S, 10);
    const potatoGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.5, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.92, seed: 11 });
    const herbGeo = makeRoundedBox(0.044 * S, 0.008 * S, 0.022 * S, 0.004 * S, 2, 2.2);

    const stewItems = [
      { kind: 'carrot', x: -0.075, z: 0.055, yOff: 0.008 },
      { kind: 'carrot', x: 0.082, z: -0.042, yOff: 0.007 },
      { kind: 'carrot', x: 0.012, z: 0.092, yOff: 0.008 },
      { kind: 'potato', x: -0.062, z: -0.068, yOff: 0.011 },
      { kind: 'potato', x: 0.068, z: 0.058, yOff: 0.012 },
      { kind: 'potato', x: -0.008, z: -0.012, yOff: 0.014 },
      { kind: 'herb', x: -0.025, z: 0.042, yOff: 0.013 },
      { kind: 'herb', x: 0.036, z: -0.025, yOff: 0.013 }
    ];
    for (let i = 0; i < stewItems.length; i++) {
      const it = stewItems[i];
      const geo = it.kind === 'carrot' ? carrotGeo : (it.kind === 'potato' ? potatoGeo : herbGeo);
      const mat = it.kind === 'carrot' ? matCarrot : (it.kind === 'potato' ? matPotato : matHerb);
      const piece = makeMesh(`stew_${it.kind}_${i + 1}`, geo, mat);
      const radialScale = L.rInner / (0.24 * S);
      piece.position.set(it.x * S * radialScale * 0.85, L.stewY + it.yOff * S, it.z * S * radialScale * 0.85);
      piece.rotation.set((rand() - 0.5) * 0.28, rand() * Math.PI * 2, (rand() - 0.5) * 0.28);
      stewGroup.add(piece);
    }
    carrotGeo.dispose();
    potatoGeo.dispose();
    herbGeo.dispose();
  }

  // Structure Knob 2: Optional Forged Cast-Iron Hearth Trivet Stand & Ember Bed
  if (L.hasTrivetStand) {
    const trivetGroup = makeGroup('trivet_stand_group');
    animGroup.add(trivetGroup);

    const ringGeo = new THREE.TorusGeometry(L.rTrivet, 0.015 * S, 8, lodSeg(24, 16));
    const trivetRing = markNamedPart(makeMesh('trivet_support_ring', ringGeo, matIron));
    trivetRing.rotation.x = Math.PI / 2;
    trivetRing.position.set(0, L.trivetH - 0.006 * S, 0);
    trivetGroup.add(trivetRing);
    ringGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.018 * S, 0.048 * S, 0.006 * S, 2, 2.5));
    const rFootOut = L.rTrivet + 0.058 * S;

    for (let i = 0; i < 3; i++) {
      const ang = Math.PI / 6 + i * ((Math.PI * 2) / 3);
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);

      const legPts = [
        [ca * (L.rTrivet - 0.005 * S), L.trivetH - 0.006 * S, sa * (L.rTrivet - 0.005 * S)],
        [ca * (L.rTrivet + 0.032 * S), L.trivetH * 0.62, sa * (L.rTrivet + 0.032 * S)],
        [ca * rFootOut, 0.012 * S, sa * rFootOut]
      ];
      const legGeo = makeTaperedTube(legPts, [0.014 * S, 0.013 * S, 0.012 * S], 10, 8, { profile: 'round', capEnds: true });
      const legMesh = markNamedPart(makeMesh(`trivet_leg_${i + 1}`, legGeo, matIron));
      trivetGroup.add(legMesh);
      legGeo.dispose();

      const foot = makeMesh(`trivet_foot_${i + 1}`, footGeo, matIron);
      foot.position.set(ca * rFootOut, 0.009 * S, sa * rFootOut);
      foot.rotation.y = -ang;
      trivetGroup.add(foot);

      makeStrutBetween(
        `trivet_brace_${i + 1}`,
        [ca * (L.rTrivet + 0.028 * S), 0.032 * S, sa * (L.rTrivet + 0.028 * S)],
        [0, 0.024 * S, 0],
        0.009 * S,
        matIron,
        { embed: 0.012 * S, radialSeg: 6, parent: trivetGroup }
      );
    }
    footGeo.dispose();

    const ashBedGeo = makeSmoothBlob(L.rBase * 0.62, {
      wSeg: 12, hSeg: 8, amp: 0.08, freq: 3.2, scaleX: 1.0, scaleY: 0.22, scaleZ: 1.0, seed: 19
    });
    const ashBed = markNamedPart(makeMesh('hearth_ash_mound', ashBedGeo, matAsh));
    ashBed.position.set(0, 0.018 * S, 0);
    trivetGroup.add(ashBed);
    ashBedGeo.dispose();

    const coalGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.0, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.92, seed: 23 });
    const coalCoords = [
      [-0.045, 0.030, 0.032],
      [0.048, 0.028, 0.022],
      [0.004, 0.034, -0.042],
      [-0.012, 0.036, 0.006]
    ];
    for (let c = 0; c < coalCoords.length; c++) {
      const [cx, cy, cz] = coalCoords[c];
      const coal = makeMesh(`hearth_ember_coal_${c + 1}`, coalGeo, matEmber, false);
      coal.position.set(cx * S, cy * S, cz * S);
      coal.rotation.set(0.3 * c, 0.9 * c, 0.2 * c);
      trivetGroup.add(coal);
    }
    coalGeo.dispose();
  }

  // Articulated Zeroed Lid Hinge Pivot at Upper-Rear Rim (-Z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Double-walled watertight domed copper lid centered at [0, 0, L.rRim] in lidOffset space
  const lidProfile = [
    [0, -0.005 * S],
    [L.rInner - 0.008 * S, -0.006 * S],
    [L.rInner - 0.008 * S, -0.015 * S],
    [L.rRim - 0.004 * S, -0.012 * S],
    [L.rRim + 0.008 * S, -0.002 * S],
    [L.rRim + 0.010 * S, 0.012 * S],
    [L.rRim * 0.88, L.lidH * 0.34],
    [L.rRim * 0.56, L.lidH * 0.78],
    [L.rRim * 0.22, L.lidH * 0.96],
    [0, L.lidH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, segRad, null, 40);
  const lidMesh = markNamedPart(makeMesh('pot_lid_dome', lidGeo, matCopper));
  lidMesh.position.set(0, 0.004 * S, L.rRim);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Upper hinge strap connecting hinge knuckle onto rear lid dome
  const upperStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.068 * S, 0.005 * S, 2, 2.4));
  const upperStrap = markNamedPart(makeMesh('lid_hinge_upper_strap', upperStrapGeo, matBrass));
  upperStrap.position.set(0, 0.018 * S, 0.032 * S);
  upperStrap.rotation.x = -0.22;
  lidOffset.add(upperStrap);
  upperStrapGeo.dispose();

  // Front thumb-lift tab on lid +Z rim
  const frontTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.016 * S, 0.044 * S, 0.005 * S, 2, 2.4));
  const frontTab = markNamedPart(makeMesh('lid_front_thumb_tab', frontTabGeo, matBrass));
  frontTab.position.set(0, 0.014 * S, L.rRim * 2 + 0.012 * S);
  frontTab.rotation.x = 0.16;
  lidOffset.add(frontTab);
  frontTabGeo.dispose();

  // Arched brass lid handle + turned wood center grip + twin riveted pads
  const lidPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.032 * S, 0.005 * S, 2, 2.4));
  const handleSpan = L.rRim * 0.36;
  const lidTopY = L.lidH + 0.002 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pad = makeMesh(`lid_handle_pad_${tag}`, lidPadGeo, matBrass);
    pad.position.set(sx * handleSpan, lidTopY - 0.008 * S, L.rRim);
    pad.rotation.z = -sx * 0.16;
    lidOffset.add(pad);

    const lRiv = makeMesh(`lid_handle_rivet_${tag}`, rivetGeo, matCopper);
    lRiv.position.set(sx * (handleSpan + 0.004 * S), lidTopY + 0.002 * S, L.rRim);
    lidOffset.add(lRiv);
  }
  lidPadGeo.dispose();
  rivetGeo.dispose();

  const lidArchPts = [
    [-handleSpan, lidTopY - 0.006 * S, L.rRim],
    [-handleSpan * 0.88, lidTopY + 0.052 * S, L.rRim],
    [0, lidTopY + 0.064 * S, L.rRim],
    [handleSpan * 0.88, lidTopY + 0.052 * S, L.rRim],
    [handleSpan, lidTopY - 0.006 * S, L.rRim]
  ];
  const lidArchGeo = makeTaperedTube(
    lidArchPts,
    [0.010 * S, 0.011 * S, 0.011 * S, 0.011 * S, 0.010 * S],
    lodSeg(16, 12), 8,
    { profile: 'round', capEnds: true }
  );
  const lidArch = markNamedPart(makeMesh('lid_handle_arch', lidArchGeo, matBrass));
  lidOffset.add(lidArch);
  lidArchGeo.dispose();

  const gripLen = handleSpan * 1.15;
  const woodGripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [0.014 * S, -gripLen * 0.46],
    [0.019 * S, -gripLen * 0.22],
    [0.021 * S, 0],
    [0.019 * S, gripLen * 0.22],
    [0.014 * S, gripLen * 0.46],
    [0, gripLen * 0.5]
  ], lodSeg(14, 10), null, 36);
  const woodGrip = markNamedPart(makeMesh('lid_handle_wood_grip', woodGripGeo, matWood));
  woodGrip.rotation.z = Math.PI / 2;
  woodGrip.position.set(0, lidTopY + 0.062 * S, L.rRim);
  lidOffset.add(woodGrip);
  woodGripGeo.dispose();

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.potBaseY + L.potH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidTopY + 0.084 * S, L.rRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_copper_pot',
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