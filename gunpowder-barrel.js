// Asset: gunpowder_barrel | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Coopered explosive keg with hinged powder hatch, forged iron hoops, hazard medallion, and burning fuse.
// Rig: hinge_mechanism (lid_pivot, core_pivot) | Alignment: bottom-only | Pivot: bottom-center

export const meta = {
  id: 'gunpowder_barrel',
  name: 'Gunpowder Barrel',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'destructible_hazard', 'customizable_colorway'],
  sceneTags: ['barrel', 'gunpowder', 'explosive', 'keg', 'hazard', 'destructible', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed top powder cavity for detonators or glowing hazard pickups',
    top_stack: 'Top center of hinged barrel hatch for stacking small props or lanterns',
    fuse_fx: 'Tip of braided fuse cord for spark, smoke, or ignition VFX attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_powder',
      options: ['crimson_powder', 'pirate_oak', 'hazard_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.75,
      max: 1.15,
      step: 0.05
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 1
    },
    hasSideCharge: {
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
      label: 'Crimson Powder Keg',
      values: { colorway: 'crimson_powder', accentColor: '', barrelHeight: 0.95, hoopCount: 4, hasSideCharge: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Pirate Keg',
      values: { colorway: 'pirate_oak', accentColor: '', barrelHeight: 0.75, hoopCount: 2, hasSideCharge: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Siege Cask',
      values: { colorway: 'hazard_steel', accentColor: '', barrelHeight: 1.15, hoopCount: 4, hasSideCharge: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Lit Night Fuse Keg',
      values: { colorway: 'crimson_powder', accentColor: '#FF9E2C', barrelHeight: 1.00, hoopCount: 3, hasSideCharge: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Oak Powder Cask',
      values: { colorway: 'pirate_oak', accentColor: '#FF3B6B', barrelHeight: 0.90, hoopCount: 3, hasSideCharge: false, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'dynamite_bundle_pack',
    'wooden_supply_crate',
    'brass_plunger_detonator',
    'iron_cannonball_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_powder', 'pirate_oak', 'hazard_steel'], 'crimson_powder');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.75, 1.15, 0.95);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 4);
  const hasSideCharge = options.hasSideCharge !== undefined ? Boolean(options.hasSideCharge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasSideCharge, openAmount, nightMode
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
    crimson_powder: {
      wood: '#8D4933', woodDark: '#6A3121', stripe: '#C93B4B',
      iron: '#3A414A', brass: '#D4A24C', rope: '#C8A97E',
      charge: '#C93B4B', ember: '#FF9E2C', badgeBg: '#2B1B18'
    },
    pirate_oak: {
      wood: '#9C6B3F', woodDark: '#6E4726', stripe: '#B84233',
      iron: '#343B44', brass: '#DFAD52', rope: '#D4BC94',
      charge: '#B53838', ember: '#FF7A1A', badgeBg: '#332216'
    },
    hazard_steel: {
      wood: '#5E6672', woodDark: '#434A54', stripe: '#E0A82E',
      iron: '#2E343D', brass: '#C79642', rope: '#B89E78',
      charge: '#D94336', ember: '#FF5E1A', badgeBg: '#22262C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_powder;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = barrelHeight / 0.95;
  const rEnd = 0.255 * S;
  const rBelly = 0.328 * S;
  const rRimInner = 0.212 * S;
  const chimeH = 0.044 * S;
  const cavityDepth = 0.145 * S;
  const hoopThick = 0.015 * S;
  const lidThick = 0.036 * S;
  const lidY = barrelHeight - chimeH * 0.42;
  const lidHingeZ = -rRimInner * 0.90;
  const rBadge = 0.118 * S;
  const rStick = 0.026 * S;

  const L = strictLayout({
    S, barrelHeight, hoopCount, hasSideCharge,
    rEnd, rBelly, rRimInner, chimeH, cavityDepth,
    hoopThick, lidThick, lidY, lidHingeZ, rBadge, rStick
  });

  const evalBarrelR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    return L.rEnd + (L.rBelly - L.rEnd) * Math.sin(t * Math.PI);
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStripe = makeMat('mat_barrel_stripe', 'primary_surface', {
    color: pal.stripe, roughness: 0.50, metalness: 0.04, weathering: 'subtle'
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPowder = makeMat('mat_barrel_powder', 'stone_mineral', {
    color: '#252930', roughness: 0.90, metalness: 0.02
  });
  const matRope = makeMat('mat_barrel_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
  });
  const matCharge = makeMat('mat_barrel_charge', 'secondary_trim', {
    color: pal.charge, roughness: 0.48, metalness: 0.04
  });
  const matLeather = makeMat('mat_barrel_leather', 'cloth_accent', {
    color: '#5A3A22', roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matEmber = makeMat('mat_barrel_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_powder;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_stripe) matByName.mat_barrel_stripe.color.set(p.stripe);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_rope) matByName.mat_barrel_rope.color.set(p.rope);
    if (matByName.mat_barrel_charge) matByName.mat_barrel_charge.color.set(p.charge);
    if (matByName.mat_barrel_ember) {
      matByName.mat_barrel_ember.color.set(eHex);
      setDayEmissive(matByName.mat_barrel_ember, eHex, 0.45);
      setNightEmissive(matByName.mat_barrel_ember, eHex, 1.65);
    }
  });

  // Primary barrel body with watertight floor & true hollow upper powder cavity
  const bodyProfile = [
    [0, 0.012 * S],
    [L.rEnd * 0.88, 0.012 * S],
    [L.rEnd * 0.96, 0.0],
    [L.rEnd, 0.018 * S]
  ];
  const bodySteps = 10;
  for (let i = 1; i <= bodySteps; i++) {
    const u = i / bodySteps;
    const y = 0.018 * S + (L.barrelHeight - 0.036 * S) * u;
    bodyProfile.push([evalBarrelR(u), y]);
  }
  bodyProfile.push(
    [L.rEnd * 0.985, L.barrelHeight],
    [L.rRimInner + 0.012 * S, L.barrelHeight],
    [L.rRimInner, L.barrelHeight - 0.012 * S],
    [L.rRimInner, L.barrelHeight - L.cavityDepth],
    [0, L.barrelHeight - L.cavityDepth]
  );
  const bodyGeo = makeLatheProfile(bodyProfile, 24, null, 38);
  const bodyMesh = markNamedPart(makeMesh('barrel_body', bodyGeo, matWood));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Coopered wood stave ribs around circumference for crisp stylized silhouette
  const staveCount = 12;
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2 + (rand() - 0.5) * 0.015;
    const pts = [];
    for (let k = 0; k <= 6; k++) {
      const u = 0.04 + (k / 6) * 0.92;
      const rad = evalBarrelR(u) + 0.002 * S;
      pts.push([Math.sin(ang) * rad, u * L.barrelHeight, Math.cos(ang) * rad]);
    }
    const staveGeo = makeTaperedTube(pts, 0.016 * S, 8, 5, {
      profile: 'd_trim', aspect: 0.42, normalHint: [Math.sin(ang), 0, Math.cos(ang)]
    });
    const staveMesh = makeMesh(`barrel_stave_${i + 1}`, staveGeo, i % 2 === 0 ? matWoodDark : matWood);
    animGroup.add(staveMesh);
    staveGeo.dispose();
  }

  // Painted mid-belly hazard stripe band
  const stripeU0 = 0.41;
  const stripeU1 = 0.59;
  const stripeProfile = [
    [evalBarrelR(stripeU0) - 0.006 * S, stripeU0 * L.barrelHeight],
    [evalBarrelR(stripeU0) + 0.005 * S, stripeU0 * L.barrelHeight + 0.005 * S],
    [evalBarrelR(0.50) + 0.006 * S, 0.50 * L.barrelHeight],
    [evalBarrelR(stripeU1) + 0.005 * S, stripeU1 * L.barrelHeight - 0.005 * S],
    [evalBarrelR(stripeU1) - 0.006 * S, stripeU1 * L.barrelHeight]
  ];
  const stripeGeo = makeLatheProfile(stripeProfile, 24, null, 32);
  const stripeMesh = markNamedPart(makeMesh('barrel_hazard_band', stripeGeo, matStripe));
  animGroup.add(stripeMesh);
  stripeGeo.dispose();

  // Heavy forged iron base chime guard ring
  const baseRingProfile = [
    [L.rEnd * 0.90, 0.0],
    [L.rEnd + 0.010 * S, 0.0],
    [L.rEnd + 0.012 * S, 0.028 * S],
    [L.rEnd - 0.004 * S, 0.036 * S],
    [L.rEnd * 0.90, 0.024 * S]
  ];
  const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseRingProfile, 24, null, 35));
  const baseRing = markNamedPart(makeMesh('barrel_base_ring', baseRingGeo, matIron));
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  // Dynamic iron hoops & domed brass rivets
  const hoopLayouts = {
    2: [0.16, 0.84],
    3: [0.15, 0.50, 0.85],
    4: [0.13, 0.34, 0.66, 0.87]
  };
  const hoopPositions = hoopLayouts[L.hoopCount] || hoopLayouts[4];
  const rivetGeo = new THREE.SphereGeometry(0.0105 * S, 7, 5);
  const rivetAngles = [0.45, 1.50, 2.55, 3.60, 4.65, 5.70];

  for (let hi = 0; hi < hoopPositions.length; hi++) {
    const uMid = hoopPositions[hi];
    const halfBand = 0.024 * S;
    const yBot = uMid * L.barrelHeight - halfBand;
    const yTop = uMid * L.barrelHeight + halfBand;
    const rBot = evalBarrelR(yBot / L.barrelHeight);
    const rMid = evalBarrelR(uMid);
    const rTop = evalBarrelR(yTop / L.barrelHeight);

    const hProf = [
      [rBot - 0.008 * S, yBot],
      [rBot + L.hoopThick, yBot + 0.004 * S],
      [rMid + L.hoopThick + 0.002 * S, uMid * L.barrelHeight],
      [rTop + L.hoopThick, yTop - 0.004 * S],
      [rTop - 0.008 * S, yTop]
    ];
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hProf, 24, null, 30));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hi + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    for (let ri = 0; ri < rivetAngles.length; ri++) {
      const a = rivetAngles[ri] + hi * 0.22;
      const rr = rMid + L.hoopThick + 0.003 * S;
      const riv = makeMesh(`barrel_hoop_${hi + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.sin(a) * rr, uMid * L.barrelHeight, Math.cos(a) * rr);
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // Heaped black gunpowder inside recessed top cavity
  const powderGeo = makeSmoothBlob(L.rRimInner * 0.88, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
  });
  const powderMesh = markNamedPart(makeMesh('barrel_gunpowder_fill', powderGeo, matPowder));
  powderMesh.position.set(0, L.barrelHeight - L.cavityDepth + 0.048 * S, 0);
  animGroup.add(powderMesh);
  powderGeo.dispose();

  const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.022 * S, 0)));
  for (const [ci, cx, cy, cz] of [[1, -0.06, 0.015, 0.04], [2, 0.07, 0.012, -0.05], [3, -0.02, 0.022, -0.06]]) {
    const chunk = makeMesh(`barrel_powder_chunk_${ci}`, chunkGeo, matPowder);
    chunk.position.set(cx * S, L.barrelHeight - L.cavityDepth + 0.072 * S + cy * S, cz * S);
    chunk.rotation.set(ci * 0.5, ci * 0.8, ci * 0.3);
    animGroup.add(chunk);
  }
  chunkGeo.dispose();

  // Front circular iron-rimmed hazard medallion + 256px canvas decal
  const badgeProf = [
    [0, 0],
    [L.rBadge * 0.96, 0],
    [L.rBadge, 0.008 * S],
    [L.rBadge, 0.022 * S],
    [L.rBadge * 0.88, 0.026 * S],
    [L.rBadge * 0.84, 0.018 * S],
    [0, 0.018 * S]
  ];
  const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile(badgeProf, 20, null, 35));
  badgeGeo.rotateX(Math.PI * 0.5);
  const badgeMesh = markNamedPart(makeMesh('barrel_front_badge', badgeGeo, matIron));
  badgeMesh.position.set(0, L.barrelHeight * 0.50, L.rBelly - 0.004 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_barrel_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF5238';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.quadraticCurveTo(w * 0.70, h * 0.44, w * 0.62, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.72, w * 0.38, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.30, h * 0.44, w * 0.5, h * 0.16);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFD166';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.51, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOOM', w * 0.5, h * 0.79, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.18 });
  mountSurfaceDecal('barrel_hazard_decal', badgeMesh, matHazardDecal, [L.rBadge * 1.62, L.rBadge * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear brass inspection plate & front rim latch catch (4-view detail)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const rearPlate = markNamedPart(makeMesh('barrel_rear_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.barrelHeight * 0.50, -(L.rBelly + 0.002 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.028 * S, 0.007 * S, 1, 3.0));
  const frontCatch = markNamedPart(makeMesh('barrel_front_latch_catch', catchGeo, matBrass));
  frontCatch.position.set(0, L.lidY - 0.032 * S, L.rEnd + 0.008 * S);
  animGroup.add(frontCatch);
  catchGeo.dispose();

  // Hinged top hatch lid (lid_pivot at upper-rear rim, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const rLid = L.rRimInner + 0.016 * S;
  const lidProf = [
    [0, 0],
    [rLid * 0.94, 0],
    [rLid, 0.007 * S],
    [rLid, L.lidThick - 0.007 * S],
    [rLid * 0.92, L.lidThick],
    [0, L.lidThick]
  ];
  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidProf, 22, null, 35));
  const lidMesh = markNamedPart(makeMesh('barrel_lid', lidGeo, matWoodDark));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Iron hinge knuckle & cross-strap on lid
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.12 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  const hingeKnuckle = makeMesh('barrel_lid_hinge_knuckle', hingeKnuckleGeo, matIron);
  hingeKnuckle.position.set(0, 0.012 * S, 0);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, rLid * 1.96, 0.006 * S, 1, 3.0));
  const lidStrap = markNamedPart(makeMesh('barrel_lid_strap', strapGeo, matIron));
  lidStrap.position.set(0, L.lidThick + 0.004 * S, lidCenterZ);
  lidOffset.add(lidStrap);
  strapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.072 * S, 0.018 * S, 0.006 * S, 1, 3.0));
  const lidHasp = makeMesh('barrel_lid_hasp', haspGeo, matBrass);
  lidHasp.position.set(0, -0.012 * S, lidCenterZ + rLid + 0.012 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // Brass fuse grommet, braided hemp fuse & glowing ember core_pivot
  const grommetProf = [
    [0, 0],
    [0.036 * S, 0],
    [0.038 * S, 0.014 * S],
    [0.028 * S, 0.030 * S],
    [0, 0.030 * S]
  ];
  const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile(grommetProf, 14, null, 35));
  const fuseBaseX = 0.052 * S;
  const fuseBaseZ = lidCenterZ + 0.028 * S;
  const grommet = markNamedPart(makeMesh('barrel_fuse_grommet', grommetGeo, matBrass));
  grommet.position.set(fuseBaseX, L.lidThick - 0.004 * S, fuseBaseZ);
  lidOffset.add(grommet);
  grommetGeo.dispose();

  const fusePts = [
    [fuseBaseX, L.lidThick + 0.018 * S, fuseBaseZ],
    [fuseBaseX + 0.014 * S, L.lidThick + 0.095 * S, fuseBaseZ + 0.022 * S],
    [fuseBaseX + 0.058 * S, L.lidThick + 0.145 * S, fuseBaseZ + 0.068 * S],
    [fuseBaseX + 0.092 * S, L.lidThick + 0.118 * S, fuseBaseZ + 0.112 * S]
  ];
  const fuseGeo = makeTaperedTube(fusePts, [0.013 * S, 0.011 * S, 0.010 * S, 0.008 * S], 14, 7, { profile: 'round' });
  const fuseMesh = markNamedPart(makeMesh('barrel_fuse_cord', fuseGeo, matRope));
  lidOffset.add(fuseMesh);
  fuseGeo.dispose();

  const fuseTip = fusePts[fusePts.length - 1];
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lidOffset, fuseTip, {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 2.4 }
  }));
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const emberMesh = markNamedPart(makeMesh('barrel_fuse_ember', emberGeo, matEmber, false));
  corePivot.add(emberMesh);
  emberGeo.dispose();

  const sparkGeo = makeFaceted(new THREE.TetrahedronGeometry(0.011 * S, 0));
  for (const [si, sx, sy, sz] of [[1, 0.022, 0.018, 0.012], [2, -0.018, 0.024, -0.010], [3, 0.006, 0.030, -0.018]]) {
    const sp = makeMesh(`barrel_fuse_spark_${si}`, sparkGeo, matEmber, false);
    sp.position.set(sx * S, sy * S, sz * S);
    sp.userData.allowFloat = true;
    corePivot.add(sp);
  }
  sparkGeo.dispose();

  // Side forged carry handles & optional strapped blasting charge + spare fuse coil
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.064 * S, 0.068 * S, 0.006 * S, 1, 3.0));
  const ringGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 14);
  const handleSides = L.hasSideCharge ? [-1] : [-1, 1];
  for (const sx of handleSides) {
    const tag = sx > 0 ? 'l' : 'r';
    const bMesh = makeMesh(`barrel_handle_bracket_${tag}`, bracketGeo, matIron);
    bMesh.position.set(sx * (L.rBelly + 0.002 * S), L.barrelHeight * 0.52, 0);
    animGroup.add(bMesh);

    const rMesh = makeMesh(`barrel_handle_ring_${tag}`, ringGeo, matBrass);
    rMesh.rotation.y = Math.PI * 0.5;
    rMesh.position.set(sx * (L.rBelly + 0.018 * S), L.barrelHeight * 0.48, 0);
    animGroup.add(rMesh);
  }
  bracketGeo.dispose();
  ringGeo.dispose();

  if (L.hasSideCharge) {
    // Strapped 3-stick blasting charge on +X side (strictly outside barrel belly + hoop)
    const chargeCenterX = L.rBelly + L.hoopThick + L.rStick * 1.45 + 0.010 * S;
    const chargeCenterY = L.barrelHeight * 0.50;
    const stickH = 0.28 * S;
    const stickProf = [
      [0, -stickH * 0.5],
      [L.rStick * 0.85, -stickH * 0.5],
      [L.rStick, -stickH * 0.44],
      [L.rStick, stickH * 0.44],
      [L.rStick * 0.85, stickH * 0.5],
      [0, stickH * 0.5]
    ];
    const stickGeo = makeLatheProfile(stickProf, 12, null, 35);
    const stickOffsets = [
      [0, -L.rStick * 1.08],
      [0, L.rStick * 1.08],
      [L.rStick * 1.82, 0]
    ];
    for (let si = 0; si < stickOffsets.length; si++) {
      const [ox, oz] = stickOffsets[si];
      const st = makeMesh(`barrel_side_charge_stick_${si + 1}`, stickGeo, matCharge);
      st.position.set(chargeCenterX + ox, chargeCenterY, oz);
      animGroup.add(st);

      const tailPts = [
        [chargeCenterX + ox, chargeCenterY + stickH * 0.46, oz],
        [chargeCenterX + ox * 0.5 - 0.015 * S, chargeCenterY + stickH * 0.66, oz * 0.4],
        [L.rBelly - 0.015 * S, chargeCenterY + stickH * 0.74, 0]
      ];
      const tailGeo = makeTaperedTube(tailPts, 0.0055 * S, 8, 5, { profile: 'round' });
      const tailMesh = makeMesh(`barrel_side_charge_tail_${si + 1}`, tailGeo, matRope);
      animGroup.add(tailMesh);
      tailGeo.dispose();
    }
    stickGeo.dispose();

    // Twin leather cinch straps & brass mounting cleats bridging charge to barrel
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.095 * S, 0.005 * S, 1, 3.0));
    for (const [ci, cy] of [[1, chargeCenterY - stickH * 0.24], [2, chargeCenterY + stickH * 0.24]]) {
      const cleat = makeMesh(`barrel_charge_cleat_${ci}`, cleatGeo, matBrass);
      cleat.position.set(L.rBelly + 0.018 * S, cy, 0);
      animGroup.add(cleat);

      const strapPts = [];
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        strapPts.push([
          chargeCenterX + L.rStick * 0.58 + Math.cos(a) * (L.rStick * 2.18),
          cy,
          Math.sin(a) * (L.rStick * 2.38)
        ]);
      }
      const cStrapGeo = makeTaperedTube(strapPts, 0.009 * S, 18, 5, {
        closed: true, profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0]
      });
      const cStrap = makeMesh(`barrel_charge_strap_${ci}`, cStrapGeo, matLeather);
      animGroup.add(cStrap);
      cStrapGeo.dispose();
    }
    cleatGeo.dispose();

    // Spare coiled fuse hanging from an upper iron hook on -X side
    const hookY = L.barrelHeight * 0.74;
    const hookX = -(evalBarrelR(0.74) + L.hoopThick);
    const hookPts = [
      [hookX + 0.028 * S, hookY, 0],
      [hookX - 0.028 * S, hookY, 0],
      [hookX - 0.036 * S, hookY + 0.024 * S, 0]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.009 * S, 8, 6, { profile: 'round' });
    const hookMesh = markNamedPart(makeMesh('barrel_spare_fuse_hook', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 18);
    coilGeo.rotateY(Math.PI * 0.5);
    const coilMesh = markNamedPart(makeMesh('barrel_spare_fuse_coil', coilGeo, matRope));
    coilMesh.position.set(hookX - 0.022 * S, hookY - 0.044 * S, 0);
    coilMesh.rotation.z = 0.14;
    animGroup.add(coilMesh);
    coilGeo.dispose();
  }

  // Standard sockets & analytical physics collider
  addSocket('interior_socket', animGroup, [0, L.barrelHeight - L.cavityDepth * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.012 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('fuse_fx', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrel_body',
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