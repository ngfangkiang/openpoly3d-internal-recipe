// Asset: park_litter_bin | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Grounded wooden-slat & cast-iron park litter bin with hinged rain-shield hood, inner liner cavity, and side ashtray pod.
// Rig: hinge_mechanism (lid_pivot at upper-rear rim) | Sockets: interior_socket, top_stack.

export const meta = {
  id: 'park_litter_bin',
  name: 'Park Litter Bin',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['park', 'outdoor', 'bin', 'trash', 'litter', 'urban', 'prop', 'municipal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside removable liner bucket for litter bags or dropped items',
    top_stack: 'Flat crown pad on bin hood for placing coffee cups or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_cedar',
      options: ['heritage_cedar', 'municipal_forest', 'modern_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.15,
      step: 0.05
    },
    hasAshTrayAndCanopy: {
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
      label: 'Heritage Cedar Park Bin',
      values: { colorway: 'heritage_cedar', accentColor: '', binHeight: 0.96, hasAshTrayAndCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Top Bin',
      values: { colorway: 'municipal_forest', accentColor: '', binHeight: 0.78, hasAshTrayAndCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Municipal Park Bin',
      values: { colorway: 'modern_slate', accentColor: '', binHeight: 1.15, hasAshTrayAndCanopy: true, openAmount: 0.5, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Solar-Lit Night Park Bin',
      values: { colorway: 'modern_slate', accentColor: '#00E5FF', binHeight: 1.00, hasAshTrayAndCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Trailhead Open Bin',
      values: { colorway: 'heritage_cedar', accentColor: '#FF9E2C', binHeight: 0.90, hasAshTrayAndCanopy: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_park_bench',
    'cast_iron_park_lamp',
    'park_drinking_fountain',
    'trailhead_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_cedar', 'municipal_forest', 'modern_slate'], 'heritage_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.78, 1.15, 0.96);
  const hasAshTrayAndCanopy = options.hasAshTrayAndCanopy !== undefined ? Boolean(options.hasAshTrayAndCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasAshTrayAndCanopy, openAmount, nightMode, scale: scaleVal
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
    heritage_cedar:   { wood: '#9C6B3F', iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', concrete: '#8A919C', liner: '#2E3A36', beacon: '#FF9E2C' },
    municipal_forest: { wood: '#3B6E4C', iron: '#2F363D', steel: '#BCC7D1', brass: '#CFA052', concrete: '#7D848F', liner: '#27312E', beacon: '#56A846' },
    modern_slate:     { wood: '#5A5550', iron: '#323842', steel: '#C6D1DC', brass: '#D8B064', concrete: '#8E96A2', liner: '#2A3038', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_cedar;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const totalH = binHeight * S;
  const plinthH = 0.055 * S;
  const plinthW = 0.56 * S;
  const plinthD = 0.56 * S;
  const collarBaseH = 0.042 * S;
  const bodyBotY = plinthH + collarBaseH * 0.65;
  const canopyAllowance = hasAshTrayAndCanopy ? 0.25 * S : 0.11 * S;
  const bodyH = Math.max(0.48 * S, totalH - bodyBotY - canopyAllowance);
  const innerW = 0.40 * S;
  const innerD = 0.40 * S;
  const slatThick = 0.022 * S;
  const slatGap = 0.010 * S;
  const bodyW = innerW + (slatThick + slatGap) * 2;
  const bodyD = innerD + (slatThick + slatGap) * 2;
  const lidHingeY = bodyBotY + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const lidW = bodyW + 0.024 * S;
  const lidD = bodyD + 0.024 * S;
  const lidCollarH = 0.052 * S;
  const canopyPostH = 0.135 * S;
  const hoodH = 0.055 * S;
  const hoodArchH = 0.068 * S;
  const lidStackY = hasAshTrayAndCanopy
    ? (lidCollarH + canopyPostH + hoodH + hoodArchH + 0.014 * S)
    : (lidCollarH + 0.052 * S);

  const L = strictLayout({
    S, totalH, plinthH, plinthW, plinthD, collarBaseH,
    bodyBotY, bodyH, innerW, innerD, slatThick, slatGap, bodyW, bodyD,
    lidHingeY, lidHingeZ, lidW, lidD, lidCollarH, canopyPostH, hoodH, hoodArchH, lidStackY,
    hasAshTrayAndCanopy
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;
  const matWood = makeMat('mat_bin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_bin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_bin_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_bin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matConcrete = makeMat('mat_bin_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matLiner = makeMat('mat_bin_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_bin_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_cedar;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_bin_wood) matByName.mat_bin_wood.color.set(p.wood);
    if (matByName.mat_bin_iron) matByName.mat_bin_iron.color.set(p.iron);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_brass) matByName.mat_bin_brass.color.set(p.brass);
    if (matByName.mat_bin_concrete) matByName.mat_bin_concrete.color.set(p.concrete);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_beacon) {
      matByName.mat_bin_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_bin_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_bin_beacon, bHex, 1.45);
    }
  });

  // 1. Grounded Concrete Plinth & Cast-Iron Base Flange
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, smoothVal, 0.94));
  const plinthMesh = markNamedPart(makeMesh('bin_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.036 * S, L.collarBaseH, L.bodyD + 0.036 * S, 0.012 * S, 2, smoothVal, 0.96));
  const flangeMesh = markNamedPart(makeMesh('bin_base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH + L.collarBaseH * 0.35, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const anchorBoltGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`bin_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.40), L.plinthH + 0.008 * S, sz * (L.plinthD * 0.40));
      animGroup.add(bolt);
    }
  }
  anchorBoltGeo.dispose();

  // 2. Hollow Inner Galvanized Steel Drum + Folded Liner Bag
  const drumGeo = makeRecessedPanel(L.innerW, L.bodyH, L.innerD, 0.028 * S, L.bodyH * 0.84, 0.010 * S, { upAxis: '+y' });
  const drumMesh = markNamedPart(makeMesh('bin_inner_drum', drumGeo, matSteel));
  drumMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const rBagHalf = L.innerW * 0.46;
  const bagRimPts = [
    [-rBagHalf, 0, -rBagHalf], [0, 0.004 * S, -rBagHalf * 1.03], [rBagHalf, 0, -rBagHalf],
    [rBagHalf * 1.03, -0.004 * S, 0], [rBagHalf, 0, rBagHalf], [0, 0.003 * S, rBagHalf * 1.03],
    [-rBagHalf, 0, rBagHalf], [-rBagHalf * 1.03, -0.003 * S, 0]
  ];
  const bagRimGeo = makeTaperedTube(bagRimPts, 0.016 * S, 24, 8, { closed: true, profile: 'round' });
  const bagRimMesh = markNamedPart(makeMesh('bin_liner_rim', bagRimGeo, matLiner));
  bagRimMesh.position.set(0, L.bodyBotY + L.bodyH - 0.010 * S, 0);
  animGroup.add(bagRimMesh);
  bagRimGeo.dispose();

  const litterMoundGeo = makeSmoothBlob(L.innerW * 0.34, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0, seed: 19
  });
  const litterMound = makeMesh('bin_inner_bag_fill', litterMoundGeo, matLiner);
  litterMound.position.set(0, L.bodyBotY + L.bodyH * 0.42, 0);
  animGroup.add(litterMound);
  litterMoundGeo.dispose();

  // 3. Twelve Vertical Wooden Slats (3 per side: +Z, -Z, +X, -X)
  const slatW = 0.095 * S;
  const slatH = L.bodyH - 0.016 * S;
  const slatGeo = makeRoundedBox(slatW, slatH, L.slatThick, 0.006 * S, 1, 2.4);
  const slatOffsets = [-0.128 * S, 0, 0.128 * S];
  const slatY = L.bodyBotY + L.bodyH * 0.5;
  const slatFaceDist = L.innerW * 0.5 + L.slatGap + L.slatThick * 0.5;

  for (const [si, sOff] of slatOffsets.entries()) {
    const jitter = (rand() - 0.5) * 0.022;
    const sFront = makeMesh(`bin_slat_front_${si + 1}`, slatGeo, matWood);
    sFront.position.set(sOff, slatY, slatFaceDist);
    sFront.rotation.z = jitter;
    animGroup.add(sFront);

    const sBack = makeMesh(`bin_slat_back_${si + 1}`, slatGeo, matWood);
    sBack.position.set(sOff, slatY, -slatFaceDist);
    sBack.rotation.z = -jitter;
    animGroup.add(sBack);

    const sLeft = makeMesh(`bin_slat_left_${si + 1}`, slatGeo, matWood);
    sLeft.rotation.y = Math.PI * 0.5;
    sLeft.rotation.x = jitter;
    sLeft.position.set(slatFaceDist, slatY, sOff);
    animGroup.add(sLeft);

    const sRight = makeMesh(`bin_slat_right_${si + 1}`, slatGeo, matWood);
    sRight.rotation.y = Math.PI * 0.5;
    sRight.rotation.x = -jitter;
    sRight.position.set(-slatFaceDist, slatY, sOff);
    animGroup.add(sRight);
  }
  slatGeo.dispose();

  // 4. Cast-Iron Structural Corner Posts, Upper/Lower Compression Hoops & Brass Rivets
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bodyH + 0.014 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const cornerOff = L.bodyW * 0.5 - 0.010 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`bin_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matIron);
      post.position.set(sx * cornerOff, slatY, sz * cornerOff);
      animGroup.add(post);
    }
  }
  cornerPostGeo.dispose();

  const hoopH = 0.036 * S;
  const hoopThick = 0.016 * S;
  const hoopSpan = L.bodyW - 0.024 * S;
  const hoopDist = L.bodyW * 0.5 + hoopThick * 0.42;
  const hoopGeoX = bakeConvexEdgeHighlight(makeRoundedBox(hoopSpan, hoopH, hoopThick, 0.005 * S, 1, 2.8));
  const hoopGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(hoopThick, hoopH, hoopSpan, 0.005 * S, 1, 2.8));
  const rRivet = 0.010 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const hoopYs = [L.bodyBotY + L.bodyH * 0.16, L.bodyBotY + L.bodyH * 0.84];

  for (const [hi, hy] of hoopYs.entries()) {
    const tag = hi === 0 ? 'bot' : 'top';
    for (const sz of [-1, 1]) {
      const bar = makeMesh(`bin_hoop_${tag}_${sz > 0 ? 'f' : 'b'}`, hoopGeoX, matIron);
      bar.position.set(0, hy, sz * hoopDist);
      animGroup.add(bar);
      for (const rx of [-0.145 * S, 0.145 * S]) {
        const riv = makeMesh(`bin_rivet_${tag}_${sz > 0 ? 'f' : 'b'}_${rx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        riv.position.set(rx, hy, sz * (hoopDist + hoopThick * 0.5));
        animGroup.add(riv);
      }
    }
    for (const sx of [-1, 1]) {
      const bar = makeMesh(`bin_hoop_${tag}_${sx > 0 ? 'l' : 'r'}`, hoopGeoZ, matIron);
      bar.position.set(sx * hoopDist, hy, 0);
      animGroup.add(bar);
      for (const rz of [-0.145 * S, 0.145 * S]) {
        const riv = makeMesh(`bin_rivet_${tag}_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * (hoopDist + hoopThick * 0.5), hy, rz);
        animGroup.add(riv);
      }
    }
  }
  hoopGeoX.dispose();
  hoopGeoZ.dispose();
  rivetGeo.dispose();

  // 5. Front Service Latch, Pictogram Plaque & Back-3/4 Hinge Knuckles + Serial Plate
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.036 * S], [0.042 * S, 0.036 * S], [0.034 * S, -0.042 * S], [0, -0.056 * S], [-0.034 * S, -0.042 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('bin_front_latch_plate', latchPlateGeo, matIron));
  latchPlate.position.set(0, L.lidHingeY - 0.048 * S, hoopDist + 0.008 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const latchToggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.042 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const latchToggle = makeMesh('bin_front_latch_toggle', latchToggleGeo, matBrass);
  latchToggle.position.set(0, L.lidHingeY - 0.046 * S, hoopDist + 0.022 * S);
  animGroup.add(latchToggle);
  latchToggleGeo.dispose();

  const plaqueW = 0.21 * S;
  const plaqueH = 0.21 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.004 * S, 1, 2.8));
  const frontPlaque = markNamedPart(makeMesh('bin_front_plaque', plaqueGeo, matSteel));
  frontPlaque.position.set(0, L.bodyBotY + L.bodyH * 0.50, slatFaceDist + L.slatThick * 0.5 + 0.009 * S);
  animGroup.add(frontPlaque);

  const rearTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.065 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const rearTag = makeMesh('bin_rear_serial_plate', rearTagGeo, matSteel);
  rearTag.position.set(0, L.bodyBotY + L.bodyH * 0.52, -(slatFaceDist + L.slatThick * 0.5 + 0.008 * S));
  animGroup.add(rearTag);
  plaqueGeo.dispose();
  rearTagGeo.dispose();

  const matBinDecal = makeCanvasDecal('mat_bin_pictogram_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E4D3B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6F2EC';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = '#F2F7F4';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.36, h * 0.28, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(w * 0.30, h * 0.38, 28, 56);
    ctx2d.fillRect(w * 0.39, h * 0.42, 46, 14);
    ctx2d.fillRect(w * 0.57, h * 0.52, 14, 14);

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.54, h * 0.62);
    ctx2d.lineTo(w * 0.78, h * 0.62);
    ctx2d.lineTo(w * 0.73, h * 0.80);
    ctx2d.lineTo(w * 0.59, h * 0.80);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LITTER', w * 0.5, h * 0.92, w - 36);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.12 });

  mountSurfaceDecal('bin_front_pictogram', frontPlaque, matBinDecal, [plaqueW * 0.88, plaqueH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rHinge = 0.016 * S;
  const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.072 * S, 10);
  hingeGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`bin_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matIron);
    knuckle.position.set(sx * (L.bodyW * 0.28), L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // 6. Optional Asymmetric Side Ashtray / Extinguisher Pod (+X side, strictly below lid swing arc)
  if (L.hasAshTrayAndCanopy) {
    const ashX = L.bodyW * 0.5 + 0.068 * S;
    const ashY = L.bodyBotY + L.bodyH * 0.60;
    const ashH = 0.19 * S;
    const rAshPod = 0.044 * S;

    const ashPodGeo = makeLatheProfile([
      [0, -ashH * 0.5],
      [rAshPod * 0.72, -ashH * 0.5],
      [rAshPod * 0.86, -ashH * 0.38],
      [rAshPod, ashH * 0.35],
      [rAshPod * 1.06, ashH * 0.46],
      [rAshPod * 0.94, ashH * 0.5],
      [0, ashH * 0.5]
    ], 14);
    const ashPod = markNamedPart(makeMesh('bin_side_ashtray_pod', ashPodGeo, matIron));
    ashPod.position.set(ashX, ashY, 0);
    animGroup.add(ashPod);
    ashPodGeo.dispose();

    const ashCapGeo = makeLatheProfile([
      [0, 0],
      [rAshPod * 0.90, 0],
      [rAshPod * 0.90, 0.016 * S],
      [rAshPod * 0.72, 0.022 * S],
      [0, 0.022 * S]
    ], 14);
    const ashCap = makeMesh('bin_ashtray_snuff_cap', ashCapGeo, matSteel);
    ashCap.position.set(ashX, ashY + ashH * 0.5 - 0.004 * S, 0);
    animGroup.add(ashCap);
    ashCapGeo.dispose();

    makeStrutBetween('bin_ashtray_strut_top', [L.bodyW * 0.48, ashY + ashH * 0.25, 0], [ashX - rAshPod * 0.5, ashY + ashH * 0.25, 0], 0.011 * S, matIron, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('bin_ashtray_strut_bot', [L.bodyW * 0.48, ashY - ashH * 0.25, 0], [ashX - rAshPod * 0.5, ashY - ashH * 0.25, 0], 0.011 * S, matIron, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });
  }

  // 7. Hinged Top Lid & Rain-Shield Canopy (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidCollarGeo = makeRecessedPanel(L.lidW, L.lidCollarH, L.lidD, 0.052 * S, L.lidCollarH * 0.86, 0.010 * S, { upAxis: '+y' });
  const lidCollar = markNamedPart(makeMesh('bin_lid_collar', lidCollarGeo, matIron));
  lidCollar.position.set(0, L.lidCollarH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidCollar);
  lidCollarGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const lidHasp = makeMesh('bin_lid_hasp', lidHaspGeo, matBrass);
  lidHasp.position.set(0, -0.014 * S, L.bodyD + 0.018 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  if (L.hasAshTrayAndCanopy) {
    const postInsetX = L.lidW * 0.41;
    const postInsetZ = L.lidD * 0.41;
    const postTopY = L.lidCollarH + L.canopyPostH;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pA = [sx * postInsetX, L.lidCollarH * 0.85, L.bodyD * 0.5 + sz * postInsetZ];
        const pB = [sx * (postInsetX * 0.92), postTopY + 0.012 * S, L.bodyD * 0.5 + sz * (postInsetZ * 0.92)];
        makeStrutBetween(`bin_canopy_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pA, pB, 0.015 * S, matIron, {
          embed: 0.010 * S, radialSeg: 8, parent: lidOffset
        });
      }
    }

    const hoodGeo = makeVaultedChestBox(L.lidW + 0.045 * S, L.lidW + 0.020 * S, L.hoodH, L.lidD + 0.045 * S, L.lidD + 0.020 * S, L.hoodArchH, {
      hollow: true, wallThickness: 0.026 * S
    });
    const hoodMesh = markNamedPart(makeMesh('bin_canopy_hood', hoodGeo, matIron));
    hoodMesh.position.set(0, postTopY + L.hoodH * 0.5, L.bodyD * 0.5);
    lidOffset.add(hoodMesh);
    hoodGeo.dispose();

    const crownPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.58, 0.018 * S, L.lidD * 0.48, 0.006 * S, 1, 2.8));
    const crownPad = markNamedPart(makeMesh('bin_crown_stack_pad', crownPadGeo, matSteel));
    crownPad.position.set(0, postTopY + L.hoodH + L.hoodArchH + 0.005 * S, L.bodyD * 0.5);
    lidOffset.add(crownPad);
    crownPadGeo.dispose();

    const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.62, 0.026 * S, 0.042 * S, 0.006 * S, 1, 2.6));
    const baffle = makeMesh('bin_throw_lip_baffle', baffleGeo, matSteel);
    baffle.position.set(0, L.lidCollarH + 0.008 * S, L.bodyD * 0.5 + L.lidD * 0.40);
    baffle.rotation.x = 0.28;
    lidOffset.add(baffle);
    baffleGeo.dispose();

    const beaconBarGeo = makeRoundedBox(L.lidW * 0.42, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const beaconBar = markNamedPart(makeMesh('bin_solar_beacon', beaconBarGeo, matBeacon, false));
    beaconBar.position.set(0, postTopY + L.hoodH * 0.45, L.bodyD * 0.5 + (L.lidD + 0.045 * S) * 0.5 + 0.004 * S);
    lidOffset.add(beaconBar);
    beaconBarGeo.dispose();
  } else {
    const domeRimGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.90, 0.036 * S, L.lidD, L.lidD * 0.90, 0.024 * S, {
      hollow: true, wallThickness: 0.032 * S
    });
    const domeRim = markNamedPart(makeMesh('bin_open_dome_rim', domeRimGeo, matSteel));
    domeRim.position.set(0, L.lidCollarH + 0.016 * S, L.bodyD * 0.5);
    lidOffset.add(domeRim);
    domeRimGeo.dispose();

    const sideGrabGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 14, Math.PI);
    for (const sx of [-1, 1]) {
      const grab = makeMesh(`bin_lid_grab_${sx > 0 ? 'l' : 'r'}`, sideGrabGeo, matBrass);
      grab.rotation.y = Math.PI * 0.5;
      grab.position.set(sx * (L.lidW * 0.48), L.lidCollarH * 0.55, L.bodyD * 0.5);
      lidOffset.add(grab);
    }
    sideGrabGeo.dispose();

    const badgeBeaconGeo = makeRoundedBox(0.11 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const badgeBeacon = markNamedPart(makeMesh('bin_solar_beacon', badgeBeaconGeo, matBeacon, false));
    badgeBeacon.position.set(0, L.lidCollarH * 0.52, L.bodyD + 0.016 * S);
    lidOffset.add(badgeBeacon);
    badgeBeaconGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.bodyBotY + L.bodyH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidStackY, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_park_litter_bin',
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