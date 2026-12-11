// Asset: studio_acoustic_foam | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Modular framed acoustic foam panel with alternating wedge/pyramid tiles, rear French-cleat mount & optional RGB perimeter lighting.
export const meta = {
  id: 'studio_acoustic_foam',
  name: 'Studio Acoustic Foam Panel',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mountable', 'acoustic_treatment', 'customizable_colorway', 'ambient_lighting'],
  sceneTags: ['studio', 'acoustic', 'foam', 'soundproof', 'creator', 'audio', 'panel', 'streaming'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear center French-cleat anchor for flush wall installation',
    top_stack: 'Top frame center for clip-on key light, studio badge, or cable guide'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'charcoal_crimson',
      options: ['charcoal_crimson', 'obsidian_cyan', 'walnut_sand']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gridCols: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    tilePattern: {
      type: 'select',
      group: 'structure',
      default: 'wedge_grid',
      options: ['wedge_grid', 'pyramid_grid']
    },
    hasRgbFrame: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '3x3 Studio Wedge Panel',
      values: { colorway: 'charcoal_crimson', accentColor: '', gridCols: 3, tilePattern: 'wedge_grid', hasRgbFrame: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: '2x2 Compact Vocal Tile',
      values: { colorway: 'walnut_sand', accentColor: '', gridCols: 2, tilePattern: 'wedge_grid', hasRgbFrame: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: '4x3 Pro Pyramid Array',
      values: { colorway: 'obsidian_cyan', accentColor: '', gridCols: 4, tilePattern: 'pyramid_grid', hasRgbFrame: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight RGB Booth',
      values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', gridCols: 3, tilePattern: 'pyramid_grid', hasRgbFrame: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: '4x3 Acoustic Walnut Wall',
      values: { colorway: 'walnut_sand', accentColor: '#FF9E2C', gridCols: 4, tilePattern: 'wedge_grid', hasRgbFrame: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_condenser_mic_arm',
    'studio_monitor_speaker',
    'creator_ring_light_stand',
    'audio_mixer_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['charcoal_crimson', 'obsidian_cyan', 'walnut_sand'], 'charcoal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gridCols = clampInt(options.gridCols, 2, 4, 3);
  const tilePattern = pick(options.tilePattern, ['wedge_grid', 'pyramid_grid'], 'wedge_grid');
  const hasRgbFrame = options.hasRgbFrame !== undefined ? Boolean(options.hasRgbFrame) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, gridCols, tilePattern, hasRgbFrame, nightMode, scale: scaleVal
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
    charcoal_crimson: {
      foamA: '#353A44', foamB: '#8E2B38', frame: '#262B33',
      trim: '#B8C4D0', hardware: '#D4A24C', rubber: '#1F232A', glow: '#FF3B6B'
    },
    obsidian_cyan: {
      foamA: '#2C313A', foamB: '#264E68', frame: '#20242B',
      trim: '#C2CDD8', hardware: '#8E99A8', rubber: '#1B1E24', glow: '#00E5FF'
    },
    walnut_sand: {
      foamA: '#4A4642', foamB: '#9E8568', frame: '#7A4F2B',
      trim: '#D4A24C', hardware: '#B8893A', rubber: '#2B2623', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.charcoal_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const gridRows = gridCols === 2 ? 2 : 3;
  const tileSize = 0.28 * S;
  const tileGap = 0.010 * S;
  const innerPad = 0.018 * S;
  const frameBorder = 0.036 * S;
  const innerW = gridCols * tileSize + (gridCols - 1) * tileGap + innerPad * 2;
  const innerH = gridRows * tileSize + (gridRows - 1) * tileGap + innerPad * 2;
  const panelW = innerW + frameBorder * 2;
  const panelH = innerH + frameBorder * 2;
  const frameD = 0.044 * S;
  const recessD = 0.018 * S;
  const tileBaseT = 0.016 * S;
  const foamPeakD = 0.052 * S;
  const railH = 0.034 * S;
  const railD = 0.052 * S;
  const cleatD = 0.016 * S;
  const footPadH = 0.014 * S;
  const centerY = footPadH + panelH * 0.5;
  const cavityFloorZ = frameD * 0.5 - recessD;

  const L = strictLayout({
    S, gridCols, gridRows, tileSize, tileGap, innerPad, frameBorder,
    innerW, innerH, panelW, panelH, frameD, recessD,
    tileBaseT, foamPeakD, railH, railD, cleatD, footPadH, centerY, cavityFloorZ
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matFoamA = makeMat('mat_foam_primary', 'primary_surface', {
    color: pal.foamA, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matFoamB = makeMat('mat_foam_accent', 'cloth_accent', {
    color: pal.foamB, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFrame = makeMat('mat_frame_body', colorway === 'walnut_sand' ? 'wood_natural' : 'secondary_trim', {
    color: pal.frame, roughness: 0.68, metalness: 0.04
  });
  const matTrim = makeMat('mat_metal_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHardware = makeMat('mat_metal_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_rgb_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.charcoal_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_foam_primary) matByName.mat_foam_primary.color.set(p.foamA);
    if (matByName.mat_foam_accent) matByName.mat_foam_accent.color.set(p.foamB);
    if (matByName.mat_frame_body) matByName.mat_frame_body.color.set(p.frame);
    if (matByName.mat_metal_trim) matByName.mat_metal_trim.color.set(p.trim);
    if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.hardware);
    if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
    if (matByName.mat_rgb_glow) {
      matByName.mat_rgb_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rgb_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_rgb_glow, gHex, 1.45);
    }
  });

  // 1. Primary Recessed Backing Frame
  const frameGeo = makeRecessedPanel(L.panelW, L.panelH, L.frameD, L.frameBorder, L.recessD, 0.008 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('acoustic_frame_core', frameGeo, matFrame));
  frameMesh.position.set(0, L.centerY, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // 2. Perimeter Chamfered Trim Rails & Floor Isolation Feet
  const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.012 * S, L.railH, L.railD, 0.007 * S, 2, smooth));
  const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railH, L.panelH - L.railH * 1.6, L.railD, 0.007 * S, 2, smooth));
  const topRail = markNamedPart(makeMesh('frame_rail_top', railHGeo, matFrame));
  topRail.position.set(0, L.centerY + L.panelH * 0.5 - L.railH * 0.35, 0);
  const botRail = markNamedPart(makeMesh('frame_rail_bottom', railHGeo, matFrame));
  botRail.position.set(0, L.centerY - L.panelH * 0.5 + L.railH * 0.35, 0);
  const leftRail = markNamedPart(makeMesh('frame_rail_left', railVGeo, matFrame));
  leftRail.position.set(L.panelW * 0.5 - L.railH * 0.35, L.centerY, 0);
  const rightRail = markNamedPart(makeMesh('frame_rail_right', railVGeo, matFrame));
  rightRail.position.set(-L.panelW * 0.5 + L.railH * 0.35, L.centerY, 0);
  animGroup.add(topRail, botRail, leftRail, rightRail);
  railHGeo.dispose();
  railVGeo.dispose();

  const footGeo = makeRoundedBox(0.064 * S, L.footPadH, L.railD * 0.82, 0.004 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const foot = makeMesh(`frame_foot_${sx > 0 ? 'l' : 'r'}`, footGeo, matRubber);
    foot.position.set(sx * (L.panelW * 0.36), L.footPadH * 0.5, 0);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 3. Corner Aluminum Brackets & Brass Mounting Bolts
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, L.railD + 0.010 * S, 0.008 * S, 2, smooth));
  const rBolt = 0.0085 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.012 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const cx = sx * (L.panelW * 0.5 - 0.016 * S);
      const cy = L.centerY + sy * (L.panelH * 0.5 - 0.016 * S);
      const bracket = makeMesh(`corner_bracket_${tag}`, bracketGeo, matTrim);
      bracket.position.set(cx, cy, 0);
      animGroup.add(bracket);

      const bolt = makeMesh(`corner_bolt_${tag}`, boltGeo, matHardware);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(cx, cy, (L.railD + 0.010 * S) * 0.5 + 0.003 * S);
      animGroup.add(bolt);
    }
  }
  bracketGeo.dispose();
  boltGeo.dispose();

  // 4. Sculpted Acoustic Foam Tile Array (Wedge Grid or Pyramid Grid)
  const tileBaseGeo = makeRoundedBox(L.tileSize, L.tileSize, L.tileBaseT, 0.005 * S, 1, 2.5);
  let wedgeGeo = null;
  let pyramidGeo = null;

  if (tilePattern === 'wedge_grid') {
    const half = L.tileSize * 0.47;
    const ribs = 4;
    const step = (half * 2) / ribs;
    const valleyY = 0.008 * S;
    const pts = [[-half, 0], [half, 0], [half, valleyY]];
    for (let k = ribs - 1; k >= 0; k--) {
      const xPeak = -half + (k + 0.5) * step;
      const xLeft = -half + k * step;
      pts.push([xPeak, L.foamPeakD]);
      pts.push([xLeft, valleyY]);
    }
    wedgeGeo = makeBeveledExtrude(pts, L.tileSize * 0.94, 0.003 * S, {
      axis: 'z', cornerRadius: 0.0025 * S, bevelSegments: 1
    });
  } else {
    const pyrW = L.tileSize * 0.45;
    pyramidGeo = makeRoundedBox(pyrW, L.foamPeakD, pyrW, 0.007 * S, 1, 2.4, 0.16);
  }

  const startX = -((L.gridCols - 1) * (L.tileSize + L.tileGap)) * 0.5;
  const startY = L.centerY - ((L.gridRows - 1) * (L.tileSize + L.tileGap)) * 0.5;

  for (let r = 0; r < L.gridRows; r++) {
    for (let c = 0; c < L.gridCols; c++) {
      const isAlt = (r + c) % 2 === 1;
      const tileMat = isAlt ? matFoamB : matFoamA;
      const tx = startX + c * (L.tileSize + L.tileGap);
      const ty = startY + r * (L.tileSize + L.tileGap);

      const tileGroup = makeGroup(`foam_tile_${r}_${c}`);
      tileGroup.position.set(tx, ty, L.cavityFloorZ - 0.003 * S);
      if (isAlt && tilePattern === 'wedge_grid') tileGroup.rotation.z = Math.PI / 2;
      animGroup.add(tileGroup);

      const tBase = makeMesh(`foam_base_${r}_${c}`, tileBaseGeo, tileMat);
      tBase.position.set(0, 0, L.tileBaseT * 0.5);
      tileGroup.add(tBase);

      if (tilePattern === 'wedge_grid' && wedgeGeo) {
        const wMesh = makeMesh(`foam_wedge_${r}_${c}`, wedgeGeo, tileMat);
        wMesh.rotation.x = Math.PI / 2;
        wMesh.position.set(0, 0, L.tileBaseT - 0.003 * S);
        tileGroup.add(wMesh);
      } else if (pyramidGeo) {
        const pyrOff = L.tileSize * 0.235;
        let pIdx = 0;
        for (const px of [-1, 1]) {
          for (const py of [-1, 1]) {
            pIdx++;
            const pMesh = makeMesh(`foam_pyr_${r}_${c}_${pIdx}`, pyramidGeo, tileMat);
            pMesh.rotation.x = Math.PI / 2;
            pMesh.position.set(px * pyrOff, py * pyrOff, L.tileBaseT + L.foamPeakD * 0.5 - 0.004 * S);
            tileGroup.add(pMesh);
          }
        }
      }
    }
  }
  tileBaseGeo.dispose();
  if (wedgeGeo) wedgeGeo.dispose();
  if (pyramidGeo) pyramidGeo.dispose();

  // 5. Optional Perimeter RGB Lightbar Channels & Inline Controller Pod
  if (hasRgbFrame) {
    const chHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW - 0.14 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5));
    const chVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.panelH - 0.14 * S, 0.016 * S, 0.004 * S, 1, 2.5));
    const ledHGeo = makeRoundedBox(L.panelW - 0.16 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    const ledVGeo = makeRoundedBox(0.008 * S, L.panelH - 0.16 * S, 0.010 * S, 0.003 * S, 1, 2.4);

    for (const sy of [-1, 1]) {
      const tag = sy > 0 ? 'top' : 'bot';
      const yPos = L.centerY + sy * (L.panelH * 0.5 + 0.009 * S);
      const ch = makeMesh(`rgb_channel_${tag}`, chHGeo, matTrim);
      ch.position.set(0, yPos, 0.006 * S);
      const led = makeMesh(`rgb_strip_${tag}`, ledHGeo, matGlow, false);
      led.position.set(0, yPos + sy * 0.006 * S, 0.010 * S);
      animGroup.add(ch, led);
    }
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const xPos = sx * (L.panelW * 0.5 + 0.009 * S);
      const ch = makeMesh(`rgb_channel_${tag}`, chVGeo, matTrim);
      ch.position.set(xPos, L.centerY, 0.006 * S);
      const led = makeMesh(`rgb_strip_${tag}`, ledVGeo, matGlow, false);
      led.position.set(xPos + sx * 0.006 * S, L.centerY, 0.010 * S);
      animGroup.add(ch, led);
    }
    chHGeo.dispose(); chVGeo.dispose(); ledHGeo.dispose(); ledVGeo.dispose();

    const podMesh = markNamedPart(makeMesh('rgb_controller_pod', makeRoundedBox(0.072 * S, 0.032 * S, 0.022 * S, 0.005 * S, 1, 2.5), matTrim));
    podMesh.position.set(L.panelW * 0.34, L.centerY - L.panelH * 0.5 + L.railH * 0.35, L.railD * 0.5 + 0.007 * S);
    const rKnob = 0.009 * S;
    const knobMesh = makeMesh('rgb_dimmer_knob', new THREE.CylinderGeometry(rKnob, rKnob, 0.012 * S, 10), matHardware);
    knobMesh.rotation.x = Math.PI / 2;
    knobMesh.position.set(L.panelW * 0.34 + 0.016 * S, L.centerY - L.panelH * 0.5 + L.railH * 0.35, L.railD * 0.5 + 0.020 * S);
    const statusLed = makeMesh('rgb_status_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matGlow, false);
    statusLed.position.set(L.panelW * 0.34 - 0.018 * S, L.centerY - L.panelH * 0.5 + L.railH * 0.35, L.railD * 0.5 + 0.018 * S);
    animGroup.add(podMesh, knobMesh, statusLed);
  }

  // 6. Rear Wall-Mount French-Cleat Rails, Isolation Bumpers & Cable Channel (-Z Detail)
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW * 0.72, 0.044 * S, L.cleatD, 0.004 * S, 1, 2.6));
  for (const [idx, cyOff] of [[1, L.panelH * 0.28], [2, -L.panelH * 0.28]]) {
    const cleat = markNamedPart(makeMesh(`rear_cleat_bar_${idx}`, cleatGeo, matTrim));
    cleat.position.set(0, L.centerY + cyOff, -L.frameD * 0.5 - L.cleatD * 0.5 + 0.003 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const rPad = 0.018 * S;
  const bumperGeo = new THREE.CylinderGeometry(rPad, rPad, 0.012 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const bumper = makeMesh(`rear_bumper_${bTag}`, bumperGeo, matRubber);
      bumper.rotation.x = Math.PI / 2;
      bumper.position.set(sx * (L.panelW * 0.42), L.centerY + sy * (L.panelH * 0.40), -L.frameD * 0.5 - 0.004 * S);
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const rearJunction = markNamedPart(makeMesh('rear_cable_hub', makeRecessedPanel(0.16 * S, 0.10 * S, 0.020 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }), matRubber));
  rearJunction.position.set(0, L.centerY, -L.frameD * 0.5 - 0.008 * S);
  const rearClip = makeMesh('rear_cable_clip', makeRoundedBox(0.036 * S, 0.14 * S, 0.014 * S, 0.004 * S, 1, 2.6), matTrim);
  rearClip.position.set(0, L.centerY - L.panelH * 0.14, -L.frameD * 0.5 - 0.006 * S);
  animGroup.add(rearJunction, rearClip);

  // 7. Front Studio Acoustic Spec Badge & 512px Decal
  const badgeW = 0.145 * S;
  const badgeH = 0.024 * S;
  const badgePlate = markNamedPart(makeMesh('studio_spec_badge', bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.008 * S, 0.002 * S, 1, 2.6)), matTrim));
  mountOnBounds(badgePlate, botRail, '+z', 0.002 * S, [0, 0, 0], animGroup);

  const matSpecDecal = makeCanvasDecal('mat_acoustic_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NRC 0.95 · STUDIO PRO', w * 0.5, h * 0.52, w - 36);
  }, { width: 512, height: 96, roughness: 0.28, metalness: 0.20, transparent: false });

  mountSurfaceDecal('acoustic_badge_decal', badgePlate, matSpecDecal, [badgeW * 0.90, badgeH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 8. Sockets & Analytical Physics Collider
  addSocket('wall_mount', animGroup, [0, L.centerY, -L.frameD * 0.5 - L.cleatD], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.centerY + L.panelH * 0.5 + (hasRgbFrame ? 0.022 * S : 0.006 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_acoustic_foam_panel',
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