// Asset: headglitch_concrete_barrier | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Tactical FPS headglitch Jersey concrete barrier with bolted firing rest, sandbags, exposed rebar, and solar strobe beacon.

export const meta = {
  id: 'headglitch_concrete_barrier',
  name: 'Headglitch Concrete Barrier',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tactical_cover', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['concrete', 'barrier', 'jersey', 'cover', 'headglitch', 'tactical', 'urban', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center firing-rest crest for mounting bipod weapons, tactical optics, or small props',
    snap_left: 'Left interlocking shear-key port for chaining adjacent concrete barriers',
    snap_right: 'Right interlocking shear-key port for chaining adjacent concrete barriers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'urban_concrete',
      options: ['urban_concrete', 'desert_sandbag', 'hazard_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.60,
      max: 2.60,
      step: 0.10
    },
    barrierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 1.00,
      max: 1.32,
      step: 0.04
    },
    hasTacticalCrest: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRebarDamage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Urban Headglitch Cover',
      values: {
        colorway: 'urban_concrete',
        accentColor: '',
        barrierWidth: 2.10,
        barrierHeight: 1.16,
        hasTacticalCrest: true,
        hasRebarDamage: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Clean Compact Jersey Wall',
      values: {
        colorway: 'urban_concrete',
        accentColor: '',
        barrierWidth: 1.60,
        barrierHeight: 1.00,
        hasTacticalCrest: false,
        hasRebarDamage: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Fortified Desert Checkpoint',
      values: {
        colorway: 'desert_sandbag',
        accentColor: '',
        barrierWidth: 2.60,
        barrierHeight: 1.32,
        hasTacticalCrest: true,
        hasRebarDamage: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Hazard Blockade',
      values: {
        colorway: 'hazard_industrial',
        accentColor: '#FF9E2C',
        barrierWidth: 2.10,
        barrierHeight: 1.16,
        hasTacticalCrest: true,
        hasRebarDamage: false,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Breached Rebar Barricade',
      values: {
        colorway: 'desert_sandbag',
        accentColor: '#00E5FF',
        barrierWidth: 1.90,
        barrierHeight: 1.24,
        hasTacticalCrest: false,
        hasRebarDamage: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'tactical_sandbag_wall',
    'steel_czech_hedgehog',
    'hazard_traffic_cone_cluster',
    'military_ammo_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['urban_concrete', 'desert_sandbag', 'hazard_industrial'], 'urban_concrete');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierWidth = clamp(options.barrierWidth, 1.60, 2.60, 2.10);
  const barrierHeight = clamp(options.barrierHeight, 1.00, 1.32, 1.16);
  const hasTacticalCrest = options.hasTacticalCrest !== undefined ? Boolean(options.hasTacticalCrest) : true;
  const hasRebarDamage = options.hasRebarDamage !== undefined ? Boolean(options.hasRebarDamage) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrierWidth, barrierHeight,
    hasTacticalCrest, hasRebarDamage, nightMode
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
    urban_concrete: {
      concrete: '#8A9099',
      concreteDark: '#5D636C',
      sandbag: '#8B7D65',
      steel: '#444C56',
      rebar: '#5A463B',
      bolt: '#B8C4D0',
      rubber: '#2B3038',
      stripe: '#E8B52F',
      beacon: '#FF9E2C'
    },
    desert_sandbag: {
      concrete: '#B5A58E',
      concreteDark: '#82735E',
      sandbag: '#C4A878',
      steel: '#524B42',
      rebar: '#6B4935',
      bolt: '#C8B99E',
      rubber: '#36322D',
      stripe: '#D97B29',
      beacon: '#FF7A29'
    },
    hazard_industrial: {
      concrete: '#777E87',
      concreteDark: '#4D535C',
      sandbag: '#6A7368',
      steel: '#353C45',
      rebar: '#593F34',
      bolt: '#C2CDD8',
      rubber: '#252930',
      stripe: '#F5C428',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.urban_concrete;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = barrierHeight / 1.16;
  const W = barrierWidth;
  const H = barrierHeight;
  const footH = 0.068 * S;
  const bodyH = H - footH;
  const footHalfD = 0.33 * S;
  const midHalfD = 0.195 * S;
  const topHalfD = 0.118 * S;
  const curbH = 0.14 * S;
  const kneeH = 0.34 * S;
  const slopeAngle = Math.atan2(midHalfD - topHalfD, bodyH - kneeH);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.55);

  const L = strictLayout({
    S, W, H, footH, bodyH, footHalfD, midHalfD, topHalfD,
    curbH, kneeH, slopeAngle, smooth,
    hasTacticalCrest, hasRebarDamage
  });

  const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matConcreteDark = makeMat('mat_barrier_concrete_dark', 'stone_mineral', {
    color: pal.concreteDark,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matSandbag = makeMat('mat_barrier_sandbag', 'cloth_accent', {
    color: pal.sandbag,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matRebar = makeMat('mat_barrier_rebar', 'metal_hardware', {
    color: pal.rebar,
    roughness: 0.42,
    metalness: 0.52,
    hdrMetalness: 0.82,
    microTexture: true,
    microKind: 'metal'
  });
  const matBolt = makeMat('mat_barrier_bolt', 'metal_hardware', {
    color: pal.bolt,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBeaconCore = makeMat('mat_barrier_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBeaconGlass = makeMat('mat_barrier_beacon_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    renderOrder: 2
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.urban_concrete;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrier_concrete) matByName.mat_barrier_concrete.color.set(p.concrete);
    if (matByName.mat_barrier_concrete_dark) matByName.mat_barrier_concrete_dark.color.set(p.concreteDark);
    if (matByName.mat_barrier_sandbag) matByName.mat_barrier_sandbag.color.set(p.sandbag);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
    if (matByName.mat_barrier_rebar) matByName.mat_barrier_rebar.color.set(p.rebar);
    if (matByName.mat_barrier_bolt) matByName.mat_barrier_bolt.color.set(p.bolt);
    if (matByName.mat_barrier_rubber) matByName.mat_barrier_rubber.color.set(p.rubber);
    if (matByName.mat_barrier_beacon_core) {
      matByName.mat_barrier_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_barrier_beacon_core, bHex, 0.16);
      setNightEmissive(matByName.mat_barrier_beacon_core, bHex, 1.55);
    }
  });

  const evalFrontZ = (yWorld) => {
    const yRel = clamp(yWorld - L.footH, L.kneeH, L.bodyH, L.kneeH);
    const t = (yRel - L.kneeH) / Math.max(0.01, L.bodyH - L.kneeH);
    return L.midHalfD + (L.topHalfD - L.midHalfD) * t;
  };

  // Primary Massing: Flared Jersey Concrete Monolith (profile in YZ extruded along X)
  const yBot = -L.bodyH * 0.5;
  const yCurb = yBot + L.curbH;
  const yKnee = yBot + L.kneeH;
  const yTop = L.bodyH * 0.5;
  const jerseyProfile = [
    [-L.footHalfD, yBot],
    [L.footHalfD, yBot],
    [L.footHalfD, yCurb],
    [L.midHalfD, yKnee],
    [L.topHalfD, yTop],
    [-L.topHalfD, yTop],
    [-L.midHalfD, yKnee],
    [-L.footHalfD, yCurb]
  ];
  const monolithGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    jerseyProfile,
    L.W,
    0.018 * L.S,
    { axis: 'x', cornerRadius: 0.022 * L.S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true }
  ), 0.16);
  const monolithMesh = markNamedPart(makeMesh('barrier_monolith', monolithGeo, matConcrete));
  monolithMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(monolithMesh);
  monolithGeo.dispose();

  // Base Plinth Skids (creating authentic forklift/drainage undercuts at y = 0)
  const plinthW = L.W * 0.22;
  const plinthD = L.footHalfD * 1.92;
  const plinthH = L.footH + 0.018 * L.S;
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(plinthW, plinthH, plinthD, 0.014 * L.S, 2, L.smooth));
  for (const [tag, px] of [['l', -L.W * 0.36], ['c', 0], ['r', L.W * 0.36]]) {
    const plinth = markNamedPart(makeMesh(`barrier_plinth_${tag}`, plinthGeo, matConcreteDark));
    plinth.position.set(px, plinthH * 0.5, 0);
    animGroup.add(plinth);
  }
  plinthGeo.dispose();

  // Interlocking End Shear Keys & Steel End Wear Collars
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * L.S, L.bodyH * 0.56, L.topHalfD * 1.35, 0.012 * L.S, 2, L.smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * L.S, L.bodyH * 0.72, L.topHalfD * 1.72, 0.008 * L.S, 1, L.smooth));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const keyMesh = markNamedPart(makeMesh(`barrier_interlock_${side}`, keyGeo, matConcreteDark));
    keyMesh.position.set(sx * (L.W * 0.5 + 0.022 * L.S), L.footH + L.bodyH * 0.48, 0);
    animGroup.add(keyMesh);

    const collarMesh = makeMesh(`barrier_end_collar_${side}`, collarGeo, matSteel);
    collarMesh.position.set(sx * (L.W * 0.5 - 0.002 * L.S), L.footH + L.bodyH * 0.50, 0);
    animGroup.add(collarMesh);
  }
  keyGeo.dispose();
  collarGeo.dispose();

  // Secondary Top Hardware: Twin Forged Lifting Eyes + Anchor Plates + Chunky Bolts
  const liftPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * L.S, 0.024 * L.S, L.topHalfD * 1.48, 0.006 * L.S, 1, L.smooth));
  const liftRingGeo = new THREE.TorusGeometry(0.044 * L.S, 0.012 * L.S, 8, 16);
  const boltGeo = new THREE.CylinderGeometry(0.012 * L.S, 0.012 * L.S, 0.016 * L.S, 6);
  const liftX = L.W * 0.34;
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const plate = markNamedPart(makeMesh(`barrier_lift_plate_${side}`, liftPlateGeo, matSteel));
    plate.position.set(sx * liftX, L.H + 0.004 * L.S, 0);
    animGroup.add(plate);

    const ring = makeMesh(`barrier_lift_ring_${side}`, liftRingGeo, matRebar);
    ring.position.set(sx * liftX, L.H + 0.044 * L.S, 0);
    animGroup.add(ring);

    for (const [bi, bx] of [[1, -0.052 * L.S], [2, 0.052 * L.S]]) {
      const bolt = makeMesh(`barrier_lift_bolt_${side}_${bi}`, boltGeo, matBolt);
      bolt.position.set(sx * liftX + bx, L.H + 0.018 * L.S, 0);
      animGroup.add(bolt);
    }
  }
  liftPlateGeo.dispose();
  liftRingGeo.dispose();

  // Back-3/4 Polish: Rear Recessed Formwork Bay, Heavy Steel Braces & Tie-Down Rings
  const rearBayY = L.footH + L.bodyH * 0.56;
  const rearBayZ = -evalFrontZ(rearBayY);
  const rearBayGeo = makeRecessedPanel(L.W * 0.44, 0.24 * L.S, 0.052 * L.S, 0.028 * L.S, 0.028 * L.S, 0.008 * L.S, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('barrier_rear_recess', rearBayGeo, matConcreteDark));
  rearBay.position.set(0, rearBayY, rearBayZ + 0.010 * L.S);
  rearBay.rotation.x = L.slopeAngle;
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * L.S, 0.20 * L.S, 0.046 * L.S, 0.008 * L.S, 1, L.smooth));
  const rearRingGeo = new THREE.TorusGeometry(0.032 * L.S, 0.009 * L.S, 8, 12);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const bx = sx * L.W * 0.32;
    const brk = makeMesh(`barrier_rear_bracket_${side}`, rearBracketGeo, matSteel);
    brk.position.set(bx, rearBayY, rearBayZ - 0.004 * L.S);
    brk.rotation.x = L.slopeAngle;
    animGroup.add(brk);

    const rRing = makeMesh(`barrier_rear_ring_${side}`, rearRingGeo, matBolt);
    rRing.position.set(bx, rearBayY - 0.015 * L.S, rearBayZ - 0.032 * L.S);
    rRing.rotation.x = Math.PI * 0.18;
    animGroup.add(rRing);
  }
  rearBracketGeo.dispose();
  rearRingGeo.dispose();

  // Front & Back Reflective Cat-Eye Markers
  const refHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * L.S, 0.046 * L.S, 0.022 * L.S, 0.005 * L.S, 1, L.smooth));
  const refLensGeo = makeRoundedBox(0.064 * L.S, 0.026 * L.S, 0.012 * L.S, 0.004 * L.S, 1, 2.2);
  const refY = L.footH + L.bodyH * 0.80;
  const refZ = evalFrontZ(refY);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const rx = sx * L.W * 0.40;
    for (const [dirTag, sz] of [['front', 1], ['rear', -1]]) {
      const hMesh = makeMesh(`reflector_housing_${dirTag}_${side}`, refHousingGeo, matRubber);
      hMesh.position.set(rx, refY, sz * (refZ + 0.004 * L.S));
      hMesh.rotation.x = -sz * L.slopeAngle;
      animGroup.add(hMesh);

      const lMesh = makeMesh(`reflector_${dirTag}_${side}`, refLensGeo, matBeaconCore, false);
      lMesh.position.set(rx, refY, sz * (refZ + 0.014 * L.S));
      lMesh.rotation.x = -sz * L.slopeAngle;
      animGroup.add(lMesh);
    }
  }
  refHousingGeo.dispose();
  refLensGeo.dispose();

  // Clip-On Solar Tactical Strobe Beacon (Right Crest End, localized <= 10% night emissive)
  const beaconX = -L.W * 0.43;
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * L.S, 0.095 * L.S, L.topHalfD * 2.18, 0.010 * L.S, 2, L.smooth));
  const clampMesh = markNamedPart(makeMesh('beacon_clamp', clampGeo, matSteel));
  clampMesh.position.set(beaconX, L.H + 0.012 * L.S, 0);
  animGroup.add(clampMesh);
  clampGeo.dispose();

  const solarGeo = makeRoundedBox(0.088 * L.S, 0.018 * L.S, 0.14 * L.S, 0.004 * L.S, 1, 2.4);
  const solarMesh = makeMesh('beacon_solar_cap', solarGeo, matRubber);
  solarMesh.position.set(beaconX, L.H + 0.064 * L.S, 0);
  animGroup.add(solarMesh);
  solarGeo.dispose();

  const rBeacon = 0.036 * L.S;
  const hBeacon = 0.086 * L.S;
  const beaconCoreGeo = makeLatheProfile([
    [0, 0],
    [rBeacon, 0],
    [rBeacon * 0.96, hBeacon * 0.65],
    [rBeacon * 0.72, hBeacon * 0.90],
    [0, hBeacon]
  ], 14);
  const beaconCore = markNamedPart(makeMesh('beacon_lens', beaconCoreGeo, matBeaconCore, false));
  beaconCore.position.set(beaconX, L.H + 0.070 * L.S, 0);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const rGlass = rBeacon + 0.009 * L.S;
  const hGlass = hBeacon + 0.012 * L.S;
  const beaconGlassGeo = makeLatheProfile([
    [0, 0],
    [rGlass, 0],
    [rGlass * 0.97, hGlass * 0.68],
    [rGlass * 0.75, hGlass * 0.92],
    [0, hGlass]
  ], 14);
  const beaconGlass = makeMesh('beacon_glass', beaconGlassGeo, matBeaconGlass, false);
  beaconGlass.position.set(beaconX, L.H + 0.068 * L.S, 0);
  animGroup.add(beaconGlass);
  beaconGlassGeo.dispose();

  for (const [gSide, gz] of [['f', 1], ['b', -1]]) {
    makeStrutBetween(
      `beacon_guard_${gSide}`,
      [beaconX, L.H + 0.064 * L.S, gz * (rGlass + 0.014 * L.S)],
      [beaconX, L.H + 0.072 * L.S + hGlass, gz * 0.006 * L.S],
      0.0065 * L.S,
      matSteel,
      { embed: 0.008 * L.S, radialSeg: 6, parent: animGroup }
    );
  }

  // Decals: Front Hazard Chevron Stencil (+Z) & Rear Sector Serial Plate (-Z)
  const matFrontDecal = makeCanvasDecal('mat_barrier_hazard_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#24282E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    const stripeW = 36;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = 'rgba(28, 32, 38, 0.92)';
    ctx2d.fillRect(w * 0.24, h * 0.16, w * 0.52, h * 0.68);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.24 + 4, h * 0.16 + 4, w * 0.52 - 8, h * 0.68 - 8);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 04 // COVER', w * 0.5, h * 0.52, w * 0.46);
  }, { width: 512, height: 128, roughness: 0.76, metalness: 0.04 });

  mountSurfaceDecal('barrier_front_stripe_decal', monolithMesh, matFrontDecal, [L.W * 0.62, 0.17 * L.S], {
    face: '+z',
    offsetUV: [0, 0.14 * L.S],
    surfaceOffset: 0.005 * L.S,
    conformToSurface: 'auto',
    alignToNormal: 'auto',
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_barrier_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#333840';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EA7B3';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT HG-116', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('CLASS IV BALLISTIC', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.68, metalness: 0.08 });

  mountSurfaceDecal('barrier_rear_id_decal', monolithMesh, matRearDecal, [0.34 * L.S, 0.15 * L.S], {
    face: '-z',
    offsetUV: [0, 0.24 * L.S],
    surfaceOffset: 0.005 * L.S,
    conformToSurface: 'auto',
    alignToNormal: 'auto',
    parent: animGroup
  });

  // Structure Knob 1: Tactical Headglitch Crest (Bolted Rifle Rest + Asymmetric Sandbags + Ballistic Cheek Plate)
  if (L.hasTacticalCrest) {
    const saddleW = 0.42 * L.S;
    const saddleH = 0.068 * L.S;
    const saddleD = L.topHalfD * 2.26;
    const saddleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      saddleW, saddleH, saddleD, 0.052 * L.S, 0.032 * L.S, 0.008 * L.S, { upAxis: '+y' }
    ));
    const saddleMesh = markNamedPart(makeMesh('crest_rifle_saddle', saddleGeo, matSteel));
    saddleMesh.position.set(0, L.H + saddleH * 0.5 - 0.014 * L.S, 0);
    animGroup.add(saddleMesh);
    saddleGeo.dispose();

    const padGeo = makeRoundedBox(saddleW - 0.115 * L.S, 0.022 * L.S, saddleD * 0.88, 0.006 * L.S, 1, 2.3);
    const padMesh = makeMesh('crest_rubber_pad', padGeo, matRubber);
    padMesh.position.set(0, L.H + 0.026 * L.S, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    for (const [bi, bx, bz] of [
      [1, -saddleW * 0.42, saddleD * 0.42],
      [2, saddleW * 0.42, saddleD * 0.42],
      [3, -saddleW * 0.42, -saddleD * 0.42],
      [4, saddleW * 0.42, -saddleD * 0.42]
    ]) {
      const b = makeMesh(`crest_bolt_${bi}`, boltGeo, matBolt);
      b.position.set(bx, L.H + saddleH - 0.008 * L.S, bz);
      animGroup.add(b);
    }

    // Left Shoulder Asymmetric Sandbag Stack (3 organically sculpted bags + tie collars)
    const bagGeo = makeSmoothBlob(0.145 * L.S, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 1.48, scaleY: 0.46, scaleZ: 0.88, seed: 19
    });
    const tieGeo = makeRoundedBox(0.034 * L.S, 0.048 * L.S, 0.068 * L.S, 0.010 * L.S, 1, 2.4);
    const bagSpecs = [
      { id: 'sandbag_lower_1', x: L.W * 0.21, y: L.H + 0.046 * L.S, z: 0.012 * L.S, ry: (rand() - 0.5) * 0.10, rz: -0.04 },
      { id: 'sandbag_lower_2', x: L.W * 0.34, y: L.H + 0.048 * L.S, z: -0.008 * L.S, ry: (rand() - 0.5) * 0.10, rz: 0.03 },
      { id: 'sandbag_upper_1', x: L.W * 0.27, y: L.H + 0.132 * L.S, z: 0.004 * L.S, ry: (rand() - 0.5) * 0.14, rz: -0.03 }
    ];
    for (const [idx, bs] of bagSpecs.entries()) {
      const bag = markNamedPart(makeMesh(bs.id, bagGeo, matSandbag));
      bag.position.set(bs.x, bs.y, bs.z);
      bag.rotation.set(0, bs.ry, bs.rz);
      animGroup.add(bag);

      const tie = makeMesh(`sandbag_tie_${idx + 1}`, tieGeo, matRubber);
      tie.position.set(bs.x + 0.195 * L.S, bs.y, bs.z);
      tie.rotation.y = bs.ry;
      animGroup.add(tie);
    }
    bagGeo.dispose();
    tieGeo.dispose();

    // Right Shoulder Ballistic Cheek Shield + Twin Angled Support Struts + Rivets
    const plateW = 0.44 * L.S;
    const plateH = 0.22 * L.S;
    const plateX = -L.W * 0.22;
    const plateZ = L.topHalfD * 0.52;
    const shieldPts = [
      [-plateW * 0.5, -plateH * 0.5],
      [plateW * 0.5, -plateH * 0.5],
      [plateW * 0.44, plateH * 0.5],
      [-plateW * 0.36, plateH * 0.5]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      shieldPts, 0.028 * L.S, 0.006 * L.S, { axis: 'z', cornerRadius: 0.012 * L.S, bevelSegments: 1 }
    ));
    const shieldMesh = markNamedPart(makeMesh('ballistic_cheek_plate', shieldGeo, matSteel));
    shieldMesh.position.set(plateX, L.H + plateH * 0.5 - 0.016 * L.S, plateZ);
    shieldMesh.rotation.x = -0.14;
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * L.S, 8, 6);
    for (const [ri, rx, ry] of [
      [1, -plateW * 0.32, 0.06 * L.S],
      [2, plateW * 0.32, 0.06 * L.S],
      [3, -plateW * 0.36, -0.05 * L.S],
      [4, plateW * 0.36, -0.05 * L.S]
    ]) {
      const rv = makeMesh(`ballistic_rivet_${ri}`, rivetGeo, matBolt);
      rv.position.set(plateX + rx, L.H + plateH * 0.5 - 0.016 * L.S + ry, plateZ + 0.018 * L.S);
      animGroup.add(rv);
    }
    rivetGeo.dispose();

    for (const [si, sxOff] of [[1, -0.13 * L.S], [2, 0.13 * L.S]]) {
      makeStrutBetween(
        `ballistic_strut_${si}`,
        [plateX + sxOff, L.H + plateH * 0.62, plateZ - 0.008 * L.S],
        [plateX + sxOff, L.H - 0.012 * L.S, -L.topHalfD * 0.62],
        0.013 * L.S,
        matSteel,
        { embed: 0.014 * L.S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  boltGeo.dispose();

  // Structure Knob 2: Battle-Damaged Concrete Spall Patch, Exposed Bent Rebar & Floor Rubble
  if (L.hasRebarDamage) {
    const spallX = -L.W * 0.12;
    const spallY = L.H - 0.14 * L.S;
    const spallZ = evalFrontZ(spallY);
    const spallGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.13 * L.S, {
      wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.2, scaleX: 1.35, scaleY: 0.82, scaleZ: 0.38, seed: 41
    })));
    const spallMesh = markNamedPart(makeMesh('spall_crater_patch', spallGeo, matConcreteDark));
    spallMesh.position.set(spallX, spallY, spallZ - 0.006 * L.S);
    spallMesh.rotation.x = -L.slopeAngle;
    animGroup.add(spallMesh);
    spallGeo.dispose();

    const rRebar = 0.0095 * L.S;
    const rebarCurves = [
      [[spallX - 0.09 * L.S, spallY + 0.02 * L.S, spallZ - 0.03 * L.S], [spallX - 0.05 * L.S, spallY + 0.06 * L.S, spallZ + 0.03 * L.S], [spallX + 0.02 * L.S, spallY + 0.11 * L.S, spallZ + 0.05 * L.S]],
      [[spallX - 0.02 * L.S, spallY - 0.04 * L.S, spallZ - 0.03 * L.S], [spallX + 0.05 * L.S, spallY - 0.02 * L.S, spallZ + 0.04 * L.S], [spallX + 0.12 * L.S, spallY + 0.02 * L.S, spallZ + 0.03 * L.S]],
      [[spallX + 0.05 * L.S, spallY + 0.03 * L.S, spallZ - 0.03 * L.S], [spallX + 0.08 * L.S, spallY + 0.09 * L.S, spallZ + 0.02 * L.S], [spallX + 0.13 * L.S, spallY + 0.14 * L.S, spallZ - 0.01 * L.S]],
      [[L.W * 0.48, L.H - 0.16 * L.S, 0.01 * L.S], [L.W * 0.54, L.H - 0.13 * L.S, 0.04 * L.S], [L.W * 0.59, L.H - 0.08 * L.S, 0.02 * L.S]]
    ];
    for (const [ri, pts] of rebarCurves.entries()) {
      const rGeo = makeTaperedTube(pts, [rRebar, rRebar * 0.96, rRebar * 0.85], 8, 6);
      const rMesh = makeMesh(`rebar_rod_${ri + 1}`, rGeo, matRebar);
      animGroup.add(rMesh);
      rGeo.dispose();
    }

    // Floor-resting Faceted Rubble Chunks (flat-bottom Y-rotated chunks guarantee y >= 0, zero floor lift)
    const rubbleSpecs = [
      { x: -L.W * 0.24, z: L.footHalfD + 0.075 * L.S, w: 0.14, h: 0.075, d: 0.11, ry: 0.42 },
      { x: -L.W * 0.14, z: L.footHalfD + 0.105 * L.S, w: 0.095, h: 0.055, d: 0.085, ry: 1.18 },
      { x: L.W * 0.28, z: L.footHalfD + 0.068 * L.S, w: 0.125, h: 0.068, d: 0.095, ry: -0.65 },
      { x: L.W * 0.36, z: L.footHalfD + 0.095 * L.S, w: 0.082, h: 0.048, d: 0.078, ry: 2.04 },
      { x: -L.W * 0.19, z: -(L.footHalfD + 0.072 * L.S), w: 0.115, h: 0.062, d: 0.092, ry: 0.88 }
    ];
    for (const [idx, rb] of rubbleSpecs.entries()) {
      const rh = rb.h * L.S;
      const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
        rb.w * L.S, rh, rb.d * L.S, 0.014 * L.S, 1, 2.2
      )));
      const chunk = makeMesh(`rubble_chunk_${idx + 1}`, chunkGeo, idx % 2 === 0 ? matConcrete : matConcreteDark);
      chunk.position.set(rb.x, rh * 0.5, rb.z);
      chunk.rotation.y = rb.ry;
      animGroup.add(chunk);
      chunkGeo.dispose();
    }
  }

  // Sockets & Analytical Physics Collider
  const crestSocketY = L.hasTacticalCrest ? L.H + 0.038 * L.S : L.H;
  addSocket('top_stack', animGroup, [0, crestSocketY, 0], [0, 0, 0], {
    accepts: ['weapon_ranged', 'prop_small', 'pickup', 'vfx_status']
  });
  addSocket('snap_left', animGroup, [L.W * 0.5, L.footH + L.bodyH * 0.48, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [-L.W * 0.5, L.footH + L.bodyH * 0.48, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(monolithMesh, {
    name: 'col_barrier_main',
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