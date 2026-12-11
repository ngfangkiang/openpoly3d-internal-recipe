// Asset: gimbaled_ship_compass | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Nested 2-axis brass gimbal binnacle with spinning magnetic compass rose, Kelvin spheres, and side lantern

export const meta = {
  id: 'gimbaled_ship_compass',
  name: 'Gimbaled Ship Compass',
  pack: 'steampunk',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'nautical_instrument', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['compass', 'gimbal', 'ship', 'nautical', 'binnacle', 'steampunk', 'brass', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Port-side lower brass conduit coupling for speaking-tube or deck wiring',
    port_b: 'Starboard-side lower brass conduit coupling for speaking-tube or deck wiring'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'admiralty_brass',
      options: ['admiralty_brass', 'weathered_bronze', 'royal_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.85,
      min: 0.55,
      max: 1.15,
      step: 0.05
    },
    hasBinnacleLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasKelvinBalls: {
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
      label: 'Quarterdeck Brass Binnacle',
      values: { colorway: 'admiralty_brass', accentColor: '', pedestalHeight: 0.85, hasBinnacleLamp: true, hasKelvinBalls: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Tabletop Cabin Compass',
      values: { colorway: 'weathered_bronze', accentColor: '', pedestalHeight: 0.55, hasBinnacleLamp: false, hasKelvinBalls: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Admiral Flagship Binnacle',
      values: { colorway: 'royal_ivory', accentColor: '', pedestalHeight: 1.15, hasBinnacleLamp: true, hasKelvinBalls: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Watch Illuminated',
      values: { colorway: 'admiralty_brass', accentColor: '#FF9E2C', pedestalHeight: 0.90, hasBinnacleLamp: true, hasKelvinBalls: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Storm Deck Stripped',
      values: { colorway: 'weathered_bronze', accentColor: '#00E5FF', pedestalHeight: 0.75, hasBinnacleLamp: true, hasKelvinBalls: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'brass_ship_telegraph',
    'wooden_helm_wheel',
    'nautical_sextant_stand',
    'deck_oil_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['admiralty_brass', 'weathered_bronze', 'royal_ivory'], 'admiralty_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.55, 1.15, 0.85);
  const hasBinnacleLamp = options.hasBinnacleLamp !== undefined ? Boolean(options.hasBinnacleLamp) : true;
  const hasKelvinBalls = options.hasKelvinBalls !== undefined ? Boolean(options.hasKelvinBalls) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasBinnacleLamp, hasKelvinBalls, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    admiralty_brass:  { wood: '#6E3B22', brass: '#D4A24C', iron: '#343B44', base: '#262B33', dialBg: '#F6EBD4', dialInk: '#221C16', north: '#C93B4B', south: '#3A4A5E', glow: '#FF9E2C' },
    weathered_bronze: { wood: '#4D3324', brass: '#A67C46', iron: '#2C333B', base: '#1E232A', dialBg: '#E6D9BE', dialInk: '#1F1B17', north: '#B8423A', south: '#33404F', glow: '#00E5FF' },
    royal_ivory:      { wood: '#8B5A34', brass: '#E2B857', iron: '#3E4652', base: '#2B303A', dialBg: '#FFF8EA', dialInk: '#1A2433', north: '#D63848', south: '#2F5588', glow: '#FFB84D' }
  };
  const pal = PALETTES[colorway] || PALETTES.admiralty_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.11 * S;
  const rPlinthBot = 0.275 * S;
  const rPlinthTop = 0.215 * S;
  const colTopY = pedestalHeight * S;
  const rColBot = 0.145 * S;
  const rColWaist = 0.102 * S;
  const rColTop = 0.142 * S;
  const gimbalY = colTopY + 0.265 * S;
  const rBowl = 0.165 * S;
  const rDial = rBowl * 0.85;
  const rOuterRingIn = rBowl + 0.022 * S;
  const outerRingThick = 0.020 * S;
  const rOuterRingMid = rOuterRingIn + outerRingThick * 0.5;
  const rOuterRingOut = rOuterRingIn + outerRingThick;
  const yokeHalfW = rOuterRingOut + 0.026 * S;
  const rKelvin = 0.076 * S;
  const kelvinArmX = yokeHalfW + 0.105 * S;
  const kelvinY = colTopY - 0.055 * S;
  const needleY = 0.015 * S;

  const L = strictLayout({
    S, plinthH, rPlinthBot, rPlinthTop, colTopY, rColBot, rColWaist, rColTop,
    gimbalY, rBowl, rDial, rOuterRingIn, outerRingThick, rOuterRingMid, rOuterRingOut,
    yokeHalfW, rKelvin, kelvinArmX, kelvinY, needleY
  });

  const matWood = makeMat('mat_compass_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_compass_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrassRadial = makeMat('mat_compass_brass_radial', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matIron = makeMat('mat_compass_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
  });
  const matDeckBase = makeMat('mat_compass_base', 'stone_mineral', {
    color: pal.base, roughness: 0.86, metalness: 0.04
  });
  const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
    color: '#D8F0FA', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matNeedleNorth = makeMat('mat_needle_north', 'primary_surface', {
    color: pal.north, roughness: 0.26, metalness: 0.32, hdrMetalness: 0.55, aoAxis: 'radial_y'
  });
  const matNeedleSouth = makeMat('mat_needle_south', 'secondary_trim', {
    color: pal.south, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.78, aoAxis: 'radial_y'
  });
  const matPortRed = makeMat('mat_kelvin_port', 'cloth_accent', {
    color: '#B8343B', roughness: 0.22, metalness: 0.18, hdrClearcoat: 0.7
  });
  const matStbdGreen = makeMat('mat_kelvin_stbd', 'cloth_accent', {
    color: '#2B7A4B', roughness: 0.22, metalness: 0.18, hdrClearcoat: 0.7
  });
  const matGlow = makeMat('mat_compass_lamp_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_compass_rose_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;
    ctx2d.fillStyle = pal.dialBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: pal.dialBg,
      primaryColor: pal.dialInk,
      accentColor: pal.brass,
      transparentBg: true
    });

    ctx2d.strokeStyle = pal.dialInk;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let deg = 0; deg < 360; deg += 10) {
      const a = (deg * Math.PI) / 180;
      const major = deg % 30 === 0;
      const r0 = rad * (major ? 0.80 : 0.86);
      const r1 = rad * 0.94;
      ctx2d.lineWidth = major ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = pal.north;
    ctx2d.fillText('N', cx, cy - rad * 0.65, 52);
    ctx2d.fillStyle = pal.dialInk;
    ctx2d.fillText('S', cx, cy + rad * 0.65, 52);
    ctx2d.fillText('E', cx + rad * 0.65, cy, 52);
    ctx2d.fillText('W', cx - rad * 0.65, cy, 52);
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.42, metalness: 0.06,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_compass_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D388';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ADMIRALTY MK-IV', w * 0.5, h * 0.36, w - 36);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('GYRO-GIMBAL COMPASS', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.42 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.admiralty_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_compass_wood) matByName.mat_compass_wood.color.set(p.wood);
    if (matByName.mat_compass_brass) matByName.mat_compass_brass.color.set(p.brass);
    if (matByName.mat_compass_brass_radial) matByName.mat_compass_brass_radial.color.set(p.brass);
    if (matByName.mat_compass_iron) matByName.mat_compass_iron.color.set(p.iron);
    if (matByName.mat_compass_base) matByName.mat_compass_base.color.set(p.base);
    if (matByName.mat_needle_north) matByName.mat_needle_north.color.set(p.north);
    if (matByName.mat_needle_south) matByName.mat_needle_south.color.set(p.south);
    if (matByName.mat_compass_lamp_core) {
      matByName.mat_compass_lamp_core.color.set(g);
      setDayEmissive(matByName.mat_compass_lamp_core, g, 0.22);
      setNightEmissive(matByName.mat_compass_lamp_core, g, 1.65);
    }
    if (matByName.mat_compass_rose_decal) {
      setDayEmissive(matByName.mat_compass_rose_decal, g, 0.06);
      setNightEmissive(matByName.mat_compass_rose_decal, g, 0.85);
    }
  });

  // --- Primary Structure: Tiered Deck Plinth & Turned Binnacle Pedestal ---
  const plinthGeo = makeLatheProfile([
    [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot, 0.036 * S],
    [L.rPlinthBot * 0.90, 0.052 * S], [L.rPlinthTop, 0.064 * S],
    [L.rPlinthTop, L.plinthH - 0.014 * S], [L.rPlinthTop * 0.86, L.plinthH], [0, L.plinthH]
  ], 18);
  const plinthMesh = markNamedPart(makeMesh('binnacle_deck_plinth', plinthGeo, matDeckBase));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = makeLatheProfile([
    [L.rPlinthTop * 0.82, L.plinthH - 0.016 * S], [L.rPlinthTop + 0.008 * S, L.plinthH - 0.016 * S],
    [L.rPlinthTop + 0.012 * S, L.plinthH + 0.004 * S], [L.rPlinthTop * 0.84, L.plinthH + 0.014 * S],
    [0, L.plinthH + 0.014 * S]
  ], 18);
  animGroup.add(makeMesh('binnacle_plinth_collar', plinthTrimGeo, matBrass));
  plinthTrimGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]], 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`plinth_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(a) * (L.rPlinthBot * 0.88), 0.034 * S, Math.sin(a) * (L.rPlinthBot * 0.88));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const colSpan = L.colTopY - (L.plinthH - 0.01 * S);
  const colY0 = L.plinthH - 0.01 * S;
  const colGeo = makeLatheProfile([
    [0, colY0],
    [L.rColBot, colY0],
    [L.rColBot * 0.96, colY0 + colSpan * 0.16],
    [L.rColWaist, colY0 + colSpan * 0.52],
    [L.rColWaist * 1.08, colY0 + colSpan * 0.78],
    [L.rColTop, L.colTopY - 0.022 * S],
    [L.rColTop * 1.06, L.colTopY],
    [0, L.colTopY]
  ], 20);
  const colMesh = markNamedPart(makeMesh('binnacle_pedestal_column', colGeo, matWood));
  animGroup.add(colMesh);
  colGeo.dispose();

  const waistRingGeo = new THREE.TorusGeometry(L.rColWaist + 0.010 * S, 0.014 * S, 8, 20);
  waistRingGeo.rotateX(Math.PI * 0.5);
  const waistRing = makeMesh('pedestal_waist_band', waistRingGeo, matBrass);
  waistRing.position.set(0, colY0 + colSpan * 0.52, 0);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  const crownPlateGeo = makeLatheProfile([
    [0, L.colTopY - 0.016 * S], [L.rColTop * 1.16, L.colTopY - 0.016 * S],
    [L.rColTop * 1.18, L.colTopY + 0.016 * S], [L.rColTop * 0.94, L.colTopY + 0.032 * S],
    [0, L.colTopY + 0.032 * S]
  ], 20);
  const crownPlate = markNamedPart(makeMesh('binnacle_crown_plate', crownPlateGeo, matBrass));
  animGroup.add(crownPlate);
  crownPlateGeo.dispose();

  // Front Brass Builder's Plaque + Rear Clinometer Heel Arc (4-View Detail)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.072 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('binnacle_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, colY0 + colSpan * 0.34, L.rColBot * 0.86);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('binnacle_plaque_label', plaqueMesh, matPlaqueDecal, [0.125 * S, 0.056 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const clinoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.056 * S, 0.022 * S, 0.008 * S, 1, 2.5));
  const clinoMesh = makeMesh('binnacle_rear_clinometer', clinoGeo, matIron);
  clinoMesh.position.set(0, colY0 + colSpan * 0.34, -L.rColBot * 0.84);
  animGroup.add(clinoMesh);
  clinoGeo.dispose();

  const clinoNeedle = makeMesh('binnacle_clino_pointer', makeRoundedBox(0.012 * S, 0.038 * S, 0.008 * S, 0.003 * S, 1, 2.4), matBrass);
  clinoNeedle.position.set(0, colY0 + colSpan * 0.34, -L.rColBot * 0.84 - 0.014 * S);
  animGroup.add(clinoNeedle);

  // Deck Conduit Couplings (Port A / Port B)
  const portGeo = makeLatheProfile([
    [0.016 * S, 0], [0.036 * S, 0], [0.036 * S, 0.018 * S],
    [0.026 * S, 0.018 * S], [0.026 * S, 0.058 * S], [0.016 * S, 0.058 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const portMesh = makeMesh(`deck_conduit_port_${sgn < 0 ? 'a' : 'b'}`, portGeo, matIron);
    portMesh.rotation.z = -sgn * Math.PI * 0.5;
    portMesh.position.set(sgn * (L.rPlinthTop * 0.92), 0.058 * S, -0.095 * S);
    animGroup.add(portMesh);
  }
  portGeo.dispose();

  // --- Secondary Structure: Twin Curved Brass Yoke Arms & Outer Trunnion Bearings ---
  const bossGeo = makeLatheProfile([
    [0, -0.024 * S], [0.034 * S, -0.024 * S], [0.034 * S, 0.020 * S],
    [0.024 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const armPts = [
      [sgn * (L.rColTop * 0.72), L.colTopY + 0.005 * S, 0],
      [sgn * (L.yokeHalfW * 0.74), L.colTopY + 0.052 * S, 0],
      [sgn * (L.yokeHalfW + 0.014 * S), L.colTopY + 0.145 * S, 0],
      [sgn * (L.yokeHalfW + 0.016 * S), L.gimbalY, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.024 * S, 0.022 * S, 0.019 * S, 0.018 * S], 14, 10, {
      profile: 'rect', aspect: 1.35, squareness: 0.65, normalHint: [0, 0, 1]
    });
    const armMesh = markNamedPart(makeMesh(`yoke_arm_${sgn > 0 ? 'l' : 'r'}`, armGeo, matBrass));
    animGroup.add(armMesh);
    armGeo.dispose();

    const boss = makeMesh(`yoke_trunnion_boss_${sgn > 0 ? 'l' : 'r'}`, bossGeo, matIron);
    boss.rotation.z = -sgn * Math.PI * 0.5;
    boss.position.set(sgn * (L.yokeHalfW + 0.022 * S), L.gimbalY, 0);
    animGroup.add(boss);

    makeStrutBetween(
      `outer_trunnion_pin_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.yokeHalfW + 0.036 * S), L.gimbalY, 0],
      [sgn * (L.rOuterRingMid - 0.006 * S), L.gimbalY, 0],
      0.011 * S, matBrass, { embed: 0.004 * S, radialSeg: 10, parent: animGroup }
    );
  }
  bossGeo.dispose();

  // --- Nested 2-Axis Gimbal Rig: ring_outer_pivot (X Pitch) -> ring_inner_pivot (Z Roll) -> rotor_pivot (Y Yaw) ---
  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.gimbalY, 0], {
    role: 'gimbal_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-32, 32] },
    idleMotion: { swayAmpDeg: 5, swayHz: 0.35 }
  }));

  const outerRingGeo = new THREE.TorusGeometry(L.rOuterRingMid, L.outerRingThick * 0.52, 10, 32);
  outerRingGeo.rotateX(Math.PI * 0.5);
  const outerRingMesh = markNamedPart(makeMesh('gimbal_outer_ring', outerRingGeo, matBrass));
  ringOuterPivot.add(outerRingMesh);
  outerRingGeo.dispose();

  // Inner Trunnions along Z connecting Outer Ring to Inner Bowl
  const zBossGeo = makeLatheProfile([[0, -0.014 * S], [0.020 * S, -0.014 * S], [0.020 * S, 0.014 * S], [0, 0.014 * S]], 10);
  for (const sz of [-1, 1]) {
    const zBoss = makeMesh(`inner_trunnion_collar_${sz > 0 ? 'f' : 'b'}`, zBossGeo, matIron);
    zBoss.rotation.x = Math.PI * 0.5;
    zBoss.position.set(0, 0, sz * L.rOuterRingMid);
    ringOuterPivot.add(zBoss);

    makeStrutBetween(
      `inner_trunnion_pin_${sz > 0 ? 'f' : 'b'}`,
      [0, 0, sz * (L.rOuterRingOut + 0.008 * S)],
      [0, 0, sz * (L.rBowl - 0.012 * S)],
      0.009 * S, matBrass, { embed: 0.004 * S, radialSeg: 10, parent: ringOuterPivot }
    );
  }
  zBossGeo.dispose();

  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
    role: 'gimbal_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-32, 32] },
    idleMotion: { swayAmpDeg: 4, swayHz: 0.42 }
  }));

  // Hemispherical Brass Compass Kettle Bowl + Weighted Counterweight Plumb Bulb
  const bowlGeo = makeLatheProfile([
    [0, -0.188 * S],
    [0.044 * S, -0.184 * S],
    [0.052 * S, -0.152 * S],
    [0.042 * S, -0.132 * S],
    [0.105 * S, -0.118 * S],
    [0.152 * S, -0.068 * S],
    [L.rBowl, -0.012 * S],
    [L.rBowl, 0.024 * S],
    [L.rBowl + 0.012 * S, 0.028 * S],
    [L.rBowl + 0.012 * S, 0.042 * S],
    [L.rDial, 0.042 * S],
    [L.rDial, 0.006 * S],
    [0, 0.006 * S]
  ], 28);
  const bowlMesh = markNamedPart(makeMesh('compass_kettle_bowl', bowlGeo, matBrass));
  ringInnerPivot.add(bowlMesh);
  bowlGeo.dispose();

  const weightCapGeo = makeLatheProfile([
    [0, -0.194 * S], [0.036 * S, -0.190 * S], [0.056 * S, -0.165 * S], [0.044 * S, -0.140 * S], [0, -0.140 * S]
  ], 16);
  ringInnerPivot.add(makeMesh('compass_counterweight_bulb', weightCapGeo, matIron));
  weightCapGeo.dispose();

  // Flat Dial Disc + 512px Circular Compass Rose Decal
  const dialDiscGeo = makeLatheProfile([
    [0, 0.002 * S], [L.rDial - 0.002 * S, 0.002 * S],
    [L.rDial - 0.002 * S, 0.010 * S], [0, 0.010 * S]
  ], 24);
  const dialDiscMesh = markNamedPart(makeMesh('compass_dial_disc', dialDiscGeo, matDeckBase));
  ringInnerPivot.add(dialDiscMesh);
  dialDiscGeo.dispose();

  mountSurfaceDecal('compass_rose_face', dialDiscMesh, matDialDecal, [L.rDial * 1.80, L.rDial * 1.80], {
    face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: ringInnerPivot
  });

  // 4 Cardinal Bezel Index Screws / Lubber Tabs
  const bezelTabGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5;
    const tab = makeMesh(`bezel_cardinal_tab_${i + 1}`, bezelTabGeo, i === 0 ? matNeedleNorth : matIron);
    tab.position.set(Math.sin(a) * (L.rBowl + 0.002 * S), 0.044 * S, Math.cos(a) * (L.rBowl + 0.002 * S));
    ringInnerPivot.add(tab);
  }
  bezelTabGeo.dispose();

  // Rotating Magnetic Compass Needle (rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', ringInnerPivot, [0, L.needleY, 0], {
    role: 'compass_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const needleLen = L.rDial * 0.84;
  const needleW = 0.022 * S;
  const northGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [needleW, 0.012 * S], [0, needleLen], [-needleW, 0.012 * S]],
    0.008 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const southGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [-needleW, -0.012 * S], [0, -needleLen], [needleW, -0.012 * S]],
    0.008 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const northMesh = markNamedPart(makeMesh('compass_needle_north', northGeo, matNeedleNorth));
  const southMesh = markNamedPart(makeMesh('compass_needle_south', southGeo, matNeedleSouth));
  rotorPivot.add(northMesh, southMesh);
  northGeo.dispose();
  southGeo.dispose();

  const pivotCapGeo = makeLatheProfile([
    [0, -0.004 * S], [0.020 * S, -0.004 * S], [0.020 * S, 0.008 * S],
    [0.011 * S, 0.018 * S], [0, 0.021 * S]
  ], 14);
  rotorPivot.add(makeMesh('compass_needle_cap', pivotCapGeo, matBrassRadial));
  pivotCapGeo.dispose();

  // Convex Crystal Glass Dome
  const domeGeo = makeLatheProfile([
    [L.rDial + 0.002 * S, 0.036 * S],
    [L.rDial * 0.94, 0.058 * S],
    [L.rDial * 0.72, 0.078 * S],
    [L.rDial * 0.38, 0.090 * S],
    [0, 0.094 * S]
  ], 24);
  const domeMesh = markNamedPart(makeMesh('compass_glass_dome', domeGeo, matGlass, false));
  ringInnerPivot.add(domeMesh);
  domeGeo.dispose();

  // --- Optional Structure 1: Twin Magnetic Compensator Spheres (Kelvin Balls) ---
  if (hasKelvinBalls) {
    const kCollarGeo = new THREE.TorusGeometry(L.rColTop + 0.008 * S, 0.015 * S, 8, 20);
    kCollarGeo.rotateX(Math.PI * 0.5);
    const kCollar = makeMesh('kelvin_mount_collar', kCollarGeo, matIron);
    kCollar.position.set(0, L.kelvinY, 0);
    animGroup.add(kCollar);
    kCollarGeo.dispose();

    const sphereGeo = new THREE.SphereGeometry(L.rKelvin, 18, 14);
    const bandGeo = new THREE.TorusGeometry(L.rKelvin + 0.004 * S, 0.008 * S, 8, 20);
    bandGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
      const sideTag = sgn < 0 ? 'port' : 'stbd';
      makeStrutBetween(
        `kelvin_bracket_${sideTag}`,
        [sgn * (L.rColTop * 0.78), L.kelvinY, 0],
        [sgn * L.kelvinArmX, L.kelvinY, 0],
        [0.014 * S, 0.012 * S], matIron, { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
      );
      makeStrutBetween(
        `kelvin_riser_${sideTag}`,
        [sgn * L.kelvinArmX, L.kelvinY - 0.006 * S, 0],
        [sgn * L.kelvinArmX, L.kelvinY + 0.042 * S, 0],
        0.012 * S, matBrass, { embed: 0.006 * S, radialSeg: 10, parent: animGroup }
      );

      const ball = markNamedPart(makeMesh(`kelvin_sphere_${sideTag}`, sphereGeo, sgn < 0 ? matPortRed : matStbdGreen));
      ball.position.set(sgn * L.kelvinArmX, L.kelvinY + 0.042 * S + L.rKelvin * 0.88, 0);
      animGroup.add(ball);

      const band = makeMesh(`kelvin_band_${sideTag}`, bandGeo, matBrass);
      band.position.copy(ball.position);
      animGroup.add(band);
    }
    sphereGeo.dispose();
    bandGeo.dispose();
  }

  // --- Optional Structure 2: Asymmetric Side Binnacle Lantern (Hero Asymmetry + Night Illumination) ---
  if (hasBinnacleLamp) {
    const lampX = L.yokeHalfW + 0.068 * S;
    const lampY = L.gimbalY + 0.068 * S;
    const lampZ = -0.052 * S;

    const bracketPts = [
      [L.yokeHalfW + 0.012 * S, L.gimbalY - 0.025 * S, 0],
      [L.yokeHalfW + 0.056 * S, L.gimbalY - 0.008 * S, lampZ * 0.55],
      [lampX, lampY - 0.048 * S, lampZ]
    ];
    const bracketGeo = makeTaperedTube(bracketPts, [0.012 * S, 0.010 * S, 0.010 * S], 10, 8);
    animGroup.add(makeMesh('binnacle_lamp_bracket', bracketGeo, matBrass));
    bracketGeo.dispose();

    const lampBaseGeo = makeLatheProfile([
      [0, -0.048 * S], [0.036 * S, -0.048 * S], [0.042 * S, -0.028 * S],
      [0.036 * S, -0.014 * S], [0, -0.014 * S]
    ], 14);
    const lampBase = markNamedPart(makeMesh('binnacle_lamp_reservoir', lampBaseGeo, matBrass));
    lampBase.position.set(lampX, lampY, lampZ);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();

    const lampCore = markNamedPart(makeMesh('binnacle_lamp_flame', new THREE.OctahedronGeometry(0.018 * S, 1), matGlow, false));
    lampCore.scale.set(0.75, 1.35, 0.75);
    lampCore.position.set(lampX, lampY + 0.010 * S, lampZ);
    animGroup.add(lampCore);

    const lampGlassGeo = makeLatheProfile([
      [0.032 * S, -0.016 * S], [0.034 * S, 0.012 * S], [0.032 * S, 0.042 * S]
    ], 14);
    const lampGlass = makeMesh('binnacle_lamp_glass', lampGlassGeo, matGlass, false);
    lampGlass.position.set(lampX, lampY, lampZ);
    animGroup.add(lampGlass);
    lampGlassGeo.dispose();

    const lampCapGeo = makeLatheProfile([
      [0, 0.040 * S], [0.044 * S, 0.040 * S], [0.034 * S, 0.062 * S],
      [0.016 * S, 0.076 * S], [0.016 * S, 0.092 * S], [0, 0.092 * S]
    ], 14);
    const lampCap = makeMesh('binnacle_lamp_chimney', lampCapGeo, matIron);
    lampCap.position.set(lampX, lampY, lampZ);
    animGroup.add(lampCap);
    lampCapGeo.dispose();

    const bailGeo = new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12);
    const bail = makeMesh('binnacle_lamp_bail', bailGeo, matBrass);
    bail.position.set(lampX, lampY + 0.104 * S, lampZ);
    animGroup.add(bail);
    bailGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('port_a', animGroup, [-(L.rPlinthTop * 0.92 + 0.056 * S), 0.058 * S, -0.095 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rPlinthTop * 0.92 + 0.056 * S, 0.058 * S, -0.095 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_compass_binnacle',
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