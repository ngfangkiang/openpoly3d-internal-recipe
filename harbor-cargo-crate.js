// Asset: harbor_cargo_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Openable Maritime Shipping Crate
export const meta = {
  id: 'harbor_cargo_crate',
  name: 'Harbor Cargo Crate',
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
  affordances: ['placeable_floor', 'openable_container', 'stackable_prop', 'loot_source', 'customizable_colorway'],
  sceneTags: ['harbor', 'port', 'cargo', 'crate', 'shipping', 'maritime', 'dock', 'logistics', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow crate bay for maritime cargo, supply drops, or mission items',
    top_stack: 'Top center of crate lid between stacking ribs for smaller crates or dockside props',
    slot_1: 'Front-left interior cargo compartment slot',
    slot_2: 'Rear-right interior cargo compartment slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_pine',
      options: ['weathered_pine', 'naval_slate', 'hazard_ochre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.78,
      max: 1.34,
      step: 0.04
    },
    hasCargoContents: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerBracing: {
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
      label: 'Weathered Dockside Crate',
      values: { colorway: 'weathered_pine', accentColor: '', crateWidth: 1.04, hasCargoContents: true, hasCornerBracing: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Port Box',
      values: { colorway: 'naval_slate', accentColor: '', crateWidth: 0.78, hasCargoContents: false, hasCornerBracing: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Freight Supply Crate',
      values: { colorway: 'hazard_ochre', accentColor: '', crateWidth: 1.34, hasCargoContents: true, hasCornerBracing: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Harbor Beacon Crate',
      values: { colorway: 'naval_slate', accentColor: '#FF9E2C', crateWidth: 1.08, hasCargoContents: true, hasCornerBracing: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Braced Empty Crate',
      values: { colorway: 'hazard_ochre', accentColor: '#00E5FF', crateWidth: 1.22, hasCargoContents: false, hasCornerBracing: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'wooden_shipping_barrel',
    'dockside_cargo_pallet',
    'brass_harbor_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_pine', 'naval_slate', 'hazard_ochre'], 'weathered_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.78, 1.34, 1.04);
  const hasCargoContents = options.hasCargoContents !== undefined ? Boolean(options.hasCargoContents) : true;
  const hasCornerBracing = options.hasCornerBracing !== undefined ? Boolean(options.hasCornerBracing) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasCargoContents, hasCornerBracing, openAmount, nightMode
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
    weathered_pine: { wood: '#9E7348', woodDark: '#6E4B2B', iron: '#3B434E', brass: '#D4A24C', tarp: '#3D6B5E', rope: '#C9AE7E', beacon: '#FF9E2C', plaque: '#2D343D' },
    naval_slate:    { wood: '#667582', woodDark: '#47535E', iron: '#2C333B', brass: '#C8A45D', tarp: '#2F5680', rope: '#BFA982', beacon: '#00E5FF', plaque: '#232A32' },
    hazard_ochre:   { wood: '#B87B35', woodDark: '#7C4F1F', iron: '#333840', brass: '#E2B44B', tarp: '#8C3B32', rope: '#D1B88B', beacon: '#FF9E2C', plaque: '#292D33' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_pine;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const skidH = 0.082;
  const bodyW = crateWidth;
  const bodyH = 0.68;
  const bodyD = 0.74;
  const wallThick = 0.068;
  const recessDepth = bodyH * 0.80;
  const cavityFloorY = skidH + (bodyH - recessDepth);
  const innerW = bodyW - wallThick * 2 - 0.024;
  const innerD = bodyD - wallThick * 2 - 0.024;
  const lidH = 0.082;
  const battenH = 0.032;
  const lidHingeY = skidH + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const railThick = 0.022;
  const railW = 0.072;

  const L = strictLayout({
    skidH, bodyW, bodyH, bodyD, wallThick, recessDepth, cavityFloorY,
    innerW, innerD, lidH, battenH, lidHingeY, lidHingeZ, railThick, railW,
    hasCargoContents: hasCargoContents ? 1 : 0,
    hasCornerBracing: hasCornerBracing ? 1 : 0
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_crate_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTarp = makeMat('mat_crate_tarp', 'cloth_accent', {
    color: pal.tarp, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_crate_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matPlaque = makeMat('mat_crate_plaque', 'secondary_trim', {
    color: pal.plaque, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.65
  });
  const matGlass = makeMat('mat_crate_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
  });
  const matBeacon = makeMat('mat_crate_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.16, metalness: 0.08,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.60 : 0.28,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.60
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_pine;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_wood_dark) matByName.mat_crate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_tarp) matByName.mat_crate_tarp.color.set(p.tarp);
    if (matByName.mat_crate_rope) matByName.mat_crate_rope.color.set(p.rope);
    if (matByName.mat_crate_plaque) matByName.mat_crate_plaque.color.set(p.plaque);
    if (matByName.mat_crate_beacon) {
      matByName.mat_crate_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_crate_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_crate_beacon, bHex, 1.45);
    }
    if (matByName.mat_lantern_core) {
      setDayEmissive(matByName.mat_lantern_core, '#FF9E2C', 0.28);
      setNightEmissive(matByName.mat_lantern_core, '#FF9E2C', 1.60);
    }
  });

  // 1. Forklift Runner Skids (Primary floor contact at y = 0)
  const skidGeo = makeRoundedBox(0.11, L.skidH, L.bodyD + 0.024, 0.014, 2, smooth);
  for (const [idx, sx] of [-L.bodyW * 0.42, 0, L.bodyW * 0.42].entries()) {
    const skid = makeMesh(`crate_skid_${idx + 1}`, skidGeo, matWoodDark);
    skid.position.set(sx, L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const stringerGeo = makeRoundedBox(L.bodyW - 0.04, 0.032, 0.072, 0.008, 1, smooth);
  for (const [idx, sz] of [-L.bodyD * 0.34, L.bodyD * 0.34].entries()) {
    const str = makeMesh(`crate_stringer_${idx + 1}`, stringerGeo, matWoodDark);
    str.position.set(0, L.skidH - 0.016, sz);
    animGroup.add(str);
  }
  stringerGeo.dispose();

  // 2. Hollow Crate Body (True upward-opening recessed cavity)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.recessDepth, 0.016, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('crate_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.skidH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Exterior Frame Rails & Plank Battens (Stepped proud >= 0.014m to avoid coplanar Z-fighting)
  const hRailFBGeo = makeRoundedBox(L.bodyW + 0.028, L.railW, L.railThick, 0.008, 1, smooth);
  const vStileFBGeo = makeRoundedBox(L.railW, L.bodyH - L.railW * 2 + 0.012, L.railThick, 0.008, 1, smooth);
  const hRailLRGeo = makeRoundedBox(L.railThick, L.railW, L.bodyD - 0.016, 0.008, 1, smooth);
  const vStileLRGeo = makeRoundedBox(L.railThick, L.bodyH - L.railW * 2 + 0.012, L.railW, 0.008, 1, smooth);

  for (const sz of [-1, 1]) {
    const zPos = sz * (L.bodyD * 0.5 + L.railThick * 0.42);
    const tagZ = sz > 0 ? 'f' : 'b';
    for (const [rIdx, ry] of [L.skidH + L.railW * 0.5, L.skidH + L.bodyH - L.railW * 0.5].entries()) {
      const rail = makeMesh(`crate_rail_${tagZ}_${rIdx + 1}`, hRailFBGeo, matWoodDark);
      rail.position.set(0, ry, zPos);
      animGroup.add(rail);
    }
    for (const sx of [-1, 1]) {
      const stile = makeMesh(`crate_stile_${tagZ}_${sx > 0 ? 'l' : 'r'}`, vStileFBGeo, matWoodDark);
      stile.position.set(sx * (L.bodyW * 0.5 - L.railW * 0.5 + 0.012), L.skidH + L.bodyH * 0.5, zPos);
      animGroup.add(stile);
    }
  }
  for (const sx of [-1, 1]) {
    const xPos = sx * (L.bodyW * 0.5 + L.railThick * 0.42);
    const tagX = sx > 0 ? 'l' : 'r';
    for (const [rIdx, ry] of [L.skidH + L.railW * 0.5, L.skidH + L.bodyH - L.railW * 0.5].entries()) {
      const rail = makeMesh(`crate_side_rail_${tagX}_${rIdx + 1}`, hRailLRGeo, matWoodDark);
      rail.position.set(xPos, ry, 0);
      animGroup.add(rail);
    }
    for (const sz of [-1, 1]) {
      const stile = makeMesh(`crate_side_stile_${tagX}_${sz > 0 ? 'f' : 'b'}`, vStileLRGeo, matWoodDark);
      stile.position.set(xPos, L.skidH + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - L.railW * 0.5 - 0.008));
      animGroup.add(stile);
    }
  }
  hRailFBGeo.dispose(); vStileFBGeo.dispose(); hRailLRGeo.dispose(); vStileLRGeo.dispose();

  // Horizontal slat seams on side and rear panels for tactile wood plank relief
  const seamFBGeo = makeRoundedBox(L.bodyW - L.railW * 2 - 0.012, 0.010, 0.009, 0.003, 1, 2.4);
  const seamLRGeo = makeRoundedBox(0.009, 0.010, L.bodyD - L.railW * 2 - 0.024, 0.003, 1, 2.4);
  for (const frac of [0.34, 0.66]) {
    const sy = L.skidH + L.bodyH * frac;
    const seamB = makeMesh(`crate_plank_seam_b_${Math.round(frac * 100)}`, seamFBGeo, matWoodDark);
    seamB.position.set(0, sy, -L.bodyD * 0.5 - 0.002);
    animGroup.add(seamB);
    for (const sx of [-1, 1]) {
      const seamS = makeMesh(`crate_plank_seam_${sx > 0 ? 'l' : 'r'}_${Math.round(frac * 100)}`, seamLRGeo, matWoodDark);
      seamS.position.set(sx * (L.bodyW * 0.5 + 0.002), sy, 0);
      animGroup.add(seamS);
    }
  }
  seamFBGeo.dispose(); seamLRGeo.dispose();

  // 4. Forged Iron Corner Brackets & 1.5x Chunky Rivets
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.088, 0.088, 0.010, 1, 3.0));
  const rRivet = 0.011;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * (L.bodyW * 0.5 - 0.018);
      const bz = sz * (L.bodyD * 0.5 - 0.018);
      for (const [bIdx, by] of [L.skidH + 0.044, L.skidH + L.bodyH - 0.044].entries()) {
        const brk = makeMesh(`crate_corner_brk_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${bIdx + 1}`, bracketGeo, matIron);
        brk.position.set(bx, by, bz);
        animGroup.add(brk);

        const rivF = makeMesh(`crate_rivet_fb_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${bIdx + 1}`, rivetGeo, matBrass);
        rivF.position.set(sx * (L.bodyW * 0.5 - 0.032), by, sz * (L.bodyD * 0.5 + 0.026));
        animGroup.add(rivF);

        const rivS = makeMesh(`crate_rivet_lr_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${bIdx + 1}`, rivetGeo, matBrass);
        rivS.position.set(sx * (L.bodyW * 0.5 + 0.026), by, sz * (L.bodyD * 0.5 - 0.032));
        animGroup.add(rivS);
      }
    }
  }
  bracketGeo.dispose(); rivetGeo.dispose();

  // 5. Optional Diagonal Cross-Bracing, Tie-Down Rings & Side Rope Handles
  if (hasCornerBracing) {
    const innerSpanH = L.bodyH - L.railW * 2 - 0.016;
    const innerSpanW = L.bodyW - L.railW * 2 - 0.016;
    const innerSpanD = L.bodyD - L.railW * 2 - 0.028;
    const diagLenB = Math.hypot(innerSpanW, innerSpanH);
    const diagAngB = Math.atan2(innerSpanH, innerSpanW);
    const diagBackGeo = makeRoundedBox(diagLenB, 0.056, 0.014, 0.005, 1, smooth);
    const diagBack = markNamedPart(makeMesh('crate_brace_back', diagBackGeo, matWoodDark));
    diagBack.position.set(0, L.skidH + L.bodyH * 0.5, -L.bodyD * 0.5 - 0.008);
    diagBack.rotation.z = diagAngB;
    animGroup.add(diagBack);
    diagBackGeo.dispose();

    const diagLenS = Math.hypot(innerSpanD, innerSpanH);
    const diagAngS = Math.atan2(innerSpanH, innerSpanD);
    const diagSideGeo = makeRoundedBox(0.014, 0.056, diagLenS, 0.005, 1, smooth);
    const eyeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.064, 0.064, 0.008, 1, 2.8));
    const rRing = 0.044;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.010, 8, 14);
    const rRope = 0.013;

    for (const sx of [-1, 1]) {
      const tagX = sx > 0 ? 'l' : 'r';
      const diagS = makeMesh(`crate_brace_${tagX}`, diagSideGeo, matWoodDark);
      diagS.position.set(sx * (L.bodyW * 0.5 + 0.008), L.skidH + L.bodyH * 0.5, 0);
      diagS.rotation.x = sx * diagAngS;
      animGroup.add(diagS);

      const eyeBase = makeMesh(`crate_lashing_plate_${tagX}`, eyeBaseGeo, matIron);
      eyeBase.position.set(sx * (L.bodyW * 0.5 + 0.014), L.skidH + L.bodyH * 0.62, 0);
      animGroup.add(eyeBase);

      const ring = makeMesh(`crate_lashing_ring_${tagX}`, ringGeo, matIron);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(sx * (L.bodyW * 0.5 + 0.034), L.skidH + L.bodyH * 0.58, 0);
      animGroup.add(ring);

      const ropeLoopGeo = makeTaperedTube([
        [sx * (L.bodyW * 0.5 + 0.014), L.skidH + L.bodyH * 0.34, -0.11],
        [sx * (L.bodyW * 0.5 + 0.042), L.skidH + L.bodyH * 0.29, -0.05],
        [sx * (L.bodyW * 0.5 + 0.044), L.skidH + L.bodyH * 0.28, 0.05],
        [sx * (L.bodyW * 0.5 + 0.014), L.skidH + L.bodyH * 0.34, 0.11]
      ], rRope, 14, 7, { profile: 'round' });
      const ropeHandle = makeMesh(`crate_rope_handle_${tagX}`, ropeLoopGeo, matRope);
      animGroup.add(ropeHandle);
      ropeLoopGeo.dispose();
    }
    diagSideGeo.dispose(); eyeBaseGeo.dispose(); ringGeo.dispose();
  }

  // 6. Front Shipping Manifest Plaque, Stencil Decal, Padlock Hasp & Night Beacon
  const plaqueW = Math.min(L.bodyW * 0.54, 0.54);
  const plaqueH = 0.25;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018, 0.006, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('crate_manifest_plaque', plaqueGeo, matPlaque));
  plaqueMesh.position.set(0, L.skidH + L.bodyH * 0.44, L.bodyD * 0.5 + 0.010);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matManifestDecal = makeCanvasDecal('mat_harbor_manifest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E5B24C';
    ctx2d.fillRect(24, 24, w - 48, 52);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARBOR FREIGHT', w * 0.5, 51, w - 72);
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('PORT-04 · 420KG', w * 0.5, 134, w - 68);
    ctx2d.fillStyle = '#D4A24C';
    for (let i = 0; i < 18; i++) {
      const bw = (i % 3 === 0) ? 10 : 5;
      ctx2d.fillRect(46 + i * 23, 178, bw, 46);
    }
  }, { width: 512, height: 256, roughness: 0.46, metalness: 0.14 });

  mountSurfaceDecal('crate_front_manifest', plaqueMesh, matManifestDecal, [plaqueW * 0.92, plaqueH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Front Heavy Latch Plate & Brass Padlock
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.062, 0.052], [0.062, 0.052], [0.048, -0.058], [0, -0.082], [-0.048, -0.058]],
    0.020, 0.005, { axis: 'z', cornerRadius: 0.007, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_latch_plate', lockPlateGeo, matIron));
  lockPlate.position.set(0, L.lidHingeY - 0.052, L.bodyD * 0.5 + 0.014);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.062, 0.028, 0.008, 1, 2.8));
  const padlockBody = makeMesh('crate_padlock_body', padlockBodyGeo, matBrass);
  padlockBody.position.set(0, L.lidHingeY - 0.095, L.bodyD * 0.5 + 0.032);
  animGroup.add(padlockBody);
  padlockBodyGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.018, 0.005, 8, 12, Math.PI);
  const shackle = makeMesh('crate_padlock_shackle', shackleGeo, matIron);
  shackle.position.set(0, L.lidHingeY - 0.064, L.bodyD * 0.5 + 0.032);
  animGroup.add(shackle);
  shackleGeo.dispose();

  // Asymmetric Dockside Tracking Beacon (Upper-Right Front Rail Affordance)
  const beaconBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.054, 0.024, 0.008, 1, 2.8));
  const beaconX = L.bodyW * 0.34;
  const beaconY = L.lidHingeY - 0.036;
  const beaconBezel = markNamedPart(makeMesh('crate_beacon_bezel', beaconBezelGeo, matBrass));
  beaconBezel.position.set(beaconX, beaconY, L.bodyD * 0.5 + 0.016);
  animGroup.add(beaconBezel);
  beaconBezelGeo.dispose();

  const rBeacon = 0.018;
  const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rBeacon, 0)));
  const beaconLens = markNamedPart(makeMesh('crate_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(beaconX, beaconY, L.bodyD * 0.5 + 0.030);
  beaconLens.scale.set(1.15, 0.85, 0.72);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // 7. Interior Maritime Cargo (Analytically Packed, Zero Clipping with Closed Lid)
  if (hasCargoContents) {
    const dunnageGeo = makeRoundedBox(L.innerW - 0.016, 0.024, L.innerD - 0.016, 0.008, 1, 2.3);
    const dunnage = makeMesh('crate_interior_mat', dunnageGeo, matTarp);
    dunnage.position.set(0, L.cavityFloorY + 0.012, 0);
    animGroup.add(dunnage);
    dunnageGeo.dispose();

    const cargoBaseY = L.cavityFloorY + 0.024;

    // 7a. Rolled Canvas Tarpaulin Bundle on Left Side
    const rRoll = Math.min(0.105, L.innerW * 0.16);
    const rollLen = L.innerD * 0.78;
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5],
      [rRoll * 0.92, -rollLen * 0.5],
      [rRoll, -rollLen * 0.44],
      [rRoll * 0.97, 0],
      [rRoll, rollLen * 0.44],
      [rRoll * 0.92, rollLen * 0.5],
      [0, rollLen * 0.5]
    ], 14);
    const rollX = -L.innerW * 0.28;
    const tarpRoll = markNamedPart(makeMesh('cargo_tarp_roll', rollGeo, matTarp));
    tarpRoll.rotation.x = Math.PI * 0.5;
    tarpRoll.position.set(rollX, cargoBaseY + rRoll, 0);
    animGroup.add(tarpRoll);
    rollGeo.dispose();

    const strapGeo = new THREE.TorusGeometry(rRoll + 0.005, 0.007, 6, 14);
    for (const [sIdx, sz] of [-rollLen * 0.28, rollLen * 0.28].entries()) {
      const strap = makeMesh(`cargo_tarp_strap_${sIdx + 1}`, strapGeo, matRope);
      strap.position.set(rollX, cargoBaseY + rRoll, sz);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    // 7b. Analytically Stacked Timber Supply Kegs / Cylinders (Rear-Right Pyramid)
    const rKeg = Math.min(0.072, L.innerW * 0.11);
    const kegLen = Math.min(0.24, L.innerW * 0.36);
    const kegGeo = makeLatheProfile([
      [0, -kegLen * 0.5],
      [rKeg * 0.86, -kegLen * 0.5],
      [rKeg, -kegLen * 0.22],
      [rKeg, kegLen * 0.22],
      [rKeg * 0.86, kegLen * 0.5],
      [0, kegLen * 0.5]
    ], 12);
    const kegCenterX = L.innerW * 0.22;
    const kegBackZ = -L.innerD * 0.22;
    const kegCoords = [
      [kegCenterX, cargoBaseY + rKeg, kegBackZ - rKeg * 1.04],
      [kegCenterX, cargoBaseY + rKeg, kegBackZ + rKeg * 1.04],
      [kegCenterX, cargoBaseY + rKeg + rKeg * Math.sqrt(3) + 0.002, kegBackZ]
    ];
    for (const [kIdx, [kx, ky, kz]] of kegCoords.entries()) {
      const keg = makeMesh(`cargo_supply_keg_${kIdx + 1}`, kegGeo, matWoodDark);
      keg.rotation.z = Math.PI * 0.5;
      keg.rotation.y = (rand() - 0.5) * 0.06;
      keg.position.set(kx, ky, kz);
      animGroup.add(keg);
    }
    kegGeo.dispose();

    // 7c. Coiled Mooring Rope Stack (Resting cleanly on Tarpaulin Roll)
    const ropeCoilGeo = new THREE.TorusGeometry(0.088, 0.020, 8, 16);
    for (const [cIdx, cyOff] of [0.020, 0.056].entries()) {
      const coil = makeMesh(`cargo_rope_coil_${cIdx + 1}`, ropeCoilGeo, matRope);
      coil.rotation.x = Math.PI * 0.5;
      coil.position.set(rollX, cargoBaseY + rRoll * 2 + cyOff - 0.006, 0.02);
      animGroup.add(coil);
    }
    ropeCoilGeo.dispose();

    // 7d. Brass Harbor Storm Lantern (Front-Right Compartment, Glowing Core)
    const lanternX = L.innerW * 0.22;
    const lanternZ = L.innerD * 0.20;
    const rLantern = 0.072;
    const lanternBaseGeo = makeLatheProfile([
      [0, 0],
      [rLantern, 0],
      [rLantern * 0.94, 0.048],
      [rLantern * 0.70, 0.062],
      [0, 0.062]
    ], 14);
    const lanternBase = markNamedPart(makeMesh('cargo_lantern_base', lanternBaseGeo, matBrass));
    lanternBase.position.set(lanternX, cargoBaseY, lanternZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.62, 0],
      [rLantern * 0.76, 0.070],
      [rLantern * 0.60, 0.140],
      [0, 0.140]
    ], 14);
    const lanternGlass = makeMesh('cargo_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, cargoBaseY + 0.060, lanternZ);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternCoreGeo = new THREE.SphereGeometry(0.028, 10, 8);
    const lanternCore = markNamedPart(makeMesh('cargo_lantern_core', lanternCoreGeo, matLanternCore, false));
    lanternCore.position.set(lanternX, cargoBaseY + 0.125, lanternZ);
    animGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.82, 0],
      [rLantern * 0.58, 0.036],
      [rLantern * 0.22, 0.052],
      [0, 0.056]
    ], 14);
    const lanternCap = makeMesh('cargo_lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(lanternX, cargoBaseY + 0.198, lanternZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();
  }

  // 8. Articulated Hinged Crate Lid (Zeroed Rest Pose + Preview Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidSlabGeo = makeRoundedBox(L.bodyW + 0.036, L.lidH, L.bodyD + 0.036, 0.014, 2, smooth, 0.97);
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidSlabGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidSlabGeo.dispose();

  // Top Stacking Battens (Left & Right longitudinal ribs for top_down silhouette)
  const topBattenGeo = makeRoundedBox(0.095, L.battenH, L.bodyD + 0.012, 0.008, 1, smooth);
  for (const sx of [-1, 1]) {
    const batten = makeMesh(`crate_lid_batten_${sx > 0 ? 'l' : 'r'}`, topBattenGeo, matWoodDark);
    batten.position.set(sx * (L.bodyW * 0.36), L.lidH + L.battenH * 0.45, L.bodyD * 0.5);
    lidOffset.add(batten);
  }
  topBattenGeo.dispose();

  // Rear Heavy Forged Steel Strap Hinges
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.018, 0.22, 0.005, 1, 2.8));
  const hingePinGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.082, 8);
  for (const sx of [-1, 1]) {
    const hx = sx * (L.bodyW * 0.32);
    const strap = makeMesh(`crate_lid_hinge_strap_${sx > 0 ? 'l' : 'r'}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidH + 0.006, 0.10);
    lidOffset.add(strap);

    const pin = makeMesh(`crate_lid_hinge_pin_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, 0.006, -0.012);
    lidOffset.add(pin);
  }
  hingeStrapGeo.dispose(); hingePinGeo.dispose();

  // Lid Front Latch Hasp Loop
  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.088, 0.020, 0.006, 1, 2.8));
  const lidHasp = makeMesh('crate_lid_hasp', lidHaspGeo, matIron);
  lidHasp.position.set(0, -0.006, L.bodyD + 0.022);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  // Top Lid Stencil Decal (Centered cleanly between stacking battens)
  const matTopStencil = makeCanvasDecal('mat_crate_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2218';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#2B2218';
    for (const ax of [w * 0.34, w * 0.66]) {
      ctx2d.beginPath();
      ctx2d.moveTo(ax, 54);
      ctx2d.lineTo(ax + 24, 96);
      ctx2d.lineTo(ax + 10, 96);
      ctx2d.lineTo(ax + 10, 142);
      ctx2d.lineTo(ax - 10, 142);
      ctx2d.lineTo(ax - 10, 96);
      ctx2d.lineTo(ax - 24, 96);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THIS SIDE UP', w * 0.5, 198, w - 56);
  }, { width: 256, height: 256, roughness: 0.76, metalness: 0.02 });

  const stencilSize = Math.min(L.bodyW * 0.44, L.bodyD * 0.52);
  mountSurfaceDecal('crate_top_stencil', lidMesh, matTopStencil, [stencilSize, stencilSize], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.06, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.cavityFloorY + 0.04, L.innerD * 0.18], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.24, L.cavityFloorY + 0.04, -L.innerD * 0.18], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.battenH, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_harbor_crate',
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