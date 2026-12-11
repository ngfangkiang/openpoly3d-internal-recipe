// Asset: park_trash_can | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Slatted timber & cast-iron municipal park trash bin with hinged hollow dome lid, side recycling canister, and solar dusk beacon.
export const meta = {
  id: 'park_trash_can',
  name: 'Park Trash Can',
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
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['park', 'trash_can', 'bin', 'outdoor', 'street', 'camping', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow steel bin cavity for trash bags, litter pickups, or status VFX',
    top_stack: 'Apex of hinged dome lid for stacking small props or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'park_heritage',
      options: ['park_heritage', 'modern_civic', 'autumn_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.20,
      max: 0.34,
      step: 0.02
    },
    hasSideCanister: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTrashContents: {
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
      label: 'Heritage Park Bin',
      values: { colorway: 'park_heritage', accentColor: '', binRadius: 0.26, hasSideCanister: true, hasTrashContents: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Trail Bin',
      values: { colorway: 'modern_civic', accentColor: '', binRadius: 0.20, hasSideCanister: false, hasTrashContents: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Plaza Receptacle',
      values: { colorway: 'autumn_cedar', accentColor: '', binRadius: 0.34, hasSideCanister: true, hasTrashContents: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Dusk Solar Beacon Bin',
      values: { colorway: 'modern_civic', accentColor: '#00E5FF', binRadius: 0.28, hasSideCanister: true, hasTrashContents: false, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Cedar Open-Lid Bin',
      values: { colorway: 'autumn_cedar', accentColor: '#FF9E2C', binRadius: 0.30, hasSideCanister: false, hasTrashContents: true, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'park_wooden_bench',
    'cast_iron_park_lamp',
    'wooden_trail_signpost',
    'park_drinking_fountain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['park_heritage', 'modern_civic', 'autumn_cedar'], 'park_heritage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binRadius = clamp(options.binRadius, 0.20, 0.34, 0.26);
  const hasSideCanister = options.hasSideCanister !== undefined ? Boolean(options.hasSideCanister) : true;
  const hasTrashContents = options.hasTrashContents !== undefined ? Boolean(options.hasTrashContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, binRadius, hasSideCanister, hasTrashContents, openAmount, nightMode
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
    park_heritage: { wood: '#9C6B3F', iron: '#2E5240', liner: '#3A414A', brass: '#D4A24C', steel: '#B8C4D0', bag: '#34493E', glow: '#56E39F' },
    modern_civic:  { wood: '#7C7268', iron: '#353C46', liner: '#2B3038', brass: '#B8C4D0', steel: '#C6D1DC', bag: '#3D444E', glow: '#00E5FF' },
    autumn_cedar:  { wood: '#8F4D2E', iron: '#4A382B', liner: '#36393F', brass: '#E0AC4B', steel: '#B6B0A4', bag: '#3B4237', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.park_heritage;
  const glowHex = resolveHex(accentColor, pal.glow);
  const smoothness = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const rBin = binRadius;
  const plinthH = 0.048;
  const bodyH = 0.66 + (binRadius - 0.26) * 0.45;
  const bodyBotY = plinthH;
  const bodyTopY = plinthH + bodyH;
  const rPlinth = rBin + 0.044;
  const rLinerOuter = rBin - 0.016;
  const rLinerInner = rBin - 0.034;
  const slatCount = 12;
  const slatW = Math.max(0.044, (2 * Math.PI * rBin / slatCount) * 0.68);
  const slatThick = 0.022;
  const slatH = bodyH - 0.020;
  const hoopLowY = bodyBotY + bodyH * 0.22;
  const hoopHighY = bodyBotY + bodyH * 0.78;
  const rLid = rBin + 0.022;
  const lidDomeH = 0.21 + (binRadius - 0.26) * 0.25;
  const lidHingeY = bodyTopY + 0.014;
  const lidHingeZ = -(rBin + 0.018);
  const rCanister = 0.056;
  const canisterH = 0.28;
  const canisterX = rBin + 0.088;
  const canisterY = bodyBotY + bodyH * 0.56;

  const L = strictLayout({
    rBin, plinthH, bodyH, bodyBotY, bodyTopY, rPlinth,
    rLinerOuter, rLinerInner, slatCount, slatW, slatThick, slatH,
    hoopLowY, hoopHighY, rLid, lidDomeH, lidHingeY, lidHingeZ,
    rCanister, canisterH, canisterX, canisterY
  });

  const matWood = makeMat('mat_bin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_bin_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78, weathering: 'subtle'
  });
  const matLiner = makeMat('mat_bin_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.84, metalness: 0.08, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_bin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBag = makeMat('mat_bin_bag', 'cloth_accent', {
    color: pal.bag, roughness: 0.56, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matCup = makeMat('mat_bin_cup', 'secondary_trim', {
    color: '#FFF6E5', roughness: 0.68, metalness: 0.02
  });
  const matGlass = makeMat('mat_solar_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.46, depthWrite: false
  });
  const matGlow = makeMat('mat_solar_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.park_heritage;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bin_wood) matByName.mat_bin_wood.color.set(p.wood);
    if (matByName.mat_bin_iron) matByName.mat_bin_iron.color.set(p.iron);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_brass) matByName.mat_bin_brass.color.set(p.brass);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_bag) matByName.mat_bin_bag.color.set(p.bag);
    if (matByName.mat_solar_glow) {
      matByName.mat_solar_glow.color.set(gHex);
      setDayEmissive(matByName.mat_solar_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_solar_glow, gHex, 1.45);
    }
  });

  // 1. Cast-iron anchor plinth & 4 bolted pavement feet
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.45],
    [L.rBin + 0.020, L.plinthH],
    [L.rBin + 0.012, L.plinthH + 0.014],
    [0, L.plinthH + 0.014]
  ], 24));
  const plinthMesh = markNamedPart(makeMesh('bin_plinth', plinthGeo, matIron));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.026, 0.088, 0.008, 2, smoothness));
  const boltGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.016, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const fx = Math.sin(ang) * (L.rPlinth - 0.004);
    const fz = Math.cos(ang) * (L.rPlinth - 0.004);
    const foot = makeMesh(`bin_anchor_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(fx, 0.013, fz);
    foot.rotation.y = ang;
    animGroup.add(foot);

    const bolt = makeMesh(`bin_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.sin(ang) * (L.rPlinth + 0.016), 0.028, Math.cos(ang) * (L.rPlinth + 0.016));
    animGroup.add(bolt);
  }
  footGeo.dispose();
  boltGeo.dispose();

  // 2. Watertight hollow galvanized inner liner with rolled upper lip
  const linerGeo = makeLatheProfile([
    [0, 0],
    [L.rLinerOuter, 0],
    [L.rLinerOuter, L.bodyH - 0.014],
    [L.rBin + 0.016, L.bodyH - 0.002],
    [L.rBin + 0.016, L.bodyH + 0.016],
    [L.rLinerInner, L.bodyH + 0.016],
    [L.rLinerInner, 0.048],
    [0, 0.048]
  ], 28);
  const linerMesh = markNamedPart(makeMesh('bin_inner_liner', linerGeo, matLiner));
  linerMesh.position.set(0, L.bodyBotY, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 3. Vertical rounded timber slats with subtle artisan micro-tilts
  const slatGeo = makeRoundedBox(L.slatW, L.slatH, L.slatThick, 0.007, 2, smoothness);
  const slatRingR = L.rBin - 0.005;
  for (let i = 0; i < L.slatCount; i++) {
    const ang = (i / L.slatCount) * Math.PI * 2;
    const slat = makeMesh(`bin_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set(Math.sin(ang) * slatRingR, L.bodyBotY + L.slatH * 0.5 + 0.004, Math.cos(ang) * slatRingR);
    slat.rotation.y = ang;
    slat.rotation.z = (rand() - 0.5) * 0.022;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 4. Twin forged iron circumferential tension hoops, domed rivets & rear clamping lugs
  const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBin - 0.002, -0.018],
    [L.rBin + 0.015, -0.016],
    [L.rBin + 0.018, 0],
    [L.rBin + 0.015, 0.016],
    [L.rBin - 0.002, 0.018],
    [L.rBin - 0.002, -0.018]
  ], 28));
  const rivetGeo = new THREE.SphereGeometry(0.0095, 8, 6);
  const lugEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.044, 0.036, 0.005, 1, smoothness));
  const lugBoltGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.056, 8);

  for (const [hIdx, hy] of [[1, L.hoopLowY], [2, L.hoopHighY]]) {
    const hoop = markNamedPart(makeMesh(`bin_iron_hoop_${hIdx}`, hoopGeo, matIron));
    hoop.position.set(0, hy, 0);
    animGroup.add(hoop);

    for (let rIdx = 0; rIdx < 6; rIdx++) {
      const ang = (rIdx / 6) * Math.PI * 2 + Math.PI / 6;
      const rivet = makeMesh(`bin_hoop_${hIdx}_rivet_${rIdx + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(ang) * (L.rBin + 0.018), hy, Math.cos(ang) * (L.rBin + 0.018));
      animGroup.add(rivet);
    }

    for (const sx of [-1, 1]) {
      const ear = makeMesh(`bin_rear_lug_${hIdx}_${sx > 0 ? 'l' : 'r'}`, lugEarGeo, matIron);
      ear.position.set(sx * 0.018, hy, -(L.rBin + 0.022));
      animGroup.add(ear);
    }
    const tensionBolt = makeMesh(`bin_rear_bolt_${hIdx}`, lugBoltGeo, matBrass);
    tensionBolt.rotation.z = Math.PI * 0.5;
    tensionBolt.position.set(0, hy, -(L.rBin + 0.028));
    animGroup.add(tensionBolt);
  }
  hoopGeo.dispose();
  rivetGeo.dispose();
  lugEarGeo.dispose();
  lugBoltGeo.dispose();

  // 5. Front tidy-park emblem plaque & high-contrast canvas decal (+Z)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185, 0.165, 0.024, 0.008, 2, smoothness));
  const plaqueMesh = markNamedPart(makeMesh('bin_front_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.bodyBotY + L.bodyH * 0.50, L.rBin + 0.012);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matParkDecal = makeCanvasDecal('mat_park_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E3A2F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0AC4B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#56E39F';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, 46, 0.3, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.fillStyle = '#56E39F';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 + 32, h * 0.42 - 36);
    ctx2d.lineTo(w * 0.5 + 56, h * 0.42 - 18);
    ctx2d.lineTo(w * 0.5 + 24, h * 0.42 - 12);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEEP CLEAN', w * 0.5, h * 0.80, w - 44);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('bin_front_sign_decal', plaqueMesh, matParkDecal, [0.155, 0.135], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 6. Optional side-mounted stainless recycling/ash canister (+X hero asymmetry)
  if (hasSideCanister) {
    const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rCanister, 0],
      [L.rCanister, L.canisterH - 0.022],
      [L.rCanister + 0.006, L.canisterH - 0.012],
      [L.rCanister * 0.82, L.canisterH + 0.016],
      [0, L.canisterH + 0.024]
    ], 18));
    const canMesh = markNamedPart(makeMesh('side_canister_body', canGeo, matSteel));
    canMesh.position.set(L.canisterX, L.canisterY - L.canisterH * 0.5, 0);
    animGroup.add(canMesh);
    canGeo.dispose();

    const slotGeo = makeRecessedPanel(0.022, 0.056, 0.064, 0.010, 0.014, 0.004, { upAxis: '+x' });
    const slotMesh = makeMesh('side_canister_slot', slotGeo, matLiner);
    slotMesh.position.set(L.canisterX + L.rCanister - 0.004, L.canisterY + L.canisterH * 0.24, 0);
    animGroup.add(slotMesh);
    slotGeo.dispose();

    const capNut = makeMesh('side_canister_finial', new THREE.SphereGeometry(0.014, 10, 8), matBrass);
    capNut.position.set(L.canisterX, L.canisterY + L.canisterH * 0.5 + 0.026, 0);
    animGroup.add(capNut);

    for (const [bIdx, by] of [[1, L.canisterY - 0.085], [2, L.canisterY + 0.085]]) {
      makeStrutBetween(
        `side_canister_strut_${bIdx}`,
        [L.rBin - 0.006, by, 0],
        [L.canisterX - L.rCanister + 0.012, by, 0],
        [0.012, 0.011],
        matIron,
        { embed: 0.014, parent: animGroup }
      );
    }
  }

  // 7. Optional interior tied trash bag & peeking recyclable cup
  if (hasTrashContents) {
    const bagR = L.rLinerInner * 0.82;
    const bagGeo = makeSmoothBlob(bagR, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.8, scaleX: 1.0, scaleY: 1.45, scaleZ: 1.0, seed: 19
    });
    const bagMesh = markNamedPart(makeMesh('bin_trash_bag', bagGeo, matBag));
    bagMesh.position.set(0, L.bodyBotY + L.bodyH * 0.54, 0);
    animGroup.add(bagMesh);
    bagGeo.dispose();

    const knotGeo = makeLatheProfile([
      [0, 0], [0.036, 0.005], [0.020, 0.032], [0.044, 0.068], [0.014, 0.082], [0, 0.082]
    ], 12);
    const knotMesh = makeMesh('bin_bag_knot', knotGeo, matBag);
    knotMesh.position.set(-0.025, L.bodyTopY - 0.055, -0.015);
    knotMesh.rotation.set(0.18, 0.4, -0.22);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0], [0.028, 0], [0.038, 0.095], [0.042, 0.104], [0.036, 0.104], [0.032, 0.092], [0, 0.092]
    ], 14);
    const cupMesh = makeMesh('bin_trash_cup', cupGeo, matCup);
    cupMesh.position.set(L.rLinerInner * 0.32, L.bodyTopY - 0.075, L.rLinerInner * 0.22);
    cupMesh.rotation.set(0.35, 0.6, -0.28);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const scrapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032, 0)));
    const scrapMesh = makeMesh('bin_trash_scrap', scrapGeo, matSteel);
    scrapMesh.position.set(-L.rLinerInner * 0.28, L.bodyTopY - 0.065, L.rLinerInner * 0.30);
    scrapMesh.rotation.set(0.5, 1.1, 0.3);
    animGroup.add(scrapMesh);
    scrapGeo.dispose();
  }

  // 8. Rear cast-iron hinge base block on bin rim
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.048, 0.036, 0.008, 2, smoothness));
  const hingeBase = markNamedPart(makeMesh('bin_rear_hinge_base', hingeBaseGeo, matIron));
  hingeBase.position.set(0, L.lidHingeY - 0.022, L.lidHingeZ + 0.004);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  // 9. Zeroed Hinge Pivot (lid_pivot at upper-rear rim) -> lid_open_offset
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const hingePinGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.132, 10);
  const hingePin = makeMesh('lid_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  lidOffset.add(hingePin);
  hingePinGeo.dispose();

  const lidCenterZ = -L.lidHingeZ;

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `lid_hinge_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.038, 0, 0],
      [sx * 0.042, 0.026, 0.042],
      [0.011, 0.010],
      matIron,
      { embed: 0.012, parent: lidOffset }
    );
  }

  // Hollow watertight dome hood shell
  const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rLid - 0.024, 0],
    [L.rLid + 0.008, 0],
    [L.rLid + 0.010, 0.026],
    [L.rLid * 0.94, L.lidDomeH * 0.34],
    [L.rLid * 0.72, L.lidDomeH * 0.72],
    [L.rLid * 0.38, L.lidDomeH * 0.94],
    [0, L.lidDomeH],
    [0, L.lidDomeH - 0.024],
    [L.rLid * 0.35, L.lidDomeH * 0.84],
    [L.rLid * 0.66, L.lidDomeH * 0.62],
    [L.rLid * 0.86, L.lidDomeH * 0.28],
    [L.rLid - 0.024, 0]
  ], 28));
  const domeMesh = markNamedPart(makeMesh('lid_dome_shell', domeGeo, matIron));
  domeMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(domeMesh);
  domeGeo.dispose();

  // Brass rim trim collar on dome base
  const rimCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rLid + 0.004, 0.004],
    [L.rLid + 0.015, 0.006],
    [L.rLid + 0.015, 0.024],
    [L.rLid + 0.004, 0.026],
    [L.rLid + 0.004, 0.004]
  ], 28));
  const rimCollar = makeMesh('lid_brass_trim_ring', rimCollarGeo, matBrass);
  rimCollar.position.set(0, 0, lidCenterZ);
  lidOffset.add(rimCollar);
  rimCollarGeo.dispose();

  // Front arched lift handle & clasp affordance (+Z)
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.052, 0.026, 0.008, 2, smoothness));
  const claspMesh = markNamedPart(makeMesh('lid_front_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, 0.018, lidCenterZ + L.rLid + 0.010);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  const handleBarGeo = new THREE.TorusGeometry(0.044, 0.010, 8, 16, Math.PI);
  const handleBar = markNamedPart(makeMesh('lid_front_handle', handleBarGeo, matBrass));
  handleBar.rotation.x = Math.PI * 0.35;
  handleBar.position.set(0, 0.046, lidCenterZ + L.rLid - 0.004);
  lidOffset.add(handleBar);
  handleBarGeo.dispose();

  // Top solar dusk-to-dawn beacon cap (top_down & nightMode focal accent)
  const finialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068, 0], [0.064, 0.022], [0.048, 0.032], [0, 0.032]
  ], 18));
  const finialBase = markNamedPart(makeMesh('lid_solar_plinth', finialBaseGeo, matIron));
  finialBase.position.set(0, L.lidDomeH - 0.010, lidCenterZ);
  lidOffset.add(finialBase);
  finialBaseGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(0.048, 0.009, 10, 22);
  const glowRing = markNamedPart(makeMesh('lid_solar_beacon_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.lidDomeH + 0.018, lidCenterZ);
  lidOffset.add(glowRing);
  glowRingGeo.dispose();

  const solarGlassGeo = makeLatheProfile([
    [0, 0], [0.046, 0], [0.042, 0.016], [0.024, 0.026], [0, 0.028]
  ], 18);
  const solarGlass = makeMesh('lid_solar_glass_cap', solarGlassGeo, matGlass, false);
  solarGlass.position.set(0, L.lidDomeH + 0.016, lidCenterZ);
  lidOffset.add(solarGlass);
  solarGlassGeo.dispose();

  // 10. Sockets & analytical physics collider
  addSocket('interior_socket', animGroup, [0, L.bodyBotY + L.bodyH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.044, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_trash_can_body',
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