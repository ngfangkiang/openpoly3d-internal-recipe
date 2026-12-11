// Asset: landing_net_mesh | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Cozy Angler's Folding Landing Net (Sculpted Oval Hoop + Open-Mouthed Woven Mesh Bag + Y-Spreader Hinge)

export const meta = {
  id: 'landing_net_mesh',
  name: 'Landing Net Mesh',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_mechanism', 'fishing_tool', 'customizable_colorway'],
  sceneTags: ['fishing', 'cozy', 'landing_net', 'mesh', 'angler', 'dock', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the open mesh net bag for placing caught fish or glowing lure pickups',
    slot_1: 'Side yoke clip point for attaching tackle charms, bobbers, or small angler props',
    top_stack: 'Top arch of the hoop frame for hanging tags, markers, or dock hooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_trout',
      options: ['walnut_trout', 'coastal_teal', 'midnight_carbon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    hasFloatCollarAndTag: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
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
      label: 'Walnut Trout Net',
      values: { colorway: 'walnut_trout', accentColor: '', hoopWidth: 0.46, hasFloatCollarAndTag: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stream Brook Net',
      values: { colorway: 'walnut_trout', accentColor: '', hoopWidth: 0.36, hasFloatCollarAndTag: false, foldAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Deep Lake Coastal Net',
      values: { colorway: 'coastal_teal', accentColor: '', hoopWidth: 0.60, hasFloatCollarAndTag: true, foldAmount: 0.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Angler Carbon Net',
      values: { colorway: 'midnight_carbon', accentColor: '#00E5FF', hoopWidth: 0.50, hasFloatCollarAndTag: true, foldAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Folded Travel Net',
      values: { colorway: 'coastal_teal', accentColor: '#FF9E2C', hoopWidth: 0.54, hasFloatCollarAndTag: false, foldAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_tackle_box',
    'bamboo_fishing_rod',
    'cozy_dock_lantern',
    'wicker_fish_creel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSkinnedTube, wrapRibbonOnSurface,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_trout', 'coastal_teal', 'midnight_carbon'], 'walnut_trout');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopWidth = clamp(options.hoopWidth, 0.36, 0.62, 0.46);
  const hasFloatCollarAndTag = options.hasFloatCollarAndTag !== undefined ? Boolean(options.hasFloatCollarAndTag) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopWidth, hasFloatCollarAndTag, foldAmount, nightMode, scale: scaleVal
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
    walnut_trout: {
      wood: '#8C5832',
      cork: '#C99B67',
      leather: '#5B3922',
      metal: '#D4A24C',
      yoke: '#3F4752',
      netTint: '#D8CCB6',
      cord: '#6B5943',
      buoy: '#C9483B',
      bobberTop: '#D94336',
      bobberBot: '#FFF5E1',
      glow: '#FF9E2C'
    },
    coastal_teal: {
      wood: '#B08452',
      cork: '#D4AF7A',
      leather: '#6A472C',
      metal: '#C2CDD8',
      yoke: '#2C6E73',
      netTint: '#D6E8E2',
      cord: '#3D6B68',
      buoy: '#E88B38',
      bobberTop: '#2F8F9D',
      bobberBot: '#F7F3E8',
      glow: '#FFB74D'
    },
    midnight_carbon: {
      wood: '#3E4550',
      cork: '#545B66',
      leather: '#2C313A',
      metal: '#9AA7B5',
      yoke: '#2A3038',
      netTint: '#5B6775',
      cord: '#39424D',
      buoy: '#2F6FD6',
      bobberTop: '#1F2A38',
      bobberBot: '#DCE6F2',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_trout;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rButt = 0.036 * S;
  const buttH = 0.044 * S;
  const rGrip = 0.024 * S;
  const gripLen = 0.25 * S;
  const gripY0 = buttH - 0.008 * S;
  const gripY1 = gripY0 + gripLen;
  const rPole = 0.018 * S;
  const poleLen = 0.34 * S;
  const poleY0 = gripY1 - 0.012 * S;
  const poleY1 = poleY0 + poleLen;
  const yokeW = 0.115 * S;
  const yokeH = 0.098 * S;
  const yokeD = 0.044 * S;
  const yokeY = poleY1 + 0.036 * S;
  const hingeY = yokeY + 0.036 * S;
  const hoopHalfW = hoopWidth * 0.5 * S;
  const hoopHalfLen = hoopWidth * 0.62 * S;
  const hoopCenterY = hoopHalfLen + 0.056 * S;
  const rHoop = 0.015 * S;
  const bagDepth = hoopWidth * 0.74 * S;
  const rBagCord = 0.0046 * S;
  const yokeArmX = Math.min(hoopHalfW * 0.34, 0.072 * S);

  const L = strictLayout({
    S, rButt, buttH, rGrip, gripLen, gripY0, gripY1,
    rPole, poleLen, poleY0, poleY1,
    yokeW, yokeH, yokeD, yokeY, hingeY,
    hoopHalfW, hoopHalfLen, hoopCenterY, rHoop, bagDepth, rBagCord, yokeArmX
  });

  const matWood = makeMat('mat_net_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matCork = makeMat('mat_net_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cork',
    weathering: 'subtle'
  });
  const matLeather = makeMat('mat_net_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.04,
    microKind: 'leather'
  });
  const matMetal = makeMat('mat_net_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matYoke = makeMat('mat_net_yoke', 'secondary_trim', {
    color: pal.yoke,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matCord = makeMat('mat_net_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matBuoy = makeMat('mat_net_buoy', 'primary_surface', {
    color: pal.buoy,
    roughness: 0.48,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matBobberTop = makeMat('mat_net_bobber_top', 'primary_surface', {
    color: pal.bobberTop,
    roughness: 0.24,
    metalness: 0.06
  });
  const matBobberBot = makeMat('mat_net_bobber_bot', 'secondary_trim', {
    color: pal.bobberBot,
    roughness: 0.28,
    metalness: 0.04
  });
  const matGlow = makeMat('mat_net_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matNetBag = makeCanvasDecal('mat_net_mesh_bag', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const step = 32;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    ctx2d.strokeStyle = '#C9BFA9';
    ctx2d.lineWidth = 8.5;
    for (let i = -h; i < w + h; i += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + h, h);
      ctx2d.stroke();

      ctx2d.beginPath();
      ctx2d.moveTo(i, h);
      ctx2d.lineTo(i + h, 0);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#F6F0E4';
    ctx2d.lineWidth = 4.2;
    for (let i = -h; i < w + h; i += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + h, h);
      ctx2d.stroke();

      ctx2d.beginPath();
      ctx2d.moveTo(i, h);
      ctx2d.lineTo(i + h, 0);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#EFE6D5';
    for (let y = 0; y <= h; y += step * 0.5) {
      const xOff = (Math.round(y / (step * 0.5)) % 2) * (step * 0.5);
      for (let x = xOff; x <= w; x += step) {
        ctx2d.beginPath();
        ctx2d.arc(x, y, 5.8, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
  }, {
    width: 512,
    height: 512,
    tint: pal.netTint,
    roughness: 0.88,
    metalness: 0.02,
    alphaTest: 0.35,
    transparent: false,
    doubleSide: true,
    polygonOffset: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_trout;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_net_wood) matByName.mat_net_wood.color.set(p.wood);
    if (matByName.mat_net_cork) matByName.mat_net_cork.color.set(p.cork);
    if (matByName.mat_net_leather) matByName.mat_net_leather.color.set(p.leather);
    if (matByName.mat_net_metal) matByName.mat_net_metal.color.set(p.metal);
    if (matByName.mat_net_yoke) matByName.mat_net_yoke.color.set(p.yoke);
    if (matByName.mat_net_cord) matByName.mat_net_cord.color.set(p.cord);
    if (matByName.mat_net_buoy) matByName.mat_net_buoy.color.set(p.buoy);
    if (matByName.mat_net_bobber_top) matByName.mat_net_bobber_top.color.set(p.bobberTop);
    if (matByName.mat_net_bobber_bot) matByName.mat_net_bobber_bot.color.set(p.bobberBot);
    if (matByName.mat_net_mesh_bag) matByName.mat_net_mesh_bag.color.set(p.netTint);
    if (matByName.mat_net_glow) {
      matByName.mat_net_glow.color.set(gHex);
      setDayEmissive(matByName.mat_net_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_net_glow, gHex, 1.45);
    }
  });

  const handleGroup = [];

  // 1. Flat-bottomed chunky brass & rubber butt cap (rests flush on y = 0)
  const buttGeo = makeLatheProfile([
    [0, 0],
    [L.rButt * 0.94, 0],
    [L.rButt, 0.008 * S],
    [L.rButt * 0.98, L.buttH * 0.58],
    [L.rGrip * 1.16, L.buttH * 0.84],
    [L.rGrip * 1.08, L.buttH],
    [0, L.buttH]
  ], lodSeg(20, 12));
  const buttMesh = markNamedPart(makeMesh('net_butt_cap', buttGeo, matMetal));
  animGroup.add(buttMesh);
  handleGroup.push(buttMesh);
  buttGeo.dispose();

  // Brass lanyard eyelet ring + skinned leather wrist lanyard (stays strictly above y = 0.015 * S)
  const lanyardRing = makeMesh('net_lanyard_ring', new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 14), matMetal);
  lanyardRing.position.set(L.rButt + 0.004 * S, L.buttH * 0.55, 0);
  animGroup.add(lanyardRing);

  makeSkinnedTube(
    'net_wrist_lanyard',
    [
      [L.rButt + 0.012 * S, L.buttH * 0.55, 0],
      [L.rButt + 0.056 * S, L.buttH * 0.85, -0.014 * S],
      [L.rButt + 0.074 * S, L.buttH * 1.45, -0.010 * S],
      [L.rButt + 0.052 * S, L.buttH * 1.95, 0.010 * S],
      [L.rButt + 0.022 * S, L.buttH * 1.35, 0.008 * S]
    ],
    [0.0048 * S, 0.0052 * S, 0.0052 * S, 0.0050 * S, 0.0046 * S],
    matLeather,
    { boneCount: 3, bonePrefix: 'lanyard_', profile: 'strap', parent: animGroup, tubularSeg: 16, radialSeg: 8 }
  );

  // 2. Sculpted ergonomic cork handle + spiral leather grip wrap + dual brass ferrules
  const gripGeo = makeLatheProfile([
    [0, 0],
    [L.rGrip * 1.05, 0],
    [L.rGrip * 1.12, L.gripLen * 0.16],
    [L.rGrip * 0.96, L.gripLen * 0.48],
    [L.rGrip * 1.08, L.gripLen * 0.82],
    [L.rGrip * 0.95, L.gripLen],
    [0, L.gripLen]
  ], lodSeg(20, 12));
  const gripMesh = markNamedPart(makeMesh('net_grip_shaft', gripGeo, matCork));
  gripMesh.position.set(0, L.gripY0, 0);
  animGroup.add(gripMesh);
  handleGroup.push(gripMesh);
  gripGeo.dispose();

  const wrapGeo = wrapRibbonOnSurface(
    (y, t) => L.rGrip * (1.02 - 0.04 * Math.sin(t * Math.PI)),
    L.gripY0 + 0.032 * S,
    L.gripY1 - 0.036 * S,
    { turns: 5.5, samples: 48, thickness: 0.0045 * S, width: 0.017 * S, embed: 0.002 * S, profile: 'strap' }
  );
  const wrapMesh = markNamedPart(makeMesh('net_grip_wrap', wrapGeo, matLeather));
  animGroup.add(wrapMesh);
  wrapGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rGrip * 1.18, 0],
    [L.rGrip * 1.24, 0.010 * S],
    [L.rGrip * 1.24, 0.022 * S],
    [L.rGrip * 1.12, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(18, 12));
  const ferruleLower = makeMesh('net_ferrule_lower', ferruleGeo, matMetal);
  ferruleLower.position.set(0, L.gripY0 + 0.004 * S, 0);
  animGroup.add(ferruleLower);

  const ferruleUpper = makeMesh('net_ferrule_upper', ferruleGeo, matMetal);
  ferruleUpper.position.set(0, L.gripY1 - 0.022 * S, 0);
  animGroup.add(ferruleUpper);
  ferruleGeo.dispose();

  // 3. Upper timber/carbon shaft + engraved fish-ruler plaque decal
  const poleGeo = makeRoundedBox(L.rPole * 2.0, L.poleLen, L.rPole * 2.0, L.rPole * 0.72, 2, 2.4, 0.92);
  const poleMesh = markNamedPart(makeMesh('net_upper_pole', poleGeo, matWood));
  poleMesh.position.set(0, L.poleY0 + L.poleLen * 0.5, 0);
  animGroup.add(poleMesh);
  handleGroup.push(poleMesh);
  poleGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_net_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F6E6C2';
    for (let y = 18; y < h - 18; y += 16) {
      const tickW = (y % 32 === 18) ? 24 : 13;
      ctx2d.fillRect(10, y, tickW, 3);
    }
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COZY', w * 0.64, h * 0.36, w * 0.55);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('NET', w * 0.64, h * 0.64, w * 0.55);
  }, { width: 128, height: 256, roughness: 0.38, metalness: 0.18 });
  mountSurfaceDecal('net_ruler_decal', poleMesh, matRulerDecal, [L.rPole * 1.45, L.poleLen * 0.52], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Chunky Y-Spreader Yoke Block + 4 domed rivets + luminous dot
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.rPole * 1.35, -L.yokeH * 0.50],
    [L.rPole * 1.35, -L.yokeH * 0.50],
    [L.yokeW * 0.52, L.yokeH * 0.44],
    [L.yokeW * 0.28, L.yokeH * 0.52],
    [0, L.yokeH * 0.30],
    [-L.yokeW * 0.28, L.yokeH * 0.52],
    [-L.yokeW * 0.52, L.yokeH * 0.44]
  ], L.yokeD, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const yokeMesh = markNamedPart(makeMesh('net_yoke_body', yokeGeo, matYoke));
  yokeMesh.position.set(0, L.yokeY, 0);
  animGroup.add(yokeMesh);
  handleGroup.push(yokeMesh);
  yokeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const [ri, rx, ry, rz] of [
    [1, -L.yokeW * 0.28, L.yokeY + 0.018 * S, L.yokeD * 0.5 + 0.003 * S],
    [2, L.yokeW * 0.28, L.yokeY + 0.018 * S, L.yokeD * 0.5 + 0.003 * S],
    [3, -L.yokeW * 0.28, L.yokeY + 0.018 * S, -L.yokeD * 0.5 - 0.003 * S],
    [4, L.yokeW * 0.28, L.yokeY + 0.018 * S, -L.yokeD * 0.5 - 0.003 * S]
  ]) {
    const rv = makeMesh(`net_yoke_rivet_${ri}`, rivetGeo, matMetal);
    rv.position.set(rx, ry, rz);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Brass hinge barrel spanning the top of the yoke
  const hingePinGeo = makeLatheProfile([
    [0, -L.yokeW * 0.46],
    [0.011 * S, -L.yokeW * 0.46],
    [0.012 * S, -L.yokeW * 0.40],
    [0.012 * S, L.yokeW * 0.40],
    [0.011 * S, L.yokeW * 0.46],
    [0, L.yokeW * 0.46]
  ], lodSeg(14, 10));
  const hingePin = markNamedPart(makeMesh('net_hinge_pin', hingePinGeo, matMetal));
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, 0);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 5. Articulated Thumb-Release Lock Lever (`lever_pivot`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.yokeY - 0.006 * S, L.yokeD * 0.5 + 0.006 * S], {
    role: 'lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 15] },
    defaultOpenRatio: foldAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-foldAmount * 0.58, 0, 0] });

  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, 2.4, 0.82));
  const leverMesh = markNamedPart(makeMesh('net_lock_lever', leverGeo, matMetal));
  leverMesh.position.set(0, 0.014 * S, 0.008 * S);
  leverOffset.add(leverMesh);
  leverGeo.dispose();

  const leverDot = makeMesh('net_lever_glow_dot', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0))), matGlow, false);
  leverDot.position.set(0, 0.022 * S, 0.018 * S);
  leverOffset.add(leverDot);

  // 6. Asymmetric Night-Fishing Luminous Bobber Charm clipped to right (-X) side of yoke
  const bobberClip = makeMesh('net_bobber_clip', new THREE.TorusGeometry(0.013 * S, 0.0035 * S, 8, 12), matMetal);
  bobberClip.rotation.y = Math.PI * 0.5;
  bobberClip.position.set(-L.yokeW * 0.44 - 0.006 * S, L.yokeY + 0.002 * S, 0);
  animGroup.add(bobberClip);

  const bobberTopGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.006 * S],
    [0.017 * S, 0.020 * S],
    [0.008 * S, 0.028 * S],
    [0, 0.030 * S]
  ], lodSeg(16, 10));
  const bobberTop = markNamedPart(makeMesh('net_bobber_top', bobberTopGeo, matBobberTop));
  bobberTop.position.set(-L.yokeW * 0.44 - 0.014 * S, L.yokeY - 0.036 * S, 0.004 * S);
  bobberTop.rotation.z = -0.14;
  animGroup.add(bobberTop);
  bobberTopGeo.dispose();

  const bobberBotGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.011 * S, -0.022 * S],
    [0.021 * S, -0.010 * S],
    [0.022 * S, 0.001 * S],
    [0, 0.001 * S]
  ], lodSeg(16, 10));
  const bobberBot = makeMesh('net_bobber_bot', bobberBotGeo, matBobberBot);
  bobberBot.position.set(-L.yokeW * 0.44 - 0.014 * S, L.yokeY - 0.036 * S, 0.004 * S);
  bobberBot.rotation.z = -0.14;
  animGroup.add(bobberBot);
  bobberBotGeo.dispose();

  const bobberGlowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const bobberGlow = markNamedPart(makeMesh('net_bobber_glow', bobberGlowGeo, matGlow, false));
  bobberGlow.position.set(-L.yokeW * 0.44 - 0.019 * S, L.yokeY - 0.064 * S, 0.004 * S);
  animGroup.add(bobberGlow);
  bobberGlowGeo.dispose();

  // 7. Articulated Folding Hoop Assembly (`hoop_fold_pivot`)
  const hoopFoldPivot = markNamedPart(mountPivotAtLocal('hoop_fold_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'hoop_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 108] },
    defaultOpenRatio: foldAmount
  }));
  const hoopFoldOffset = makeOffsetGroup(hoopFoldPivot, 'hoop_fold_offset', { rot: [foldAmount * 1.68, 0, 0] });

  // Twin brass hoop entry sleeves embedded into hinge barrel
  const sleeveGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rHoop * 1.32, -0.016 * S],
    [L.rHoop * 1.38, 0.012 * S],
    [L.rHoop * 1.24, 0.052 * S],
    [0, 0.052 * S]
  ], lodSeg(14, 10));
  for (const [sIdx, sgn] of [[1, -1], [2, 1]]) {
    const sleeve = makeMesh(`net_yoke_sleeve_${sIdx === 1 ? 'r' : 'l'}`, sleeveGeo, matMetal);
    sleeve.position.set(sgn * L.yokeArmX * 0.56, 0.006 * S, 0);
    sleeve.rotation.z = -sgn * 0.34;
    hoopFoldOffset.add(sleeve);
  }
  sleeveGeo.dispose();

  // Bent-wood oval hoop frame (starts & ends embedded inside the twin yoke sleeves)
  const hoopPts = [];
  const hoopSteps = 36;
  hoopPts.push([-L.yokeArmX * 0.56, -0.014 * S, 0]);
  for (let i = 0; i <= hoopSteps; i++) {
    const u = i / hoopSteps;
    const th = -Math.PI * 0.86 + u * Math.PI * 1.72;
    const hx = L.hoopHalfW * Math.sin(th);
    const hy = L.hoopCenterY + L.hoopHalfLen * Math.cos(th);
    hoopPts.push([hx, hy, 0]);
  }
  hoopPts.push([L.yokeArmX * 0.56, -0.014 * S, 0]);

  const hoopGeo = makeTaperedTube(hoopPts, L.rHoop, lodSeg(42, 24), lodSeg(12, 8), {
    profile: 'd_trim',
    aspect: 1.32,
    normalHint: [0, 0, 1]
  });
  const hoopMesh = markNamedPart(makeMesh('net_hoop_frame', hoopGeo, matWood));
  hoopFoldOffset.add(hoopMesh);
  hoopGeo.dispose();

  // Inner braided cord rim seated cleanly against the inner face of the hoop
  const innerCordPts = [];
  for (let i = 0; i < 32; i++) {
    const th = (i / 32) * Math.PI * 2;
    innerCordPts.push([
      (L.hoopHalfW - L.rHoop * 0.85) * Math.sin(th),
      L.hoopCenterY + (L.hoopHalfLen - L.rHoop * 0.85) * Math.cos(th),
      -0.005 * S
    ]);
  }
  const innerCordGeo = makeTaperedTube(innerCordPts, L.rBagCord * 1.25, lodSeg(34, 20), 8, { closed: true });
  const innerCordMesh = markNamedPart(makeMesh('net_hoop_inner_cord', innerCordGeo, matCord));
  hoopFoldOffset.add(innerCordMesh);
  innerCordGeo.dispose();

  // 10 braided rim lashing rings around the hoop perimeter
  const lashingGeo = new THREE.TorusGeometry(L.rHoop * 1.24, 0.0042 * S, 6, 12);
  const lashingAngles = [-2.25, -1.75, -1.25, -0.75, -0.32, 0.32, 0.75, 1.25, 1.75, 2.25];
  for (const [li, th] of lashingAngles.entries()) {
    const lx = L.hoopHalfW * Math.sin(th);
    const ly = L.hoopCenterY + L.hoopHalfLen * Math.cos(th);
    const tx = L.hoopHalfW * Math.cos(th);
    const ty = -L.hoopHalfLen * Math.sin(th);
    const ring = makeMesh(`net_lashing_${li + 1}`, lashingGeo, matCord);
    ring.position.set(lx, ly, 0);
    ring.rotation.z = Math.atan2(ty, tx);
    ring.rotation.y = Math.PI * 0.5;
    hoopFoldOffset.add(ring);
  }
  lashingGeo.dispose();

  // 8. Open-Mouthed Sculpted Woven Mesh Bag (Lathe with open mouth at z=0, closed rounded bottom at z=-bagDepth)
  const bagAspectY = L.hoopHalfLen / L.hoopHalfW;
  const bagR0 = L.hoopHalfW - L.rHoop * 0.55;
  const bagLathePairs = [
    [bagR0, 0],
    [bagR0 * 0.98, -L.bagDepth * 0.18],
    [bagR0 * 0.90, -L.bagDepth * 0.42],
    [bagR0 * 0.74, -L.bagDepth * 0.68],
    [bagR0 * 0.48, -L.bagDepth * 0.88],
    [bagR0 * 0.20, -L.bagDepth * 0.97],
    [0, -L.bagDepth]
  ];
  const bagGeo = makeLatheProfile(bagLathePairs, lodSeg(28, 18), [1.0, 1.0, bagAspectY]);
  const bagMesh = markNamedPart(makeMesh('net_mesh_bag', bagGeo, matNetBag));
  bagMesh.rotation.x = Math.PI * 0.5;
  bagMesh.position.set(0, L.hoopCenterY, 0);
  bagMesh.receiveShadow = false;
  hoopFoldOffset.add(bagMesh);
  bagGeo.dispose();

  // 6 Physical 3D Braided Longitudinal Cord Ribs hugging the exterior of the mesh bag
  const bagRadFn = (u) => bagR0 * Math.pow(Math.max(0.0, 1 - Math.pow(u, 2.05)), 0.52);
  for (let ri = 0; ri < 6; ri++) {
    const ang = (ri / 6) * Math.PI * 2 + Math.PI / 6;
    const ribPts = [];
    for (let k = 0; k <= 8; k++) {
      const u = k / 8;
      const rad = bagRadFn(u) + 0.004 * S;
      ribPts.push([
        rad * Math.cos(ang),
        L.hoopCenterY + rad * bagAspectY * Math.sin(ang),
        -u * L.bagDepth
      ]);
    }
    const ribGeo = makeTaperedTube(ribPts, L.rBagCord, 16, 6);
    const ribMesh = makeMesh(`net_bag_rib_${ri + 1}`, ribGeo, matCord);
    hoopFoldOffset.add(ribMesh);
    ribGeo.dispose();
  }

  // 2 Circumferential Mesh-Tension Rings + Chunky Woven Bottom Knot
  for (const [ti, uRing] of [[1, 0.36], [2, 0.68]]) {
    const rRing = bagRadFn(uRing) + 0.006 * S;
    const ringPts = [];
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      ringPts.push([
        rRing * Math.cos(a),
        L.hoopCenterY + rRing * bagAspectY * Math.sin(a),
        -uRing * L.bagDepth
      ]);
    }
    const tRingGeo = makeTaperedTube(ringPts, L.rBagCord * 0.92, 24, 6, { closed: true });
    const tRing = makeMesh(`net_bag_ring_${ti}`, tRingGeo, matCord);
    hoopFoldOffset.add(tRing);
    tRingGeo.dispose();
  }

  const bottomKnot = markNamedPart(makeMesh('net_bag_bottom_knot', new THREE.TorusGeometry(0.022 * S, 0.0085 * S, 8, 14), matCord));
  bottomKnot.position.set(0, L.hoopCenterY, -L.bagDepth + 0.004 * S);
  hoopFoldOffset.add(bottomKnot);

  // 9. Structure Knob (`hasFloatCollarAndTag`): Buoyancy Foam Top Collar + Wooden Catch Tag
  if (hasFloatCollarAndTag) {
    const collarPts = [];
    for (let i = 0; i <= 14; i++) {
      const th = -0.34 + (i / 14) * 0.68;
      collarPts.push([
        L.hoopHalfW * Math.sin(th),
        L.hoopCenterY + L.hoopHalfLen * Math.cos(th),
        0
      ]);
    }
    const collarGeo = makeTaperedTube(collarPts, L.rHoop * 1.62, 18, 12);
    const collarMesh = markNamedPart(makeMesh('net_float_collar', collarGeo, matBuoy));
    hoopFoldOffset.add(collarMesh);
    collarGeo.dispose();

    const clipGeo = new THREE.TorusGeometry(L.rHoop * 1.68, 0.005 * S, 8, 14);
    for (const [ci, th] of [[1, -0.30], [2, 0.30]]) {
      const cx = L.hoopHalfW * Math.sin(th);
      const cy = L.hoopCenterY + L.hoopHalfLen * Math.cos(th);
      const tx = L.hoopHalfW * Math.cos(th);
      const ty = -L.hoopHalfLen * Math.sin(th);
      const clip = makeMesh(`net_float_clip_${ci === 1 ? 'r' : 'l'}`, clipGeo, matMetal);
      clip.position.set(cx, cy, 0);
      clip.rotation.z = Math.atan2(ty, tx);
      clip.rotation.y = Math.PI * 0.5;
      hoopFoldOffset.add(clip);
    }
    clipGeo.dispose();

    const tagRing = makeMesh('net_catch_tag_ring', new THREE.TorusGeometry(0.012 * S, 0.0032 * S, 8, 12), matMetal);
    tagRing.position.set(L.yokeW * 0.44 + 0.006 * S, L.yokeY + 0.002 * S, 0);
    animGroup.add(tagRing);

    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.022 * S, 0.036 * S],
      [0.022 * S, 0.036 * S],
      [0.028 * S, -0.024 * S],
      [0, -0.044 * S],
      [-0.028 * S, -0.024 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
    const tagBoard = markNamedPart(makeMesh('net_catch_tag_board', tagGeo, matCork));
    tagBoard.position.set(L.yokeW * 0.44 + 0.018 * S, L.yokeY - 0.042 * S, 0.004 * S);
    tagBoard.rotation.z = 0.14;
    animGroup.add(tagBoard);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_net_tag_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#5B3922';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#5B3922';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.46, h * 0.46, 22, 11, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.66, h * 0.46);
      ctx2d.lineTo(w * 0.82, h * 0.34);
      ctx2d.lineTo(w * 0.82, h * 0.58);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('NO.07', w * 0.5, h * 0.76, w * 0.72);
    }, { width: 128, height: 128, roughness: 0.74, metalness: 0.02 });
    mountSurfaceDecal('net_catch_tag_decal', tagBoard, matTagDecal, [0.042 * S, 0.056 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0035 * S,
      parent: tagBoard
    });
  }

  // 10. Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', hoopFoldOffset, [0, L.hoopCenterY, -L.bagDepth * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.yokeW * 0.52, L.yokeY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', hoopFoldOffset, [0, L.hoopCenterY + L.hoopHalfLen + L.rHoop * 1.8, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(handleGroup, {
    name: 'col_net_handle',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([hoopMesh, bagMesh], {
    name: 'col_net_hoop_bag',
    type: 'box',
    parentNode: hoopFoldOffset,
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