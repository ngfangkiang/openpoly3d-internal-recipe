// Asset: scrap_metal_firepit | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'scrap_metal_firepit',
  name: 'Scrap Metal Firepit',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'light_source', 'customizable_colorway'],
  sceneTags: ['firepit', 'scrap', 'metal', 'camp', 'cooking', 'survival', 'fire', 'wasteland'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the ember bed inside the firepit bowl for fire VFX or roasting props',
    top_stack: 'Center of the hinged grill grate for pots, skillets, or camping kettles',
    slot_1: 'Side scrap utility shelf mount for small tools, tin cans, or tinder boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rusted_drum',
      options: ['rusted_drum', 'charred_iron', 'salvage_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    hasWindBaffle: {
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
      label: 'Rusted Drum Firepit',
      values: { colorway: 'rusted_drum', accentColor: '', bowlRadius: 0.48, hasWindBaffle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Camp Brazier',
      values: { colorway: 'charred_iron', accentColor: '', bowlRadius: 0.36, hasWindBaffle: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Salvage Pit',
      values: { colorway: 'salvage_hazard', accentColor: '', bowlRadius: 0.62, hasWindBaffle: true, openAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Blazing Night Firepit',
      values: { colorway: 'charred_iron', accentColor: '#FF7A1A', bowlRadius: 0.50, hasWindBaffle: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Plasma Brazier',
      values: { colorway: 'salvage_hazard', accentColor: '#00E5FF', bowlRadius: 0.54, hasWindBaffle: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cast_iron_camp_kettle',
    'scrap_metal_log_rack',
    'weathered_jerrycan_stool',
    'tin_lantern_tripod'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rusted_drum', 'charred_iron', 'salvage_hazard'], 'rusted_drum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlRadius = clamp(options.bowlRadius, 0.36, 0.62, 0.48);
  const hasWindBaffle = options.hasWindBaffle !== undefined ? Boolean(options.hasWindBaffle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlRadius, hasWindBaffle, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    rusted_drum:    { bowl: '#6D4334', patch: '#9A5B36', iron: '#3A4048', brass: '#D4A24C', wood: '#7D512D', ash: '#4F5359', ember: '#FF6B1A', flame: '#FFAE2C' },
    charred_iron:   { bowl: '#3D424A', patch: '#58606B', iron: '#2A2F36', brass: '#C49A48', wood: '#664328', ash: '#464A50', ember: '#FF5E1A', flame: '#FFB833' },
    salvage_hazard: { bowl: '#4E5864', patch: '#D19A2E', iron: '#323840', brass: '#D9AE52', wood: '#875732', ash: '#545960', ember: '#FF731C', flame: '#FFC238' }
  };
  const pal = PALETTES[colorway] || PALETTES.rusted_drum;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rBowl = bowlRadius * S;
  const rRim = rBowl * 1.06;
  const rInner = rBowl * 0.90;
  const rGrate = rRim * 0.96;
  const legH = 0.24 * S;
  const bowlH = 0.34 * S;
  const bowlBotY = legH;
  const rimY = bowlBotY + bowlH;
  const ashFloorY = bowlBotY + 0.065 * S;
  const legBraceY = legH * 0.48;
  const lidHingeY = rimY + 0.018 * S;
  const lidHingeZ = -rRim;
  const baffleH = 0.34 * S;
  const baffleZ = lidHingeZ - 0.045 * S;

  const L = strictLayout({
    S, rBowl, rRim, rInner, rGrate, legH, bowlH, bowlBotY, rimY,
    ashFloorY, legBraceY, lidHingeY, lidHingeZ, baffleH, baffleZ, hasWindBaffle
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matBowl = makeMat('mat_firepit_bowl', 'primary_surface', {
    color: pal.bowl, roughness: 0.58, metalness: 0.46, hdrMetalness: 0.78,
    microKind: 'metal', weathering: 'subtle'
  });
  const matPatch = makeMat('mat_firepit_patch', 'secondary_trim', {
    color: pal.patch, roughness: 0.48, metalness: 0.42, hdrMetalness: 0.72,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIron = makeMat('mat_firepit_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_firepit_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_firepit_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'bark'
  });
  const matAsh = makeMat('mat_firepit_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.90, metalness: 0.0, microKind: 'stone'
  });
  const matEmber = makeMat('mat_firepit_ember', 'emissive_core', {
    color: emberHex, roughness: 0.36, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_firepit_flame', 'emissive_core', {
    color: flameHex, roughness: 0.16, metalness: 0.0,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.52,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.52,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rusted_drum;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_firepit_bowl) matByName.mat_firepit_bowl.color.set(p.bowl);
    if (matByName.mat_firepit_patch) matByName.mat_firepit_patch.color.set(p.patch);
    if (matByName.mat_firepit_iron) matByName.mat_firepit_iron.color.set(p.iron);
    if (matByName.mat_firepit_brass) matByName.mat_firepit_brass.color.set(p.brass);
    if (matByName.mat_firepit_wood) matByName.mat_firepit_wood.color.set(p.wood);
    if (matByName.mat_firepit_ash) matByName.mat_firepit_ash.color.set(p.ash);
    if (matByName.mat_firepit_ember) {
      matByName.mat_firepit_ember.color.set(eHex);
      setDayEmissive(matByName.mat_firepit_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_firepit_ember, eHex, 1.65);
    }
    if (matByName.mat_firepit_flame) {
      matByName.mat_firepit_flame.color.set(fHex);
      setDayEmissive(matByName.mat_firepit_flame, fHex, 0.52);
      setNightEmissive(matByName.mat_firepit_flame, fHex, 1.85);
    }
  });

  // 1. Hollow double-walled corrugated scrap-drum fire bowl
  const bowlProfile = [
    [0, L.bowlBotY],
    [L.rBowl * 0.72, L.bowlBotY],
    [L.rBowl * 0.88, L.bowlBotY + L.bowlH * 0.14],
    [L.rBowl * 0.96, L.bowlBotY + L.bowlH * 0.34],
    [L.rBowl * 1.02, L.bowlBotY + L.bowlH * 0.42],
    [L.rBowl * 0.97, L.bowlBotY + L.bowlH * 0.50],
    [L.rBowl * 0.99, L.bowlBotY + L.bowlH * 0.72],
    [L.rBowl * 1.04, L.bowlBotY + L.bowlH * 0.80],
    [L.rBowl * 0.99, L.bowlBotY + L.bowlH * 0.88],
    [L.rRim, L.rimY - 0.014 * S],
    [L.rRim + 0.012 * S, L.rimY + 0.006 * S],
    [L.rRim - 0.016 * S, L.rimY + 0.018 * S],
    [L.rInner, L.rimY],
    [L.rInner * 0.96, L.bowlBotY + L.bowlH * 0.48],
    [L.rInner * 0.82, L.ashFloorY + 0.025 * S],
    [L.rInner * 0.68, L.ashFloorY],
    [0, L.ashFloorY]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, 28, null, 38);
  const bowlMesh = markNamedPart(makeMesh('firepit_bowl', bowlGeo, matBowl));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // 2. Heavy 4-leg welded iron stand + floor footpads + lower tension ring
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.010 * S, 1, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const legSpreadR = L.rBowl * 0.94;
  const legTopR = L.rBowl * 0.78;

  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const fx = ca * legSpreadR;
    const fz = sa * legSpreadR;
    const tx = ca * legTopR;
    const tz = sa * legTopR;

    const foot = makeMesh(`firepit_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(fx, 0.016 * S, fz);
    foot.rotation.y = -ang;
    animGroup.add(foot);

    makeStrutBetween(`firepit_leg_${i + 1}`, [fx, 0.022 * S, fz], [tx, L.bowlBotY + 0.055 * S, tz], [0.026 * S, 0.030 * S], matIron, {
      embedA: 0.012 * S, embedB: 0.024 * S, radialSeg: 8, parent: animGroup
    });

    makeStrutBetween(
      `firepit_leg_brace_${i + 1}`,
      [ca * (legSpreadR * 0.88), L.legBraceY, sa * (legSpreadR * 0.88)],
      [ca * (L.rBowl * 0.52), L.bowlBotY + 0.015 * S, sa * (L.rBowl * 0.52)],
      [0.015 * S, 0.015 * S], matIron,
      { embedA: 0.014 * S, embedB: 0.018 * S, radialSeg: 6, parent: animGroup }
    );

    const footBolt = makeMesh(`firepit_foot_bolt_${i + 1}`, rivetGeo, matBrass);
    footBolt.position.set(fx + ca * 0.028 * S, 0.034 * S, fz + sa * 0.028 * S);
    animGroup.add(footBolt);
  }
  footGeo.dispose();

  const lowerRingGeo = new THREE.TorusGeometry(legSpreadR * 0.86, 0.016 * S, 8, 24);
  const lowerRing = markNamedPart(makeMesh('firepit_lower_ring', lowerRingGeo, matIron));
  lowerRing.rotation.x = Math.PI * 0.5;
  lowerRing.position.set(0, L.legBraceY, 0);
  animGroup.add(lowerRing);
  lowerRingGeo.dispose();

  // 3. Welded scrap armor patches around drum perimeter + chunky rivets
  const patchSpecs = [
    { name: 'scrap_patch_front', ang: 0.0, w: 0.28 * S, h: 0.14 * S, y: L.bowlBotY + L.bowlH * 0.68, tilt: 0.03 },
    { name: 'scrap_patch_left', ang: Math.PI * 0.62, w: 0.22 * S, h: 0.13 * S, y: L.bowlBotY + L.bowlH * 0.62, tilt: -0.05 },
    { name: 'scrap_patch_right', ang: -Math.PI * 0.58, w: 0.24 * S, h: 0.12 * S, y: L.bowlBotY + L.bowlH * 0.54, tilt: 0.06 },
    { name: 'scrap_patch_back', ang: Math.PI * 0.96, w: 0.26 * S, h: 0.14 * S, y: L.bowlBotY + L.bowlH * 0.60, tilt: -0.04 }
  ];
  let frontPatchMesh = null;
  for (const ps of patchSpecs) {
    const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(ps.w, ps.h, 0.024 * S, 0.007 * S, 1, smooth));
    const pMesh = makeMesh(ps.name, pGeo, matPatch);
    const sx = Math.sin(ps.ang);
    const cz = Math.cos(ps.ang);
    const rPatch = L.rBowl * 0.995;
    pMesh.position.set(sx * rPatch, ps.y, cz * rPatch);
    pMesh.rotation.set(0, ps.ang, ps.tilt);
    animGroup.add(pMesh);
    if (ps.name === 'scrap_patch_front') frontPatchMesh = pMesh;
    pGeo.dispose();

    for (const rx of [-1, 1]) {
      for (const ry of [-1, 1]) {
        const lx = rx * (ps.w * 0.38);
        const ly = ry * (ps.h * 0.34);
        const lz = 0.013 * S;
        const rv = makeMesh(`${ps.name}_rv_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(
          pMesh.position.x + Math.cos(ps.ang) * lx + Math.sin(ps.ang) * lz,
          pMesh.position.y + ly,
          pMesh.position.z - Math.sin(ps.ang) * lx + Math.cos(ps.ang) * lz
        );
        animGroup.add(rv);
      }
    }
  }

  // Front industrial hazard stencil decal on the front scrap patch
  const matStencil = makeCanvasDecal('mat_firepit_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A926';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - h * 0.25, 22);
      ctx2d.lineTo(x - h * 0.25, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E5A926';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOT // 09', w * 0.5, h * 0.64, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  if (frontPatchMesh) {
    mountSurfaceDecal('firepit_front_stencil', frontPatchMesh, matStencil, [0.22 * S, 0.10 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 4. Front lower ash-draft damper housing + prismatic sliding ash drawer
  const ventHousingGeo = makeRecessedPanel(0.22 * S, 0.095 * S, 0.065 * S, 0.024 * S, 0.042 * S, 0.008 * S, { upAxis: '+z' });
  const ventHousing = markNamedPart(makeMesh('firepit_ash_housing', ventHousingGeo, matIron));
  ventHousing.position.set(0, L.bowlBotY + 0.085 * S, L.rBowl * 0.90);
  animGroup.add(ventHousing);
  ventHousingGeo.dispose();

  const ashDrawerPivot = markNamedPart(mountPivotAtLocal('ash_drawer_pivot', animGroup, [0, L.bowlBotY + 0.085 * S, L.rBowl * 0.92], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.14 * S] },
    defaultOpenRatio: 0
  }));
  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.064 * S, 0.022 * S, 0.006 * S, 1, smooth));
  const drawerFace = makeMesh('firepit_ash_damper', drawerFaceGeo, matPatch);
  drawerFace.position.set(0, 0, 0.012 * S);
  ashDrawerPivot.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerKnobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.010 * S, 0.018 * S], [0.020 * S, 0.026 * S], [0.018 * S, 0.036 * S], [0, 0.038 * S]
  ], 12);
  const drawerKnob = makeMesh('firepit_damper_knob', drawerKnobGeo, matBrass);
  drawerKnob.rotation.x = Math.PI * 0.5;
  drawerKnob.position.set(0, 0, 0.020 * S);
  ashDrawerPivot.add(drawerKnob);
  drawerKnobGeo.dispose();

  // 5. Forged side lift handles at +-X
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.14 * S, 0.008 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const brk = makeMesh(`firepit_handle_brk_${tag}`, bracketGeo, matIron);
    brk.position.set(sx * (L.rBowl * 0.99), L.bowlBotY + L.bowlH * 0.78, 0);
    animGroup.add(brk);

    const hCurve = [
      [sx * (L.rBowl * 0.99), L.bowlBotY + L.bowlH * 0.78, -0.052 * S],
      [sx * (L.rBowl * 1.13), L.bowlBotY + L.bowlH * 0.76, -0.048 * S],
      [sx * (L.rBowl * 1.15), L.bowlBotY + L.bowlH * 0.74, 0],
      [sx * (L.rBowl * 1.13), L.bowlBotY + L.bowlH * 0.76, 0.048 * S],
      [sx * (L.rBowl * 0.99), L.bowlBotY + L.bowlH * 0.78, 0.052 * S]
    ];
    const hGeo = makeTaperedTube(hCurve, 0.014 * S, 14, 8, { capEnds: true });
    const hMesh = makeMesh(`firepit_handle_${tag}`, hGeo, matIron);
    animGroup.add(hMesh);
    hGeo.dispose();
  }
  bracketGeo.dispose();

  // 6. Interior ash bed, split firewood logs, glowing embers & stylized flame tongues
  const ashGeo = makeSmoothBlob(L.rInner * 0.80, {
    wSeg: 16, hSeg: 10, amp: 0.07, freq: 3.4, scaleX: 1.0, scaleY: 0.18, scaleZ: 1.0, seed: 13
  });
  const ashMesh = markNamedPart(makeMesh('firepit_ash_bed', ashGeo, matAsh));
  ashMesh.position.set(0, L.ashFloorY + 0.032 * S, 0);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const logLen = L.rInner * 1.18;
  const rLog = 0.040 * S;
  const logBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(rLog * 0.86, rLog * 1.04, logLen, 7, 1)));
  for (let i = 0; i < 5; i++) {
    const ang = i * (Math.PI * 2 / 5) + 0.25;
    const microTilt = (rand() - 0.5) * 0.08;
    const logMesh = makeMesh(`firepit_log_${i + 1}`, logBaseGeo, matWood);
    logMesh.position.set(Math.cos(ang) * (L.rInner * 0.26), L.ashFloorY + 0.095 * S + (i % 2) * 0.018 * S, Math.sin(ang) * (L.rInner * 0.26));
    logMesh.rotation.set(Math.PI * 0.37 + microTilt, ang + Math.PI * 0.5, 0.14 * (i % 2 ? 1 : -1));
    animGroup.add(logMesh);
  }
  logBaseGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.034 * S, 0)));
  const emberOffsets = [
    [0.00, 0.06, 0.00, 1.25], [-0.11, 0.05, 0.08, 0.95], [0.12, 0.05, 0.06, 1.05],
    [-0.08, 0.05, -0.10, 0.90], [0.09, 0.05, -0.09, 1.00], [0.02, 0.07, 0.13, 0.85], [-0.14, 0.04, -0.02, 0.82]
  ];
  for (const [idx, [ex, ey, ez, sc]] of emberOffsets.entries()) {
    const emb = makeMesh(`firepit_ember_${idx + 1}`, emberGeo, matEmber, false);
    emb.position.set(ex * S, L.ashFloorY + ey * S, ez * S);
    emb.scale.set(sc * 1.15, sc * 0.72, sc);
    emb.rotation.set(idx * 0.6, idx * 1.1, idx * 0.4);
    animGroup.add(emb);
  }
  emberGeo.dispose();

  const flameProfile = [
    [0, 0], [0.042 * S, 0.015 * S], [0.050 * S, 0.050 * S],
    [0.032 * S, 0.098 * S], [0.012 * S, 0.135 * S], [0, 0.155 * S]
  ];
  const flameGeo = makeFaceted(makeLatheProfile(flameProfile, 6));
  const flameSpecs = [
    [0.00, 0.00, 1.08, 0.0, 0.0],
    [-0.055 * S, 0.035 * S, 0.82, 0.14, 0.12],
    [0.052 * S, -0.030 * S, 0.78, -0.12, -0.10]
  ];
  for (const [fi, [fx, fz, fsc, rx, rz]] of flameSpecs.entries()) {
    const fl = makeMesh(`firepit_flame_${fi + 1}`, flameGeo, matFlame, false);
    fl.position.set(fx, L.ashFloorY + 0.075 * S, fz);
    fl.scale.set(fsc, fsc, fsc);
    fl.rotation.set(rx, fi * 1.2, rz);
    animGroup.add(fl);
  }
  flameGeo.dispose();

  // 7. Hinged Welded Grill Grate (lid_pivot at upper-rear rim, opens around -X)
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.042 * S, 0.052 * S, 0.008 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`firepit_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matIron);
    kn.position.set(sx * 0.11 * S, L.lidHingeY - 0.010 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.28 * S, 8);
  const hingePin = makeMesh('firepit_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.28, 0, 0] });

  const grateCenterZ = L.rRim;
  const grateRingGeo = new THREE.TorusGeometry(L.rGrate, 0.016 * S, 8, 24);
  const grateRing = markNamedPart(makeMesh('firepit_grate_ring', grateRingGeo, matIron));
  grateRing.rotation.x = Math.PI * 0.5;
  grateRing.position.set(0, 0.012 * S, grateCenterZ);
  lidOffset.add(grateRing);
  grateRingGeo.dispose();

  // Hinge straps bridging lid_pivot origin to the grate ring
  for (const sx of [-1, 1]) {
    makeStrutBetween(`grate_hinge_strap_${sx > 0 ? 'l' : 'r'}`, [sx * 0.11 * S, 0, 0], [sx * 0.11 * S, 0.012 * S, 0.075 * S], [0.014 * S, 0.014 * S], matIron, {
      embedA: 0.010 * S, embedB: 0.016 * S, radialSeg: 6, parent: lidOffset
    });
  }

  // Parallel grill bars spanning chords of the circular grate
  const barCount = 7;
  for (let i = 0; i < barCount; i++) {
    const frac = ((i + 0.5) / barCount) * 2 - 1;
    const bx = frac * L.rGrate * 0.86;
    const chordHalf = Math.sqrt(Math.max(0.01, L.rGrate * L.rGrate - bx * bx));
    const barGeo = makeRoundedBox(0.014 * S, 0.012 * S, chordHalf * 1.96, 0.004 * S, 1, 2.2);
    const barMesh = makeMesh(`grate_bar_${i + 1}`, barGeo, matIron);
    barMesh.position.set(bx, 0.015 * S, grateCenterZ);
    lidOffset.add(barMesh);
    barGeo.dispose();
  }

  // Twin perpendicular cross-bars stepped below grill bars to prevent Z-fighting
  for (const [ci, czOff] of [[1, -L.rGrate * 0.40], [2, L.rGrate * 0.40]]) {
    const halfSpan = Math.sqrt(Math.max(0.01, L.rGrate * L.rGrate - czOff * czOff));
    const crossGeo = makeRoundedBox(halfSpan * 1.94, 0.011 * S, 0.016 * S, 0.004 * S, 1, 2.2);
    const crossMesh = makeMesh(`grate_crossbar_${ci}`, crossGeo, matIron);
    crossMesh.position.set(0, 0.003 * S, grateCenterZ + czOff);
    lidOffset.add(crossMesh);
    crossGeo.dispose();
  }

  // Front wooden lift handle on the hinged grill grate
  const gripZ = grateCenterZ + L.rGrate + 0.068 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `grate_grip_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.085 * S, 0.012 * S, grateCenterZ + L.rGrate - 0.012 * S],
      [sx * 0.085 * S, 0.022 * S, gripZ],
      [0.010 * S, 0.010 * S], matIron,
      { embedA: 0.012 * S, embedB: 0.012 * S, radialSeg: 6, parent: lidOffset }
    );
  }
  const gripProfile = [
    [0, -0.095 * S], [0.015 * S, -0.092 * S], [0.022 * S, -0.065 * S],
    [0.024 * S, 0], [0.022 * S, 0.065 * S], [0.015 * S, 0.092 * S], [0, 0.095 * S]
  ];
  const gripGeo = makeLatheProfile(gripProfile, 12);
  const gripMesh = markNamedPart(makeMesh('grate_wood_grip', gripGeo, matWood));
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, 0.022 * S, gripZ);
  lidOffset.add(gripMesh);
  gripGeo.dispose();

  // 8. Optional Structure Knob: Rear Wind/Spark Baffle + Asymmetric Left Utility Shelf & Fire Poker
  if (L.hasWindBaffle) {
    const baffleW = L.rBowl * 1.48;
    const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(baffleW, L.baffleH, 0.028 * S, 0.008 * S, 1, smooth));
    const baffleMesh = markNamedPart(makeMesh('firepit_wind_baffle', baffleGeo, matPatch));
    baffleMesh.position.set(0, L.rimY + L.baffleH * 0.42, L.baffleZ);
    animGroup.add(baffleMesh);
    baffleGeo.dispose();

    const baffleLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(baffleW + 0.028 * S, 0.032 * S, 0.056 * S, 0.008 * S, 1, smooth));
    const baffleLip = makeMesh('firepit_baffle_lip', baffleLipGeo, matIron);
    baffleLip.position.set(0, L.rimY + L.baffleH * 0.90, L.baffleZ + 0.010 * S);
    animGroup.add(baffleLip);
    baffleLipGeo.dispose();

    for (const sx of [-1, 1]) {
      const postX = sx * (baffleW * 0.42);
      makeStrutBetween(
        `baffle_stanchion_${sx > 0 ? 'l' : 'r'}`,
        [postX, L.bowlBotY + 0.08 * S, L.baffleZ + 0.045 * S],
        [postX, L.rimY + L.baffleH * 0.86, L.baffleZ - 0.012 * S],
        [0.018 * S, 0.016 * S], matIron,
        { embedA: 0.024 * S, embedB: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
      const bRivet = makeMesh(`baffle_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      bRivet.position.set(postX, L.rimY + L.baffleH * 0.56, L.baffleZ - 0.018 * S);
      animGroup.add(bRivet);
    }

    // Asymmetric left (+X) bolted scrap prep shelf + tin tinder box + hanging fire poker
    const shelfX = L.rBowl + 0.14 * S;
    const shelfY = L.rimY - 0.085 * S;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.028 * S, 0.32 * S, 0.007 * S, 1, smooth));
    const shelfMesh = markNamedPart(makeMesh('firepit_side_shelf', shelfGeo, matIron));
    shelfMesh.position.set(shelfX, shelfY, 0.04 * S);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `shelf_brace_${sz > 0 ? 'f' : 'b'}`,
        [L.rBowl * 0.90, L.bowlBotY + 0.09 * S, 0.04 * S + sz * 0.11 * S],
        [shelfX + 0.06 * S, shelfY - 0.008 * S, 0.04 * S + sz * 0.11 * S],
        [0.013 * S, 0.013 * S], matIron,
        { embedA: 0.022 * S, embedB: 0.016 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const tinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, 0.13 * S, 0.009 * S, 1, smooth));
    const tinMesh = makeMesh('firepit_tinder_tin', tinGeo, matPatch);
    tinMesh.position.set(shelfX + 0.01 * S, shelfY + 0.050 * S, -0.02 * S);
    tinMesh.rotation.y = 0.18;
    animGroup.add(tinMesh);
    tinGeo.dispose();

    const tinLatch = makeMesh('firepit_tin_latch', rivetGeo, matBrass);
    tinLatch.position.set(shelfX + 0.068 * S, shelfY + 0.058 * S, -0.01 * S);
    animGroup.add(tinLatch);

    // Hanging forged iron fire poker on front edge of the side shelf
    const pokerCurve = [
      [shelfX + 0.05 * S, shelfY + 0.008 * S, 0.21 * S],
      [shelfX + 0.05 * S, shelfY - 0.28 * S, 0.21 * S],
      [shelfX + 0.09 * S, shelfY - 0.34 * S, 0.21 * S]
    ];
    const pokerGeo = makeTaperedTube(pokerCurve, [0.011 * S, 0.009 * S, 0.007 * S], 12, 6, { capEnds: true });
    const pokerMesh = markNamedPart(makeMesh('firepit_poker', pokerGeo, matIron));
    animGroup.add(pokerMesh);
    pokerGeo.dispose();

    const pokerLoopGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 6, 12);
    const pokerLoop = makeMesh('firepit_poker_loop', pokerLoopGeo, matBrass);
    pokerLoop.position.set(shelfX + 0.05 * S, shelfY + 0.028 * S, 0.21 * S);
    animGroup.add(pokerLoop);
    pokerLoopGeo.dispose();

    addSocket('slot_1', animGroup, [shelfX, shelfY + 0.015 * S, 0.11 * S], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  } else {
    addSocket('slot_1', animGroup, [L.rBowl * 1.05, L.rimY, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  rivetGeo.dispose();

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.ashFloorY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.024 * S, grateCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_firepit_body',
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