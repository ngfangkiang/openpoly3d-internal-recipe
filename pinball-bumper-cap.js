// Asset: pinball_bumper_cap | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'pinball_bumper_cap',
  name: 'Pinball Bumper Cap',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trigger', 'arcade_obstacle', 'customizable_colorway'],
  sceneTags: ['pinball', 'arcade', 'bumper', 'minigame', 'retro', 'prop', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the bumper crown medallion for stacking badges, trophies, or status VFX',
    impact_fx: 'Front striker ring perimeter for ball-impact spark or shockwave VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_crimson',
      options: ['retro_crimson', 'cyber_cobalt', 'solar_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    capRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasGuardRail: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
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
      label: 'Retro Crimson Bumper',
      values: { colorway: 'retro_crimson', accentColor: '', capRadius: 0.44, ribCount: 8, hasGuardRail: true, triggered: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Mini Bumper',
      values: { colorway: 'cyber_cobalt', accentColor: '', capRadius: 0.34, ribCount: 6, hasGuardRail: false, triggered: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Mega Arcade Pop Bumper',
      values: { colorway: 'solar_gold', accentColor: '', capRadius: 0.56, ribCount: 12, hasGuardRail: true, triggered: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Jackpot Triggered',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', capRadius: 0.46, ribCount: 10, hasGuardRail: true, triggered: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Crown Classic',
      values: { colorway: 'solar_gold', accentColor: '#FF3B6B', capRadius: 0.48, ribCount: 10, hasGuardRail: false, triggered: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'pinball_flipper_paddle',
    'arcade_drop_target_bank',
    'pinball_plunger_launcher',
    'retro_score_spinner_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_crimson', 'cyber_cobalt', 'solar_gold'], 'retro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const capRadius = clamp(options.capRadius, 0.34, 0.56, 0.44);
  const ribCountRaw = clampInt(options.ribCount, 6, 12, 8);
  const ribCount = ribCountRaw % 2 === 0 ? ribCountRaw : Math.min(12, ribCountRaw + 1);
  const hasGuardRail = options.hasGuardRail !== undefined ? Boolean(options.hasGuardRail) : true;
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, capRadius, ribCount, hasGuardRail, triggered, nightMode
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
    retro_crimson: {
      cap: '#D93848',
      skirt: '#FFF6E5',
      chrome: '#C4D0DC',
      brass: '#D9A74A',
      iron: '#363D47',
      rubber: '#262A30',
      lens: '#FF6B7A',
      glow: '#FF9E2C',
      scoreText: '1000',
      decalBg: '#A61C2E',
      decalRing: '#FFD166'
    },
    cyber_cobalt: {
      cap: '#2B6CE0',
      skirt: '#E6F4FF',
      chrome: '#B8C6D6',
      brass: '#78C2E6',
      iron: '#2C3340',
      rubber: '#1E232B',
      lens: '#5CE1FF',
      glow: '#00E5FF',
      scoreText: '2500',
      decalBg: '#163A8A',
      decalRing: '#00E5FF'
    },
    solar_gold: {
      cap: '#E89B24',
      skirt: '#FFF8E8',
      chrome: '#CDD6E0',
      brass: '#F0BE4F',
      iron: '#3D3732',
      rubber: '#2A2622',
      lens: '#FFD166',
      glow: '#FF3B6B',
      scoreText: '5000',
      decalBg: '#9E4B0C',
      decalRing: '#FFF2B2'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 0.85 + 0.35 * ((capRadius - 0.34) / 0.22);
  const rCap = capRadius;
  const rBase = rCap * 1.12;
  const rPed = rCap * 0.44;
  const rSkirt = rCap * 0.94;
  const rRing = rCap * 1.03;
  const rBezel = rCap * 0.67;
  const rMedallion = rCap * 0.63;
  const rRail = rBase * 1.07;
  const baseFlangeH = 0.048 * S;
  const ringRestY = 0.195 * S;
  const ringStroke = 0.042 * S;
  const capBottomY = 0.225 * S;
  const capTopY = 0.445 * S;
  const decalDiam = rMedallion * 2.0 * 0.90;

  const L = strictLayout({
    S, rCap, rBase, rPed, rSkirt, rRing, rBezel, rMedallion, rRail,
    baseFlangeH, ringRestY, ringStroke, capBottomY, capTopY, decalDiam,
    ribCount, hasGuardRail
  });

  const dayGlowInt = 0.22 + triggered * 0.65;
  const nightGlowInt = 1.25 + triggered * 0.45;
  const smoothK = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matCap = makeMat('mat_bumper_cap', 'primary_surface', {
    color: pal.cap, roughness: 0.26, metalness: 0.06,
    clearcoat: 0.65, clearcoatRoughness: 0.14,
    aoMode: 'warm'
  });
  const matSkirt = makeMat('mat_bumper_skirt', 'secondary_trim', {
    color: pal.skirt, roughness: 0.38, metalness: 0.04,
    aoMode: 'warm'
  });
  const matChrome = makeMat('mat_bumper_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_bumper_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_bumper_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80
  });
  const matRubber = makeMat('mat_bumper_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matLens = makeMat('mat_bumper_lens', 'glass_clear', {
    color: pal.lens, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_bumper_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? nightGlowInt : dayGlowInt,
    dayEmissive: glowHex, dayEmissiveIntensity: dayGlowInt,
    nightEmissive: glowHex, nightEmissiveIntensity: nightGlowInt,
    nightUseAccent: true
  });

  const matScoreDecal = makeCanvasDecal('mat_bumper_score_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
    grad.addColorStop(0, pal.cap);
    grad.addColorStop(1, pal.decalBg);
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.save();
    ctx2d.translate(cx, cy);
    for (let i = 0; i < 12; i++) {
      ctx2d.rotate((Math.PI * 2) / 12);
      ctx2d.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.08)';
      ctx2d.beginPath();
      ctx2d.moveTo(0, 0);
      ctx2d.arc(0, 0, rad * 0.94, -0.11, 0.11);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    ctx2d.strokeStyle = pal.decalRing;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI * 2) / 8 + Math.PI / 8;
      const sx = cx + Math.cos(ang) * rad * 0.68;
      const sy = cy + Math.sin(ang) * rad * 0.68;
      ctx2d.fillStyle = pal.decalRing;
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, 8, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = '900 128px Arial, sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#20161A';
    ctx2d.strokeText(pal.scoreText, cx, cy - 10, w * 0.64);
    ctx2d.fillText(pal.scoreText, cx, cy - 10, w * 0.64);

    ctx2d.fillStyle = pal.decalRing;
    ctx2d.font = '800 40px Arial, sans-serif';
    ctx2d.fillText('POP BUMPER', cx, cy + 78, w * 0.56);
    ctx2d.fillText('POINTS', cx, cy - 94, w * 0.44);
  }, {
    size: 512,
    clipCircle: true,
    roughness: 0.22,
    metalness: 0.08,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.08 + triggered * 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.68 + triggered * 0.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    const trig = clamp(applied.triggered, 0.0, 1.0, 0.0);
    if (matByName.mat_bumper_cap) matByName.mat_bumper_cap.color.set(p.cap);
    if (matByName.mat_bumper_skirt) matByName.mat_bumper_skirt.color.set(p.skirt);
    if (matByName.mat_bumper_chrome) matByName.mat_bumper_chrome.color.set(p.chrome);
    if (matByName.mat_bumper_brass) matByName.mat_bumper_brass.color.set(p.brass);
    if (matByName.mat_bumper_iron) matByName.mat_bumper_iron.color.set(p.iron);
    if (matByName.mat_bumper_rubber) matByName.mat_bumper_rubber.color.set(p.rubber);
    if (matByName.mat_bumper_lens) matByName.mat_bumper_lens.color.set(p.lens);
    if (matByName.mat_bumper_glow) {
      matByName.mat_bumper_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bumper_glow, gHex, 0.22 + trig * 0.65);
      setNightEmissive(matByName.mat_bumper_glow, gHex, 1.25 + trig * 0.45);
    }
    if (matByName.mat_bumper_score_decal) {
      setDayEmissive(matByName.mat_bumper_score_decal, '#FFFFFF', 0.08 + trig * 0.22);
      setNightEmissive(matByName.mat_bumper_score_decal, gHex, 0.68 + trig * 0.25);
    }
  });

  // 1. Base Deck Flange, Rubber Shock Gasket, Mounting Lugs & Rear Conduit
  const baseGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.012 * S],
    [L.rBase, L.baseFlangeH * 0.74],
    [L.rBase * 0.93, L.baseFlangeH],
    [L.rPed * 1.28, L.baseFlangeH],
    [0, L.baseFlangeH]
  ], 28, null, 38);
  const baseMesh = markNamedPart(makeMesh('bumper_base_flange', baseGeo, matIron));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rBase * 0.985, 0.014 * S, 10, 28);
  const gasketMesh = makeMesh('bumper_rubber_gasket', gasketGeo, matRubber);
  gasketMesh.rotation.x = Math.PI / 2;
  gasketMesh.position.set(0, L.baseFlangeH * 0.52, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.034 * S, 0.115 * S, 0.010 * S, 2, smoothK));
  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.020 * S, 6)));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const lx = Math.cos(ang) * (L.rBase * 0.96);
    const lz = Math.sin(ang) * (L.rBase * 0.96);
    const lug = makeMesh(`bumper_mount_lug_${i + 1}`, lugGeo, matChrome);
    lug.position.set(lx, 0.017 * S, lz);
    lug.rotation.y = -ang + Math.PI / 2;
    animGroup.add(lug);

    const bolt = makeMesh(`bumper_mount_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * (L.rBase * 1.00), 0.034 * S + 0.008 * S, Math.sin(ang) * (L.rBase * 1.00));
    animGroup.add(bolt);
  }
  lugGeo.dispose();
  boltGeo.dispose();

  const conduitBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.064 * S, 0.092 * S, 0.012 * S, 2, smoothK));
  const conduitBox = markNamedPart(makeMesh('bumper_conduit_box', conduitBoxGeo, matIron));
  conduitBox.position.set(0, 0.032 * S, -(L.rBase * 0.96));
  animGroup.add(conduitBox);
  conduitBoxGeo.dispose();

  const cableGeo = makeTaperedTube([
    [0.025 * S, 0.036 * S, -(L.rBase * 0.98)],
    [0.085 * S, 0.042 * S, -(L.rBase * 1.04)],
    [0.145 * S, 0.022 * S, -(L.rBase * 0.94)]
  ], [0.014 * S, 0.013 * S, 0.011 * S], 12, 8);
  const cableMesh = makeMesh('bumper_power_cable', cableGeo, matRubber);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 2. Central Pedestal, Flared Trigger Skirt & Tension Springs
  const pedGeo = makeLatheProfile([
    [0, L.baseFlangeH - 0.012 * S],
    [L.rPed * 1.12, L.baseFlangeH - 0.012 * S],
    [L.rPed * 1.06, L.baseFlangeH + 0.045 * S],
    [L.rPed * 0.88, L.baseFlangeH + 0.095 * S],
    [L.rPed * 0.96, L.capBottomY + 0.024 * S],
    [0, L.capBottomY + 0.024 * S]
  ], 20, null, 35);
  const pedMesh = markNamedPart(makeMesh('bumper_pedestal', pedGeo, matIron));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const skirtGeo = makeLatheProfile([
    [0, L.baseFlangeH + 0.014 * S],
    [L.rSkirt * 0.96, L.baseFlangeH + 0.014 * S],
    [L.rSkirt, L.baseFlangeH + 0.030 * S],
    [L.rSkirt * 0.90, L.baseFlangeH + 0.056 * S],
    [L.rCap * 0.58, L.baseFlangeH + 0.112 * S],
    [L.rPed * 0.92, L.baseFlangeH + 0.125 * S],
    [0, L.baseFlangeH + 0.125 * S]
  ], 28, null, 40);
  const skirtMesh = markNamedPart(makeMesh('bumper_trigger_skirt', skirtGeo, matSkirt));
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const springCoilGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 12);
  for (let i = 0; i < 3; i++) {
    const ang = (Math.PI / 2) + (i * Math.PI * 2) / 3;
    const sx = Math.cos(ang) * (L.rCap * 0.62);
    const sz = Math.sin(ang) * (L.rCap * 0.62);
    makeStrutBetween(
      `bumper_spring_post_${i + 1}`,
      [sx, L.baseFlangeH - 0.008 * S, sz],
      [sx, L.capBottomY + 0.020 * S, sz],
      0.011 * S, matChrome, { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
    );
    for (let c = 0; c < 3; c++) {
      const coil = makeMesh(`bumper_spring_coil_${i + 1}_${c + 1}`, springCoilGeo, matBrass);
      coil.rotation.x = Math.PI / 2;
      coil.position.set(sx, L.baseFlangeH + 0.088 * S + c * 0.022 * S, sz);
      animGroup.add(coil);
    }
  }
  springCoilGeo.dispose();

  // 3. Kinetic Striker Ring Assembly (Prismatic Slide Pivot)
  const bumperRingPivot = markNamedPart(mountPivotAtLocal('bumper_ring_pivot', animGroup, [0, L.ringRestY, 0], {
    role: 'kinetic_plunger',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.ringStroke, 0] },
    defaultOpenRatio: triggered
  }));
  const bumperRingOffset = makeOffsetGroup(bumperRingPivot, 'bumper_ring_offset', {
    rot: [0, 0, 0],
    pos: [0, -triggered * L.ringStroke, 0]
  });

  const strikerGeo = new THREE.TorusGeometry(L.rRing, 0.028 * S, 12, 32);
  const strikerMesh = markNamedPart(makeMesh('bumper_striker_ring', strikerGeo, matChrome));
  strikerMesh.rotation.x = Math.PI / 2;
  bumperRingOffset.add(strikerMesh);
  strikerGeo.dispose();

  const cushionGeo = new THREE.TorusGeometry(L.rRing + 0.022 * S, 0.012 * S, 10, 32);
  const cushionMesh = makeMesh('bumper_cushion_band', cushionGeo, matRubber);
  cushionMesh.rotation.x = Math.PI / 2;
  bumperRingOffset.add(cushionMesh);
  cushionGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const ang = (Math.PI / 6) + (i * Math.PI * 2) / 3;
    const rx = Math.cos(ang) * (L.rRing * 0.96);
    const rz = Math.sin(ang) * (L.rRing * 0.96);
    const bx = Math.cos(ang) * (L.rBase * 0.80);
    const bz = Math.sin(ang) * (L.rBase * 0.80);
    makeStrutBetween(
      `bumper_actuator_leg_${i + 1}`,
      [rx, -0.008 * S, rz],
      [bx, -(L.ringRestY - L.baseFlangeH * 0.65), bz],
      0.013 * S, matChrome, { embed: 0.008 * S, radialSeg: 8, parent: bumperRingOffset }
    );
  }

  // 4. Sculpted Mushroom Bumper Cap, Glowing Core & Fluted Radial Ribs
  const capH = L.capTopY - L.capBottomY;
  const capShellGeo = makeLatheProfile([
    [0, L.capBottomY],
    [L.rCap * 0.66, L.capBottomY],
    [L.rCap * 0.95, L.capBottomY + capH * 0.14],
    [L.rCap, L.capBottomY + capH * 0.30],
    [L.rCap * 0.98, L.capBottomY + capH * 0.56],
    [L.rCap * 0.90, L.capBottomY + capH * 0.82],
    [L.rCap * 0.76, L.capTopY],
    [0, L.capTopY]
  ], 32, null, 36);
  const capShellMesh = markNamedPart(makeMesh('bumper_cap_shell', capShellGeo, matCap));
  animGroup.add(capShellMesh);
  capShellGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.capBottomY + capH * 0.24, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));

  const neonRingGeo = new THREE.TorusGeometry(L.rCap * 0.94, 0.020 * S, 10, 28);
  const neonRingMesh = markNamedPart(makeMesh('bumper_neon_ring', neonRingGeo, matGlow, false));
  neonRingMesh.rotation.x = Math.PI / 2;
  corePivot.add(neonRingMesh);
  neonRingGeo.dispose();

  const lensRingGeo = new THREE.TorusGeometry(L.rCap * 0.99, 0.026 * S, 10, 28);
  const lensRingMesh = makeMesh('bumper_diffuser_collar', lensRingGeo, matLens, false);
  lensRingMesh.rotation.x = Math.PI / 2;
  corePivot.add(lensRingMesh);
  lensRingGeo.dispose();

  const ribProfile = [
    [-0.024 * S, 0.0],
    [0.032 * S, 0.012 * S],
    [0.044 * S, capH * 0.34],
    [0.032 * S, capH * 0.72],
    [0.008 * S, capH * 0.90],
    [-0.024 * S, capH * 0.84]
  ];
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribProfile, 0.038 * S, 0.009 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 2
  }));
  for (let i = 0; i < L.ribCount; i++) {
    const ang = (i * Math.PI * 2) / L.ribCount;
    const rib = makeMesh(`bumper_cap_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matSkirt : matChrome);
    rib.position.set(
      Math.cos(ang) * (L.rCap * 0.94),
      L.capBottomY + capH * 0.05,
      Math.sin(ang) * (L.rCap * 0.94)
    );
    rib.rotation.y = -ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const ledPipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6;
    const pip = makeMesh(`bumper_led_pip_${i + 1}`, ledPipGeo, matGlow, false);
    pip.position.set(
      Math.cos(ang) * (L.rBase * 0.88),
      L.baseFlangeH + 0.008 * S,
      Math.sin(ang) * (L.rBase * 0.88)
    );
    animGroup.add(pip);
  }
  ledPipGeo.dispose();

  // 5. Top Crown Bezel, Medallion Plate, 512px Score Decal & Twin Cap Screws
  const bezelGeo = new THREE.TorusGeometry(L.rBezel, 0.024 * S, 12, 32);
  const bezelMesh = markNamedPart(makeMesh('bumper_crown_bezel', bezelGeo, matChrome));
  bezelMesh.rotation.x = Math.PI / 2;
  bezelMesh.scale.set(1, 1, 0.72);
  bezelMesh.position.set(0, L.capTopY + 0.008 * S, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const medallionGeo = makeLatheProfile([
    [0, L.capTopY - 0.012 * S],
    [L.rMedallion, L.capTopY - 0.012 * S],
    [L.rMedallion, L.capTopY + 0.010 * S],
    [L.rMedallion * 0.97, L.capTopY + 0.014 * S],
    [0, L.capTopY + 0.014 * S]
  ], 28, null, 35);
  const medallionMesh = markNamedPart(makeMesh('bumper_medallion_plate', medallionGeo, matSkirt));
  animGroup.add(medallionMesh);
  medallionGeo.dispose();

  mountSurfaceDecal('bumper_score_decal', medallionMesh, matScoreDecal, [L.decalDiam, L.decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screwHeadGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const screwSlotGeo = makeRoundedBox(0.032 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const head = makeMesh(`bumper_cap_screw_${sideTag}`, screwHeadGeo, matBrass);
    head.scale.set(1, 0.55, 1);
    head.position.set(sx * L.rBezel, L.capTopY + 0.022 * S, 0);
    animGroup.add(head);

    const slot = makeMesh(`bumper_cap_screw_slot_${sideTag}`, screwSlotGeo, matIron);
    slot.position.set(sx * L.rBezel, L.capTopY + 0.033 * S, 0);
    animGroup.add(slot);
  }
  screwHeadGeo.dispose();
  screwSlotGeo.dispose();

  // 6. Optional Rear Arcade Wire-Form Deflector Guard Rail
  if (L.hasGuardRail) {
    const railPts = [];
    const railSegs = 10;
    const startAng = Math.PI * 1.12;
    const endAng = Math.PI * 1.88;
    const railY = L.capBottomY + 0.075 * S;
    for (let i = 0; i <= railSegs; i++) {
      const t = i / railSegs;
      const a = startAng + (endAng - startAng) * t;
      const archLift = Math.sin(t * Math.PI) * 0.035 * S;
      railPts.push([Math.cos(a) * L.rRail, railY + archLift, Math.sin(a) * L.rRail]);
    }
    const railGeo = makeTaperedTube(railPts, 0.017 * S, 20, 10, { capEnds: true });
    const railMesh = markNamedPart(makeMesh('bumper_guard_rail', railGeo, matChrome));
    animGroup.add(railMesh);
    railGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.056 * S, 0.008 * S, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    const stanchionAngles = [startAng + 0.04, (startAng + endAng) * 0.5, endAng - 0.04];
    for (let i = 0; i < stanchionAngles.length; i++) {
      const a = stanchionAngles[i];
      const topY = railY + (i === 1 ? 0.035 * S : 0.004 * S);
      const px = Math.cos(a) * L.rRail;
      const pz = Math.sin(a) * L.rRail;
      const bx = Math.cos(a) * (L.rBase * 0.96);
      const bz = Math.sin(a) * (L.rBase * 0.96);
      makeStrutBetween(
        `bumper_rail_stanchion_${i + 1}`,
        [bx, L.baseFlangeH * 0.65, bz],
        [px, topY, pz],
        0.013 * S, matChrome, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
      const brk = makeMesh(`bumper_rail_bracket_${i + 1}`, bracketGeo, matIron);
      brk.position.set(bx, L.baseFlangeH * 0.72, bz);
      brk.rotation.y = -a;
      animGroup.add(brk);

      const riv = makeMesh(`bumper_rail_rivet_${i + 1}`, rivetGeo, matBrass);
      riv.position.set(bx, L.baseFlangeH * 0.72 + 0.018 * S, bz);
      animGroup.add(riv);
    }
    bracketGeo.dispose();
    rivetGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.capTopY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('impact_fx', bumperRingOffset, [0, 0, L.rRing + 0.032 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(baseMesh, {
    name: 'col_bumper_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_bumper_cap',
    type: 'sphere',
    parentNode: animGroup,
    center: [0, (L.capBottomY + L.capTopY) * 0.5, 0],
    radius: L.rCap * 1.05,
    layer: 'mechanism'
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