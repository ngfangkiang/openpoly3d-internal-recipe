// Asset: roll_off_dumpster | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Open-top heavy steel roll-off waste container with articulated side-hinged tailgate,
// hooklift A-frame bail bar, rear ground rollers, riveted stencil plaques, and optional debris load.

export const meta = {
  id: 'roll_off_dumpster',
  name: 'Roll-Off Dumpster',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'openable_container',
    'industrial_cover',
    'customizable_colorway'
  ],
  sceneTags: ['construction', 'industrial', 'dumpster', 'debris', 'waste', 'container', 'urban'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of dumpster bed for loose rubble, loot drops, or status VFX',
    top_stack: 'Upper rim anchor for tarpaulins, signage, or stacked construction props',
    slot_1: 'Front-right interior bed slot for crates, drums, or scrap bundles',
    slot_2: 'Rear-left interior bed slot for crates, drums, or scrap bundles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'construction_yellow',
      options: ['construction_yellow', 'municipal_green', 'industrial_blue', 'rust_red']
    },
    containerLength: {
      type: 'number',
      group: 'proportion',
      default: 3.60,
      min: 2.80,
      max: 4.60,
      step: 0.20
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasDebrisLoad: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '20-Yard Construction Yellow',
      values: {
        colorway: 'construction_yellow',
        containerLength: 3.60,
        ribCount: 4,
        hasDebrisLoad: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: '10-Yard Empty Municipal Bin',
      values: {
        colorway: 'municipal_green',
        containerLength: 2.80,
        ribCount: 3,
        hasDebrisLoad: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: '30-Yard Heavy Industrial Open',
      values: {
        colorway: 'industrial_blue',
        containerLength: 4.60,
        ribCount: 6,
        hasDebrisLoad: true,
        openAmount: 0.7,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Night Site Strobe Active',
      values: {
        colorway: 'construction_yellow',
        containerLength: 3.80,
        ribCount: 5,
        hasDebrisLoad: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Demolition Red Open Empty',
      values: {
        colorway: 'rust_red',
        containerLength: 4.20,
        ribCount: 5,
        hasDebrisLoad: false,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'concrete_jersey_barrier',
    'industrial_steel_drum',
    'construction_rubble_pile',
    'site_warning_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['construction_yellow', 'municipal_green', 'industrial_blue', 'rust_red'],
    'construction_yellow'
  );
  const containerLength = clamp(options.containerLength, 2.80, 4.60, 3.60);
  const ribCount = clampInt(options.ribCount, 3, 6, 4);
  const hasDebrisLoad = options.hasDebrisLoad !== undefined ? Boolean(options.hasDebrisLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway,
    containerLength,
    ribCount,
    hasDebrisLoad,
    openAmount,
    nightMode,
    scale: scaleVal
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
    construction_yellow: { body: '#D99B26', trim: '#363D47', hardware: '#B4BFC9', beacon: '#FF9E2C', decalBg: '#232830', decalInk: '#F4C430' },
    municipal_green:     { body: '#2E6F4E', trim: '#2E343C', hardware: '#B8C4D0', beacon: '#FF9E2C', decalBg: '#1E252A', decalInk: '#EEF5FB' },
    industrial_blue:     { body: '#2C5E8F', trim: '#323842', hardware: '#B8C4D0', beacon: '#FF9E2C', decalBg: '#1F2630', decalInk: '#F4C430' },
    rust_red:            { body: '#9E3A32', trim: '#383330', hardware: '#ADB6BF', beacon: '#FF8A3D', decalBg: '#262120', decalInk: '#F2B83B' }
  };
  const pal = PALETTES[colorway] || PALETTES.construction_yellow;

  const S = scaleVal;
  const len = containerLength * S;
  const halfL = len * 0.5;
  const width = 2.00 * S;
  const halfW = width * 0.5;
  const railH = 0.14 * S;
  const railW = 0.13 * S;
  const railX = 0.44 * S;
  const floorThick = 0.065 * S;
  const floorTopY = railH + floorThick;
  const wallH = 1.24 * S;
  const wallThick = 0.055 * S;
  const innerHalfW = halfW - wallThick;
  const innerHalfL = halfL - wallThick;
  const topRailW = 0.095 * S;
  const topRailH = 0.088 * S;
  const topRimY = floorTopY + wallH;
  const cornerPostW = 0.105 * S;
  const ribW = 0.085 * S;
  const ribDepth = 0.058 * S;
  const rRoller = 0.082 * S;
  const rollerW = 0.14 * S;
  const doorThick = 0.052 * S;
  const doorW = width - cornerPostW * 1.15;
  const doorH = wallH - 0.015 * S;
  const hingeAxisX = halfW + 0.022 * S;
  const hingeAxisY = floorTopY + doorH * 0.5;
  const hingeAxisZ = halfL + 0.016 * S;
  const rHinge = 0.024 * S;
  const rBail = 0.028 * S;
  const rBeacon = 0.064 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);

  const L = strictLayout({
    S, len, halfL, width, halfW, railH, railW, railX,
    floorThick, floorTopY, wallH, wallThick, innerHalfW, innerHalfL,
    topRailW, topRailH, topRimY, cornerPostW, ribW, ribDepth,
    rRoller, rollerW, doorThick, doorW, doorH,
    hingeAxisX, hingeAxisY, hingeAxisZ, rHinge, rBail, rBeacon, smoothness,
    ribCount, hasDebrisLoad
  });

  const matBody = makeMat('mat_dumpster_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.56,
    metalness: 0.24,
    hdrMetalness: 0.52,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_dumpster_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.44,
    metalness: 0.46,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matHardware = makeMat('mat_dumpster_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_dumpster_rubber', 'secondary_trim', {
    color: '#252930',
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBeacon = makeMat('mat_dumpster_beacon', 'emissive_core', {
    color: pal.beacon,
    roughness: 0.14,
    metalness: 0.12,
    emissive: pal.beacon,
    emissiveIntensity: nightMode ? 1.4 : 0.16,
    dayEmissive: pal.beacon,
    dayEmissiveIntensity: 0.16,
    nightEmissive: pal.beacon,
    nightEmissiveIntensity: 1.4
  });
  const matConcrete = makeMat('mat_debris_concrete', 'stone_mineral', {
    color: '#888E96',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_debris_wood', 'wood_natural', {
    color: '#9C6B3F',
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matScrapDrum = makeMat('mat_debris_drum', 'cloth_accent', {
    color: '#3B6E8C',
    roughness: 0.48,
    metalness: 0.36,
    hdrMetalness: 0.68
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.construction_yellow;
    if (matByName.mat_dumpster_body) matByName.mat_dumpster_body.color.set(p.body);
    if (matByName.mat_dumpster_trim) matByName.mat_dumpster_trim.color.set(p.trim);
    if (matByName.mat_dumpster_hardware) matByName.mat_dumpster_hardware.color.set(p.hardware);
    if (matByName.mat_dumpster_beacon) {
      matByName.mat_dumpster_beacon.color.set(p.beacon);
      setDayEmissive(matByName.mat_dumpster_beacon, p.beacon, 0.16);
      setNightEmissive(matByName.mat_dumpster_beacon, p.beacon, 1.4);
    }
  });

  const tubGroup = makeGroup('dumpster_tub_group');
  animGroup.add(tubGroup);

  // --- Underframe Skid Rails & Cross-Members ---
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.len - 0.12 * S, 0.014 * S, 1, L.smoothness));
  const skidNoseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0], [0.06 * S, 0], [0.06 * S, L.railH], [-0.02 * S, L.railH]],
    L.railW, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  for (const [si, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`skid_rail_${tag}`, railGeo, matTrim));
    rail.position.set(sx * L.railX, L.railH * 0.5, 0.02 * S);
    tubGroup.add(rail);

    const nose = makeMesh(`skid_nose_${tag}_${si}`, skidNoseGeo, matTrim);
    nose.position.set(sx * L.railX, 0, -L.halfL + 0.04 * S);
    tubGroup.add(nose);
  }
  railGeo.dispose();
  skidNoseGeo.dispose();

  const crossCount = L.ribCount + 1;
  const crossGeo = makeRoundedBox(L.width - 0.16 * S, L.railH * 0.52, 0.075 * S, 0.008 * S, 1, L.smoothness);
  for (let ci = 0; ci < crossCount; ci++) {
    const t = ci / (crossCount - 1);
    const cz = -L.halfL + 0.24 * S + t * (L.len - 0.48 * S);
    const cm = makeMesh(`underframe_cross_${ci + 1}`, crossGeo, matTrim);
    cm.position.set(0, L.railH * 0.72, cz);
    tubGroup.add(cm);
  }
  crossGeo.dispose();

  // --- Rear Steel Ground Rollers (+Z End) ---
  const rollerGeo = makeLatheProfile([
    [0, -L.rollerW * 0.5],
    [L.rRoller * 0.85, -L.rollerW * 0.5],
    [L.rRoller, -L.rollerW * 0.42],
    [L.rRoller, L.rollerW * 0.42],
    [L.rRoller * 0.85, L.rollerW * 0.5],
    [0, L.rollerW * 0.5]
  ], 18);
  const rollerAxleGeo = makeLatheProfile([
    [0, -(L.rollerW * 0.72)],
    [0.026 * S, -(L.rollerW * 0.72)],
    [0.026 * S, L.rollerW * 0.72],
    [0, L.rollerW * 0.72]
  ], 10);
  const rollerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.16 * S, 0.22 * S, 0.008 * S, 1, L.smoothness));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rx = sx * (L.halfW - 0.22 * S);
    const rz = L.halfL - 0.24 * S;

    const roller = markNamedPart(makeMesh(`ground_roller_${tag}`, rollerGeo, matHardware));
    roller.rotation.z = Math.PI * 0.5;
    roller.position.set(rx, L.rRoller + 0.002 * S, rz);
    tubGroup.add(roller);

    const axle = makeMesh(`roller_axle_${tag}`, rollerAxleGeo, matTrim);
    axle.rotation.z = Math.PI * 0.5;
    axle.position.set(rx, L.rRoller + 0.002 * S, rz);
    tubGroup.add(axle);

    for (const bx of [-1, 1]) {
      const brk = makeMesh(`roller_bracket_${tag}_${bx > 0 ? 'o' : 'i'}`, rollerBracketGeo, matTrim);
      brk.position.set(rx + bx * (L.rollerW * 0.5 + 0.022 * S), L.railH * 0.92, rz);
      tubGroup.add(brk);
    }
  }
  rollerGeo.dispose();
  rollerAxleGeo.dispose();
  rollerBracketGeo.dispose();

  // --- Hollow 4-Wall Open-Top Steel Tub (Zero Blind-Door Closure) ---
  const floorGeo = makeRoundedBox(L.width, L.floorThick, L.len, 0.012 * S, 1, L.smoothness);
  const floorMesh = markNamedPart(makeMesh('tub_floor', floorGeo, matBody));
  floorMesh.position.set(0, L.railH + L.floorThick * 0.5, 0);
  floorMesh.userData.aoOccluder = false;
  tubGroup.add(floorMesh);
  floorGeo.dispose();

  const sideWallGeo = makeRoundedBox(L.wallThick, L.wallH, L.len - 0.02 * S, 0.010 * S, 1, L.smoothness);
  const filletGeo = makeBeveledExtrude(
    [[0, 0], [0.13 * S, 0], [0, 0.13 * S]],
    L.len - L.wallThick * 2.2, 0.006 * S, { axis: 'z', bevelSegments: 1 }
  );
  const sideWalls = {};
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wall = markNamedPart(makeMesh(`tub_wall_${tag}`, sideWallGeo, matBody));
    wall.position.set(sx * (L.halfW - L.wallThick * 0.5), L.floorTopY + L.wallH * 0.5, 0);
    wall.userData.aoOccluder = false;
    tubGroup.add(wall);
    sideWalls[tag] = wall;

    const fillet = makeMesh(`tub_inner_fillet_${tag}`, filletGeo, matBody);
    fillet.position.set(sx * (L.innerHalfW - 0.004 * S), L.floorTopY - 0.004 * S, 0);
    if (sx > 0) fillet.rotation.y = Math.PI;
    fillet.userData.aoOccluder = false;
    tubGroup.add(fillet);
  }
  sideWallGeo.dispose();
  filletGeo.dispose();

  const backWallGeo = makeRoundedBox(L.width - L.wallThick * 1.6, L.wallH, L.wallThick, 0.010 * S, 1, L.smoothness);
  const backWall = markNamedPart(makeMesh('tub_wall_back', backWallGeo, matBody));
  backWall.position.set(0, L.floorTopY + L.wallH * 0.5, -L.halfL + L.wallThick * 0.5);
  backWall.userData.aoOccluder = false;
  tubGroup.add(backWall);
  backWallGeo.dispose();

  // --- Heavy Top Perimeter Tube Rails & Corner Posts ---
  const topRailSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topRailW, L.topRailH, L.len + 0.03 * S, 0.016 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const tr = makeMesh(`top_rail_${sx > 0 ? 'l' : 'r'}`, topRailSideGeo, matTrim);
    tr.position.set(sx * (L.halfW - L.wallThick * 0.42), L.topRimY + L.topRailH * 0.42, 0);
    tubGroup.add(tr);
  }
  topRailSideGeo.dispose();

  const topRailBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width - L.topRailW * 1.4, L.topRailH * 0.92, L.topRailW, 0.015 * S, 2, L.smoothness));
  const topRailBack = makeMesh('top_rail_back', topRailBackGeo, matTrim);
  topRailBack.position.set(0, L.topRimY + L.topRailH * 0.42, -L.halfL + L.wallThick * 0.42);
  tubGroup.add(topRailBack);
  topRailBackGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerPostW, L.wallH + 0.03 * S, L.cornerPostW, 0.014 * S, 1, L.smoothness));
  const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerPostW + 0.022 * S, 0.028 * S, L.cornerPostW + 0.022 * S, 0.006 * S, 1, L.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = makeMesh(`corner_post_${pTag}`, postGeo, matTrim);
      post.position.set(sx * (L.halfW - L.cornerPostW * 0.34), L.floorTopY + L.wallH * 0.5, sz * (L.halfL - L.cornerPostW * 0.34));
      tubGroup.add(post);

      const cap = makeMesh(`corner_cap_${pTag}`, capPlateGeo, matTrim);
      cap.position.set(sx * (L.halfW - L.cornerPostW * 0.34), L.topRimY + L.topRailH * 0.94, sz * (L.halfL - L.cornerPostW * 0.34));
      tubGroup.add(cap);
    }
  }
  postGeo.dispose();
  capPlateGeo.dispose();

  // --- Side Vertical Stiffener Ribs, Lower Skirt Band & Tarpaulin Hooks ---
  const ribSpan = L.halfL - L.cornerPostW * 2.4;
  const ribStep = (ribSpan * 2) / Math.max(1, L.ribCount - 1);
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribDepth, L.wallH - 0.05 * S, L.ribW, 0.010 * S, 1, L.smoothness, 0.92));
  const skirtBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.095 * S, L.len - L.cornerPostW * 1.4, 0.008 * S, 1, L.smoothness));
  const hookGeo = makeRoundedBox(0.028 * S, 0.052 * S, 0.024 * S, 0.006 * S, 1, L.smoothness);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skirt = makeMesh(`lower_skirt_${tag}`, skirtBandGeo, matTrim);
    skirt.position.set(sx * (L.halfW + 0.010 * S), L.floorTopY + 0.038 * S, 0);
    tubGroup.add(skirt);

    for (let ri = 0; ri < L.ribCount; ri++) {
      const rz = -ribSpan + ri * ribStep;
      const rib = makeMesh(`side_rib_${tag}_${ri + 1}`, ribGeo, matBody);
      rib.position.set(sx * (L.halfW + L.ribDepth * 0.42), L.floorTopY + L.wallH * 0.5, rz);
      tubGroup.add(rib);

      if (ri < L.ribCount - 1) {
        const hz = rz + ribStep * 0.5;
        const hook = makeMesh(`tarp_hook_${tag}_${ri + 1}`, hookGeo, matHardware);
        hook.position.set(sx * (L.halfW + 0.028 * S), L.floorTopY + 0.048 * S, hz);
        tubGroup.add(hook);
      }
    }
  }
  ribGeo.dispose();
  skirtBandGeo.dispose();
  hookGeo.dispose();

  // --- Side Riveted ID Plaques & Stencil Decals (Guaranteed Rib-Clear Bay) ---
  const bayCenterZ = (L.ribCount % 2 === 0) ? 0 : ribStep * 0.5;
  const bayClearW = Math.max(0.38 * S, ribStep - L.ribW - 0.06 * S);
  const plaqueW = Math.min(0.76 * S, bayClearW * 0.88);
  const plaqueH = 0.34 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, plaqueH, plaqueW, 0.004 * S, 1, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  const yardRating = L.len >= 4.2 * S ? '30 YD' : (L.len <= 3.1 * S ? '10 YD' : '20 YD');
  const matSideStencil = makeCanvasDecal('mat_side_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    // Hazard stripe footer
    const stripeH = 38;
    ctx2d.fillStyle = '#F4C430';
    ctx2d.fillRect(14, h - stripeH - 14, w - 28, stripeH);
    ctx2d.fillStyle = '#1E2228';
    for (let sx = -40; sx < w + 40; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 14);
      ctx2d.lineTo(sx + 22, h - 14);
      ctx2d.lineTo(sx + 44, h - stripeH - 14);
      ctx2d.lineTo(sx + 22, h - stripeH - 14);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = 'bold 68px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${yardRating} ROLL-OFF`, w * 0.5, h * 0.34, w - 52);

    ctx2d.fillStyle = '#E5ECF4';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('MAX LOAD 10 TON · #RD-408', w * 0.5, h * 0.62, w - 56);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plaque = markNamedPart(makeMesh(`side_plaque_${tag}`, plaqueGeo, matTrim));
    plaque.position.set(sx * (L.halfW + 0.008 * S), L.floorTopY + L.wallH * 0.54, bayCenterZ);
    tubGroup.add(plaque);

    mountSurfaceDecal(`side_stencil_${tag}`, plaque, matSideStencil, [plaqueW * 0.92, plaqueH * 0.88], {
      face: sx > 0 ? '+x' : '-x',
      surfaceOffset: 0.0045 * S,
      parent: tubGroup
    });

    for (const ry of [-1, 1]) {
      for (const rz of [-1, 1]) {
        const rv = makeMesh(`plaque_rivet_${tag}_${ry > 0 ? 't' : 'b'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
        rv.position.set(
          sx * (L.halfW + 0.018 * S),
          L.floorTopY + L.wallH * 0.54 + ry * (plaqueH * 0.42),
          bayCenterZ + rz * (plaqueW * 0.44)
        );
        tubGroup.add(rv);
      }
    }
  }
  plaqueGeo.dispose();
  rivetGeo.dispose();

  // --- Hooklift A-Frame Bail Assembly & Asymmetric Access Ladder (-Z End) ---
  const hookGroup = makeGroup('hooklift_frame_group');
  animGroup.add(hookGroup);

  const backBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.24 * S, 0.09 * S, 0.065 * S, 0.010 * S, 1, L.smoothness));
  for (const [bi, by] of [L.floorTopY + L.wallH * 0.28, L.floorTopY + L.wallH * 0.72].entries()) {
    const beam = makeMesh(`back_stiffener_${bi + 1}`, backBeamGeo, matBody);
    beam.position.set(0, by, -L.halfL - 0.024 * S);
    hookGroup.add(beam);
  }
  backBeamGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.22 * S, 0], [0.16 * S, 0.82 * S], [0, 0.96 * S]],
    0.048 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`hook_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim));
    cheek.rotation.y = Math.PI;
    cheek.position.set(sx * 0.17 * S, L.floorTopY + 0.08 * S, -L.halfL + 0.01 * S);
    hookGroup.add(cheek);
  }
  cheekGeo.dispose();

  const bailY = L.floorTopY + 0.80 * S;
  const bailZ = -L.halfL - 0.135 * S;
  const bailBar = markNamedPart(makeStrutBetween(
    'hook_bail_bar',
    [-0.17 * S, bailY, bailZ],
    [0.17 * S, bailY, bailZ],
    L.rBail,
    matHardware,
    { embed: 0.02 * S, radialSeg: 12, parent: hookGroup }
  ));
  void bailBar;

  const lowerBrace = makeStrutBetween(
    'hook_lower_pin',
    [-0.17 * S, L.floorTopY + 0.22 * S, -L.halfL - 0.15 * S],
    [0.17 * S, L.floorTopY + 0.22 * S, -L.halfL - 0.15 * S],
    0.022 * S,
    matHardware,
    { embed: 0.02 * S, radialSeg: 10, parent: hookGroup }
  );
  void lowerBrace;

  // Asymmetric steel climb ladder on -Z / +X side
  const ladX1 = 0.42 * S;
  const ladX2 = 0.78 * S;
  const ladZ = -L.halfL - 0.11 * S;
  const ladBotY = L.floorTopY + 0.12 * S;
  const ladTopY = L.topRimY - 0.04 * S;
  for (const [li, lx] of [ladX1, ladX2].entries()) {
    makeStrutBetween(`ladder_rail_${li + 1}`, [lx, ladBotY, ladZ], [lx, ladTopY, ladZ], 0.017 * S, matTrim, { parent: hookGroup });
    makeStrutBetween(`ladder_standoff_bot_${li + 1}`, [lx, ladBotY + 0.06 * S, -L.halfL + 0.01 * S], [lx, ladBotY + 0.06 * S, ladZ], 0.014 * S, matTrim, { parent: hookGroup });
    makeStrutBetween(`ladder_standoff_top_${li + 1}`, [lx, ladTopY - 0.06 * S, -L.halfL + 0.01 * S], [lx, ladTopY - 0.06 * S, ladZ], 0.014 * S, matTrim, { parent: hookGroup });
  }
  for (let ri = 0; ri < 4; ri++) {
    const ry = ladBotY + 0.12 * S + ri * ((ladTopY - ladBotY - 0.24 * S) / 3);
    makeStrutBetween(`ladder_rung_${ri + 1}`, [ladX1, ry, ladZ], [ladX2, ry, ladZ], 0.013 * S, matHardware, { embed: 0.01 * S, parent: hookGroup });
  }

  // --- Corner Safety Reflectors & Asymmetric Top Hazard Strobe Beacon ---
  const refBezelGeo = makeRoundedBox(0.030 * S, 0.14 * S, 0.056 * S, 0.006 * S, 1, L.smoothness);
  const refLensGeo = makeRoundedBox(0.016 * S, 0.11 * S, 0.036 * S, 0.004 * S, 1, L.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bx = sx * (L.halfW + 0.016 * S);
      const by = L.topRimY - 0.16 * S;
      const bz = sz * (L.halfL - L.cornerPostW * 0.34);

      const bezel = makeMesh(`reflector_bezel_${rTag}`, refBezelGeo, matRubber);
      bezel.position.set(bx, by, bz);
      tubGroup.add(bezel);

      const lens = makeMesh(`reflector_lens_${rTag}`, refLensGeo, matBeacon, false);
      lens.position.set(bx + sx * 0.012 * S, by, bz);
      tubGroup.add(lens);
    }
  }
  refBezelGeo.dispose();
  refLensGeo.dispose();

  const beaconX = L.halfW - L.cornerPostW * 0.34;
  const beaconY = L.topRimY + L.topRailH * 0.94 + 0.014 * S;
  const beaconZ = L.halfL - L.cornerPostW * 0.34;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.12, 0.042 * S], [0, 0.042 * S]
  ], 16);
  const beaconBase = markNamedPart(makeMesh('hazard_beacon_base', beaconBaseGeo, matRubber));
  beaconBase.position.set(beaconX, beaconY, beaconZ);
  tubGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.96, 0], [L.rBeacon * 0.92, 0.075 * S],
    [L.rBeacon * 0.72, 0.125 * S], [L.rBeacon * 0.32, 0.148 * S], [0, 0.152 * S]
  ], 16);
  const beaconDome = markNamedPart(makeMesh('hazard_beacon_dome', beaconDomeGeo, matBeacon, false));
  beaconDome.position.set(beaconX, beaconY + 0.036 * S, beaconZ);
  tubGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // --- Articulated Side-Hinged Tailgate Door (+Z Face, Zeroed Rest Pose) ---
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeAxisX, L.hingeAxisY, L.hingeAxisZ], {
    role: 'tailgate_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 145] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.85, 0] });

  const doorCenterX = -L.hingeAxisX;
  const doorCenterZ = -0.016 * S - L.doorThick * 0.5;

  const doorPanelGeo = makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.010 * S, 1, L.smoothness);
  const doorPanel = markNamedPart(makeMesh('tailgate_panel', doorPanelGeo, matBody));
  doorPanel.position.set(doorCenterX, 0, doorCenterZ);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  // Door perimeter frame + 2 vertical ribs flanking central hazard stencil bay
  const dfHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.02 * S, 0.078 * S, L.doorThick + 0.026 * S, 0.010 * S, 1, L.smoothness));
  const dfVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, L.doorH - 0.12 * S, L.doorThick + 0.026 * S, 0.010 * S, 1, L.smoothness));
  for (const [fi, fy] of [-L.doorH * 0.5 + 0.04 * S, L.doorH * 0.5 - 0.04 * S].entries()) {
    const fbar = makeMesh(`tailgate_frame_h_${fi + 1}`, dfHorizGeo, matTrim);
    fbar.position.set(doorCenterX, fy, doorCenterZ + 0.008 * S);
    doorOffset.add(fbar);
  }
  for (const [fi, fx] of [doorCenterX - L.doorW * 0.5 + 0.04 * S, doorCenterX + L.doorW * 0.5 - 0.04 * S].entries()) {
    const fbar = makeMesh(`tailgate_frame_v_${fi + 1}`, dfVertGeo, matTrim);
    fbar.position.set(fx, 0, doorCenterZ + 0.008 * S);
    doorOffset.add(fbar);
  }
  dfHorizGeo.dispose();
  dfVertGeo.dispose();

  const tgRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.doorH - 0.14 * S, 0.048 * S, 0.008 * S, 1, L.smoothness));
  for (const [ri, rx] of [-L.doorW * 0.28, L.doorW * 0.28].entries()) {
    const tr = makeMesh(`tailgate_rib_${ri + 1}`, tgRibGeo, matBody);
    tr.position.set(doorCenterX + rx, 0, doorCenterZ + L.doorThick * 0.5 + 0.018 * S);
    doorOffset.add(tr);
  }
  tgRibGeo.dispose();

  // Heavy barrel hinges at local x = 0, z = 0
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.075 * S], [L.rHinge, -0.075 * S], [L.rHinge, 0.075 * S], [0, 0.075 * S]
  ], 12);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.075 * S, 0.028 * S, 0.006 * S, 1, L.smoothness));
  for (const [hi, hy] of [-L.doorH * 0.32, L.doorH * 0.32].entries()) {
    const barrel = makeMesh(`tailgate_hinge_barrel_${hi + 1}`, hingeBarrelGeo, matHardware);
    barrel.position.set(0, hy, 0);
    doorOffset.add(barrel);

    const strap = makeMesh(`tailgate_hinge_strap_${hi + 1}`, hingeStrapGeo, matTrim);
    strap.position.set(-0.08 * S, hy, 0.002 * S);
    doorOffset.add(strap);
  }
  hingeBarrelGeo.dispose();
  hingeStrapGeo.dispose();

  // Vertical cam-lock latch bar & lever handle on -X side of tailgate
  const latchX = doorCenterX - L.doorW * 0.44;
  const latchZ = doorCenterZ + L.doorThick * 0.5 + 0.036 * S;
  makeStrutBetween('tailgate_latch_bar', [latchX, -L.doorH * 0.44, latchZ], [latchX, L.doorH * 0.44, latchZ], 0.018 * S, matHardware, { parent: doorOffset });
  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.042 * S, 0.034 * S, 0.008 * S, 1, L.smoothness));
  const latchHandle = markNamedPart(makeMesh('tailgate_latch_handle', handleGeo, matHardware));
  latchHandle.position.set(latchX + 0.10 * S, -0.06 * S, latchZ + 0.022 * S);
  doorOffset.add(latchHandle);
  handleGeo.dispose();

  // Tailgate hazard chevron decal (moves cleanly with doorOffset)
  const matTailgateDecal = makeCanvasDecal('mat_tailgate_chevron_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4C430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    for (let sx = -80; sx < w + 80; sx += 56) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + 28, h);
      ctx2d.lineTo(sx + 64, 0);
      ctx2d.lineTo(sx + 36, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(28, h * 0.24, w - 56, h * 0.52);
    ctx2d.strokeStyle = '#F4C430';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(32, h * 0.24 + 4, w - 64, h * 0.52 - 8);
    ctx2d.fillStyle = '#F4C430';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION · SWING DOOR', w * 0.5, h * 0.5, w - 88);
  }, { width: 512, height: 192, roughness: 0.44, metalness: 0.12 });

  mountSurfaceDecal('tailgate_hazard_decal', doorPanel, matTailgateDecal, [L.doorW * 0.46, 0.30 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // --- Optional Interior Construction Debris Load ---
  if (L.hasDebrisLoad) {
    const debrisGroup = makeGroup('debris_load_group');
    animGroup.add(debrisGroup);

    const moundRx = L.innerHalfW * 0.74;
    const moundRz = L.innerHalfL * 0.72;
    const moundGeo = makeSmoothBlob(0.55 * S, {
      wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.6,
      scaleX: moundRx / (0.55 * S),
      scaleY: (L.wallH * 0.46) / (0.55 * S),
      scaleZ: moundRz / (0.55 * S),
      seed: 19
    });
    const mound = markNamedPart(makeMesh('debris_rubble_mound', moundGeo, matConcrete));
    mound.position.set(0, L.floorTopY + L.wallH * 0.24, -0.08 * S);
    debrisGroup.add(mound);
    moundGeo.dispose();

    const slabGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.52 * S, 0.14 * S, 0.44 * S, 0.018 * S, 1, 2.2)));
    const slabSpecs = [
      [-0.36 * S, L.floorTopY + L.wallH * 0.52, -0.32 * S, 0.24, 0.42, -0.18],
      [0.32 * S, L.floorTopY + L.wallH * 0.46, 0.28 * S, -0.19, -0.65, 0.26],
      [-0.10 * S, L.floorTopY + L.wallH * 0.58, 0.14 * S, 0.15, 0.92, 0.14]
    ];
    for (let si = 0; si < slabSpecs.length; si++) {
      const [sx, sy, sz, rx, ry, rz] = slabSpecs[si];
      const slab = makeMesh(`debris_concrete_slab_${si + 1}`, slabGeo, matConcrete);
      slab.position.set(sx, sy, sz);
      slab.rotation.set(rx + (rand() - 0.5) * 0.08, ry, rz + (rand() - 0.5) * 0.08);
      debrisGroup.add(slab);
    }
    slabGeo.dispose();

    const plankGeo = makeRoundedBox(0.14 * S, 0.048 * S, Math.min(1.55 * S, L.len * 0.48), 0.008 * S, 1, L.smoothness);
    const plankSpecs = [
      [-0.28 * S, L.floorTopY + L.wallH * 0.66, -0.12 * S, -0.22, 0.34, 0.16],
      [0.24 * S, L.floorTopY + L.wallH * 0.62, -0.22 * S, 0.18, -0.28, -0.22],
      [0.04 * S, L.floorTopY + L.wallH * 0.72, 0.06 * S, -0.16, 0.58, 0.08]
    ];
    for (let pi = 0; pi < plankSpecs.length; pi++) {
      const [px, py, pz, rx, ry, rz] = plankSpecs[pi];
      const plank = makeMesh(`debris_timber_plank_${pi + 1}`, plankGeo, matWood);
      plank.position.set(px, py, pz);
      plank.rotation.set(rx, ry, rz);
      debrisGroup.add(plank);
    }
    plankGeo.dispose();

    const drumGeo = makeLatheProfile([
      [0, -0.32 * S], [0.21 * S, -0.32 * S], [0.22 * S, -0.14 * S],
      [0.205 * S, 0], [0.22 * S, 0.14 * S], [0.21 * S, 0.32 * S], [0, 0.32 * S]
    ], 14);
    const drum = markNamedPart(makeMesh('debris_scrap_drum', drumGeo, matScrapDrum));
    drum.position.set(0.38 * S, L.floorTopY + L.wallH * 0.56, -0.42 * S);
    drum.rotation.set(0.72, 0.45, 0.94);
    debrisGroup.add(drum);
    drumGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topRimY + L.topRailH * 0.9, -L.halfL * 0.35], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.innerHalfW * 0.42, L.floorTopY + 0.10 * S, L.innerHalfL * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.innerHalfW * 0.42, L.floorTopY + 0.10 * S, -L.innerHalfL * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(tubGroup, {
    name: 'col_dumpster_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_tailgate_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'prop'
  });
  addAutoCollider(hookGroup, {
    name: 'col_hooklift_frame',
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