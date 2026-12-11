// Asset: glass_pot | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized borosilicate glass simmer pot with cork trivet, brass rim collar, twin wood-grip handles,
// hinged domed glass lid (Zeroed Rest Pose lid_pivot), and toggleable simmering botanical broth.

export const meta = {
  id: 'glass_pot',
  name: 'Borosilicate Glass Pot',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['kitchen', 'cooking', 'glass', 'pot', 'simmer', 'crafting', 'vessel', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the glass pot cavity for broth, ingredients, or crafting pickups',
    top_stack: 'Top center of the domed glass lid finial for stacking small kitchen or crafting props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clear_amber',
      options: ['clear_amber', 'emerald_botanical', 'smoked_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasSimmerContents: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clear Amber Simmer Pot',
      values: { colorway: 'clear_amber', accentColor: '', potDiameter: 0.36, hasSimmerContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Smoked Saucepot',
      values: { colorway: 'smoked_obsidian', accentColor: '', potDiameter: 0.28, hasSimmerContents: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Botanical Stockpot',
      values: { colorway: 'emerald_botanical', accentColor: '', potDiameter: 0.48, hasSimmerContents: true, openAmount: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Warming Hearth Simmer Pot',
      values: { colorway: 'clear_amber', accentColor: '#FF9E2C', potDiameter: 0.38, hasSimmerContents: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Infusion Pot',
      values: { colorway: 'emerald_botanical', accentColor: '#00E5FF', potDiameter: 0.44, hasSimmerContents: false, openAmount: 0.7, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'wooden_cooking_ladle',
    'ceramic_spice_jar',
    'cast_iron_trivet',
    'glass_herb_infuser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clear_amber', 'emerald_botanical', 'smoked_obsidian'], 'clear_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potDiameter = clamp(options.potDiameter, 0.28, 0.48, 0.36);
  const hasSimmerContents = options.hasSimmerContents !== undefined ? Boolean(options.hasSimmerContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, potDiameter, hasSimmerContents, openAmount, nightMode, scale: scaleVal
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
    clear_amber: {
      glass: '#BCE6F7',
      trivet: '#B38556',
      wood: '#8C5B32',
      metal: '#D4A24C',
      iron: '#434B56',
      broth: '#E69B3A',
      herb: '#4C9A4A',
      citrus: '#F4C542',
      glow: '#FF9E2C'
    },
    emerald_botanical: {
      glass: '#AEE8D5',
      trivet: '#9C734B',
      wood: '#6E4726',
      metal: '#C8B074',
      iron: '#3B4548',
      broth: '#58A866',
      herb: '#2E6F40',
      citrus: '#E6D052',
      glow: '#3EE6A8'
    },
    smoked_obsidian: {
      glass: '#8DA4B8',
      trivet: '#6E5A49',
      wood: '#4E392B',
      metal: '#B8C4D0',
      iron: '#2F3540',
      broth: '#C95A3B',
      herb: '#5F8C4E',
      citrus: '#F09A3E',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clear_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPot = (potDiameter * 0.5) * S;
  const rBase = rPot * 0.84;
  const rRim = rPot * 0.95;
  const rInner = rPot * 0.86;
  const rTrivet = rBase + 0.028 * S;
  const trivetH = 0.026 * S;
  const potH = rPot * 1.18;
  const wallThick = 0.012 * S;
  const potBaseY = trivetH - 0.004 * S;
  const rimY = potBaseY + potH;
  const lidH = rPot * 0.42;
  const lidHingeY = rimY + 0.004 * S;
  const lidHingeZ = -(rRim + 0.014 * S);
  const rKnob = 0.032 * S;
  const knobH = 0.044 * S;
  const handleSpan = rPot * 0.36;
  const handleY = potBaseY + potH * 0.64;
  const rHandleTube = 0.011 * S;
  const brothY = potBaseY + potH * 0.62;

  const L = strictLayout({
    S, rPot, rBase, rRim, rInner, rTrivet, trivetH, potH, wallThick,
    potBaseY, rimY, lidH, lidHingeY, lidHingeZ, rKnob, knobH,
    handleSpan, handleY, rHandleTube, brothY,
    smoothness: roleProfile.smoothness
  });

  const matGlass = makeMat('mat_pot_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer',
    hdrClearcoat: 1.0,
    hdrClearcoatRoughness: 0.06
  });
  const matTrivet = makeMat('mat_pot_trivet', 'wood_natural', {
    color: pal.trivet,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matWood = makeMat('mat_pot_wood_grip', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matMetal = makeMat('mat_pot_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_pot_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matBroth = makeMat('mat_pot_broth', 'primary_surface', {
    color: pal.broth,
    roughness: 0.16,
    metalness: 0.06,
    emissive: pal.broth,
    emissiveIntensity: nightMode ? 0.42 : 0.08,
    dayEmissive: pal.broth,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });
  const matHerb = makeMat('mat_pot_herb', 'cloth_accent', {
    color: pal.herb,
    roughness: 0.64,
    metalness: 0.02
  });
  const matCitrus = makeMat('mat_pot_citrus', 'secondary_trim', {
    color: pal.citrus,
    roughness: 0.42,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_pot_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clear_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pot_glass) matByName.mat_pot_glass.color.set(p.glass);
    if (matByName.mat_pot_trivet) matByName.mat_pot_trivet.color.set(p.trivet);
    if (matByName.mat_pot_wood_grip) matByName.mat_pot_wood_grip.color.set(p.wood);
    if (matByName.mat_pot_metal) matByName.mat_pot_metal.color.set(p.metal);
    if (matByName.mat_pot_iron) matByName.mat_pot_iron.color.set(p.iron);
    if (matByName.mat_pot_herb) matByName.mat_pot_herb.color.set(p.herb);
    if (matByName.mat_pot_citrus) matByName.mat_pot_citrus.color.set(p.citrus);
    if (matByName.mat_pot_broth) {
      matByName.mat_pot_broth.color.set(p.broth);
      setDayEmissive(matByName.mat_pot_broth, p.broth, 0.08);
      setNightEmissive(matByName.mat_pot_broth, gHex, 0.42);
    }
    if (matByName.mat_pot_glow) {
      matByName.mat_pot_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pot_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_pot_glow, gHex, 1.35);
    }
  });

  // 1. Cork Trivet Base, Brass Feet & Subtle Warmer Ring
  const trivetGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rTrivet * 0.94, 0.004 * S],
    [L.rTrivet, 0.010 * S],
    [L.rTrivet, L.trivetH - 0.004 * S],
    [L.rTrivet * 0.96, L.trivetH],
    [L.rBase + 0.008 * S, L.trivetH],
    [L.rBase + 0.004 * S, L.trivetH - 0.006 * S],
    [0, L.trivetH - 0.006 * S]
  ], 28);
  const trivetMesh = markNamedPart(makeMesh('pot_trivet_base', trivetGeo, matTrivet));
  animGroup.add(trivetMesh);
  trivetGeo.dispose();

  const trivetRimGeo = new THREE.TorusGeometry(L.rTrivet + 0.002 * S, 0.0055 * S, 8, 28);
  const trivetRim = markNamedPart(makeMesh('pot_trivet_collar', trivetRimGeo, matMetal));
  trivetRim.rotation.x = Math.PI * 0.5;
  trivetRim.position.y = L.trivetH * 0.58;
  animGroup.add(trivetRim);
  trivetRimGeo.dispose();

  const warmerRingGeo = new THREE.TorusGeometry(L.rBase + 0.012 * S, 0.0045 * S, 8, 28);
  const warmerRing = markNamedPart(makeMesh('pot_warmer_ring', warmerRingGeo, matGlow, false));
  warmerRing.rotation.x = Math.PI * 0.5;
  warmerRing.position.y = L.trivetH + 0.001 * S;
  animGroup.add(warmerRing);
  warmerRingGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, L.smoothness));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`pot_trivet_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(Math.cos(ang) * (L.rTrivet * 0.78), 0.006 * S, Math.sin(ang) * (L.rTrivet * 0.78));
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Thermal Diffuser Disc & Sculpted Borosilicate Glass Vessel
  const diffuserGeo = makeLatheProfile([
    [0, L.potBaseY],
    [L.rBase * 0.96, L.potBaseY],
    [L.rBase * 0.98, L.potBaseY + 0.007 * S],
    [L.rBase * 0.94, L.potBaseY + 0.015 * S],
    [0, L.potBaseY + 0.015 * S]
  ], 28);
  const diffuserMesh = markNamedPart(makeMesh('pot_diffuser_base', diffuserGeo, matIron));
  animGroup.add(diffuserMesh);
  diffuserGeo.dispose();

  const glassBodyGeo = makeLatheProfile([
    [0, L.potBaseY + 0.004 * S],
    [L.rBase * 0.95, L.potBaseY + 0.004 * S],
    [L.rBase, L.potBaseY + 0.018 * S],
    [L.rPot * 0.98, L.potBaseY + L.potH * 0.24],
    [L.rPot, L.potBaseY + L.potH * 0.52],
    [L.rPot * 0.96, L.potBaseY + L.potH * 0.80],
    [L.rRim * 0.94, L.potBaseY + L.potH * 0.93],
    [L.rRim, L.rimY - 0.004 * S],
    [L.rRim * 0.985, L.rimY],
    [L.rRim - L.wallThick, L.rimY - 0.003 * S],
    [L.rInner, L.potBaseY + L.potH * 0.82],
    [L.rPot - L.wallThick, L.potBaseY + L.potH * 0.50],
    [L.rBase - L.wallThick * 1.1, L.potBaseY + 0.026 * S],
    [0, L.potBaseY + 0.020 * S]
  ], 32);
  const glassBodyMesh = markNamedPart(makeMesh('pot_glass_body', glassBodyGeo, matGlass, false));
  animGroup.add(glassBodyMesh);
  glassBodyGeo.dispose();

  // 3. Structural Rim Collar, Pouring Spout Accent & Rear Hinge Knuckle
  const rimCollarGeo = new THREE.TorusGeometry(L.rRim * 0.965, 0.009 * S, 10, 32);
  const rimCollar = markNamedPart(makeMesh('pot_rim_collar', rimCollarGeo, matMetal));
  rimCollar.rotation.x = Math.PI * 0.5;
  rimCollar.position.y = L.rimY - 0.015 * S;
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0.010 * S], [0.026 * S, 0.010 * S], [0.018 * S, -0.014 * S], [0, -0.024 * S], [-0.018 * S, -0.014 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const spoutAccent = markNamedPart(makeMesh('pot_front_spout_badge', spoutGeo, matMetal));
  spoutAccent.position.set(0, L.rimY - 0.018 * S, L.rRim * 0.965 + 0.004 * S);
  animGroup.add(spoutAccent);
  spoutGeo.dispose();

  const hingeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.028 * S, 0.026 * S, 0.005 * S, 1, L.smoothness));
  const hingeBlock = markNamedPart(makeMesh('pot_hinge_knuckle', hingeBlockGeo, matMetal));
  hingeBlock.position.set(0, L.rimY - 0.010 * S, L.lidHingeZ + 0.006 * S);
  animGroup.add(hingeBlock);
  hingeBlockGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.056 * S, 8);
  const hingePin = makeMesh('pot_hinge_pin', hingePinGeo, matIron);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 4. Twin Sculpted Side Handles with Brass Escutcheons & Turned Wood Grips
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.028 * S, 0.036 * S, 0.005 * S, 1, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const gripGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.012 * S, -0.026 * S],
    [0.016 * S, -0.014 * S],
    [0.0175 * S, 0],
    [0.016 * S, 0.014 * S],
    [0.012 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xAttachTop = sx * (L.rRim * 0.94);
    const xAttachBot = sx * (L.rPot * 0.97);
    const xOuter = sx * (L.rPot + L.handleSpan);

    const lugTop = makeMesh(`pot_handle_lug_top_${tag}`, lugGeo, matMetal);
    lugTop.position.set(xAttachTop, L.rimY - 0.016 * S, 0);
    animGroup.add(lugTop);

    const lugBot = makeMesh(`pot_handle_lug_bot_${tag}`, lugGeo, matMetal);
    lugBot.position.set(xAttachBot, L.handleY - 0.042 * S, 0);
    animGroup.add(lugBot);

    const handlePts = [
      [xAttachTop - sx * 0.008 * S, L.rimY - 0.016 * S, 0],
      [xOuter * 0.92, L.rimY - 0.004 * S, 0],
      [xOuter, L.handleY + 0.014 * S, 0],
      [xOuter * 0.97, L.handleY - 0.026 * S, 0],
      [xAttachBot - sx * 0.008 * S, L.handleY - 0.042 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rHandleTube, 18, 10, { capEnds: true });
    const handleMesh = markNamedPart(makeMesh(`pot_handle_${tag}`, handleGeo, matMetal));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const woodGrip = markNamedPart(makeMesh(`pot_handle_grip_${tag}`, gripGeo, matWood));
    woodGrip.position.set(xOuter, L.handleY - 0.006 * S, 0);
    woodGrip.rotation.z = sx * 0.14;
    animGroup.add(woodGrip);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`pot_handle_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      riv.position.set(xAttachTop + sx * 0.010 * S, L.rimY - 0.016 * S, sz * 0.011 * S);
      animGroup.add(riv);
    }
  }
  lugGeo.dispose();
  rivetGeo.dispose();
  gripGeo.dispose();

  // 5. Front Borosilicate Graduation Scale Decal
  const matScaleDecal = makeCanvasDecal('mat_pot_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    const labels = ['1.5L', '1.0L', '0.5L'];
    for (let i = 0; i < 3; i++) {
      const y = h * (0.24 + i * 0.26);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.22, y);
      ctx2d.lineTo(w * 0.56, y);
      ctx2d.stroke();
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(labels[i], w * 0.60, y, w * 0.34);
    }
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.10 });
  mountSurfaceDecal('pot_volume_scale', glassBodyMesh, matScaleDecal, [0.095 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Toggleable Simmering Botanical Broth & Ingredients
  if (hasSimmerContents) {
    const brothGeo = makeLatheProfile([
      [0, L.potBaseY + 0.021 * S],
      [L.rBase - L.wallThick - 0.008 * S, L.potBaseY + 0.021 * S],
      [L.rInner - 0.008 * S, L.potBaseY + L.potH * 0.34],
      [L.rInner - 0.007 * S, L.brothY - 0.004 * S],
      [L.rInner * 0.92, L.brothY + 0.003 * S],
      [0, L.brothY + 0.005 * S]
    ], 26);
    const brothMesh = markNamedPart(makeMesh('pot_simmer_broth', brothGeo, matBroth));
    animGroup.add(brothMesh);
    brothGeo.dispose();

    const sliceGeo = makeLatheProfile([
      [0, -0.004 * S],
      [0.032 * S, -0.004 * S],
      [0.034 * S, 0],
      [0.032 * S, 0.004 * S],
      [0, 0.004 * S]
    ], 14);
    const slicePlacements = [
      [-L.rInner * 0.36, L.rInner * 0.24, 0.12],
      [L.rInner * 0.34, -L.rInner * 0.18, -0.10],
      [-L.rInner * 0.05, -L.rInner * 0.38, 0.08]
    ];
    for (let i = 0; i < slicePlacements.length; i++) {
      const [sx, sz, tilt] = slicePlacements[i];
      const slice = makeMesh(`pot_citrus_slice_${i + 1}`, sliceGeo, matCitrus);
      slice.position.set(sx, L.brothY + 0.001 * S, sz);
      slice.rotation.set(tilt + (rand() - 0.5) * 0.06, i * 1.1, (rand() - 0.5) * 0.08);
      animGroup.add(slice);
    }
    sliceGeo.dispose();

    const leafGeo = makeSmoothBlob(0.016 * S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.6, scaleX: 1.45, scaleY: 0.38, scaleZ: 0.72, seed: 19
    });
    for (let i = 0; i < 2; i++) {
      const sgn = i === 0 ? 1 : -1;
      const stemGeo = makeTaperedTube([
        [sgn * L.rInner * 0.10, L.brothY - 0.012 * S, sgn * L.rInner * 0.08],
        [sgn * L.rInner * 0.26, L.brothY + 0.004 * S, sgn * L.rInner * 0.24],
        [sgn * L.rInner * 0.42, L.brothY + 0.010 * S, sgn * L.rInner * 0.12]
      ], [0.0045 * S, 0.0035 * S, 0.0022 * S], 10, 6, { capEnds: true });
      const stem = makeMesh(`pot_herb_stem_${i + 1}`, stemGeo, matHerb);
      animGroup.add(stem);
      stemGeo.dispose();

      const leaf = makeMesh(`pot_herb_leaf_${i + 1}`, leafGeo, matHerb);
      leaf.position.set(sgn * L.rInner * 0.32, L.brothY + 0.006 * S, sgn * L.rInner * 0.20);
      leaf.rotation.set(0.18, sgn * 0.9, -0.14);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const bubblePos = [
      [0.012 * S, 0.022 * S],
      [-0.028 * S, -0.010 * S],
      [0.036 * S, 0.018 * S],
      [-0.014 * S, 0.044 * S]
    ];
    for (let i = 0; i < bubblePos.length; i++) {
      const b = makeMesh(`pot_simmer_bead_${i + 1}`, bubbleGeo, matGlow, false);
      b.position.set(bubblePos[i][0], L.brothY + 0.002 * S, bubblePos[i][1]);
      animGroup.add(b);
    }
    bubbleGeo.dispose();
  }

  // 7. Articulated Hinged Domed Glass Lid (Zeroed Rest Pose lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.012 * S, 0.044 * S, 0.003 * S, 1, L.smoothness));
  const hingeStrap = markNamedPart(makeMesh('pot_lid_hinge_strap', strapGeo, matMetal));
  hingeStrap.position.set(0, 0.003 * S, 0.018 * S);
  lidOffset.add(hingeStrap);
  strapGeo.dispose();

  const lidRimGeo = new THREE.TorusGeometry(L.rRim * 0.975, 0.0085 * S, 10, 32);
  const lidRim = markNamedPart(makeMesh('pot_lid_rim', lidRimGeo, matMetal));
  lidRim.rotation.x = Math.PI * 0.5;
  lidRim.position.set(0, 0.003 * S, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const lidDomeGeo = makeLatheProfile([
    [0, L.lidH - 0.010 * S],
    [L.rRim * 0.28, L.lidH - 0.012 * S],
    [L.rRim * 0.64, L.lidH * 0.64],
    [L.rRim * 0.91, L.lidH * 0.14],
    [L.rRim * 0.96, 0.002 * S],
    [L.rRim * 0.975, 0.010 * S],
    [L.rRim * 0.92, L.lidH * 0.24],
    [L.rRim * 0.66, L.lidH * 0.74],
    [L.rRim * 0.30, L.lidH - 0.002 * S],
    [0, L.lidH]
  ], 32);
  const lidDome = markNamedPart(makeMesh('pot_lid_dome', lidDomeGeo, matGlass, false));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.85, 0],
    [L.rKnob * 0.68, L.knobH * 0.26],
    [L.rKnob * 0.56, L.knobH * 0.44],
    [L.rKnob, L.knobH * 0.74],
    [L.rKnob * 0.92, L.knobH * 0.94],
    [L.rKnob * 0.52, L.knobH],
    [0, L.knobH]
  ], 20);
  const lidKnob = markNamedPart(makeMesh('pot_lid_knob', knobGeo, matWood));
  lidKnob.position.set(0, L.lidH - 0.006 * S, lidCenterZ);
  lidOffset.add(lidKnob);
  knobGeo.dispose();

  const knobBezelGeo = new THREE.TorusGeometry(L.rKnob * 0.88, 0.005 * S, 8, 20);
  const knobBezel = makeMesh('pot_lid_knob_bezel', knobBezelGeo, matMetal);
  knobBezel.rotation.x = Math.PI * 0.5;
  knobBezel.position.set(0, L.lidH - 0.002 * S, lidCenterZ);
  lidOffset.add(knobBezel);
  knobBezelGeo.dispose();

  const tempGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const tempGem = markNamedPart(makeMesh('pot_lid_temp_gem', tempGemGeo, matGlow, false));
  tempGem.position.set(0, L.lidH + L.knobH - 0.002 * S, lidCenterZ);
  lidOffset.add(tempGem);
  tempGemGeo.dispose();

  const ventGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.013 * S, 0.007 * S],
    [0.009 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 14);
  const steamVent = markNamedPart(makeMesh('pot_lid_steam_vent', ventGeo, matMetal));
  steamVent.position.set(L.rRim * 0.44, L.lidH * 0.74, lidCenterZ + L.rRim * 0.30);
  steamVent.rotation.set(0.32, 0, -0.42);
  lidOffset.add(steamVent);
  ventGeo.dispose();

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.potBaseY + L.potH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.knobH + 0.008 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_glass_pot_body',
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