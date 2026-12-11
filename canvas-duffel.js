// Asset: canvas_duffel | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'canvas_duffel',
  name: 'Canvas Duffel Bag',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'duffel', 'canvas', 'bag', 'luggage', 'gear', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the duffel main compartment for stowed camp gear or loot pickups',
    top_stack: 'Top center of closed duffel lid for stacking a lantern, map, or small prop',
    slot_1: 'Front webbing gear loop for attaching a camp mug, compass, or small tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_ranger',
      options: ['olive_ranger', 'khaki_expedition', 'navy_harbor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    hasGearAttachments: {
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
      label: 'Olive Ranger Duffel',
      values: { colorway: 'olive_ranger', accentColor: '', bagLength: 0.78, hasGearAttachments: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Harbor Weekender',
      values: { colorway: 'navy_harbor', accentColor: '', bagLength: 0.62, hasGearAttachments: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Expedition Pack',
      values: { colorway: 'khaki_expedition', accentColor: '', bagLength: 0.98, hasGearAttachments: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Camp Beacon Duffel',
      values: { colorway: 'navy_harbor', accentColor: '#FF9E2C', bagLength: 0.82, hasGearAttachments: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Clean Field Bag',
      values: { colorway: 'khaki_expedition', accentColor: '#00E5FF', bagLength: 0.90, hasGearAttachments: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_lantern',
    'rolled_sleeping_bag',
    'camping_thermos',
    'folded_camp_chair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_ranger', 'khaki_expedition', 'navy_harbor'], 'olive_ranger');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagLength = clamp(options.bagLength, 0.62, 0.98, 0.78);
  const hasGearAttachments = options.hasGearAttachments !== undefined ? Boolean(options.hasGearAttachments) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagLength, hasGearAttachments, openAmount, nightMode, scale: scaleVal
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
    olive_ranger: {
      canvas: '#556B45',
      leather: '#6E4326',
      webbing: '#3A4632',
      lining: '#D8C5A5',
      brass: '#D4A24C',
      iron: '#3A414A',
      blanket: '#C94B3B',
      accent: '#FF9E2C'
    },
    khaki_expedition: {
      canvas: '#B5986B',
      leather: '#5C371E',
      webbing: '#6E5A3E',
      lining: '#E3D4B8',
      brass: '#DDA94B',
      iron: '#3F444C',
      blanket: '#3B7A6E',
      accent: '#FF6B35'
    },
    navy_harbor: {
      canvas: '#394F6B',
      leather: '#7A4624',
      webbing: '#273548',
      lining: '#D6CFC0',
      brass: '#D8A64E',
      iron: '#343B44',
      blanket: '#D17A36',
      accent: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_ranger;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bagW = bagLength * S;
  const bagD = 0.38 * S;
  const footH = 0.020 * S;
  const bottomH = 0.048 * S;
  const bodyH = 0.26 * S;
  const wallT = 0.040 * S;
  const endCapT = 0.044 * S;
  const lidH = 0.072 * S;
  const archH = 0.088 * S;
  const bodyCenterY = footH + bottomH * 0.65 + bodyH * 0.5;
  const lidHingeY = bodyCenterY + bodyH * 0.5;
  const lidHingeZ = -bagD * 0.5;
  const cavityFloorY = bodyCenterY + bodyH * 0.5 - bodyH * 0.72;
  const strapX = bagW * 0.25;
  const rFoot = 0.022 * S;
  const rRivet = 0.0085 * S;
  const rRing = 0.024 * S;
  const rRoll = 0.064 * S;
  const rCanteen = 0.042 * S;
  const L = strictLayout({
    S, bagW, bagD, footH, bottomH, bodyH, wallT, endCapT,
    lidH, archH, bodyCenterY, lidHingeY, lidHingeZ, cavityFloorY,
    strapX, rFoot, rRivet, rRing, rRoll, rCanteen,
    hasGearAttachments
  });

  const smoothVal = roleProfile.smoothness || 2.3;
  const matCanvas = makeMat('mat_duffel_canvas', 'primary_surface', {
    color: pal.canvas,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matLeather = makeMat('mat_duffel_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.70,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matWebbing = makeMat('mat_duffel_webbing', 'cloth_accent', {
    color: pal.webbing,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matLining = makeMat('mat_duffel_lining', 'cloth_accent', {
    color: pal.lining,
    roughness: 0.84,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth'
  });
  const matBlanket = makeMat('mat_duffel_blanket', 'cloth_accent', {
    color: pal.blanket,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_duffel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_duffel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matAccent = makeMat('mat_duffel_accent', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.16,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_ranger;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_duffel_canvas) matByName.mat_duffel_canvas.color.set(p.canvas);
    if (matByName.mat_duffel_leather) matByName.mat_duffel_leather.color.set(p.leather);
    if (matByName.mat_duffel_webbing) matByName.mat_duffel_webbing.color.set(p.webbing);
    if (matByName.mat_duffel_lining) matByName.mat_duffel_lining.color.set(p.lining);
    if (matByName.mat_duffel_blanket) matByName.mat_duffel_blanket.color.set(p.blanket);
    if (matByName.mat_duffel_brass) matByName.mat_duffel_brass.color.set(p.brass);
    if (matByName.mat_duffel_iron) matByName.mat_duffel_iron.color.set(p.iron);
    if (matByName.mat_duffel_accent) {
      matByName.mat_duffel_accent.color.set(aHex);
      setDayEmissive(matByName.mat_duffel_accent, aHex, 0.18);
      setNightEmissive(matByName.mat_duffel_accent, aHex, 1.35);
    }
  });

  // 1. Waterproof Leather Bottom & Brass Stud Feet
  const bottomGeo = makeRoundedBox(L.bagW * 0.96, L.bottomH, L.bagD * 0.95, 0.022 * S, {
    segments: 2, smoothness: smoothVal
  });
  const bottomMesh = markNamedPart(makeMesh('duffel_bottom_base', bottomGeo, matLeather));
  bottomMesh.position.set(0, L.footH + L.bottomH * 0.5, 0);
  animGroup.add(bottomMesh);
  bottomGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.72, 0],
    [L.rFoot, L.footH * 0.55],
    [L.rFoot * 0.85, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`duffel_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.bagW * 0.38), 0, sz * (L.bagD * 0.34));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Main Canvas Duffel Body (Hollow Upward Cavity) + Sculpted Barrel End Caps
  const bodyGeo = makeRecessedPanel(L.bagW, L.bodyH, L.bagD, L.wallT, L.bodyH * 0.72, 0.036 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('duffel_body', bodyGeo, matCanvas));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const linerGeo = makeRoundedBox(L.bagW - L.wallT * 2.15, 0.020 * S, L.bagD - L.wallT * 2.15, 0.008 * S, {
    segments: 1, smoothness: 2.6
  });
  const linerMesh = makeMesh('duffel_interior_liner', linerGeo, matLining);
  linerMesh.position.set(0, L.cavityFloorY + 0.010 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const endCapGeo = makeRoundedBox(L.endCapT, L.bodyH * 0.90, L.bagD * 0.90, 0.020 * S, {
    segments: 2, smoothness: smoothVal
  });
  const endPipingPts = [];
  const pipeSegs = 16;
  for (let i = 0; i < pipeSegs; i++) {
    const a = (i / pipeSegs) * Math.PI * 2;
    const py = Math.sin(a) * (L.bodyH * 0.45);
    const pz = Math.cos(a) * (L.bagD * 0.45);
    endPipingPts.push([0, py, pz]);
  }
  const endPipingGeo = makeTaperedTube(endPipingPts, 0.010 * S, 20, 8, { closed: true, profile: 'round' });
  const endTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 8, 14);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const endCap = markNamedPart(makeMesh(`duffel_end_cap_${sideTag}`, endCapGeo, matCanvas));
    endCap.position.set(sx * (L.bagW * 0.5 + L.endCapT * 0.22), L.bodyCenterY, 0);
    animGroup.add(endCap);

    const piping = makeMesh(`duffel_end_piping_${sideTag}`, endPipingGeo, matLeather);
    piping.position.set(sx * (L.bagW * 0.5 - 0.004 * S), L.bodyCenterY, 0);
    animGroup.add(piping);

    const dTab = makeMesh(`duffel_dring_tab_${sideTag}`, endTabGeo, matLeather);
    dTab.position.set(sx * (L.bagW * 0.5 + L.endCapT * 0.68), L.bodyCenterY + L.bodyH * 0.24, 0);
    animGroup.add(dTab);

    const dRing = markNamedPart(makeMesh(`duffel_dring_${sideTag}`, ringGeo, matBrass));
    dRing.position.set(sx * (L.bagW * 0.5 + L.endCapT * 0.82), L.bodyCenterY + L.bodyH * 0.24, 0);
    dRing.rotation.y = Math.PI * 0.5;
    animGroup.add(dRing);

    const endRivet = makeMesh(`duffel_end_rivet_${sideTag}`, rivetGeo, matBrass);
    endRivet.position.set(sx * (L.bagW * 0.5 + L.endCapT * 0.78), L.bodyCenterY + L.bodyH * 0.30, 0);
    animGroup.add(endRivet);
  }
  endCapGeo.dispose();
  endPipingGeo.dispose();
  endTabGeo.dispose();

  // 3. Wrap-Around Webbing Cinch Straps + Sculpted Carry Handles
  const wrapPts = [
    [0, L.lidHingeY - 0.015 * S, L.bagD * 0.5 + 0.006 * S],
    [0, L.bodyCenterY, L.bagD * 0.5 + 0.009 * S],
    [0, L.footH + 0.010 * S, L.bagD * 0.44],
    [0, L.footH + 0.004 * S, 0],
    [0, L.footH + 0.010 * S, -L.bagD * 0.44],
    [0, L.bodyCenterY, -L.bagD * 0.5 - 0.009 * S],
    [0, L.lidHingeY - 0.015 * S, -L.bagD * 0.5 - 0.006 * S]
  ];
  const wrapStrapGeo = makeTaperedTube(wrapPts, 0.022 * S, 20, 8, {
    profile: 'strap', aspect: 0.22, normalHint: [1, 0, 0]
  });
  const anchorPatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.016 * S, 0.006 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`duffel_wrap_strap_${sideTag}`, wrapStrapGeo, matWebbing);
    strap.position.set(sx * L.strapX, 0, 0);
    animGroup.add(strap);

    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const patch = makeMesh(`duffel_handle_patch_${sideTag}_${fbTag}`, anchorPatchGeo, matLeather);
      patch.position.set(sx * L.strapX, L.lidHingeY - 0.052 * S, sz * (L.bagD * 0.5 + 0.008 * S));
      animGroup.add(patch);

      const rv = makeMesh(`duffel_handle_rivet_${sideTag}_${fbTag}`, rivetGeo, matBrass);
      rv.position.set(sx * L.strapX, L.lidHingeY - 0.052 * S, sz * (L.bagD * 0.5 + 0.016 * S));
      animGroup.add(rv);
    }
  }
  wrapStrapGeo.dispose();
  anchorPatchGeo.dispose();

  // Front upright carry handle (leans gently forward +Z)
  const frontHandlePts = [
    [-L.strapX, L.lidHingeY - 0.048 * S, L.bagD * 0.5 + 0.012 * S],
    [-L.strapX * 0.82, L.lidHingeY + 0.068 * S, L.bagD * 0.5 + 0.042 * S],
    [0, L.lidHingeY + 0.118 * S, L.bagD * 0.5 + 0.058 * S],
    [L.strapX * 0.82, L.lidHingeY + 0.068 * S, L.bagD * 0.5 + 0.042 * S],
    [L.strapX, L.lidHingeY - 0.048 * S, L.bagD * 0.5 + 0.012 * S]
  ];
  const frontHandleGeo = makeTaperedTube(frontHandlePts, 0.015 * S, 18, 8, {
    profile: 'strap', aspect: 0.36, normalHint: [0, 0, 1]
  });
  const frontHandle = markNamedPart(makeMesh('duffel_handle_front', frontHandleGeo, matWebbing));
  animGroup.add(frontHandle);
  frontHandleGeo.dispose();

  const gripWrapGeo = makeLatheProfile([
    [0, -0.068 * S],
    [0.017 * S, -0.065 * S],
    [0.021 * S, -0.040 * S],
    [0.022 * S, 0],
    [0.021 * S, 0.040 * S],
    [0.017 * S, 0.065 * S],
    [0, 0.068 * S]
  ], 10);
  const frontGrip = makeMesh('duffel_handle_grip_front', gripWrapGeo, matLeather);
  frontGrip.rotation.z = Math.PI * 0.5;
  frontGrip.position.set(0, L.lidHingeY + 0.118 * S, L.bagD * 0.5 + 0.058 * S);
  animGroup.add(frontGrip);

  // Back carry handle draped neatly down along back wall so hinged lid sweeps 100% clear
  const backHandlePts = [
    [-L.strapX, L.lidHingeY - 0.048 * S, -L.bagD * 0.5 - 0.012 * S],
    [-L.strapX * 0.78, L.bodyCenterY - 0.015 * S, -L.bagD * 0.5 - 0.036 * S],
    [0, L.bodyCenterY - 0.058 * S, -L.bagD * 0.5 - 0.044 * S],
    [L.strapX * 0.78, L.bodyCenterY - 0.015 * S, -L.bagD * 0.5 - 0.036 * S],
    [L.strapX, L.lidHingeY - 0.048 * S, -L.bagD * 0.5 - 0.012 * S]
  ];
  const backHandleGeo = makeTaperedTube(backHandlePts, 0.015 * S, 18, 8, {
    profile: 'strap', aspect: 0.36, normalHint: [0, 0, -1]
  });
  const backHandle = markNamedPart(makeMesh('duffel_handle_back', backHandleGeo, matWebbing));
  animGroup.add(backHandle);
  backHandleGeo.dispose();

  const backGrip = makeMesh('duffel_handle_grip_back', gripWrapGeo, matLeather);
  backGrip.rotation.z = Math.PI * 0.5;
  backGrip.position.set(0, L.bodyCenterY - 0.058 * S, -L.bagD * 0.5 - 0.044 * S);
  animGroup.add(backGrip);
  gripWrapGeo.dispose();

  // Back luggage trolley pass-through sleeve (back_34 detail)
  const backSleeveGeo = makeRoundedBox(L.bagW * 0.44, 0.072 * S, 0.014 * S, 0.005 * S, 1, 2.8);
  const backSleeve = makeMesh('duffel_back_sleeve', backSleeveGeo, matLeather);
  backSleeve.position.set(0, L.bodyCenterY + 0.018 * S, -L.bagD * 0.5 - 0.008 * S);
  animGroup.add(backSleeve);
  backSleeveGeo.dispose();

  // 4. Asymmetric Draped Shoulder Strap (loops from left D-ring around front-right floor edge to right D-ring)
  const shoulderPts = [
    [L.bagW * 0.5 + L.endCapT * 0.82, L.bodyCenterY + L.bodyH * 0.24, 0],
    [L.bagW * 0.5 + 0.062 * S, L.bodyCenterY + 0.010 * S, L.bagD * 0.34],
    [L.bagW * 0.36, 0.022 * S, L.bagD * 0.5 + 0.085 * S],
    [0.04 * S, 0.018 * S, L.bagD * 0.5 + 0.115 * S],
    [-L.bagW * 0.32, 0.024 * S, L.bagD * 0.5 + 0.090 * S],
    [-L.bagW * 0.5 - 0.068 * S, L.bodyCenterY - 0.012 * S, L.bagD * 0.30],
    [-L.bagW * 0.5 - L.endCapT * 0.82, L.bodyCenterY + L.bodyH * 0.24, 0]
  ];
  const shoulderStrapGeo = makeTaperedTube(shoulderPts, 0.018 * S, 28, 8, {
    profile: 'strap', aspect: 0.24, normalHint: [0, 1, 0]
  });
  const shoulderStrap = markNamedPart(makeMesh('duffel_shoulder_strap', shoulderStrapGeo, matWebbing));
  animGroup.add(shoulderStrap);
  shoulderStrapGeo.dispose();

  const shoulderPadGeo = makeRoundedBox(0.15 * S, 0.024 * S, 0.056 * S, 0.010 * S, { segments: 2, smoothness: 2.3 });
  const shoulderPad = markNamedPart(makeMesh('duffel_shoulder_pad', shoulderPadGeo, matLeather));
  shoulderPad.position.set(0.04 * S, 0.020 * S, L.bagD * 0.5 + 0.115 * S);
  shoulderPad.rotation.y = -0.08;
  animGroup.add(shoulderPad);
  shoulderPadGeo.dispose();

  // 5. Front Woven Expedition Patch Decal (mountSurfaceDecal)
  const matBrandPatch = makeCanvasDecal('mat_duffel_brand_patch', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6D6B8';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.64);
    ctx2d.lineTo(w * 0.38, h * 0.24);
    ctx2d.lineTo(w * 0.52, h * 0.52);
    ctx2d.lineTo(w * 0.62, h * 0.34);
    ctx2d.lineTo(w * 0.78, h * 0.64);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP 04', w * 0.5, h * 0.80, w - 32);
  }, { width: 256, height: 128, roughness: 0.76, metalness: 0.04 });
  mountSurfaceDecal('duffel_front_brand_patch', bodyMesh, matBrandPatch, [0.16 * S, 0.080 * S], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Interior Stowed Gear (visible inside hollow cavity when lid opens)
  const foldedSweaterGeo = makeRoundedBox(L.bagW * 0.38, 0.078 * S, L.bagD * 0.56, 0.022 * S, {
    segments: 2, smoothness: 2.2
  });
  const foldedSweater = markNamedPart(makeMesh('duffel_stowed_sweater', foldedSweaterGeo, matBlanket));
  foldedSweater.position.set(-L.bagW * 0.16, L.cavityFloorY + 0.056 * S, 0.008 * S);
  foldedSweater.rotation.y = (rand() - 0.5) * 0.12;
  animGroup.add(foldedSweater);
  foldedSweaterGeo.dispose();

  // 7. Structure Knob: hasGearAttachments (Side Pocket, Rolled Bedroll, Carabiner Beacon, Stowed Canteen)
  if (L.hasGearAttachments) {
    // Left (+X) zippered side utility pocket
    const sidePocketGeo = makeRoundedBox(0.058 * S, L.bodyH * 0.62, L.bagD * 0.64, 0.018 * S, {
      segments: 2, smoothness: smoothVal
    });
    const sidePocket = markNamedPart(makeMesh('duffel_side_pocket_l', sidePocketGeo, matCanvas));
    sidePocket.position.set(L.bagW * 0.5 + L.endCapT * 0.65, L.bodyCenterY - 0.022 * S, 0);
    animGroup.add(sidePocket);
    sidePocketGeo.dispose();

    const pocketFlapGeo = makeRoundedBox(0.024 * S, 0.046 * S, L.bagD * 0.66, 0.008 * S, 1, 2.5);
    const pocketFlap = makeMesh('duffel_side_pocket_flap_l', pocketFlapGeo, matLeather);
    pocketFlap.position.set(L.bagW * 0.5 + L.endCapT * 0.65 + 0.024 * S, L.bodyCenterY + L.bodyH * 0.18, 0);
    animGroup.add(pocketFlap);
    pocketFlapGeo.dispose();

    const pocketSnap = makeMesh('duffel_side_pocket_snap_l', rivetGeo, matBrass);
    pocketSnap.position.set(L.bagW * 0.5 + L.endCapT * 0.65 + 0.036 * S, L.bodyCenterY + L.bodyH * 0.16, 0);
    animGroup.add(pocketSnap);

    // Right (-X) strapped camp bedroll (elevated cleanly above y = 0)
    const rollLen = L.bagD * 0.86;
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5],
      [L.rRoll * 0.86, -rollLen * 0.5],
      [L.rRoll, -rollLen * 0.42],
      [L.rRoll * 0.96, 0],
      [L.rRoll, rollLen * 0.42],
      [L.rRoll * 0.86, rollLen * 0.5],
      [0, rollLen * 0.5]
    ], 14);
    const bedroll = markNamedPart(makeMesh('duffel_side_bedroll_r', rollGeo, matBlanket));
    bedroll.rotation.x = Math.PI * 0.5;
    bedroll.position.set(-L.bagW * 0.5 - L.endCapT * 0.45 - L.rRoll * 0.78, L.bodyCenterY - 0.010 * S, 0);
    animGroup.add(bedroll);
    rollGeo.dispose();

    const cinchGeo = new THREE.TorusGeometry(L.rRoll + 0.005 * S, 0.009 * S, 8, 16);
    for (const [ci, cz] of [[1, -rollLen * 0.26], [2, rollLen * 0.26]]) {
      const cinch = makeMesh(`duffel_bedroll_strap_${ci}`, cinchGeo, matLeather);
      cinch.position.set(-L.bagW * 0.5 - L.endCapT * 0.45 - L.rRoll * 0.78, L.bodyCenterY - 0.010 * S, cz);
      animGroup.add(cinch);
    }
    cinchGeo.dispose();

    // Front-right carabiner + glowing trail beacon tag (high-contrast affordance)
    const carabiner = markNamedPart(makeMesh('duffel_front_carabiner', ringGeo, matIron));
    carabiner.position.set(-L.strapX, L.bodyCenterY - 0.006 * S, L.bagD * 0.5 + 0.022 * S);
    carabiner.rotation.x = 0.22;
    animGroup.add(carabiner);

    const fobGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const beaconFob = markNamedPart(makeMesh('duffel_beacon_fob', fobGeo, matAccent, false));
    beaconFob.position.set(-L.strapX, L.bodyCenterY - 0.044 * S, L.bagD * 0.5 + 0.028 * S);
    beaconFob.scale.set(0.85, 1.25, 0.65);
    animGroup.add(beaconFob);
    fobGeo.dispose();

    // Interior stowed camp canteen
    const canteenGeo = makeLatheProfile([
      [0, 0],
      [L.rCanteen * 0.88, 0],
      [L.rCanteen, 0.018 * S],
      [L.rCanteen, 0.135 * S],
      [L.rCanteen * 0.52, 0.156 * S],
      [L.rCanteen * 0.52, 0.182 * S],
      [0, 0.182 * S]
    ], 12);
    const canteen = markNamedPart(makeMesh('duffel_stowed_canteen', canteenGeo, matBrass));
    canteen.rotation.z = Math.PI * 0.44;
    canteen.rotation.y = 0.35;
    canteen.position.set(L.bagW * 0.24, L.cavityFloorY + L.rCanteen + 0.012 * S, -0.018 * S);
    animGroup.add(canteen);
    canteenGeo.dispose();
  }
  ringGeo.dispose();

  // 8. Hinged Vaulted Top Flap / Zippered Lid (Zeroed Rest Pose -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.bagW * 0.99, L.bagW * 0.95, L.lidH, L.bagD * 0.99, L.bagD * 0.94, L.archH,
    { hollow: true, wallThickness: 0.028 * S }
  );
  const lidMesh = markNamedPart(makeMesh('duffel_lid_flap', lidGeo, matCanvas));
  lidMesh.position.set(0, L.lidH * 0.5, L.bagD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin leather buckle straps arching over hollow vaulted lid
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.044 * S, L.lidH + 0.012 * S, L.bagD + 0.018 * S, L.bagD + 0.014 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.018 * S }
  ));
  const buckleFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.026 * S], [0.028 * S, 0.026 * S], [0.028 * S, -0.026 * S], [-0.028 * S, -0.026 * S]],
    0.014 * S, 0.004 * S,
    { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1, holes: [[[-0.015 * S, 0.013 * S], [0.015 * S, 0.013 * S], [0.015 * S, -0.013 * S], [-0.015 * S, -0.013 * S]]] }
  ));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const lidStrap = makeMesh(`duffel_lid_strap_${sideTag}`, lidBandGeo, matLeather);
    lidStrap.position.set(sx * L.strapX, L.lidH * 0.5, L.bagD * 0.5);
    lidOffset.add(lidStrap);

    const buckle = markNamedPart(makeMesh(`duffel_lid_buckle_${sideTag}`, buckleFrameGeo, matBrass));
    buckle.position.set(sx * L.strapX, L.lidH * 0.14, L.bagD + 0.010 * S);
    lidOffset.add(buckle);
  }
  lidBandGeo.dispose();
  buckleFrameGeo.dispose();

  // Front zipper storm-flap track + chunky brass zipper pulls + localized night-glow tab
  const zipTrackGeo = makeRoundedBox(L.bagW * 0.94, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.8);
  const zipTrack = makeMesh('duffel_zipper_track', zipTrackGeo, matIron);
  zipTrack.position.set(0, 0.004 * S, L.bagD + 0.004 * S);
  lidOffset.add(zipTrack);
  zipTrackGeo.dispose();

  const zipPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const zp = makeMesh(`duffel_zip_pull_${sx > 0 ? 'l' : 'r'}`, zipPullGeo, matBrass);
    zp.position.set(sx * 0.024 * S, -0.014 * S, L.bagD + 0.016 * S);
    zp.rotation.z = sx * 0.14;
    lidOffset.add(zp);
  }
  zipPullGeo.dispose();

  const zipGlowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const zipGlow = makeMesh('duffel_zip_beacon', zipGlowGeo, matAccent, false);
  zipGlow.position.set(0, 0.008 * S, L.bagD + 0.014 * S);
  lidOffset.add(zipGlow);
  zipGlowGeo.dispose();

  // Top-down leather luggage ID patch on lid crown
  const topPatchGeo = makeRoundedBox(0.14 * S, 0.014 * S, 0.084 * S, 0.006 * S, 1, 2.6);
  const topPatch = makeMesh('duffel_top_id_patch', topPatchGeo, matLeather);
  topPatch.position.set(0, L.lidH + L.archH - 0.002 * S, L.bagD * 0.5);
  lidOffset.add(topPatch);
  topPatchGeo.dispose();

  for (const sx of [-1, 1]) {
    const topRv = makeMesh(`duffel_top_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    topRv.position.set(sx * 0.056 * S, L.lidH + L.archH + 0.005 * S, L.bagD * 0.5);
    lidOffset.add(topRv);
  }
  rivetGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.006 * S, L.bagD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.strapX, L.bodyCenterY, L.bagD * 0.5 + 0.020 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addAutoCollider(animGroup, {
    name: 'col_duffel_body',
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