// Asset: scroll_tube_case | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Upright leather-and-brass scroll tube case with hollow barrel, hinged domed cap,
// sliding parchment scroll, wax seal decal, and optional leather courier carry strap.

export const meta = {
  id: 'scroll_tube_case',
  name: 'Scroll Tube Case',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'scroll', 'tube', 'case', 'parchment', 'courier', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow tube cavity for scrolls, maps, or glowing arcane relics',
    top_stack: 'Top medallion plateau of closed cap for small seals, candles, or tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_courier',
      options: ['royal_courier', 'arcane_scholar', 'iron_dispatch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.58,
      max: 0.92,
      step: 0.02
    },
    hasCarryStrap: {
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
      label: 'Royal Courier Tube',
      values: { colorway: 'royal_courier', accentColor: '', tubeHeight: 0.74, hasCarryStrap: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Cylinder',
      values: { colorway: 'iron_dispatch', accentColor: '', tubeHeight: 0.58, hasCarryStrap: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Open Charter Case',
      values: { colorway: 'royal_courier', accentColor: '', tubeHeight: 0.90, hasCarryStrap: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Sealed Scroll Case',
      values: { colorway: 'arcane_scholar', accentColor: '#00E5FF', tubeHeight: 0.78, hasCarryStrap: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Strapless Archive Case',
      values: { colorway: 'arcane_scholar', accentColor: '#FF9E2C', tubeHeight: 0.84, hasCarryStrap: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wax_seal_stamp_kit',
    'rolled_treasure_map',
    'archivist_reading_lectern',
    'brass_inkwell_quill_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_courier', 'arcane_scholar', 'iron_dispatch'], 'royal_courier');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeHeight = clamp(options.tubeHeight, 0.58, 0.92, 0.74);
  const hasCarryStrap = options.hasCarryStrap !== undefined ? Boolean(options.hasCarryStrap) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tubeHeight, hasCarryStrap, openAmount, nightMode, scale: scaleVal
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
    royal_courier:  { leather: '#6B3E26', trim: '#D4A24C', iron: '#3E4550', ribbon: '#C93B4B', wood: '#5A361E', paper: '#F3E6C8', gem: '#FF3B6B' },
    arcane_scholar: { leather: '#2C3E5E', trim: '#DFB459', iron: '#343B48', ribbon: '#7D3C98', wood: '#4E342E', paper: '#F5EAD2', gem: '#00E5FF' },
    iron_dispatch:  { leather: '#4B3E35', trim: '#98A4B3', iron: '#2F353F', ribbon: '#B84A39', wood: '#463325', paper: '#EFE2C4', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_courier;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalH = tubeHeight * S;
  const footH = 0.028 * S;
  const capH = 0.115 * S;
  const bodyH = totalH - footH - capH;
  const rBarrel = 0.098 * S;
  const rInner = rBarrel - 0.016 * S;
  const rFoot = rBarrel * 1.15;
  const rCap = rBarrel * 1.065;
  const rCapInner = rBarrel * 0.96;
  const rCapTop = rCap * 0.58;
  const rBand = rBarrel + 0.009 * S;
  const rScroll = rInner * 0.72;
  const rRoller = rScroll * 0.30;
  const baseY = footH;
  const capHingeY = baseY + bodyH;
  const cavityFloorY = baseY + bodyH * 0.34;
  const lowerBandY = baseY + bodyH * 0.22;
  const midBandY = baseY + bodyH * 0.56;
  const upperBandY = baseY + bodyH * 0.88;
  const scrollSlideMax = 0.18 * S;
  const scrollLift = Math.max(0, (openAmount - 0.18) / 0.82) * scrollSlideMax;

  const L = strictLayout({
    S, totalH, footH, capH, bodyH, rBarrel, rInner, rFoot, rCap, rCapInner,
    rCapTop, rBand, rScroll, rRoller, baseY, capHingeY, cavityFloorY,
    lowerBandY, midBandY, upperBandY, scrollSlideMax, scrollLift, hasCarryStrap
  });

  const matLeather = makeMat('mat_case_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.74, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.55,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_case_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matParchment = makeMat('mat_scroll_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matWood = makeMat('mat_scroll_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03
  });
  const matRibbon = makeMat('mat_scroll_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.82, metalness: 0.02
  });
  const matGem = makeMat('mat_case_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_courier;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_case_leather) matByName.mat_case_leather.color.set(p.leather);
    if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.trim);
    if (matByName.mat_case_iron) matByName.mat_case_iron.color.set(p.iron);
    if (matByName.mat_scroll_paper) matByName.mat_scroll_paper.color.set(p.paper);
    if (matByName.mat_scroll_wood) matByName.mat_scroll_wood.color.set(p.wood);
    if (matByName.mat_scroll_ribbon) matByName.mat_scroll_ribbon.color.set(p.ribbon);
    if (matByName.mat_case_gem) {
      matByName.mat_case_gem.color.set(gHex);
      setDayEmissive(matByName.mat_case_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_case_gem, gHex, 1.45);
    }
  });

  // 1. Hollow Watertight Leather Barrel Body
  const barrelProfile = [
    [0, L.baseY],
    [L.rBarrel * 1.03, L.baseY],
    [L.rBarrel * 1.03, L.baseY + 0.03 * S],
    [L.rBarrel * 0.99, L.baseY + L.bodyH * 0.18],
    [L.rBarrel * 1.02, L.baseY + L.bodyH * 0.52],
    [L.rBarrel * 0.985, L.baseY + L.bodyH * 0.88],
    [L.rBarrel * 1.015, L.capHingeY - 0.012 * S],
    [L.rBarrel * 1.015, L.capHingeY],
    [L.rInner, L.capHingeY],
    [L.rInner, L.cavityFloorY],
    [0, L.cavityFloorY]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, 28);
  const barrelMesh = markNamedPart(makeMesh('tube_barrel_body', barrelGeo, matLeather));
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // 2. Flared Brass Foot Ferrule & 4 Stabilizer Feet
  const ferruleProfile = [
    [0, L.footH * 0.42],
    [L.rFoot, L.footH * 0.42],
    [L.rFoot * 1.02, L.footH * 0.95],
    [L.rBarrel * 1.08, L.baseY + 0.038 * S],
    [L.rBarrel * 1.045, L.baseY + 0.062 * S],
    [0, L.baseY + 0.062 * S]
  ];
  const ferruleGeo = makeLatheProfile(ferruleProfile, 24);
  const ferruleMesh = markNamedPart(makeMesh('tube_base_ferrule', ferruleGeo, matBrass));
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.014 * S, 0.068 * S, 0.010 * S, 2, 2.35));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`tube_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(Math.sin(ang) * (L.rFoot * 0.84), (L.footH + 0.014 * S) * 0.5, Math.cos(ang) * (L.rFoot * 0.84));
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 3. Sculpted Brass Reinforcing Bands & Domed Rivets
  const bandH = 0.030 * S;
  const bandGeo = makeLatheProfile([
    [0, -bandH * 0.5],
    [L.rBand, -bandH * 0.5],
    [L.rBand + 0.004 * S, -bandH * 0.22],
    [L.rBand + 0.004 * S, bandH * 0.22],
    [L.rBand, bandH * 0.5],
    [0, bandH * 0.5]
  ], 24);
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  const bandYs = [L.lowerBandY, L.midBandY, L.upperBandY];
  for (const [bIdx, by] of bandYs.entries()) {
    const band = markNamedPart(makeMesh(`tube_brass_band_${bIdx + 1}`, bandGeo, matBrass));
    band.position.set(0, by, 0);
    animGroup.add(band);

    for (let ri = 0; ri < 4; ri++) {
      const rAng = ri * Math.PI * 0.5 + Math.PI * 0.25;
      const rivet = makeMesh(`tube_band_${bIdx + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(rAng) * (L.rBand + 0.004 * S), by, Math.cos(rAng) * (L.rBand + 0.004 * S));
      animGroup.add(rivet);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // 4. Back-3/4 Polish: Rear Stitched Leather Seam Welt, Lacing Studs & Manifest Plate
  const weltGeo = makeRoundedBox(0.024 * S, L.bodyH * 0.84, 0.018 * S, 0.006 * S, 2, 2.4);
  const weltMesh = makeMesh('tube_rear_seam_welt', weltGeo, matIron);
  weltMesh.position.set(0, L.baseY + L.bodyH * 0.50, -(L.rBarrel + 0.003 * S));
  animGroup.add(weltMesh);
  weltGeo.dispose();

  const laceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  for (let li = 0; li < 4; li++) {
    const ly = L.lowerBandY + 0.06 * S + li * ((L.upperBandY - L.lowerBandY - 0.12 * S) / 3);
    const lace = makeMesh(`tube_rear_lace_${li + 1}`, laceGeo, matBrass);
    lace.position.set(0, ly, -(L.rBarrel + 0.010 * S));
    animGroup.add(lace);
  }
  laceGeo.dispose();

  const rearTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.012 * S, 0.005 * S, 1, 2.5));
  const rearTag = makeMesh('tube_rear_manifest_plate', rearTagGeo, matBrass);
  rearTag.position.set(0, L.baseY + L.bodyH * 0.39, -(L.rBarrel + 0.008 * S));
  animGroup.add(rearTag);
  rearTagGeo.dispose();

  // 5. Front Clasp Escutcheon, Arcane Lock Gem & Wax Seal Courier Crest Decal
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.038 * S, 0.032 * S],
      [0.038 * S, 0.032 * S],
      [0.032 * S, -0.040 * S],
      [0, -0.062 * S],
      [-0.032 * S, -0.040 * S]
    ],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('tube_front_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.capHingeY - 0.036 * S, L.rBarrel + 0.008 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const lockGem = markNamedPart(makeMesh('tube_clasp_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.capHingeY - 0.036 * S, L.rBarrel + 0.022 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_case_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#8F1D2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.66, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEAL', cx, cy + 2, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('tube_front_wax_crest', barrelMesh, matCrestDecal, [0.095 * S, 0.095 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Optional Leather Carry Strap, Brass D-Rings & Buckle (Asymmetric +X/-Z Focal Accent)
  if (L.hasCarryStrap) {
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.024 * S, 0.005 * S, 1, 2.4));
    const dRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, 16);
    for (const [tag, ly] of [['top', L.upperBandY], ['bot', L.lowerBandY]]) {
      const lug = makeMesh(`strap_lug_${tag}`, lugGeo, matIron);
      lug.position.set(L.rBarrel + 0.006 * S, ly, -0.015 * S);
      animGroup.add(lug);

      const dRing = makeMesh(`strap_dring_${tag}`, dRingGeo, matBrass);
      dRing.position.set(L.rBarrel + 0.022 * S, ly, -0.015 * S);
      dRing.rotation.y = Math.PI * 0.08;
      animGroup.add(dRing);
    }
    lugGeo.dispose();
    dRingGeo.dispose();

    const strapPts = [
      [L.rBarrel + 0.024 * S, L.upperBandY - 0.006 * S, -0.015 * S],
      [L.rBarrel + 0.068 * S, L.upperBandY - L.bodyH * 0.14, -0.036 * S],
      [L.rBarrel + 0.090 * S, L.baseY + L.bodyH * 0.54, -0.048 * S],
      [L.rBarrel + 0.066 * S, L.lowerBandY + L.bodyH * 0.14, -0.034 * S],
      [L.rBarrel + 0.024 * S, L.lowerBandY + 0.006 * S, -0.015 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 20, 8, {
      profile: 'strap',
      aspect: 0.34,
      normalHint: [1, 0, 0]
    });
    const strapMesh = markNamedPart(makeMesh('tube_carry_strap', strapGeo, matLeather));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleY = L.baseY + L.bodyH * 0.60;
    const buckleX = L.rBarrel + 0.088 * S;
    const buckleZ = -0.046 * S;
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.042 * S, 0.038 * S, 0.004 * S, 1, 2.4));
    const buckleMesh = markNamedPart(makeMesh('strap_brass_buckle', buckleGeo, matBrass));
    buckleMesh.position.set(buckleX, buckleY, buckleZ);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const keeperGeo = makeRoundedBox(0.020 * S, 0.016 * S, 0.034 * S, 0.004 * S, 1, 2.4);
    const keeperMesh = makeMesh('strap_leather_keeper', keeperGeo, matIron);
    keeperMesh.position.set(buckleX - 0.004 * S, buckleY - 0.042 * S, buckleZ + 0.002 * S);
    animGroup.add(keeperMesh);
    keeperGeo.dispose();
  }

  // 7. Rear Hinge Knuckles (Lower Fixed + Pin)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.030 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  const lowerKnuckle = makeMesh('tube_hinge_knuckle_bot', knuckleGeo, matIron);
  lowerKnuckle.position.set(0, L.capHingeY - 0.016 * S, -(L.rBarrel + 0.008 * S));
  animGroup.add(lowerKnuckle);

  const pinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.064 * S, 10);
  const hingePin = makeMesh('tube_hinge_pin', pinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.capHingeY, -L.rCap);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // 8. Articulated Prismatic Inner Parchment Scroll (Rises smoothly when cap opens)
  const scrollPivot = markNamedPart(mountPivotAtLocal('scroll_slide_pivot', animGroup, [0, L.cavityFloorY + 0.012 * S, 0], {
    role: 'scroll_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.scrollSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const scrollOffset = makeOffsetGroup(scrollPivot, 'scroll_slide_offset', { pos: [0, L.scrollLift, 0] });

  const scrollBodyH = (L.capHingeY - L.cavityFloorY) + 0.016 * S;
  const scrollGeo = makeLatheProfile([
    [0, 0],
    [L.rScroll, 0],
    [L.rScroll * 1.03, scrollBodyH * 0.5],
    [L.rScroll, scrollBodyH],
    [L.rScroll * 0.62, scrollBodyH],
    [L.rScroll * 0.62, scrollBodyH - 0.018 * S],
    [0, scrollBodyH - 0.018 * S]
  ], 24);
  const scrollMesh = markNamedPart(makeMesh('inner_parchment_scroll', scrollGeo, matParchment));
  scrollOffset.add(scrollMesh);
  scrollGeo.dispose();

  const rollerGeo = makeLatheProfile([
    [0, 0],
    [L.rRoller * 0.85, 0],
    [L.rRoller * 1.28, 0.014 * S],
    [L.rRoller * 0.72, 0.030 * S],
    [L.rRoller * 1.08, 0.042 * S],
    [0, 0.048 * S]
  ], 16);
  const topRoller = markNamedPart(makeMesh('scroll_top_finial', rollerGeo, matWood));
  topRoller.position.set(0, scrollBodyH - 0.014 * S, 0);
  scrollOffset.add(topRoller);
  rollerGeo.dispose();

  const scrollRibbonGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rScroll + 0.005 * S, -0.016 * S],
    [L.rScroll + 0.007 * S, 0],
    [L.rScroll + 0.005 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 20);
  const scrollRibbon = makeMesh('scroll_silk_band', scrollRibbonGeo, matRibbon);
  scrollRibbon.position.set(0, scrollBodyH * 0.76, 0);
  scrollOffset.add(scrollRibbon);
  scrollRibbonGeo.dispose();

  const scrollSealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const scrollSeal = makeMesh('scroll_arcane_seal', scrollSealGeo, matGem, false);
  scrollSeal.position.set(0, scrollBodyH * 0.76, L.rScroll + 0.008 * S);
  scrollOffset.add(scrollSeal);
  scrollSealGeo.dispose();

  // 9. Hinged Hollow Domed Cap (Zeroed Rest Pose at Upper-Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.capHingeY, -L.rCap], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.78, 0, 0] });

  const capProfile = [
    [0, L.capH * 0.72],
    [L.rCapInner, L.capH * 0.72],
    [L.rCapInner, 0],
    [L.rCap, 0],
    [L.rCap * 1.02, L.capH * 0.28],
    [L.rCap * 0.96, L.capH * 0.56],
    [L.rCap * 0.76, L.capH * 0.84],
    [L.rCapTop, L.capH],
    [0, L.capH]
  ];
  const capGeo = makeLatheProfile(capProfile, 28);
  const capMesh = markNamedPart(makeMesh('tube_domed_cap', capGeo, matLeather));
  capMesh.position.set(0, 0, L.rCap);
  lidOffset.add(capMesh);
  capGeo.dispose();

  const capRimGeo = makeLatheProfile([
    [0, 0.024 * S],
    [L.rCapInner, 0.024 * S],
    [L.rCapInner, -0.004 * S],
    [L.rCap + 0.008 * S, -0.004 * S],
    [L.rCap + 0.010 * S, 0.012 * S],
    [L.rCap + 0.006 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 28);
  const capRim = markNamedPart(makeMesh('tube_cap_brass_rim', capRimGeo, matBrass));
  capRim.position.set(0, 0, L.rCap);
  lidOffset.add(capRim);
  capRimGeo.dispose();

  const capBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rCapTop * 1.08, 0],
    [L.rCapTop * 1.02, 0.014 * S],
    [L.rCapTop * 0.88, 0.014 * S],
    [L.rCapTop * 0.84, 0.008 * S],
    [0, 0.008 * S]
  ], 24);
  const capBezel = makeMesh('tube_cap_top_bezel', capBezelGeo, matBrass);
  capBezel.position.set(0, L.capH - 0.004 * S, L.rCap);
  lidOffset.add(capBezel);
  capBezelGeo.dispose();

  const matTopMedallion = makeCanvasDecal('mat_cap_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#3B2814';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.85, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rIn = i % 2 === 0 ? rad * 0.20 : rad * 0.14;
      const rOut = i % 2 === 0 ? rad * 0.72 : rad * 0.46;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
      ctx2d.lineTo(cx + Math.cos(a + 0.25) * rIn, cy + Math.sin(a + 0.25) * rIn);
      ctx2d.lineTo(cx + Math.cos(a - 0.25) * rIn, cy + Math.sin(a - 0.25) * rIn);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.38 });
  const medallionD = L.rCapTop * 2 * 0.82;
  mountSurfaceDecal('tube_cap_top_medallion', capMesh, matTopMedallion, [medallionD, medallionD], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.008 * S,
    parent: lidOffset
  });

  const upperKnuckle = makeMesh('tube_hinge_knuckle_top', knuckleGeo, matIron);
  upperKnuckle.position.set(0, 0.016 * S, 0.004 * S);
  lidOffset.add(upperKnuckle);
  knuckleGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.048 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const haspMesh = markNamedPart(makeMesh('tube_cap_hasp', haspGeo, matBrass));
  haspMesh.position.set(0, -0.010 * S, L.rCap * 2 + 0.004 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', scrollOffset, [0, scrollBodyH * 0.60, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.capH + 0.010 * S, L.rCap], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_scroll_tube_case',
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