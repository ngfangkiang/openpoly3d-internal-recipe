// Asset: moor_rope | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Coiled nautical mooring hawser with spliced eye-shackle, optional cast-iron dock bollard & brass harbor beacon.
// Archetype: #11 interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'moor_rope',
  name: 'Harbor Mooring Rope',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'harbor_dock_prop', 'nautical_tether', 'customizable_colorway'],
  sceneTags: ['harbor', 'dock', 'rope', 'mooring', 'nautical', 'fishing', 'pier', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the coiled mooring rope for resting lanterns, buckets, or small props',
    slot_1: 'Front forged shackle eye for attaching chains, tow lines, or harbor marker tags',
    slot_2: 'Upper bollard cap or coil crown anchor for mounting seagulls, beacons, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'manila_hemp',
      options: ['manila_hemp', 'navy_braid', 'crimson_wharf']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ropeThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.036,
      min: 0.028,
      max: 0.048,
      step: 0.004
    },
    coilTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasBollard: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Manila Dock Bollard',
      values: { colorway: 'manila_hemp', accentColor: '', ropeThickness: 0.036, coilTiers: 3, hasBollard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Coil',
      values: { colorway: 'navy_braid', accentColor: '', ropeThickness: 0.028, coilTiers: 2, hasBollard: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Wharf Hawser',
      values: { colorway: 'crimson_wharf', accentColor: '', ropeThickness: 0.048, coilTiers: 4, hasBollard: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pier Beacon',
      values: { colorway: 'navy_braid', accentColor: '#FF9E2C', ropeThickness: 0.040, coilTiers: 3, hasBollard: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Standalone Coil',
      values: { colorway: 'manila_hemp', accentColor: '#00E5FF', ropeThickness: 0.044, coilTiers: 4, hasBollard: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_dock_pier_post',
    'brass_harbor_lantern',
    'cozy_fishing_tackle_box',
    'lifebuoy_ring_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['manila_hemp', 'navy_braid', 'crimson_wharf'], 'manila_hemp');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ropeThickness = clamp(options.ropeThickness, 0.028, 0.048, 0.036);
  const coilTiers = clampInt(options.coilTiers, 2, 4, 3);
  const hasBollard = options.hasBollard !== undefined ? Boolean(options.hasBollard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ropeThickness, coilTiers, hasBollard, nightMode, scale: scaleVal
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
    manila_hemp:   { rope: '#C8A56E', whip: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', wood: '#8B5A32', glow: '#FF9E2C' },
    navy_braid:    { rope: '#3A5A82', whip: '#2A3342', iron: '#363E49', brass: '#DFB35C', wood: '#7D512D', glow: '#00E5FF' },
    crimson_wharf: { rope: '#A64642', whip: '#4A2C22', iron: '#3D424B', brass: '#E2B24E', wood: '#6E4726', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.manila_hemp;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rRope = ropeThickness * S;
  const rCoilInner = (0.095 + ropeThickness * 0.65) * S;
  const rCoilOuter = rCoilInner + rRope * 4.25;
  const tierStepY = rRope * 1.62;
  const coilTopY = rRope + (coilTiers - 1) * tierStepY + rRope;
  const bollardX = hasBollard ? -0.23 * S : 0;
  const bollardZ = hasBollard ? -0.17 * S : 0;
  const coilX = hasBollard ? 0.21 * S : 0;
  const coilZ = hasBollard ? 0.11 * S : 0;
  const flangeW = 0.34 * S;
  const flangeH = 0.034 * S;
  const bollardH = 0.44 * S;
  const rBollardBase = 0.122 * S;
  const rBollardWaist = 0.086 * S;
  const rBollardCap = 0.132 * S;
  const shackleTipX = coilX - 0.06 * S;
  const shackleTipZ = coilZ + rCoilOuter + 0.19 * S;

  const L = strictLayout({
    S, rRope, rCoilInner, rCoilOuter, tierStepY, coilTopY,
    bollardX, bollardZ, coilX, coilZ,
    flangeW, flangeH, bollardH, rBollardBase, rBollardWaist, rBollardCap,
    shackleTipX, shackleTipZ, coilTiers, hasBollard
  });

  const matRope = makeMat('mat_moor_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.55,
    weathering: roleProfile.weatheringPreset
  });
  const matWhip = makeMat('mat_rope_whipping', 'cloth_accent', {
    color: pal.whip,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.40
  });
  const matWood = makeMat('mat_dock_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_bollard_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.manila_hemp;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_moor_rope) matByName.mat_moor_rope.color.set(p.rope);
    if (matByName.mat_rope_whipping) matByName.mat_rope_whipping.color.set(p.whip);
    if (matByName.mat_dock_wood) matByName.mat_dock_wood.color.set(p.wood);
    if (matByName.mat_bollard_iron) matByName.mat_bollard_iron.color.set(p.iron);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.18);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.45);
    }
  });

  const coilGroup = makeGroup('moor_coil_group');
  animGroup.add(coilGroup);

  const tubeSeg = lodSeg(42, 24);
  const radSeg = lodSeg(8, 6);

  for (let t = 0; t < L.coilTiers; t++) {
    const pts = [];
    const turns = Math.max(1.15, 2.05 - t * 0.28);
    const segs = 36;
    const rStart = L.rCoilInner + t * L.rRope * 0.35;
    const rEnd = L.rCoilOuter - t * L.rRope * 0.42;
    const baseY = L.rRope + t * L.tierStepY;
    const phase = t * 1.15;

    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const ang = phase + u * turns * Math.PI * 2;
      const rCur = rStart + (rEnd - rStart) * u;
      const organicY = t === 0 ? 0 : Math.sin(ang * 2.0 + t) * L.rRope * 0.12;
      pts.push([
        L.coilX + Math.cos(ang) * rCur,
        baseY + organicY,
        L.coilZ + Math.sin(ang) * rCur
      ]);
    }

    const coilGeo = makeTaperedTube(pts, L.rRope * (1.0 - t * 0.03), tubeSeg, radSeg, {
      profile: 'round',
      capEnds: true
    });
    const coilMesh = markNamedPart(makeMesh(`rope_coil_tier_${t + 1}`, coilGeo, matRope));
    coilGroup.add(coilMesh);
    coilGeo.dispose();
  }

  const eyePts = [
    [L.coilX + 0.04 * S, L.rRope * 1.05, L.coilZ + L.rCoilOuter - L.rRope * 0.5],
    [L.coilX + 0.02 * S, L.rRope * 1.02, L.coilZ + L.rCoilOuter + 0.06 * S],
    [L.shackleTipX + 0.075 * S, L.rRope * 1.0, L.shackleTipZ - 0.05 * S],
    [L.shackleTipX, L.rRope * 1.0, L.shackleTipZ],
    [L.shackleTipX - 0.075 * S, L.rRope * 1.0, L.shackleTipZ - 0.05 * S],
    [L.coilX - 0.07 * S, L.rRope * 1.02, L.coilZ + L.rCoilOuter + 0.05 * S],
    [L.coilX - 0.06 * S, L.rRope * 1.05, L.coilZ + L.rCoilOuter - L.rRope * 0.4]
  ];
  const eyeGeo = makeTaperedTube(eyePts, L.rRope * 0.92, lodSeg(26, 16), radSeg, {
    profile: 'round',
    capEnds: true
  });
  const eyeMesh = markNamedPart(makeMesh('rope_spliced_eye', eyeGeo, matRope));
  coilGroup.add(eyeMesh);
  eyeGeo.dispose();

  const whipSleeveGeo = makeLatheProfile([
    [0, -0.052 * S],
    [L.rRope * 1.18, -0.048 * S],
    [L.rRope * 1.24, 0],
    [L.rRope * 1.18, 0.048 * S],
    [0, 0.052 * S]
  ], lodSeg(14, 10));
  const whipSleeve = markNamedPart(makeMesh('eye_splice_whipping', whipSleeveGeo, matWhip));
  whipSleeve.position.set(L.shackleTipX + 0.02 * S, L.rRope * 1.04, L.coilZ + L.rCoilOuter + 0.04 * S);
  whipSleeve.rotation.x = Math.PI * 0.5;
  whipSleeve.rotation.z = 0.22;
  coilGroup.add(whipSleeve);
  whipSleeveGeo.dispose();

  const bandTorusGeo = new THREE.TorusGeometry(L.rRope * 1.24, 0.0065 * S, 6, 14);
  for (const [bIdx, bOff] of [[1, -0.032 * S], [2, 0], [3, 0.032 * S]]) {
    const ring = makeMesh(`whipping_brass_ring_${bIdx}`, bandTorusGeo, matBrass);
    ring.position.set(
      whipSleeve.position.x - bOff * Math.sin(0.22),
      whipSleeve.position.y,
      whipSleeve.position.z + bOff * Math.cos(0.22)
    );
    ring.rotation.y = -0.22;
    coilGroup.add(ring);
  }
  bandTorusGeo.dispose();

  const thimbleGeo = new THREE.TorusGeometry(0.036 * S, 0.011 * S, 8, 16);
  const thimbleMesh = markNamedPart(makeMesh('eye_steel_thimble', thimbleGeo, matBrass));
  thimbleMesh.position.set(L.shackleTipX, L.rRope * 1.0, L.shackleTipZ - 0.025 * S);
  thimbleMesh.rotation.x = Math.PI * 0.5;
  coilGroup.add(thimbleMesh);
  thimbleGeo.dispose();

  const shackleBowGeo = new THREE.TorusGeometry(0.044 * S, 0.012 * S, 8, 16, Math.PI * 1.35);
  const shackleBow = markNamedPart(makeMesh('forged_shackle_bow', shackleBowGeo, matIron));
  shackleBow.position.set(L.shackleTipX, L.rRope * 0.96, L.shackleTipZ + 0.032 * S);
  shackleBow.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.82);
  coilGroup.add(shackleBow);
  shackleBowGeo.dispose();

  const shacklePinGeo = makeLatheProfile([
    [0, -0.056 * S],
    [0.013 * S, -0.054 * S],
    [0.013 * S, 0.042 * S],
    [0.022 * S, 0.044 * S],
    [0.022 * S, 0.062 * S],
    [0, 0.066 * S]
  ], 10);
  const shacklePin = makeMesh('forged_shackle_pin', shacklePinGeo, matBrass);
  shacklePin.position.set(L.shackleTipX, L.rRope * 0.96, L.shackleTipZ + 0.008 * S);
  shacklePin.rotation.z = Math.PI * 0.5;
  coilGroup.add(shacklePin);
  shacklePinGeo.dispose();

  const knotX = L.coilX + L.rCoilOuter * 0.86;
  const knotZ = L.coilZ - L.rCoilOuter * 0.62;
  const knotCoreGeo = makeSmoothBlob(L.rRope * 1.48, {
    wSeg: 12, hSeg: 8, amp: 0.08, freq: 3.2, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05, seed: 19
  });
  const knotCore = markNamedPart(makeMesh('monkeys_fist_knot', knotCoreGeo, matRope));
  knotCore.position.set(knotX, L.rRope * 1.38, knotZ);
  coilGroup.add(knotCore);
  knotCoreGeo.dispose();

  const knotWrapGeo = new THREE.TorusGeometry(L.rRope * 1.42, L.rRope * 0.34, 6, 14);
  for (const [kwIdx, rx, ry] of [[1, 0, 0], [2, Math.PI * 0.5, 0], [3, 0, Math.PI * 0.5]]) {
    const kw = makeMesh(`monkeys_fist_wrap_${kwIdx}`, knotWrapGeo, matWhip);
    kw.position.set(knotX, L.rRope * 1.38, knotZ);
    kw.rotation.set(rx, ry, 0.18 * kwIdx);
    coilGroup.add(kw);
  }
  knotWrapGeo.dispose();

  const fidGeo = makeLatheProfile([
    [0, 0],
    [0.008 * S, 0.02 * S],
    [0.019 * S, 0.14 * S],
    [0.025 * S, 0.24 * S],
    [0.029 * S, 0.28 * S],
    [0.022 * S, 0.31 * S],
    [0, 0.32 * S]
  ], 12);
  const marlinespike = markNamedPart(makeMesh('oak_marlinespike_fid', fidGeo, matWood));
  marlinespike.position.set(L.coilX - L.rCoilOuter * 0.55, L.coilTopY - L.rRope * 0.45, L.coilZ + 0.05 * S);
  marlinespike.rotation.set(0.36, 0.42 + (rand() - 0.5) * 0.08, -1.24);
  coilGroup.add(marlinespike);
  fidGeo.dispose();

  const fidCollar = makeMesh('fid_brass_ferrule', new THREE.TorusGeometry(0.026 * S, 0.006 * S, 6, 12), matBrass);
  fidCollar.position.set(L.coilX - L.rCoilOuter * 0.26, L.coilTopY - L.rRope * 0.25, L.coilZ + 0.02 * S);
  fidCollar.rotation.set(0.36, 0.42, -1.24 + Math.PI * 0.5);
  coilGroup.add(fidCollar);

  const strapAngles = [0.65, 2.75, 4.75];
  const strapH = L.coilTopY - L.rRope * 0.15;
  const strapR = (L.rCoilOuter - L.rCoilInner) * 0.5 + L.rRope * 0.98;
  const strapCenterR = (L.rCoilOuter + L.rCoilInner) * 0.5;
  for (const [sIdx, sAng] of strapAngles.entries()) {
    const strapPts = [];
    const steps = 16;
    const cx = L.coilX + Math.cos(sAng) * strapCenterR;
    const cz = L.coilZ + Math.sin(sAng) * strapCenterR;
    const cy = L.rRope * 0.4 + strapH * 0.5;
    for (let k = 0; k < steps; k++) {
      const th = (k / steps) * Math.PI * 2;
      const radialOff = Math.cos(th) * strapR;
      const yOff = Math.sin(th) * (strapH * 0.54);
      strapPts.push([
        cx + Math.cos(sAng) * radialOff,
        Math.max(0.008 * S, cy + yOff),
        cz + Math.sin(sAng) * radialOff
      ]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 18, 6, {
      profile: 'strap',
      aspect: 1.8,
      closed: true
    });
    const strapMesh = makeMesh(`coil_lashing_strap_${sIdx + 1}`, strapGeo, matWhip);
    coilGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.6));
    const buckle = makeMesh(`coil_strap_buckle_${sIdx + 1}`, buckleGeo, matBrass);
    buckle.position.set(cx, L.coilTopY + 0.004 * S, cz);
    buckle.rotation.y = -sAng;
    coilGroup.add(buckle);
    buckleGeo.dispose();
  }

  const matTagDecal = makeCanvasDecal('mat_harbor_tag_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: '#2B3A4E',
      primaryColor: '#E6C27A',
      accentColor: '#FFF6E5'
    });
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BERTH 04', w * 0.5, h * 0.80, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  const tagBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.075 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  const tagBoard = markNamedPart(makeMesh('harbor_berth_tag', tagBoardGeo, matWood));
  if (L.hasBollard) {
    tagBoard.position.set(L.bollardX, L.flangeH + 0.068 * S, L.bollardZ + L.flangeW * 0.5 - 0.012 * S);
    tagBoard.rotation.x = -0.22;
  } else {
    tagBoard.position.set(L.coilX + 0.14 * S, 0.038 * S, L.coilZ + L.rCoilOuter + 0.03 * S);
    tagBoard.rotation.set(-0.26, -0.35, 0);
  }
  coilGroup.add(tagBoard);
  tagBoardGeo.dispose();

  mountSurfaceDecal('harbor_berth_decal', tagBoard, matTagDecal, [0.132 * S, 0.062 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: coilGroup
  });

  if (L.hasBollard) {
    const bollardGroup = makeGroup('dock_bollard_group');
    animGroup.add(bollardGroup);

    const flangeGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.flangeW, L.flangeH, L.flangeW, 0.012 * S, 2, roleProfile.smoothness)
    );
    const flangeMesh = markNamedPart(makeMesh('bollard_base_flange', flangeGeo, matIron));
    flangeMesh.position.set(L.bollardX, L.flangeH * 0.5, L.bollardZ);
    bollardGroup.add(flangeMesh);
    flangeGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.flangeH * 0.65],
      [L.rBollardBase, L.flangeH * 0.70],
      [L.rBollardBase * 0.96, L.flangeH + 0.032 * S],
      [L.rBollardWaist * 1.06, L.flangeH + 0.08 * S],
      [L.rBollardWaist, L.flangeH + 0.16 * S],
      [L.rBollardWaist * 1.04, L.flangeH + 0.28 * S],
      [L.rBollardCap, L.flangeH + 0.34 * S],
      [L.rBollardCap * 0.95, L.flangeH + 0.385 * S],
      [L.rBollardCap * 0.58, L.bollardH - 0.012 * S],
      [0, L.bollardH]
    ], lodSeg(18, 12)));
    const shaftMesh = markNamedPart(makeMesh('bollard_cast_shaft', shaftGeo, matIron));
    shaftMesh.position.set(L.bollardX, 0, L.bollardZ);
    bollardGroup.add(shaftMesh);
    shaftGeo.dispose();

    const hornGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBollardCap * 2.55, 0.052 * S, 0.056 * S, 0.018 * S, 2, 2.3));
    const hornMesh = markNamedPart(makeMesh('bollard_cross_horns', hornGeo, matIron));
    hornMesh.position.set(L.bollardX, L.flangeH + 0.31 * S, L.bollardZ);
    bollardGroup.add(hornMesh);
    hornGeo.dispose();

    const capRingGeo = new THREE.TorusGeometry(L.rBollardCap * 0.88, 0.010 * S, 6, 16);
    const capRing = makeMesh('bollard_brass_crown_ring', capRingGeo, matBrass);
    capRing.position.set(L.bollardX, L.flangeH + 0.365 * S, L.bollardZ);
    capRing.rotation.x = Math.PI * 0.5;
    bollardGroup.add(capRing);
    capRingGeo.dispose();

    const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [0.022 * S, 0], [0.011 * S, 0.019 * S], [-0.011 * S, 0.019 * S],
        [-0.022 * S, 0], [-0.011 * S, -0.019 * S], [0.011 * S, -0.019 * S]
      ],
      0.020 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const boltOff = L.flangeW * 0.36;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`bollard_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        bolt.position.set(L.bollardX + sx * boltOff, L.flangeH + 0.004 * S, L.bollardZ + sz * boltOff);
        bollardGroup.add(bolt);
      }
    }
    boltGeo.dispose();

    const hitchPts = [];
    const hitchSteps = 38;
    const hitchR = L.rBollardWaist + L.rRope * 0.94;
    const hitchY0 = L.flangeH + L.rRope * 1.25;
    const hitchY1 = L.flangeH + L.rRope * 4.95;
    for (let i = 0; i <= hitchSteps; i++) {
      const u = i / hitchSteps;
      const ang = -0.35 + u * Math.PI * 2 * 2.35;
      hitchPts.push([
        L.bollardX + Math.cos(ang) * hitchR,
        hitchY0 + (hitchY1 - hitchY0) * u,
        L.bollardZ + Math.sin(ang) * hitchR
      ]);
    }
    const lastAng = -0.35 + Math.PI * 2 * 2.35;
    const exitX = L.bollardX + Math.cos(lastAng) * hitchR;
    const exitZ = L.bollardZ + Math.sin(lastAng) * hitchR;
    hitchPts.push(
      [(exitX + L.coilX) * 0.5, hitchY0 + L.rRope * 1.4, (exitZ + L.coilZ) * 0.5],
      [L.coilX - L.rCoilOuter * 0.58, L.rRope * 1.35, L.coilZ - L.rCoilOuter * 0.32],
      [L.coilX - L.rCoilOuter * 0.35, L.rRope * 1.10, L.coilZ - L.rCoilOuter * 0.08]
    );
    const hitchGeo = makeTaperedTube(hitchPts, L.rRope * 0.96, lodSeg(46, 26), radSeg, {
      profile: 'round',
      capEnds: true
    });
    const hitchMesh = markNamedPart(makeMesh('bollard_clove_hitch_line', hitchGeo, matRope));
    bollardGroup.add(hitchMesh);
    hitchGeo.dispose();

    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, 0.018 * S, 0.005 * S, 1, 2.4));
    const rearPlate = makeMesh('bollard_rear_serial_plate', rearPlateGeo, matBrass);
    rearPlate.position.set(L.bollardX, L.flangeH + 0.065 * S, L.bollardZ - L.rBollardBase * 0.92);
    bollardGroup.add(rearPlate);
    rearPlateGeo.dispose();

    const beaconX = L.bollardX - L.rBollardCap * 1.18;
    const beaconY = L.flangeH + 0.34 * S;
    const beaconZ = L.bollardZ + 0.04 * S;
    makeStrutBetween(
      'beacon_mount_bracket',
      [L.bollardX - L.rBollardWaist * 0.85, beaconY - 0.025 * S, L.bollardZ],
      [beaconX, beaconY - 0.025 * S, beaconZ],
      0.014 * S,
      matIron,
      { embed: 0.015 * S, parent: bollardGroup }
    );

    const lanternBaseGeo = makeLatheProfile([
      [0, -0.024 * S],
      [0.042 * S, -0.022 * S],
      [0.046 * S, 0.004 * S],
      [0, 0.006 * S]
    ], 12);
    const lanternBase = markNamedPart(makeMesh('harbor_beacon_base', lanternBaseGeo, matBrass));
    lanternBase.position.set(beaconX, beaconY, beaconZ);
    bollardGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternCore = markNamedPart(makeMesh('harbor_beacon_core', new THREE.SphereGeometry(0.024 * S, 10, 8), matBeacon, false));
    lanternCore.position.set(beaconX, beaconY + 0.036 * S, beaconZ);
    bollardGroup.add(lanternCore);

    const lanternLens = makeMesh('harbor_beacon_lens', new THREE.CylinderGeometry(0.036 * S, 0.038 * S, 0.064 * S, 12), matGlass, false);
    lanternLens.position.set(beaconX, beaconY + 0.036 * S, beaconZ);
    bollardGroup.add(lanternLens);

    const lanternCapGeo = makeLatheProfile([
      [0, 0],
      [0.048 * S, 0.004 * S],
      [0.036 * S, 0.026 * S],
      [0.012 * S, 0.040 * S],
      [0, 0.044 * S]
    ], 12);
    const lanternCap = makeMesh('harbor_beacon_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(beaconX, beaconY + 0.066 * S, beaconZ);
    bollardGroup.add(lanternCap);
    lanternCapGeo.dispose();

    addAutoCollider(bollardGroup, {
      name: 'col_moor_bollard',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  } else {
    const markerX = L.shackleTipX - 0.065 * S;
    const markerY = L.rRope * 0.92;
    const markerZ = L.shackleTipZ + 0.015 * S;
    makeStrutBetween(
      'marker_clip_link',
      [L.shackleTipX - 0.015 * S, L.rRope * 0.95, L.shackleTipZ + 0.02 * S],
      [markerX + 0.015 * S, markerY, markerZ],
      0.008 * S,
      matBrass,
      { embed: 0.010 * S, parent: coilGroup }
    );
    const bobberCapGeo = makeLatheProfile([
      [0, -0.026 * S],
      [0.028 * S, -0.020 * S],
      [0.032 * S, 0.002 * S],
      [0, 0.004 * S]
    ], 12);
    const bobberCap = markNamedPart(makeMesh('buoy_marker_cap', bobberCapGeo, matBrass));
    bobberCap.position.set(markerX, markerY, markerZ);
    coilGroup.add(bobberCap);
    bobberCapGeo.dispose();

    const bobberCore = markNamedPart(makeMesh('buoy_marker_core', new THREE.SphereGeometry(0.020 * S, 10, 8), matBeacon, false));
    bobberCore.position.set(markerX, markerY + 0.022 * S, markerZ);
    coilGroup.add(bobberCore);

    const bobberDome = makeMesh('buoy_marker_lens', new THREE.SphereGeometry(0.031 * S, 12, 8), matGlass, false);
    bobberDome.position.set(markerX, markerY + 0.022 * S, markerZ);
    coilGroup.add(bobberDome);
  }

  addSocket('top_stack', animGroup, [L.coilX, L.coilTopY, L.coilZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.shackleTipX, L.rRope, L.shackleTipZ + 0.07 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'vfx_status']
  });
  addSocket(
    'slot_2',
    animGroup,
    L.hasBollard ? [L.bollardX, L.bollardH, L.bollardZ] : [L.coilX, L.coilTopY + 0.02 * S, L.coilZ],
    [0, 0, 0],
    { accepts: ['prop_small', 'vfx_status'] }
  );

  addAutoCollider(coilGroup, {
    name: 'col_moor_coil',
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