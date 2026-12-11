// Asset: light_up_dance_floor | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Illuminated disco/stage dance floor platform with modular LED tile matrix, beveled ramps,
// front DMX controller, rear power manifold, and optional corner spotlight stanchions.

export const meta = {
  id: 'light_up_dance_floor',
  name: 'Light-Up Dance Floor',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.60,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_stage', 'interactive_tiles', 'customizable_colorway'],
  sceneTags: ['disco', 'dance_floor', 'lighting', 'stage', 'neon', 'retro', 'party', 'club'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the illuminated dance floor deck for dancers, props, or stage centerpieces',
    slot_1: 'Front-left corner deck mount for stage speaker or spotlight',
    slot_2: 'Front-right corner deck mount for stage speaker or spotlight'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'disco_neon',
      options: ['disco_neon', 'synthwave_violet', 'golden_gala']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    floorSpan: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.80,
      max: 3.20,
      step: 0.20
    },
    gridCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasCornerStanchions: {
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
      label: 'Disco Neon 4x4 Stage',
      values: { colorway: 'disco_neon', accentColor: '', floorSpan: 2.40, gridCount: 4, hasCornerStanchions: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Gala 3x3 Pad',
      values: { colorway: 'golden_gala', accentColor: '', floorSpan: 1.80, gridCount: 3, hasCornerStanchions: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Synthwave 5x5 Arena',
      values: { colorway: 'synthwave_violet', accentColor: '', floorSpan: 3.20, gridCount: 5, hasCornerStanchions: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Club Glow',
      values: { colorway: 'disco_neon', accentColor: '#00E5FF', floorSpan: 2.60, gridCount: 4, hasCornerStanchions: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Flush 5x5 Floor',
      values: { colorway: 'synthwave_violet', accentColor: '#FF3B6B', floorSpan: 2.80, gridCount: 5, hasCornerStanchions: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'disco_mirror_ball',
    'dj_turntable_booth',
    'stage_spotlight_truss',
    'velvet_rope_stanchion'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['disco_neon', 'synthwave_violet', 'golden_gala'], 'disco_neon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const floorSpan = clamp(options.floorSpan, 1.80, 3.20, 2.40);
  const gridCount = clampInt(options.gridCount, 3, 5, 4);
  const hasCornerStanchions = options.hasCornerStanchions !== undefined ? Boolean(options.hasCornerStanchions) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, floorSpan, gridCount, hasCornerStanchions, nightMode, scale: scaleVal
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
    disco_neon: {
      chassis: '#2A2F38',
      well: '#1E232C',
      trim: '#B8C4D0',
      hardware: '#D4A24C',
      tileOff: '#232B3A',
      glowA: '#00E5FF',
      glowB: '#FF3B6B'
    },
    synthwave_violet: {
      chassis: '#252136',
      well: '#1A1628',
      trim: '#A8B2C8',
      hardware: '#C68BF2',
      tileOff: '#261E3C',
      glowA: '#FF3B9A',
      glowB: '#7B5CFF'
    },
    golden_gala: {
      chassis: '#2C2826',
      well: '#1F1C1A',
      trim: '#D8B25C',
      hardware: '#F0C869',
      tileOff: '#2E2A26',
      glowA: '#FF9E2C',
      glowB: '#FFF2A6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.disco_neon;
  const glowAHex = resolveHex(accentColor, pal.glowA);
  const glowBHex = pal.glowB;

  const S = scaleVal;
  const deckW = floorSpan * S;
  const deckD = floorSpan * S;
  const footH = 0.024 * S;
  const deckH = 0.125 * S;
  const rampW = 0.14 * S;
  const wellW = deckW - 0.18 * S;
  const wellD = deckD - 0.18 * S;
  const wellH = 0.044 * S;
  const frameBorder = 0.055 * S;
  const innerW = wellW - frameBorder * 2;
  const innerD = wellD - frameBorder * 2;
  const deckTopY = footH + deckH;
  const wellTopY = deckTopY + wellH;
  const recessFloorY = wellTopY - wellH * 0.62;
  const tileGap = 0.026 * S;
  const tileW = (innerW - tileGap * (gridCount + 1)) / gridCount;
  const tileD = (innerD - tileGap * (gridCount + 1)) / gridCount;
  const tileH = 0.024 * S;
  const stanchionH = 0.68 * S;
  const rBolt = 0.013 * S;
  const rLamp = 0.052 * S;
  const rConduit = 0.016 * S;

  const L = strictLayout({
    S, deckW, deckD, footH, deckH, rampW, wellW, wellD, wellH, frameBorder,
    innerW, innerD, deckTopY, wellTopY, recessFloorY, tileGap, tileW, tileD, tileH,
    stanchionH, rBolt, rLamp, rConduit, gridCount
  });

  const matChassis = makeMat('mat_floor_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matWell = makeMat('mat_floor_well', 'primary_surface', {
    color: pal.well, roughness: 0.62, metalness: 0.18, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_floor_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHardware = makeMat('mat_floor_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTileOff = makeMat('mat_tile_off', 'primary_surface', {
    color: pal.tileOff, roughness: 0.18, metalness: 0.14,
    emissive: pal.tileOff, emissiveIntensity: nightMode ? 0.18 : 0.04,
    dayEmissive: pal.tileOff, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.tileOff, nightEmissiveIntensity: 0.18
  });
  const matTileA = makeMat('mat_tile_glow_a', 'emissive_core', {
    color: glowAHex, roughness: 0.12, metalness: 0.10,
    emissive: glowAHex, emissiveIntensity: nightMode ? 1.25 : 0.32,
    dayEmissive: glowAHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowAHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matTileB = makeMat('mat_tile_glow_b', 'emissive_core', {
    color: glowBHex, roughness: 0.12, metalness: 0.10,
    emissive: glowBHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: glowBHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowBHex, nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.disco_neon;
    const gA = rHex(applied.accentColor, p.glowA);
    const gB = p.glowB;
    if (matByName.mat_floor_chassis) matByName.mat_floor_chassis.color.set(p.chassis);
    if (matByName.mat_floor_well) matByName.mat_floor_well.color.set(p.well);
    if (matByName.mat_floor_trim) matByName.mat_floor_trim.color.set(p.trim);
    if (matByName.mat_floor_hardware) matByName.mat_floor_hardware.color.set(p.hardware);
    if (matByName.mat_tile_off) {
      matByName.mat_tile_off.color.set(p.tileOff);
      setDayEmissive(matByName.mat_tile_off, p.tileOff, 0.04);
      setNightEmissive(matByName.mat_tile_off, p.tileOff, 0.18);
    }
    if (matByName.mat_tile_glow_a) {
      matByName.mat_tile_glow_a.color.set(gA);
      setDayEmissive(matByName.mat_tile_glow_a, gA, 0.32);
      setNightEmissive(matByName.mat_tile_glow_a, gA, 1.25);
    }
    if (matByName.mat_tile_glow_b) {
      matByName.mat_tile_glow_b.color.set(gB);
      setDayEmissive(matByName.mat_tile_glow_b, gB, 0.28);
      setNightEmissive(matByName.mat_tile_glow_b, gB, 1.15);
    }
  });

  // 1. Primary Platform Chassis & Rubber Leveling Feet
  const chassisGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.026 * S, 2, roleProfile.smoothness || 2.45);
  const chassisMesh = markNamedPart(makeMesh('floor_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH + L.deckH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeRoundedBox(0.18 * S, L.footH + 0.012 * S, 0.18 * S, 0.010 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`floor_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matChassis);
      foot.position.set(sx * (L.deckW * 0.5 - 0.15 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.deckD * 0.5 - 0.15 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Perimeter Sloped Aluminum Edge Ramps (+Z, -Z, +X, -X)
  const rampProfile = [
    [-0.02 * S, 0],
    [L.rampW, 0],
    [L.rampW, 0.026 * S],
    [0.012 * S, L.deckH * 0.86],
    [-0.02 * S, L.deckH * 0.86]
  ];
  const rampLenZ = L.deckW - 0.26 * S;
  const rampLenX = L.deckD - 0.26 * S;
  const rampGeoZ = bakeConvexEdgeHighlight(makeBeveledExtrude(rampProfile, rampLenZ, 0.008 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const rampGeoX = bakeConvexEdgeHighlight(makeBeveledExtrude(rampProfile, rampLenX, 0.008 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));

  const rampFront = markNamedPart(makeMesh('floor_ramp_front', rampGeoZ, matTrim));
  rampFront.position.set(0, L.footH * 0.6, L.deckD * 0.5 - 0.01 * S);
  const rampBack = markNamedPart(makeMesh('floor_ramp_back', rampGeoZ, matTrim));
  rampBack.rotation.y = Math.PI;
  rampBack.position.set(0, L.footH * 0.6, -L.deckD * 0.5 + 0.01 * S);
  const rampLeft = markNamedPart(makeMesh('floor_ramp_left', rampGeoX, matTrim));
  rampLeft.rotation.y = Math.PI * 0.5;
  rampLeft.position.set(L.deckW * 0.5 - 0.01 * S, L.footH * 0.6, 0);
  const rampRight = markNamedPart(makeMesh('floor_ramp_right', rampGeoX, matTrim));
  rampRight.rotation.y = -Math.PI * 0.5;
  rampRight.position.set(-L.deckW * 0.5 + 0.01 * S, L.footH * 0.6, 0);
  animGroup.add(rampFront, rampBack, rampLeft, rampRight);
  rampGeoZ.dispose();
  rampGeoX.dispose();

  // 3. Recessed Tile Well & Modular Light-Up LED Grid
  const wellGeo = makeRecessedPanel(L.wellW, L.wellH, L.wellD, L.frameBorder, L.wellH * 0.62, 0.010 * S, { upAxis: '+y' });
  const wellMesh = markNamedPart(makeMesh('floor_tile_well', wellGeo, matWell));
  wellMesh.position.set(0, L.deckTopY + L.wellH * 0.5 - 0.006 * S, 0);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  const tileGeo = makeRoundedBox(L.tileW, L.tileH, L.tileD, 0.010 * S, 1, 2.6);
  const tileCenterY = L.recessFloorY + L.tileH * 0.5 - 0.004 * S;
  const startX = -L.innerW * 0.5 + L.tileGap + L.tileW * 0.5;
  const startZ = -L.innerD * 0.5 + L.tileGap + L.tileD * 0.5;

  for (let row = 0; row < L.gridCount; row++) {
    for (let col = 0; col < L.gridCount; col++) {
      const pattern = (row + col) % 4;
      let tMat = matTileOff;
      if (pattern === 0) tMat = matTileA;
      else if (pattern === 2) tMat = matTileB;
      const tile = makeMesh(`dance_tile_${row}_${col}`, tileGeo, tMat, false);
      tile.position.set(
        startX + col * (L.tileW + L.tileGap),
        tileCenterY,
        startZ + row * (L.tileD + L.tileGap)
      );
      animGroup.add(tile);
    }
  }
  tileGeo.dispose();

  // Anodized Aluminum Divider Mullions (stepped in Y to prevent X/Z coplanar overlap)
  const barThick = L.tileGap * 0.58;
  const barXGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.014 * S, barThick, 0.004 * S, 1, 2.8);
  const barZGeo = makeRoundedBox(barThick, 0.018 * S, L.innerD - 0.012 * S, 0.004 * S, 1, 2.8);
  for (let i = 1; i < L.gridCount; i++) {
    const offsetX = -L.innerW * 0.5 + L.tileGap * 0.5 + i * (L.tileW + L.tileGap);
    const offsetZ = -L.innerD * 0.5 + L.tileGap * 0.5 + i * (L.tileD + L.tileGap);
    const barZ = makeMesh(`grid_mullion_z_${i}`, barZGeo, matTrim);
    barZ.position.set(offsetX, L.recessFloorY + 0.008 * S, 0);
    const barX = makeMesh(`grid_mullion_x_${i}`, barXGeo, matTrim);
    barX.position.set(0, L.recessFloorY + 0.006 * S, offsetZ);
    animGroup.add(barZ, barX);
  }
  barXGeo.dispose();
  barZGeo.dispose();

  // 4. Four Corner Armor Bumpers, Domed Bolts & Optional Spotlight Stanchions
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.deckH + 0.026 * S, 0.22 * S, 0.022 * S, 2, 2.45));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  const markerGeo = makeRoundedBox(0.085 * S, 0.018 * S, 0.085 * S, 0.006 * S, 1, 2.6);
  const stanchionBaseGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.064 * S, 0.028 * S],
    [0.046 * S, 0.058 * S],
    [0.036 * S, 0.072 * S],
    [0, 0.072 * S]
  ], 12);
  const lampCanGeo = makeLatheProfile([
    [0, 0],
    [L.rLamp * 0.72, 0],
    [L.rLamp * 0.85, 0.035 * S],
    [L.rLamp, 0.11 * S],
    [L.rLamp * 0.90, 0.12 * S],
    [0, 0.115 * S]
  ], 12);
  const lampLensGeo = new THREE.SphereGeometry(L.rLamp * 0.78, 10, 8);

  const cornerX = L.deckW * 0.5 - 0.07 * S;
  const cornerZ = L.deckD * 0.5 - 0.07 * S;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * cornerX;
      const cz = sz * cornerZ;

      const bumper = markNamedPart(makeMesh(`corner_bumper_${tag}`, bumperGeo, matChassis));
      bumper.position.set(cx, L.footH + (L.deckH + 0.026 * S) * 0.5 - 0.006 * S, cz);
      animGroup.add(bumper);

      const bolt = makeMesh(`corner_bolt_${tag}`, boltGeo, matHardware);
      bolt.position.set(cx + sx * 0.055 * S, L.deckTopY + 0.022 * S, cz + sz * 0.055 * S);
      animGroup.add(bolt);

      if (hasCornerStanchions) {
        const baseY = L.deckTopY + 0.014 * S;
        const postBase = makeMesh(`stanchion_base_${tag}`, stanchionBaseGeo, matTrim);
        postBase.position.set(cx, baseY, cz);
        animGroup.add(postBase);

        const topY = baseY + L.stanchionH;
        makeStrutBetween(
          `stanchion_strut_a_${tag}`,
          [cx - sx * 0.022 * S, baseY + 0.05 * S, cz],
          [cx - sx * 0.016 * S, topY, cz],
          0.014 * S, matTrim, { parent: animGroup, embed: 0.015 * S }
        );
        makeStrutBetween(
          `stanchion_strut_b_${tag}`,
          [cx + sx * 0.022 * S, baseY + 0.05 * S, cz],
          [cx + sx * 0.016 * S, topY, cz],
          0.014 * S, matTrim, { parent: animGroup, embed: 0.015 * S }
        );

        const capGeo = makeRoundedBox(0.088 * S, 0.036 * S, 0.088 * S, 0.010 * S, 1, 2.5);
        const cap = makeMesh(`stanchion_cap_${tag}`, capGeo, matHardware);
        cap.position.set(cx, topY, cz);
        animGroup.add(cap);
        capGeo.dispose();

        const aimAngleY = Math.atan2(-cx, -cz);
        const lampGroup = makeMesh(`spot_housing_${tag}`, lampCanGeo, matChassis);
        lampGroup.position.set(cx, topY + 0.042 * S, cz);
        lampGroup.rotation.order = 'YXZ';
        lampGroup.rotation.set(1.08, aimAngleY, 0);
        animGroup.add(lampGroup);

        const lensMat = (sx * sz > 0) ? matTileA : matTileB;
        const lens = makeMesh(`spot_lens_${tag}`, lampLensGeo, lensMat, false);
        const inwardX = -sx * 0.072 * S;
        const inwardZ = -sz * 0.072 * S;
        lens.position.set(cx + inwardX, topY + 0.082 * S, cz + inwardZ);
        animGroup.add(lens);
      } else {
        const markerMat = (sx * sz > 0) ? matTileA : matTileB;
        const marker = makeMesh(`corner_led_marker_${tag}`, markerGeo, markerMat, false);
        marker.position.set(cx, L.deckTopY + 0.022 * S, cz);
        animGroup.add(marker);
      }
    }
  }
  bumperGeo.dispose();
  boltGeo.dispose();
  markerGeo.dispose();
  stanchionBaseGeo.dispose();
  lampCanGeo.dispose();
  lampLensGeo.dispose();

  if (hasCornerStanchions) {
    const railY = L.deckTopY + L.stanchionH * 0.62;
    makeStrutBetween('perimeter_rail_rear', [-cornerX, railY, -cornerZ], [cornerX, railY, -cornerZ], 0.015 * S, matHardware, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('perimeter_rail_left', [cornerX, railY, -cornerZ], [cornerX, railY, cornerZ], 0.015 * S, matHardware, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('perimeter_rail_right', [-cornerX, railY, -cornerZ], [-cornerX, railY, cornerZ], 0.015 * S, matHardware, { parent: animGroup, embed: 0.02 * S });
  }

  // 5. Front-Right Asymmetric DMX Controller Box & 512px Equalizer Decal (+Z Hero Accent)
  const dmxW = 0.34 * S;
  const dmxH = 0.088 * S;
  const dmxD = 0.16 * S;
  const dmxX = L.deckW * 0.28;
  const dmxZ = L.deckD * 0.5 + L.rampW * 0.42;
  const dmxGeo = bakeConvexEdgeHighlight(makeRoundedBox(dmxW, dmxH, dmxD, 0.014 * S, 2, 2.5));
  const dmxBox = markNamedPart(makeMesh('dmx_controller_box', dmxGeo, matChassis));
  dmxBox.position.set(dmxX, L.footH + dmxH * 0.5, dmxZ);
  animGroup.add(dmxBox);
  dmxGeo.dispose();

  const matDmxScreen = makeCanvasDecal('mat_dmx_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    const barColors = ['#00E5FF', '#00E5FF', '#7B5CFF', '#FF3B6B', '#FF9E2C', '#00E5FF', '#FF3B6B', '#7B5CFF'];
    const barH = [0.42, 0.72, 0.58, 0.84, 0.65, 0.48, 0.76, 0.52];
    for (let i = 0; i < barColors.length; i++) {
      ctx2d.fillStyle = barColors[i];
      const bx = 24 + i * 26;
      const bh = Math.round((h - 56) * barH[i]);
      ctx2d.fillRect(bx, h - 22 - bh, 18, bh);
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('128 BPM · DMX', 22, 34, w - 44);
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.08, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('dmx_screen_decal', dmxBox, matDmxScreen, [dmxW * 0.78, dmxD * 0.62], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Rear Power & Signal Manifold Box + Twin Braided Conduits (-Z Back-3/4 Polish)
  const pwrW = 0.52 * S;
  const pwrH = 0.105 * S;
  const pwrD = 0.14 * S;
  const pwrGeo = makeRecessedPanel(pwrW, pwrH, pwrD, 0.026 * S, 0.024 * S, 0.010 * S, { upAxis: '-z' });
  const pwrBox = markNamedPart(makeMesh('rear_power_manifold', pwrGeo, matWell));
  pwrBox.position.set(0, L.footH + pwrH * 0.5 + 0.006 * S, -L.deckD * 0.5 - pwrD * 0.40);
  animGroup.add(pwrBox);
  pwrGeo.dispose();

  for (const sgn of [-1, 1]) {
    const conduitPts = [
      [sgn * 0.14 * S, L.footH + 0.055 * S, -L.deckD * 0.5 - pwrD * 0.70],
      [sgn * 0.24 * S, L.footH + 0.042 * S, -L.deckD * 0.5 - pwrD * 0.95],
      [sgn * 0.34 * S, L.footH + 0.028 * S, -L.deckD * 0.5 - pwrD * 0.65],
      [sgn * 0.38 * S, L.footH + 0.045 * S, -L.deckD * 0.5 + 0.02 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 10, 8);
    const conduit = makeMesh(`rear_power_conduit_${sgn > 0 ? 'l' : 'r'}`, conduitGeo, matHardware);
    animGroup.add(conduit);
    conduitGeo.dispose();
  }

  const matRearPlate = makeCanvasDecal('mat_rear_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('240V · STAGE BUS', w * 0.5, h * 0.60, w - 28);
  }, { width: 256, height: 96, roughness: 0.35, metalness: 0.25, transparent: false });
  mountSurfaceDecal('rear_spec_decal', pwrBox, matRearPlate, [pwrW * 0.62, pwrH * 0.48], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Standard Sockets & Physics Colliders
  addSocket('top_stack', animGroup, [0, L.recessFloorY + L.tileH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [cornerX, L.deckTopY + 0.02 * S, cornerZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-cornerX, L.deckTopY + 0.02 * S, cornerZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_dance_floor_deck',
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