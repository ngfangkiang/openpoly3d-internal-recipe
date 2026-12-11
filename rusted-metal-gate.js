// Asset: rusted_metal_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m double-leaf rusted wrought-iron gate with hinged leaves, weathered concrete pillars, optional iron archway, and post lanterns.
export const meta = {
  id: 'rusted_metal_gate',
  name: 'Rusted Metal Gate',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'boundary_barrier', 'customizable_colorway'],
  sceneTags: ['fence', 'gate', 'rusted', 'metal', 'industrial', 'abandoned', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular fence snap anchor facing -X',
    snap_right: 'Right 2.0m modular fence snap anchor facing +X',
    gate_latch_slot: 'Meeting stile latch loop for attaching padlocks or chain pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_oxide',
      options: ['iron_oxide', 'coastal_patina', 'industrial_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 2.0,
      max: 2.8,
      step: 0.2
    },
    picketCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasOverheadArch: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Rusted Iron Gate',
      values: { colorway: 'iron_oxide', accentColor: '', gateHeight: 2.4, picketCount: 4, hasOverheadArch: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Bare Yard Gate',
      values: { colorway: 'iron_oxide', accentColor: '', gateHeight: 2.0, picketCount: 3, hasOverheadArch: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Open Foundry Gate',
      values: { colorway: 'industrial_hazard', accentColor: '', gateHeight: 2.8, picketCount: 5, hasOverheadArch: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Lit Night Yard Gate',
      values: { colorway: 'coastal_patina', accentColor: '#FF9E2C', gateHeight: 2.6, picketCount: 4, hasOverheadArch: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Industrial Barrier',
      values: { colorway: 'industrial_hazard', accentColor: '#00E5FF', gateHeight: 2.2, picketCount: 5, hasOverheadArch: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'rusted_chainlink_fence_2m',
    'weathered_concrete_pillar_corner',
    'industrial_barbed_wire_section',
    'abandoned_security_booth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_oxide', 'coastal_patina', 'industrial_hazard'], 'iron_oxide');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateHeight = clamp(options.gateHeight, 2.0, 2.8, 2.4);
  const picketCount = clampInt(options.picketCount, 3, 5, 4);
  const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, gateHeight, picketCount, hasOverheadArch, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    iron_oxide: {
      iron: '#4C433F',
      rust: '#8C4527',
      steel: '#32373E',
      concrete: '#7A7E82',
      brass: '#C9963E',
      glow: '#FF9E2C',
      signBg: '#C8A334',
      signText: '#2A1D15'
    },
    coastal_patina: {
      iron: '#465456',
      rust: '#7A4D38',
      steel: '#2F3A3E',
      concrete: '#828A8B',
      brass: '#6E9E8D',
      glow: '#FFB347',
      signBg: '#A6B5AE',
      signText: '#24302E'
    },
    industrial_hazard: {
      iron: '#3E4249',
      rust: '#9A4A26',
      steel: '#292D34',
      concrete: '#6E7278',
      brass: '#D9A238',
      glow: '#00E5FF',
      signBg: '#D99B26',
      signText: '#1F2228'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_oxide;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    spanW: 2.0,
    gateH: gateHeight,
    pillarW: 0.26,
    pillarD: 0.26,
    dadoH: 0.36,
    dadoD: 0.32,
    capH: 0.14,
    capW: 0.276,
    capD: 0.31,
    curbH: 0.055,
    curbD: 0.24,
    clearHalfW: 0.74,
    hingeInsetX: 0.032,
    hingeZ: 0.025,
    leafGapHalf: 0.014,
    leafBotY: 0.10,
    kickTopY: 0.78,
    leafTopY: gateHeight - 0.18,
    stileW: 0.048,
    stileD: 0.044,
    railH: 0.046,
    rPicket: 0.013,
    rHinge: 0.017,
    rRivet: 0.009,
    archRise: 0.44,
    picketCount,
    hasOverheadArch: hasOverheadArch ? 1 : 0,
    smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
  });

  const pillarCenterX = L.spanW * 0.5 - L.pillarW * 0.5;
  const leafW = L.clearHalfW - L.hingeInsetX - L.leafGapHalf;

  const matConcrete = makeMat('mat_gate_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.89,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle',
    aoYRange: [0, L.gateH]
  });
  const matIron = makeMat('mat_gate_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.54,
    metalness: 0.46,
    hdrMetalness: 0.74,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matRust = makeMat('mat_gate_rust', 'secondary_trim', {
    color: pal.rust,
    roughness: 0.86,
    metalness: 0.14,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_gate_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#D8ECF4',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_oxide;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_concrete) matByName.mat_gate_concrete.color.set(p.concrete);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_rust) matByName.mat_gate_rust.color.set(p.rust);
    if (matByName.mat_gate_steel) matByName.mat_gate_steel.color.set(p.steel);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_glow) {
      matByName.mat_gate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gate_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_gate_glow, gHex, 1.55);
    }
  });

  // ---- Threshold curb & twin 2.0m grid-locked concrete pillars ----
  const curbGeo = makeRoundedBox(L.clearHalfW * 2.0, L.curbH, L.curbD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
  const curbMesh = markNamedPart(makeMesh('gate_threshold_curb', curbGeo, matConcrete));
  curbMesh.position.set(0, L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const shaftH = L.gateH - L.dadoH - L.capH;
  const dadoGeo = makeRoundedBox(L.pillarW, L.dadoH, L.dadoD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
  const shaftGeo = makeRoundedBox(L.pillarW, shaftH, L.pillarD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.018, { segments: 2, smoothness: L.smooth, taper: 0.90 }));
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW - 0.008, 0.044, L.pillarD + 0.022, 0.008, 1, L.smooth));
  const rustPlateGeo = makeRoundedBox(0.14, 0.22, 0.016, 0.006, 1, L.smooth);
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.095, 8);
  const pillarNodes = { l: [], r: [] };

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * pillarCenterX;

    const dado = markNamedPart(makeMesh(`pillar_dado_${tag}`, dadoGeo, matConcrete));
    dado.position.set(px, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const shaft = markNamedPart(makeMesh(`pillar_shaft_${tag}`, shaftGeo, matConcrete));
    shaft.position.set(px, L.dadoH + shaftH * 0.5, 0);
    animGroup.add(shaft);

    const cap = markNamedPart(makeMesh(`pillar_cap_${tag}`, capGeo, matRust));
    cap.position.set(sgn * (0.996 - L.capW * 0.5), L.gateH - L.capH * 0.5, 0);
    animGroup.add(cap);

    const band = makeMesh(`pillar_iron_band_${tag}`, bandGeo, matIron);
    band.position.set(sgn * (0.996 - (L.pillarW - 0.008) * 0.5), L.dadoH + shaftH * 0.72, 0);
    animGroup.add(band);

    const rustPatch = makeMesh(`pillar_rust_plate_${tag}`, rustPlateGeo, matRust);
    rustPatch.position.set(px, L.dadoH + 0.28 + (sgn > 0 ? 0.12 : 0), L.pillarD * 0.5 + 0.006);
    rustPatch.rotation.z = (rand() - 0.5) * 0.05;
    animGroup.add(rustPatch);

    pillarNodes[tag].push(dado, shaft, cap);

    // Mounted hinge knuckles bridging pillar inner face to leaf hinge axis
    for (const [hi, hy] of [[1, L.leafBotY + 0.24], [2, L.leafTopY - 0.22]]) {
      const bracket = makeMesh(`hinge_anchor_${tag}_${hi}`, makeRoundedBox(0.064, 0.048, 0.056, 0.008, 1, L.smooth), matSteel);
      bracket.position.set(sgn * (L.clearHalfW - 0.016), hy, L.hingeZ);
      animGroup.add(bracket);

      const barrel = makeMesh(`hinge_knuckle_${tag}_${hi}`, hingeBarrelGeo, matRust);
      barrel.position.set(sgn * (L.clearHalfW - L.hingeInsetX), hy, L.hingeZ);
      animGroup.add(barrel);
    }
  }
  dadoGeo.dispose(); shaftGeo.dispose(); capGeo.dispose(); bandGeo.dispose(); rustPlateGeo.dispose(); hingeBarrelGeo.dispose();

  // ---- Shared leaf geometries ----
  const leafSpanH = L.leafTopY - L.leafBotY;
  const innerSpanW = leafW - L.stileW * 2.0;
  const kickH = L.kickTopY - L.leafBotY - L.railH;
  const picketH = L.leafTopY - L.kickTopY;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, leafSpanH, L.stileD, 0.008, 1, L.smooth));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.016, L.railH, L.stileD - 0.006, 0.007, 1, L.smooth));
  const kickGeo = makeRecessedPanel(innerSpanW + 0.012, kickH, L.stileD - 0.010, 0.036, 0.010, 0.006, { upAxis: '+z' });
  const picketGeo = new THREE.CylinderGeometry(L.rPicket, L.rPicket * 1.08, picketH + 0.02, 8);
  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.095], [0.024, 0.026], [0.014, 0], [-0.014, 0], [-0.024, 0.026]],
    0.018, 0.004, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.044, L.stileD + 0.014, 0.006, 1, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rustStripGeo = makeRoundedBox(innerSpanW * 0.55, 0.085, 0.014, 0.005, 1, L.smooth);

  const matWarningSign = makeCanvasDecal('mat_gate_warning_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B2F18';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#7D3B1E';
    ctx2d.beginPath();
    ctx2d.arc(28, 28, 22, 0, Math.PI * 2);
    ctx2d.arc(w - 22, h - 24, 28, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.signText;
    ctx2d.fillRect(18, 20, w - 36, 36);
    ctx2d.fillStyle = pal.signBg;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RESTRICTED', w * 0.5, 38, w - 48);
    ctx2d.fillStyle = pal.signText;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('KEEP OUT', w * 0.5, 92, w - 44);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('SECTOR 04', w * 0.5, 130, w - 52);
  }, { width: 256, height: 160, roughness: 0.72, metalness: 0.18 });

  // ---- Build left (-X) and right (+X) articulated gate leaves ----
  const leafOffsets = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const dir = -sgn; // +1 for left leaf extending toward center, -1 for right leaf
    const pivotName = `door_${tag}_pivot`;
    const openAngle = sgn < 0 ? -openAmount * 1.48 : openAmount * 1.48;

    const leafPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * (L.clearHalfW - L.hingeInsetX), 0, L.hingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn < 0 ? { y: [-105, 0] } : { y: [0, 105] },
      defaultOpenRatio: openAmount
    }));
    const leafOff = makeOffsetGroup(leafPivot, `door_${tag}_open_offset`, { rot: [0, openAngle, 0] });
    leafOffsets[tag] = leafOff;

    const stileOuter = markNamedPart(makeMesh(`leaf_stile_outer_${tag}`, stileGeo, matIron));
    stileOuter.position.set(dir * (L.stileW * 0.5), L.leafBotY + leafSpanH * 0.5, 0);
    leafOff.add(stileOuter);

    const stileInner = markNamedPart(makeMesh(`leaf_stile_inner_${tag}`, stileGeo, matIron));
    stileInner.position.set(dir * (leafW - L.stileW * 0.5), L.leafBotY + leafSpanH * 0.5, 0);
    leafOff.add(stileInner);

    for (const [ri, ry] of [[1, L.leafBotY + L.railH * 0.5], [2, L.kickTopY], [3, L.leafTopY - L.railH * 0.5]]) {
      const rail = makeMesh(`leaf_rail_${tag}_${ri}`, railGeo, ri === 2 ? matRust : matIron);
      rail.position.set(dir * (leafW * 0.5), ry, 0);
      leafOff.add(rail);
    }

    const kickMesh = markNamedPart(makeMesh(`leaf_kickplate_${tag}`, kickGeo, matIron));
    kickMesh.position.set(dir * (leafW * 0.5), L.leafBotY + L.railH * 0.5 + kickH * 0.5, 0);
    leafOff.add(kickMesh);

    // Rust crust blotch on back/front of kick-plate
    const rustBlotch = makeMesh(`leaf_rust_patch_${tag}`, rustStripGeo, matRust);
    rustBlotch.position.set(dir * (leafW * 0.52), L.leafBotY + 0.16, sgn < 0 ? -0.017 : 0.017);
    rustBlotch.rotation.z = (rand() - 0.5) * 0.06;
    leafOff.add(rustBlotch);

    // Diagonal brace on back face of upper section for 4-view silhouette & structure
    makeStrutBetween(
      `leaf_diag_brace_${tag}`,
      [dir * (L.stileW * 0.7), L.kickTopY + 0.02, -0.014],
      [dir * (leafW - L.stileW * 0.7), L.leafTopY - 0.04, -0.014],
      [0.014, 0.014],
      matRust,
      { embed: 0.012, radialSeg: 8, parent: leafOff }
    );

    // Vertical iron pickets + forged spearhead finials
    for (let pi = 0; pi < L.picketCount; pi++) {
      const t = (pi + 1) / (L.picketCount + 1);
      const px = dir * (L.stileW + t * innerSpanW);
      const picketMat = (pi + (sgn > 0 ? 1 : 0)) % 2 === 0 ? matIron : matRust;
      const picket = makeMesh(`leaf_picket_${tag}_${pi + 1}`, picketGeo, picketMat);
      picket.position.set(px, L.kickTopY + picketH * 0.5, 0);
      picket.rotation.z = (rand() - 0.5) * 0.032;
      leafOff.add(picket);

      const spear = makeMesh(`leaf_spear_${tag}_${pi + 1}`, spearGeo, matSteel);
      spear.position.set(px, L.leafTopY - 0.01, 0);
      spear.rotation.z = (rand() - 0.5) * 0.04;
      leafOff.add(spear);
    }

    // Heavy forged strap hinges + domed rivets
    for (const [hi, hy] of [[1, L.leafBotY + 0.24], [2, L.leafTopY - 0.22]]) {
      const strap = makeMesh(`leaf_hinge_strap_${tag}_${hi}`, strapGeo, matSteel);
      strap.position.set(dir * 0.12, hy, 0);
      leafOff.add(strap);

      for (const [rv, rx] of [[1, 0.08], [2, 0.19]]) {
        const rivet = makeMesh(`leaf_strap_rivet_${tag}_${hi}_${rv}`, rivetGeo, matRust);
        rivet.position.set(dir * rx, hy, L.stileD * 0.5 + 0.008);
        leafOff.add(rivet);
      }
    }

    // Mount weathered warning sign on left leaf kickplate
    if (sgn < 0) {
      mountSurfaceDecal('gate_warning_plaque', kickMesh, matWarningSign, [0.32, 0.20], {
        face: '+z',
        offsetUV: [0, 0.03],
        surfaceOffset: 0.005,
        parent: leafOff
      });
    }
  }
  stileGeo.dispose(); railGeo.dispose(); kickGeo.dispose(); picketGeo.dispose();
  spearGeo.dispose(); strapGeo.dispose(); rivetGeo.dispose(); rustStripGeo.dispose();

  // ---- Asymmetric slide-bolt latch & weathered brass padlock on right leaf ----
  const latchY = L.kickTopY + 0.16;
  const latchPlate = markNamedPart(makeMesh('gate_latch_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.14, 0.022, 0.006, 1, L.smooth)), matSteel));
  latchPlate.position.set(-(leafW - L.stileW * 0.6), latchY, L.stileD * 0.5 + 0.008);
  leafOffsets.r.add(latchPlate);

  const slideBolt = makeMesh('gate_slide_bolt', new THREE.CylinderGeometry(0.011, 0.011, 0.16, 8), matRust);
  slideBolt.rotation.z = Math.PI * 0.5;
  slideBolt.position.set(-(leafW - 0.02), latchY + 0.02, L.stileD * 0.5 + 0.024);
  leafOffsets.r.add(slideBolt);

  const padlockBody = markNamedPart(makeMesh('gate_padlock_body', bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.072, 0.032, 0.010, 2, L.smooth)), matBrass));
  padlockBody.position.set(-(leafW - 0.012), latchY - 0.055, L.stileD * 0.5 + 0.032);
  padlockBody.rotation.z = 0.08;
  leafOffsets.r.add(padlockBody);

  const shackleGeo = new THREE.TorusGeometry(0.022, 0.006, 6, 12, Math.PI);
  const padlockShackle = makeMesh('gate_padlock_shackle', shackleGeo, matSteel);
  padlockShackle.position.set(-(leafW - 0.014), latchY - 0.018, L.stileD * 0.5 + 0.032);
  leafOffsets.r.add(padlockShackle);
  shackleGeo.dispose();

  // ---- Optional overhead wrought-iron arch & caged post lanterns ----
  if (hasOverheadArch) {
    const archPts = [];
    const archSamples = 13;
    const archSpanX = pillarCenterX - 0.04;
    for (let i = 0; i < archSamples; i++) {
      const u = i / (archSamples - 1);
      const ang = Math.PI * (1 - u);
      const ax = Math.cos(ang) * archSpanX;
      const ay = L.gateH - 0.04 + Math.sin(ang) * L.archRise;
      archPts.push([ax, ay, 0]);
    }
    const archOuterGeo = makeTaperedTube(archPts, 0.026, { tubularSeg: 18, radialSeg: 8, profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1] });
    const archOuter = markNamedPart(makeMesh('gate_overhead_arch', archOuterGeo, matIron));
    animGroup.add(archOuter);
    archOuterGeo.dispose();

    const archInnerPts = archPts.map(([ax, ay, az]) => [ax * 0.94, ay - 0.085, az]);
    const archInnerGeo = makeTaperedTube(archInnerPts, 0.016, { tubularSeg: 16, radialSeg: 8, profile: 'round' });
    const archInner = makeMesh('gate_arch_inner_rib', archInnerGeo, matRust);
    animGroup.add(archInner);
    archInnerGeo.dispose();

    for (const [si, sx] of [[1, -0.52], [2, -0.24], [3, 0.24], [4, 0.52]]) {
      const u = Math.max(0.08, Math.min(0.92, (sx + archSpanX) / (archSpanX * 2)));
      const ay = L.gateH - 0.04 + Math.sin(Math.PI * u) * L.archRise;
      makeStrutBetween(`gate_arch_strut_${si}`, [sx, ay - 0.085, 0], [sx, ay, 0], [0.010, 0.010], matSteel, { embed: 0.008, radialSeg: 6, parent: animGroup });
    }

    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.14, 0.08], [0.14, 0.08], [0.11, -0.05], [0, -0.11], [-0.11, -0.05]],
      0.030, 0.007, { axis: 'z', cornerRadius: 0.010, bevelSegments: 1 }
    ));
    const crest = markNamedPart(makeMesh('gate_arch_crest', crestGeo, matRust));
    crest.position.set(0, L.gateH - 0.04 + L.archRise - 0.02, 0);
    animGroup.add(crest);
    crestGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.036, 0.11, 0.008, 1, L.smooth));
    const lanternGlassGeo = new THREE.CylinderGeometry(0.042, 0.038, 0.12, 8);
    const lanternBulbGeo = makeFaceted(new THREE.OctahedronGeometry(0.026, 0));
    const lanternCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.072, 0], [0.072, 0], [0.024, 0.055], [-0.024, 0.055]],
      0.14, 0.008, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
    ));

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const lx = sgn * (0.996 - L.capW * 0.5);
      const baseY = L.gateH;

      const lBase = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matSteel);
      lBase.position.set(lx, baseY + 0.014, 0);
      animGroup.add(lBase);

      const lBulb = makeMesh(`lantern_bulb_${tag}`, lanternBulbGeo, matGlow, false);
      lBulb.position.set(lx, baseY + 0.085, 0);
      animGroup.add(lBulb);

      const lGlass = makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
      lGlass.position.set(lx, baseY + 0.088, 0);
      animGroup.add(lGlass);

      const lCap = markNamedPart(makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matRust));
      lCap.position.set(lx, baseY + 0.145, 0);
      animGroup.add(lCap);
    }
    lanternBaseGeo.dispose(); lanternGlassGeo.dispose(); lanternBulbGeo.dispose(); lanternCapGeo.dispose();
  }

  // ---- Standard modular snap sockets & analytical colliders ----
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('gate_latch_slot', leafOffsets.r, [-(leafW - 0.012), latchY - 0.02, L.stileD * 0.5 + 0.04], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(pillarNodes.l, { name: 'col_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pillarNodes.r, { name: 'col_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(leafOffsets.l, { name: 'col_gate_leaf_l', type: 'box', parentNode: leafOffsets.l, layer: 'mechanism' });
  addAutoCollider(leafOffsets.r, { name: 'col_gate_leaf_r', type: 'box', parentNode: leafOffsets.r, layer: 'mechanism' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}