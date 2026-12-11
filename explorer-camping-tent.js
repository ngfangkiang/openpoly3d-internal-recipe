// Asset: explorer_camping_tent | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Vinyl Chibi Camp Shelter

export const meta = {
  id: 'explorer_camping_tent',
  name: 'Explorer Camping Tent',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'shelter_camp', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['camping', 'tent', 'outdoor', 'adventure', 'shelter', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside tent floor cavity for sleeping gear, loot pickups, or camp props',
    slot_1: 'Front-left outdoor camp spot beside entrance for lanterns, stools, or backpacks',
    top_stack: 'Top ridge center for pennants, weather vanes, or camp status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_pine',
      options: ['ranger_pine', 'sunset_ochre', 'alpine_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tentWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.1,
      min: 1.7,
      max: 2.5,
      step: 0.2
    },
    hasAwningAndGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Pine Camp',
      values: { colorway: 'ranger_pine', accentColor: '', tentWidth: 2.1, hasAwningAndGear: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Bivy',
      values: { colorway: 'sunset_ochre', accentColor: '', tentWidth: 1.7, hasAwningAndGear: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Basecamp Tent',
      values: { colorway: 'alpine_cobalt', accentColor: '', tentWidth: 2.5, hasAwningAndGear: true, openAmount: 0.85, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lantern Lit Night Camp',
      values: { colorway: 'ranger_pine', accentColor: '#FF9E2C', tentWidth: 2.1, hasAwningAndGear: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Minimal A-Frame',
      values: { colorway: 'sunset_ochre', accentColor: '#FF6B4A', tentWidth: 2.3, hasAwningAndGear: false, openAmount: 0.65, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camp_bonfire_pit',
    'rolled_sleeping_bag',
    'brass_camp_lantern',
    'wooden_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_pine', 'sunset_ochre', 'alpine_cobalt'], 'ranger_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tentWidth = clamp(options.tentWidth, 1.7, 2.5, 2.1);
  const hasAwningAndGear = options.hasAwningAndGear !== undefined ? Boolean(options.hasAwningAndGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tentWidth, hasAwningAndGear, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    ranger_pine:   { canvas: '#3B7A57', trim: '#E8D9BC', bedding: '#C94A3E', wood: '#8C5B32', glow: '#FF9E2C' },
    sunset_ochre:  { canvas: '#D48234', trim: '#F4E6C8', bedding: '#2F6F6D', wood: '#764B28', glow: '#FFAE36' },
    alpine_cobalt: { canvas: '#3464A6', trim: '#EDF2F7', bedding: '#D9643A', wood: '#845630', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_pine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const tentW = tentWidth * S;
  const tentD = 2.42 * S;
  const baseH = 0.09 * S;
  const eaveH = 0.34 * S;
  const wallThick = 0.052 * S;
  const roofW = tentW + 0.24 * S;
  const roofD = tentD + 0.28 * S;
  const pitchH = 1.26 * S;
  const roofThick = 0.062 * S;
  const roofSag = 0.065 * S;
  const roofBaseY = baseH + eaveH - 0.075 * S;
  const doorW = tentW * 0.48;
  const roofAtDoorEdgeY = roofBaseY + evalFlaredRoofY(doorW * 0.5, tentD * 0.46, roofW, pitchH, roofD, roofSag, 'z');
  const doorTopY = roofAtDoorEdgeY - 0.035 * S;
  const doorH = Math.max(0.72 * S, doorTopY - baseH);
  const awningD = 0.86 * S;

  const L = strictLayout({
    S, tentW, tentD, baseH, eaveH, wallThick,
    roofW, roofD, pitchH, roofThick, roofSag, roofBaseY,
    doorW, doorTopY, doorH, awningD,
    rPole: 0.028 * S,
    rGuy: 0.0075 * S,
    rPeg: 0.016 * S,
    rRoll: 0.145 * S,
    rLantern: 0.068 * S
  });

  const matCanvas = makeMat('mat_tent_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.84, metalness: 0.02,
    microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_tent_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.02, microKind: 'cloth'
  });
  const matGroundsheet = makeMat('mat_tent_groundsheet', 'primary_surface', {
    color: '#383E46', roughness: 0.78, metalness: 0.04, microKind: 'rubber'
  });
  const matWood = makeMat('mat_tent_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matLeather = makeMat('mat_tent_leather', 'secondary_trim', {
    color: '#5E3B22', roughness: 0.64, metalness: 0.04, microKind: 'leather'
  });
  const matRope = makeMat('mat_tent_rope', 'cloth_accent', {
    color: '#C9B38C', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
  });
  const matBedding = makeMat('mat_tent_bedding', 'cloth_accent', {
    color: pal.bedding, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_tent_iron', 'metal_hardware', {
    color: '#3B424D', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_pine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
    if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
    if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
    if (matByName.mat_tent_bedding) matByName.mat_tent_bedding.color.set(p.bedding);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.24);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  // 1. Waterproof Bathtub Groundsheet & Woven Interior Rug
  const groundGeo = makeRecessedPanel(L.tentW + 0.04 * S, L.baseH, L.tentD + 0.04 * S, 0.075 * S, L.baseH * 0.52, 0.016 * S, { upAxis: '+y' });
  const groundsheet = markNamedPart(makeMesh('tent_groundsheet', groundGeo, matGroundsheet));
  groundsheet.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(groundsheet);
  groundGeo.dispose();

  const rugMesh = makeMesh('tent_interior_rug', makeRoundedBox(L.tentW * 0.78, 0.022 * S, L.tentD * 0.78, 0.008 * S, 1, 2.4), matTrim);
  rugMesh.position.set(0, L.baseH * 0.52 + 0.011 * S, -0.02 * S);
  animGroup.add(rugMesh);

  // 2. Side Knee-Walls & Flared Waterproof Tent Canopy (Ridge Along Z)
  const kneeGeo = makeRoundedBox(L.wallThick, L.eaveH, L.tentD - 0.04 * S, 0.014 * S, 2, 2.4);
  for (const sgn of [-1, 1]) {
    const kw = makeMesh(`tent_kneewall_${sgn > 0 ? 'l' : 'r'}`, kneeGeo, matCanvas);
    kw.position.set(sgn * (L.tentW * 0.5 - L.wallThick * 0.5), L.baseH - 0.015 * S + L.eaveH * 0.5, 0);
    animGroup.add(kw);
  }
  kneeGeo.dispose();

  const roofGeo = makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' });
  const canopyRoof = markNamedPart(makeMesh('tent_canopy_roof', roofGeo, matCanvas));
  canopyRoof.position.set(0, L.roofBaseY, 0);
  animGroup.add(canopyRoof);
  roofGeo.dispose();

  // Contrast eave trim bands along left/right flared edges
  const eaveTrimGeo = makeRoundedBox(0.046 * S, 0.055 * S, L.roofD + 0.02 * S, 0.012 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const trim = makeMesh(`tent_eave_trim_${sgn > 0 ? 'l' : 'r'}`, eaveTrimGeo, matTrim);
    trim.position.set(sgn * (L.roofW * 0.5 - 0.012 * S), L.roofBaseY - 0.012 * S, 0);
    animGroup.add(trim);
  }
  eaveTrimGeo.dispose();

  // 3. Back Gable Wall + Rear Screened Vent Window (Back-3/4 Polish)
  const gHalfW = L.tentW * 0.485;
  const backZ = -L.tentD * 0.5 + L.wallThick * 0.5;
  const backPts = [[-gHalfW, L.baseH - 0.018 * S]];
  for (let i = 0; i <= 10; i++) {
    const gx = -gHalfW + (i / 10) * (gHalfW * 2);
    const gy = L.roofBaseY + evalFlaredRoofY(gx, backZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'z') + 0.022 * S;
    backPts.push([gx, gy]);
  }
  backPts.push([gHalfW, L.baseH - 0.018 * S]);
  const backWallGeo = makeBeveledExtrude(backPts, L.wallThick, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 });
  const backWall = markNamedPart(makeMesh('tent_back_wall', backWallGeo, matCanvas));
  backWall.position.set(0, 0, backZ);
  animGroup.add(backWall);
  backWallGeo.dispose();

  const ventFrame = makeMesh('tent_rear_vent_frame', makeRecessedPanel(0.46 * S, 0.34 * S, 0.065 * S, 0.045 * S, 0.038 * S, 0.01 * S), matTrim);
  ventFrame.position.set(0, L.baseH + 0.72 * S, -L.tentD * 0.5 - 0.018 * S);
  ventFrame.rotation.y = Math.PI;
  animGroup.add(ventFrame);

  const ventShade = makeMesh('tent_rear_vent_shade', makeRoundedBox(0.52 * S, 0.028 * S, 0.22 * S, 0.008 * S, 1, 2.5), matCanvas);
  ventShade.position.set(0, L.baseH + 0.90 * S, -L.tentD * 0.5 - 0.095 * S);
  ventShade.rotation.x = -0.32;
  animGroup.add(ventShade);

  // 4. Front Gable Wall Around Open Doorway (Left Cheek, Right Cheek, Top Header)
  const frontZ = L.tentD * 0.5 - L.wallThick * 0.5;
  const halfDoor = L.doorW * 0.5;

  for (const sgn of [-1, 1]) {
    const xInner = sgn * halfDoor;
    const xOuter = sgn * gHalfW;
    const xMin = Math.min(xInner, xOuter);
    const xMax = Math.max(xInner, xOuter);
    const cheekPts = [[xMin, L.baseH - 0.018 * S]];
    for (let i = 0; i <= 5; i++) {
      const gx = xMin + (i / 5) * (xMax - xMin);
      const gy = L.roofBaseY + evalFlaredRoofY(gx, frontZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'z') + 0.022 * S;
      cheekPts.push([gx, gy]);
    }
    cheekPts.push([xMax, L.baseH - 0.018 * S]);
    const cheekGeo = makeBeveledExtrude(cheekPts, L.wallThick, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 });
    const cheek = makeMesh(`tent_front_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matCanvas);
    cheek.position.set(0, 0, frontZ);
    animGroup.add(cheek);
    cheekGeo.dispose();
  }

  const hdrHalfW = halfDoor + 0.025 * S;
  const hdrPts = [[-hdrHalfW, L.doorTopY - 0.015 * S]];
  for (let i = 0; i <= 8; i++) {
    const gx = -hdrHalfW + (i / 8) * (hdrHalfW * 2);
    const gy = L.roofBaseY + evalFlaredRoofY(gx, frontZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'z') + 0.022 * S;
    hdrPts.push([gx, gy]);
  }
  hdrPts.push([hdrHalfW, L.doorTopY - 0.015 * S]);
  const hdrGeo = makeBeveledExtrude(hdrPts, L.wallThick, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 });
  const frontHeader = markNamedPart(makeMesh('tent_front_header', hdrGeo, matTrim));
  frontHeader.position.set(0, 0, frontZ);
  animGroup.add(frontHeader);
  hdrGeo.dispose();

  // Embroidered Circular Scout Trail Patch Decal on Front Header
  const patchMat = makeCanvasDecal('mat_tent_trail_patch', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3F32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#56A846';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.72, h * 0.62);
    ctx2d.lineTo(w * 0.28, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP 07', w * 0.5, h * 0.79, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.58, metalness: 0.04 });
  mountSurfaceDecal('tent_trail_patch', frontHeader, patchMat, [0.26 * S, 0.26 * S], {
    face: '+z', shape: 'circle', offsetUV: [0, -0.04 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // 5. Articulated Front Canvas Flaps (door_l_pivot & door_r_pivot — Zeroed Rest Pose)
  const flapW = L.doorW * 0.5 - 0.008 * S;
  const flapH = L.doorH - 0.02 * S;
  const flapGeo = makeRoundedBox(flapW, flapH, 0.032 * S, 0.008 * S, 2, 2.4);
  const flapHemGeo = makeRoundedBox(0.036 * S, flapH + 0.006 * S, 0.038 * S, 0.008 * S, 1, 2.5);
  const toggleGeo = makeRoundedBox(0.055 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pivot = markNamedPart(mountPivotAtLocal(
      `door_${tag}_pivot`,
      animGroup,
      [sgn * halfDoor, L.baseH + flapH * 0.5, L.tentD * 0.5 + 0.006 * S],
      {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: sgn > 0 ? { y: [0, 125] } : { y: [-125, 0] },
        defaultOpenRatio: openAmount
      }
    ));
    const offsetGrp = makeOffsetGroup(pivot, `door_${tag}_offset`, { rot: [0, sgn * openAmount * 2.02, 0] });

    const flap = makeMesh(`tent_flap_${tag}`, flapGeo, matCanvas);
    flap.position.set(-sgn * (flapW * 0.5), 0, 0);
    offsetGrp.add(flap);

    const hem = makeMesh(`tent_flap_hem_${tag}`, flapHemGeo, matLeather);
    hem.position.set(-sgn * (flapW - 0.018 * S), 0, 0.004 * S);
    offsetGrp.add(hem);

    for (const ty of [-0.22 * S, 0.14 * S]) {
      const toggle = makeMesh(`tent_toggle_${tag}_${ty > 0 ? 'top' : 'bot'}`, toggleGeo, matWood);
      toggle.position.set(-sgn * (flapW - 0.042 * S), ty, 0.024 * S);
      offsetGrp.add(toggle);
    }
  }
  flapGeo.dispose(); flapHemGeo.dispose(); toggleGeo.dispose();

  // 6. Timber Ridge Beam, Front/Rear A-Frame Poles, Brass Finials & Guylines/Stakes
  const ridgeY = L.roofBaseY + L.pitchH + 0.022 * S;
  const ridgeHalfD = L.roofD * 0.5 + 0.14 * S;
  const ridgePole = markNamedPart(makeStrutBetween(
    'tent_ridge_pole', [0, ridgeY, -ridgeHalfD], [0, ridgeY, ridgeHalfD], L.rPole, matWood, { parent: animGroup, embed: 0.0 }
  ));
  void ridgePole;

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.02 * S], [L.rPole * 1.15, -0.02 * S], [L.rPole * 1.25, 0.02 * S],
    [L.rPole * 0.95, 0.06 * S], [0, 0.08 * S]
  ], 10));
  for (const sz of [-1, 1]) {
    const fin = makeMesh(`tent_ridge_finial_${sz > 0 ? 'f' : 'b'}`, finialGeo, matBrass);
    fin.position.set(0, ridgeY, sz * ridgeHalfD);
    fin.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    animGroup.add(fin);
  }
  finialGeo.dispose();

  // Front & Rear Exterior Wooden A-Frame Poles + Leather Lashings
  const lashGeo = new THREE.TorusGeometry(L.rPole * 1.55, 0.014 * S, 8, 12);
  for (const sz of [-1, 1]) {
    const pz = sz * (L.tentD * 0.5 + 0.032 * S);
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `tent_aframe_pole_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.tentW * 0.48), 0.015 * S, pz],
        [-sx * 0.06 * S, ridgeY + 0.10 * S, pz],
        L.rPole * 0.88, matWood, { parent: animGroup, embed: 0.01 * S }
      );
    }
    const lash = makeMesh(`tent_pole_lashing_${sz > 0 ? 'f' : 'b'}`, lashGeo, matLeather);
    lash.position.set(0, ridgeY - 0.02 * S, pz);
    animGroup.add(lash);
  }
  lashGeo.dispose();

  // Cute Woven Pennant Flag on Top Front Ridge
  const pennantPts = [[0, 0], [0, 0.16 * S], [0.28 * S, 0.08 * S]];
  const pennantGeo = makeBeveledExtrude(pennantPts, 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const pennant = makeMesh('tent_ridge_pennant', pennantGeo, matBedding);
  pennant.position.set(0, ridgeY + 0.02 * S, ridgeHalfD - 0.06 * S);
  pennant.rotation.y = Math.PI;
  animGroup.add(pennant);
  pennantGeo.dispose();

  // 4 Corner Guylines + Tilted Ground Stakes + Brass Tensioners
  const stakeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPeg * 0.45, 0.03 * S], [L.rPeg, 0.15 * S], [L.rPeg * 1.35, 0.18 * S], [0, 0.19 * S]
  ], 8));
  const sliderGeo = makeRoundedBox(0.026 * S, 0.016 * S, 0.044 * S, 0.005 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const eavePt = [sx * (L.roofW * 0.485), L.roofBaseY + 0.02 * S, sz * (L.tentD * 0.40)];
      const stakeX = sx * (L.roofW * 0.5 + 0.34 * S);
      const stakeZ = sz * (L.tentD * 0.44);
      const stake = makeMesh(`tent_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matIron);
      stake.position.set(stakeX, 0.006 * S, stakeZ);
      stake.rotation.z = -sx * 0.24;
      animGroup.add(stake);

      const ropeEnd = [stakeX - sx * 0.02 * S, 0.13 * S, stakeZ];
      makeStrutBetween(`tent_guyline_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, eavePt, ropeEnd, L.rGuy, matRope, { parent: animGroup, embed: 0.01 * S });

      const slider = makeMesh(`tent_tensioner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, sliderGeo, matBrass);
      slider.position.set((eavePt[0] + ropeEnd[0]) * 0.5, (eavePt[1] + ropeEnd[1]) * 0.5, (eavePt[2] + ropeEnd[2]) * 0.5);
      slider.rotation.z = sx * 0.65;
      animGroup.add(slider);
    }
  }
  stakeGeo.dispose(); sliderGeo.dispose();

  // 7. Cozy Interior: Quilted Sleeping Bag, Plump Pillow & Hanging Brass Lantern
  const sleepY = L.baseH * 0.52 + 0.022 * S;
  const bagW = Math.min(0.68 * S, L.tentW * 0.36);
  const bagD = L.tentD * 0.62;
  const sleepBag = markNamedPart(makeMesh('tent_sleeping_bag', makeRoundedBox(bagW, 0.12 * S, bagD, 0.045 * S, 2, 2.3), matBedding));
  sleepBag.position.set(-L.tentW * 0.18, sleepY + 0.055 * S, -0.10 * S);
  sleepBag.rotation.y = (rand() - 0.5) * 0.06;
  animGroup.add(sleepBag);

  const bagCuff = makeMesh('tent_sleeping_cuff', makeRoundedBox(bagW + 0.02 * S, 0.135 * S, 0.18 * S, 0.045 * S, 2, 2.3), matTrim);
  bagCuff.position.set(-L.tentW * 0.18, sleepY + 0.065 * S, -0.10 * S + bagD * 0.42);
  animGroup.add(bagCuff);

  const pillow = makeMesh('tent_pillow', makeSmoothBlob(0.16 * S, {
    wSeg: 12, hSeg: 8, amp: 0.06, scaleX: 1.45, scaleY: 0.58, scaleZ: 0.95, seed: 11
  }), matTrim);
  pillow.position.set(-L.tentW * 0.18, sleepY + 0.13 * S, -0.10 * S - bagD * 0.34);
  pillow.rotation.set(0.14, 0.08, -0.05);
  animGroup.add(pillow);

  // Hanging Brass Lantern inside front ridge
  const lanternZ = L.tentD * 0.18;
  const lanternTopY = ridgeY - 0.04 * S;
  const lanternCenterY = ridgeY - 0.30 * S;
  makeStrutBetween('tent_lantern_hook', [0, lanternTopY, lanternZ], [0, lanternCenterY + 0.11 * S, lanternZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.01 * S });

  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rLantern * 1.15, 0.01 * S], [L.rLantern * 0.78, 0.055 * S], [0, 0.075 * S]
  ], 10));
  const lanternCap = markNamedPart(makeMesh('tent_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(0, lanternCenterY + 0.055 * S, lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rLantern * 1.08, 0], [L.rLantern * 1.02, 0.045 * S], [0, 0.05 * S]
  ], 10));
  const lanternBase = makeMesh('tent_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(0, lanternCenterY - 0.095 * S, lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternCore = makeMesh('tent_lantern_core', makeSmoothBlob(L.rLantern * 0.44, {
    wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 3
  }), matLanternCore, false);
  lanternCore.position.set(0, lanternCenterY, lanternZ);
  animGroup.add(lanternCore);

  const lanternGlassGeo = makeLatheProfile([
    [0, -0.055 * S], [L.rLantern * 0.86, -0.055 * S], [L.rLantern * 0.94, 0], [L.rLantern * 0.82, 0.06 * S], [0, 0.06 * S]
  ], 12);
  const lanternGlass = makeMesh('tent_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(0, lanternCenterY, lanternZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  // 8. Optional Front Shade Awning & Asymmetric Camp Gear (hasAwningAndGear)
  if (hasAwningAndGear) {
    const awningZ = L.tentD * 0.5 + L.awningD;
    const awningHalfW = L.tentW * 0.52;
    const awningPoleTopY = L.doorTopY + 0.14 * S;

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      makeStrutBetween(
        `awning_pole_${tag}`,
        [sgn * awningHalfW, 0.01 * S, awningZ],
        [sgn * awningHalfW, awningPoleTopY, awningZ],
        L.rPole * 0.82, matWood, { parent: animGroup, embed: 0.01 * S }
      );
      const cap = makeMesh(`awning_pole_cap_${tag}`, makeRoundedBox(0.065 * S, 0.036 * S, 0.065 * S, 0.012 * S, 1, 2.5), matBrass);
      cap.position.set(sgn * awningHalfW, awningPoleTopY + 0.01 * S, awningZ);
      animGroup.add(cap);

      const frontStakeX = sgn * (awningHalfW + 0.22 * S);
      const frontStakeZ = awningZ + 0.34 * S;
      const fStakeGeo = makeLatheProfile([
        [0, 0], [L.rPeg * 0.45, 0.025 * S], [L.rPeg, 0.14 * S], [0, 0.16 * S]
      ], 8);
      const fStake = makeMesh(`awning_stake_${tag}`, fStakeGeo, matIron);
      fStake.position.set(frontStakeX, 0.005 * S, frontStakeZ);
      fStake.rotation.x = 0.22;
      animGroup.add(fStake);
      fStakeGeo.dispose();

      makeStrutBetween(
        `awning_guyline_${tag}`,
        [sgn * awningHalfW, awningPoleTopY - 0.02 * S, awningZ],
        [frontStakeX, 0.11 * S, frontStakeZ],
        L.rGuy, matRope, { parent: animGroup, embed: 0.01 * S }
      );
    }

    // Sloped Canvas Shade Awning Canopy bridging front roof eaves to awning poles
    const awningMidY = (ridgeY - 0.12 * S + awningPoleTopY) * 0.5;
    const awningMidZ = (L.tentD * 0.5 + awningZ) * 0.5;
    const awningSlope = Math.atan2((ridgeY - 0.12 * S) - awningPoleTopY, L.awningD);
    const awningLen = Math.hypot(L.awningD, (ridgeY - 0.12 * S) - awningPoleTopY) + 0.08 * S;
    const awningMesh = markNamedPart(makeMesh('tent_front_awning', makeRoundedBox(awningHalfW * 2 + 0.10 * S, 0.042 * S, awningLen, 0.014 * S, 2, 2.4), matTrim));
    awningMesh.position.set(0, awningMidY, awningMidZ);
    awningMesh.rotation.x = awningSlope;
    animGroup.add(awningMesh);

    // Asymmetric Exterior Camp Gear #1: Right-Side Rolled Bedroll with Leather Cinch Straps (-X)
    const rollX = -(L.tentW * 0.5 + L.rRoll + 0.07 * S);
    const rollZ = -0.18 * S;
    const duckboard = makeMesh('camp_bedroll_plank', makeRoundedBox(0.36 * S, 0.036 * S, 0.72 * S, 0.01 * S, 1, 2.5), matWood);
    duckboard.position.set(rollX, 0.018 * S, rollZ);
    duckboard.rotation.y = 0.05;
    animGroup.add(duckboard);

    const rollGeo = makeLatheProfile([
      [0, -0.30 * S], [L.rRoll * 0.92, -0.30 * S], [L.rRoll, -0.25 * S],
      [L.rRoll, 0.25 * S], [L.rRoll * 0.92, 0.30 * S], [0, 0.30 * S]
    ], 14);
    const bedroll = markNamedPart(makeMesh('camp_bedroll_outer', rollGeo, matBedding));
    bedroll.position.set(rollX, 0.036 * S + L.rRoll * 0.95, rollZ);
    bedroll.rotation.set(Math.PI * 0.5, 0.05, 0);
    animGroup.add(bedroll);
    rollGeo.dispose();

    const strapPts = [];
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      strapPts.push([Math.cos(a) * (L.rRoll + 0.008 * S), Math.sin(a) * (L.rRoll + 0.008 * S), 0]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 16, 6, { closed: true, profile: 'strap', aspect: 0.45 });
    for (const dz of [-0.15 * S, 0.15 * S]) {
      const strap = makeMesh(`camp_bedroll_strap_${dz > 0 ? 'f' : 'b'}`, strapGeo, matLeather);
      strap.position.set(rollX, 0.036 * S + L.rRoll * 0.95, rollZ + dz);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    // Asymmetric Exterior Camp Gear #2: Front-Left Wooden Supply Crate & Enamel Mug (+X)
    const crateX = L.tentW * 0.5 + 0.26 * S;
    const crateZ = L.tentD * 0.5 + 0.18 * S;
    const crateW = 0.38 * S;
    const crateH = 0.30 * S;
    const crateD = 0.34 * S;
    const crateMesh = markNamedPart(makeMesh('camp_supply_crate', makeRoundedBox(crateW, crateH, crateD, 0.022 * S, 2, 2.5), matWood));
    crateMesh.position.set(crateX, crateH * 0.5, crateZ);
    crateMesh.rotation.y = -0.18;
    animGroup.add(crateMesh);

    const mugGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.055 * S, 0.095 * S], [0.044 * S, 0.095 * S], [0.042 * S, 0.015 * S], [0, 0.015 * S]
    ], 12);
    const campMug = makeMesh('camp_tin_mug', mugGeo, matBrass);
    campMug.position.set(crateX - 0.04 * S, crateH - 0.004 * S, crateZ + 0.03 * S);
    animGroup.add(campMug);
    mugGeo.dispose();
  }

  // 9. Standard Interactive Prop Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.baseH * 0.55 + 0.02 * S, 0.12 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.tentW * 0.34, 0.02 * S, L.tentD * 0.5 + 0.42 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, ridgeY + L.rPole + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_tent_main',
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