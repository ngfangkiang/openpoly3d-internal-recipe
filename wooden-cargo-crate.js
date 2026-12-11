// Asset: wooden_cargo_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Openable timber freight crate with pallet skids, diagonal braces, forged iron brackets,
// hinged lid with shipping stencil decals, glowing transit seal, and optional interior cargo.
export const meta = {
  id: 'wooden_cargo_crate',
  name: 'Wooden Cargo Crate',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'stackable', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['crate', 'cargo', 'wooden', 'shipping', 'warehouse', 'prop', 'supply'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside crate cavity for supply pickups, tools, or loot items',
    top_stack: 'Top center of crate lid for stacking smaller crates, lanterns, or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'timber_freight',
      options: ['timber_freight', 'harbor_pine', 'military_surplus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasCargoContents: {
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
      label: 'Timber Freight Crate',
      values: { colorway: 'timber_freight', accentColor: '', crateWidth: 1.0, hasCargoContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Crate',
      values: { colorway: 'harbor_pine', accentColor: '', crateWidth: 0.75, hasCargoContents: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Surplus Cargo',
      values: { colorway: 'military_surplus', accentColor: '', crateWidth: 1.30, hasCargoContents: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Supply',
      values: { colorway: 'military_surplus', accentColor: '#FF9E2C', crateWidth: 1.05, hasCargoContents: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Harbor Box',
      values: { colorway: 'harbor_pine', accentColor: '#00E5FF', crateWidth: 1.15, hasCargoContents: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'iron_bound_barrel',
    'wooden_shipping_pallet',
    'steel_crowbar_tool',
    'canvas_supply_sack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['timber_freight', 'harbor_pine', 'military_surplus'], 'timber_freight');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.75, 1.30, 1.0);
  const hasCargoContents = options.hasCargoContents !== undefined ? Boolean(options.hasCargoContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasCargoContents, openAmount, nightMode, scale: scaleVal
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
    timber_freight:   { wood: '#9C6B3F', frame: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cloth: '#C7B08A', beacon: '#FF9E2C', stencil: '#2A1D12' },
    harbor_pine:      { wood: '#B48857', frame: '#7D5A36', iron: '#434E5C', brass: '#C99746', cloth: '#D4C3A3', beacon: '#00E5FF', stencil: '#22313F' },
    military_surplus: { wood: '#6B6E4B', frame: '#4A4E36', iron: '#2E343B', brass: '#BFA054', cloth: '#9E9374', beacon: '#FF9E2C', stencil: '#1E2218' }
  };
  const pal = PALETTES[colorway] || PALETTES.timber_freight;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const bodyW = crateWidth * S;
  const bodyD = 0.84 * S;
  const skidH = 0.068 * S;
  const bodyH = 0.68 * S;
  const wallT = 0.068 * S;
  const recessD = bodyH * 0.84;
  const cavityFloorY = skidH + bodyH - recessD;
  const lidH = 0.068 * S;
  const railW = 0.068 * S;
  const railProtrude = 0.018 * S;
  const braceProtrude = 0.008 * S;
  const lidHingeY = skidH + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const rRivet = 0.012 * S;
  const rHinge = 0.018 * S;

  const L = strictLayout({
    S, bodyW, bodyD, skidH, bodyH, wallT, recessD, cavityFloorY,
    lidH, railW, railProtrude, braceProtrude, lidHingeY, lidHingeZ,
    rRivet, rHinge, hasCargoContents: hasCargoContents ? 1 : 0
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_crate_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_crate_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matBeacon = makeMat('mat_crate_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.timber_freight;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_frame) matByName.mat_crate_frame.color.set(p.frame);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_cloth) matByName.mat_crate_cloth.color.set(p.cloth);
    if (matByName.mat_crate_beacon) {
      matByName.mat_crate_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_crate_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_crate_beacon, bHex, 1.45);
    }
  });

  // 1. Pallet skids resting cleanly on y = 0
  const skidGeo = makeRoundedBox(0.11 * S, L.skidH + 0.008 * S, L.bodyD + 0.02 * S, 0.012 * S, 2, smoothVal);
  for (const [si, sx] of [-L.bodyW * 0.40, 0, L.bodyW * 0.40].entries()) {
    const skid = makeMesh(`crate_skid_${si + 1}`, skidGeo, matFrame);
    skid.position.set(sx, L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Main hollow crate body (upward-opening recessed cavity)
  const baseGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.recessD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_body', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.bodyH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 3. Exterior timber frame rails (front/back + left/right, proud of body walls)
  const fbRailGeo = makeRoundedBox(L.bodyW + L.railProtrude * 1.4, L.railW, L.railProtrude * 1.8, 0.009 * S, 2, smoothVal);
  const lrRailGeo = makeRoundedBox(L.railProtrude * 1.8, L.railW, L.bodyD - L.railProtrude * 0.4, 0.009 * S, 2, smoothVal);
  const stileGeo = makeRoundedBox(L.railW, L.bodyH - L.railW * 1.4, L.railW, 0.009 * S, 2, smoothVal);

  const railYBot = L.skidH + L.railW * 0.5;
  const railYTop = L.skidH + L.bodyH - L.railW * 0.5;
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    for (const [ryTag, ry] of [['bot', railYBot], ['top', railYTop]]) {
      const rail = makeMesh(`crate_rail_${tag}_${ryTag}`, fbRailGeo, matFrame);
      rail.position.set(0, ry, sz * (L.bodyD * 0.5 + L.railProtrude * 0.25));
      animGroup.add(rail);
    }
  }
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [ryTag, ry] of [['bot', railYBot], ['top', railYTop]]) {
      const rail = makeMesh(`crate_rail_${tag}_${ryTag}`, lrRailGeo, matFrame);
      rail.position.set(sx * (L.bodyW * 0.5 + L.railProtrude * 0.25), ry, 0);
      animGroup.add(rail);
    }
  }
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stile = makeMesh(`crate_stile_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stileGeo, matFrame);
      stile.position.set(
        sx * (L.bodyW * 0.5 - L.railW * 0.34),
        L.skidH + L.bodyH * 0.5,
        sz * (L.bodyD * 0.5 - L.railW * 0.34)
      );
      animGroup.add(stile);
    }
  }
  fbRailGeo.dispose();
  lrRailGeo.dispose();
  stileGeo.dispose();

  // 4. Diagonal timber cross-braces on all 4 vertical faces (inset below rail depth for zero Z-fighting)
  const fbBraceLen = Math.hypot(L.bodyW - L.railW * 1.5, L.bodyH - L.railW * 1.5);
  const fbBraceAng = Math.atan2(L.bodyH - L.railW * 1.5, L.bodyW - L.railW * 1.5);
  const fbBraceGeo = makeRoundedBox(fbBraceLen, 0.056 * S, L.braceProtrude * 1.8, 0.007 * S, 1, smoothVal);
  for (const sz of [-1, 1]) {
    const brace = makeMesh(`crate_brace_${sz > 0 ? 'f' : 'b'}`, fbBraceGeo, matFrame);
    brace.position.set(0, L.skidH + L.bodyH * 0.5, sz * (L.bodyD * 0.5 + L.braceProtrude * 0.25));
    brace.rotation.z = sz * fbBraceAng;
    animGroup.add(brace);
  }
  fbBraceGeo.dispose();

  const lrBraceLen = Math.hypot(L.bodyD - L.railW * 1.5, L.bodyH - L.railW * 1.5);
  const lrBraceAng = Math.atan2(L.bodyH - L.railW * 1.5, L.bodyD - L.railW * 1.5);
  const lrBraceGeo = makeRoundedBox(L.braceProtrude * 1.8, 0.056 * S, lrBraceLen, 0.007 * S, 1, smoothVal);
  for (const sx of [-1, 1]) {
    const brace = makeMesh(`crate_brace_${sx > 0 ? 'l' : 'r'}`, lrBraceGeo, matFrame);
    brace.position.set(sx * (L.bodyW * 0.5 + L.braceProtrude * 0.25), L.skidH + L.bodyH * 0.5, 0);
    brace.rotation.x = sx * lrBraceAng;
    animGroup.add(brace);
  }
  lrBraceGeo.dispose();

  // 5. Forged iron corner brackets + chunky 1.5x domed brass rivets + side iron handles
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.088 * S, 0.012 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.085 * S, 0.14 * S, 0.006 * S, 1, 2.8));
  const handleRingGeo = new THREE.TorusGeometry(0.052 * S, 0.011 * S, 8, 14);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (const [yTag, cy] of [['bot', L.skidH + 0.046 * S], ['top', L.skidH + L.bodyH - 0.046 * S]]) {
        const bracket = makeMesh(`crate_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${yTag}`, cornerBracketGeo, matIron);
        bracket.position.set(
          sx * (L.bodyW * 0.5 - 0.014 * S),
          cy,
          sz * (L.bodyD * 0.5 - 0.014 * S)
        );
        animGroup.add(bracket);

        const rFront = makeMesh(`crate_rivet_fb_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${yTag}`, rivetGeo, matBrass);
        rFront.position.set(
          sx * (L.bodyW * 0.5 - 0.026 * S),
          cy,
          sz * (L.bodyD * 0.5 + 0.030 * S)
        );
        animGroup.add(rFront);

        const rSide = makeMesh(`crate_rivet_lr_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${yTag}`, rivetGeo, matBrass);
        rSide.position.set(
          sx * (L.bodyW * 0.5 + 0.030 * S),
          cy,
          sz * (L.bodyD * 0.5 - 0.026 * S)
        );
        animGroup.add(rSide);
      }
    }

    const plate = makeMesh(`crate_handle_plate_${sx > 0 ? 'l' : 'r'}`, handlePlateGeo, matIron);
    plate.position.set(sx * (L.bodyW * 0.5 + 0.014 * S), L.skidH + L.bodyH * 0.56, 0);
    animGroup.add(plate);

    const ring = makeMesh(`crate_handle_ring_${sx > 0 ? 'l' : 'r'}`, handleRingGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.bodyW * 0.5 + 0.024 * S), L.skidH + L.bodyH * 0.50, 0);
    animGroup.add(ring);
  }
  cornerBracketGeo.dispose();
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  // 6. Front heavy latch plate + glowing transit beacon (+Z focal affordance)
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.052 * S], [0.068 * S, 0.052 * S], [0.054 * S, -0.068 * S], [0, -0.092 * S], [-0.054 * S, -0.068 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('crate_latch_plate', latchGeo, matIron));
  latchPlate.position.set(0, L.lidHingeY - 0.048 * S, L.bodyD * 0.5 + 0.018 * S);
  animGroup.add(latchPlate);
  latchGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const beaconMesh = markNamedPart(makeMesh('crate_transit_beacon', beaconGeo, matBeacon, false));
  beaconMesh.position.set(0, L.lidHingeY - 0.044 * S, L.bodyD * 0.5 + 0.036 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  // 7. Rear forged iron hinge knuckles & straps (-Z back-3/4 detail)
  const hingePinGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.092 * S, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.14 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const [hi, hx] of [-L.bodyW * 0.28, L.bodyW * 0.28].entries()) {
    const knuckle = makeMesh(`crate_hinge_knuckle_${hi + 1}`, hingePinGeo, matIron);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.016 * S);
    animGroup.add(knuckle);

    const strap = makeMesh(`crate_hinge_strap_${hi + 1}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidHingeY - 0.072 * S, L.lidHingeZ - 0.018 * S);
    animGroup.add(strap);
  }
  hingePinGeo.dispose();
  hingeStrapGeo.dispose();

  // 8. Shipping stencil decals (front +Z face & top +Y lid)
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CARGO #04', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HANDLE WITH CARE', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [0.34 * S, 0.16 * S], {
    face: '+z',
    offsetUV: [0, -0.05 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Optional interior cargo contents (strictly below lidHingeY for zero closed-lid clipping)
  if (hasCargoContents) {
    const innerW = L.bodyW - L.wallT * 2.2;
    const innerD = L.bodyD - L.wallT * 2.2;

    const linerGeo = makeRoundedBox(innerW * 0.96, 0.032 * S, innerD * 0.96, 0.012 * S, 1, 2.4);
    const liner = markNamedPart(makeMesh('crate_burlap_liner', linerGeo, matCloth));
    liner.position.set(0, L.cavityFloorY + 0.016 * S, 0);
    animGroup.add(liner);
    linerGeo.dispose();

    const parcelW = Math.min(0.28 * S, innerW * 0.44);
    const parcelH = 0.22 * S;
    const parcelD = Math.min(0.26 * S, innerD * 0.44);
    const parcelGeo = makeRoundedBox(parcelW, parcelH, parcelD, 0.024 * S, 2, 2.4);
    const strapBandGeo = makeRoundedBox(parcelW + 0.014 * S, 0.032 * S, parcelD + 0.014 * S, 0.006 * S, 1, 2.6);

    for (const [pi, px, pz] of [[1, -innerW * 0.22, -innerD * 0.14], [2, innerW * 0.20, innerD * 0.14]]) {
      const parcel = makeMesh(`crate_cargo_parcel_${pi}`, parcelGeo, matCloth);
      parcel.position.set(px, L.cavityFloorY + 0.030 * S + parcelH * 0.5, pz);
      parcel.rotation.y = (rand() - 0.5) * 0.14;
      animGroup.add(parcel);

      const band = makeMesh(`crate_parcel_band_${pi}`, strapBandGeo, matFrame);
      band.position.copy(parcel.position);
      band.rotation.copy(parcel.rotation);
      animGroup.add(band);
    }
    parcelGeo.dispose();
    strapBandGeo.dispose();

    const rCanister = Math.min(0.105 * S, innerW * 0.18);
    const canisterH = 0.30 * S;
    const canisterGeo = makeLatheProfile([
      [0, 0],
      [rCanister * 0.92, 0],
      [rCanister, 0.02 * S],
      [rCanister, canisterH - 0.04 * S],
      [rCanister * 0.72, canisterH - 0.015 * S],
      [rCanister * 0.55, canisterH],
      [0, canisterH]
    ], 14);
    const canister = markNamedPart(makeMesh('crate_supply_canister', canisterGeo, matIron));
    canister.position.set(innerW * 0.20, L.cavityFloorY + 0.028 * S, -innerD * 0.18);
    animGroup.add(canister);
    canisterGeo.dispose();

    const capGeo = makeRoundedBox(rCanister * 0.9, 0.028 * S, rCanister * 0.9, 0.008 * S, 1, 2.8);
    const cap = makeMesh('crate_canister_cap', capGeo, matBrass);
    cap.position.set(canister.position.x, canister.position.y + canisterH + 0.008 * S, canister.position.z);
    animGroup.add(cap);
    capGeo.dispose();
  }

  // 10. Hinged lid assembly (Zeroed Rest Pose on lid_pivot, preview openAmount sunk into lidOffset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidW = L.bodyW + 0.040 * S;
  const lidD = L.bodyD + 0.040 * S;
  const lidGeo = makeRoundedBox(lidW, L.lidH, lidD, 0.014 * S, 2, smoothVal);
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top battens for rich top-down silhouette
  const battenGeo = makeRoundedBox(0.088 * S, 0.026 * S, lidD - 0.03 * S, 0.007 * S, 1, smoothVal);
  for (const [bi, bx] of [-lidW * 0.36, 0, lidW * 0.36].entries()) {
    const batten = makeMesh(`crate_lid_batten_${bi + 1}`, battenGeo, matFrame);
    batten.position.set(bx, L.lidH + 0.008 * S, L.bodyD * 0.5);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  // Lid corner iron caps + brass rivets
  const lidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.lidH + 0.016 * S, 0.082 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`crate_lid_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCapGeo, matIron);
      cap.position.set(
        sx * (lidW * 0.5 - 0.036 * S),
        L.lidH * 0.5 + 0.004 * S,
        L.bodyD * 0.5 + sz * (lidD * 0.5 - 0.036 * S)
      );
      lidOffset.add(cap);

      const lidRivet = makeMesh(`crate_lid_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      lidRivet.position.set(cap.position.x, L.lidH + 0.014 * S, cap.position.z);
      lidOffset.add(lidRivet);
    }
  }
  lidCapGeo.dispose();
  rivetGeo.dispose();

  // Front lid hasp + rear lid hinge straps
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.095 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const hasp = makeMesh('crate_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.008 * S, L.bodyD + 0.028 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  for (const [hi, hx] of [-L.bodyW * 0.28, L.bodyW * 0.28].entries()) {
    makeStrutBetween(`crate_lid_hinge_arm_${hi + 1}`, [hx, 0, -0.016 * S], [hx, L.lidH + 0.006 * S, 0.14 * S], 0.015 * S, matIron, {
      embed: 0.012 * S, parent: lidOffset
    });
  }

  // Top-down shipping label decal on lid
  const matTopLabel = makeCanvasDecal('mat_crate_top_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE3C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A1D12';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(14, 14, w - 28, 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRIORITY FREIGHT', w * 0.5, 28, w - 36);
    ctx2d.fillStyle = '#2A1D12';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SEC-04 // 48 KG', w * 0.5, 76, w - 32);
  }, { width: 256, height: 128, roughness: 0.80, metalness: 0.0 });

  mountSurfaceDecal('crate_top_label', lidMesh, matTopLabel, [0.22 * S, 0.11 * S], {
    face: '+y',
    offsetUV: [0.16 * S, 0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 11. Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.022 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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