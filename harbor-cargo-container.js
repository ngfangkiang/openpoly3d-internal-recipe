// Asset: harbor_cargo_container | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'harbor_cargo_container',
  name: 'Harbor Cargo Container',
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
  affordances: ['placeable_floor', 'openable_container', 'stackable_cargo', 'customizable_colorway'],
  sceneTags: ['harbor', 'cargo', 'container', 'shipping', 'port', 'industrial', 'logistics', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of interior marine plywood deck for loading crates, pallets, or loot',
    top_stack: 'Center of roof deck for stacking another cargo container or crane spreader',
    slot_1: 'Front-left interior deck slot for small harbor props or pickups',
    slot_2: 'Front-right interior deck slot for small harbor props or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'maritime_red',
      options: ['maritime_red', 'pacific_blue', 'port_amber', 'teal_freight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    containerLength: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.2,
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
      label: 'Maritime Red 20ft Container',
      values: {
        colorway: 'maritime_red',
        accentColor: '',
        containerLength: 3.2,
        hasInteriorCargo: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Empty Port Box',
      values: {
        colorway: 'port_amber',
        accentColor: '',
        containerLength: 2.4,
        hasInteriorCargo: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Pacific Freight Open',
      values: {
        colorway: 'pacific_blue',
        accentColor: '',
        containerLength: 4.2,
        hasInteriorCargo: true,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Dock Beacon Container',
      values: {
        colorway: 'teal_freight',
        accentColor: '#00E5FF',
        containerLength: 3.4,
        hasInteriorCargo: true,
        openAmount: 0.5,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide-Open Empty Hauler',
      values: {
        colorway: 'port_amber',
        accentColor: '#FF9E2C',
        containerLength: 3.8,
        hasInteriorCargo: false,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'harbor_wooden_pallet',
    'dockside_bollard_post',
    'industrial_oil_drum',
    'port_hazard_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['maritime_red', 'pacific_blue', 'port_amber', 'teal_freight'],
    'maritime_red'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const containerLength = clamp(options.containerLength, 2.4, 4.2, 3.2);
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
    maritime_red: { body: '#B83A32', frame: '#7A231E', drum: '#2F6FD6', beacon: '#FF9E2C', tag: 'PORTLINE' },
    pacific_blue: { body: '#2B5B8C', frame: '#1C3C5E', drum: '#C93B4B', beacon: '#00E5FF', tag: 'PACIFREIGHT' },
    port_amber:   { body: '#C9822B', frame: '#8A5416', drum: '#3B8C5A', beacon: '#FF9E2C', tag: 'HARBORKING' },
    teal_freight: { body: '#247A78', frame: '#164F4E', drum: '#D4A24C', beacon: '#00E5FF', tag: 'SEACREST' }
  };
  const pal = PALETTES[colorway] || PALETTES.maritime_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const bodyW = 1.66 * S;
  const bodyH = 1.68 * S;
  const bodyD = containerLength * S;
  const skidH = 0.08 * S;
  const frameW = 0.095 * S;
  const wallT = 0.075 * S;
  const doorThick = 0.058 * S;
  const doorGap = 0.012 * S;
  const doorLeafW = (bodyW - frameW * 2 - doorGap) * 0.5;
  const doorLeafH = bodyH - frameW * 2 - 0.012 * S;
  const doorHingeX = bodyW * 0.5 - frameW;
  const doorHingeY = skidH + bodyH * 0.5;
  const doorHingeZ = bodyD * 0.5 - 0.012 * S;
  const floorTopY = skidH + frameW + 0.026 * S;
  const roofTopY = skidH + bodyH;
  const ribCount = Math.max(6, Math.round(containerLength * 3.0));
  const smooth = roleProfile.smoothness || 2.45;
  const rRod = 0.013 * S;
  const rDrum = 0.21 * S;
  const rBeacon = 0.046 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, skidH, frameW, wallT,
    doorThick, doorGap, doorLeafW, doorLeafH,
    doorHingeX, doorHingeY, doorHingeZ,
    floorTopY, roofTopY, ribCount, smooth,
    rRod, rDrum, rBeacon
  });

  const matBody = makeMat('mat_container_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.34,
    hdrMetalness: 0.62,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_container_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.38,
    metalness: 0.46,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matHardware = makeMat('mat_container_hardware', 'metal_hardware', {
    color: '#B8C4D0',
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkIron = makeMat('mat_container_iron', 'metal_hardware', {
    color: '#3A414A',
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_container_rubber', 'secondary_trim', {
    color: '#2B3038',
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matHazard = makeMat('mat_container_hazard', 'cloth_accent', {
    color: '#E5A926',
    roughness: 0.46,
    metalness: 0.08
  });
  const matWood = makeMat('mat_container_wood', 'wood_natural', {
    color: '#9C6B3F',
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matCrateWood = makeMat('mat_cargo_crate', 'wood_natural', {
    color: '#B88450',
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matDrum = makeMat('mat_cargo_drum', 'secondary_trim', {
    color: pal.drum,
    roughness: 0.40,
    metalness: 0.38,
    hdrMetalness: 0.68
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#CFEFFF',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.62,
    depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.maritime_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_container_body) matByName.mat_container_body.color.set(p.body);
    if (matByName.mat_container_frame) matByName.mat_container_frame.color.set(p.frame);
    if (matByName.mat_cargo_drum) matByName.mat_cargo_drum.color.set(p.drum);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
  });

  const shellGeo = makeRecessedPanel(
    L.bodyW, L.bodyH, L.bodyD, L.frameW, L.bodyD - L.wallT, 0.018 * S, { upAxis: '+z' }
  );
  const shellMesh = markNamedPart(makeMesh('container_shell', shellGeo, matBody));
  shellMesh.position.set(0, L.skidH + L.bodyH * 0.5, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  const deckGeo = makeRoundedBox(
    L.bodyW - L.frameW * 2 - 0.016 * S,
    0.026 * S,
    L.bodyD - L.wallT - 0.04 * S,
    0.006 * S, 1, 2.8
  );
  const deckMesh = markNamedPart(makeMesh('interior_plywood_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.skidH + L.frameW + 0.013 * S, -L.wallT * 0.5);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const skidRailGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.11 * S, L.skidH + 0.012 * S, L.bodyD - 0.06 * S, 0.012 * S, 1, L.smooth)
  );
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`base_skid_rail_${sx > 0 ? 'l' : 'r'}`, skidRailGeo, matDarkIron);
    rail.position.set(sx * (L.bodyW * 0.5 - 0.08 * S), L.skidH * 0.5, 0);
    animGroup.add(rail);
  }
  skidRailGeo.dispose();

  const crossBeamGeo = makeRoundedBox(L.bodyW - 0.14 * S, L.skidH * 0.72, 0.10 * S, 0.010 * S, 1, L.smooth);
  for (const [ci, zFrac] of [-0.36, 0, 0.36].entries()) {
    const beam = makeMesh(`base_cross_beam_${ci + 1}`, crossBeamGeo, matDarkIron);
    beam.position.set(0, L.skidH * 0.44, zFrac * L.bodyD);
    animGroup.add(beam);
  }
  crossBeamGeo.dispose();

  const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, L.skidH * 0.84, 0.28 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const [pi, zp] of [-0.52 * S, 0.52 * S].entries()) {
      const pocket = makeMesh(`forklift_pocket_${sx > 0 ? 'l' : 'r'}_${pi + 1}`, pocketGeo, matHazard);
      pocket.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.skidH * 0.48, zp);
      animGroup.add(pocket);
    }
  }
  pocketGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.155 * S, 0.155 * S, 0.155 * S, 0.016 * S, 2, L.smooth)
  );
  const twistHoleGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.016 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [0, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`;
        const cx = sx * (L.bodyW * 0.5 - 0.062 * S);
        const cy = L.skidH + (sy ? L.bodyH - 0.062 * S : 0.062 * S);
        const cz = sz * (L.bodyD * 0.5 - 0.062 * S);
        const corner = makeMesh(`iso_corner_${tag}`, cornerGeo, matDarkIron);
        corner.position.set(cx, cy, cz);
        animGroup.add(corner);

        if (sy === 1) {
          const hole = makeMesh(`twist_lock_top_${tag}`, twistHoleGeo, matRubber, false);
          hole.position.set(cx, cy + 0.074 * S, cz);
          animGroup.add(hole);
        }
      }
    }
  }
  cornerGeo.dispose();
  twistHoleGeo.dispose();

  const topRailGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.078 * S, 0.078 * S, L.bodyD - 0.24 * S, 0.012 * S, 1, L.smooth)
  );
  const postGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.088 * S, L.bodyH - 0.24 * S, 0.088 * S, 0.012 * S, 1, L.smooth)
  );
  for (const sx of [-1, 1]) {
    for (const sy of [0, 1]) {
      const rail = makeMesh(`frame_long_rail_${sx > 0 ? 'l' : 'r'}_${sy ? 't' : 'b'}`, topRailGeo, matFrame);
      rail.position.set(
        sx * (L.bodyW * 0.5 - 0.028 * S),
        L.skidH + (sy ? L.bodyH - 0.032 * S : 0.032 * S),
        0
      );
      animGroup.add(rail);
    }
    for (const sz of [-1, 1]) {
      const post = makeMesh(`frame_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matFrame);
      post.position.set(
        sx * (L.bodyW * 0.5 - 0.032 * S),
        L.skidH + L.bodyH * 0.5,
        sz * (L.bodyD * 0.5 - 0.032 * S)
      );
      animGroup.add(post);
    }
  }
  topRailGeo.dispose();
  postGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW - 0.24 * S, 0.082 * S, 0.086 * S, 0.012 * S, 1, L.smooth)
  );
  for (const sz of [-1, 1]) {
    const hdrTop = makeMesh(`frame_header_top_${sz > 0 ? 'f' : 'b'}`, headerGeo, matFrame);
    hdrTop.position.set(0, L.roofTopY - 0.034 * S, sz * (L.bodyD * 0.5 - 0.034 * S));
    animGroup.add(hdrTop);
  }
  headerGeo.dispose();

  const sillStripGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW - 0.26 * S, 0.056 * S, 0.068 * S, 0.008 * S, 1, 2.8)
  );
  const sillStrip = markNamedPart(makeMesh('front_hazard_sill', sillStripGeo, matHazard));
  sillStrip.position.set(0, L.skidH + 0.044 * S, L.bodyD * 0.5 - 0.016 * S);
  animGroup.add(sillStrip);
  sillStripGeo.dispose();

  const sideRibSpanZ = L.bodyD - 0.34 * S;
  const sideRibStepZ = sideRibSpanZ / Math.max(1, L.ribCount - 1);
  const sideRibGeo = makeRoundedBox(0.034 * S, L.bodyH - 0.20 * S, 0.072 * S, 0.009 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < L.ribCount; i++) {
      const rz = -sideRibSpanZ * 0.5 + i * sideRibStepZ;
      const rib = makeMesh(`side_rib_${sx > 0 ? 'l' : 'r'}_${i + 1}`, sideRibGeo, matBody);
      rib.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.skidH + L.bodyH * 0.5, rz);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  const roofRibCount = Math.max(5, L.ribCount - 2);
  const roofRibSpanZ = L.bodyD - 0.42 * S;
  const roofRibStepZ = roofRibSpanZ / Math.max(1, roofRibCount - 1);
  const roofRibGeo = makeRoundedBox(L.bodyW - 0.22 * S, 0.028 * S, 0.088 * S, 0.008 * S, 1, 2.6);
  for (let i = 0; i < roofRibCount; i++) {
    const rz = -roofRibSpanZ * 0.5 + i * roofRibStepZ;
    const rRib = makeMesh(`roof_rib_${i + 1}`, roofRibGeo, matBody);
    rRib.position.set(0, L.roofTopY + 0.006 * S, rz);
    animGroup.add(rRib);
  }
  roofRibGeo.dispose();

  const rearRibGeo = makeRoundedBox(0.078 * S, L.bodyH - 0.22 * S, 0.034 * S, 0.009 * S, 1, 2.6);
  for (let i = 0; i < 5; i++) {
    const rx = (-2 + i) * (L.bodyW * 0.16);
    const rr = makeMesh(`rear_rib_${i + 1}`, rearRibGeo, matBody);
    rr.position.set(rx, L.skidH + L.bodyH * 0.5, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(rr);
  }
  rearRibGeo.dispose();

  const sidePlateW = Math.min(L.bodyD * 0.58, 1.85 * S);
  const sidePlateH = 0.54 * S;
  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, sidePlateH, sidePlateW, 0.006 * S, 1, 2.8));
  const matSideDecal = makeCanvasDecal('mat_container_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D252E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A926';
    ctx2d.fillRect(0, 0, 26, h);
    ctx2d.fillRect(w - 26, 0, 26, h);
    ctx2d.strokeStyle = '#E8EEF5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(34, 14, w - 68, h - 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 56px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.tag, w * 0.5, h * 0.40, w - 96);
    ctx2d.fillStyle = '#E5A926';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('PLCU 482910 · 22G1 HARBOR', w * 0.5, h * 0.74, w - 96);
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.18 });

  for (const sx of [-1, 1]) {
    const plate = makeMesh(`side_brand_plate_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matFrame);
    plate.position.set(sx * (L.bodyW * 0.5 + 0.026 * S), L.skidH + L.bodyH * 0.58, 0);
    animGroup.add(plate);
    mountSurfaceDecal(`side_brand_decal_${sx > 0 ? 'l' : 'r'}`, plate, matSideDecal, [sidePlateW * 0.92, sidePlateH * 0.84], {
      face: sx > 0 ? '+x' : '-x',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  sidePlateGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.34 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const rearPlate = makeMesh('rear_id_plate', rearPlateGeo, matFrame);
  rearPlate.position.set(0, L.skidH + L.bodyH * 0.62, -L.bodyD * 0.5 - 0.024 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242B35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A926';
    for (let x = -32; x < w + 32; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 22);
      ctx2d.lineTo(x + 18, h - 22);
      ctx2d.lineTo(x + 8, h);
      ctx2d.lineTo(x - 10, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PLCU 482910', w * 0.5, h * 0.42, w - 28);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.16 });
  mountSurfaceDecal('rear_id_decal', rearPlate, matRearDecal, [0.68 * S, 0.28 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const manifestBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.24 * S, 0.18 * S, 0.010 * S, 1, 2.6));
  const manifestBox = markNamedPart(makeMesh('customs_manifest_box', manifestBoxGeo, matHazard));
  manifestBox.position.set(-L.bodyW * 0.5 - 0.024 * S, L.skidH + L.bodyH * 0.30, L.bodyD * 0.34);
  animGroup.add(manifestBox);
  manifestBoxGeo.dispose();

  const ventGeo = makeRecessedPanel(0.044 * S, 0.18 * S, 0.22 * S, 0.026 * S, 0.024 * S, 0.006 * S, { upAxis: '+x' });
  const ventMesh = makeMesh('side_breather_vent', ventGeo, matDarkIron);
  ventMesh.position.set(L.bodyW * 0.5 + 0.022 * S, L.skidH + L.bodyH * 0.78, -L.bodyD * 0.34);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.075 * S, 0.14 * S, 0.014 * S, 1, 2.6));
  const beaconBase = markNamedPart(makeMesh('dock_beacon_mount', beaconBaseGeo, matDarkIron));
  const beaconX = L.bodyW * 0.5 - 0.14 * S;
  const beaconZ = L.bodyD * 0.5 - 0.16 * S;
  beaconBase.position.set(beaconX, L.roofTopY + 0.032 * S, beaconZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.62, L.rBeacon * 0.72, 0.085 * S, 10);
  const beaconCore = makeMesh('dock_beacon_core', beaconCoreGeo, matBeaconCore, false);
  beaconCore.position.set(beaconX, L.roofTopY + 0.105 * S, beaconZ);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon, 0],
    [L.rBeacon, 0.075 * S],
    [L.rBeacon * 0.82, 0.105 * S],
    [0, 0.118 * S]
  ], 12);
  const beaconDome = makeMesh('dock_beacon_dome', beaconDomeGeo, matBeaconGlass, false);
  beaconDome.position.set(beaconX, L.roofTopY + 0.068 * S, beaconZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const openAng = openAmount * 2.15;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'door_hinge_left',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 145] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, openAng, 0] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'door_hinge_right',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-145, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -openAng, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.doorLeafW, L.doorLeafH, L.doorThick, 0.012 * S, 1, L.smooth)
  );
  const gasketGeo = makeRoundedBox(L.doorLeafW + 0.014 * S, L.doorLeafH + 0.014 * S, L.doorThick * 0.56, 0.008 * S, 1, 2.8);
  const stampGeo = makeRoundedBox(L.doorLeafW * 0.74, L.doorLeafH * 0.16, 0.018 * S, 0.006 * S, 1, 2.6);
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.052 * S, 0.008 * S, 1, 2.6));
  const camRodGeo = new THREE.CylinderGeometry(L.rRod, L.rRod, L.doorLeafH - 0.04 * S, 8);
  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.046 * S, 0.006 * S, 1, 2.6));
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.032 * S, 0.026 * S, 0.007 * S, 1, 2.6));
  const gripGeo = makeRoundedBox(0.095 * S, 0.040 * S, 0.034 * S, 0.009 * S, 1, 2.4);

  const matDoorSpec = makeCanvasDecal('mat_door_iso_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5A926';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PLCU 482910', 22, 54, w - 44);
    ctx2d.fillStyle = '#E5A926';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MAX GR 30480 KG', 22, 104, w - 44);
    ctx2d.fillText('TARE    2240 KG', 22, 138, w - 44);
    ctx2d.fillText('NET    28240 KG', 22, 172, w - 44);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(22, 198, w - 44, 28);
    ctx2d.fillStyle = '#1E242D';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION HEAVY DOOR', w * 0.5, 218, w - 52);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.16 });

  const buildDoorLeaf = (side, host) => {
    const dirToCenter = side === 'l' ? -1 : 1;
    const cx = dirToCenter * (L.doorLeafW * 0.5 + 0.004 * S);

    const gasket = makeMesh(`door_gasket_${side}`, gasketGeo, matRubber);
    gasket.position.set(cx, 0, -0.012 * S);
    host.add(gasket);

    const panel = markNamedPart(makeMesh(`door_panel_${side}`, doorPanelGeo, matBody));
    panel.position.set(cx, 0, 0);
    host.add(panel);

    for (const [si, sy] of [-0.30, 0.0, 0.30].entries()) {
      const stamp = makeMesh(`door_stamp_${side}_${si + 1}`, stampGeo, matFrame);
      stamp.position.set(cx, sy * L.doorLeafH, L.doorThick * 0.5 + 0.005 * S);
      host.add(stamp);
    }

    for (const [hi, hy] of [-0.36, 0.0, 0.36].entries()) {
      const hinge = makeMesh(`door_hinge_${side}_${hi + 1}`, hingeKnuckleGeo, matDarkIron);
      hinge.position.set(dirToCenter * 0.018 * S, hy * L.doorLeafH, 0.018 * S);
      host.add(hinge);
    }

    for (const [ri, rFrac] of [0.32, 0.68].entries()) {
      const rx = dirToCenter * (L.doorLeafW * rFrac);
      const rod = makeMesh(`door_cam_rod_${side}_${ri + 1}`, camRodGeo, matHardware);
      rod.position.set(rx, 0, L.doorThick * 0.5 + 0.032 * S);
      host.add(rod);

      for (const [ki, ky] of [-0.46, 0.46].entries()) {
        const keeper = makeMesh(`door_keeper_${side}_${ri + 1}_${ki + 1}`, keeperGeo, matDarkIron);
        keeper.position.set(rx, ky * L.doorLeafH, L.doorThick * 0.5 + 0.026 * S);
        host.add(keeper);
      }

      if (ri === 1) {
        const handle = makeMesh(`door_handle_${side}`, handleBarGeo, matHardware);
        handle.position.set(rx - dirToCenter * 0.068 * S, -0.14 * L.doorLeafH, L.doorThick * 0.5 + 0.048 * S);
        host.add(handle);

        const grip = makeMesh(`door_handle_grip_${side}`, gripGeo, matHazard);
        grip.position.set(rx - dirToCenter * 0.115 * S, -0.14 * L.doorLeafH, L.doorThick * 0.5 + 0.050 * S);
        host.add(grip);
      }
    }

    if (side === 'r') {
      mountSurfaceDecal('door_iso_spec_decal', panel, matDoorSpec, [0.30 * S, 0.30 * S], {
        face: '+z',
        offsetUV: [0.02 * S, 0.28 * S],
        surfaceOffset: 0.018 * S,
        parent: host
      });
    }
  };

  buildDoorLeaf('l', doorLOffset);
  buildDoorLeaf('r', doorROffset);

  doorPanelGeo.dispose();
  gasketGeo.dispose();
  stampGeo.dispose();
  hingeKnuckleGeo.dispose();
  camRodGeo.dispose();
  keeperGeo.dispose();
  handleBarGeo.dispose();
  gripGeo.dispose();

  if (hasInteriorCargo) {
    const palletX = 0.18 * S;
    const palletZ = -L.bodyD * 0.14;
    const palletW = 0.86 * S;
    const palletD = 0.86 * S;
    const stringerH = 0.055 * S;
    const slatH = 0.022 * S;
    const palletTopY = L.floorTopY + stringerH + slatH;

    const stringerGeo = makeRoundedBox(0.068 * S, stringerH, palletD, 0.006 * S, 1, 2.8);
    for (const [si, sx] of [-0.36, 0, 0.36].entries()) {
      const str = makeMesh(`cargo_pallet_stringer_${si + 1}`, stringerGeo, matWood);
      str.position.set(palletX + sx * palletW, L.floorTopY + stringerH * 0.5, palletZ);
      animGroup.add(str);
    }
    stringerGeo.dispose();

    const slatGeo = makeRoundedBox(palletW, slatH, 0.14 * S, 0.005 * S, 1, 2.8);
    for (const [li, lz] of [-0.36, -0.12, 0.12, 0.36].entries()) {
      const slat = makeMesh(`cargo_pallet_slat_${li + 1}`, slatGeo, matWood);
      slat.position.set(palletX, L.floorTopY + stringerH + slatH * 0.5, palletZ + lz * palletD);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const crate1W = 0.72 * S;
    const crate1H = 0.52 * S;
    const crate1D = 0.70 * S;
    const crate1Geo = bakeConvexEdgeHighlight(makeRoundedBox(crate1W, crate1H, crate1D, 0.016 * S, 1, 2.6));
    const crate1 = markNamedPart(makeMesh('cargo_crate_lower', crate1Geo, matCrateWood));
    crate1.position.set(palletX, palletTopY + crate1H * 0.5, palletZ);
    animGroup.add(crate1);
    crate1Geo.dispose();

    const strapGeo = makeRoundedBox(crate1W + 0.016 * S, 0.042 * S, crate1D + 0.016 * S, 0.006 * S, 1, 2.8);
    for (const [bi, by] of [-0.34, 0.34].entries()) {
      const band = makeMesh(`cargo_crate_band_${bi + 1}`, strapGeo, matDarkIron);
      band.position.set(palletX, palletTopY + crate1H * 0.5 + by * crate1H, palletZ);
      animGroup.add(band);
    }
    strapGeo.dispose();

    const crate2W = 0.50 * S;
    const crate2H = 0.38 * S;
    const crate2D = 0.48 * S;
    const crate2Geo = bakeConvexEdgeHighlight(makeRoundedBox(crate2W, crate2H, crate2D, 0.014 * S, 1, 2.6));
    const crate2 = makeMesh('cargo_crate_upper', crate2Geo, matCrateWood);
    crate2.position.set(palletX - 0.04 * S, palletTopY + crate1H + crate2H * 0.5, palletZ + 0.02 * S);
    crate2.rotation.y = (rand() - 0.5) * 0.14;
    animGroup.add(crate2);
    crate2Geo.dispose();

    const drumH = 0.68 * S;
    const drumGeo = makeLatheProfile([
      [0, 0],
      [L.rDrum * 0.96, 0],
      [L.rDrum, 0.025 * S],
      [L.rDrum, 0.20 * S],
      [L.rDrum * 1.05, 0.22 * S],
      [L.rDrum, 0.24 * S],
      [L.rDrum, 0.44 * S],
      [L.rDrum * 1.05, 0.46 * S],
      [L.rDrum, 0.48 * S],
      [L.rDrum, drumH - 0.025 * S],
      [L.rDrum * 0.96, drumH],
      [0, drumH]
    ], 14);
    const drumX = -L.bodyW * 0.24;
    const drumZ = Math.min(L.bodyD * 0.20, L.bodyD * 0.5 - L.doorThick - L.rDrum - 0.14 * S);
    const drumMesh = markNamedPart(makeMesh('cargo_oil_drum', drumGeo, matDrum));
    drumMesh.position.set(drumX, L.floorTopY, drumZ);
    animGroup.add(drumMesh);
    drumGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.22, L.floorTopY + 0.01 * S, L.bodyD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.bodyW * 0.22, L.floorTopY + 0.01 * S, L.bodyD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(shellMesh, {
    name: 'col_container_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorLOffset, {
    name: 'col_door_l',
    type: 'box',
    parentNode: doorLOffset,
    layer: 'prop'
  });
  addAutoCollider(doorROffset, {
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