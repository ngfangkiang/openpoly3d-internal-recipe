// Asset: rebar_steel_bundle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'rebar_steel_bundle',
  name: 'Rebar Steel Bundle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['construction', 'rebar', 'steel', 'bundle', 'industrial', 'resource', 'metal', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the steel bundle for stacking another bundle or site props',
    slot_1: 'Left crane lift point or status marker anchor',
    slot_2: 'Right crane lift point or status marker anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mill_steel',
      options: ['mill_steel', 'weathered_rust', 'galvanized_zinc']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bundleLength: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.20,
      max: 2.60,
      step: 0.05
    },
    bundleTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasLiftingSlings: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Mill Steel Bundle',
      values: { colorway: 'mill_steel', accentColor: '', bundleLength: 1.85, bundleTiers: 3, hasLiftingSlings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Tier Stack',
      values: { colorway: 'galvanized_zinc', accentColor: '', bundleLength: 1.25, bundleTiers: 2, hasLiftingSlings: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Crane Bundle',
      values: { colorway: 'weathered_rust', accentColor: '', bundleLength: 2.50, bundleTiers: 4, hasLiftingSlings: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Site Beacon Bundle',
      values: { colorway: 'mill_steel', accentColor: '#FF9E2C', bundleLength: 1.95, bundleTiers: 3, hasLiftingSlings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unstrapped Heavy Stack',
      values: { colorway: 'weathered_rust', accentColor: '#FF5A1F', bundleLength: 2.10, bundleTiers: 4, hasLiftingSlings: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_timber_pallet',
    'concrete_bag_stack',
    'steel_i_beam_rack',
    'construction_warning_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mill_steel', 'weathered_rust', 'galvanized_zinc'], 'mill_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bundleLength = clamp(options.bundleLength, 1.20, 2.60, 1.85);
  const bundleTiers = clampInt(options.bundleTiers, 2, 4, 3);
  const hasLiftingSlings = options.hasLiftingSlings !== undefined ? Boolean(options.hasLiftingSlings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bundleLength, bundleTiers, hasLiftingSlings, nightMode, scale: scaleVal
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
    mill_steel:      { steel: '#5B6573', wood: '#9A6D42', strap: '#2E3540', cap: '#F26419', sling: '#E6A82E', beacon: '#FF9E2C' },
    weathered_rust:  { steel: '#7A4E3B', wood: '#7D5634', strap: '#3A3836', cap: '#E85D2A', sling: '#D99B26', beacon: '#FF8C24' },
    galvanized_zinc: { steel: '#A8B5C4', wood: '#A87D4E', strap: '#3E4856', cap: '#2F80ED', sling: '#F2C14E', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mill_steel;
  const capHex = resolveHex(accentColor, pal.cap);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rBar = 0.031 * S;
  const barPitch = rBar * 2.04;
  const rowStepY = rBar * Math.sqrt(3) * 1.015;
  const bottomCount = bundleTiers + 2;
  const topCount = 3;
  const lenX = bundleLength * S;
  const skidH = 0.082 * S;
  const skidW = 0.105 * S;
  const baseSpanZ = (bottomCount - 1) * barPitch + rBar * 2;
  const topSpanZ = (topCount - 1) * barPitch + rBar * 2;
  const skidD = baseSpanZ + 0.16 * S;
  const barBaseY = skidH + rBar - 0.004 * S;
  const bundleTopY = barBaseY + (bundleTiers - 1) * rowStepY + rBar;
  const strapX = lenX * 0.28;
  const slingX = lenX * 0.37;
  const skidX = lenX * 0.31;
  const rStrap = 0.015 * S;
  const rSling = 0.022 * S;

  const L = strictLayout({
    S, rBar, barPitch, rowStepY, bottomCount, topCount, lenX,
    skidH, skidW, skidD, baseSpanZ, topSpanZ, barBaseY, bundleTopY,
    strapX, slingX, skidX, rStrap, rSling
  });

  const matWood = makeMat('mat_dunnage_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matRebar = makeMat('mat_rebar_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.44,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matStrap = makeMat('mat_strap_metal', 'metal_hardware', {
    color: pal.strap,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCap = makeMat('mat_safety_cap', 'secondary_trim', {
    color: capHex,
    roughness: 0.36,
    metalness: 0.04
  });
  const matSling = makeMat('mat_lifting_sling', 'cloth_accent', {
    color: pal.sling,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_site_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mill_steel;
    const cHex = rHex(applied.accentColor, p.cap);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_rebar_steel) matByName.mat_rebar_steel.color.set(p.steel);
    if (matByName.mat_dunnage_wood) matByName.mat_dunnage_wood.color.set(p.wood);
    if (matByName.mat_strap_metal) matByName.mat_strap_metal.color.set(p.strap);
    if (matByName.mat_safety_cap) matByName.mat_safety_cap.color.set(cHex);
    if (matByName.mat_lifting_sling) matByName.mat_lifting_sling.color.set(p.sling);
    if (matByName.mat_site_beacon) {
      matByName.mat_site_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_site_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_site_beacon, bHex, 1.45);
    }
  });

  const skidXs = bundleLength >= 2.25 ? [-L.skidX, 0, L.skidX] : [-L.skidX, L.skidX];
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.012 * S, 2, 2.4);
  const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0], [0.032 * S, 0], [0.014 * S, 0.044 * S], [-0.032 * S, 0.044 * S]],
    L.skidW * 0.84, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.012 * S, L.skidH * 0.62, 0.022 * S, 0.004 * S, 1, 2.8));

  for (const [si, sx] of skidXs.entries()) {
    const skid = markNamedPart(makeMesh(`dunnage_skid_${si + 1}`, skidGeo, matWood));
    skid.position.set(sx, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const chock = makeMesh(`skid_chock_${si + 1}_${sz > 0 ? 'f' : 'b'}`, chockGeo, matWood);
      chock.position.set(sx, L.skidH - 0.006 * S, sz * (L.baseSpanZ * 0.5 + 0.032 * S));
      if (sz < 0) chock.rotation.y = Math.PI;
      animGroup.add(chock);

      const brk = makeMesh(`skid_bracket_${si + 1}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matStrap);
      brk.position.set(sx, L.skidH * 0.5, sz * (L.skidD * 0.5 - 0.006 * S));
      animGroup.add(brk);
    }
  }
  skidGeo.dispose();
  chockGeo.dispose();
  bracketGeo.dispose();

  const halfBarL = L.lenX * 0.5;
  const ribCount = Math.max(8, Math.round(bundleLength * 6));
  const barProfile = [[0, -halfBarL], [L.rBar * 0.78, -halfBarL], [L.rBar * 0.90, -halfBarL + 0.014 * S]];
  const usableStart = -halfBarL + 0.035 * S;
  const usableEnd = halfBarL - 0.035 * S;
  const ribSpan = (usableEnd - usableStart) / ribCount;
  for (let i = 0; i < ribCount; i++) {
    const y0 = usableStart + i * ribSpan;
    const yMid = y0 + ribSpan * 0.5;
    barProfile.push([L.rBar * 0.90, y0 + ribSpan * 0.24]);
    barProfile.push([L.rBar * 1.07, yMid]);
    barProfile.push([L.rBar * 0.90, y0 + ribSpan * 0.76]);
  }
  barProfile.push([L.rBar * 0.90, halfBarL - 0.014 * S], [L.rBar * 0.78, halfBarL], [0, halfBarL]);

  const barGeo = bakeConvexEdgeHighlight(makeLatheProfile(barProfile, lodSeg(8, 6), null, 38), 0.16, 0.35);
  const capProfile = [
    [0, -0.022 * S],
    [L.rBar * 1.18, -0.022 * S],
    [L.rBar * 1.24, 0.018 * S],
    [L.rBar * 1.62, 0.026 * S],
    [L.rBar * 1.68, 0.056 * S],
    [L.rBar * 1.38, 0.072 * S],
    [0, 0.076 * S]
  ];
  const capGeo = makeLatheProfile(capProfile, lodSeg(10, 8), null, 45);

  let barIdx = 0;
  for (let row = 0; row < bundleTiers; row++) {
    const count = L.bottomCount - row;
    const yRow = L.barBaseY + row * L.rowStepY;
    for (let col = 0; col < count; col++) {
      barIdx++;
      const zPos = (col - (count - 1) * 0.5) * L.barPitch;
      const xJitter = (rand() - 0.5) * 0.042 * S;
      const bar = makeMesh(`rebar_rod_${barIdx}`, barGeo, matRebar);
      bar.rotation.z = -Math.PI * 0.5;
      bar.rotation.x = rand() * Math.PI * 2;
      bar.position.set(xJitter, yRow, zPos);
      if (barIdx === 1) markNamedPart(bar);
      animGroup.add(bar);

      const isOuterTip = (row === 0 && (col === 0 || col === count - 1)) || (row === bundleTiers - 1 && col === Math.floor(count * 0.5));
      if (isOuterTip) {
        const cap = makeMesh(`rebar_safety_cap_${barIdx}`, capGeo, matCap);
        cap.rotation.z = -Math.PI * 0.5;
        cap.position.set(xJitter + halfBarL - 0.012 * S, yRow, zPos);
        animGroup.add(cap);
      }
    }
  }
  barGeo.dispose();
  capGeo.dispose();

  const wrapBotY = L.skidH + 0.008 * S;
  const wrapTopY = L.bundleTopY + 0.008 * S;
  const wrapBotZ = L.baseSpanZ * 0.5 + 0.009 * S;
  const wrapTopZ = L.topSpanZ * 0.5 + 0.011 * S;
  const wrapMidY = (wrapBotY + wrapTopY) * 0.5;
  const wrapMidZ = (wrapBotZ + wrapTopZ) * 0.5 + 0.008 * S;

  const strapLoopPts = [
    [0, wrapBotY, -wrapBotZ * 0.72],
    [0, wrapBotY, wrapBotZ * 0.72],
    [0, wrapBotY + 0.024 * S, wrapBotZ],
    [0, wrapMidY, wrapMidZ],
    [0, wrapTopY - 0.018 * S, wrapTopZ],
    [0, wrapTopY, wrapTopZ * 0.65],
    [0, wrapTopY, -wrapTopZ * 0.65],
    [0, wrapTopY - 0.018 * S, -wrapTopZ],
    [0, wrapMidY, -wrapMidZ],
    [0, wrapBotY + 0.024 * S, -wrapBotZ]
  ];
  const strapGeo = bakeConvexEdgeHighlight(makeTaperedTube(strapLoopPts, L.rStrap, {
    closed: true,
    profile: 'strap',
    aspect: 0.28,
    tubularSeg: lodSeg(26, 18),
    radialSeg: 6,
    normalHint: [1, 0, 0]
  }));

  const slopeAngle = Math.atan2(wrapBotZ - wrapTopZ, wrapTopY - wrapBotY);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const strapXs = bundleLength >= 2.15 ? [-L.strapX, 0, L.strapX] : [-L.strapX, L.strapX];

  for (const [bi, bx] of strapXs.entries()) {
    const band = markNamedPart(makeMesh(`steel_strap_band_${bi + 1}`, strapGeo, matStrap));
    band.position.set(bx, 0, 0);
    animGroup.add(band);

    const buckle = makeMesh(`strap_crimp_buckle_${bi + 1}`, buckleGeo, matStrap);
    buckle.position.set(bx, wrapMidY, wrapMidZ + 0.006 * S);
    buckle.rotation.x = -slopeAngle;
    animGroup.add(buckle);
  }
  strapGeo.dispose();
  buckleGeo.dispose();

  const tagW = 0.24 * S;
  const tagH = 0.13 * S;
  const tagD = 0.012 * S;
  const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, tagD, 0.004 * S, 1, 3.0));
  const tagX = L.strapX * 0.42;
  const tagY = wrapMidY + 0.006 * S;
  const tagZ = wrapMidZ + 0.020 * S;
  const tagPlate = markNamedPart(makeMesh('mill_spec_tag_plate', tagPlateGeo, matStrap));
  tagPlate.position.set(tagX, tagY, tagZ);
  tagPlate.rotation.set(-slopeAngle, 0.06, -0.04);
  animGroup.add(tagPlate);
  tagPlateGeo.dispose();

  const tagWire = makeStrutBetween(
    'spec_tag_wire',
    [L.strapX, wrapMidY + 0.028 * S, wrapMidZ + 0.008 * S],
    [tagX + tagW * 0.42, tagY + tagH * 0.34, tagZ],
    0.004 * S,
    matStrap,
    { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
  );
  if (tagWire) animGroup.add(tagWire);

  const matTagDecal = makeCanvasDecal('mat_rebar_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4EFE4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E85D2A';
    ctx2d.fillRect(0, 0, w, 28);
    ctx2d.strokeStyle = '#2E3540';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GRADE 60 STEEL', w * 0.5, 21, w - 24);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('REBAR #5', w * 0.5, 68, w - 28);
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('LOT-408B · ASTM A615', w * 0.5, 96, w - 28);
    ctx2d.fillStyle = '#2E3540';
    for (let bx = 26; bx < w - 26; bx += 11) {
      ctx2d.fillRect(bx, 106, (bx % 22 === 0) ? 6 : 3, 14);
    }
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.12 });

  mountSurfaceDecal('mill_spec_tag_decal', tagPlate, matTagDecal, [tagW * 0.90, tagH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const beaconX = -L.strapX;
  const beaconBaseY = wrapTopY + 0.018 * S;
  const beaconBaseZ = wrapTopZ * 0.58;
  const beaconBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.056 * S, 0.008 * S, 1, 2.6));
  const beaconBody = markNamedPart(makeMesh('site_warning_beacon_base', beaconBodyGeo, matCap));
  beaconBody.position.set(beaconX, beaconBaseY, beaconBaseZ);
  animGroup.add(beaconBody);
  beaconBodyGeo.dispose();

  const beaconLensGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.032 * S],
    [0.016 * S, 0.044 * S],
    [0, 0.048 * S]
  ], lodSeg(10, 8), null, 45);
  const beaconLens = markNamedPart(makeMesh('site_warning_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(beaconX, beaconBaseY + 0.018 * S, beaconBaseZ);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  const beaconClip = makeStrutBetween(
    'beacon_mount_clip',
    [beaconX, wrapTopY - 0.006 * S, beaconBaseZ],
    [beaconX, beaconBaseY, beaconBaseZ],
    0.012 * S,
    matStrap,
    { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
  );
  if (beaconClip) animGroup.add(beaconClip);

  if (hasLiftingSlings) {
    const slingWrapPts = [
      [0, wrapBotY - 0.004 * S, -wrapBotZ * 0.74],
      [0, wrapBotY - 0.004 * S, wrapBotZ * 0.74],
      [0, wrapBotY + 0.028 * S, wrapBotZ + 0.012 * S],
      [0, wrapMidY, wrapMidZ + 0.012 * S],
      [0, wrapTopY, wrapTopZ + 0.010 * S],
      [0, wrapTopY + 0.026 * S, 0.018 * S],
      [0, wrapTopY + 0.026 * S, -0.018 * S],
      [0, wrapTopY, -wrapTopZ - 0.010 * S],
      [0, wrapMidY, -wrapMidZ - 0.012 * S],
      [0, wrapBotY + 0.028 * S, -wrapBotZ - 0.012 * S]
    ];
    const slingWrapGeo = makeTaperedTube(slingWrapPts, L.rSling, {
      closed: true,
      profile: 'strap',
      aspect: 0.34,
      tubularSeg: lodSeg(26, 18),
      radialSeg: 6,
      normalHint: [1, 0, 0]
    });

    const slingEyePts = [
      [0, wrapTopY + 0.012 * S, -0.032 * S],
      [0, wrapTopY + 0.088 * S, -0.038 * S],
      [0, wrapTopY + 0.145 * S, 0],
      [0, wrapTopY + 0.088 * S, 0.038 * S],
      [0, wrapTopY + 0.012 * S, 0.032 * S]
    ];
    const slingEyeGeo = makeTaperedTube(slingEyePts, L.rSling * 0.85, {
      closed: false,
      profile: 'strap',
      aspect: 0.40,
      tubularSeg: lodSeg(16, 12),
      radialSeg: 6,
      normalHint: [1, 0, 0]
    });

    const shackleGeo = new THREE.TorusGeometry(0.034 * S, 0.010 * S, 8, lodSeg(14, 10));
    const pinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.072 * S, 8);

    for (const [li, lx] of [-L.slingX, L.slingX].entries()) {
      const sling = markNamedPart(makeMesh(`crane_lifting_sling_${li + 1}`, slingWrapGeo, matSling));
      sling.position.set(lx, 0, 0);
      animGroup.add(sling);

      const eye = makeMesh(`sling_lift_eye_${li + 1}`, slingEyeGeo, matSling);
      eye.position.set(lx, 0, 0);
      animGroup.add(eye);

      const shackle = makeMesh(`sling_steel_shackle_${li + 1}`, shackleGeo, matStrap);
      shackle.position.set(lx, wrapTopY + 0.142 * S, 0);
      shackle.rotation.y = Math.PI * 0.5;
      animGroup.add(shackle);

      const pin = makeMesh(`sling_shackle_pin_${li + 1}`, pinGeo, matCap);
      pin.position.set(lx, wrapTopY + 0.114 * S, 0);
      pin.rotation.x = Math.PI * 0.5;
      animGroup.add(pin);
    }
    slingWrapGeo.dispose();
    slingEyeGeo.dispose();
    shackleGeo.dispose();
    pinGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.bundleTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.slingX, L.bundleTopY + (hasLiftingSlings ? 0.165 * S : 0.018 * S), 0], [0, 0, 0], {
    accepts: ['tool', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.slingX, L.bundleTopY + (hasLiftingSlings ? 0.165 * S : 0.018 * S), 0], [0, 0, 0], {
    accepts: ['tool', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_rebar_bundle',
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