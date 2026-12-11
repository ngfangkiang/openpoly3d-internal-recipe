// Asset: foam_balance_roller | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'foam_balance_roller',
  name: 'Foam Balance Roller',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'fitness_recovery', 'balance_training', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'foam_roller', 'pilates', 'wellness', 'recovery', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of roller drum for small recovery props or towel',
    front_entry: 'Front floor approach anchor for studio mat alignment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_teal',
      options: ['studio_teal', 'coral_pilates', 'obsidian_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollerLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.36,
      max: 0.90,
      step: 0.06
    },
    hasBalanceCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCarryStrap: {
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
      label: 'Studio Teal Balance Roller',
      values: { colorway: 'studio_teal', accentColor: '', rollerLength: 0.62, hasBalanceCradle: true, hasCarryStrap: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Roller',
      values: { colorway: 'coral_pilates', accentColor: '', rollerLength: 0.36, hasBalanceCradle: false, hasCarryStrap: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Full-Length Pro Pilates Roller',
      values: { colorway: 'obsidian_pro', accentColor: '', rollerLength: 0.90, hasBalanceCradle: true, hasCarryStrap: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smart Recovery Glow Mode',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', rollerLength: 0.68, hasBalanceCradle: true, hasCarryStrap: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Coral Sling Studio Roller',
      values: { colorway: 'coral_pilates', accentColor: '#FF9E2C', rollerLength: 0.78, hasBalanceCradle: false, hasCarryStrap: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_yoga_mat',
    'kettlebell_rack',
    'balance_bosu_dome',
    'resistance_band_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_teal', 'coral_pilates', 'obsidian_pro'], 'studio_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollerLength = clamp(options.rollerLength, 0.36, 0.90, 0.62);
  const hasBalanceCradle = options.hasBalanceCradle !== undefined ? Boolean(options.hasBalanceCradle) : true;
  const hasCarryStrap = options.hasCarryStrap !== undefined ? Boolean(options.hasCarryStrap) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rollerLength, hasBalanceCradle, hasCarryStrap, nightMode, scale: scaleVal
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
    studio_teal:   { foam: '#2E9599', tread: '#226E73', core: '#2E343E', hardware: '#C4CED8', strap: '#3A4352', cradle: '#4A5362', glow: '#00E5FF' },
    coral_pilates: { foam: '#E06B6B', tread: '#B84B52', core: '#3B3438', hardware: '#D4A24C', strap: '#5A4A42', cradle: '#EFE7DC', glow: '#FF9E2C' },
    obsidian_pro:  { foam: '#343A44', tread: '#232830', core: '#1B1F26', hardware: '#B8C4D0', strap: '#C93B4B', cradle: '#2A2F38', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const len = rollerLength * S;
  const halfLen = len * 0.5;
  const rRoller = 0.082 * S;
  const rCore = rRoller * 0.62;
  const rHub = rRoller * 0.34;
  const treadProtrude = 0.011 * S;
  const rOuter = rRoller + treadProtrude;
  const footH = 0.010 * S;
  const cradleH = hasBalanceCradle ? 0.032 * S : 0;
  const rollerY = hasBalanceCradle ? (cradleH + rOuter - 0.003 * S) : rOuter;
  const barLen = Math.max(0.08 * S, halfLen * 0.62);
  const podLen = Math.max(0.036 * S, halfLen * 0.22);

  const L = strictLayout({
    S, len, halfLen, rRoller, rCore, rHub, treadProtrude, rOuter,
    footH, cradleH, rollerY, barLen, podLen
  });

  const matFoam = makeMat('mat_roller_foam', 'primary_surface', {
    color: pal.foam, roughness: 0.84, metalness: 0.02, microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matTread = makeMat('mat_roller_tread', 'secondary_trim', {
    color: pal.tread, roughness: 0.72, metalness: 0.03, microKind: 'knurled_grip'
  });
  const matCore = makeMat('mat_roller_core', 'secondary_trim', {
    color: pal.core, roughness: 0.44, metalness: 0.08, microKind: 'carbon_weave'
  });
  const matHardware = makeMat('mat_roller_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStrap = makeMat('mat_roller_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCradle = makeMat('mat_cradle_body', 'primary_surface', {
    color: pal.cradle, roughness: 0.58, metalness: 0.14
  });
  const matGlow = makeMat('mat_roller_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_roller_foam) matByName.mat_roller_foam.color.set(p.foam);
    if (matByName.mat_roller_tread) matByName.mat_roller_tread.color.set(p.tread);
    if (matByName.mat_roller_core) matByName.mat_roller_core.color.set(p.core);
    if (matByName.mat_roller_hardware) matByName.mat_roller_hardware.color.set(p.hardware);
    if (matByName.mat_roller_strap) matByName.mat_roller_strap.color.set(p.strap);
    if (matByName.mat_cradle_body) matByName.mat_cradle_body.color.set(p.cradle);
    if (matByName.mat_roller_glow) {
      matByName.mat_roller_glow.color.set(gHex);
      setDayEmissive(matByName.mat_roller_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_roller_glow, gHex, 1.45);
    }
  });

  const rollerPivot = markNamedPart(mountPivotAtLocal('roller_pivot', animGroup, [0, L.rollerY, 0], {
    role: 'roller_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const rollerOffset = makeOffsetGroup(rollerPivot, 'roller_spin_offset', { rot: [0, 0, 0] });

  const drumProfile = [
    [0, -L.halfLen + 0.024 * S],
    [L.rCore * 0.90, -L.halfLen + 0.024 * S],
    [L.rCore * 0.96, -L.halfLen + 0.005 * S],
    [L.rRoller * 0.88, -L.halfLen],
    [L.rRoller * 0.97, -L.halfLen + 0.008 * S],
    [L.rRoller, -L.halfLen + 0.020 * S],
    [L.rRoller, -0.040 * S],
    [L.rRoller * 0.955, -0.030 * S],
    [L.rRoller * 0.955, 0.030 * S],
    [L.rRoller, 0.040 * S],
    [L.rRoller, L.halfLen - 0.020 * S],
    [L.rRoller * 0.97, L.halfLen - 0.008 * S],
    [L.rRoller * 0.88, L.halfLen],
    [L.rCore * 0.96, L.halfLen - 0.005 * S],
    [L.rCore * 0.90, L.halfLen - 0.024 * S],
    [0, L.halfLen - 0.024 * S]
  ];
  const drumGeo = makeLatheProfile(drumProfile, 24);
  const drumMesh = markNamedPart(makeMesh('roller_foam_drum', drumGeo, matFoam));
  drumMesh.rotation.z = -Math.PI * 0.5;
  rollerOffset.add(drumMesh);
  drumGeo.dispose();

  const centerBandGeo = new THREE.TorusGeometry(L.rRoller * 0.965, 0.009 * S, 8, 24);
  const centerBand = markNamedPart(makeMesh('roller_center_band', centerBandGeo, matHardware));
  centerBand.rotation.y = Math.PI * 0.5;
  rollerOffset.add(centerBand);
  centerBandGeo.dispose();

  const barGeo = makeRoundedBox(L.barLen, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.3);
  const podGeo = makeRoundedBox(L.podLen, 0.022 * S, 0.032 * S, 0.007 * S, 2, 2.2);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const cy = Math.cos(ang) * L.rRoller;
    const cz = Math.sin(ang) * L.rRoller;
    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const bar = makeMesh(`roller_tread_bar_${sideTag}_${i + 1}`, barGeo, matTread);
      bar.position.set(sgn * L.halfLen * 0.52, cy, cz);
      bar.rotation.x = ang;
      rollerOffset.add(bar);
    }
    const podAng = ang + Math.PI / 6;
    const podSgn = i % 2 === 0 ? 1 : -1;
    const pod = makeMesh(`roller_thumb_pod_${i + 1}`, podGeo, matTread);
    pod.position.set(podSgn * L.halfLen * 0.24, Math.cos(podAng) * L.rRoller, Math.sin(podAng) * L.rRoller);
    pod.rotation.x = podAng;
    rollerOffset.add(pod);
  }
  barGeo.dispose();
  podGeo.dispose();

  const matHubDecal = makeCanvasDecal('mat_roller_hub_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.27, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO', w * 0.5, h * 0.5, w * 0.44);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.24 });

  const coreRingGeo = new THREE.TorusGeometry(L.rCore * 0.84, 0.010 * S, 8, 20);
  const ledRingGeo = new THREE.TorusGeometry(L.rCore * 0.98, 0.005 * S, 8, 20);
  const hubCapGeo = makeLatheProfile([
    [0, 0],
    [L.rHub, 0],
    [L.rHub * 0.94, 0.016 * S],
    [0, 0.017 * S]
  ], 16);
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.rCore * 0.62, 0.012 * S, 0.003 * S, 1, 2.8));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const coreRing = markNamedPart(makeMesh(`roller_core_ring_${tag}`, coreRingGeo, matCore));
    coreRing.rotation.y = Math.PI * 0.5;
    coreRing.position.set(sgn * (L.halfLen - 0.012 * S), 0, 0);
    rollerOffset.add(coreRing);

    const ledRing = markNamedPart(makeMesh(`roller_led_ring_${tag}`, ledRingGeo, matGlow, false));
    ledRing.rotation.y = Math.PI * 0.5;
    ledRing.position.set(sgn * (L.halfLen - 0.006 * S), 0, 0);
    rollerOffset.add(ledRing);

    const hubCap = markNamedPart(makeMesh(`roller_hub_cap_${tag}`, hubCapGeo, matHardware));
    hubCap.rotation.z = sgn * (-Math.PI * 0.5);
    hubCap.position.set(sgn * (L.halfLen - 0.025 * S), 0, 0);
    rollerOffset.add(hubCap);

    mountSurfaceDecal(`roller_hub_emblem_${tag}`, hubCap, matHubDecal, [L.rHub * 1.55, L.rHub * 1.55], {
      face: sgn > 0 ? '+x' : '-x',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: rollerOffset
    });

    for (let r = 0; r < 4; r++) {
      const rAng = (r / 4) * Math.PI * 2 + Math.PI * 0.25;
      const rib = makeMesh(`roller_core_rib_${tag}_${r + 1}`, ribGeo, matCore);
      rib.position.set(sgn * (L.halfLen - 0.016 * S), Math.cos(rAng) * L.rCore * 0.54, Math.sin(rAng) * L.rCore * 0.54);
      rib.rotation.x = rAng;
      rollerOffset.add(rib);
    }
  }
  coreRingGeo.dispose();
  ledRingGeo.dispose();
  hubCapGeo.dispose();
  ribGeo.dispose();

  if (hasBalanceCradle) {
    const cradleW = L.len * 0.86;
    const cradleD = L.rOuter * 2.18;
    const deckH = L.cradleH - L.footH;
    const cradleBase = markNamedPart(makeMesh(
      'cradle_base_deck',
      makeRoundedBox(cradleW, deckH, cradleD, 0.007 * S, 2, 2.4),
      matCradle
    ));
    cradleBase.position.set(0, L.footH + deckH * 0.5, 0);
    animGroup.add(cradleBase);

    const footGeo = makeRoundedBox(0.056 * S, L.footH, 0.042 * S, 0.004 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`cradle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matCore);
        foot.position.set(sx * (cradleW * 0.5 - 0.042 * S), L.footH * 0.5, sz * (cradleD * 0.5 - 0.032 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const railGeo = makeRoundedBox(cradleW * 0.94, 0.026 * S, 0.024 * S, 0.007 * S, 2, 2.3);
    const padGeo = makeRoundedBox(cradleW * 0.88, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const rail = markNamedPart(makeMesh(`cradle_chock_rail_${fTag}`, railGeo, matCradle));
      rail.position.set(0, L.cradleH + 0.008 * S, sz * L.rOuter * 0.78);
      rail.rotation.x = sz * -0.28;
      animGroup.add(rail);

      const pad = makeMesh(`cradle_grip_pad_${fTag}`, padGeo, matTread);
      pad.position.set(0, L.cradleH + 0.015 * S, sz * L.rOuter * 0.70);
      pad.rotation.x = sz * -0.34;
      animGroup.add(pad);
    }
    railGeo.dispose();
    padGeo.dispose();

    const plaqueMesh = markNamedPart(makeMesh(
      'cradle_front_plaque',
      bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.018 * S, 0.008 * S, 0.002 * S, 1, 2.8)),
      matHardware
    ));
    mountOnBounds(plaqueMesh, cradleBase, '+z', 0.002 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_cradle_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#242A33';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C4CED8';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BALANCE GRID 360', w * 0.5, h * 0.5, w - 24);
    }, { width: 256, height: 48, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('cradle_plaque_label', plaqueMesh, matPlaqueDecal, [0.148 * S, 0.014 * S], {
      face: '+z',
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });

    const rearBumper = makeMesh(
      'cradle_rear_bumper',
      bakeConvexEdgeHighlight(makeRoundedBox(cradleW * 0.52, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.6)),
      matHardware
    );
    rearBumper.position.set(0, L.footH + deckH * 0.5, -cradleD * 0.5 - 0.004 * S);
    animGroup.add(rearBumper);
  }

  if (hasCarryStrap) {
    const anchorGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 8, 12);
    for (const sgn of [-1, 1]) {
      const anchor = markNamedPart(makeMesh(`strap_anchor_${sgn > 0 ? 'l' : 'r'}`, anchorGeo, matHardware));
      anchor.rotation.y = Math.PI * 0.5;
      anchor.position.set(sgn * (L.halfLen - 0.002 * S), L.rollerY, 0);
      animGroup.add(anchor);
    }
    anchorGeo.dispose();

    const strapPeakY = L.rollerY + L.rOuter + 0.068 * S;
    const strapBackZ = -0.028 * S;
    const strapPts = [
      [-L.halfLen + 0.002 * S, L.rollerY, 0],
      [-L.halfLen - 0.016 * S, L.rollerY + L.rOuter * 0.62, strapBackZ * 0.45],
      [-L.halfLen * 0.55, strapPeakY - 0.012 * S, strapBackZ * 0.85],
      [0, strapPeakY, strapBackZ],
      [L.halfLen * 0.55, strapPeakY - 0.012 * S, strapBackZ * 0.85],
      [L.halfLen + 0.016 * S, L.rollerY + L.rOuter * 0.62, strapBackZ * 0.45],
      [L.halfLen - 0.002 * S, L.rollerY, 0]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 24, 8, {
      profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0]
    });
    const strapMesh = markNamedPart(makeMesh('carry_strap_band', strapGeo, matStrap));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const gripSleeve = markNamedPart(makeMesh(
      'carry_strap_grip',
      makeRoundedBox(0.115 * S, 0.022 * S, 0.026 * S, 0.008 * S, 2, 2.3),
      matTread
    ));
    gripSleeve.position.set(0, strapPeakY, strapBackZ);
    animGroup.add(gripSleeve);

    const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, 0.028 * S, 0.004 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const keeper = makeMesh(`strap_keeper_${sgn > 0 ? 'l' : 'r'}`, keeperGeo, matHardware);
      keeper.position.set(sgn * 0.064 * S, strapPeakY - 0.001 * S, strapBackZ);
      animGroup.add(keeper);
    }
    keeperGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.rollerY + L.rOuter, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rOuter * 1.15], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_foam_roller_main',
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