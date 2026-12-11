// Asset: marine_compass_gimbal | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Dual-axis brass marine binnacle compass gimbal with Kelvin corrector spheres & night lamp.
// Rig: rotary_mechanism (ring_outer_pivot [X] -> ring_inner_pivot [Z] -> rotor_pivot [Y]).

export const meta = {
  id: 'marine_compass_gimbal',
  name: 'Marine Compass Gimbal',
  pack: 'steampunk',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'interactive_instrument', 'customizable_colorway'],
  sceneTags: ['compass', 'gimbal', 'marine', 'nautical', 'brass', 'steampunk', 'machinery', 'navigation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Port-side deck conduit fitting on binnacle plinth for power or pneumatic telemetry lines',
    port_b: 'Starboard-side deck conduit fitting on binnacle plinth for power or pneumatic telemetry lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'admiralty_brass',
      options: ['admiralty_brass', 'deep_bronze', 'nautical_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlScale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.18,
      step: 0.05
    },
    hasCorrectorSpheres: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBinnacleLamp: {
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
      label: 'Admiralty Brass Binnacle',
      values: {
        colorway: 'admiralty_brass', accentColor: '', bowlScale: 1.0,
        hasCorrectorSpheres: true, hasBinnacleLamp: true, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Yacht Gimbal',
      values: {
        colorway: 'nautical_chrome', accentColor: '', bowlScale: 0.85,
        hasCorrectorSpheres: false, hasBinnacleLamp: false, nightMode: false, scale: 0.82
      }
    },
    grand_max: {
      label: 'Grand Dreadnought Binnacle',
      values: {
        colorway: 'deep_bronze', accentColor: '', bowlScale: 1.15,
        hasCorrectorSpheres: true, hasBinnacleLamp: true, nightMode: false, scale: 1.22
      }
    },
    night_or_state: {
      label: 'Night Watch Illuminated',
      values: {
        colorway: 'admiralty_brass', accentColor: '#FF9E2C', bowlScale: 1.05,
        hasCorrectorSpheres: true, hasBinnacleLamp: true, nightMode: true, scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Bridge Lantern Pedestal',
      values: {
        colorway: 'nautical_chrome', accentColor: '#00E5FF', bowlScale: 0.95,
        hasCorrectorSpheres: false, hasBinnacleLamp: true, nightMode: false, scale: 1.05
      }
    }
  },
  relatedAssets: [
    'brass_ship_telegraph',
    'nautical_sextant_stand',
    'steampunk_barometer_gauge',
    'helm_wheel_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['admiralty_brass', 'deep_bronze', 'nautical_chrome'], 'admiralty_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlScale = clamp(options.bowlScale, 0.85, 1.18, 1.0);
  const hasCorrectorSpheres = options.hasCorrectorSpheres !== undefined ? Boolean(options.hasCorrectorSpheres) : true;
  const hasBinnacleLamp = options.hasBinnacleLamp !== undefined ? Boolean(options.hasBinnacleLamp) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlScale, hasCorrectorSpheres, hasBinnacleLamp, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    admiralty_brass: {
      wood: '#6E4124', brass: '#D4A24C', bronze: '#4A3828', steel: '#B8C4D0',
      rubber: '#242830', portRed: '#C93B4B', stbdGreen: '#2E8B57',
      dialBg: '#FFF6E5', dialInk: '#222831', glow: '#FF9E2C'
    },
    deep_bronze: {
      wood: '#4B2E1E', brass: '#B68342', bronze: '#322924', steel: '#9AA6B4',
      rubber: '#1E2229', portRed: '#A8323E', stbdGreen: '#266E49',
      dialBg: '#F4E8D0', dialInk: '#1E2228', glow: '#FFB84D'
    },
    nautical_chrome: {
      wood: '#3E4A59', brass: '#C8D3DE', bronze: '#363E4A', steel: '#DCE6F0',
      rubber: '#20252E', portRed: '#D93B4E', stbdGreen: '#2F9E66',
      dialBg: '#F2F7FC', dialInk: '#1A2433', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.admiralty_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBowl = 0.235 * S * bowlScale;
  const rTubeInner = 0.017 * S;
  const rInnerRing = rBowl + 0.044 * S;
  const rTubeOuter = 0.021 * S;
  const rOuterRing = rInnerRing + 0.056 * S;
  const yokeHalfW = rOuterRing + 0.068 * S;
  const rPlinth = yokeHalfW + 0.065 * S;
  const gasketH = 0.024 * S;
  const plinthH = 0.145 * S;
  const plinthTopY = gasketH + plinthH;
  const gimbalY = plinthTopY + 0.345 * S * bowlScale;
  const bowlDepth = 0.175 * S * bowlScale;
  const rDialFlat = rBowl * 0.85;
  const dialDecalDia = rDialFlat * 2 * 0.90;
  const dialTopLocalY = 0.014 * S;
  const needleLocalY = dialTopLocalY + 0.024 * S;
  const domeH = 0.095 * S * bowlScale;

  const L = strictLayout({
    S, bowlScale, rBowl, rTubeInner, rInnerRing, rTubeOuter, rOuterRing,
    yokeHalfW, rPlinth, gasketH, plinthH, plinthTopY, gimbalY,
    bowlDepth, rDialFlat, dialDecalDia, dialTopLocalY, needleLocalY, domeH
  });

  const matWood = makeMat('mat_compass_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_compass_gasket', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBronze = makeMat('mat_compass_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_compass_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRingOuter = makeMat('mat_gimbal_outer', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.57, hdrMetalness: 0.91, aoAxis: 'radial_x'
  });
  const matRingInner = makeMat('mat_gimbal_inner', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matBowl = makeMat('mat_compass_bowl', 'metal_hardware', {
    color: pal.bronze, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_z'
  });
  const matNeedleBrass = makeMat('mat_needle_south', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matNeedleNorth = makeMat('mat_needle_north', 'primary_surface', {
    color: pal.portRed, roughness: 0.30, metalness: 0.08, aoAxis: 'radial_y'
  });
  const matPortSphere = makeMat('mat_corrector_port', 'primary_surface', {
    color: pal.portRed, roughness: 0.34, metalness: 0.14
  });
  const matStbdSphere = makeMat('mat_corrector_stbd', 'cloth_accent', {
    color: pal.stbdGreen, roughness: 0.34, metalness: 0.14
  });
  const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_binnacle_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_compass_rose_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: pal.dialBg, primaryColor: pal.dialInk, accentColor: glowHex
    });
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.strokeStyle = pal.dialInk;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let deg = 0; deg < 360; deg += 10) {
      const a = (deg * Math.PI) / 180;
      const major = deg % 30 === 0;
      const r0 = major ? rOuter * 0.84 : rOuter * 0.90;
      ctx2d.lineWidth = major ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter);
      ctx2d.stroke();
    }
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = pal.portRed;
    ctx2d.fillText('N', cx, cy - rOuter * 0.68, 60);
    ctx2d.fillStyle = pal.dialInk;
    ctx2d.fillText('S', cx, cy + rOuter * 0.68, 60);
    ctx2d.fillText('E', cx + rOuter * 0.68, cy, 60);
    ctx2d.fillText('W', cx - rOuter * 0.68, cy, 60);
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.32, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.68,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_binnacle_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 30px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MK-IV GIMBAL', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = '20px monospace';
    ctx2d.fillText('ADMIRALTY STD', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.admiralty_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_compass_wood) matByName.mat_compass_wood.color.set(p.wood);
    if (matByName.mat_compass_gasket) matByName.mat_compass_gasket.color.set(p.rubber);
    if (matByName.mat_compass_bronze) matByName.mat_compass_bronze.color.set(p.bronze);
    if (matByName.mat_compass_brass) matByName.mat_compass_brass.color.set(p.brass);
    if (matByName.mat_gimbal_outer) matByName.mat_gimbal_outer.color.set(p.brass);
    if (matByName.mat_gimbal_inner) matByName.mat_gimbal_inner.color.set(p.brass);
    if (matByName.mat_compass_bowl) matByName.mat_compass_bowl.color.set(p.bronze);
    if (matByName.mat_needle_south) matByName.mat_needle_south.color.set(p.steel);
    if (matByName.mat_needle_north) matByName.mat_needle_north.color.set(p.portRed);
    if (matByName.mat_corrector_port) matByName.mat_corrector_port.color.set(p.portRed);
    if (matByName.mat_corrector_stbd) matByName.mat_corrector_stbd.color.set(p.stbdGreen);
    if (matByName.mat_binnacle_glow) {
      matByName.mat_binnacle_glow.color.set(gHex);
      setDayEmissive(matByName.mat_binnacle_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_binnacle_glow, gHex, 1.48);
    }
    if (matByName.mat_compass_rose_decal) {
      setDayEmissive(matByName.mat_compass_rose_decal, gHex, 0.06);
      setNightEmissive(matByName.mat_compass_rose_decal, gHex, 0.68);
    }
  });

  // 1. Stepped Binnacle Plinth, Gasket, Deck Bolts & Conduit Ports
  const gasketGeo = makeLatheProfile([
    [0, 0], [L.rPlinth * 1.03, 0], [L.rPlinth * 1.03, L.gasketH * 0.72],
    [L.rPlinth * 0.99, L.gasketH], [0, L.gasketH]
  ], 24);
  const gasketMesh = markNamedPart(makeMesh('binnacle_deck_gasket', gasketGeo, matRubber));
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, L.gasketH - 0.008 * S],
    [L.rPlinth * 0.98, L.gasketH - 0.008 * S],
    [L.rPlinth * 0.98, L.gasketH + L.plinthH * 0.28],
    [L.rPlinth * 0.90, L.gasketH + L.plinthH * 0.42],
    [L.rPlinth * 0.88, L.gasketH + L.plinthH * 0.78],
    [L.rPlinth * 0.80, L.plinthTopY],
    [0, L.plinthTopY]
  ], 24);
  const plinthMesh = markNamedPart(makeMesh('binnacle_mahogany_plinth', plinthGeo, matWood));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.012 * S],
    [L.rPlinth * 0.78, L.plinthTopY - 0.012 * S],
    [L.rPlinth * 0.78, L.plinthTopY + 0.022 * S],
    [L.rPlinth * 0.72, L.plinthTopY + 0.036 * S],
    [0, L.plinthTopY + 0.036 * S]
  ], 24);
  const collarMesh = markNamedPart(makeMesh('binnacle_brass_collar', collarGeo, matBrass));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
  ], 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3 + Math.PI / 6;
    const bolt = makeMesh(`binnacle_deck_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * L.rPlinth * 0.91, L.gasketH + L.plinthH * 0.25, Math.sin(ang) * L.rPlinth * 0.91);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.020 * S],
    [0.040 * S, 0.020 * S], [0.040 * S, 0.072 * S], [0, 0.072 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`binnacle_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBronze);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.rPlinth * 0.87), L.gasketH + L.plinthH * 0.56, 0);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // Front & rear brass identification plaques (4-view detail)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.072 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const frontPlaque = markNamedPart(makeMesh('binnacle_front_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.gasketH + L.plinthH * 0.58, L.rPlinth * 0.87);
  animGroup.add(frontPlaque);
  mountSurfaceDecal('binnacle_front_plate_decal', frontPlaque, matPlaqueDecal, [0.155 * S, 0.058 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const rearPlaque = makeMesh('binnacle_rear_plaque', plaqueGeo, matBronze);
  rearPlaque.position.set(0, L.gasketH + L.plinthH * 0.58, -L.rPlinth * 0.87);
  animGroup.add(rearPlaque);
  mountSurfaceDecal('binnacle_rear_plate_decal', rearPlaque, matPlaqueDecal, [0.155 * S, 0.058 * S], {
    face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
  });
  plaqueGeo.dispose();

  // 2. Twin Sculpted Yoke Stanchions & Trunnion Bearing Housings
  const stanchionH = L.gimbalY - L.plinthTopY;
  const footBossGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.022 * S], [0.048 * S, 0.048 * S], [0, 0.048 * S]
  ], 14);
  const bearingGeo = makeLatheProfile([
    [0, -0.036 * S], [0.042 * S, -0.036 * S], [0.048 * S, -0.022 * S],
    [0.048 * S, 0.022 * S], [0.042 * S, 0.036 * S], [0, 0.036 * S]
  ], 16);
  bearingGeo.rotateZ(Math.PI * 0.5);
  const capNutGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.018 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const baseFoot = makeMesh(`yoke_foot_${tag}`, footBossGeo, matBronze);
    baseFoot.position.set(sgn * (L.yokeHalfW - 0.035 * S), L.plinthTopY - 0.008 * S, 0);
    animGroup.add(baseFoot);

    makeStrutBetween(
      `yoke_stanchion_lower_${tag}`,
      [sgn * (L.yokeHalfW - 0.035 * S), L.plinthTopY + 0.02 * S, 0],
      [sgn * L.yokeHalfW, L.plinthTopY + stanchionH * 0.56, 0],
      [0.034 * S, 0.026 * S], matBronze,
      { embed: 0.016 * S, radialSeg: 12, parent: animGroup }
    );
    makeStrutBetween(
      `yoke_stanchion_upper_${tag}`,
      [sgn * L.yokeHalfW, L.plinthTopY + stanchionH * 0.54, 0],
      [sgn * L.yokeHalfW, L.gimbalY, 0],
      [0.026 * S, 0.028 * S], matBrass,
      { embed: 0.016 * S, radialSeg: 12, parent: animGroup }
    );

    const bearing = markNamedPart(makeMesh(`yoke_trunnion_bearing_${tag}`, bearingGeo, matBrass));
    bearing.position.set(sgn * L.yokeHalfW, L.gimbalY, 0);
    animGroup.add(bearing);

    const cap = makeMesh(`yoke_trunnion_cap_${tag}`, capNutGeo, matBronze);
    cap.rotation.z = -sgn * Math.PI * 0.5;
    cap.position.set(sgn * (L.yokeHalfW + 0.030 * S), L.gimbalY, 0);
    animGroup.add(cap);

    // Optional Kelvin Quadrantal Corrector Spheres mounted on outer stanchion brackets
    if (hasCorrectorSpheres) {
      const armOutX = sgn * (L.yokeHalfW + 0.135 * S);
      const sphereY = L.gimbalY - 0.04 * S;
      makeStrutBetween(
        `corrector_arm_${tag}`,
        [sgn * L.yokeHalfW, L.gimbalY - 0.095 * S, 0],
        [armOutX, sphereY - 0.065 * S, 0],
        [0.016 * S, 0.013 * S], matBronze,
        { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
      );
      makeStrutBetween(
        `corrector_stem_${tag}`,
        [armOutX, sphereY - 0.070 * S, 0],
        [armOutX, sphereY - 0.015 * S, 0],
        [0.014 * S, 0.012 * S], matBrass,
        { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
      );
      const sphereGeo = new THREE.SphereGeometry(0.068 * S, 16, 12);
      const sphere = markNamedPart(makeMesh(
        `corrector_sphere_${tag}`, sphereGeo, sgn > 0 ? matPortSphere : matStbdSphere
      ));
      sphere.position.set(armOutX, sphereY + 0.035 * S, 0);
      animGroup.add(sphere);
      sphereGeo.dispose();

      const bandGeo = new THREE.TorusGeometry(0.069 * S, 0.007 * S, 8, 20);
      bandGeo.rotateX(Math.PI * 0.5);
      const band = makeMesh(`corrector_band_${tag}`, bandGeo, matBrass);
      band.position.set(armOutX, sphereY + 0.035 * S, 0);
      animGroup.add(band);
      bandGeo.dispose();
    }
  }
  footBossGeo.dispose();
  bearingGeo.dispose();
  capNutGeo.dispose();

  // Optional Rear Binnacle Night-Watch Lantern (strictly outside gimbal sweep envelope)
  if (hasBinnacleLamp) {
    const lampZ = -(L.rOuterRing + 0.135 * S);
    const lampBaseY = L.plinthTopY + 0.02 * S;
    const lampHeadY = L.gimbalY + 0.075 * S;
    makeStrutBetween(
      'binnacle_lamp_post',
      [0, lampBaseY, lampZ + 0.03 * S],
      [0, lampHeadY - 0.05 * S, lampZ],
      [0.020 * S, 0.016 * S], matBronze,
      { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
    const lampBodyGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.062 * S, 0.025 * S], [0.058 * S, 0.105 * S],
      [0.070 * S, 0.125 * S], [0.044 * S, 0.155 * S], [0.032 * S, 0.185 * S], [0, 0.185 * S]
    ], 16);
    const lampBody = markNamedPart(makeMesh('binnacle_lamp_housing', lampBodyGeo, matBrass));
    lampBody.position.set(0, lampHeadY - 0.065 * S, lampZ);
    animGroup.add(lampBody);
    lampBodyGeo.dispose();

    const lampLensGeo = new THREE.SphereGeometry(0.038 * S, 12, 10);
    const lampLens = markNamedPart(makeMesh('binnacle_lamp_emitter', lampLensGeo, matGlow, false));
    lampLens.position.set(0, lampHeadY, lampZ + 0.046 * S);
    animGroup.add(lampLens);
    lampLensGeo.dispose();

    const lampHoodGeo = new THREE.TorusGeometry(0.042 * S, 0.008 * S, 8, 16);
    const lampHood = makeMesh('binnacle_lamp_bezel', lampHoodGeo, matBronze);
    lampHood.position.set(0, lampHeadY, lampZ + 0.052 * S);
    animGroup.add(lampHood);
    lampHoodGeo.dispose();
  }

  // 3. Outer Gimbal Ring (Pitch around X)
  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.gimbalY, 0], {
    role: 'gimbal_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] }
  }));
  const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset');

  const outerRingGeo = new THREE.TorusGeometry(L.rOuterRing, L.rTubeOuter, 12, 36);
  outerRingGeo.rotateX(Math.PI * 0.5);
  const outerRingMesh = markNamedPart(makeMesh('gimbal_outer_ring', outerRingGeo, matRingOuter));
  ringOuterOffset.add(outerRingMesh);
  outerRingGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `outer_trunnion_pin_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.rOuterRing - 0.008 * S), 0, 0],
      [sgn * (L.yokeHalfW + 0.012 * S), 0, 0],
      [0.014 * S, 0.014 * S], matRingOuter,
      { embed: 0.010 * S, radialSeg: 10, parent: ringOuterOffset }
    );
    const innerBossGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.030 * S, 12);
    innerBossGeo.rotateX(Math.PI * 0.5);
    const innerBoss = makeMesh(`outer_z_boss_${sgn > 0 ? 'f' : 'b'}`, innerBossGeo, matRingOuter);
    innerBoss.position.set(0, 0, sgn * L.rOuterRing);
    ringOuterOffset.add(innerBoss);
    innerBossGeo.dispose();
  }

  // 4. Inner Gimbal Ring & Weighted Compass Bowl (Roll around Z)
  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterOffset, [0, 0, 0], {
    role: 'gimbal_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-35, 35] }
  }));
  const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset');

  const innerRingGeo = new THREE.TorusGeometry(L.rInnerRing, L.rTubeInner, 12, 32);
  innerRingGeo.rotateX(Math.PI * 0.5);
  const innerRingMesh = markNamedPart(makeMesh('gimbal_inner_ring', innerRingGeo, matRingInner));
  ringInnerOffset.add(innerRingMesh);
  innerRingGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `inner_z_trunnion_${sgn > 0 ? 'f' : 'b'}`,
      [0, 0, sgn * (L.rInnerRing - 0.008 * S)],
      [0, 0, sgn * (L.rOuterRing + 0.008 * S)],
      [0.012 * S, 0.012 * S], matRingInner,
      { embed: 0.008 * S, radialSeg: 10, parent: ringInnerOffset }
    );
    makeStrutBetween(
      `bowl_x_trunnion_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.rBowl - 0.012 * S), 0, 0],
      [sgn * (L.rInnerRing + 0.006 * S), 0, 0],
      [0.011 * S, 0.011 * S], matRingInner,
      { embed: 0.008 * S, radialSeg: 10, parent: ringInnerOffset }
    );
  }

  // Weighted Bronze Compass Bowl + Bottom Lead Ballast Keel
  const bowlGeo = makeLatheProfile([
    [0, -L.bowlDepth - 0.042 * S],
    [L.rBowl * 0.34, -L.bowlDepth - 0.042 * S],
    [L.rBowl * 0.42, -L.bowlDepth - 0.010 * S],
    [L.rBowl * 0.68, -L.bowlDepth * 0.88],
    [L.rBowl * 0.92, -L.bowlDepth * 0.48],
    [L.rBowl, -0.015 * S],
    [L.rBowl * 1.04, 0.022 * S],
    [L.rBowl * 0.94, 0.030 * S],
    [L.rBowl * 0.88, L.dialTopLocalY],
    [0, L.dialTopLocalY]
  ], 28);
  const bowlMesh = markNamedPart(makeMesh('compass_bronze_bowl', bowlGeo, matBowl));
  ringInnerOffset.add(bowlMesh);
  bowlGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rBowl * 0.98, 0.018 * S, 10, 32);
  bezelGeo.rotateX(Math.PI * 0.5);
  const bezelMesh = markNamedPart(makeMesh('compass_brass_bezel', bezelGeo, matRingInner));
  bezelMesh.position.set(0, 0.028 * S, 0);
  ringInnerOffset.add(bezelMesh);
  bezelGeo.dispose();

  // Lubber-line brass index pointer at +Z rim + glowing alignment jewel
  const lubberGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.042 * S, 0.005 * S, 1, 2.8));
  const lubberIndex = makeMesh('compass_lubber_index', lubberGeo, matRingInner);
  lubberIndex.position.set(0, 0.036 * S, L.rBowl * 0.96);
  ringInnerOffset.add(lubberIndex);
  lubberGeo.dispose();

  const lubberJewel = makeMesh('compass_lubber_jewel', new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
  lubberJewel.position.set(0, 0.048 * S, L.rBowl * 0.98);
  ringInnerOffset.add(lubberJewel);

  // Flat Dial Plate + 512px Circular Compass Rose Decal
  const dialDiscGeo = makeLatheProfile([
    [0, L.dialTopLocalY - 0.010 * S],
    [L.rDialFlat, L.dialTopLocalY - 0.010 * S],
    [L.rDialFlat, L.dialTopLocalY],
    [0, L.dialTopLocalY]
  ], 24);
  const dialDisc = markNamedPart(makeMesh('compass_dial_plate', dialDiscGeo, matRingInner));
  ringInnerOffset.add(dialDisc);
  dialDiscGeo.dispose();

  mountSurfaceDecal('compass_rose_dial', dialDisc, matDialDecal, [L.dialDecalDia, L.dialDecalDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: ringInnerOffset
  });

  // 5. Magnetic Compass Needle Rotor (Continuous Yaw around Y)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', ringInnerOffset, [0, L.needleLocalY, 0], {
    role: 'compass_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const needleLen = L.rDialFlat * 0.84;
  const needleW = 0.028 * S * bowlScale;
  const needleNorthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [needleW, 0.018 * S], [0, needleLen], [-needleW, 0.018 * S]],
    0.010 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }
  ));
  rotorPivot.add(markNamedPart(makeMesh('compass_needle_north', needleNorthGeo, matNeedleNorth)));
  needleNorthGeo.dispose();

  const needleSouthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [needleW * 0.85, -0.018 * S], [0, -needleLen * 0.92], [-needleW * 0.85, -0.018 * S]],
    0.010 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }
  ));
  rotorPivot.add(markNamedPart(makeMesh('compass_needle_south', needleSouthGeo, matNeedleBrass)));
  needleSouthGeo.dispose();

  const pinCapGeo = makeLatheProfile([
    [0, -0.018 * S], [0.022 * S, -0.018 * S], [0.024 * S, 0.008 * S],
    [0.016 * S, 0.022 * S], [0, 0.026 * S]
  ], 14);
  rotorPivot.add(makeMesh('compass_needle_cap', pinCapGeo, matNeedleBrass));
  pinCapGeo.dispose();

  const capJewel = makeMesh(
    'compass_needle_jewel',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0))),
    matGlow,
    false
  );
  capJewel.position.set(0, 0.026 * S, 0);
  rotorPivot.add(capJewel);

  // Domed Crystal Glass Cover (closed FrontSide, depthWrite: false)
  const domeGeo = new THREE.SphereGeometry(L.rBowl * 0.94, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.44);
  domeGeo.scale(1, L.domeH / (L.rBowl * 0.94), 1);
  const domeMesh = markNamedPart(makeMesh('compass_crystal_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, 0.022 * S, 0);
  ringInnerOffset.add(domeMesh);
  domeGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('port_a', animGroup, [-(L.rPlinth * 0.87 + 0.072 * S), L.gasketH + L.plinthH * 0.56, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rPlinth * 0.87 + 0.072 * S, L.gasketH + L.plinthH * 0.56, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addAutoCollider(animGroup, {
    name: 'col_marine_compass_gimbal',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}