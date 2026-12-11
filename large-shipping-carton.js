// Asset: large_shipping_carton | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hinged 4-Flap Corrugated Cargo Carton
export const meta = {
  id: 'large_shipping_carton',
  name: 'Large Shipping Carton',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['warehouse', 'shipping', 'carton', 'cardboard', 'cargo', 'parcel', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow carton cavity for packed goods, foam inserts, or loot pickups',
    top_stack: 'Top surface of closed carton flaps for stacking smaller parcels or clipboards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_brown',
      options: ['kraft_brown', 'reinforced_white', 'hazmat_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartonWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.70,
      max: 1.15,
      step: 0.05
    },
    hasStrapping: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Strapped Kraft Carton',
      values: { colorway: 'kraft_brown', accentColor: '', cartonWidth: 0.90, hasStrapping: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact White Parcel',
      values: { colorway: 'reinforced_white', accentColor: '', cartonWidth: 0.70, hasStrapping: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Hazmat Freight',
      values: { colorway: 'hazmat_amber', accentColor: '', cartonWidth: 1.15, hasStrapping: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smart RFID Night Cargo',
      values: { colorway: 'hazmat_amber', accentColor: '#00E5FF', cartonWidth: 0.95, hasStrapping: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unstrapped Open Box',
      values: { colorway: 'reinforced_white', accentColor: '#FF9E2C', cartonWidth: 1.05, hasStrapping: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_cargo_pallet',
    'hand_pallet_jack',
    'fragile_parcel_stack',
    'packing_tape_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_brown', 'reinforced_white', 'hazmat_amber'], 'kraft_brown');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartonWidth = clamp(options.cartonWidth, 0.70, 1.15, 0.90);
  const hasStrapping = options.hasStrapping !== undefined ? Boolean(options.hasStrapping) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartonWidth, hasStrapping, openAmount, nightMode, scale: scaleVal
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
    kraft_brown:      { carton: '#BA8B57', inner: '#966C3E', tape: '#D9BC82', strap: '#2E3642', guard: '#424A56', wood: '#8E643B', steel: '#B6C2CE', foam: '#EEF2F6', led: '#3FB950' },
    reinforced_white: { carton: '#DCE2E8', inner: '#BAC4CE', tape: '#3A7BD5', strap: '#2A313C', guard: '#525C68', wood: '#9C7248', steel: '#C2CDD8', foam: '#F4F7FA', led: '#00E5FF' },
    hazmat_amber:     { carton: '#C99646', inner: '#9E702E', tape: '#E6B422', strap: '#262B33', guard: '#333942', wood: '#7D5530', steel: '#ABB7C4', foam: '#E9EEF2', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_brown;
  const ledHex = resolveHex(accentColor, pal.led);
  const strapHex = accentColor ? resolveHex(accentColor, pal.strap) : pal.strap;

  const S = scaleVal;
  const boxW = cartonWidth * S;
  const boxH = 0.66 * S;
  const boxD = 0.70 * S;
  const wallT = 0.036 * S;
  const skidH = hasStrapping ? 0.048 * S : 0;
  const flapT = 0.018 * S;
  const rimY = skidH + boxH;
  const majorFlapD = boxD * 0.492;
  const dustFlapW = boxW * 0.34;
  const smooth = roleProfile.smoothness || 2.45;
  const openRad = openAmount * 2.02;
  const dustOpenRad = Math.max(0, (openAmount - 0.12) / 0.88) * 1.65;

  const L = strictLayout({
    S, boxW, boxH, boxD, wallT, skidH, flapT, rimY,
    majorFlapD, dustFlapW, smooth, openRad, dustOpenRad
  });

  const matCarton = makeMat('mat_carton_outer', 'primary_surface', {
    color: pal.carton, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', weathering: 'subtle'
  });
  const matCartonInner = makeMat('mat_carton_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matTape = makeMat('mat_packing_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.34, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matStrap = makeMat('mat_cargo_strap', 'cloth_accent', {
    color: strapHex, roughness: 0.44, metalness: 0.06
  });
  const matGuard = makeMat('mat_corner_guard', 'secondary_trim', {
    color: pal.guard, roughness: 0.56, metalness: 0.08
  });
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matSteel = makeMat('mat_crimp_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matFoam = makeMat('mat_packing_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.82, metalness: 0.0
  });
  const matBeaconBody = makeMat('mat_rfid_body', 'secondary_trim', {
    color: '#2B313B', roughness: 0.42, metalness: 0.14
  });
  const matBeaconGlow = makeMat('mat_rfid_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.14,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_brown;
    const gHex = rHex(applied.accentColor, p.led);
    const sHex = applied.accentColor ? rHex(applied.accentColor, p.strap) : p.strap;
    if (matByName.mat_carton_outer) matByName.mat_carton_outer.color.set(p.carton);
    if (matByName.mat_carton_inner) matByName.mat_carton_inner.color.set(p.inner);
    if (matByName.mat_packing_tape) matByName.mat_packing_tape.color.set(p.tape);
    if (matByName.mat_cargo_strap) matByName.mat_cargo_strap.color.set(sHex);
    if (matByName.mat_corner_guard) matByName.mat_corner_guard.color.set(p.guard);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_crimp_steel) matByName.mat_crimp_steel.color.set(p.steel);
    if (matByName.mat_packing_foam) matByName.mat_packing_foam.color.set(p.foam);
    if (matByName.mat_rfid_led) {
      matByName.mat_rfid_led.color.set(gHex);
      setDayEmissive(matByName.mat_rfid_led, gHex, 0.20);
      setNightEmissive(matByName.mat_rfid_led, gHex, 1.45);
    }
  });

  // 1. Hollow Corrugated Carton Body (True Concave Cavity)
  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.boxH * 0.86, 0.012 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('carton_body', bodyGeo, matCarton));
  bodyMesh.position.set(0, L.skidH + L.boxH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Inner corrugated floor liner
  const linerGeo = makeRoundedBox(L.boxW - L.wallT * 2.15, 0.016 * S, L.boxD - L.wallT * 2.15, 0.005 * S, 1, 2.4);
  const linerMesh = makeMesh('carton_inner_liner', linerGeo, matCartonInner);
  linerMesh.position.set(0, L.skidH + L.boxH * 0.14 + 0.008 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Side recessed hand-hold grip bezels (+X / -X)
  for (const sx of [-1, 1]) {
    const gripGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      0.022 * S, 0.088 * S, 0.19 * S, 0.018 * S, 0.014 * S, 0.006 * S,
      { upAxis: sx > 0 ? '+x' : '-x' }
    ));
    const gripMesh = markNamedPart(makeMesh(`carton_handhold_${sx > 0 ? 'l' : 'r'}`, gripGeo, matCartonInner));
    gripMesh.position.set(sx * (L.boxW * 0.5 + 0.004 * S), L.skidH + L.boxH * 0.68, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();
  }

  // Vertical H-seal packing tape strips on Front (+Z) & Back (-Z) seams
  const vTapeGeo = makeRoundedBox(0.068 * S, 0.16 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  for (const sz of [-1, 1]) {
    const vTape = makeMesh(`carton_seam_tape_${sz > 0 ? 'f' : 'b'}`, vTapeGeo, matTape);
    vTape.position.set(0, L.rimY - 0.082 * S, sz * (L.boxD * 0.5 + 0.004 * S));
    animGroup.add(vTape);
  }
  vTapeGeo.dispose();

  // 2. Interior Packing Foam & Wrapped Cargo Parcels (Seated safely below closed flaps)
  const foamCornerGeo = makeRoundedBox(0.085 * S, 0.24 * S, 0.085 * S, 0.012 * S, 1, 2.4);
  const innerHalfW = L.boxW * 0.5 - L.wallT - 0.052 * S;
  const innerHalfD = L.boxD * 0.5 - L.wallT - 0.052 * S;
  const floorTopY = L.skidH + L.boxH * 0.14 + 0.016 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foam = makeMesh(`carton_foam_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, foamCornerGeo, matFoam);
      foam.position.set(sx * innerHalfW, floorTopY + 0.12 * S, sz * innerHalfD);
      animGroup.add(foam);
    }
  }
  foamCornerGeo.dispose();

  const innerBoxAGeo = makeRoundedBox(L.boxW * 0.44, 0.22 * S, L.boxD * 0.56, 0.014 * S, 1, 2.5);
  const innerBoxA = markNamedPart(makeMesh('carton_inner_parcel_a', innerBoxAGeo, matCartonInner));
  innerBoxA.position.set(-L.boxW * 0.14, floorTopY + 0.11 * S, -0.02 * S);
  innerBoxA.rotation.y = (rand() - 0.5) * 0.08;
  animGroup.add(innerBoxA);
  innerBoxAGeo.dispose();

  const innerBoxBGeo = makeRoundedBox(L.boxW * 0.30, 0.18 * S, L.boxD * 0.48, 0.014 * S, 1, 2.5);
  const innerBoxB = makeMesh('carton_inner_parcel_b', innerBoxBGeo, matTape);
  innerBoxB.position.set(L.boxW * 0.22, floorTopY + 0.09 * S, 0.03 * S);
  innerBoxB.rotation.y = (rand() - 0.5) * 0.08;
  animGroup.add(innerBoxB);
  innerBoxBGeo.dispose();

  const cushionGeo = makeSmoothBlob(L.boxW * 0.18, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.8, scaleX: 1.35, scaleY: 0.34, scaleZ: 0.92, seed: 19
  });
  const cushion = makeMesh('carton_air_cushion', cushionGeo, matFoam);
  cushion.position.set(-0.04 * S, floorTopY + 0.26 * S, 0.01 * S);
  animGroup.add(cushion);
  cushionGeo.dispose();

  // 3. Structural Strapping, Corner Guards & Mini-Pallet Skids (Toggleable Structure Knob)
  if (hasStrapping) {
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.skidH * 0.68, L.boxD + 0.04 * S, 0.008 * S, 1, 2.8));
    for (const [si, sx] of [[-1, -L.boxW * 0.38], [0, 0], [1, L.boxW * 0.38]]) {
      const skid = makeMesh(`carton_pallet_skid_${si + 2}`, skidGeo, matWood);
      skid.position.set(sx, L.skidH * 0.34, 0);
      animGroup.add(skid);
    }
    skidGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.04 * S, L.skidH * 0.36, 0.14 * S, 0.006 * S, 1, 2.8));
    for (const sz of [-1, 1]) {
      const deck = makeMesh(`carton_pallet_deck_${sz > 0 ? 'f' : 'b'}`, deckGeo, matWood);
      deck.position.set(0, L.skidH * 0.84, sz * (L.boxD * 0.34));
      animGroup.add(deck);
    }
    deckGeo.dispose();

    // 4 Heavy-Duty L-Profile Vertical Corner Edge Protectors
    const guardPts = [
      [0, 0], [0.068 * S, 0], [0.068 * S, 0.014 * S],
      [0.014 * S, 0.014 * S], [0.014 * S, 0.068 * S], [0, 0.068 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.boxH - 0.02 * S, 0.004 * S, {
      axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const gMesh = makeMesh(`carton_corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, guardGeo, matGuard);
        const cornerX = sx * (L.boxW * 0.5 + 0.008 * S);
        const cornerZ = sz * (L.boxD * 0.5 + 0.008 * S);
        gMesh.position.set(cornerX, L.skidH + L.boxH * 0.5, cornerZ);
        if (sx > 0 && sz > 0) gMesh.rotation.y = Math.PI;
        else if (sx > 0 && sz < 0) gMesh.rotation.y = -Math.PI * 0.5;
        else if (sx < 0 && sz > 0) gMesh.rotation.y = Math.PI * 0.5;
        else gMesh.rotation.y = 0;
        animGroup.add(gMesh);
      }
    }
    guardGeo.dispose();

    // Twin Polypropylene Cargo Strapping Bands + Brushed-Steel Crimp Buckles
    const strapSideGeo = makeRoundedBox(0.024 * S, L.boxH + 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    const strapTopGeo = makeRoundedBox(0.024 * S, 0.008 * S, L.boxD + 0.018 * S, 0.002 * S, 1, 2.4);
    const crimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.016 * S, 0.004 * S, 1, 3.0));
    const strapOffsets = [-L.boxW * 0.27, L.boxW * 0.27];

    for (const [idx, bx] of strapOffsets.entries()) {
      for (const sz of [-1, 1]) {
        const sideBand = makeMesh(`carton_strap_${idx + 1}_${sz > 0 ? 'f' : 'b'}`, strapSideGeo, matStrap);
        sideBand.position.set(bx, L.skidH + L.boxH * 0.5, sz * (L.boxD * 0.5 + 0.007 * S));
        animGroup.add(sideBand);

        const crimp = makeMesh(`carton_crimp_${idx + 1}_${sz > 0 ? 'f' : 'b'}`, crimpGeo, matSteel);
        crimp.position.set(bx, L.skidH + L.boxH * 0.52, sz * (L.boxD * 0.5 + 0.014 * S));
        animGroup.add(crimp);
      }
      if (openAmount < 0.05) {
        const topBand = makeMesh(`carton_strap_top_${idx + 1}`, strapTopGeo, matStrap);
        topBand.position.set(bx, L.rimY + L.flapT + 0.018 * S, 0);
        animGroup.add(topBand);
      }
    }
    strapSideGeo.dispose(); strapTopGeo.dispose(); crimpGeo.dispose();
  }

  // 4. Smart Logistics RFID Tracking Beacon (Asymmetric Focal Affordance & Night Glow)
  const beaconGroup = markNamedPart(makeOffsetGroup(animGroup, 'rfid_beacon_assembly', {
    pos: [-L.boxW * 0.30, L.skidH + L.boxH * 0.80, L.boxD * 0.5 + 0.012 * S]
  }));
  const beaconHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  beaconGroup.add(makeMesh('rfid_beacon_housing', beaconHousingGeo, matBeaconBody));
  beaconHousingGeo.dispose();

  const beaconClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.018 * S, 0.028 * S, 0.004 * S, 1, 3.0));
  const beaconClip = makeMesh('rfid_beacon_clip', beaconClipGeo, matSteel);
  beaconClip.position.set(0, 0.032 * S, -0.002 * S);
  beaconGroup.add(beaconClip);
  beaconClipGeo.dispose();

  const rLed = 0.012 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 10, 8);
  const ledMesh = makeMesh('rfid_beacon_led', ledGeo, matBeaconGlow, false);
  ledMesh.position.set(0.032 * S, -0.004 * S, 0.012 * S);
  beaconGroup.add(ledMesh);
  ledGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.044 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const ledBar = makeMesh('rfid_beacon_bar', ledBarGeo, matBeaconGlow, false);
  ledBar.position.set(-0.020 * S, -0.004 * S, 0.012 * S);
  beaconGroup.add(ledBar);
  ledBarGeo.dispose();

  // 5. Hinged 4-Flap Top Closure System (Zeroed Rest Pose)
  // 5a. Inner Left & Right Dust Flaps (slightly below major flaps to prevent coplanar Z-fighting)
  const dustFlapGeo = makeRoundedBox(L.dustFlapW, L.flapT * 0.82, L.boxD - 0.044 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const dPivot = markNamedPart(mountPivotAtLocal(`flap_${tag}_pivot`, animGroup, [sx * (L.boxW * 0.5), L.rimY - 0.002 * S, 0], {
      role: 'dust_flap_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: sx > 0 ? { z: [-110, 0] } : { z: [0, 110] },
      defaultOpenRatio: openAmount
    }));
    const dOffset = makeOffsetGroup(dPivot, `flap_${tag}_offset`, { rot: [0, 0, sx > 0 ? -L.dustOpenRad : L.dustOpenRad] });
    const dMesh = makeMesh(`carton_dust_flap_${tag}`, dustFlapGeo, matCartonInner);
    dMesh.position.set(-sx * L.dustFlapW * 0.5, 0, 0);
    dOffset.add(dMesh);
  }
  dustFlapGeo.dispose();

  // 5b. Primary Rear Flap (`lid_pivot` — Mandatory Hinge Contract Anchor at Upper-Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY + L.flapT * 0.5 + 0.008 * S, -L.boxD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-125, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openRad, 0, 0] });

  const majorFlapGeo = makeRoundedBox(L.boxW - 0.008 * S, L.flapT, L.majorFlapD, 0.006 * S, 1, L.smooth);
  const rearFlapMesh = markNamedPart(makeMesh('carton_flap_rear', majorFlapGeo, matCarton));
  rearFlapMesh.position.set(0, 0, L.majorFlapD * 0.5);
  lidOffset.add(rearFlapMesh);

  // Rear flap tape edge (seals seam when closed, rides with flap when open)
  const flapTapeGeo = makeRoundedBox(L.boxW - 0.012 * S, 0.005 * S, 0.036 * S, 0.0015 * S, 1, 2.2);
  const rearFlapTape = makeMesh('carton_flap_rear_tape', flapTapeGeo, matTape);
  rearFlapTape.position.set(0, L.flapT * 0.5 + 0.003 * S, L.majorFlapD - 0.014 * S);
  lidOffset.add(rearFlapTape);

  // 5c. Primary Front Flap (`flap_front_pivot`)
  const frontFlapPivot = markNamedPart(mountPivotAtLocal('flap_front_pivot', animGroup, [0, L.rimY + L.flapT * 0.5 + 0.008 * S, L.boxD * 0.5], {
    role: 'front_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 125] },
    defaultOpenRatio: openAmount
  }));
  const frontFlapOffset = makeOffsetGroup(frontFlapPivot, 'flap_front_offset', { rot: [L.openRad, 0, 0] });

  const frontFlapMesh = markNamedPart(makeMesh('carton_flap_front', majorFlapGeo, matCarton));
  frontFlapMesh.position.set(0, 0, -L.majorFlapD * 0.5);
  frontFlapOffset.add(frontFlapMesh);

  const frontFlapTape = makeMesh('carton_flap_front_tape', flapTapeGeo, matTape);
  frontFlapTape.position.set(0, L.flapT * 0.5 + 0.003 * S, -(L.majorFlapD - 0.014 * S));
  frontFlapOffset.add(frontFlapTape);

  majorFlapGeo.dispose();
  flapTapeGeo.dispose();

  // 6. High-Resolution Shipping Labels & Handling Stencils (4-View Graphic Polish)
  const matWaybillDecal = makeCanvasDecal('mat_shipping_waybill', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6F3EB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(16, 16, w - 32, 52);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('PRIORITY CARGO // EXP', 28, 52, w - 56);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('DEST: HUB-09 / BAY-4B', 28, 100, w - 56);
    ctx2d.fillText('WT: 42.5 KG   LOT: 8841', 28, 130, w - 56);
    // Crisp barcode bars
    let bx = 28;
    const widths = [6, 3, 9, 4, 2, 8, 5, 3, 7, 4, 9, 2, 6, 4, 8, 3, 5, 7, 3, 9, 4, 6, 3, 8, 5];
    for (let i = 0; i < widths.length && bx < w - 110; i++) {
      ctx2d.fillRect(bx, 150, widths[i], 76);
      bx += widths[i] + (i % 3 === 0 ? 7 : 4);
    }
    // Mini QR square
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w - 92, 150, 66, 66);
    ctx2d.fillRect(w - 82, 160, 18, 18);
    ctx2d.fillRect(w - 54, 160, 18, 18);
    ctx2d.fillRect(w - 82, 188, 18, 18);
    ctx2d.fillRect(w - 56, 190, 14, 14);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.0 });

  mountSurfaceDecal('carton_front_waybill', bodyMesh, matWaybillDecal, [L.boxW * 0.42, 0.20 * S], {
    face: '+z',
    offsetUV: [L.boxW * 0.14, 0.10 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matStencilDecal = makeCanvasDecal('mat_handling_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#232830';
    ctx2d.fillStyle = '#232830';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    // Twin UP arrows
    for (const ax of [64, 116]) {
      ctx2d.beginPath();
      ctx2d.moveTo(ax, 42);
      ctx2d.lineTo(ax - 18, 74);
      ctx2d.lineTo(ax + 18, 74);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillRect(ax - 6, 72, 12, 62);
    }
    ctx2d.fillRect(42, 144, 96, 10);
    // Fragile glass glyph
    ctx2d.beginPath();
    ctx2d.moveTo(166, 48);
    ctx2d.lineTo(212, 48);
    ctx2d.lineTo(204, 98);
    ctx2d.lineTo(174, 98);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillRect(185, 98, 8, 42);
    ctx2d.fillRect(168, 140, 42, 10);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('THIS SIDE UP · MAX 4', 24, 212, w - 48);
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0, transparent: true });

  mountSurfaceDecal('carton_front_stencil', bodyMesh, matStencilDecal, [0.22 * S, 0.22 * S], {
    face: '+z',
    offsetUV: [-L.boxW * 0.24, -0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('carton_side_stencil_l', bodyMesh, matStencilDecal, [0.24 * S, 0.24 * S], {
    face: '+x',
    offsetUV: [0, -0.10 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('carton_side_stencil_r', bodyMesh, matStencilDecal, [0.24 * S, 0.24 * S], {
    face: '-x',
    offsetUV: [0, -0.10 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearPlacard = makeCanvasDecal('mat_rear_placard', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B422';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 16);
    ctx2d.lineTo(w - 16, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 16);
    ctx2d.lineTo(16, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CLASS 9', w * 0.5, h * 0.5 - 4, w - 80);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('DOCK-B // 04', w * 0.5, h * 0.5 + 34, w - 96);
  }, { width: 256, height: 256, roughness: 0.58, metalness: 0.0, transparent: true });

  mountSurfaceDecal('carton_rear_placard', bodyMesh, matRearPlacard, [0.26 * S, 0.26 * S], {
    face: '-z',
    offsetUV: [0, -0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matTopStencil = makeCanvasDecal('mat_top_flap_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#232830';
    ctx2d.fillStyle = '#232830';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DO NOT USE BLADE', w * 0.5, 56, w - 36);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('HEAVY FREIGHT · 42.5 KG', w * 0.5, 96, w - 36);
  }, { width: 256, height: 128, roughness: 0.84, metalness: 0.0, transparent: true });

  mountSurfaceDecal('carton_top_flap_stencil', rearFlapMesh, matTopStencil, [L.boxW * 0.52, L.majorFlapD * 0.56], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 7. Strongly-Bound Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, floorTopY + 0.24 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.flapT * 0.5 + 0.006 * S, L.majorFlapD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_carton_body',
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