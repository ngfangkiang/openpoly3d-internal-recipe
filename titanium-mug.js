// Asset: titanium_mug | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Double-wall brushed titanium camp mug with hinged vented lid, twin folding butterfly wire handles,
// detachable ribbed silicone heat-guard sleeve, glossy hot brew interior, and night camp-locator accents.

export const meta = {
  id: 'titanium_mug',
  name: 'Titanium Camp Mug',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'camping_cookware', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'mug', 'titanium', 'cookware', 'prop', 'hiking'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside mug cavity for steam VFX, spoon, or camp brew pickups',
    top_stack: 'Top center of closed titanium lid for stacking small camp gear or spice tins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'raw_titanium',
      options: ['raw_titanium', 'anodized_cobalt', 'stealth_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mugHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasHeatSleeve: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Raw Titanium 450ml',
      values: { colorway: 'raw_titanium', accentColor: '', mugHeight: 0.36, hasHeatSleeve: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Espresso Cup',
      values: { colorway: 'stealth_obsidian', accentColor: '', mugHeight: 0.28, hasHeatSleeve: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Expedition Boil Pot',
      values: { colorway: 'anodized_cobalt', accentColor: '', mugHeight: 0.46, hasHeatSleeve: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Campfire Night Mug',
      values: { colorway: 'anodized_cobalt', accentColor: '#00E5FF', mugHeight: 0.38, hasHeatSleeve: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Ultralight Mug',
      values: { colorway: 'raw_titanium', accentColor: '#FF9E2C', mugHeight: 0.32, hasHeatSleeve: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'portable_camp_stove',
    'titanium_spork_set',
    'insulated_trail_flask',
    'foldable_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['raw_titanium', 'anodized_cobalt', 'stealth_obsidian'], 'raw_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mugHeight = clamp(options.mugHeight, 0.28, 0.46, 0.36);
  const hasHeatSleeve = options.hasHeatSleeve !== undefined ? Boolean(options.hasHeatSleeve) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mugHeight, hasHeatSleeve, openAmount, nightMode, scale: scaleVal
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
    raw_titanium: {
      titanium: '#B8C2CC',
      wire: '#CFD8E2',
      silicone: '#3A414A',
      brew: '#5C3820',
      foam: '#D9B99B',
      glow: '#FF9E2C'
    },
    anodized_cobalt: {
      titanium: '#3D6FA8',
      wire: '#D4A24C',
      silicone: '#2E343D',
      brew: '#4A2B18',
      foam: '#CFA986',
      glow: '#00E5FF'
    },
    stealth_obsidian: {
      titanium: '#4E5663',
      wire: '#8E99A8',
      silicone: '#4A6648',
      brew: '#6AA84F',
      foam: '#C8E6B5',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.raw_titanium;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseH = 0.022 * S;
  const bodyH = mugHeight * S;
  const rBody = 0.152 * S;
  const rBase = 0.144 * S;
  const rTop = 0.156 * S;
  const wallT = 0.016 * S;
  const rInner = rTop - wallT;
  const lipBulge = 0.010 * S;
  const floorT = 0.024 * S;
  const brewY = baseH + bodyH * 0.76;
  const rBrew = rInner - 0.003 * S;
  const sleeveY0 = baseH + bodyH * 0.19;
  const sleeveY1 = baseH + bodyH * 0.56;
  const rSleeve = rBody + 0.011 * S;
  const bracketY = baseH + bodyH * 0.52;
  const bracketH = bodyH * 0.54;
  const handlePinX = rBody + 0.015 * S;
  const handlePinZ = 0.024 * S;
  const handleReach = 0.118 * S;
  const rWire = 0.0075 * S;
  const lidThick = 0.026 * S;
  const rLid = rTop + lipBulge + 0.006 * S;
  const lidHingeY = baseH + bodyH + 0.006 * S;
  const lidHingeZ = -(rLid + 0.012 * S);
  const decalOffsetY = bodyH * 0.27;

  const L = strictLayout({
    S, baseH, bodyH, rBody, rBase, rTop, wallT, rInner, lipBulge, floorT,
    brewY, rBrew, sleeveY0, sleeveY1, rSleeve,
    bracketY, bracketH, handlePinX, handlePinZ, handleReach, rWire,
    lidThick, rLid, lidHingeY, lidHingeZ, decalOffsetY
  });

  const matTitanium = makeMat('mat_mug_titanium', 'metal_hardware', {
    color: pal.titanium,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.22,
    weathering: roleProfile.weatheringPreset
  });

  const matWire = makeMat('mat_mug_wire', 'metal_hardware', {
    color: pal.wire,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });

  const matSilicone = makeMat('mat_mug_silicone', 'secondary_trim', {
    color: pal.silicone,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.35
  });

  const matDarkVent = makeMat('mat_mug_vent_dark', 'metal_hardware', {
    color: '#252A32',
    roughness: 0.58,
    metalness: 0.35
  });

  const matBrew = makeMat('mat_mug_brew', 'primary_surface', {
    color: pal.brew,
    roughness: 0.10,
    metalness: 0.08,
    surfaceFinish: 'glossy'
  });

  const matFoam = makeMat('mat_mug_foam', 'cloth_accent', {
    color: pal.foam,
    roughness: 0.64,
    metalness: 0.02
  });

  const matGlow = makeMat('mat_mug_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.raw_titanium;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mug_titanium) matByName.mat_mug_titanium.color.set(p.titanium);
    if (matByName.mat_mug_wire) matByName.mat_mug_wire.color.set(p.wire);
    if (matByName.mat_mug_silicone) matByName.mat_mug_silicone.color.set(p.silicone);
    if (matByName.mat_mug_brew) matByName.mat_mug_brew.color.set(p.brew);
    if (matByName.mat_mug_foam) matByName.mat_mug_foam.color.set(p.foam);
    if (matByName.mat_mug_glow) {
      matByName.mat_mug_glow.color.set(gHex);
      setDayEmissive(matByName.mat_mug_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_mug_glow, gHex, 1.45);
    }
  });

  const segLathe = lodSeg(32, 18);

  // 1. Primary Double-Wall Watertight Titanium Mug Body
  const bodyProfile = [
    [0, 0],
    [L.rBase - 0.012 * S, 0],
    [L.rBase, 0.008 * S],
    [L.rBody, 0.028 * S],
    [L.rBody + 0.002 * S, L.bodyH * 0.55],
    [L.rTop, L.bodyH - 0.022 * S],
    [L.rTop + L.lipBulge, L.bodyH - 0.010 * S],
    [L.rTop + L.lipBulge * 0.45, L.bodyH],
    [L.rInner + 0.004 * S, L.bodyH],
    [L.rInner, L.bodyH - 0.014 * S],
    [L.rInner - 0.005 * S, L.floorT + 0.012 * S],
    [L.rInner - 0.016 * S, L.floorT],
    [0, L.floorT]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, segLathe, null, 42);
  const mugBody = markNamedPart(makeMesh('mug_body', bodyGeo, matTitanium));
  mugBody.position.set(0, L.baseH, 0);
  animGroup.add(mugBody);
  bodyGeo.dispose();

  // 2. Non-Slip Silicone Coaster Base Ring
  const baseProfile = [
    [0, 0],
    [L.rBase + 0.004 * S, 0],
    [L.rBase + 0.010 * S, L.baseH * 0.45],
    [L.rBase + 0.007 * S, L.baseH + 0.008 * S],
    [L.rBase - 0.014 * S, L.baseH + 0.008 * S],
    [0, L.baseH + 0.004 * S]
  ];
  const baseGeo = makeLatheProfile(baseProfile, segLathe, null, 38);
  const baseRing = markNamedPart(makeMesh('mug_base_ring', baseGeo, matSilicone));
  baseRing.position.set(0, 0, 0);
  animGroup.add(baseRing);
  baseGeo.dispose();

  // 3. Machined External Graduation Beads
  const gradGeo = new THREE.TorusGeometry(L.rBody + 0.003 * S, 0.0045 * S, 8, segLathe);
  for (const [idx, frac] of [[1, 0.68], [2, 0.86]]) {
    const ring = makeMesh(`mug_grad_ring_${idx}`, gradGeo, matWire);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, L.baseH + L.bodyH * frac, 0);
    animGroup.add(ring);
  }
  gradGeo.dispose();

  // 4. Glossy Interior Hot Brew & Crema Foam Swirl
  const brewGeo = makeLatheProfile([
    [0, 0],
    [L.rBrew, 0],
    [L.rBrew, 0.014 * S],
    [L.rBrew * 0.92, 0.018 * S],
    [0, 0.015 * S]
  ], segLathe, null, 35);
  const brewMesh = markNamedPart(makeMesh('mug_brew_surface', brewGeo, matBrew, false));
  brewMesh.position.set(0, L.brewY - 0.014 * S, 0);
  animGroup.add(brewMesh);
  brewGeo.dispose();

  const foamGeo = new THREE.TorusGeometry(L.rBrew * 0.56, 0.014 * S, 8, lodSeg(20, 12));
  const foamMesh = makeMesh('mug_brew_foam', foamGeo, matFoam, false);
  foamMesh.rotation.x = Math.PI / 2;
  foamMesh.scale.set(1.0, 1.0, 0.35);
  foamMesh.position.set(0.008 * S, L.brewY + 0.004 * S, 0.006 * S);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  // 5. Detachable Ribbed Silicone Heat-Guard Sleeve (Structure Knob)
  if (hasHeatSleeve) {
    const sleeveH = L.sleeveY1 - L.sleeveY0;
    const sleeveProfile = [
      [L.rBody - 0.004 * S, 0],
      [L.rSleeve - 0.003 * S, 0],
      [L.rSleeve, 0.010 * S],
      [L.rSleeve + 0.003 * S, sleeveH * 0.5],
      [L.rSleeve, sleeveH - 0.010 * S],
      [L.rSleeve - 0.003 * S, sleeveH],
      [L.rBody - 0.004 * S, sleeveH],
      [L.rBody - 0.004 * S, 0]
    ];
    const sleeveGeo = makeLatheProfile(sleeveProfile, segLathe, null, 36);
    const sleeveMesh = markNamedPart(makeMesh('mug_heat_sleeve', sleeveGeo, matSilicone));
    sleeveMesh.position.set(0, L.sleeveY0, 0);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const ribGeo = makeRoundedBox(0.014 * S, sleeveH * 0.72, 0.014 * S, 0.005 * S, 1, 2.4);
    const ribAngles = [-145, -110, -75, 145, 180, -35];
    for (const [ri, deg] of ribAngles.entries()) {
      const rad = (deg * Math.PI) / 180;
      const rib = makeMesh(`mug_sleeve_rib_${ri + 1}`, ribGeo, matSilicone);
      rib.position.set(
        Math.sin(rad) * (L.rSleeve + 0.002 * S),
        L.sleeveY0 + sleeveH * 0.5,
        Math.cos(rad) * (L.rSleeve + 0.002 * S)
      );
      rib.rotation.y = rad;
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const glowBandGeo = new THREE.TorusGeometry(L.rSleeve + 0.002 * S, 0.0045 * S, 8, segLathe);
    const glowBand = markNamedPart(makeMesh('mug_sleeve_glow_ring', glowBandGeo, matGlow, false));
    glowBand.rotation.x = Math.PI / 2;
    glowBand.position.set(0, L.sleeveY1 - 0.014 * S, 0);
    animGroup.add(glowBand);
    glowBandGeo.dispose();
  }

  // 6. Laser-Etched Front Capacity & Brand Decal (Unobstructed Upper Titanium Zone)
  const matScaleDecal = makeCanvasDecal('mat_mug_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#20262E';
    ctx2d.fillStyle = '#20262E';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.62);
    ctx2d.lineTo(w * 0.36, h * 0.22);
    ctx2d.lineTo(w * 0.46, h * 0.46);
    ctx2d.lineTo(w * 0.56, h * 0.26);
    ctx2d.lineTo(w * 0.72, h * 0.62);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TI-450 ML', w * 0.5, h * 0.88, w * 0.82);
    for (const [ty, tw] of [[0.28, 18], [0.46, 26], [0.64, 18]]) {
      ctx2d.fillRect(w * 0.82, h * ty, tw, 4);
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.35, alphaTest: 0.2 });

  mountSurfaceDecal('mug_scale_decal', mugBody, matScaleDecal, [0.145 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, L.decalOffsetY],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Spot-Welded Side Handle Bracket (+X Asymmetry) & Rivets
  const bracketPts = [
    [-0.036 * S, L.bracketH * 0.5],
    [0.036 * S, L.bracketH * 0.5],
    [0.042 * S, L.bracketH * 0.32],
    [0.042 * S, -L.bracketH * 0.32],
    [0.036 * S, -L.bracketH * 0.5],
    [-0.036 * S, -L.bracketH * 0.5],
    [-0.042 * S, -L.bracketH * 0.32],
    [-0.042 * S, L.bracketH * 0.32]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.022 * S, 0.004 * S, {
    axis: 'x',
    cornerRadius: 0.008 * S,
    bevelSegments: 1
  }));
  const bracketMesh = markNamedPart(makeMesh('mug_handle_bracket', bracketGeo, matTitanium));
  bracketMesh.position.set(L.rBody + 0.002 * S, L.bracketY, 0);
  animGroup.add(bracketMesh);
  bracketGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const rivetOffsets = [
    [L.bracketH * 0.36, 0.020 * S],
    [L.bracketH * 0.36, -0.020 * S],
    [-L.bracketH * 0.36, 0.020 * S],
    [-L.bracketH * 0.36, -0.020 * S]
  ];
  for (const [ri, [ry, rz]] of rivetOffsets.entries()) {
    const rivet = makeMesh(`mug_bracket_rivet_${ri + 1}`, rivetGeo, matWire);
    rivet.position.set(L.rBody + 0.014 * S, L.bracketY + ry, rz);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 8. Twin Articulated Butterfly Folding Wire Handles
  const pinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, L.bracketH * 0.88, 8);
  const handleHalfH = L.bracketH * 0.40;
  for (const [tag, sgn, limY] of [['f', 1, [-68, 12]], ['r', -1, [-12, 68]]]) {
    const pinMesh = makeMesh(`mug_handle_pin_${tag}`, pinGeo, matWire);
    pinMesh.position.set(L.handlePinX, L.bracketY, sgn * L.handlePinZ);
    animGroup.add(pinMesh);

    const hPivot = markNamedPart(mountPivotAtLocal(`handle_${tag}_pivot`, animGroup, [L.handlePinX, L.bracketY, sgn * L.handlePinZ], {
      role: 'handle_fold',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limY }
    }));

    const zTip = -sgn * (L.handlePinZ - 0.009 * S);
    const wirePts = [
      [0, handleHalfH, 0],
      [L.handleReach * 0.48, handleHalfH * 1.06, zTip * 0.45],
      [L.handleReach, handleHalfH * 0.72, zTip],
      [L.handleReach * 1.04, 0, zTip],
      [L.handleReach, -handleHalfH * 0.72, zTip],
      [L.handleReach * 0.48, -handleHalfH * 1.06, zTip * 0.45],
      [0, -handleHalfH, 0]
    ];
    const wireGeo = makeTaperedTube(wirePts, L.rWire, lodSeg(18, 12), 8, { profile: 'round', capEnds: true });
    const wireMesh = markNamedPart(makeMesh(`mug_handle_wire_${tag}`, wireGeo, matWire));
    hPivot.add(wireMesh);
    wireGeo.dispose();
  }
  pinGeo.dispose();

  // 9. Rear Hinge Knuckle Bridge (-Z) & Articulated Vented Titanium Lid
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.032 * S, 0.034 * S, 0.004 * S, 1, 2.4));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const ear = makeMesh(`mug_hinge_ear_${tag}`, earGeo, matTitanium);
    ear.position.set(sx * 0.022 * S, L.lidHingeY - 0.008 * S, L.lidHingeZ + 0.012 * S);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.068 * S, 10);
  const knuckle = markNamedPart(makeMesh('mug_hinge_knuckle', knuckleGeo, matWire));
  knuckle.rotation.z = Math.PI / 2;
  knuckle.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(knuckle);
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.4));
  const lidStrap = makeMesh('mug_lid_strap', lidStrapGeo, matTitanium);
  lidStrap.position.set(0, L.lidThick * 0.35, 0.014 * S);
  lidOffset.add(lidStrap);
  lidStrapGeo.dispose();

  const lidProfile = [
    [0, 0.003 * S],
    [L.rInner - 0.004 * S, 0.003 * S],
    [L.rInner - 0.002 * S, -0.008 * S],
    [L.rLid - 0.010 * S, -0.008 * S],
    [L.rLid, 0.002 * S],
    [L.rLid, L.lidThick * 0.72],
    [L.rLid - 0.012 * S, L.lidThick],
    [L.rLid * 0.78, L.lidThick],
    [L.rLid * 0.72, L.lidThick * 0.68],
    [0, L.lidThick * 0.68]
  ];
  const lidGeo = makeLatheProfile(lidProfile, segLathe, null, 38);
  const lidMesh = markNamedPart(makeMesh('mug_lid_cap', lidGeo, matTitanium));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rInner - 0.003 * S, 0.006 * S, 8, segLathe);
  const gasketMesh = makeMesh('mug_lid_gasket', gasketGeo, matSilicone);
  gasketMesh.rotation.x = Math.PI / 2;
  gasketMesh.position.set(0, -0.006 * S, lidCenterZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const ventGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.008 * S, 8);
  for (const [vi, vx] of [[1, -0.022], [2, 0], [3, 0.022]]) {
    const vent = makeMesh(`mug_lid_vent_${vi}`, ventGeo, matDarkVent, false);
    vent.position.set(vx * S, L.lidThick * 0.74, lidCenterZ + L.rLid * 0.62);
    lidOffset.add(vent);
  }
  ventGeo.dispose();

  const tabPts = [
    [-0.024 * S, L.lidThick * 0.62, lidCenterZ],
    [-0.028 * S, L.lidThick + 0.028 * S, lidCenterZ],
    [0, L.lidThick + 0.036 * S, lidCenterZ],
    [0.028 * S, L.lidThick + 0.028 * S, lidCenterZ],
    [0.024 * S, L.lidThick * 0.62, lidCenterZ]
  ];
  const tabGeo = makeTaperedTube(tabPts, 0.0055 * S, 12, 8, { profile: 'round', capEnds: true });
  const tabMesh = markNamedPart(makeMesh('mug_lid_tab', tabGeo, matWire));
  lidOffset.add(tabMesh);
  tabGeo.dispose();

  const beadGeo = makeRoundedBox(0.034 * S, 0.016 * S, 0.016 * S, 0.006 * S, 1, 2.4);
  const glowBead = markNamedPart(makeMesh('mug_lid_glow_bead', beadGeo, matGlow, false));
  glowBead.position.set(0, L.lidThick + 0.036 * S, lidCenterZ);
  lidOffset.add(glowBead);
  beadGeo.dispose();

  // Top-Down Circular Stamped Emblem Decal on Lid
  const matLidDecal = makeCanvasDecal('mat_mug_lid_emblem', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B323C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B323C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ULTRALIGHT TI', w * 0.5, h * 0.30, w * 0.62);
    ctx2d.fillText('CAMP SERIES', w * 0.5, h * 0.78, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.35, alphaTest: 0.2 });

  const emblemDia = L.rLid * 1.18;
  mountSurfaceDecal('mug_lid_emblem', lidMesh, matLidDecal, [emblemDia, emblemDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 10. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.brewY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.044 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_mug_body',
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