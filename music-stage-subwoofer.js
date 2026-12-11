// Asset: music_stage_subwoofer | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Dual-18" Pro-Audio Touring Subwoofer with Recessed Acoustic Bay, Rear Class-D DSP Plate & Optional Grille/Dolly

export const meta = {
  id: 'music_stage_subwoofer',
  name: 'Music Stage Subwoofer',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'stackable_audio', 'stage_equipment', 'customizable_colorway'],
  sceneTags: ['music_stage', 'subwoofer', 'speaker', 'concert', 'audio', 'stage', 'pro_audio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top M20 pole-mount cup for satellite speaker poles or stacked stage subwoofers',
    tabletop_center: 'Center top deck surface for stage monitors, lighting fixtures, or audio props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'touring_obsidian',
      options: ['touring_obsidian', 'studio_crimson', 'cyber_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.18,
      step: 0.06
    },
    hasProtectiveGrille: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCasterDolly: {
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
      label: 'Touring Dual-18 Sub',
      values: {
        colorway: 'touring_obsidian',
        accentColor: '',
        cabinetWidth: 0.96,
        hasProtectiveGrille: true,
        hasCasterDolly: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Studio Sub',
      values: {
        colorway: 'studio_crimson',
        accentColor: '',
        cabinetWidth: 0.76,
        hasProtectiveGrille: false,
        hasCasterDolly: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Festival Arena Sub',
      values: {
        colorway: 'cyber_cobalt',
        accentColor: '',
        cabinetWidth: 1.18,
        hasProtectiveGrille: true,
        hasCasterDolly: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Live Concert Night Sub',
      values: {
        colorway: 'touring_obsidian',
        accentColor: '#00E5FF',
        cabinetWidth: 1.02,
        hasProtectiveGrille: true,
        hasCasterDolly: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open-Cone Touring Sub',
      values: {
        colorway: 'studio_crimson',
        accentColor: '#FF9E2C',
        cabinetWidth: 0.90,
        hasProtectiveGrille: false,
        hasCasterDolly: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'stage_line_array_speaker',
    'concert_truss_spotlight',
    'dj_mixing_console',
    'stage_floor_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['touring_obsidian', 'studio_crimson', 'cyber_cobalt'], 'touring_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.76, 1.18, 0.96);
  const hasProtectiveGrille = options.hasProtectiveGrille !== undefined ? Boolean(options.hasProtectiveGrille) : true;
  const hasCasterDolly = options.hasCasterDolly !== undefined ? Boolean(options.hasCasterDolly) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasProtectiveGrille, hasCasterDolly, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    touring_obsidian: {
      cab: '#2C313A',
      baffle: '#232830',
      cone: '#282D36',
      surround: '#1C2026',
      metalDark: '#3B424E',
      metalBright: '#B8C4D0',
      glow: '#FF9E2C'
    },
    studio_crimson: {
      cab: '#7C2632',
      baffle: '#262A32',
      cone: '#2B303A',
      surround: '#1B1E24',
      metalDark: '#363C46',
      metalBright: '#C2CDD8',
      glow: '#FF9E2C'
    },
    cyber_cobalt: {
      cab: '#264A88',
      baffle: '#222834',
      cone: '#262C38',
      surround: '#181C24',
      metalDark: '#333B48',
      metalBright: '#B8C4D0',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.touring_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = cabinetWidth * S;
  const cabH = 0.62 * S;
  const cabD = 0.68 * S;
  const baseLift = (hasCasterDolly ? 0.088 : 0.032) * S;
  const cabCenterY = baseLift + cabH * 0.5;
  const topY = baseLift + cabH;
  const wallBorder = 0.046 * S;
  const baffleRecess = 0.068 * S;
  const baffleInnerW = cabW - wallBorder * 2;
  const baffleInnerH = cabH - wallBorder * 2;
  const baffleFaceZ = cabD * 0.5 - baffleRecess + 0.010 * S;
  const rDriver = Math.min(baffleInnerW * 0.225, baffleInnerH * 0.365);
  const driverOffsetX = baffleInnerW * 0.245;
  const driverY = cabCenterY + 0.044 * S;
  const portY = baseLift + wallBorder + 0.042 * S;
  const rCaster = 0.034 * S;
  const rPole = 0.052 * S;
  const rKnob = 0.016 * S;
  const rSpeakon = 0.019 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, baseLift, cabCenterY, topY,
    wallBorder, baffleRecess, baffleInnerW, baffleInnerH, baffleFaceZ,
    rDriver, driverOffsetX, driverY, portY, rCaster, rPole, rKnob, rSpeakon
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matCab = makeMat('mat_sub_cabinet', 'primary_surface', {
    color: pal.cab, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matBaffle = makeMat('mat_sub_baffle', 'secondary_trim', {
    color: pal.baffle, roughness: 0.72, metalness: 0.06, microKind: 'panel_lines'
  });
  const matCone = makeMat('mat_sub_cone', 'secondary_trim', {
    color: pal.cone, roughness: 0.62, metalness: 0.05, microKind: 'cloth_fold'
  });
  const matSurround = makeMat('mat_sub_surround', 'secondary_trim', {
    color: pal.surround, roughness: 0.44, metalness: 0.04, microKind: 'rubber'
  });
  const matMetalDark = makeMat('mat_sub_metal_dark', 'metal_hardware', {
    color: pal.metalDark, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matMetalBright = makeMat('mat_sub_metal_bright', 'metal_hardware', {
    color: pal.metalBright, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLed = makeMat('mat_sub_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matStatusGreen = makeMat('mat_sub_status_green', 'emissive_core', {
    color: '#3FB950', roughness: 0.14, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.20,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.touring_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sub_cabinet) matByName.mat_sub_cabinet.color.set(p.cab);
    if (matByName.mat_sub_baffle) matByName.mat_sub_baffle.color.set(p.baffle);
    if (matByName.mat_sub_cone) matByName.mat_sub_cone.color.set(p.cone);
    if (matByName.mat_sub_surround) matByName.mat_sub_surround.color.set(p.surround);
    if (matByName.mat_sub_metal_dark) matByName.mat_sub_metal_dark.color.set(p.metalDark);
    if (matByName.mat_sub_metal_bright) matByName.mat_sub_metal_bright.color.set(p.metalBright);
    if (matByName.mat_sub_led) {
      matByName.mat_sub_led.color.set(gHex);
      setDayEmissive(matByName.mat_sub_led, gHex, 0.22);
      setNightEmissive(matByName.mat_sub_led, gHex, 1.45);
    }
    if (matByName.mat_sub_status_green) {
      setDayEmissive(matByName.mat_sub_status_green, '#3FB950', 0.20);
      setNightEmissive(matByName.mat_sub_status_green, '#3FB950', 1.25);
    }
  });

  // 1. Primary Acoustic Cabinet Enclosure (Recessed +Z Front Bay)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallBorder, L.baffleRecess, 0.020 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('sub_cabinet', cabGeo, matCab));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const baffleGeo = makeRoundedBox(L.baffleInnerW - 0.008 * S, L.baffleInnerH - 0.008 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const baffleMesh = markNamedPart(makeMesh('sub_baffle_plate', baffleGeo, matBaffle));
  baffleMesh.position.set(0, L.cabCenterY, L.baffleFaceZ - 0.008 * S);
  animGroup.add(baffleMesh);
  baffleGeo.dispose();

  // 2. Dual 18" High-Excursion Sub-Bass Drivers
  const basketGeo = makeLatheProfile([
    [0, 0],
    [L.rDriver * 1.06, 0],
    [L.rDriver * 1.06, 0.014 * S],
    [L.rDriver * 0.96, 0.020 * S],
    [L.rDriver * 0.90, 0.014 * S],
    [0, 0.014 * S]
  ], 20);
  const surroundGeo = makeLatheProfile([
    [0, 0.010 * S],
    [L.rDriver * 0.92, 0.010 * S],
    [L.rDriver * 0.87, 0.026 * S],
    [L.rDriver * 0.80, 0.026 * S],
    [L.rDriver * 0.74, 0.012 * S],
    [0, 0.012 * S]
  ], 20);
  const coneGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rDriver * 0.30, -0.024 * S],
    [L.rDriver * 0.52, -0.008 * S],
    [L.rDriver * 0.76, 0.015 * S],
    [0, 0.015 * S]
  ], 20);
  const dustCapGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rDriver * 0.32, -0.018 * S],
    [L.rDriver * 0.28, 0.002 * S],
    [L.rDriver * 0.16, 0.015 * S],
    [0, 0.019 * S]
  ], 18);
  const capRingGeo = new THREE.TorusGeometry(L.rDriver * 0.31, 0.0045 * S, 6, 18);
  const driverBoltGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.010 * S, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const dx = sgn * L.driverOffsetX;
    const basket = markNamedPart(makeMesh(`sub_driver_basket_${tag}`, basketGeo, matMetalDark));
    basket.rotation.x = Math.PI / 2;
    basket.position.set(dx, L.driverY, L.baffleFaceZ);

    const surround = makeMesh(`sub_driver_surround_${tag}`, surroundGeo, matSurround);
    surround.rotation.x = Math.PI / 2;
    surround.position.set(dx, L.driverY, L.baffleFaceZ + 0.002 * S);

    const cone = markNamedPart(makeMesh(`sub_driver_cone_${tag}`, coneGeo, matCone));
    cone.rotation.x = Math.PI / 2;
    cone.position.set(dx, L.driverY, L.baffleFaceZ + 0.004 * S);

    const dustCap = makeMesh(`sub_driver_dustcap_${tag}`, dustCapGeo, matSurround);
    dustCap.rotation.x = Math.PI / 2;
    dustCap.position.set(dx, L.driverY, L.baffleFaceZ + 0.008 * S);

    const capRing = makeMesh(`sub_driver_ring_${tag}`, capRingGeo, matMetalBright);
    capRing.position.set(dx, L.driverY, L.baffleFaceZ + 0.006 * S);

    animGroup.add(basket, surround, cone, dustCap, capRing);

    for (let bi = 0; bi < 6; bi++) {
      const ang = (bi / 6) * Math.PI * 2 + Math.PI / 6;
      const bolt = makeMesh(`sub_driver_bolt_${tag}_${bi}`, driverBoltGeo, matMetalBright);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(
        dx + Math.cos(ang) * L.rDriver * 1.00,
        L.driverY + Math.sin(ang) * L.rDriver * 1.00,
        L.baffleFaceZ + 0.016 * S
      );
      animGroup.add(bolt);
    }
  }
  basketGeo.dispose(); surroundGeo.dispose(); coneGeo.dispose(); dustCapGeo.dispose(); capRingGeo.dispose(); driverBoltGeo.dispose();

  // 3. Twin Lower Bass-Reflex Laminar Ports
  const portW = L.baffleInnerW * 0.42;
  const portH = 0.068 * S;
  const portGeo = makeRecessedPanel(portW, portH, 0.024 * S, 0.012 * S, 0.018 * S, 0.005 * S, { upAxis: '+z' });
  for (const sgn of [-1, 1]) {
    const port = markNamedPart(makeMesh(`sub_reflex_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matSurround));
    port.position.set(sgn * (L.baffleInnerW * 0.245), L.portY, L.baffleFaceZ + 0.010 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  // 4. Optional Front Protective Steel Grille & Brand Badge
  const badgeW = 0.14 * S;
  const badgeH = 0.044 * S;
  const matBadgeDecal = makeCanvasDecal('mat_sub_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUB-18 PRO', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 128, roughness: 0.28, metalness: 0.30, transparent: false });

  if (hasProtectiveGrille) {
    const grilleZ = L.cabD * 0.5 - 0.014 * S;
    const frameW = L.baffleInnerW - 0.014 * S;
    const frameH = L.baffleInnerH - 0.014 * S;
    const railT = 0.020 * S;
    const railD = 0.016 * S;

    const topBotRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameW, railT, railD, 0.004 * S, 1, smoothVal));
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railT, frameH - railT * 2 + 0.004 * S, railD, 0.004 * S, 1, smoothVal));
    const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameW - railT * 2 + 0.006 * S, 0.011 * S, 0.012 * S, 0.003 * S, 1, 2.5));
    const centerSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, frameH - railT * 2 + 0.004 * S, 0.018 * S, 0.004 * S, 1, 2.5));

    for (const sy of [-1, 1]) {
      const rail = makeMesh(`sub_grille_rail_${sy > 0 ? 'top' : 'bot'}`, topBotRailGeo, matMetalDark);
      rail.position.set(0, L.cabCenterY + sy * (frameH * 0.5 - railT * 0.5), grilleZ);
      animGroup.add(rail);
    }
    for (const sx of [-1, 1]) {
      const rail = makeMesh(`sub_grille_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matMetalDark);
      rail.position.set(sx * (frameW * 0.5 - railT * 0.5), L.cabCenterY, grilleZ);
      animGroup.add(rail);
    }
    const centerSpine = markNamedPart(makeMesh('sub_grille_spine', centerSpineGeo, matMetalDark));
    centerSpine.position.set(0, L.cabCenterY, grilleZ + 0.003 * S);
    animGroup.add(centerSpine);

    const louverCount = 5;
    for (let li = 0; li < louverCount; li++) {
      const frac = -0.36 + (li / (louverCount - 1)) * 0.72;
      const louver = makeMesh(`sub_grille_louver_${li + 1}`, louverGeo, matMetalDark);
      louver.position.set(0, L.cabCenterY + frac * frameH, grilleZ - 0.002 * S);
      animGroup.add(louver);
    }
    topBotRailGeo.dispose(); sideRailGeo.dispose(); louverGeo.dispose(); centerSpineGeo.dispose();

    const badgePlate = markNamedPart(makeMesh('sub_front_badge', bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.012 * S, 0.003 * S, 1, 2.5)), matMetalBright));
    badgePlate.position.set(0, L.cabCenterY, grilleZ + 0.015 * S);
    animGroup.add(badgePlate);
    mountSurfaceDecal('sub_front_badge_decal', badgePlate, matBadgeDecal, [badgeW * 0.88, badgeH * 0.80], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });
  } else {
    const badgePlate = markNamedPart(makeMesh('sub_front_badge', bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.014 * S, 0.003 * S, 1, 2.5)), matMetalBright));
    badgePlate.position.set(0, L.topY - L.wallBorder * 0.5, L.cabD * 0.5 + 0.004 * S);
    animGroup.add(badgePlate);
    mountSurfaceDecal('sub_front_badge_decal', badgePlate, matBadgeDecal, [badgeW * 0.88, badgeH * 0.80], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });
  }

  // Asymmetric Front Signal / Clip LED Indicator Strip (Lower-Right Front Bezel)
  const ledBezel = makeMesh('sub_front_led_bezel', makeRoundedBox(0.052 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.5), matMetalDark);
  ledBezel.position.set(-L.cabW * 0.36, L.baseLift + L.wallBorder * 0.5, L.cabD * 0.5 + 0.004 * S);
  const ledBar = markNamedPart(makeMesh('sub_front_led_bar', makeRoundedBox(0.030 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.5), matLed, false));
  ledBar.position.set(-L.cabW * 0.365, L.baseLift + L.wallBorder * 0.5, L.cabD * 0.5 + 0.008 * S);
  const pwrDot = makeMesh('sub_front_pwr_dot', new THREE.SphereGeometry(0.005 * S, 8, 6), matStatusGreen, false);
  pwrDot.position.set(-L.cabW * 0.340, L.baseLift + L.wallBorder * 0.5, L.cabD * 0.5 + 0.009 * S);
  animGroup.add(ledBezel, ledBar, pwrDot);

  // 5. 8 Heavy-Duty Touring Steel Corner Protectors + Rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.072 * S, 0.072 * S, 0.014 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`;
        const cx = sx * (L.cabW * 0.5 - 0.026 * S);
        const cy = L.cabCenterY + sy * (L.cabH * 0.5 - 0.026 * S);
        const cz = sz * (L.cabD * 0.5 - 0.026 * S);
        const corner = makeMesh(`sub_corner_${tag}`, cornerGeo, matMetalDark);
        corner.position.set(cx, cy, cz);
        animGroup.add(corner);

        const rivet = makeMesh(`sub_corner_rivet_${tag}`, rivetGeo, matMetalBright);
        rivet.position.set(cx + sx * 0.012 * S, cy + sy * 0.012 * S, cz + sz * 0.036 * S);
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose(); rivetGeo.dispose();

  // 6. Side Recessed Touring Grab Handles (+X / -X)
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const handleCupGeo = makeRecessedPanel(0.032 * S, 0.14 * S, 0.22 * S, 0.020 * S, 0.022 * S, 0.005 * S, {
      upAxis: sgn > 0 ? '+x' : '-x'
    });
    const cup = markNamedPart(makeMesh(`sub_handle_cup_${tag}`, handleCupGeo, matMetalDark));
    cup.position.set(sgn * (L.cabW * 0.5 + 0.002 * S), L.cabCenterY + 0.02 * S, 0);
    animGroup.add(cup);
    handleCupGeo.dispose();

    const barX = sgn * (L.cabW * 0.5 + 0.012 * S);
    makeStrutBetween(
      `sub_handle_bar_${tag}`,
      [barX, L.cabCenterY + 0.02 * S, -0.088 * S],
      [barX, L.cabCenterY + 0.02 * S, 0.088 * S],
      0.011 * S,
      matMetalBright,
      { parent: animGroup, embed: 0.012 * S }
    );
  }

  // 7. Top Deck Detail (M20 Pole-Mount Socket, 4 Stacking Dishes & Skid Rails)
  const poleFlangeGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 1.45, 0],
    [L.rPole * 1.45, 0.010 * S],
    [L.rPole * 0.72, 0.014 * S],
    [L.rPole * 0.52, 0.014 * S],
    [L.rPole * 0.48, 0.002 * S],
    [0, 0.002 * S]
  ], 18);
  const poleMount = markNamedPart(makeMesh('sub_top_pole_mount', poleFlangeGeo, matMetalBright));
  poleMount.position.set(0, L.topY - 0.002 * S, 0);
  animGroup.add(poleMount);
  poleFlangeGeo.dispose();

  const dishGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.056 * S, 0.010 * S],
    [0.042 * S, 0.010 * S],
    [0.036 * S, 0.002 * S],
    [0, 0.002 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const dish = makeMesh(`sub_stack_dish_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'k'}`, dishGeo, matMetalDark);
      dish.position.set(sx * (L.cabW * 0.34), L.topY - 0.002 * S, sz * (L.cabD * 0.31));
      animGroup.add(dish);
    }
  }
  dishGeo.dispose();

  const skidGeo = makeRoundedBox(0.032 * S, 0.012 * S, L.cabD * 0.56, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`sub_top_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matSurround);
    skid.position.set(sx * (L.cabW * 0.20), L.topY + 0.004 * S, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 8. Rear Class-D Amplifier Plate, Heatsink Fins, DSP Screen & I/O Connectors (-Z Back 3/4 Polish)
  const ampW = L.cabW * 0.56;
  const ampH = L.cabH * 0.62;
  const rearZ = -L.cabD * 0.5;
  const ampGeo = makeRecessedPanel(ampW, ampH, 0.028 * S, 0.020 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const ampPlate = markNamedPart(makeMesh('sub_rear_amp_plate', ampGeo, matMetalDark));
  ampPlate.position.set(0, L.cabCenterY, rearZ - 0.004 * S);
  animGroup.add(ampPlate);
  ampGeo.dispose();

  // Extruded Heatsink Fins (Left side of rear amp plate)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, ampH * 0.72, 0.022 * S, 0.002 * S, 1, 2.5));
  for (let fi = 0; fi < 7; fi++) {
    const fx = -ampW * 0.38 + fi * (ampW * 0.056);
    const fin = makeMesh(`sub_rear_heatsink_${fi + 1}`, finGeo, matMetalBright);
    fin.position.set(fx, L.cabCenterY, rearZ - 0.014 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Rear DSP OLED Display Panel + Decal
  const dspW = ampW * 0.36;
  const dspH = ampH * 0.32;
  const dspBezel = markNamedPart(makeMesh('sub_rear_dsp_bezel', makeRoundedBox(dspW, dspH, 0.012 * S, 0.003 * S, 1, 2.5), matSurround));
  dspBezel.position.set(ampW * 0.21, L.cabCenterY + ampH * 0.19, rearZ - 0.012 * S);
  animGroup.add(dspBezel);

  const matDspDecal = makeCanvasDecal('mat_sub_dsp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DSP 80Hz LPF', 24, 56, w - 48);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('OUT: -2.0 dB  OK', 24, 108, w - 48);
    for (let i = 0; i < 12; i++) {
      ctx2d.fillStyle = i < 8 ? '#3FB950' : (i < 10 ? '#FF9E2C' : '#FF3B6B');
      ctx2d.fillRect(24 + i * 36, 136, 26, 26);
    }
  }, {
    width: 512, height: 192, roughness: 0.16, metalness: 0.12, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('sub_rear_dsp_screen', dspBezel, matDspDecal, [dspW * 0.88, dspH * 0.82], {
    face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Rear Rotary Gain Knobs, SpeakON Jacks & Power LEDs
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob, 0.018 * S], [L.rKnob * 0.82, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const speakonGeo = makeLatheProfile([
    [0, 0], [L.rSpeakon, 0], [L.rSpeakon, 0.014 * S], [L.rSpeakon * 0.68, 0.014 * S], [L.rSpeakon * 0.56, 0.004 * S], [0, 0.004 * S]
  ], 12);

  for (let ki = 0; ki < 2; ki++) {
    const kx = ampW * (0.12 + ki * 0.18);
    const knob = makeMesh(`sub_rear_knob_${ki + 1}`, knobGeo, matMetalBright);
    knob.rotation.x = -Math.PI / 2;
    knob.position.set(kx, L.cabCenterY - ampH * 0.05, rearZ - 0.010 * S);
    animGroup.add(knob);

    const jack = makeMesh(`sub_rear_speakon_${ki + 1}`, speakonGeo, matMetalBright);
    jack.rotation.x = -Math.PI / 2;
    jack.position.set(kx, L.cabCenterY - ampH * 0.24, rearZ - 0.010 * S);
    animGroup.add(jack);
  }
  knobGeo.dispose(); speakonGeo.dispose();

  const rearLedPwr = makeMesh('sub_rear_led_pwr', new THREE.SphereGeometry(0.006 * S, 8, 6), matStatusGreen, false);
  rearLedPwr.position.set(ampW * 0.38, L.cabCenterY - ampH * 0.05, rearZ - 0.016 * S);
  const rearLedClip = makeMesh('sub_rear_led_clip', new THREE.SphereGeometry(0.006 * S, 8, 6), matLed, false);
  rearLedClip.position.set(ampW * 0.38, L.cabCenterY - ampH * 0.14, rearZ - 0.016 * S);
  animGroup.add(rearLedPwr, rearLedClip);

  // Rear Protective Touring Bumper Rails
  const rearSkidGeo = makeRoundedBox(0.036 * S, L.cabH * 0.72, 0.024 * S, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const rSkid = makeMesh(`sub_rear_bumper_${sx > 0 ? 'l' : 'r'}`, rearSkidGeo, matSurround);
    rSkid.position.set(sx * (L.cabW * 0.38), L.cabCenterY, rearZ - 0.010 * S);
    animGroup.add(rSkid);
  }
  rearSkidGeo.dispose();

  // 9. Base Hardware: Touring Caster Dolly vs Rubber Isolation Feet
  if (hasCasterDolly) {
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.014 * S, 0.088 * S, 0.003 * S, 1, 2.5));
    const wheelGeo = makeLatheProfile([
      [0, -0.018 * S],
      [L.rCaster * 0.88, -0.018 * S],
      [L.rCaster, -0.012 * S],
      [L.rCaster, 0.012 * S],
      [L.rCaster * 0.88, 0.018 * S],
      [0, 0.018 * S]
    ], 16);
    const hubGeo = new THREE.CylinderGeometry(L.rCaster * 0.44, L.rCaster * 0.44, 0.040 * S, 10);
    const forkGeo = makeRoundedBox(0.010 * S, 0.052 * S, 0.034 * S, 0.002 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'k'}`;
        const cx = sx * (L.cabW * 0.5 - 0.095 * S);
        const cz = sz * (L.cabD * 0.5 - 0.095 * S);

        const plate = makeMesh(`sub_caster_plate_${tag}`, plateGeo, matMetalBright);
        plate.position.set(cx, L.baseLift - 0.004 * S, cz);
        animGroup.add(plate);

        for (const fx of [-1, 1]) {
          const fork = makeMesh(`sub_caster_fork_${tag}_${fx > 0 ? 'a' : 'b'}`, forkGeo, matMetalBright);
          fork.position.set(cx + fx * 0.024 * S, L.rCaster + 0.022 * S, cz);
          animGroup.add(fork);
        }

        const wheel = markNamedPart(makeMesh(`sub_caster_wheel_${tag}`, wheelGeo, matSurround));
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(cx, L.rCaster, cz);
        const hub = makeMesh(`sub_caster_hub_${tag}`, hubGeo, matMetalBright);
        hub.rotation.z = Math.PI / 2;
        hub.position.set(cx, L.rCaster, cz);
        animGroup.add(wheel, hub);
      }
    }
    plateGeo.dispose(); wheelGeo.dispose(); hubGeo.dispose(); forkGeo.dispose();
  } else {
    const footGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.042 * S, L.baseLift + 0.006 * S], [0, L.baseLift + 0.006 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`sub_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'k'}`, footGeo, matSurround);
        foot.position.set(sx * (L.cabW * 0.5 - 0.088 * S), 0, sz * (L.cabD * 0.5 - 0.088 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tabletop_center', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_subwoofer_main',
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