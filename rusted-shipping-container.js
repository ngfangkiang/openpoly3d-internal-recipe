// Asset: rusted_shipping_container | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Industrial weathered ISO cargo container with swinging double doors, corrugated steel hull,
// recessed hollow interior, optional salvage cargo cluster, and night hazard beacon.

export const meta = {
  id: 'rusted_shipping_container',
  name: 'Rusted Shipping Container',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.2,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cover_barrier', 'stackable', 'customizable_colorway'],
  sceneTags: ['industrial', 'container', 'rusted', 'cargo', 'debris', 'shipping', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of container floor bay for placing loot crates, barrels, or salvage',
    slot_1: 'Front-left interior cargo bay slot',
    slot_2: 'Rear-right interior cargo bay slot',
    top_stack: 'Top center of container roof for stacking props or additional containers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oxide_red',
      options: ['oxide_red', 'harbor_teal', 'weathered_ochre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    containerLength: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.6,
      max: 4.8,
      step: 0.2
    },
    hasInteriorCargo: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Oxide Red Cargo Container',
      values: { colorway: 'oxide_red', accentColor: '', containerLength: 3.6, hasInteriorCargo: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Harbor Box',
      values: { colorway: 'harbor_teal', accentColor: '', containerLength: 2.6, hasInteriorCargo: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Long Ochre Freight Unit',
      values: { colorway: 'weathered_ochre', accentColor: '', containerLength: 4.8, hasInteriorCargo: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Dockyard Open Bay',
      values: { colorway: 'harbor_teal', accentColor: '#FF9E2C', containerLength: 3.8, hasInteriorCargo: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide-Open Salvage Shell',
      values: { colorway: 'weathered_ochre', accentColor: '#00E5FF', containerLength: 4.2, hasInteriorCargo: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'rusted_oil_drum_cluster',
    'wooden_cargo_pallet_stack',
    'industrial_hazard_barricade',
    'scrap_metal_debris_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oxide_red', 'harbor_teal', 'weathered_ochre'], 'oxide_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const containerLength = clamp(options.containerLength, 2.6, 4.8, 3.6);
  const hasInteriorCargo = options.hasInteriorCargo !== undefined ? Boolean(options.hasInteriorCargo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, containerLength, hasInteriorCargo, openAmount, nightMode, scale: scaleVal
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
    oxide_red:       { body: '#8E3E2E', rust: '#6B3623', frame: '#363C45', bright: '#8E98A4', wood: '#8C6540', drum: '#3B5C6B', glow: '#FF9E2C' },
    harbor_teal:     { body: '#366970', rust: '#75412A', frame: '#2E353E', bright: '#96A0AB', wood: '#845F3B', drum: '#9B4B33', glow: '#FF9E2C' },
    weathered_ochre: { body: '#A67834', rust: '#6E3A24', frame: '#3A3E44', bright: '#9AA3AD', wood: '#7C5736', drum: '#4B6352', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.oxide_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const w = 1.66 * S;
  const h = 1.72 * S;
  const d = containerLength * S;
  const skidH = 0.065 * S;
  const wallT = 0.085 * S;
  const floorDeckH = 0.028 * S;
  const floorTopY = skidH + wallT + floorDeckH;
  const bodyCenterY = skidH + h * 0.5;
  const roofTopY = skidH + h;
  const cornerW = 0.14 * S;
  const doorGap = 0.014 * S;
  const doorW = (w - wallT * 2 - doorGap * 2) * 0.5;
  const doorH = h - wallT * 2 - doorGap;
  const doorT = 0.056 * S;
  const doorHingeX = w * 0.5 - wallT;
  const doorHingeZ = d * 0.5 - 0.012 * S;
  const recessDepth = d - wallT * 1.45;
  const rearInnerZ = d * 0.5 - recessDepth;
  const ribPitch = 0.24 * S;
  const sideRibCount = Math.max(7, Math.floor((d - cornerW * 2.4) / ribPitch));
  const roofRibCount = Math.max(6, Math.floor((d - cornerW * 2.4) / (0.28 * S)));
  const rRod = 0.015 * S;
  const rHinge = 0.020 * S;
  const rRivet = 0.011 * S;
  const rDrum = 0.23 * S;
  const rBeacon = 0.058 * S;

  const L = strictLayout({
    S, w, h, d, skidH, wallT, floorDeckH, floorTopY, bodyCenterY, roofTopY,
    cornerW, doorGap, doorW, doorH, doorT, doorHingeX, doorHingeZ,
    recessDepth, rearInnerZ, ribPitch, sideRibCount, roofRibCount,
    rRod, rHinge, rRivet, rDrum, rBeacon
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matBody = makeMat('mat_container_body', 'primary_surface', {
    color: pal.body, roughness: 0.62, metalness: 0.28, hdrMetalness: 0.48,
    weathering: 'subtle', microKind: 'panel_lines'
  });
  const matRust = makeMat('mat_container_rust', 'secondary_trim', {
    color: pal.rust, roughness: 0.88, metalness: 0.08,
    weathering: 'worn', microKind: 'stone'
  });
  const matFrame = makeMat('mat_container_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle', microKind: 'metal'
  });
  const matBright = makeMat('mat_container_hardware', 'metal_hardware', {
    color: pal.bright, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_cargo_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matDrum = makeMat('mat_cargo_drum', 'secondary_trim', {
    color: pal.drum, roughness: 0.52, metalness: 0.36, hdrMetalness: 0.64,
    weathering: 'subtle'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#FFE0B2', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oxide_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_container_body) matByName.mat_container_body.color.set(p.body);
    if (matByName.mat_container_rust) matByName.mat_container_rust.color.set(p.rust);
    if (matByName.mat_container_frame) matByName.mat_container_frame.color.set(p.frame);
    if (matByName.mat_container_hardware) matByName.mat_container_hardware.color.set(p.bright);
    if (matByName.mat_cargo_wood) matByName.mat_cargo_wood.color.set(p.wood);
    if (matByName.mat_cargo_drum) matByName.mat_cargo_drum.color.set(p.drum);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.16);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.45);
    }
  });

  // Primary hollow container hull (opens toward +Z)
  const hullGeo = makeRecessedPanel(L.w, L.h, L.d, L.wallT, L.recessDepth, 0.018 * S, { upAxis: '+z' });
  const hullMesh = markNamedPart(makeMesh('container_hull', hullGeo, matBody));
  hullMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // Interior timber floor deck
  const deckGeo = makeRoundedBox(L.w - L.wallT * 2 - 0.024 * S, L.floorDeckH, L.recessDepth - 0.03 * S, 0.006 * S, 1, 2.8);
  const deckMesh = markNamedPart(makeMesh('interior_floor_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.skidH + L.wallT + L.floorDeckH * 0.5, L.rearInnerZ + (L.recessDepth - 0.03 * S) * 0.5 + 0.01 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // 8 ISO corner castings + bottom skid runners + structural frame rails
  const cornerCastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerW, L.cornerW, L.cornerW, 0.014 * S, 1, smoothVal));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.h - L.cornerW * 1.4, 0.095 * S, 0.012 * S, 1, smoothVal));
  const topLongRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.088 * S, L.d - L.cornerW * 1.6, 0.010 * S, 1, smoothVal));
  const botLongRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.11 * S, L.d - L.cornerW * 1.6, 0.010 * S, 1, smoothVal));

  for (const sx of [-1, 1]) {
    const xEdge = sx * (L.w * 0.5 - L.cornerW * 0.38);
    for (const sz of [-1, 1]) {
      const zEdge = sz * (L.d * 0.5 - L.cornerW * 0.38);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const castBot = makeMesh(`iso_corner_bot_${tag}`, cornerCastGeo, matFrame);
      castBot.position.set(xEdge, L.skidH + L.cornerW * 0.32, zEdge);
      animGroup.add(castBot);

      const castTop = makeMesh(`iso_corner_top_${tag}`, cornerCastGeo, matFrame);
      castTop.position.set(xEdge, L.roofTopY - L.cornerW * 0.32, zEdge);
      animGroup.add(castTop);

      const post = makeMesh(`corner_post_${tag}`, cornerPostGeo, matFrame);
      post.position.set(sx * (L.w * 0.5 - 0.032 * S), L.bodyCenterY, sz * (L.d * 0.5 - 0.032 * S));
      animGroup.add(post);
    }

    const topRail = makeMesh(`top_rail_${sx > 0 ? 'l' : 'r'}`, topLongRailGeo, matFrame);
    topRail.position.set(sx * (L.w * 0.5 - 0.025 * S), L.roofTopY - 0.032 * S, 0);
    animGroup.add(topRail);

    const botRail = makeMesh(`bot_rail_${sx > 0 ? 'l' : 'r'}`, botLongRailGeo, matFrame);
    botRail.position.set(sx * (L.w * 0.5 - 0.028 * S), L.skidH + 0.045 * S, 0);
    animGroup.add(botRail);
  }
  cornerCastGeo.dispose(); cornerPostGeo.dispose(); topLongRailGeo.dispose(); botLongRailGeo.dispose();

  // Cross-beam headers (front & rear top/bottom) + forklift pockets
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w - L.cornerW * 1.4, 0.09 * S, 0.09 * S, 0.010 * S, 1, smoothVal));
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'front' : 'rear';
    const topHeader = makeMesh(`header_top_${tag}`, headerGeo, matFrame);
    topHeader.position.set(0, L.roofTopY - 0.032 * S, sz * (L.d * 0.5 - 0.03 * S));
    animGroup.add(topHeader);

    const botSill = makeMesh(`sill_bot_${tag}`, headerGeo, matFrame);
    botSill.position.set(0, L.skidH + 0.038 * S, sz * (L.d * 0.5 - 0.03 * S));
    animGroup.add(botSill);
  }
  headerGeo.dispose();

  const forkPocketGeo = makeRecessedPanel(0.075 * S, 0.088 * S, 0.28 * S, 0.016 * S, 0.045 * S, 0.006 * S, { upAxis: '+x' });
  const forkPocketGeoR = makeRecessedPanel(0.075 * S, 0.088 * S, 0.28 * S, 0.016 * S, 0.045 * S, 0.006 * S, { upAxis: '-x' });
  for (const [fIdx, fz] of [[-0.46 * S], [0.46 * S]].map((v, i) => [i + 1, v[0]])) {
    const fpL = makeMesh(`fork_pocket_l_${fIdx}`, forkPocketGeo, matFrame);
    fpL.position.set(L.w * 0.5 + 0.004 * S, L.skidH + 0.045 * S, fz);
    animGroup.add(fpL);

    const fpR = makeMesh(`fork_pocket_r_${fIdx}`, forkPocketGeoR, matFrame);
    fpR.position.set(-L.w * 0.5 - 0.004 * S, L.skidH + 0.045 * S, fz);
    animGroup.add(fpR);
  }
  forkPocketGeo.dispose(); forkPocketGeoR.dispose();

  // Corrugated side walls (±X)
  const sideRibGeo = makeRoundedBox(0.038 * S, L.h - 0.24 * S, 0.115 * S, 0.009 * S, 1, 2.4);
  const sideSpan = (L.sideRibCount - 1) * L.ribPitch;
  for (let i = 0; i < L.sideRibCount; i++) {
    const rz = -sideSpan * 0.5 + i * L.ribPitch;
    const useRust = (i % 5 === 1 || i === L.sideRibCount - 2);
    const ribL = makeMesh(`side_rib_l_${i}`, sideRibGeo, useRust ? matRust : matBody);
    ribL.position.set(L.w * 0.5 + 0.009 * S, L.bodyCenterY, rz);
    animGroup.add(ribL);

    const ribR = makeMesh(`side_rib_r_${i}`, sideRibGeo, (i % 4 === 2) ? matRust : matBody);
    ribR.position.set(-L.w * 0.5 - 0.009 * S, L.bodyCenterY, rz);
    animGroup.add(ribR);
  }
  sideRibGeo.dispose();

  // Corrugated rear bulkhead (-Z) + rear rust streak plate & vent louver
  const rearRibGeo = makeRoundedBox(0.115 * S, L.h - 0.24 * S, 0.038 * S, 0.009 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const rx = (-2 + i) * 0.26 * S;
    const rRib = makeMesh(`rear_rib_${i}`, rearRibGeo, i === 3 ? matRust : matBody);
    rRib.position.set(rx, L.bodyCenterY, -L.d * 0.5 - 0.009 * S);
    animGroup.add(rRib);
  }
  rearRibGeo.dispose();

  const rearVentGeo = makeRecessedPanel(0.32 * S, 0.18 * S, 0.042 * S, 0.022 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('rear_vent_louver', rearVentGeo, matFrame));
  rearVent.position.set(-0.34 * S, L.roofTopY - 0.28 * S, -L.d * 0.5 - 0.022 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  // Corrugated roof (+Y) + asymmetric salvage beacon & conduit
  const roofRibGeo = makeRoundedBox(L.w - 0.22 * S, 0.034 * S, 0.125 * S, 0.008 * S, 1, 2.4);
  const roofSpan = (L.roofRibCount - 1) * (0.28 * S);
  for (let i = 0; i < L.roofRibCount; i++) {
    const rz = -roofSpan * 0.5 + i * (0.28 * S);
    const roofRib = makeMesh(`roof_rib_${i}`, roofRibGeo, i % 3 === 0 ? matRust : matBody);
    roofRib.position.set(0, L.roofTopY + 0.008 * S, rz);
    animGroup.add(roofRib);
  }
  roofRibGeo.dispose();

  // Asymmetric bolted steel repair patch on +X rear-lower flank + flat placard plates for shipping decals
  const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.44 * S, 0.58 * S, 0.006 * S, 1, 2.8));
  const patchMesh = markNamedPart(makeMesh('side_repair_patch', patchGeo, matRust));
  patchMesh.position.set(L.w * 0.5 + 0.028 * S, L.skidH + 0.46 * S, -L.d * 0.22);
  animGroup.add(patchMesh);
  patchGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [ry, rz] of [[-0.17 * S, -0.23 * S], [0.17 * S, -0.23 * S], [-0.17 * S, 0.23 * S], [0.17 * S, 0.23 * S]]) {
    const rv = makeMesh(`patch_rivet_${ry > 0 ? 't' : 'b'}_${rz > 0 ? 'f' : 'r'}`, rivetGeo, matBright);
    rv.position.set(L.w * 0.5 + 0.041 * S, L.skidH + 0.46 * S + ry, -L.d * 0.22 + rz);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Flat steel placard plates on both sides (host unobstructed shipping stencil decals)
  const placardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.42 * S, 0.92 * S, 0.006 * S, 1, 2.8));
  const placardL = markNamedPart(makeMesh('side_placard_l', placardGeo, matFrame));
  placardL.position.set(L.w * 0.5 + 0.028 * S, L.bodyCenterY + 0.22 * S, L.d * 0.14);
  animGroup.add(placardL);

  const placardR = markNamedPart(makeMesh('side_placard_r', placardGeo, matFrame));
  placardR.position.set(-L.w * 0.5 - 0.028 * S, L.bodyCenterY + 0.22 * S, -L.d * 0.08);
  animGroup.add(placardR);
  placardGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_shipping_stencil_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, cw - 20, ch - 20);
    // Hazard diagonal stripe band along bottom
    ctx2d.fillStyle = '#E0A82E';
    ctx2d.fillRect(14, ch - 52, cw - 28, 36);
    ctx2d.fillStyle = '#22262C';
    for (let sx = -40; sx < cw; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, ch - 16);
      ctx2d.lineTo(sx + 20, ch - 16);
      ctx2d.lineTo(sx + 38, ch - 52);
      ctx2d.lineTo(sx + 18, ch - 52);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#ECE6D8';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText('OP3D 482910', 28, 86, cw - 56);
    ctx2d.fillStyle = '#C9BFA8';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('MAX GROSS 24,000 KG', 28, 134, cw - 56);
    ctx2d.fillText('TARE 2,250 KG · 22G1', 28, 170, cw - 56);
  }, { width: 512, height: 256, roughness: 0.58, metalness: 0.14 });

  mountSurfaceDecal('stencil_decal_l', placardL, matStencilDecal, [0.84 * S, 0.36 * S], {
    face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('stencil_decal_r', placardR, matStencilDecal, [0.84 * S, 0.36 * S], {
    face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rooftop hazard beacon assembly (asymmetric front-right roof corner) + interior rear work light
  const beaconX = -L.w * 0.34;
  const beaconZ = L.d * 0.34;
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.055 * S, 0.16 * S, 0.010 * S, 1, 2.8));
  const beaconBase = markNamedPart(makeMesh('roof_beacon_base', beaconBaseGeo, matFrame));
  beaconBase.position.set(beaconX, L.roofTopY + 0.025 * S, beaconZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.56, L.rBeacon * 0.66, 0.09 * S, lodSeg(12, 8));
  const beaconCore = markNamedPart(makeMesh('roof_beacon_core', beaconCoreGeo, matGlow, false));
  beaconCore.position.set(beaconX, L.roofTopY + 0.095 * S, beaconZ);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = new THREE.CylinderGeometry(L.rBeacon * 0.88, L.rBeacon, 0.12 * S, lodSeg(14, 10));
  const beaconDome = makeMesh('roof_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(beaconX, L.roofTopY + 0.105 * S, beaconZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const beaconCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.024 * S, 0.13 * S, 0.006 * S, 1, 2.6));
  const beaconCap = makeMesh('roof_beacon_cap', beaconCapGeo, matFrame);
  beaconCap.position.set(beaconX, L.roofTopY + 0.172 * S, beaconZ);
  animGroup.add(beaconCap);
  beaconCapGeo.dispose();

  makeStrutBetween('roof_beacon_conduit', [beaconX, L.roofTopY + 0.028 * S, beaconZ], [-L.w * 0.44, L.roofTopY + 0.028 * S, L.d * 0.12], 0.012 * S, matBright, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

  // Interior overhead bulkhead work strip light (localized night accent)
  const lampHousingGeo = makeRoundedBox(0.54 * S, 0.052 * S, 0.075 * S, 0.008 * S, 1, 2.6);
  const lampHousing = makeMesh('interior_lamp_housing', lampHousingGeo, matFrame);
  lampHousing.position.set(0, L.roofTopY - L.wallT - 0.032 * S, L.rearInnerZ + 0.12 * S);
  animGroup.add(lampHousing);
  lampHousingGeo.dispose();

  const lampStripGeo = makeRoundedBox(0.44 * S, 0.022 * S, 0.042 * S, 0.005 * S, 1, 2.4);
  const lampStrip = makeMesh('interior_lamp_strip', lampStripGeo, matGlow, false);
  lampStrip.position.set(0, L.roofTopY - L.wallT - 0.056 * S, L.rearInnerZ + 0.12 * S);
  animGroup.add(lampStrip);
  lampStripGeo.dispose();

  // Optional interior cargo cluster (wooden pallet + supply crate + rusted steel drum)
  if (hasInteriorCargo) {
    const palletW = 0.64 * S;
    const palletH = 0.075 * S;
    const palletD = 0.64 * S;
    const crateX = -0.26 * S;
    const crateZ = -L.d * 0.18;

    const palletGeo = makeRoundedBox(palletW, palletH, palletD, 0.008 * S, 1, 2.8);
    const palletMesh = markNamedPart(makeMesh('cargo_pallet', palletGeo, matWood));
    palletMesh.position.set(crateX, L.floorTopY + palletH * 0.5, crateZ);
    animGroup.add(palletMesh);
    palletGeo.dispose();

    const crateW = 0.56 * S;
    const crateH = 0.52 * S;
    const crateD = 0.56 * S;
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.014 * S, 1, 2.8));
    const crateMesh = markNamedPart(makeMesh('cargo_supply_crate', crateGeo, matWood));
    crateMesh.position.set(crateX, L.floorTopY + palletH + crateH * 0.5, crateZ);
    crateMesh.rotation.y = 0.09;
    animGroup.add(crateMesh);
    crateGeo.dispose();

    const strapGeo = makeRoundedBox(crateW + 0.022 * S, 0.048 * S, crateD + 0.022 * S, 0.006 * S, 1, 2.6);
    for (const [sIdx, sy] of [[1, -0.15 * S], [2, 0.15 * S]]) {
      const strap = makeMesh(`cargo_crate_strap_${sIdx}`, strapGeo, matFrame);
      strap.position.set(crateX, L.floorTopY + palletH + crateH * 0.5 + sy, crateZ);
      strap.rotation.y = 0.09;
      animGroup.add(strap);
    }
    strapGeo.dispose();

    // Watertight closed lathe rusted oil drum spaced cleanly away from crate
    const drumH = 0.72 * S;
    const drumX = 0.34 * S;
    const drumZ = L.d * 0.14;
    const drumPts = [
      [0, 0],
      [L.rDrum * 0.96, 0],
      [L.rDrum, 0.03 * S],
      [L.rDrum, 0.22 * S],
      [L.rDrum * 1.07, 0.24 * S],
      [L.rDrum, 0.26 * S],
      [L.rDrum, 0.46 * S],
      [L.rDrum * 1.07, 0.48 * S],
      [L.rDrum, 0.50 * S],
      [L.rDrum, drumH - 0.03 * S],
      [L.rDrum * 0.95, drumH],
      [0, drumH]
    ];
    const drumGeo = makeLatheProfile(drumPts, lodSeg(16, 10), null, 28);
    const drumMesh = markNamedPart(makeMesh('cargo_oil_drum', drumGeo, matDrum));
    drumMesh.position.set(drumX, L.floorTopY, drumZ);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    const bungGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.024 * S, 8);
    const bung = makeMesh('cargo_drum_bung', bungGeo, matBright);
    bung.position.set(drumX + 0.08 * S, L.floorTopY + drumH + 0.01 * S, drumZ + 0.06 * S);
    animGroup.add(bung);
    bungGeo.dispose();
  }

  // Articulated double cargo doors (+Z front face, zeroed rest pose)
  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.012 * S, 1, smoothVal));
  const doorRibGeo = makeRoundedBox(L.doorW - 0.14 * S, 0.055 * S, 0.026 * S, 0.006 * S, 1, 2.4);
  const rodGeo = new THREE.CylinderGeometry(L.rRod, L.rRod, L.doorH - 0.08 * S, lodSeg(10, 6));
  const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.085 * S, lodSeg(10, 6));
  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.034 * S, 0.006 * S, 1, 2.6));
  const camKeepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.062 * S, 0.048 * S, 0.006 * S, 1, 2.6));

  const openAngle = openAmount * 2.05;

  // Left door (+X hinge, swings outward with +Y rotation)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bodyCenterY, L.doorHingeZ], {
    role: 'door_hinge_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 130] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, openAngle, 0] });

  const doorLPanel = markNamedPart(makeMesh('door_l_panel', doorPanelGeo, matBody));
  doorLPanel.position.set(-L.doorW * 0.5, 0, L.doorT * 0.5);
  doorLOffset.add(doorLPanel);

  // Right door (-X hinge, swings outward with -Y rotation)
  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorHingeX, L.bodyCenterY, L.doorHingeZ], {
    role: 'door_hinge_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-130, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -openAngle, 0] });

  const doorRPanel = markNamedPart(makeMesh('door_r_panel', doorPanelGeo, matBody));
  doorRPanel.position.set(L.doorW * 0.5, 0, L.doorT * 0.5);
  doorROffset.add(doorRPanel);

  // Populate door ribs, vertical locking rods, hinges, handles, and cam keepers
  for (const [sideTag, dirX, dHost] of [['l', -1, doorLOffset], ['r', 1, doorROffset]]) {
    for (let r = 0; r < 4; r++) {
      const ry = (-0.54 + r * 0.36) * S;
      const dRib = makeMesh(`door_${sideTag}_rib_${r}`, doorRibGeo, (r === 1 && sideTag === 'l') ? matRust : matBody);
      dRib.position.set(dirX * L.doorW * 0.5, ry, L.doorT + 0.008 * S);
      dHost.add(dRib);
    }

    for (const [kIdx, frac] of [[1, 0.32], [2, 0.72]]) {
      const rx = dirX * L.doorW * frac;
      const rod = makeMesh(`door_${sideTag}_rod_${kIdx}`, rodGeo, matBright);
      rod.position.set(rx, 0, L.doorT + 0.032 * S);
      dHost.add(rod);

      for (const cy of [-L.doorH * 0.44, L.doorH * 0.44]) {
        const keep = makeMesh(`door_${sideTag}_cam_${kIdx}_${cy > 0 ? 't' : 'b'}`, camKeepGeo, matFrame);
        keep.position.set(rx, cy, L.doorT + 0.026 * S);
        dHost.add(keep);
      }

      const handle = makeMesh(`door_${sideTag}_handle_${kIdx}`, handleGeo, matFrame);
      handle.position.set(rx + dirX * 0.055 * S, -0.18 * S, L.doorT + 0.044 * S);
      dHost.add(handle);
    }

    for (const [hIdx, hy] of [[1, -L.doorH * 0.34], [2, 0], [3, L.doorH * 0.34]]) {
      const hinge = makeMesh(`door_${sideTag}_hinge_${hIdx}`, hingeGeo, matFrame);
      hinge.position.set(0, hy, L.doorT * 0.45);
      dHost.add(hinge);
    }
  }
  doorPanelGeo.dispose(); doorRibGeo.dispose(); rodGeo.dispose(); hingeGeo.dispose(); handleGeo.dispose(); camKeepGeo.dispose();

  // Door warning stencil decal mounted on right door panel (moves with doorROffset)
  const matDoorDecal = makeCanvasDecal('mat_door_warning_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#262A30';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.fillStyle = '#E0A82E';
    ctx2d.fillRect(10, 10, cw - 20, 44);
    ctx2d.fillStyle = '#1D2026';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('CAUTION', 56, 42, cw - 40);
    ctx2d.fillStyle = '#ECE6D8';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('HEAVY DOORS', 38, 108, cw - 40);
    ctx2d.fillStyle = '#C9BFA8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('LOCK CAM BARS', 36, 152, cw - 40);
    ctx2d.fillText('BEFORE LIFT', 52, 184, cw - 40);
    ctx2d.strokeStyle = '#E0A82E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, cw - 16, ch - 16);
  }, { width: 256, height: 256, roughness: 0.56, metalness: 0.14 });

  mountSurfaceDecal('door_r_warning_decal', doorRPanel, matDoorDecal, [0.34 * S, 0.34 * S], {
    face: '+z', offsetUV: [0, 0.36 * S], surfaceOffset: 0.0045 * S, parent: doorROffset
  });

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.floorTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.w * 0.22, L.floorTopY, L.d * 0.18], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.w * 0.22, L.floorTopY, -L.d * 0.18], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.roofTopY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(hullMesh, {
    name: 'col_container_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorLPanel, {
    name: 'col_door_l',
    type: 'box',
    parentNode: doorLOffset,
    layer: 'prop'
  });
  addAutoCollider(doorRPanel, {
    name: 'col_door_r',
    type: 'box',
    parentNode: doorROffset,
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