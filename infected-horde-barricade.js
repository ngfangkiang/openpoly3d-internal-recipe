// Asset: infected_horde_barricade | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Fortified post-apocalyptic concrete-and-steel anti-horde barricade with hinged blast shutter, spikes, sandbags, razor wire & floodlight.

export const meta = {
  id: 'infected_horde_barricade',
  name: 'Infected Horde Barricade',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'defensive_cover',
    'openable_shutter',
    'destructible_prop',
    'customizable_colorway'
  ],
  sceneTags: [
    'barricade',
    'infected',
    'horde',
    'zombie',
    'post_apocalyptic',
    'quarantine',
    'defense',
    'hazard'
  ],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Top parapet rail for mounting sentry turrets, flares, or extra cover props',
    interior_socket: 'Rear defenders firing-step stash point for ammo crates or medkit pickups',
    slot_1: 'Right-post auxiliary mount for beacons, radios, or tactical signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'quarantine_hazard',
      options: ['quarantine_hazard', 'scrapyard_rust', 'military_bunker']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barricadeWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.6,
      max: 2.8,
      step: 0.2
    },
    hasRazorWire: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFloodlight: {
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
      label: 'Quarantine Line Barricade',
      values: {
        colorway: 'quarantine_hazard',
        accentColor: '',
        barricadeWidth: 2.2,
        hasRazorWire: true,
        hasFloodlight: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Alley Blockade',
      values: {
        colorway: 'scrapyard_rust',
        accentColor: '',
        barricadeWidth: 1.6,
        hasRazorWire: false,
        hasFloodlight: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Heavy Checkpoint Bulwark',
      values: {
        colorway: 'military_bunker',
        accentColor: '',
        barricadeWidth: 2.8,
        hasRazorWire: true,
        hasFloodlight: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Watch Quarantine',
      values: {
        colorway: 'quarantine_hazard',
        accentColor: '#FF9E2C',
        barricadeWidth: 2.4,
        hasRazorWire: true,
        hasFloodlight: true,
        openAmount: 0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Open Firing-Port Scrap Wall',
      values: {
        colorway: 'scrapyard_rust',
        accentColor: '#FF3B6B',
        barricadeWidth: 2.0,
        hasRazorWire: false,
        hasFloodlight: true,
        openAmount: 0.8,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'quarantine_searchlight_tower',
    'biohazard_supply_crate',
    'barbed_wire_roadblock',
    'improvised_spike_trap'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['quarantine_hazard', 'scrapyard_rust', 'military_bunker'],
    'quarantine_hazard'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barricadeWidth = clamp(options.barricadeWidth, 1.6, 2.8, 2.2);
  const hasRazorWire = options.hasRazorWire !== undefined ? Boolean(options.hasRazorWire) : true;
  const hasFloodlight = options.hasFloodlight !== undefined ? Boolean(options.hasFloodlight) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    barricadeWidth,
    hasRazorWire,
    hasFloodlight,
    openAmount,
    nightMode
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
    quarantine_hazard: {
      concrete: '#7D848C',
      bulkhead: '#4A525C',
      steel: '#3A414A',
      rust: '#8C4E32',
      wood: '#8E623C',
      sandbag: '#B8A074',
      hazard: '#E8B32A',
      rubber: '#262A30',
      glow: '#FF9E2C',
      lamp: '#FFF2C6'
    },
    scrapyard_rust: {
      concrete: '#73767A',
      bulkhead: '#6B4838',
      steel: '#464C54',
      rust: '#A4532E',
      wood: '#7A5130',
      sandbag: '#A9926E',
      hazard: '#D97B29',
      rubber: '#24272C',
      glow: '#FF3B6B',
      lamp: '#FFD8A8'
    },
    military_bunker: {
      concrete: '#7A817C',
      bulkhead: '#4B5947',
      steel: '#363D42',
      rust: '#6E5A44',
      wood: '#7E5A3A',
      sandbag: '#9E936C',
      hazard: '#D4A24C',
      rubber: '#232829',
      glow: '#00E5FF',
      lamp: '#E6F9FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.quarantine_hazard;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = barricadeWidth;
  const concreteH = 0.66;
  const wallW = baseW - 0.16;
  const wallH = 0.78;
  const wallD = 0.22;
  const wallBotY = 0.62;
  const wallCenterY = wallBotY + wallH * 0.5;
  const postX = baseW * 0.5 - 0.09;
  const postH = 1.66;
  const portW = 0.50;
  const portH = 0.28;
  const portD = 0.18;
  const portY = 1.05;
  const portZ = wallD * 0.5 + portD * 0.5 - 0.035;
  const portFrontZ = portZ + portD * 0.5;
  const shutterW = portW - 0.03;
  const shutterH = portH - 0.03;
  const wingInnerX = portW * 0.5 + 0.035;
  const wingOuterX = postX - 0.075;
  const wingSpan = Math.max(0.24, wingOuterX - wingInnerX);
  const wingCenterX = (wingInnerX + wingOuterX) * 0.5;
  const spikeCount = Math.max(4, Math.round(baseW * 2.2));
  const smoothEdge = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    baseW,
    concreteH,
    wallW,
    wallH,
    wallD,
    wallBotY,
    wallCenterY,
    postX,
    postH,
    portW,
    portH,
    portD,
    portY,
    portZ,
    portFrontZ,
    shutterW,
    shutterH,
    wingInnerX,
    wingOuterX,
    wingSpan,
    wingCenterX,
    spikeCount,
    smoothEdge
  });

  const matConcrete = makeMat('mat_barricade_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matBulkhead = makeMat('mat_barricade_bulkhead', 'primary_surface', {
    color: pal.bulkhead,
    roughness: 0.52,
    metalness: 0.16,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_barricade_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matRust = makeMat('mat_barricade_rust', 'secondary_trim', {
    color: pal.rust,
    roughness: 0.38,
    metalness: 0.50,
    hdrMetalness: 0.80,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_barricade_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matSandbag = makeMat('mat_barricade_sandbag', 'cloth_accent', {
    color: pal.sandbag,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'woven_basket'
  });
  const matHazard = makeMat('mat_barricade_hazard', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.44,
    metalness: 0.12
  });
  const matRubber = makeMat('mat_barricade_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.68,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matBeaconGlass = makeMat('mat_barricade_beacon_glass', 'glass_clear', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.52,
    depthWrite: false
  });
  const matGlow = makeMat('mat_barricade_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.75 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matLampLens = makeMat('mat_barricade_lamp_lens', 'emissive_core', {
    color: pal.lamp,
    roughness: 0.12,
    metalness: 0.10,
    emissive: pal.lamp,
    emissiveIntensity: nightMode ? 1.85 : 0.20,
    dayEmissive: pal.lamp,
    dayEmissiveIntensity: 0.20,
    nightEmissive: pal.lamp,
    nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.quarantine_hazard;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barricade_concrete) matByName.mat_barricade_concrete.color.set(p.concrete);
    if (matByName.mat_barricade_bulkhead) matByName.mat_barricade_bulkhead.color.set(p.bulkhead);
    if (matByName.mat_barricade_steel) matByName.mat_barricade_steel.color.set(p.steel);
    if (matByName.mat_barricade_rust) matByName.mat_barricade_rust.color.set(p.rust);
    if (matByName.mat_barricade_wood) matByName.mat_barricade_wood.color.set(p.wood);
    if (matByName.mat_barricade_sandbag) matByName.mat_barricade_sandbag.color.set(p.sandbag);
    if (matByName.mat_barricade_hazard) matByName.mat_barricade_hazard.color.set(p.hazard);
    if (matByName.mat_barricade_rubber) matByName.mat_barricade_rubber.color.set(p.rubber);
    if (matByName.mat_barricade_beacon_glass) matByName.mat_barricade_beacon_glass.color.set(gHex);
    if (matByName.mat_barricade_glow) {
      matByName.mat_barricade_glow.color.set(gHex);
      setDayEmissive(matByName.mat_barricade_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_barricade_glow, gHex, 1.75);
    }
    if (matByName.mat_barricade_lamp_lens) {
      matByName.mat_barricade_lamp_lens.color.set(p.lamp);
      setDayEmissive(matByName.mat_barricade_lamp_lens, p.lamp, 0.20);
      setNightEmissive(matByName.mat_barricade_lamp_lens, p.lamp, 1.85);
    }
  });

  // 1. Concrete Jersey-Barrier Base Plinth
  const jerseyProfile = [
    [-0.30, 0.018],
    [0.30, 0.018],
    [0.28, 0.15],
    [0.19, 0.33],
    [0.16, L.concreteH],
    [-0.16, L.concreteH],
    [-0.19, 0.33],
    [-0.28, 0.15]
  ];
  const concreteGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(jerseyProfile, L.baseW, 0.018, {
      axis: 'x',
      cornerRadius: 0.024,
      bevelSegments: 2
    })
  );
  const concreteBase = markNamedPart(makeMesh('barricade_concrete_base', concreteGeo, matConcrete));
  concreteBase.position.set(0, 0, 0);
  animGroup.add(concreteBase);
  concreteGeo.dispose();

  // Concrete lift notches / drainage toes
  const drainBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.065, 0.62, 0.012, 1, L.smoothEdge));
  for (const [dIdx, dx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const shoe = makeMesh(`concrete_foot_rib_${dIdx + 1}`, drainBlockGeo, matSteel);
    shoe.position.set(dx, 0.033, 0);
    animGroup.add(shoe);
  }
  drainBlockGeo.dispose();

  // 2. Upper Steel & Corrugated Bulkhead Wall + Parapet Cap
  const wallGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.022, 2, L.smoothEdge, 0.97)
  );
  const upperWall = markNamedPart(makeMesh('barricade_upper_wall', wallGeo, matBulkhead));
  upperWall.position.set(0, L.wallCenterY, 0);
  animGroup.add(upperWall);
  wallGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.06, 0.085, 0.28, 0.016, 2, L.smoothEdge));
  const topCap = markNamedPart(makeMesh('barricade_top_cap', capGeo, matSteel));
  topCap.position.set(0, L.wallBotY + L.wallH + 0.032, 0);
  animGroup.add(topCap);
  capGeo.dispose();

  // 3. Flanking Reinforced H-Posts + Ground Baseplates + Rivets
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.postH, 0.28, 0.018, 2, L.smoothEdge));
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.048, 0.31, 0.012, 1, L.smoothEdge));
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.042, 0.36, 0.010, 1, L.smoothEdge));
  const rivetGeo = new THREE.SphereGeometry(0.015, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`barricade_post_${tag}`, postGeo, matSteel));
    post.position.set(sx * L.postX, L.postH * 0.5, 0);
    animGroup.add(post);

    const pCap = makeMesh(`barricade_post_cap_${tag}`, postCapGeo, matHazard);
    pCap.position.set(sx * L.postX, L.postH + 0.014, 0);
    animGroup.add(pCap);

    const plate = makeMesh(`barricade_post_plate_${tag}`, plateGeo, matRust);
    plate.position.set(sx * L.postX, 0.021, 0);
    animGroup.add(plate);

    for (const ry of [0.82, 1.24, 1.54]) {
      const bolt = makeMesh(`post_bolt_${tag}_${Math.round(ry * 100)}`, rivetGeo, matHazard);
      bolt.position.set(sx * L.postX, ry, 0.144);
      animGroup.add(bolt);
    }
  }
  postGeo.dispose();
  postCapGeo.dispose();
  plateGeo.dispose();

  // 4. Recessed Central Firing-Port Alcove + Interior Bars & Reticle Strip
  const portGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.portW, L.portH, L.portD, 0.044, 0.13, 0.012, { face: '+z' })
  );
  const firingPort = markNamedPart(makeMesh('firing_port_recess', portGeo, matSteel));
  firingPort.position.set(0, L.portY, L.portZ);
  animGroup.add(firingPort);
  portGeo.dispose();

  const slitBarGeo = makeRoundedBox(L.portW - 0.09, 0.024, 0.026, 0.006, 1, 2.4);
  for (const [bIdx, by] of [-0.042, 0.042].entries()) {
    const bar = makeMesh(`firing_port_bar_${bIdx + 1}`, slitBarGeo, matRust);
    bar.position.set(0, L.portY + by, L.portFrontZ - 0.075);
    animGroup.add(bar);
  }
  slitBarGeo.dispose();

  const reticleGeo = makeRoundedBox(L.portW - 0.12, 0.018, 0.016, 0.004, 1, 2.2);
  const reticleStrip = makeMesh('firing_port_reticle', reticleGeo, matGlow, false);
  reticleStrip.position.set(0, L.portY + L.portH * 0.5 - 0.056, L.portFrontZ - 0.095);
  animGroup.add(reticleStrip);
  reticleGeo.dispose();

  // 5. Articulated Hinged Armored Blast Shutter (Zeroed Rest Pose + makeOffsetGroup)
  const doorLPivot = markNamedPart(
    mountPivotAtLocal('door_l_pivot', animGroup, [-L.portW * 0.5 + 0.025, L.portY, L.portFrontZ + 0.012], {
      role: 'shutter_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-105, 0] },
      defaultOpenRatio: openAmount
    })
  );
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', {
    rot: [0, -openAmount * 1.65, 0]
  });

  const hingeKnuckleGeo = makeLatheProfile(
    [[0, 0], [0.020, 0.005], [0.020, 0.065], [0, 0.070]],
    10
  );
  for (const [hIdx, hy] of [-0.075, 0.075].entries()) {
    const knuckle = makeMesh(`shutter_hinge_${hIdx + 1}`, hingeKnuckleGeo, matRust);
    knuckle.position.set(0, hy - 0.035, 0);
    doorLPivot.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const shutterGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.shutterW, L.shutterH, 0.036, 0.010, 2, L.smoothEdge)
  );
  const shutterMesh = markNamedPart(makeMesh('blast_shutter_plate', shutterGeo, matRust));
  shutterMesh.position.set(L.shutterW * 0.5 - 0.01, 0, 0.018);
  doorLOffset.add(shutterMesh);
  shutterGeo.dispose();

  const shutterRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW - 0.05, 0.030, 0.020, 0.006, 1, 2.6));
  for (const [rIdx, ry] of [-0.078, 0.078].entries()) {
    const rib = makeMesh(`shutter_rib_${rIdx + 1}`, shutterRibGeo, matSteel);
    rib.position.set(L.shutterW * 0.5 - 0.01, ry, 0.042);
    doorLOffset.add(rib);
  }
  shutterRibGeo.dispose();

  const handleGeo = makeRoundedBox(0.032, 0.095, 0.034, 0.008, 1, 2.4);
  const shutterHandle = makeMesh('shutter_pull_handle', handleGeo, matHazard);
  shutterHandle.position.set(L.shutterW - 0.065, 0, 0.048);
  doorLOffset.add(shutterHandle);
  handleGeo.dispose();

  // Shutter Hazard Decal
  const matShutterDecal = makeCanvasDecal(
    'mat_shutter_hazard_decal',
    (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2F36';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E8B32A';
      for (let i = -h; i < w + h; i += 44) {
        ctx2d.beginPath();
        ctx2d.moveTo(i, h);
        ctx2d.lineTo(i + 22, h);
        ctx2d.lineTo(i + 22 + h * 0.55, 0);
        ctx2d.lineTo(i + h * 0.55, 0);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(28, 34, w - 56, h - 68);
      ctx2d.strokeStyle = '#E8B32A';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(32, 38, w - 64, h - 76);
      ctx2d.fillStyle = '#F5F7FA';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FIRE PORT', w * 0.5, h * 0.5, w - 84);
    },
    { width: 256, height: 128, roughness: 0.42, metalness: 0.14 }
  );
  mountSurfaceDecal('shutter_front_decal', shutterMesh, matShutterDecal, [L.shutterW * 0.68, L.shutterH * 0.46], {
    face: '+z',
    offsetUV: [-0.02, 0],
    surfaceOffset: 0.005,
    parent: doorLOffset
  });

  // 6. Front Wing Details: Nailed Timber Planks (Left Wing) + Welded Scrap Plate & Biohazard Sign (Right Wing)
  const plankW = L.wingSpan - 0.02;
  const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, 0.125, 0.036, 0.009, 1, 2.35));
  for (const [pIdx, py] of [0.80, 1.00, 1.21].entries()) {
    const tiltZ = (rand() - 0.5) * 0.07;
    const plank = makeMesh(`wing_timber_plank_${pIdx + 1}`, plankGeo, matWood);
    plank.position.set(-L.wingCenterX, py, L.wallD * 0.5 + 0.018);
    plank.rotation.z = tiltZ;
    animGroup.add(plank);

    for (const nx of [-plankW * 0.36, plankW * 0.36]) {
      const nail = makeMesh(`plank_nail_${pIdx + 1}_${nx < 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
      nail.position.set(-L.wingCenterX + nx, py, L.wallD * 0.5 + 0.038);
      animGroup.add(nail);
    }
  }
  plankGeo.dispose();

  const patchW = L.wingSpan - 0.02;
  const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(patchW, 0.44, 0.030, 0.010, 1, L.smoothEdge));
  const scrapPatch = markNamedPart(makeMesh('wing_armor_patch', patchGeo, matHazard));
  scrapPatch.position.set(L.wingCenterX, 1.04, L.wallD * 0.5 + 0.015);
  scrapPatch.rotation.z = -0.025;
  animGroup.add(scrapPatch);
  patchGeo.dispose();

  const matQuarantineDecal = makeCanvasDecal(
    'mat_quarantine_sign_decal',
    (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8B32A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E2228';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);

      // Stylized biohazard trefoil emblem
      const cx = w * 0.5;
      const cy = h * 0.37;
      ctx2d.strokeStyle = '#1E2228';
      ctx2d.lineWidth = 11;
      for (let i = 0; i < 3; i++) {
        const ang = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
        ctx2d.beginPath();
        ctx2d.arc(cx + Math.cos(ang) * 26, cy + Math.sin(ang) * 26, 26, 0, Math.PI * 2);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#E8B32A';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 13, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#1E2228';
      ctx2d.lineWidth = 5;
      ctx2d.stroke();

      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(26, h * 0.64, w - 52, 48);
      ctx2d.fillStyle = '#E8B32A';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('QUARANTINE', w * 0.5, h * 0.64 + 25, w - 72);

      ctx2d.fillStyle = '#1E2228';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('HORDE ZONE', w * 0.5, h * 0.88, w - 64);
    },
    { width: 256, height: 256, roughness: 0.45, metalness: 0.08 }
  );
  mountSurfaceDecal('quarantine_warning_sign', scrapPatch, matQuarantineDecal, [patchW * 0.86, 0.36], {
    face: '+z',
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // 7. Front Anti-Horde Angled Spike Array + Crossbar
  const spikeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.04, 0.085, 0.095, 0.014, 1, L.smoothEdge));
  const spikeBar = markNamedPart(makeMesh('anti_horde_spike_bar', spikeBarGeo, matSteel));
  spikeBar.position.set(0, 0.45, 0.21);
  animGroup.add(spikeBar);
  spikeBarGeo.dispose();

  const spikeGeo = bakeConvexEdgeHighlight(
    makeLatheProfile(
      [
        [0, 0],
        [0.038, 0.02],
        [0.036, 0.36],
        [0.020, 0.52],
        [0, 0.62]
      ],
      8
    )
  );
  const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.095, 0.11, 0.014, 1, 2.5));
  const spikeSpan = L.wallW - 0.34;
  for (let i = 0; i < L.spikeCount; i++) {
    const u = L.spikeCount > 1 ? i / (L.spikeCount - 1) : 0.5;
    const sx = -spikeSpan * 0.5 + u * spikeSpan;
    const yawJitter = (rand() - 0.5) * 0.10;
    const spikeMat = i % 2 === 0 ? matWood : matRust;
    const spike = makeMesh(`horde_spike_${i + 1}`, spikeGeo, spikeMat);
    spike.position.set(sx, 0.44, 0.23);
    spike.rotation.set(1.06, yawJitter, 0);
    animGroup.add(spike);

    const sleeve = makeMesh(`horde_spike_sleeve_${i + 1}`, sleeveGeo, matSteel);
    sleeve.position.set(sx, 0.45, 0.22);
    animGroup.add(sleeve);
  }
  spikeGeo.dispose();
  sleeveGeo.dispose();

  // 8. Front-Left Stacked Sandbag Berm (Asymmetric Grounded Cluster)
  const sandbagGeo = makeSmoothBlob(0.16, {
    wSeg: 12,
    hSeg: 8,
    amp: 0.06,
    freq: 2.8,
    scaleX: 1.55,
    scaleY: 0.46,
    scaleZ: 0.86,
    seed: 19
  });
  const bagBaseX = -L.postX * 0.52;
  const sandbagPlacements = [
    [bagBaseX - 0.19, 0.068, 0.44, 0.12],
    [bagBaseX + 0.19, 0.068, 0.46, -0.09],
    [bagBaseX, 0.068, 0.58, 0.05],
    [bagBaseX - 0.08, 0.195, 0.47, -0.07],
    [bagBaseX + 0.12, 0.195, 0.50, 0.11]
  ];
  for (const [bIdx, [bx, by, bz, byaw]] of sandbagPlacements.entries()) {
    const bag = makeMesh(`front_sandbag_${bIdx + 1}`, sandbagGeo, matSandbag);
    bag.position.set(bx, by, bz);
    bag.rotation.y = byaw + (rand() - 0.5) * 0.08;
    animGroup.add(bag);
  }
  sandbagGeo.dispose();

  // 9. Back-3/4 Polish: Rear Firing Step, Diagonal Buttress Struts & Reserve Ammo Crate
  const stepW = L.wallW * 0.82;
  const stepDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepW, 0.055, 0.38, 0.010, 1, 2.4));
  const stepDeck = markNamedPart(makeMesh('rear_firing_step', stepDeckGeo, matWood));
  stepDeck.position.set(0, 0.165, -0.45);
  animGroup.add(stepDeck);
  stepDeckGeo.dispose();

  const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.145, 0.34, 0.012, 1, 2.4));
  for (const [sIdx, sx] of [-stepW * 0.38, 0, stepW * 0.38].entries()) {
    const sleeper = makeMesh(`rear_step_sleeper_${sIdx + 1}`, sleeperGeo, matConcrete);
    sleeper.position.set(sx, 0.072, -0.45);
    animGroup.add(sleeper);
  }
  sleeperGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.055, 0.20, 0.010, 1, L.smoothEdge));
  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const bx = sx * (L.postX - 0.02);
    const cleat = makeMesh(`rear_buttress_cleat_${tag}`, cleatGeo, matSteel);
    cleat.position.set(bx, 0.028, -0.68);
    animGroup.add(cleat);

    makeStrutBetween(
      `rear_buttress_strut_${tag}`,
      [bx, 1.34, -0.10],
      [bx, 0.05, -0.68],
      [0.042, 0.046],
      matRust,
      { embed: 0.03, radialSeg: 8, parent: animGroup }
    );
  }
  cleatGeo.dispose();

  // Rear-Right Reserve Ammo Crate
  const crateW = 0.42;
  const crateH = 0.24;
  const crateD = 0.28;
  const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.014, 1, 2.4));
  const ammoCrate = markNamedPart(makeMesh('rear_ammo_crate', crateGeo, matWood));
  ammoCrate.position.set(L.postX * 0.44, 0.19 + crateH * 0.5, -0.45);
  ammoCrate.rotation.y = -0.10;
  animGroup.add(ammoCrate);
  crateGeo.dispose();

  const crateBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045, crateH + 0.016, crateD + 0.018, 0.008, 1, 2.6));
  for (const [cIdx, cx] of [-0.13, 0.13].entries()) {
    const band = makeMesh(`ammo_crate_band_${cIdx + 1}`, crateBandGeo, matSteel);
    band.position.set(L.postX * 0.44 + cx * Math.cos(-0.10), 0.19 + crateH * 0.5, -0.45 - cx * Math.sin(-0.10));
    band.rotation.y = -0.10;
    animGroup.add(band);
  }
  crateBandGeo.dispose();

  // 10. Structure Knob: Coiled Razor-Wire Crown & Y-Stanchions
  if (hasRazorWire) {
    for (const sx of [-1, 1]) {
      const tag = sx < 0 ? 'l' : 'r';
      const px = sx * L.postX;
      makeStrutBetween(
        `wire_stanchion_front_${tag}`,
        [px, L.postH - 0.04, 0],
        [px, L.postH + 0.28, 0.13],
        0.022,
        matSteel,
        { embed: 0.025, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `wire_stanchion_rear_${tag}`,
        [px, L.postH - 0.04, 0],
        [px, L.postH + 0.26, -0.11],
        0.022,
        matSteel,
        { embed: 0.025, radialSeg: 8, parent: animGroup }
      );
    }

    const coilPoints = [];
    const coilSegs = 56;
    const turns = Math.max(5.5, L.baseW * 2.8);
    const rCoil = 0.155;
    for (let i = 0; i <= coilSegs; i++) {
      const t = i / coilSegs;
      const x = -L.postX + t * (L.postX * 2);
      const ang = t * Math.PI * 2 * turns;
      const y = L.postH + 0.08 + Math.sin(ang) * rCoil;
      const z = 0.01 + Math.cos(ang) * rCoil;
      coilPoints.push([x, y, z]);
    }
    const wireGeo = makeTaperedTube(coilPoints, 0.012, 56, 6, { profile: 'round' });
    const razorCoil = markNamedPart(makeMesh('razor_wire_coil', wireGeo, matSteel));
    animGroup.add(razorCoil);
    wireGeo.dispose();

    const barbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.028, 0.014, 0.004, 1, 2.6));
    const barbCount = Math.max(8, Math.round(L.baseW * 4.5));
    for (let b = 0; b < barbCount; b++) {
      const idx = Math.min(coilPoints.length - 1, Math.floor(((b + 0.5) / barbCount) * coilPoints.length));
      const pt = coilPoints[idx];
      const barb = makeMesh(`razor_barb_${b + 1}`, barbGeo, matRust);
      barb.position.set(pt[0], pt[1], pt[2]);
      barb.rotation.set(b * 0.7, b * 1.1, 0.4);
      animGroup.add(barb);
    }
    barbGeo.dispose();
  }

  // 11. Structure Knob: Asymmetric Left-Post Floodlight, Biohazard Strobe & Battery Pack
  if (hasFloodlight) {
    const mastX = -L.postX;
    const lampY = L.postH + 0.44;
    makeStrutBetween(
      'floodlight_mast',
      [mastX, L.postH - 0.06, -0.02],
      [mastX, lampY - 0.06, -0.02],
      [0.032, 0.026],
      matSteel,
      { embed: 0.03, radialSeg: 10, parent: animGroup }
    );

    const lampGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(0.30, 0.21, 0.16, 0.032, 0.08, 0.012, { face: '+z' })
    );
    const lampHousing = markNamedPart(makeMesh('floodlight_housing', lampGeo, matHazard));
    lampHousing.position.set(mastX, lampY, 0.04);
    lampHousing.rotation.x = 0.22;
    animGroup.add(lampHousing);
    lampGeo.dispose();

    const lensGeo = makeRoundedBox(0.22, 0.13, 0.020, 0.006, 1, 2.2);
    const lampLens = makeMesh('floodlight_lens', lensGeo, matLampLens, false);
    lampLens.position.set(mastX, lampY - 0.012, 0.068);
    lampLens.rotation.x = 0.22;
    animGroup.add(lampLens);
    lensGeo.dispose();

    // Biohazard Strobe Beacon atop Floodlight
    const beaconBaseY = lampY + 0.115;
    const beaconBaseGeo = makeLatheProfile(
      [[0, 0], [0.058, 0.005], [0.054, 0.036], [0, 0.040]],
      12
    );
    const beaconBase = makeMesh('strobe_beacon_base', beaconBaseGeo, matSteel);
    beaconBase.position.set(mastX, beaconBaseY, 0.02);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = makeLatheProfile(
      [[0, 0], [0.026, 0.008], [0.024, 0.068], [0, 0.082]],
      10
    );
    const beaconCore = makeMesh('strobe_beacon_core', beaconCoreGeo, matGlow, false);
    beaconCore.position.set(mastX, beaconBaseY + 0.034, 0.02);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile(
      [[0, 0], [0.048, 0.006], [0.046, 0.065], [0.034, 0.102], [0, 0.116]],
      14
    );
    const beaconDome = markNamedPart(makeMesh('strobe_beacon_dome', beaconDomeGeo, matBeaconGlass, false));
    beaconDome.position.set(mastX, beaconBaseY + 0.032, 0.02);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    // Grounded Portable Battery Pack & Power Cable
    const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.24, 0.22, 0.016, 1, L.smoothEdge));
    const battPack = markNamedPart(makeMesh('floodlight_battery_pack', battGeo, matRubber));
    battPack.position.set(mastX - 0.02, 0.12, -0.34);
    animGroup.add(battPack);
    battGeo.dispose();

    const cablePts = [
      [mastX, lampY - 0.04, -0.03],
      [mastX - 0.04, 1.48, -0.14],
      [mastX - 0.05, 0.92, -0.18],
      [mastX - 0.04, 0.42, -0.26],
      [mastX - 0.02, 0.22, -0.32]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.014, 18, 6, { profile: 'round' });
    const powerCable = makeMesh('floodlight_power_cable', cableGeo, matRubber);
    animGroup.add(powerCable);
    cableGeo.dispose();
  }

  rivetGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.wallBotY + L.wallH + 0.075, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [-L.postX * 0.28, 0.195, -0.45], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.postX, L.postH + 0.038, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([concreteBase, upperWall, topCap], {
    name: 'col_barricade_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([stepDeck, ammoCrate], {
    name: 'col_barricade_rear_step',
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