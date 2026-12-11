// Asset: siege_powder_keg | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'siege_powder_keg',
  name: 'Siege Powder Keg',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_explosive', 'openable_container', 'customizable_colorway'],
  sceneTags: ['siege', 'powder', 'keg', 'barrel', 'explosive', 'hazard', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed top powder well for blasting charges or alchemy pickups',
    top_stack: 'Top center of closed iron hatch for stacking small props or lanterns',
    slot_1: 'Burning braided fuse tip anchor for live flame and spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_siege',
      options: ['crimson_siege', 'iron_barrage', 'pirate_tar']
    },
    kegHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.20,
      step: 0.04
    },
    hoopCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 1
    },
    hasSideCluster: {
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
      label: 'Crimson Siege Keg',
      values: { colorway: 'crimson_siege', kegHeight: 0.92, hoopCount: 4, hasSideCluster: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Keg',
      values: { colorway: 'iron_barrage', kegHeight: 0.74, hoopCount: 2, hasSideCluster: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Pirate Powder Cask',
      values: { colorway: 'pirate_tar', kegHeight: 1.16, hoopCount: 4, hasSideCluster: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lit Night Demolition Keg',
      values: { colorway: 'crimson_siege', kegHeight: 0.96, hoopCount: 4, hasSideCluster: true, openAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Ironbound Charge',
      values: { colorway: 'iron_barrage', kegHeight: 1.04, hoopCount: 3, hasSideCluster: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'siege_cannonball_rack',
    'wooden_barricade_spikes',
    'blasting_plunger_detonator',
    'reinforced_ammo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_siege', 'iron_barrage', 'pirate_tar'], 'crimson_siege');
  const kegHeight = clamp(options.kegHeight, 0.72, 1.20, 0.92);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 4);
  const hasSideCluster = options.hasSideCluster !== undefined ? Boolean(options.hasSideCluster) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, kegHeight, hoopCount, hasSideCluster, openAmount, nightMode, scale: scaleVal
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
    crimson_siege: { wood: '#7D4E2B', paint: '#C93B4B', iron: '#3A414A', brass: '#D4A24C', rope: '#C8A97E', powder: '#24272D', ember: '#FF6A1A', stick: '#B8333E' },
    iron_barrage:  { wood: '#5A483A', paint: '#D98A2B', iron: '#323942', brass: '#B8C4D0', rope: '#B8A280', powder: '#1F2227', ember: '#FF9E2C', stick: '#C96F24' },
    pirate_tar:    { wood: '#4D3220', paint: '#2F6FD6', iron: '#2B3038', brass: '#E0AE48', rope: '#C2A378', powder: '#1D2024', ember: '#FF5522', stick: '#A83244' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_siege;

  const S = scaleVal;
  const skidH = 0.052 * S;
  const bodyH = kegHeight * S;
  const yBase = skidH - 0.010 * S;
  const yTop = yBase + bodyH;
  const rBottom = 0.255 * S;
  const rBelly = 0.345 * S;
  const rRim = 0.268 * S;
  const rCavity = 0.195 * S;
  const cavityDepth = 0.115 * S;
  const hoopThick = 0.014 * S;
  const lidThick = 0.036 * S;
  const lidHingeY = yTop + 0.008 * S;
  const lidHingeZ = -(rCavity + 0.022 * S);
  const rMini = 0.145 * S;
  const hMini = 0.42 * S;
  const rStick = 0.036 * S;
  const stickLen = 0.34 * S;

  const L = strictLayout({
    S, skidH, bodyH, yBase, yTop, rBottom, rBelly, rRim, rCavity, cavityDepth,
    hoopThick, lidThick, lidHingeY, lidHingeZ, rMini, hMini, rStick, stickLen,
    hoopCount, hasSideCluster
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_keg_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: weatherVal
  });
  const matPaint = makeMat('mat_keg_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.56, metalness: 0.04, weathering: weatherVal
  });
  const matIron = makeMat('mat_keg_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, weathering: weatherVal
  });
  const matBrass = makeMat('mat_keg_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_keg_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPowder = makeMat('mat_keg_powder', 'stone_mineral', {
    color: pal.powder, roughness: 0.90, metalness: 0.04
  });
  const matStick = makeMat('mat_keg_stick', 'secondary_trim', {
    color: pal.stick, roughness: 0.64, metalness: 0.02
  });
  const matEmber = makeMat('mat_keg_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.14, metalness: 0.12,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.35,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_siege;
    if (matByName.mat_keg_wood) matByName.mat_keg_wood.color.set(p.wood);
    if (matByName.mat_keg_paint) matByName.mat_keg_paint.color.set(p.paint);
    if (matByName.mat_keg_iron) matByName.mat_keg_iron.color.set(p.iron);
    if (matByName.mat_keg_brass) matByName.mat_keg_brass.color.set(p.brass);
    if (matByName.mat_keg_rope) matByName.mat_keg_rope.color.set(p.rope);
    if (matByName.mat_keg_powder) matByName.mat_keg_powder.color.set(p.powder);
    if (matByName.mat_keg_stick) matByName.mat_keg_stick.color.set(p.stick);
    if (matByName.mat_keg_ember) {
      matByName.mat_keg_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_keg_ember, p.ember, 0.35);
      setNightEmissive(matByName.mat_keg_ember, p.ember, 1.55);
    }
  });

  const evalKegR = (u) => {
    const t = clamp(u, 0, 1, 0.5);
    const bulge = Math.sin(t * Math.PI);
    const baseLinear = L.rBottom + (L.rRim - L.rBottom) * t;
    return baseLinear + (L.rBelly - (L.rBottom + L.rRim) * 0.5) * Math.pow(bulge, 0.82);
  };

  // Timber ground skid cradle (flat on y = 0)
  const skidRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.skidH, L.rBottom * 2.18, 0.012 * S, 2, smoothVal));
  const skidTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBottom * 1.92, L.skidH * 0.68, 0.072 * S, 0.010 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`keg_skid_rail_${sx > 0 ? 'l' : 'r'}`, skidRailGeo, matWood));
    rail.position.set(sx * (L.rBottom * 0.68), L.skidH * 0.5, 0);
    animGroup.add(rail);
  }
  for (const sz of [-1, 1]) {
    const tie = makeMesh(`keg_skid_tie_${sz > 0 ? 'f' : 'b'}`, skidTieGeo, matIron);
    tie.position.set(0, L.skidH * 0.42, sz * (L.rBottom * 0.72));
    animGroup.add(tie);
  }
  skidRailGeo.dispose();
  skidTieGeo.dispose();

  // Primary barrel body with watertight recessed top cavity
  const barrelPairs = [[0, 0], [L.rBottom * 0.96, 0]];
  const profileSteps = 12;
  for (let i = 0; i <= profileSteps; i++) {
    const u = i / profileSteps;
    barrelPairs.push([evalKegR(u), u * L.bodyH]);
  }
  barrelPairs.push(
    [L.rRim - 0.012 * S, L.bodyH + 0.014 * S],
    [L.rCavity + 0.018 * S, L.bodyH + 0.014 * S],
    [L.rCavity, L.bodyH - 0.004 * S],
    [L.rCavity * 0.94, L.bodyH - L.cavityDepth],
    [0, L.bodyH - L.cavityDepth]
  );
  const kegGeo = makeLatheProfile(barrelPairs, 20);
  const kegMesh = markNamedPart(makeMesh('keg_body', kegGeo, matWood));
  kegMesh.position.set(0, L.yBase, 0);
  animGroup.add(kegMesh);
  kegGeo.dispose();

  // Painted siege hazard belly band (360-degree focal read)
  const bandPairs = [];
  const bandU0 = 0.36;
  const bandU1 = 0.64;
  bandPairs.push([evalKegR(bandU0) - 0.008 * S, bandU0 * L.bodyH]);
  for (let i = 0; i <= 6; i++) {
    const u = bandU0 + (bandU1 - bandU0) * (i / 6);
    bandPairs.push([evalKegR(u) + 0.007 * S, u * L.bodyH]);
  }
  bandPairs.push([evalKegR(bandU1) - 0.008 * S, bandU1 * L.bodyH]);
  const bandGeo = makeLatheProfile(bandPairs, 20);
  const bandMesh = markNamedPart(makeMesh('keg_hazard_band', bandGeo, matPaint));
  bandMesh.position.set(0, L.yBase, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  // Vertical forged iron reinforcing straps (4 diagonal axes for rich back_34 silhouette)
  for (let si = 0; si < 4; si++) {
    const ang = (si * Math.PI * 0.5) + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const strapPts = [];
    for (let k = 0; k <= 8; k++) {
      const u = 0.06 + 0.88 * (k / 8);
      const r = evalKegR(u) + 0.006 * S;
      strapPts.push([ca * r, L.yBase + u * L.bodyH, sa * r]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.018 * S, 10, 6, {
      profile: 'strap', aspect: 0.42, normalHint: [ca, 0, sa]
    });
    const strap = makeMesh(`keg_vert_strap_${si + 1}`, strapGeo, matIron);
    animGroup.add(strap);
    strapGeo.dispose();
  }

  // Parametric forged iron hoops + 1.5x domed brass rivets
  const hoopFracsMap = {
    2: [0.16, 0.84],
    3: [0.15, 0.50, 0.85],
    4: [0.13, 0.35, 0.65, 0.87]
  };
  const hoopFracs = hoopFracsMap[L.hoopCount] || hoopFracsMap[4];
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const [hi, uFrac] of hoopFracs.entries()) {
    const hHalf = 0.026 * S;
    const yC = L.yBase + uFrac * L.bodyH;
    const rLow = evalKegR(Math.max(0.02, uFrac - 0.03));
    const rMid = evalKegR(uFrac);
    const rHigh = evalKegR(Math.min(0.98, uFrac + 0.03));
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rLow - 0.008 * S, -hHalf],
      [rLow + L.hoopThick, -hHalf * 0.85],
      [rMid + L.hoopThick * 1.15, 0],
      [rHigh + L.hoopThick, hHalf * 0.85],
      [rHigh - 0.008 * S, hHalf]
    ], 20));
    const hoopMesh = markNamedPart(makeMesh(`keg_iron_hoop_${hi + 1}`, hoopGeo, matIron));
    hoopMesh.position.set(0, yC, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    for (let ri = 0; ri < 6; ri++) {
      const rAng = (ri / 6) * Math.PI * 2 + (hi % 2) * (Math.PI / 6);
      const rPos = rMid + L.hoopThick * 1.12;
      const rivet = makeMesh(`keg_rivet_${hi + 1}_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.cos(rAng) * rPos, yC, Math.sin(rAng) * rPos);
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  // Side forged iron lifting brackets & heavy carry rings
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.11 * S, 0.088 * S, 0.008 * S, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(0.056 * S, 0.013 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const rSide = evalKegR(0.54);
    const bracket = makeMesh(`keg_handle_plate_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
    bracket.position.set(sx * (rSide + 0.008 * S), L.yBase + L.bodyH * 0.54, 0);
    animGroup.add(bracket);

    const ring = markNamedPart(makeMesh(`keg_handle_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matBrass));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = 0.22;
    ring.position.set(sx * (rSide + 0.036 * S), L.yBase + L.bodyH * 0.50, 0);
    animGroup.add(ring);
  }
  bracketGeo.dispose();
  ringGeo.dispose();

  // Front brass bung collar & recessed plug on upper belly (+Z)
  const bungY = L.yBase + L.bodyH * 0.76;
  const bungR = evalKegR(0.76);
  const bungCollarGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.016 * S], [0.034 * S, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const bungCollar = markNamedPart(makeMesh('keg_bung_collar', bungCollarGeo, matBrass));
  bungCollar.rotation.x = Math.PI * 0.5;
  bungCollar.position.set(0, bungY, bungR - 0.006 * S);
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const bungPlugGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.024 * S, 0.028 * S], [0, 0.032 * S]
  ], 12);
  const bungPlug = makeMesh('keg_bung_plug', bungPlugGeo, matWood);
  bungPlug.rotation.x = Math.PI * 0.5;
  bungPlug.position.set(0, bungY, bungR + 0.012 * S);
  animGroup.add(bungPlug);
  bungPlugGeo.dispose();

  // Front & rear circular siege hazard stencil decals
  const matFrontStencil = makeCanvasDecal('mat_keg_front_stencil', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#241B18';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    // Stylized flame / bomb burst emblem
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 16, 42, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 68);
    ctx2d.lineTo(cx + 22, cy - 22);
    ctx2d.lineTo(cx - 22, cy - 22);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#241B18';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TNT', cx, cy + 18, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.12 });

  mountSurfaceDecal('keg_front_hazard_decal', bandMesh, matFrontStencil, [0.21 * S, 0.21 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearStencil = makeCanvasDecal('mat_keg_rear_stencil', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#2A221E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F4DFB6';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MK-IV', cx, cy - 14, w * 0.62);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('SIEGE', cx, cy + 24, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.10 });

  mountSurfaceDecal('keg_rear_ordnance_decal', bandMesh, matRearStencil, [0.18 * S, 0.18 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Interior black-powder mound + brass powder scoop inside top recessed well
  const powderGeo = makeSmoothBlob(L.rCavity * 0.86, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.38, scaleZ: 1.0, seed: 13
  });
  const powderMesh = markNamedPart(makeMesh('keg_powder_mound', powderGeo, matPowder));
  powderMesh.position.set(0, L.yTop - L.cavityDepth + 0.042 * S, 0);
  animGroup.add(powderMesh);
  powderGeo.dispose();

  const scoopBowlGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0.006 * S], [0.036 * S, 0.042 * S], [0.028 * S, 0.042 * S], [0.024 * S, 0.012 * S], [0, 0.010 * S]
  ], 12);
  const scoopBowl = makeMesh('keg_powder_scoop', scoopBowlGeo, matBrass);
  scoopBowl.position.set(0.055 * S, L.yTop - L.cavityDepth + 0.068 * S, 0.03 * S);
  scoopBowl.rotation.set(0.45, -0.35, 0.62);
  animGroup.add(scoopBowl);
  scoopBowlGeo.dispose();

  // Hinged top iron powder hatch (lid_pivot at upper-rear rim Z <= 0, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const hatchCenterZ = -L.lidHingeZ;
  const rHatch = L.rCavity + 0.026 * S;

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.11 * S, 10);
  const hingeKnuckle = makeMesh('keg_lid_hinge_knuckle', hingeKnuckleGeo, matIron);
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  hingeKnuckle.position.set(0, 0, 0);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rHatch * 0.92, 0], [rHatch, 0.008 * S],
    [rHatch * 0.96, L.lidThick * 0.75], [rHatch * 0.62, L.lidThick * 1.15], [0, L.lidThick * 1.25]
  ], 20));
  const hatchMesh = markNamedPart(makeMesh('keg_top_hatch', hatchGeo, matIron));
  hatchMesh.position.set(0, 0, hatchCenterZ);
  lidOffset.add(hatchMesh);
  hatchGeo.dispose();

  // Cross iron brace straps + front brass latch on hatch
  const crossStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(rHatch * 1.88, 0.014 * S, 0.034 * S, 0.004 * S, 1, 2.8));
  for (const [ci, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
    const cStrap = makeMesh(`keg_hatch_brace_${ci}`, crossStrapGeo, matBrass);
    cStrap.position.set(0, L.lidThick * 0.95, hatchCenterZ);
    cStrap.rotation.y = rotY;
    lidOffset.add(cStrap);
  }
  crossStrapGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.068 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const latch = makeMesh('keg_hatch_latch', latchGeo, matBrass);
  latch.position.set(0, -0.012 * S, hatchCenterZ + rHatch + 0.006 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // Central brass fuse grommet + S-curved braided fuse + glowing ember tip
  const grommetGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.040 * S, 0.022 * S], [0.028 * S, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const grommet = markNamedPart(makeMesh('keg_fuse_grommet', grommetGeo, matBrass));
  grommet.position.set(0, L.lidThick * 1.08, hatchCenterZ);
  lidOffset.add(grommet);
  grommetGeo.dispose();

  const fusePts = [
    [0, L.lidThick * 1.25, hatchCenterZ],
    [0.018 * S, L.lidThick + 0.11 * S, hatchCenterZ + 0.015 * S],
    [0.085 * S, L.lidThick + 0.18 * S, hatchCenterZ + 0.055 * S],
    [0.145 * S, L.lidThick + 0.145 * S, hatchCenterZ + 0.095 * S]
  ];
  const fuseGeo = makeTaperedTube(fusePts, [0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S], 14, 8, { profile: 'round' });
  const fuseMesh = markNamedPart(makeMesh('keg_fuse_cord', fuseGeo, matRope));
  lidOffset.add(fuseMesh);
  fuseGeo.dispose();

  const fuseTip = fusePts[fusePts.length - 1];
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const emberMesh = markNamedPart(makeMesh('keg_fuse_ember', emberGeo, matEmber, false));
  emberMesh.position.set(fuseTip[0], fuseTip[1], fuseTip[2]);
  emberMesh.rotation.set(0.4, 0.7, 0.3);
  lidOffset.add(emberMesh);
  emberGeo.dispose();

  const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
  for (const [si, dx, dy, dz] of [[1, 0.028, 0.024, 0.010], [2, -0.020, 0.032, -0.014], [3, 0.014, -0.018, 0.026]]) {
    const sp = makeMesh(`keg_fuse_spark_${si}`, sparkGeo, matEmber, false);
    sp.position.set(fuseTip[0] + dx * S, fuseTip[1] + dy * S, fuseTip[2] + dz * S);
    sp.userData.allowFloat = true;
    lidOffset.add(sp);
  }
  sparkGeo.dispose();

  // Optional sum-of-radii spaced side ordnance cluster (mini keg + bundled charges)
  if (L.hasSideCluster) {
    // 1. Mini powder keg on -X, +Z side (flat on y = 0, zero floor lift)
    const distMini = L.rBelly + L.hoopThick + L.rMini + 0.032 * S;
    const miniX = -distMini * 0.78;
    const miniZ = distMini * 0.62;
    const miniPairs = [[0, 0], [L.rMini * 0.84, 0]];
    for (let i = 0; i <= 8; i++) {
      const u = i / 8;
      const rM = L.rMini * (0.84 + 0.16 * Math.sin(u * Math.PI));
      miniPairs.push([rM, u * L.hMini]);
    }
    miniPairs.push([0, L.hMini]);
    const miniGeo = makeLatheProfile(miniPairs, 16);
    const miniKeg = markNamedPart(makeMesh('mini_keg_body', miniGeo, matWood));
    miniKeg.position.set(miniX, 0, miniZ);
    animGroup.add(miniKeg);
    miniGeo.dispose();

    for (const [mhi, mFrac] of [[1, 0.22], [2, 0.78]]) {
      const rMH = L.rMini * (0.84 + 0.16 * Math.sin(mFrac * Math.PI));
      const mHoopGeo = makeLatheProfile([
        [rMH - 0.006 * S, -0.018 * S],
        [rMH + 0.010 * S, -0.014 * S],
        [rMH + 0.010 * S, 0.014 * S],
        [rMH - 0.006 * S, 0.018 * S]
      ], 16);
      const mHoop = makeMesh(`mini_keg_hoop_${mhi}`, mHoopGeo, matIron);
      mHoop.position.set(miniX, mFrac * L.hMini, miniZ);
      animGroup.add(mHoop);
      mHoopGeo.dispose();
    }

    const miniCorkGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.030 * S, 0.032 * S], [0, 0.032 * S]], 10);
    const miniCork = makeMesh('mini_keg_stopper', miniCorkGeo, matBrass);
    miniCork.position.set(miniX, L.hMini - 0.006 * S, miniZ);
    animGroup.add(miniCork);
    miniCorkGeo.dispose();

    const miniFuseGeo = makeTaperedTube([
      [miniX, L.hMini + 0.022 * S, miniZ],
      [miniX - 0.025 * S, L.hMini + 0.085 * S, miniZ + 0.020 * S],
      [miniX - 0.055 * S, L.hMini + 0.068 * S, miniZ + 0.048 * S]
    ], 0.008 * S, 8, 6, { profile: 'round' });
    const miniFuse = makeMesh('mini_keg_fuse', miniFuseGeo, matRope);
    animGroup.add(miniFuse);
    miniFuseGeo.dispose();

    // 2. Pyramid bundle of 3 siege blasting sticks on +X, +Z side (analytical pyramid stacking)
    const bundleX = L.rBelly + L.hoopThick + 0.125 * S;
    const bundleZ = 0.16 * S;
    const bundleYaw = -0.38 + (rand() - 0.5) * 0.06;
    const bundleGroup = markNamedPart(makeOffsetGroup(animGroup, 'siege_charge_bundle', {
      rot: [0, bundleYaw, 0],
      pos: [bundleX, 0, bundleZ]
    }));

    const stickGeo = makeLatheProfile([
      [0, -L.stickLen * 0.5],
      [L.rStick, -L.stickLen * 0.5],
      [L.rStick, L.stickLen * 0.5],
      [0, L.stickLen * 0.5]
    ], 12);
    const yRow1 = L.rStick;
    const yRow2 = L.rStick + L.rStick * Math.sqrt(3);
    const stickOffsets = [
      [-L.rStick * 1.04, yRow1],
      [L.rStick * 1.04, yRow1],
      [0, yRow2]
    ];
    for (const [sti, [ox, oy]] of stickOffsets.entries()) {
      const stick = makeMesh(`charge_stick_${sti + 1}`, stickGeo, matStick);
      stick.rotation.x = Math.PI * 0.5;
      stick.position.set(ox, oy, 0);
      bundleGroup.add(stick);
    }
    stickGeo.dispose();

    // Perimeter tie straps wrapping the 3-stick bundle without cutting through sticks
    const rWrapX = L.rStick * 2.15;
    const yWrapC = L.rStick * 1.48;
    const rWrapY = L.rStick * 1.46;
    for (const [bi, bz] of [[1, -L.stickLen * 0.26], [2, L.stickLen * 0.26]]) {
      const strapRingPts = [];
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        strapRingPts.push([Math.cos(a) * rWrapX, yWrapC + Math.sin(a) * rWrapY, bz]);
      }
      const bStrapGeo = makeTaperedTube(strapRingPts, 0.008 * S, 16, 6, {
        closed: true, profile: 'strap', aspect: 1.8, normalHint: [0, 0, 1]
      });
      const bStrap = makeMesh(`charge_bundle_strap_${bi}`, bStrapGeo, matIron);
      bundleGroup.add(bStrap);
      bStrapGeo.dispose();
    }
  }

  // Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.yTop - L.cavityDepth * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick * 1.35, hatchCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [fuseTip[0], fuseTip[1], fuseTip[2]], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_siege_keg_body',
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