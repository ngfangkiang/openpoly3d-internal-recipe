// Asset: rubber_doorstop | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted heavy-duty molded rubber wedge doorstop with sloped grip treads, steel heel plate, and pull-ring handle.

export const meta = {
  id: 'rubber_doorstop',
  name: 'Heavy-Duty Rubber Doorstop',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'door_wedge', 'non_slip_prop', 'customizable_colorway'],
  sceneTags: ['doorstop', 'rubber', 'wedge', 'prop', 'interior', 'office', 'industrial', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper heel shoulder for stacking small tags, keys, or status markers',
    front_entry: 'Low-profile leading nose edge where a door bottom engages the wedge'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_charcoal',
      options: ['industrial_charcoal', 'safety_terracotta', 'mint_silicone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wedgeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.22,
      max: 0.40,
      step: 0.02
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasPullHandle: {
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
      label: 'Charcoal Heavy-Duty Wedge',
      values: { colorway: 'industrial_charcoal', accentColor: '', wedgeLength: 0.30, ribCount: 5, hasPullHandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Door Wedge',
      values: { colorway: 'mint_silicone', accentColor: '', wedgeLength: 0.22, ribCount: 3, hasPullHandle: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Jumbo Industrial Stopper',
      values: { colorway: 'safety_terracotta', accentColor: '', wedgeLength: 0.40, ribCount: 7, hasPullHandle: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Hi-Vis Night Safety Stopper',
      values: { colorway: 'industrial_charcoal', accentColor: '#FF9E2C', wedgeLength: 0.32, ribCount: 5, hasPullHandle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Terracotta Wedge',
      values: { colorway: 'safety_terracotta', accentColor: '#00E5FF', wedgeLength: 0.34, ribCount: 4, hasPullHandle: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_door_hinge',
    'spring_door_closer',
    'office_keycard_reader',
    'rubber_cable_ramp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_charcoal', 'safety_terracotta', 'mint_silicone'], 'industrial_charcoal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wedgeLength = clamp(options.wedgeLength, 0.22, 0.40, 0.30);
  const ribCount = clampInt(options.ribCount, 3, 7, 5);
  const hasPullHandle = options.hasPullHandle !== undefined ? Boolean(options.hasPullHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wedgeLength, ribCount, hasPullHandle, nightMode, scale: scaleVal
  });

  const PALETTES = {
    industrial_charcoal: { body: '#363C45', sole: '#20242A', steel: '#B8C4D0', darkMetal: '#3A414A', glow: '#FF9E2C' },
    safety_terracotta:   { body: '#C45338', sole: '#2A2322', steel: '#D4A24C', darkMetal: '#483832', glow: '#FFF2A6' },
    mint_silicone:       { body: '#4FA68A', sole: '#263632', steel: '#C8D4DE', darkMetal: '#394B47', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_charcoal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const wedgeL = wedgeLength * S;
  const wedgeW = 0.138 * S;
  const wedgeH = 0.096 * S;
  const noseH = 0.016 * S;
  const soleH = 0.012 * S;
  const bodyBaseY = soleH;
  const bodyH = wedgeH - soleH;
  const heelFlatL = 0.044 * S;
  const rampRunZ = wedgeL - heelFlatL;
  const slopeAngle = Math.atan2(bodyH - noseH, rampRunZ);
  const rRivet = 0.0065 * S;
  const rBolt = 0.011 * S;
  const rRing = 0.024 * S;
  const rPin = 0.0045 * S;

  const L = strictLayout({
    S, wedgeL, wedgeW, wedgeH, noseH, soleH, bodyBaseY, bodyH,
    heelFlatL, rampRunZ, slopeAngle, rRivet, rBolt, rRing, rPin
  });

  const matRubber = makeMat('mat_doorstop_rubber', 'primary_surface', {
    color: pal.body, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matSole = makeMat('mat_doorstop_sole', 'secondary_trim', {
    color: pal.sole, roughness: 0.90, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_doorstop_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_doorstop_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlow = makeMat('mat_doorstop_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_charcoal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_doorstop_rubber) matByName.mat_doorstop_rubber.color.set(p.body);
    if (matByName.mat_doorstop_sole) matByName.mat_doorstop_sole.color.set(p.sole);
    if (matByName.mat_doorstop_steel) matByName.mat_doorstop_steel.color.set(p.steel);
    if (matByName.mat_doorstop_dark_metal) matByName.mat_doorstop_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_doorstop_glow) {
      matByName.mat_doorstop_glow.color.set(gHex);
      setDayEmissive(matByName.mat_doorstop_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_doorstop_glow, gHex, 1.35);
    }
  });

  const halfL = L.wedgeL * 0.5;
  const soleGeo = makeRoundedBox(L.wedgeW - 0.012 * S, L.soleH + 0.004 * S, L.wedgeL - 0.014 * S, 0.004 * S, 2, roleProfile.smoothness);
  const soleMesh = markNamedPart(makeMesh('doorstop_sole_pad', soleGeo, matSole));
  soleMesh.position.set(0, L.soleH * 0.5 + 0.002 * S, 0);
  animGroup.add(soleMesh);
  soleGeo.dispose();

  const underGripGeo = makeRoundedBox(L.wedgeW - 0.028 * S, 0.005 * S, 0.022 * S, 0.002 * S, 1, 2.4);
  for (const [gi, gzFrac] of [[-0.32], [0.0], [0.32]].entries()) {
    const grip = makeMesh(`doorstop_sole_grip_${gi + 1}`, underGripGeo, matSole);
    grip.position.set(0, 0.0025 * S, gzFrac[0] * L.wedgeL);
    animGroup.add(grip);
  }
  underGripGeo.dispose();

  const wedgeProfile = [
    [-halfL, 0],
    [halfL, 0],
    [halfL, L.noseH],
    [-halfL + L.heelFlatL, L.bodyH],
    [-halfL, L.bodyH]
  ];
  const wedgeGeo = makeBeveledExtrude(wedgeProfile, L.wedgeW - 0.012 * S, 0.006 * S, {
    axis: 'x',
    cornerRadius: 0.007 * S,
    bevelSegments: 2,
    smoothBevel: true
  });
  const wedgeMesh = markNamedPart(makeMesh('doorstop_wedge_body', wedgeGeo, matRubber));
  wedgeMesh.position.set(0, L.bodyBaseY - 0.002 * S, 0);
  animGroup.add(wedgeMesh);
  wedgeGeo.dispose();

  const ribW = L.wedgeW - 0.024 * S;
  const ribH = 0.011 * S;
  const ribD = Math.min(0.022 * S, (L.rampRunZ / (ribCount + 1.5)) * 0.62);
  const ribGeo = makeRoundedBox(ribW, ribH, ribD, 0.0035 * S, 2, roleProfile.smoothness);
  const rampStartZ = halfL - 0.028 * S;
  const rampEndZ = -halfL + L.heelFlatL + 0.018 * S;

  for (let i = 0; i < ribCount; i++) {
    const t = ribCount === 1 ? 0.5 : i / (ribCount - 1);
    const rz = rampStartZ + (rampEndZ - rampStartZ) * t;
    const rampFrac = (halfL - rz) / L.rampRunZ;
    const surfaceY = L.bodyBaseY + L.noseH + (L.bodyH - L.noseH) * rampFrac;
    const rib = makeMesh(`doorstop_tread_rib_${i + 1}`, ribGeo, matSole);
    rib.position.set(0, surfaceY + 0.0015 * S, rz);
    rib.rotation.x = L.slopeAngle;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const sidePocketD = L.wedgeL * 0.38;
  const sidePocketH = L.bodyH * 0.44;
  const sidePocketThick = 0.018 * S;
  const sideBoltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6));
  const sideCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, sidePocketH * 0.42, 0.036 * S, 0.004 * S, 1, 2.5));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const faceAxis = sgn > 0 ? '+x' : '-x';
    const pocketGeo = makeRecessedPanel(sidePocketThick, sidePocketH, sidePocketD, 0.009 * S, 0.010 * S, 0.003 * S, { upAxis: faceAxis });
    const pocket = markNamedPart(makeMesh(`doorstop_side_grip_${tag}`, pocketGeo, matSole));
    pocket.position.set(sgn * (L.wedgeW * 0.5 - 0.004 * S), L.bodyBaseY + sidePocketH * 0.56, -halfL + sidePocketD * 0.5 + 0.026 * S);
    animGroup.add(pocket);
    pocketGeo.dispose();

    const sideCap = makeMesh(`doorstop_side_trim_${tag}`, sideCapGeo, matDarkMetal);
    sideCap.position.set(sgn * (L.wedgeW * 0.5 + 0.001 * S), L.bodyBaseY + sidePocketH * 0.56, -halfL + 0.045 * S);
    animGroup.add(sideCap);

    const bolt = makeMesh(`doorstop_side_bolt_${tag}`, sideBoltGeo, matSteel);
    bolt.rotation.z = Math.PI * 0.5;
    bolt.position.set(sgn * (L.wedgeW * 0.5 + 0.004 * S), L.bodyBaseY + sidePocketH * 0.56, -halfL + 0.045 * S);
    animGroup.add(bolt);
  }
  sideBoltGeo.dispose();
  sideCapGeo.dispose();

  const heelPlateW = L.wedgeW - 0.020 * S;
  const heelPlateH = L.bodyH - 0.016 * S;
  const heelPlateD = 0.014 * S;
  const heelPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(heelPlateW, heelPlateH, heelPlateD, 0.004 * S, 2, 2.6));
  const heelPlate = markNamedPart(makeMesh('doorstop_heel_plate', heelPlateGeo, matSteel));
  heelPlate.position.set(0, L.bodyBaseY + L.bodyH * 0.48, -halfL - 0.002 * S);
  animGroup.add(heelPlate);
  heelPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`doorstop_heel_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matDarkMetal);
      rv.position.set(
        sx * (heelPlateW * 0.39),
        L.bodyBaseY + L.bodyH * 0.48 + sy * (heelPlateH * 0.34),
        -halfL - heelPlateD * 0.5 - 0.001 * S
      );
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const glowBezelGeo = makeRoundedBox(L.wedgeW - 0.026 * S, 0.012 * S, L.heelFlatL * 0.58, 0.004 * S, 2, 2.5);
  const glowBezel = markNamedPart(makeMesh('doorstop_glow_bezel', glowBezelGeo, matDarkMetal));
  glowBezel.position.set(0, L.wedgeH + 0.002 * S, -halfL + L.heelFlatL * 0.48);
  animGroup.add(glowBezel);
  glowBezelGeo.dispose();

  const glowStripGeo = makeRoundedBox(L.wedgeW - 0.042 * S, 0.008 * S, L.heelFlatL * 0.34, 0.003 * S, 2, 2.5);
  const glowStrip = markNamedPart(makeMesh('doorstop_glow_strip', glowStripGeo, matGlow, false));
  glowStrip.position.set(0, L.wedgeH + 0.0065 * S, -halfL + L.heelFlatL * 0.48);
  animGroup.add(glowStrip);
  glowStripGeo.dispose();

  const matHeelDecal = makeCanvasDecal('mat_doorstop_heel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NON-SLIP GRIP', w * 0.5, h * 0.5, w - 56);
  }, { width: 512, height: 160, roughness: 0.38, metalness: 0.18 });
  mountSurfaceDecal('doorstop_heel_label', heelPlate, matHeelDecal, [heelPlateW * 0.62, heelPlateH * 0.36], {
    face: '-z',
    offsetUV: [0, hasPullHandle ? -heelPlateH * 0.22 : 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasPullHandle) {
    const bracketY = L.bodyBaseY + L.bodyH * 0.62;
    const bracketZ = -halfL - heelPlateD * 0.5;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.5));
    const bracket = markNamedPart(makeMesh('doorstop_handle_bracket', bracketGeo, matDarkMetal));
    bracket.position.set(0, bracketY, bracketZ - 0.004 * S);
    animGroup.add(bracket);
    bracketGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.016 * S, 0.022 * S, 0.003 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
      const lug = makeMesh(`doorstop_handle_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matSteel);
      lug.position.set(sgn * 0.018 * S, bracketY, bracketZ - 0.016 * S);
      animGroup.add(lug);
    }
    lugGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.048 * S, 8);
    const pin = makeMesh('doorstop_handle_pin', pinGeo, matSteel);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(0, bracketY, bracketZ - 0.022 * S);
    animGroup.add(pin);
    pinGeo.dispose();

    const loopPts = [
      [-0.016 * S, bracketY, bracketZ - 0.022 * S],
      [-0.024 * S, bracketY - 0.006 * S, bracketZ - 0.048 * S],
      [0,          bracketY - 0.010 * S, bracketZ - 0.060 * S],
      [0.024 * S,  bracketY - 0.006 * S, bracketZ - 0.048 * S],
      [0.016 * S,  bracketY, bracketZ - 0.022 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.0055 * S, 14, 8, { profile: 'round', capEnds: true });
    const pullLoop = markNamedPart(makeMesh('doorstop_pull_ring', loopGeo, matSteel));
    animGroup.add(pullLoop);
    loopGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.wedgeH + 0.010 * S, -halfL + L.heelFlatL * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.bodyBaseY + L.noseH * 0.5, halfL], [0, 0, 0], {
    accepts: ['vfx_impact']
  });
  addAutoCollider(animGroup, {
    name: 'col_doorstop_wedge',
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