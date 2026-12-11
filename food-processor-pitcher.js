// Asset: food_processor_pitcher | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Sculpted Tritan food processor pitcher with S-blade rotor, ergonomic C-handle, wide-mouth feed chute, optional pusher & display plinth.
export const meta = {
  id: 'food_processor_pitcher',
  name: 'Food Processor Pitcher',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'customizable_colorway', 'kitchen_appliance'],
  sceneTags: ['kitchen', 'appliance', 'food_processor', 'pitcher', 'ecommerce', 'product', 'culinary', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating spec callout anchor above the food processor pitcher feed chute',
    interior_socket: 'Inside the transparent pitcher bowl above the S-blade hub for culinary props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_studio',
      options: ['brushed_studio', 'matte_obsidian', 'sage_artisan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pitcherHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.96,
      step: 0.04
    },
    hasFeedPusher: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDisplayPlinth: {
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
      label: 'Brushed Studio Pitcher',
      values: { colorway: 'brushed_studio', accentColor: '', pitcherHeight: 0.78, hasFeedPusher: true, hasDisplayPlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Countertop Bowl',
      values: { colorway: 'matte_obsidian', accentColor: '', pitcherHeight: 0.62, hasFeedPusher: false, hasDisplayPlinth: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Chef Pro 14-Cup Pitcher',
      values: { colorway: 'sage_artisan', accentColor: '', pitcherHeight: 0.96, hasFeedPusher: true, hasDisplayPlinth: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Obsidian Studio Night',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', pitcherHeight: 0.82, hasFeedPusher: true, hasDisplayPlinth: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sage Freestanding Pitcher',
      values: { colorway: 'sage_artisan', accentColor: '#FF9E2C', pitcherHeight: 0.74, hasFeedPusher: true, hasDisplayPlinth: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stand_mixer_bowl',
    'espresso_portafilter_showcase',
    'smart_kitchen_scale',
    'chef_knife_block'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, mountOnBounds, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_studio', 'matte_obsidian', 'sage_artisan'], 'brushed_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitcherHeight = clamp(options.pitcherHeight, 0.62, 0.96, 0.78);
  const hasFeedPusher = options.hasFeedPusher !== undefined ? Boolean(options.hasFeedPusher) : true;
  const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, pitcherHeight, hasFeedPusher, hasDisplayPlinth, nightMode, scale: S
  });

  const PALETTES = {
    brushed_studio: { body: '#DCE3EA', rubber: '#262B33', steel: '#BCC6D1', glass: '#C8E9F8', glow: '#00E5FF' },
    matte_obsidian: { body: '#363C46', rubber: '#1C2026', steel: '#A8B3C0', glass: '#B5DCEB', glow: '#FF9E2C' },
    sage_artisan:   { body: '#8AA493', rubber: '#2B302C', steel: '#C9C2B2', glass: '#D3EEF2', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_studio;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const plinthH = hasDisplayPlinth ? 0.115 * S : 0;
  const rPlinth = 0.34 * S;
  const collarH = 0.115 * S;
  const rCollarBot = 0.172 * S;
  const rCollarTop = 0.194 * S;
  const bowlH = pitcherHeight * 0.64 * S;
  const rBowlBot = 0.186 * S;
  const rBowlTop = 0.214 * S;
  const yCollarBot = plinthH;
  const yBowlBot = yCollarBot + collarH;
  const yBowlTop = yBowlBot + bowlH;
  const lidH = 0.082 * S;
  const yLidTop = yBowlTop + lidH;
  const chuteH = 0.145 * S;
  const rChute = 0.068 * S;
  const chuteX = 0.048 * S;
  const chuteZ = 0.032 * S;
  const rSpindle = 0.034 * S;
  const pusherRise = hasFeedPusher ? 0.125 * S : 0;

  const L = strictLayout({
    S, plinthH, rPlinth, collarH, rCollarBot, rCollarTop,
    bowlH, rBowlBot, rBowlTop, yCollarBot, yBowlBot, yBowlTop,
    lidH, yLidTop, chuteH, rChute, chuteX, chuteZ, rSpindle, pusherRise,
    hasFeedPusher, hasDisplayPlinth
  });

  const matBody = makeMat('mat_pitcher_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matRubber = makeMat('mat_pitcher_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.85, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_pitcher_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_pitcher_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_pitcher_accent', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_studio;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pitcher_body) matByName.mat_pitcher_body.color.set(p.body);
    if (matByName.mat_pitcher_rubber) matByName.mat_pitcher_rubber.color.set(p.rubber);
    if (matByName.mat_pitcher_steel) matByName.mat_pitcher_steel.color.set(p.steel);
    if (matByName.mat_pitcher_glass) matByName.mat_pitcher_glass.color.set(p.glass);
    if (matByName.mat_pitcher_accent) {
      matByName.mat_pitcher_accent.color.set(gHex);
      setDayEmissive(matByName.mat_pitcher_accent, gHex, 0.24);
      setNightEmissive(matByName.mat_pitcher_accent, gHex, 1.45);
    }
  });

  if (L.hasDisplayPlinth) {
    const plinthGeo = makeLatheProfile([
      [0, 0.012 * S],
      [L.rPlinth * 0.94, 0.012 * S],
      [L.rPlinth, 0.028 * S],
      [L.rPlinth, L.plinthH - 0.022 * S],
      [L.rPlinth * 0.92, L.plinthH],
      [0, L.plinthH]
    ], 32);
    const plinthMesh = markNamedPart(makeMesh('pitcher_plinth', plinthGeo, matRubber));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthRingGeo = makeLatheProfile([
      [L.rPlinth * 0.86, L.plinthH - 0.004 * S],
      [L.rPlinth * 0.935, L.plinthH - 0.004 * S],
      [L.rPlinth * 0.935, L.plinthH + 0.008 * S],
      [L.rPlinth * 0.86, L.plinthH + 0.008 * S],
      [L.rPlinth * 0.86, L.plinthH - 0.004 * S]
    ], 32);
    const plinthRing = makeMesh('pitcher_plinth_trim_ring', plinthRingGeo, matSteel);
    animGroup.add(plinthRing);
    plinthRingGeo.dispose();

    const footGeo = makeRoundedBox(0.075 * S, 0.020 * S, 0.075 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const [idx, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
      const foot = makeMesh(`pitcher_plinth_foot_${idx + 1}`, footGeo, matSteel);
      foot.position.set(Math.cos(ang) * L.rPlinth * 0.76, 0.010 * S, Math.sin(ang) * L.rPlinth * 0.76);
      animGroup.add(foot);
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
      'pitcher_plaque_bezel',
      makeRoundedBox(0.24 * S, 0.072 * S, 0.036 * S, 0.009 * S, 2, 2.6),
      matSteel
    ));
    mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, -0.004 * S, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_pitcher_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141922';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PRO-12 TRITAN', w * 0.5, h * 0.48, w - 56);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('DUAL S-BLADE PITCHER', w * 0.5, h * 0.78, w - 56);
    }, {
      width: 512, height: 160, transparent: false, roughness: 0.26, metalness: 0.10,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('pitcher_plaque_face', plaqueBezel, matPlaque, [0.205 * S, 0.052 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const collarGeo = makeLatheProfile([
    [0, L.yCollarBot],
    [L.rCollarBot * 0.88, L.yCollarBot],
    [L.rCollarBot, L.yCollarBot + 0.016 * S],
    [L.rCollarBot * 1.03, L.yCollarBot + L.collarH * 0.42],
    [L.rCollarTop, L.yCollarBot + L.collarH * 0.86],
    [L.rBowlBot * 0.99, L.yBowlBot + 0.010 * S],
    [0, L.yBowlBot + 0.010 * S]
  ], 32);
  const collarMesh = markNamedPart(makeMesh('pitcher_drive_collar', collarGeo, matBody));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rubberSeatGeo = makeLatheProfile([
    [L.rCollarBot * 0.84, L.yCollarBot],
    [L.rCollarBot * 1.01, L.yCollarBot],
    [L.rCollarBot * 1.01, L.yCollarBot + 0.022 * S],
    [L.rCollarBot * 0.84, L.yCollarBot + 0.022 * S],
    [L.rCollarBot * 0.84, L.yCollarBot]
  ], 28);
  const rubberSeat = makeMesh('pitcher_coupling_skirt', rubberSeatGeo, matRubber);
  animGroup.add(rubberSeat);
  rubberSeatGeo.dispose();

  const ledRingGeo = makeLatheProfile([
    [L.rCollarTop * 0.985, L.yCollarBot + L.collarH * 0.72],
    [L.rCollarTop * 1.018, L.yCollarBot + L.collarH * 0.72],
    [L.rCollarTop * 1.018, L.yCollarBot + L.collarH * 0.82],
    [L.rCollarTop * 0.985, L.yCollarBot + L.collarH * 0.82],
    [L.rCollarTop * 0.985, L.yCollarBot + L.collarH * 0.72]
  ], 32);
  const ledRing = markNamedPart(makeMesh('pitcher_status_led_ring', ledRingGeo, matGlow, false));
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.5));
  for (const [idx, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
    const lug = makeMesh(`pitcher_bayonet_lug_${idx + 1}`, lugGeo, matRubber);
    lug.position.set(Math.cos(ang) * (L.rCollarBot * 0.99), L.yCollarBot + 0.032 * S, Math.sin(ang) * (L.rCollarBot * 0.99));
    lug.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const frontBadge = markNamedPart(makeMesh(
    'pitcher_front_badge',
    bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.042 * S, 0.022 * S, 0.007 * S, 2, 2.6)),
    matSteel
  ));
  frontBadge.position.set(0, L.yCollarBot + L.collarH * 0.44, L.rCollarTop * 0.96);
  animGroup.add(frontBadge);

  const matBrandDecal = makeCanvasDecal('mat_pitcher_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D0D8E2';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CULINA PRO', w * 0.5, h * 0.65, w - 36);
  }, { width: 256, height: 96, transparent: false, roughness: 0.28, metalness: 0.25 });
  mountSurfaceDecal('pitcher_brand_face', frontBadge, matBrandDecal, [0.095 * S, 0.030 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const bowlGeo = makeLatheProfile([
    [0, L.yBowlBot + 0.004 * S],
    [L.rBowlBot * 0.96, L.yBowlBot + 0.004 * S],
    [L.rBowlBot, L.yBowlBot + 0.024 * S],
    [L.rBowlBot + (L.rBowlTop - L.rBowlBot) * 0.55, L.yBowlBot + L.bowlH * 0.52],
    [L.rBowlTop, L.yBowlTop - 0.012 * S],
    [L.rBowlTop * 0.985, L.yBowlTop],
    [0, L.yBowlTop]
  ], 36);
  const bowlMesh = markNamedPart(makeMesh('pitcher_bowl_shell', bowlGeo, matGlass, false));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBandGeo = makeLatheProfile([
    [L.rBowlTop * 0.955, L.yBowlTop - 0.026 * S],
    [L.rBowlTop * 1.018, L.yBowlTop - 0.026 * S],
    [L.rBowlTop * 1.022, L.yBowlTop + 0.004 * S],
    [L.rBowlTop * 0.955, L.yBowlTop + 0.004 * S],
    [L.rBowlTop * 0.955, L.yBowlTop - 0.026 * S]
  ], 36);
  const rimBand = markNamedPart(makeMesh('pitcher_upper_rim', rimBandGeo, matSteel));
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const ribGeo = makeRoundedBox(0.014 * S, L.bowlH * 0.78, 0.016 * S, 0.005 * S, 2, 2.4);
  for (const [idx, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
    const rMid = (L.rBowlBot + L.rBowlTop) * 0.5 - 0.014 * S;
    const rib = makeMesh(`pitcher_vortex_rib_${idx + 1}`, ribGeo, matBody);
    rib.position.set(Math.cos(ang) * rMid, L.yBowlBot + L.bowlH * 0.48, Math.sin(ang) * rMid);
    rib.rotation.y = -ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.032 * S, -0.048 * S],
    [0.056 * S, -0.014 * S],
    [0.064 * S, 0.0],
    [0.056 * S, 0.014 * S],
    [-0.032 * S, 0.048 * S]
  ], 0.068 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const spoutMesh = markNamedPart(makeMesh('pitcher_pour_spout', spoutGeo, matSteel));
  spoutMesh.position.set(L.rBowlTop * 0.96, L.yBowlTop - 0.038 * S, 0);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const matScaleDecal = makeCanvasDecal('mat_pitcher_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.46, h * 0.12);
    ctx2d.lineTo(w * 0.46, h * 0.88);
    ctx2d.stroke();
    const marks = [
      [0.16, '12 CUP', '2.8 L'],
      [0.36, '9 CUP', '2.1 L'],
      [0.56, '6 CUP', '1.4 L'],
      [0.76, '3 CUP', '0.7 L']
    ];
    ctx2d.font = 'bold 26px sans-serif';
    for (const [frac, leftLbl, rightLbl] of marks) {
      const py = h * frac;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.36, py);
      ctx2d.lineTo(w * 0.56, py);
      ctx2d.stroke();
      ctx2d.textAlign = 'right';
      ctx2d.fillText(leftLbl, w * 0.33, py + 8, w * 0.30);
      ctx2d.textAlign = 'left';
      ctx2d.fillText(rightLbl, w * 0.59, py + 8, w * 0.36);
    }
  }, { width: 256, height: 512, roughness: 0.35, metalness: 0.05 });
  mountSurfaceDecal('pitcher_measurement_scale', bowlMesh, matScaleDecal, [0.155 * S, L.bowlH * 0.72], {
    face: '+z', conformToSurface: 'auto', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const spindleGeo = makeLatheProfile([
    [0, L.yBowlBot + 0.002 * S],
    [L.rSpindle * 1.25, L.yBowlBot + 0.002 * S],
    [L.rSpindle, L.yBowlBot + 0.036 * S],
    [L.rSpindle * 0.84, L.yBowlBot + L.bowlH * 0.76],
    [L.rSpindle * 0.65, L.yBowlBot + L.bowlH * 0.80],
    [0, L.yBowlBot + L.bowlH * 0.80]
  ], 24);
  const spindleMesh = markNamedPart(makeMesh('pitcher_center_spindle', spindleGeo, matRubber));
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const bladeRotorPivot = markNamedPart(mountPivotAtLocal('blade_rotor_pivot', animGroup, [0, L.yBowlBot + 0.025 * S, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const bladeHubH = L.bowlH * 0.66;
  const bladeHubGeo = makeLatheProfile([
    [0, 0],
    [L.rSpindle * 1.48, 0],
    [L.rSpindle * 1.38, 0.055 * S],
    [L.rSpindle * 1.15, bladeHubH * 0.82],
    [L.rSpindle * 1.28, bladeHubH],
    [0, bladeHubH]
  ], 24);
  const bladeHub = markNamedPart(makeMesh('pitcher_blade_hub', bladeHubGeo, matBody));
  bladeRotorPivot.add(bladeHub);
  bladeHubGeo.dispose();

  const hubGripGeo = makeRoundedBox(0.016 * S, 0.048 * S, 0.052 * S, 0.006 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    const grip = makeMesh(`pitcher_hub_grip_${sx > 0 ? 'l' : 'r'}`, hubGripGeo, matRubber);
    grip.position.set(sx * L.rSpindle * 1.12, bladeHubH - 0.026 * S, 0);
    bladeRotorPivot.add(grip);
  }
  hubGripGeo.dispose();

  const sBladePts = [
    [-0.012 * S, -0.024 * S],
    [0.052 * S, -0.036 * S],
    [0.118 * S, -0.018 * S],
    [L.rBowlBot * 0.82, 0.014 * S],
    [L.rBowlBot * 0.78, 0.030 * S],
    [0.105 * S, 0.014 * S],
    [0.045 * S, 0.012 * S],
    [-0.012 * S, 0.024 * S]
  ];
  const sBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sBladePts, 0.010 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const bladeLower = markNamedPart(makeMesh('pitcher_s_blade_lower', sBladeGeo, matSteel));
  bladeLower.position.set(0, 0.048 * S, 0);
  const bladeUpper = markNamedPart(makeMesh('pitcher_s_blade_upper', sBladeGeo, matSteel));
  bladeUpper.position.set(0, 0.105 * S, 0);
  bladeUpper.rotation.y = Math.PI;
  bladeRotorPivot.add(bladeLower, bladeUpper);
  sBladeGeo.dispose();

  const bladeNutGeo = makeLatheProfile([
    [0, bladeHubH],
    [L.rSpindle * 0.75, bladeHubH],
    [L.rSpindle * 0.72, bladeHubH + 0.024 * S],
    [L.rSpindle * 0.45, bladeHubH + 0.032 * S],
    [0, bladeHubH + 0.032 * S]
  ], 12);
  const bladeNut = makeMesh('pitcher_blade_cap_nut', bladeNutGeo, matSteel);
  bladeRotorPivot.add(bladeNut);
  bladeNutGeo.dispose();

  const hTopY = L.yBowlTop - 0.048 * S;
  const hBotY = L.yBowlBot + 0.052 * S;
  const hMidY = (hTopY + hBotY) * 0.5;
  const hOuterX = -(L.rBowlTop + 0.132 * S);
  const handlePts = [
    [-(L.rBowlTop - 0.015 * S), hTopY, 0],
    [-(L.rBowlTop + 0.075 * S), hTopY + 0.008 * S, 0],
    [hOuterX, hTopY - 0.052 * S, 0],
    [hOuterX - 0.008 * S, hMidY, 0],
    [hOuterX + 0.012 * S, hBotY + 0.048 * S, 0],
    [-(L.rBowlBot + 0.058 * S), hBotY - 0.006 * S, 0],
    [-(L.rBowlBot - 0.015 * S), hBotY, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.022 * S, 24, 10, {
    profile: 'strap', aspect: 1.55, widthHint: [0, 0, 1], capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('pitcher_ergonomic_handle', handleGeo, matBody));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripPts = [
    [hOuterX - 0.004 * S, hTopY - 0.068 * S, 0],
    [hOuterX - 0.014 * S, hMidY, 0],
    [hOuterX + 0.008 * S, hBotY + 0.062 * S, 0]
  ];
  const gripGeo = makeTaperedTube(gripPts, 0.018 * S, 14, 8, {
    profile: 'strap', aspect: 1.30, widthHint: [0, 0, 1], capEnds: true
  });
  const gripPad = makeMesh('pitcher_handle_grip_pad', gripGeo, matRubber);
  animGroup.add(gripPad);
  gripGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.052 * S, 0.068 * S, 0.012 * S, 2, 2.6));
  const handleBossTop = makeMesh('pitcher_handle_boss_top', bossGeo, matSteel);
  handleBossTop.position.set(-(L.rBowlTop + 0.008 * S), hTopY, 0);
  const handleBossBot = makeMesh('pitcher_handle_boss_bot', bossGeo, matSteel);
  handleBossBot.position.set(-(L.rBowlBot + 0.006 * S), hBotY, 0);
  animGroup.add(handleBossTop, handleBossBot);
  bossGeo.dispose();

  const interlockRod = makeStrutBetween(
    'pitcher_safety_interlock_rod',
    [-(L.rBowlTop + 0.028 * S), hTopY + 0.008 * S, 0],
    [-(L.rBowlTop + 0.014 * S), L.yBowlTop + L.lidH * 0.45, 0],
    0.009 * S, matSteel, { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(interlockRod);

  const gasketGeo = makeLatheProfile([
    [L.rBowlTop * 0.94, L.yBowlTop - 0.002 * S],
    [L.rBowlTop * 1.032, L.yBowlTop - 0.002 * S],
    [L.rBowlTop * 1.032, L.yBowlTop + 0.016 * S],
    [L.rBowlTop * 0.94, L.yBowlTop + 0.016 * S],
    [L.rBowlTop * 0.94, L.yBowlTop - 0.002 * S]
  ], 36);
  const lidGasket = markNamedPart(makeMesh('pitcher_lid_gasket', gasketGeo, matRubber));
  animGroup.add(lidGasket);
  gasketGeo.dispose();

  const lidDomeGeo = makeLatheProfile([
    [0, L.yBowlTop + 0.012 * S],
    [L.rBowlTop * 1.015, L.yBowlTop + 0.012 * S],
    [L.rBowlTop * 1.010, L.yBowlTop + 0.042 * S],
    [L.rBowlTop * 0.84, L.yLidTop - 0.010 * S],
    [L.rBowlTop * 0.56, L.yLidTop],
    [0, L.yLidTop]
  ], 36);
  const lidDome = markNamedPart(makeMesh('pitcher_lid_dome', lidDomeGeo, matGlass, false));
  animGroup.add(lidDome);
  lidDomeGeo.dispose();

  const lidBandGeo = makeLatheProfile([
    [L.rBowlTop * 0.96, L.yBowlTop + 0.018 * S],
    [L.rBowlTop * 1.036, L.yBowlTop + 0.018 * S],
    [L.rBowlTop * 1.030, L.yBowlTop + 0.044 * S],
    [L.rBowlTop * 0.96, L.yBowlTop + 0.044 * S],
    [L.rBowlTop * 0.96, L.yBowlTop + 0.018 * S]
  ], 36);
  const lidBand = makeMesh('pitcher_lid_collar_band', lidBandGeo, matBody);
  animGroup.add(lidBand);
  lidBandGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.026 * S, 0.072 * S, 0.008 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const tab = makeMesh(`pitcher_lid_lock_tab_${sx > 0 ? 'l' : 'r'}`, tabGeo, matSteel);
    tab.position.set(sx * (L.rBowlTop * 1.02), L.yBowlTop + 0.032 * S, 0);
    animGroup.add(tab);
  }
  tabGeo.dispose();

  const chuteBaseY = L.yLidTop - 0.028 * S;
  const chuteGeo = makeLatheProfile([
    [0, chuteBaseY],
    [L.rChute * 1.06, chuteBaseY],
    [L.rChute, chuteBaseY + L.chuteH - 0.012 * S],
    [L.rChute * 1.04, chuteBaseY + L.chuteH],
    [0, chuteBaseY + L.chuteH]
  ], 28, [1.18, 1.0, 0.78]);
  const feedChute = markNamedPart(makeMesh('pitcher_feed_chute', chuteGeo, matGlass, false));
  feedChute.position.set(L.chuteX, 0, L.chuteZ);
  animGroup.add(feedChute);
  chuteGeo.dispose();

  const chuteBezelGeo = makeLatheProfile([
    [L.rChute * 0.90, chuteBaseY + L.chuteH - 0.020 * S],
    [L.rChute * 1.09, chuteBaseY + L.chuteH - 0.020 * S],
    [L.rChute * 1.09, chuteBaseY + L.chuteH + 0.008 * S],
    [L.rChute * 0.90, chuteBaseY + L.chuteH + 0.008 * S],
    [L.rChute * 0.90, chuteBaseY + L.chuteH - 0.020 * S]
  ], 28, [1.18, 1.0, 0.78]);
  const chuteBezel = markNamedPart(makeMesh('pitcher_chute_bezel', chuteBezelGeo, matSteel));
  chuteBezel.position.set(L.chuteX, 0, L.chuteZ);
  animGroup.add(chuteBezel);
  chuteBezelGeo.dispose();

  const ventCapGeo = makeLatheProfile([
    [0, L.yLidTop - 0.018 * S],
    [0.032 * S, L.yLidTop - 0.018 * S],
    [0.028 * S, L.yLidTop + 0.012 * S],
    [0.018 * S, L.yLidTop + 0.018 * S],
    [0, L.yLidTop + 0.018 * S]
  ], 18);
  const ventCap = makeMesh('pitcher_lid_drizzle_port', ventCapGeo, matSteel);
  ventCap.position.set(-0.068 * S, 0, -0.056 * S);
  animGroup.add(ventCap);
  ventCapGeo.dispose();

  if (L.hasFeedPusher) {
    const pusherTopY = chuteBaseY + L.chuteH + L.pusherRise;
    const pusherGeo = makeLatheProfile([
      [0, chuteBaseY + 0.018 * S],
      [L.rChute * 0.84, chuteBaseY + 0.018 * S],
      [L.rChute * 0.86, pusherTopY - 0.024 * S],
      [0, pusherTopY - 0.024 * S]
    ], 24, [1.14, 1.0, 0.74]);
    const pusherBody = markNamedPart(makeMesh('pitcher_feed_pusher', pusherGeo, matGlass, false));
    pusherBody.position.set(L.chuteX, 0, L.chuteZ);
    animGroup.add(pusherBody);
    pusherGeo.dispose();

    const pusherRingGeo = makeLatheProfile([
      [L.rChute * 0.82, pusherTopY - 0.034 * S],
      [L.rChute * 1.02, pusherTopY - 0.034 * S],
      [L.rChute * 1.02, pusherTopY - 0.014 * S],
      [L.rChute * 0.82, pusherTopY - 0.014 * S],
      [L.rChute * 0.82, pusherTopY - 0.034 * S]
    ], 24, [1.14, 1.0, 0.74]);
    const pusherRing = makeMesh('pitcher_pusher_grip_ring', pusherRingGeo, matRubber);
    pusherRing.position.set(L.chuteX, 0, L.chuteZ);
    animGroup.add(pusherRing);
    pusherRingGeo.dispose();

    const pusherCap = markNamedPart(makeMesh(
      'pitcher_pusher_cap',
      bakeConvexEdgeHighlight(makeRoundedBox(L.rChute * 2.28, 0.032 * S, L.rChute * 1.56, 0.012 * S, 3, 2.6)),
      matBody
    ));
    pusherCap.position.set(L.chuteX, pusherTopY, L.chuteZ);
    animGroup.add(pusherCap);
  }

  const labelAnchorY = chuteBaseY + L.chuteH + L.pusherRise + 0.14 * S;
  addSocket('label_anchor', animGroup, [0, labelAnchorY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.yBowlBot + L.bowlH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_pitcher_main',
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