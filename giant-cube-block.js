// Asset: giant_cube_block | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Giant stylized vinyl-chibi cube block with recessed faces, corner bumpers, top studs & glowing energy core.
// Archetype: #11 interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'giant_cube_block',
  name: 'Giant Cube Block',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_top', 'obstacle_blocker', 'customizable_colorway'],
  sceneTags: ['cube', 'block', 'giant', 'obstacle', 'puzzle', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center deck of the giant cube block for stacking props, trophies, or additional blocks',
    front_mount: 'Front recessed emblem bay for attaching triggers, switches, or signage',
    side_link_l: 'Left (+X) side coupling point for linking adjacent blocks or barriers',
    side_link_r: 'Right (-X) side coupling point for linking adjacent blocks or barriers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_gold',
      options: ['arcade_gold', 'obsidian_rune', 'meadow_stone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockSize: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.4,
      max: 2.8,
      step: 0.2
    },
    hasCornerBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopStuds: {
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
      label: 'Arcade Gold Giant Cube',
      values: { colorway: 'arcade_gold', accentColor: '', blockSize: 2.0, hasCornerBumpers: true, hasTopStuds: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Smooth Stone Block',
      values: { colorway: 'meadow_stone', accentColor: '', blockSize: 1.4, hasCornerBumpers: false, hasTopStuds: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Colossal Bumper Monolith',
      values: { colorway: 'arcade_gold', accentColor: '#FF9E2C', blockSize: 2.6, hasCornerBumpers: true, hasTopStuds: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Neon Obsidian Rune Cube',
      values: { colorway: 'obsidian_rune', accentColor: '#00E5FF', blockSize: 2.0, hasCornerBumpers: true, hasTopStuds: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Studded Meadow Pillar Block',
      values: { colorway: 'meadow_stone', accentColor: '#FF3B6B', blockSize: 2.2, hasCornerBumpers: false, hasTopStuds: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bouncy_bumper_pad',
    'rotating_sweep_bar',
    'mini_mystery_cube',
    'checkered_finish_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_gold', 'obsidian_rune', 'meadow_stone'], 'arcade_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockSize = clamp(options.blockSize, 1.4, 2.8, 2.0);
  const hasCornerBumpers = options.hasCornerBumpers !== undefined ? Boolean(options.hasCornerBumpers) : true;
  const hasTopStuds = options.hasTopStuds !== undefined ? Boolean(options.hasTopStuds) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockSize, hasCornerBumpers, hasTopStuds, nightMode, scale: scaleVal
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
    arcade_gold:   { body: '#D99B38', panel: '#8E5A28', trim: '#E6B84C', iron: '#3A414A', core: '#00E5FF', decalBg: '#3D2714' },
    obsidian_rune: { body: '#3B4252', panel: '#2A303C', trim: '#98A6B8', iron: '#252A33', core: '#00E5FF', decalBg: '#1E232E' },
    meadow_stone:  { body: '#7A828E', panel: '#5A6370', trim: '#D4A24C', iron: '#3A414A', core: '#FF9E2C', decalBg: '#2F3640' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_gold;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const size = blockSize * S;
  const half = size * 0.5;
  const footH = 0.068 * S;
  const footW = size * 0.24;
  const bodyCenterY = footH + half;
  const panelSpan = size * 0.66;
  const panelD = 0.082 * S;
  const panelEmbed = 0.024 * S;
  const panelBorder = size * 0.085;
  const panelRecess = 0.042 * S;
  const panelCenterOut = half + panelD * 0.5 - panelEmbed;
  const recessFloorOut = half + panelD - panelEmbed - panelRecess;
  const bumperSize = size * 0.175;
  const bumperOffset = half - bumperSize * 0.36;
  const rStud = size * 0.125;
  const studH = 0.145 * S;
  const studOffset = size * 0.23;
  const rRing = 0.085 * S;
  const rRivet = 0.024 * S;
  const rCore = size * 0.095;
  const rLens = size * 0.128;
  const topSurfaceY = bodyCenterY + panelCenterOut + panelD * 0.5;

  const L = strictLayout({
    S, size, half, footH, footW, bodyCenterY,
    panelSpan, panelD, panelEmbed, panelBorder, panelRecess,
    panelCenterOut, recessFloorOut,
    bumperSize, bumperOffset,
    rStud, studH, studOffset,
    rRing, rRivet, rCore, rLens,
    topSurfaceY, hasCornerBumpers, hasTopStuds
  });

  const matBody = makeMat('mat_block_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: colorway === 'arcade_gold' ? 'panel_lines' : 'stone',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matPanel = makeMat('mat_block_panel', 'secondary_trim', {
    color: pal.panel,
    roughness: 0.64,
    metalness: 0.06,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_block_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_block_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matCore = makeMat('mat_block_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.38 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_block_glass', 'glass_clear', {
    color: '#AEE8FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_gold;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_block_body) matByName.mat_block_body.color.set(p.body);
    if (matByName.mat_block_panel) matByName.mat_block_panel.color.set(p.panel);
    if (matByName.mat_block_trim) matByName.mat_block_trim.color.set(p.trim);
    if (matByName.mat_block_iron) matByName.mat_block_iron.color.set(p.iron);
    if (matByName.mat_block_core) {
      matByName.mat_block_core.color.set(cHex);
      setDayEmissive(matByName.mat_block_core, cHex, 0.22);
      setNightEmissive(matByName.mat_block_core, cHex, 1.38);
    }
  });

  // 1. Primary sculpted cube body
  const bodyGeo = makeRoundedBox(L.size, L.size, L.size, L.size * 0.065, 2, 2.35);
  const bodyMesh = markNamedPart(makeMesh('block_core_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Four grounded corner plinth feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH + 0.024 * S, L.footW, 0.018 * S, 1, 2.8));
  const footOff = L.half - L.footW * 0.62;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`block_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * footOff, L.footH * 0.5 + 0.012 * S, sz * footOff);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 3. Recessed face panels on all 4 vertical sides + top deck (strictly proud of outer faces)
  const panelFrontGeo = makeRecessedPanel(L.panelSpan, L.panelSpan, L.panelD, L.panelBorder, L.panelRecess, 0.018 * S, { upAxis: '+z' });
  const panelFront = markNamedPart(makeMesh('block_panel_front', panelFrontGeo, matPanel));
  panelFront.position.set(0, L.bodyCenterY, L.panelCenterOut);
  animGroup.add(panelFront);
  panelFrontGeo.dispose();

  const panelBackGeo = makeRecessedPanel(L.panelSpan, L.panelSpan, L.panelD, L.panelBorder, L.panelRecess, 0.018 * S, { upAxis: '-z' });
  const panelBack = markNamedPart(makeMesh('block_panel_back', panelBackGeo, matPanel));
  panelBack.position.set(0, L.bodyCenterY, -L.panelCenterOut);
  animGroup.add(panelBack);
  panelBackGeo.dispose();

  const panelLeftGeo = makeRecessedPanel(L.panelD, L.panelSpan, L.panelSpan, L.panelBorder, L.panelRecess, 0.018 * S, { upAxis: '+x' });
  const panelLeft = markNamedPart(makeMesh('block_panel_l', panelLeftGeo, matPanel));
  panelLeft.position.set(L.panelCenterOut, L.bodyCenterY, 0);
  animGroup.add(panelLeft);
  panelLeftGeo.dispose();

  const panelRightGeo = makeRecessedPanel(L.panelD, L.panelSpan, L.panelSpan, L.panelBorder, L.panelRecess, 0.018 * S, { upAxis: '-x' });
  const panelRight = markNamedPart(makeMesh('block_panel_r', panelRightGeo, matPanel));
  panelRight.position.set(-L.panelCenterOut, L.bodyCenterY, 0);
  animGroup.add(panelRight);
  panelRightGeo.dispose();

  const panelTopGeo = makeRecessedPanel(L.panelSpan, L.panelD, L.panelSpan, L.panelBorder, L.panelRecess, 0.018 * S, { upAxis: '+y' });
  const panelTop = markNamedPart(makeMesh('block_panel_top', panelTopGeo, matPanel));
  panelTop.position.set(0, L.bodyCenterY + L.panelCenterOut, 0);
  animGroup.add(panelTop);
  panelTopGeo.dispose();

  // 4. Sculpted octagonal emblem medallions (front, back, top) & cross-bars (left/right)
  const rMed = L.size * 0.21;
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * rMed, Math.sin(a) * rMed]);
  }
  const medGeoZ = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.036 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1 }));
  const medFront = markNamedPart(makeMesh('block_medallion_front', medGeoZ, matTrim));
  medFront.position.set(0, L.bodyCenterY, L.recessFloorOut + 0.008 * S);
  animGroup.add(medFront);

  const medBack = markNamedPart(makeMesh('block_medallion_back', medGeoZ, matTrim));
  medBack.position.set(0, L.bodyCenterY, -(L.recessFloorOut + 0.008 * S));
  animGroup.add(medBack);
  medGeoZ.dispose();

  const medGeoY = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.032 * S, 0.009 * S, { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 1 }));
  const medTop = markNamedPart(makeMesh('block_medallion_top', medGeoY, matTrim));
  medTop.position.set(0, L.bodyCenterY + L.recessFloorOut + 0.006 * S, 0);
  animGroup.add(medTop);
  medGeoY.dispose();

  // 5. Front glowing energy core inside core_pivot + protective glass lens
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyCenterY, L.recessFloorOut + 0.044 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreMesh = markNamedPart(makeMesh('block_core_crystal', coreGeo, matCore, false));
  coreMesh.scale.set(1.0, 1.0, 0.62);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const lensRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rLens, 0.022 * S, 10, 20));
  const lensRing = makeMesh('block_core_bezel', lensRingGeo, matIron);
  lensRing.position.set(0, L.bodyCenterY, L.recessFloorOut + 0.036 * S);
  animGroup.add(lensRing);
  lensRingGeo.dispose();

  const lensDomeGeo = makeLatheProfile([
    [0, 0],
    [L.rLens * 0.94, 0],
    [L.rLens * 0.90, 0.028 * S],
    [L.rLens * 0.56, 0.056 * S],
    [0, 0.068 * S]
  ], 18);
  const lensDome = makeMesh('block_core_lens', lensDomeGeo, matGlass, false);
  lensDome.rotation.x = Math.PI * 0.5;
  lensDome.position.set(0, L.bodyCenterY, L.recessFloorOut + 0.024 * S);
  animGroup.add(lensDome);
  lensDomeGeo.dispose();

  // 6. Side recessed mechanical cross-bars, glowing energy strips & forged lifting rings (+X / -X)
  const barVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.panelSpan * 0.68, 0.078 * S, 0.010 * S, 1, 2.8));
  const barHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.078 * S, L.panelSpan * 0.68, 0.010 * S, 1, 2.8));
  const glowStripGeo = makeRoundedBox(0.026 * S, 0.044 * S, L.panelSpan * 0.36, 0.008 * S, 1, 2.4);
  const ringMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.14 * S, 0.14 * S, 0.014 * S, 1, 2.8));
  const liftRingGeo = new THREE.TorusGeometry(L.rRing, 0.020 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const barV = makeMesh(`block_side_bar_v_${tag}`, barVGeo, matIron);
    barV.position.set(sx * (L.recessFloorOut + 0.010 * S), L.bodyCenterY, 0);
    animGroup.add(barV);

    const barH = makeMesh(`block_side_bar_h_${tag}`, barHGeo, matTrim);
    barH.position.set(sx * (L.recessFloorOut + 0.018 * S), L.bodyCenterY, 0);
    animGroup.add(barH);

    const strip = makeMesh(`block_side_glow_${tag}`, glowStripGeo, matCore, false);
    strip.position.set(sx * (L.recessFloorOut + 0.036 * S), L.bodyCenterY, 0);
    animGroup.add(strip);

    for (const sz of [-1, 1]) {
      const zRing = sz * L.size * 0.36;
      const yRing = L.bodyCenterY - L.size * 0.24;
      const mount = makeMesh(`block_ring_mount_${tag}_${sz > 0 ? 'f' : 'b'}`, ringMountGeo, matIron);
      mount.position.set(sx * (L.half + 0.010 * S), yRing, zRing);
      animGroup.add(mount);

      const ring = makeMesh(`block_lift_ring_${tag}_${sz > 0 ? 'f' : 'b'}`, liftRingGeo, matTrim);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(sx * (L.half + 0.046 * S), yRing - 0.038 * S, zRing);
      animGroup.add(ring);
    }
  }
  barVGeo.dispose();
  barHGeo.dispose();
  glowStripGeo.dispose();
  ringMountGeo.dispose();
  liftRingGeo.dispose();

  // 7. Crisp circular badge decals on back medallion & top medallion (4-view polish)
  const matBadgeDecal = makeCanvasDecal('mat_block_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 10, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.54);
    ctx2d.lineTo(cx + r * 0.48, cy);
    ctx2d.lineTo(cx, cy + r * 0.54);
    ctx2d.lineTo(cx - r * 0.48, cy);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('01', cx, cy + 2, r * 0.85);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.18
  });

  const badgeDiam = rMed * 1.42;
  mountSurfaceDecal('block_back_badge', medBack, matBadgeDecal, [badgeDiam, badgeDiam], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('block_top_badge', medTop, matBadgeDecal, [badgeDiam, badgeDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 8. Structure Knob 1: Chunky corner bumpers, rivets & edge guard rails
  if (L.hasCornerBumpers) {
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bumperSize, L.bumperSize, L.bumperSize, 0.036 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const guardSpan = L.size - L.bumperSize * 1.65;
    const guardGeoY = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, guardSpan, 0.072 * S, 0.016 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        for (const sy of [-1, 1]) {
          const bName = `block_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`;
          const bumper = makeMesh(bName, bumperGeo, matTrim);
          bumper.position.set(sx * L.bumperOffset, L.bodyCenterY + sy * L.bumperOffset, sz * L.bumperOffset);
          animGroup.add(bumper);

          const rivet = makeMesh(`block_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`, rivetGeo, matIron);
          rivet.position.set(
            sx * (L.bumperOffset + L.bumperSize * 0.36),
            L.bodyCenterY + sy * (L.bumperOffset + L.bumperSize * 0.36),
            sz * (L.bumperOffset + L.bumperSize * 0.36)
          );
          animGroup.add(rivet);
        }

        const rail = makeMesh(`block_edge_rail_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'k'}`, guardGeoY, matIron);
        rail.position.set(sx * (L.half - 0.010 * S), L.bodyCenterY, sz * (L.half - 0.010 * S));
        animGroup.add(rail);
      }
    }
    bumperGeo.dispose();
    rivetGeo.dispose();
    guardGeoY.dispose();
  }

  // 9. Structure Knob 2: Giant interlocking top studs with beveled collars
  if (L.hasTopStuds) {
    const studGeo = makeLatheProfile([
      [0, -0.020 * S],
      [L.rStud * 1.04, -0.020 * S],
      [L.rStud * 1.04, L.studH * 0.76],
      [L.rStud * 0.90, L.studH],
      [0, L.studH]
    ], 18);
    const collarGeo = makeLatheProfile([
      [0, -0.014 * S],
      [L.rStud * 1.18, -0.014 * S],
      [L.rStud * 1.18, 0.030 * S],
      [L.rStud * 1.06, 0.044 * S],
      [0, 0.044 * S]
    ], 18);

    const studBaseY = L.bodyCenterY + L.half;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const stTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const collar = makeMesh(`block_stud_collar_${stTag}`, collarGeo, matTrim);
        collar.position.set(sx * L.studOffset, studBaseY, sz * L.studOffset);
        animGroup.add(collar);

        const stud = markNamedPart(makeMesh(`block_top_stud_${stTag}`, studGeo, matBody));
        stud.position.set(sx * L.studOffset, studBaseY + 0.012 * S, sz * L.studOffset);
        animGroup.add(stud);
      }
    }
    studGeo.dispose();
    collarGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  const stackY = L.hasTopStuds ? (L.bodyCenterY + L.half + L.studH + 0.012 * S) : L.topSurfaceY;
  addSocket('top_stack', animGroup, [0, stackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_mount', animGroup, [0, L.bodyCenterY, L.panelCenterOut + L.panelD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('side_link_l', animGroup, [L.panelCenterOut + L.panelD * 0.5, L.bodyCenterY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('side_link_r', animGroup, [-(L.panelCenterOut + L.panelD * 0.5), L.bodyCenterY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_block_body',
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