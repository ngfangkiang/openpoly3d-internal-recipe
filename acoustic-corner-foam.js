// Asset: acoustic_corner_foam | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Studio corner bass trap column with stacked beveled acoustic wedges, optional hardwood diffuser slats, rear wall cleats, and night LED trim.
export const meta = {
  id: 'acoustic_corner_foam',
  name: 'Studio Acoustic Corner Foam',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'corner_fit', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['studio', 'acoustic', 'foam', 'bass_trap', 'creator', 'audio', 'corner', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cap center for stacking additional corner foam modules or small studio decor',
    wall_mount: 'Rear corner apex anchor facing into a 90-degree room corner'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'charcoal_amber',
      options: ['charcoal_amber', 'cobalt_studio', 'crimson_booth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trapWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.04
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasWoodDiffuser: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Charcoal Walnut Bass Trap',
      values: { colorway: 'charcoal_amber', accentColor: '', trapWidth: 0.48, tierCount: 3, hasWoodDiffuser: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Foam Corner Stack',
      values: { colorway: 'cobalt_studio', accentColor: '', trapWidth: 0.36, tierCount: 2, hasWoodDiffuser: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Full-Height Pro Studio Trap',
      values: { colorway: 'charcoal_amber', accentColor: '', trapWidth: 0.64, tierCount: 4, hasWoodDiffuser: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Neon Streamer Corner Trap',
      values: { colorway: 'cobalt_studio', accentColor: '#00E5FF', trapWidth: 0.52, tierCount: 3, hasWoodDiffuser: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Crimson Vocal Trap',
      values: { colorway: 'crimson_booth', accentColor: '#FF9E2C', trapWidth: 0.44, tierCount: 4, hasWoodDiffuser: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_acoustic_panel',
    'studio_monitor_speaker',
    'podcast_boom_mic',
    'rgb_studio_tube_light'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['charcoal_amber', 'cobalt_studio', 'crimson_booth'], 'charcoal_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trapWidth = clamp(options.trapWidth, 0.36, 0.64, 0.48);
  const tierCount = clampInt(options.tierCount, 2, 4, 3);
  const hasWoodDiffuser = options.hasWoodDiffuser !== undefined ? Boolean(options.hasWoodDiffuser) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trapWidth, tierCount, hasWoodDiffuser, nightMode, scale: S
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
    charcoal_amber: {
      foam: '#3A3F49',
      foamAlt: '#2C313A',
      wood: '#8D5E36',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      rubber: '#23272E',
      glow: '#FF9E2C'
    },
    cobalt_studio: {
      foam: '#334663',
      foamAlt: '#26354C',
      wood: '#C8A679',
      metal: '#C2CDD8',
      brass: '#9AA8B8',
      rubber: '#202630',
      glow: '#00E5FF'
    },
    crimson_booth: {
      foam: '#4B343B',
      foamAlt: '#8B3543',
      wood: '#68432A',
      metal: '#ADB8C4',
      brass: '#D8A64E',
      rubber: '#252124',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.charcoal_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const trapW = trapWidth * S;
  const halfW = trapW * 0.5;
  const zFront = halfW * 0.42;
  const zRear = zFront - halfW;
  const sideChamfer = Math.min(0.052 * S, halfW * 0.24);
  const rearFlat = 0.026 * S;
  const footH = 0.028 * S;
  const plinthH = 0.056 * S;
  const tierH = 0.36 * S;
  const seamH = 0.012 * S;
  const capH = 0.044 * S;
  const stackStartY = footH + plinthH;
  const stackH = tierCount * tierH + (tierCount - 1) * seamH;
  const capY = stackStartY + stackH;
  const totalH = capY + capH;
  const ribDepth = 0.030 * S;
  const ribSpanW = (halfW - sideChamfer) * 1.88;
  const slatDepth = 0.020 * S;
  const rFoot = 0.024 * S;
  const rRivet = 0.0085 * S;

  const L = strictLayout({
    S, trapW, halfW, zFront, zRear, sideChamfer, rearFlat,
    footH, plinthH, tierH, seamH, capH, stackStartY, stackH,
    capY, totalH, ribDepth, ribSpanW, slatDepth, rFoot, rRivet,
    tierCount, hasWoodDiffuser
  });

  const matFoam = makeMat('mat_foam_primary', 'primary_surface', {
    color: pal.foam,
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'cloth_fold',
    normalScale: 0.55,
    weathering: roleProfile.weatheringPreset || 'none'
  });
  const matFoamAlt = makeMat('mat_foam_rib', 'cloth_accent', {
    color: pal.foamAlt,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold',
    normalScale: 0.65
  });
  const matWood = makeMat('mat_wood_trim', 'wood_natural', {
    color: pal.wood,
    roughness: 0.68,
    metalness: 0.02
  });
  const matMetal = makeMat('mat_metal_rail', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rubber_isolation', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matLed = makeMat('mat_studio_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.charcoal_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_foam_primary) matByName.mat_foam_primary.color.set(p.foam);
    if (matByName.mat_foam_rib) matByName.mat_foam_rib.color.set(p.foamAlt);
    if (matByName.mat_wood_trim) matByName.mat_wood_trim.color.set(p.wood);
    if (matByName.mat_metal_rail) matByName.mat_metal_rail.color.set(p.metal);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_rubber_isolation) matByName.mat_rubber_isolation.color.set(p.rubber);
    if (matByName.mat_studio_led) {
      matByName.mat_studio_led.color.set(gHex);
      setDayEmissive(matByName.mat_studio_led, gHex, 0.16);
      setNightEmissive(matByName.mat_studio_led, gHex, 1.55);
    }
  });

  const buildCornerProfile = (expand) => {
    const hw = L.halfW + expand;
    const zf = L.zFront + expand;
    const zr = L.zRear - expand * 1.15;
    const ch = L.sideChamfer;
    const rf = L.rearFlat + expand * 0.25;
    const verts = [
      [-hw + ch, zf],
      [hw - ch, zf],
      [hw, zf - ch],
      [rf, zr + rf],
      [-rf, zr + rf],
      [-hw, zf - ch]
    ];
    const pts = [];
    const n = verts.length;
    for (let i = 0; i < n; i++) {
      const prev = verts[(i + n - 1) % n];
      const curr = verts[i];
      const next = verts[(i + 1) % n];
      const d1x = prev[0] - curr[0], d1z = prev[1] - curr[1];
      const d2x = next[0] - curr[0], d2z = next[1] - curr[1];
      const l1 = Math.hypot(d1x, d1z) || 1;
      const l2 = Math.hypot(d2x, d2z) || 1;
      const fil = Math.min(0.012 * S, l1 * 0.22, l2 * 0.22);
      const pA = [curr[0] + (d1x / l1) * fil, curr[1] + (d1z / l1) * fil];
      const pB = [curr[0] + (d2x / l2) * fil, curr[1] + (d2z / l2) * fil];
      pts.push(pA, [curr[0] * 0.5 + (pA[0] + pB[0]) * 0.25, curr[1] * 0.5 + (pA[1] + pB[1]) * 0.25], pB);
    }
    return pts;
  };

  const sFoamProfile = buildCornerProfile(0);
  const sPlinthProfile = buildCornerProfile(0.014 * S);
  const sSeamProfile = buildCornerProfile(-0.014 * S);
  const sCapProfile = buildCornerProfile(0.010 * S);

  const makeCornerPrismGeo = (profile, h, bevelFrac = 0.08, endScale = 0.965) => makeLoftSurface(
    [[0, 0, 0], [0, h, 0]],
    [
      { t: 0.0, profile, scale: endScale },
      { t: bevelFrac, profile, scale: 1.0 },
      { t: 1.0 - bevelFrac, profile, scale: 1.0 },
      { t: 1.0, profile, scale: endScale }
    ],
    { tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );

  // 1. Isolation Plinth Base & 3 Leveling Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeCornerPrismGeo(sPlinthProfile, L.plinthH, 0.16, 0.96));
  const plinthMesh = markNamedPart(makeMesh('trap_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.78, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 10);
  const footCoords = [
    [-L.halfW * 0.62, L.zFront - 0.055 * S],
    [L.halfW * 0.62, L.zFront - 0.055 * S],
    [0, L.zRear + 0.085 * S]
  ];
  for (const [idx, [fx, fz]] of footCoords.entries()) {
    const foot = makeMesh(`trap_isolation_foot_${idx + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Front Plinth Acoustic Spec Plate & Decal
  const badgeW = Math.min(0.16 * S, L.ribSpanW * 0.56);
  const badgeH = L.plinthH * 0.64;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.012 * S, 0.003 * S, 1, 2.6));
  const badgeMesh = markNamedPart(makeMesh('trap_plinth_badge', badgeGeo, matMetal));
  badgeMesh.position.set(0, L.footH + L.plinthH * 0.5, L.zFront + 0.015 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_trap_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BASS TRAP 60Hz', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.22 });
  mountSurfaceDecal('trap_spec_plate_decal', badgeMesh, matBadgeDecal, [badgeW * 0.90, badgeH * 0.80], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 2. Stacked Acoustic Foam Tiers, Horizontal Wedge Flutes & Separator Seams
  const tierGeo = makeCornerPrismGeo(sFoamProfile, L.tierH, 0.07, 0.968);
  const seamGeo = makeCornerPrismGeo(sSeamProfile, L.seamH + 0.016 * S, 0.15, 0.98);
  const ribH = (L.tierH * 0.82) / 4;
  const ribGeo = makeRoundedBox(L.ribSpanW, ribH * 0.76, L.ribDepth + 0.012 * S, 0.009 * S, 1, 2.3, 0.82);

  for (let t = 0; t < L.tierCount; t++) {
    const ty = L.stackStartY + t * (L.tierH + L.seamH);
    const tierMesh = markNamedPart(makeMesh(`trap_foam_tier_${t + 1}`, tierGeo, matFoam));
    tierMesh.position.set(0, ty, 0);
    animGroup.add(tierMesh);

    for (let r = 0; r < 4; r++) {
      const ry = ty + L.tierH * 0.14 + (r + 0.5) * ribH;
      const ribMat = (r % 2 === 0) ? matFoamAlt : matFoam;
      const rib = makeMesh(`trap_wedge_rib_t${t + 1}_r${r + 1}`, ribGeo, ribMat);
      rib.position.set(0, ry, L.zFront + L.ribDepth * 0.42);
      animGroup.add(rib);
    }

    if (t < L.tierCount - 1) {
      const seam = makeMesh(`trap_tier_seam_${t + 1}`, seamGeo, matRubber);
      seam.position.set(0, ty + L.tierH - 0.008 * S, 0);
      animGroup.add(seam);
    }
  }
  tierGeo.dispose();
  seamGeo.dispose();
  ribGeo.dispose();

  // 3. Sculpted Top Cap Crown & Circular Acoustic Medallion
  const capGeo = bakeConvexEdgeHighlight(makeCornerPrismGeo(sCapProfile, L.capH, 0.18, 0.96));
  const capMesh = markNamedPart(makeMesh('trap_top_cap', capGeo, matWood));
  capMesh.position.set(0, L.capY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const rMedallion = Math.min(0.056 * S, L.halfW * 0.24);
  const medGeo = makeLatheProfile([
    [0, 0],
    [rMedallion, 0],
    [rMedallion, 0.010 * S],
    [rMedallion * 0.86, 0.014 * S],
    [0, 0.014 * S]
  ], 14);
  const medMesh = markNamedPart(makeMesh('trap_top_medallion', medGeo, matBrass));
  medMesh.position.set(0, L.capY + L.capH - 0.004 * S, L.zFront - L.halfW * 0.36);
  animGroup.add(medMesh);
  medGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_trap_top_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E8EEF5';
    ctx2d.lineWidth = 6;
    for (const [bx, bh] of [[-26, 26], [-9, 44], [9, 34], [26, 22]]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + bx, h * 0.5 - bh * 0.5);
      ctx2d.lineTo(w * 0.5 + bx, h * 0.5 + bh * 0.5);
      ctx2d.stroke();
    }
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.28, metalness: 0.20 });
  mountSurfaceDecal('trap_top_emblem_decal', medMesh, matTopDecal, [rMedallion * 1.56, rMedallion * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 4. Side Chamfer Aluminum Diffuser Rails & Night LED Accent Strips (<= 10% emissive area)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.stackH + 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const ledGeo = makeRoundedBox(0.010 * S, L.stackH - 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cx = sgn * (L.halfW - L.sideChamfer * 0.45);
    const cz = L.zFront - L.sideChamfer * 0.45;
    const rail = markNamedPart(makeMesh(`trap_led_rail_${tag}`, railGeo, matMetal));
    rail.position.set(cx, L.stackStartY + L.stackH * 0.5, cz);
    rail.rotation.y = sgn * (Math.PI * 0.25);
    animGroup.add(rail);

    const led = markNamedPart(makeMesh(`trap_led_strip_${tag}`, ledGeo, matLed, false));
    led.position.set(cx + sgn * 0.008 * S, L.stackStartY + L.stackH * 0.5, cz + 0.008 * S);
    led.rotation.y = sgn * (Math.PI * 0.25);
    animGroup.add(led);
  }
  railGeo.dispose();
  ledGeo.dispose();

  // 5. Optional Hardwood Vertical Acoustic Diffuser Slats & Brass Retaining Bars
  if (L.hasWoodDiffuser) {
    const slatCount = 5;
    const slatW = Math.min(0.028 * S, L.ribSpanW / (slatCount * 2.15));
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, L.stackH + 0.018 * S, L.slatDepth, 0.005 * S, 1, 2.5));
    const slatZ = L.zFront + L.ribDepth * 0.88 + L.slatDepth * 0.35;
    for (let i = 0; i < slatCount; i++) {
      const u = slatCount > 1 ? (i / (slatCount - 1)) - 0.5 : 0;
      const sx = u * (L.ribSpanW * 0.84);
      const slat = markNamedPart(makeMesh(`trap_diffuser_slat_${i + 1}`, slatGeo, matWood));
      slat.position.set(sx, L.stackStartY + L.stackH * 0.5, slatZ);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribSpanW * 0.94, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const barZ = slatZ + L.slatDepth * 0.5 + 0.005 * S;
    const barFracs = [0.06, 0.50, 0.94];
    for (const [bIdx, bf] of barFracs.entries()) {
      const bar = makeMesh(`trap_diffuser_bar_${bIdx + 1}`, barGeo, matBrass);
      bar.position.set(0, L.stackStartY + L.stackH * bf, barZ);
      animGroup.add(bar);
    }
    barGeo.dispose();
  }

  // 6. Rear 90-Degree Wall-Mount Cleats, Bolts & Recessed Cable Channel (BACK 3/4 Detail)
  const cleatW = Math.min(0.14 * S, L.halfW * 0.58);
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(cleatW, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const boltGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (let t = 0; t < L.tierCount; t++) {
    const cy = L.stackStartY + t * (L.tierH + L.seamH) + L.tierH * 0.5;
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const mx = sgn * (L.halfW * 0.48);
      const mz = L.zRear + L.halfW * 0.48;
      const nx = sgn * Math.SQRT1_2;
      const nz = -Math.SQRT1_2;

      const cleat = makeMesh(`trap_rear_cleat_${tag}_${t + 1}`, cleatGeo, matMetal);
      cleat.position.set(mx + nx * 0.005 * S, cy, mz + nz * 0.005 * S);
      cleat.rotation.y = sgn * (Math.PI * 0.25);
      animGroup.add(cleat);

      const bolt = makeMesh(`trap_rear_bolt_${tag}_${t + 1}`, boltGeo, matBrass);
      bolt.position.set(mx + nx * 0.014 * S, cy, mz + nz * 0.014 * S);
      animGroup.add(bolt);
    }
  }
  cleatGeo.dispose();

  const chanGeo = makeRoundedBox(0.036 * S, L.stackH + L.plinthH * 0.5, 0.024 * S, 0.006 * S, 1, 2.6);
  const chanMesh = markNamedPart(makeMesh('trap_rear_cable_channel', chanGeo, matRubber));
  chanMesh.position.set(0, L.footH + L.plinthH * 0.5 + L.stackH * 0.5, L.zRear + L.rearFlat + 0.002 * S);
  animGroup.add(chanMesh);
  chanGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  for (const [cIdx, cf] of [[1, 0.25], [2, 0.75]]) {
    const clip = makeMesh(`trap_cable_clip_${cIdx}`, clipGeo, matMetal);
    clip.position.set(0, L.stackStartY + L.stackH * cf, L.zRear + L.rearFlat - 0.008 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // Corner Plinth & Cap Brass Rivets
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rx = sgn * (L.halfW - L.sideChamfer * 0.85);
    const rivetBot = makeMesh(`trap_plinth_rivet_${tag}`, boltGeo, matBrass);
    rivetBot.position.set(rx, L.footH + L.plinthH * 0.5, L.zFront + 0.014 * S);
    const rivetTop = makeMesh(`trap_cap_rivet_${tag}`, boltGeo, matBrass);
    rivetTop.position.set(rx, L.capY + L.capH * 0.5, L.zFront + 0.010 * S);
    animGroup.add(rivetBot, rivetTop);
  }
  boltGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.totalH * 0.5, L.zRear], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_corner_foam_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}