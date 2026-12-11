// Asset: harbor_ship_wheel | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi nautical harbor helm stand with rotary ship wheel, brass binnacle compass & telegraph lever.
// Rig: hinge_mechanism (lever_pivot + autonomous rotor_pivot), 2 sockets, 2 colliders, day/night nav lamps.

export const meta = {
  id: 'harbor_ship_wheel',
  name: 'Harbor Ship Wheel',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_control', 'interactive_lever', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['harbor', 'nautical', 'ship', 'wheel', 'helm', 'binnacle', 'compass', 'maritime', 'fishing', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of binnacle compass stand for placing a harbor lantern, spyglass, or small nautical prop',
    slot_1: 'Port-side mooring cleat and chart hook for hanging a rope coil, bell, or dock tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_teak',
      options: ['weathered_teak', 'royal_brass', 'midnight_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.02
    },
    spokeCount: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasBinnacleHood: {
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
      label: 'Weathered Teak Helm',
      values: { colorway: 'weathered_teak', accentColor: '', wheelRadius: 0.42, spokeCount: 8, hasBinnacleHood: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pier Skiff Wheel',
      values: { colorway: 'midnight_iron', accentColor: '', wheelRadius: 0.32, spokeCount: 6, hasBinnacleHood: false, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Admiral Binnacle',
      values: { colorway: 'royal_brass', accentColor: '', wheelRadius: 0.54, spokeCount: 10, hasBinnacleHood: true, nightMode: false, scale: 1.28 }
    },
    night_or_state: {
      label: 'Night Watch Harbor Helm',
      values: { colorway: 'midnight_iron', accentColor: '#00E5FF', wheelRadius: 0.44, spokeCount: 8, hasBinnacleHood: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Compass Brass Helm',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', wheelRadius: 0.48, spokeCount: 6, hasBinnacleHood: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'brass_nautical_lantern',
    'weathered_wooden_pier_crate',
    'coiled_anchor_rope_reel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeRecessedPanel, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_teak', 'royal_brass', 'midnight_iron'], 'weathered_teak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.32, 0.54, 0.42);
  const spokeCount = clampInt(options.spokeCount, 6, 10, 8);
  const hasBinnacleHood = options.hasBinnacleHood !== undefined ? Boolean(options.hasBinnacleHood) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, spokeCount, hasBinnacleHood, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    weathered_teak: {
      wood: '#9A683E', woodDark: '#6B4425', brass: '#D4A24C', iron: '#3A414A',
      rope: '#C9B28B', knob: '#C93B4B', glow: '#FF9E2C', navPort: '#FF4B4B', navStbd: '#36D97C'
    },
    royal_brass: {
      wood: '#7A4224', woodDark: '#4F2815', brass: '#E6B84C', iron: '#323842',
      rope: '#D7C39A', knob: '#2F6FD6', glow: '#FFCA45', navPort: '#FF4B4B', navStbd: '#36D97C'
    },
    midnight_iron: {
      wood: '#5A4A3E', woodDark: '#3A302A', brass: '#B5945B', iron: '#2A3038',
      rope: '#9F9684', knob: '#C93B4B', glow: '#00E5FF', navPort: '#FF4B4B', navStbd: '#2EE6A6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_teak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = wheelRadius * S;
  const handleExt = 0.13 * S;
  const rWheelOuter = rWheel + handleExt;
  const plinthW = 0.56 * S;
  const plinthH = 0.10 * S;
  const plinthD = 0.52 * S;
  const wheelCenterY = Math.max(0.84 * S, rWheelOuter + 0.16 * S);
  const pedestalW = 0.34 * S;
  const pedestalD = 0.32 * S;
  const pedestalH = wheelCenterY + 0.17 * S - plinthH;
  const binnacleBaseY = plinthH + pedestalH;
  const rBinnacle = 0.145 * S;
  const binnacleH = 0.15 * S;
  const wheelZ = pedestalD * 0.5 + 0.145 * S;
  const rHub = 0.082 * S;
  const rRimTube = 0.030 * S;
  const rShaft = 0.040 * S;
  const leverX = -pedestalW * 0.5 - 0.022 * S;
  const leverY = binnacleBaseY - 0.14 * S;
  const leverZ = -0.02 * S;
  const cleatX = pedestalW * 0.5 + 0.024 * S;
  const cleatY = plinthH + pedestalH * 0.46;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, rWheel, handleExt, rWheelOuter, plinthW, plinthH, plinthD,
    wheelCenterY, pedestalW, pedestalD, pedestalH, binnacleBaseY,
    rBinnacle, binnacleH, wheelZ, rHub, rRimTube, rShaft,
    leverX, leverY, leverZ, cleatX, cleatY, smooth, spokeCount, hasBinnacleHood
  });

  const matWood = makeMat('mat_helm_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_helm_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03, aoAxis: 'radial_z'
  });
  const matBrass = makeMat('mat_helm_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matIron = makeMat('mat_helm_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRope = makeMat('mat_helm_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matKnob = makeMat('mat_lever_knob', 'primary_surface', {
    color: pal.knob, roughness: 0.42, metalness: 0.06
  });
  const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_binnacle_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
    color: pal.navPort, roughness: 0.14, metalness: 0.10,
    emissive: pal.navPort, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: pal.navPort, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.navPort, nightEmissiveIntensity: 1.55
  });
  const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
    color: pal.navStbd, roughness: 0.14, metalness: 0.10,
    emissive: pal.navStbd, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: pal.navStbd, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.navStbd, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_teak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_helm_wood) matByName.mat_helm_wood.color.set(p.wood);
    if (matByName.mat_helm_wood_dark) matByName.mat_helm_wood_dark.color.set(p.woodDark);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_helm_brass) matByName.mat_helm_brass.color.set(p.brass);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_helm_iron) matByName.mat_helm_iron.color.set(p.iron);
    if (matByName.mat_helm_rope) matByName.mat_helm_rope.color.set(p.rope);
    if (matByName.mat_lever_knob) matByName.mat_lever_knob.color.set(p.knob);
    if (matByName.mat_binnacle_glow) {
      matByName.mat_binnacle_glow.color.set(gHex);
      setDayEmissive(matByName.mat_binnacle_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_binnacle_glow, gHex, 1.45);
    }
    if (matByName.mat_nav_port) {
      matByName.mat_nav_port.color.set(p.navPort);
      setDayEmissive(matByName.mat_nav_port, p.navPort, 0.20);
      setNightEmissive(matByName.mat_nav_port, p.navPort, 1.55);
    }
    if (matByName.mat_nav_stbd) {
      matByName.mat_nav_stbd.color.set(p.navStbd);
      setDayEmissive(matByName.mat_nav_stbd, p.navStbd, 0.20);
      setNightEmissive(matByName.mat_nav_stbd, p.navStbd, 1.55);
    }
  });

  // 1. Primary Deck Plinth & Corner Deck Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smooth, 0.92));
  const plinthMesh = markNamedPart(makeMesh('helm_deck_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW + 0.056 * S, 0.046 * S, L.pedestalD + 0.056 * S, 0.014 * S, 2, L.smooth, 0.94));
  const collarBot = makeMesh('helm_base_collar', collarBotGeo, matIron);
  collarBot.position.set(0, L.plinthH + 0.016 * S, 0);
  animGroup.add(collarBot);
  collarBotGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.020 * S, 0.088 * S, 0.008 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.015 * S, 0.018 * S, 0.026 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.plinthW * 0.5 - 0.068 * S);
      const pz = sz * (L.plinthD * 0.5 - 0.068 * S);
      const plate = makeMesh(`plinth_bracket_${tag}`, plateGeo, matIron);
      plate.position.set(px, L.plinthH + 0.004 * S, pz);
      animGroup.add(plate);
      const bolt = makeMesh(`plinth_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(px, L.plinthH + 0.020 * S, pz);
      animGroup.add(bolt);
    }
  }
  plateGeo.dispose();
  boltGeo.dispose();

  // 2. Tapered Oak Helm Pedestal, Trim Collars, Front Plaque & Rear Inspection Hatch
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.026 * S, 2, L.smooth, 0.86));
  const pedMesh = markNamedPart(makeMesh('helm_pedestal', pedGeo, matWood));
  pedMesh.position.set(0, L.plinthH + L.pedestalH * 0.5 - 0.008 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const collarTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW * 0.94, 0.044 * S, L.pedestalD * 0.94, 0.014 * S, 2, L.smooth, 1.04));
  const collarTop = markNamedPart(makeMesh('helm_top_collar', collarTopGeo, matBrass));
  collarTop.position.set(0, L.binnacleBaseY - 0.014 * S, 0);
  animGroup.add(collarTop);
  collarTopGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.pedestalH * 0.84, 0.022 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`pedestal_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sx * (L.pedestalW * 0.44), L.plinthH + L.pedestalH * 0.48, L.pedestalD * 0.46);
    animGroup.add(strap);
    for (const [ri, ryFrac] of [[1, 0.22], [2, 0.74]]) {
      const rv = makeMesh(`pedestal_rivet_${sx > 0 ? 'l' : 'r'}_${ri}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.pedestalW * 0.44), L.plinthH + L.pedestalH * ryFrac, L.pedestalD * 0.485);
      animGroup.add(rv);
    }
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  // Front Brass Nameplate Plaque + Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.075 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('helm_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthH + L.pedestalH * 0.28, L.pedestalD * 0.49);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_helm_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARBOR HELM', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('helm_plaque_decal', plaqueMesh, matPlaqueDecal, [0.175 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Rear Inspection Hatch (back_34 craftsmanship)
  const hatchGeo = makeRecessedPanel(0.20 * S, 0.32 * S, 0.028 * S, 0.024 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const hatchMesh = markNamedPart(makeMesh('helm_rear_hatch', hatchGeo, matWoodDark));
  hatchMesh.position.set(0, L.plinthH + L.pedestalH * 0.44, -L.pedestalD * 0.48);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  for (const [hi, hyOff] of [[1, 0.09 * S], [2, -0.09 * S]]) {
    const hng = makeMesh(`rear_hatch_hinge_${hi}`, hingeGeo, matBrass);
    hng.position.set(0.092 * S, L.plinthH + L.pedestalH * 0.44 + hyOff, -L.pedestalD * 0.505);
    animGroup.add(hng);
  }
  hingeGeo.dispose();

  const latchMesh = makeMesh('rear_hatch_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.052 * S, 0.024 * S, 0.006 * S, 1, 2.8)), matBrass);
  latchMesh.position.set(-0.072 * S, L.plinthH + L.pedestalH * 0.44, -L.pedestalD * 0.505);
  animGroup.add(latchMesh);

  // 3. Binnacle Compass Bowl, 256px Maritime Compass Rose Decal & Glass Dome
  const binnacleBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.0, 0.0],
    [L.rBinnacle * 0.84, 0.0],
    [L.rBinnacle * 0.96, L.binnacleH * 0.25],
    [L.rBinnacle * 1.04, L.binnacleH * 0.72],
    [L.rBinnacle * 0.98, L.binnacleH],
    [0.0, L.binnacleH]
  ], lodSeg(24, 16), null, 38));
  const binnacleBowl = markNamedPart(makeMesh('binnacle_compass_bowl', binnacleBowlGeo, matBrass));
  binnacleBowl.position.set(0, L.binnacleBaseY - 0.008 * S, 0);
  animGroup.add(binnacleBowl);
  binnacleBowlGeo.dispose();

  const rCompass = L.rBinnacle * 0.80;
  const dialCapGeo = new THREE.CylinderGeometry(rCompass, rCompass, 0.018 * S, lodSeg(24, 14));
  const dialCap = markNamedPart(makeMesh('compass_dial_base', dialCapGeo, matIron));
  dialCap.position.set(0, L.binnacleBaseY + L.binnacleH - 0.004 * S, 0);
  animGroup.add(dialCap);
  dialCapGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_compass_rose_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#F5E8C8',
      primaryColor: '#1E3548',
      accentColor: '#C93B4B'
    });
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', w * 0.5, h * 0.13, 34);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.12 });
  mountSurfaceDecal('compass_rose_decal', dialCap, matCompassDecal, [rCompass * 1.78, rCompass * 1.78], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const compassGlowRing = makeMesh('compass_glow_ring', new THREE.TorusGeometry(rCompass * 0.96, 0.009 * S, 8, lodSeg(24, 16)), matGlow, false);
  compassGlowRing.rotation.x = Math.PI / 2;
  compassGlowRing.position.set(0, L.binnacleBaseY + L.binnacleH + 0.008 * S, 0);
  animGroup.add(compassGlowRing);

  const domeGeo = new THREE.SphereGeometry(rCompass * 1.02, lodSeg(20, 14), lodSeg(12, 8), 0, Math.PI * 2, 0, Math.PI * 0.48);
  const domeMesh = markNamedPart(makeMesh('compass_glass_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, L.binnacleBaseY + L.binnacleH + 0.002 * S, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // Optional Structure Knob: Binnacle Brass Hood + Port/Starboard Nav Lamps
  const topStackY = L.hasBinnacleHood
    ? L.binnacleBaseY + L.binnacleH + L.rBinnacle * 1.18
    : L.binnacleBaseY + L.binnacleH + rCompass * 0.98;

  if (L.hasBinnacleHood) {
    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rBinnacle * 0.96, 0.0],
      [L.rBinnacle * 1.08, L.rBinnacle * 0.45],
      [L.rBinnacle * 0.96, L.rBinnacle * 0.92],
      [L.rBinnacle * 0.56, L.rBinnacle * 1.16],
      [0.0, L.rBinnacle * 1.22]
    ], lodSeg(20, 14), [1.0, 1.0, 0.72], 42));
    const hoodMesh = markNamedPart(makeMesh('binnacle_brass_hood', hoodGeo, matBrass));
    hoodMesh.position.set(0, L.binnacleBaseY + L.binnacleH - 0.012 * S, -L.rBinnacle * 0.28);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0.0, 0.0], [0.022 * S, 0.0], [0.014 * S, 0.022 * S], [0.028 * S, 0.044 * S], [0.0, 0.068 * S]
    ], 12);
    const finial = makeMesh('binnacle_hood_finial', finialGeo, matBrass);
    finial.position.set(0, L.binnacleBaseY + L.binnacleH + L.rBinnacle * 1.16, -L.rBinnacle * 0.28);
    animGroup.add(finial);
    finialGeo.dispose();

    const lampBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0.0, 0.0], [0.032 * S, 0.0], [0.040 * S, 0.03 * S], [0.038 * S, 0.08 * S], [0.024 * S, 0.105 * S], [0.0, 0.115 * S]
    ], 14));
    const lensGeo = new THREE.SphereGeometry(0.026 * S, 12, 8);
    for (const [sx, sideTag, lensMat] of [[1, 'port', matNavPort], [-1, 'stbd', matNavStbd]]) {
      const lx = sx * (L.rBinnacle + 0.046 * S);
      const ly = L.binnacleBaseY + L.binnacleH * 0.65;
      const bracket = makeStrutBetween(`nav_bracket_${sideTag}`, [sx * (L.rBinnacle * 0.85), ly, 0], [lx, ly, 0], 0.013 * S, matIron, {
        embed: 0.015 * S, parent: animGroup
      });
      bracket.name = `nav_bracket_${sideTag}`;
      const lamp = markNamedPart(makeMesh(`nav_lamp_${sideTag}`, lampBodyGeo, matBrass));
      lamp.position.set(lx, ly - 0.042 * S, 0);
      animGroup.add(lamp);
      const lens = makeMesh(`nav_lens_${sideTag}`, lensGeo, lensMat, false);
      lens.position.set(lx, ly + 0.014 * S, 0.024 * S);
      animGroup.add(lens);
    }
    lampBodyGeo.dispose();
    lensGeo.dispose();
  }

  // 4. Starboard Asymmetric Feature: Articulated Telegraph Throttle Lever (lever_pivot)
  const quadPts = [
    [-0.085 * S, -0.025 * S], [0.085 * S, -0.025 * S], [0.075 * S, 0.045 * S],
    [0.035 * S, 0.085 * S], [-0.035 * S, 0.085 * S], [-0.075 * S, 0.045 * S]
  ];
  const quadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(quadPts, 0.048 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const quadMesh = markNamedPart(makeMesh('telegraph_quadrant', quadGeo, matIron));
  quadMesh.position.set(L.leverX, L.leverY, L.leverZ);
  animGroup.add(quadMesh);
  quadGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX - 0.018 * S, L.leverY, L.leverZ], {
    role: 'throttle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: 0.25
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [0.32, 0, 0] });

  const leverStem = makeStrutBetween('lever_arm_stem', [0, 0, 0], [-0.018 * S, 0.22 * S, 0], [0.014 * S, 0.011 * S], matBrass, {
    embedA: 0.012 * S, embedB: 0.010 * S, parent: leverOffset
  });
  leverStem.name = 'lever_arm_stem';

  const leverKnobGeo = makeLatheProfile([
    [0.0, -0.046 * S], [0.018 * S, -0.042 * S], [0.025 * S, 0.0], [0.018 * S, 0.042 * S], [0.0, 0.046 * S]
  ], 14);
  const leverKnob = markNamedPart(makeMesh('lever_grip_knob', leverKnobGeo, matKnob));
  leverKnob.rotation.z = Math.PI / 2;
  leverKnob.position.set(-0.048 * S, 0.22 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 5. Port Asymmetric Feature: Forged Iron Cleat & Coiled Harbor Rope
  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.09 * S, 0.026 * S], [0.09 * S, 0.026 * S], [0.055 * S, 0.0],
    [0.032 * S, -0.028 * S], [-0.032 * S, -0.028 * S], [-0.055 * S, 0.0]
  ], 0.034 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const cleatMesh = markNamedPart(makeMesh('port_mooring_cleat', cleatGeo, matIron));
  cleatMesh.position.set(L.cleatX, L.cleatY, 0);
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  const ropeCoilPts = [];
  const coilLoops = 18;
  for (let i = 0; i < coilLoops; i++) {
    const t = (i / coilLoops) * Math.PI * 2;
    ropeCoilPts.push([
      L.cleatX + 0.026 * S + Math.cos(t * 2) * 0.010 * S,
      L.cleatY - 0.105 * S + Math.sin(t) * 0.115 * S,
      Math.cos(t) * 0.072 * S
    ]);
  }
  const ropeGeo = makeTaperedTube(ropeCoilPts, 0.015 * S, 28, 8, { closed: true, profile: 'round' });
  const ropeMesh = markNamedPart(makeMesh('harbor_rope_coil', ropeGeo, matRope));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  // 6. Axle Bearing Shaft (Bridges Pedestal to Wheel Hub with Deep Embed)
  const shaftLen = L.wheelZ - L.pedestalD * 0.5 + 0.08 * S;
  const shaftGeo = makeLatheProfile([
    [0.0, 0.0],
    [L.rShaft * 1.65, 0.0],
    [L.rShaft * 1.65, 0.038 * S],
    [L.rShaft, 0.048 * S],
    [L.rShaft, shaftLen],
    [0.0, shaftLen]
  ], lodSeg(18, 12));
  const shaftMesh = markNamedPart(makeMesh('helm_axle_shaft', shaftGeo, matIron));
  shaftMesh.rotation.x = Math.PI / 2;
  shaftMesh.position.set(0, L.wheelCenterY, L.pedestalD * 0.5 - 0.035 * S);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // 7. Hero Ship's Wheel Assembly (rotor_pivot centered strictly on Z axle)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.wheelCenterY, L.wheelZ], {
    role: 'helm_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 0, spinAxis: 'z' }
  }));
  const wheelOffset = makeOffsetGroup(rotorPivot, 'wheel_turn_offset', { rot: [0, 0, 0] });

  // Central Turned Oak & Brass Hub
  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.0, -0.068 * S],
    [L.rHub * 0.84, -0.068 * S],
    [L.rHub * 1.04, -0.025 * S],
    [L.rHub * 1.06, 0.025 * S],
    [L.rHub * 0.88, 0.062 * S],
    [0.0, 0.062 * S]
  ], lodSeg(22, 14), null, 38));
  const hubMesh = markNamedPart(makeMesh('wheel_central_hub', hubGeo, matWheelWood));
  hubMesh.rotation.x = Math.PI / 2;
  wheelOffset.add(hubMesh);
  hubGeo.dispose();

  const rHubCap = L.rHub * 0.74;
  const hubCapGeo = new THREE.CylinderGeometry(rHubCap, rHubCap * 1.08, 0.024 * S, lodSeg(20, 14));
  const hubCap = markNamedPart(makeMesh('wheel_hub_brass_cap', hubCapGeo, matWheelBrass));
  hubCap.rotation.x = Math.PI / 2;
  hubCap.position.set(0, 0, 0.068 * S);
  wheelOffset.add(hubCap);
  hubCapGeo.dispose();

  const matAnchorDecal = makeCanvasDecal('mat_hub_anchor_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: '#2E2318',
      primaryColor: '#E6B84C',
      accentColor: '#FFF2C6'
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('wheel_hub_medallion', hubCap, matAnchorDecal, [rHubCap * 1.72, rHubCap * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: wheelOffset
  });

  // Main Wooden Felloe Rim + Front/Rear Brass Reinforcing Bands (stepped in Z to prevent Z-fighting)
  const rimGeo = new THREE.TorusGeometry(L.rWheel, L.rRimTube, lodSeg(14, 10), lodSeg(36, 24));
  const rimMesh = markNamedPart(makeMesh('wheel_outer_rim', rimGeo, matWheelWood));
  wheelOffset.add(rimMesh);
  rimGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rWheel, L.rRimTube * 0.44, 10, lodSeg(32, 20));
  for (const [bi, bz] of [['front', L.rRimTube * 0.86], ['rear', -L.rRimTube * 0.86]]) {
    const band = makeMesh(`wheel_rim_band_${bi}`, rimBandGeo, matWheelBrass);
    band.position.set(0, 0, bz);
    wheelOffset.add(band);
  }
  rimBandGeo.dispose();

  // Turned Baluster Spokes + Ergonomic Handles + Brass Ferrules + King Spoke Marker
  const spokeLen = L.rWheel + L.handleExt - L.rHub * 0.55;
  const rimFrac = (L.rWheel - L.rHub * 0.55) / spokeLen;
  const spokeGeo = makeLatheProfile([
    [0.0, 0.0],
    [0.019 * S, 0.0],
    [0.023 * S, spokeLen * 0.22],
    [0.015 * S, spokeLen * 0.48],
    [0.022 * S, spokeLen * (rimFrac - 0.06)],
    [0.018 * S, spokeLen * (rimFrac + 0.06)],
    [0.025 * S, spokeLen * 0.86],
    [0.022 * S, spokeLen * 0.96],
    [0.0, spokeLen]
  ], lodSeg(12, 8), null, 45);
  const ferruleGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.024 * S, 10);
  const rimBoltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (let i = 0; i < L.spokeCount; i++) {
    const ang = (i / L.spokeCount) * Math.PI * 2;
    const isKing = i === 0;
    const spoke = makeMesh(isKing ? 'wheel_king_spoke' : `wheel_spoke_${i}`, spokeGeo, matWheelWood);
    spoke.rotation.z = ang;
    spoke.position.set(-Math.sin(ang) * L.rHub * 0.55, Math.cos(ang) * L.rHub * 0.55, 0);
    wheelOffset.add(spoke);

    const rFer = L.rWheel + L.rRimTube * 1.12;
    const fer = makeMesh(`wheel_ferrule_${i}`, ferruleGeo, matWheelBrass);
    fer.rotation.z = ang;
    fer.position.set(-Math.sin(ang) * rFer, Math.cos(ang) * rFer, 0);
    wheelOffset.add(fer);

    const bolt = makeMesh(`wheel_rim_bolt_${i}`, rimBoltGeo, matWheelBrass);
    bolt.position.set(-Math.sin(ang) * L.rWheel, Math.cos(ang) * L.rWheel, L.rRimTube * 1.24);
    wheelOffset.add(bolt);

    if (isKing) {
      const kingRing = makeMesh('king_spoke_brass_band', new THREE.TorusGeometry(0.025 * S, 0.008 * S, 8, 14), matWheelBrass);
      kingRing.rotation.x = Math.PI / 2;
      kingRing.position.set(0, L.rWheel + L.handleExt * 0.72, 0);
      wheelOffset.add(kingRing);
    }
  }
  spokeGeo.dispose();
  ferruleGeo.dispose();
  rimBoltGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topStackY, L.hasBinnacleHood ? -L.rBinnacle * 0.28 : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cleatX + 0.04 * S, L.cleatY, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider([plinthMesh, pedMesh, binnacleBowl], {
    name: 'col_helm_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(wheelOffset, {
    name: 'col_ship_wheel',
    type: 'box',
    parentNode: rotorPivot,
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