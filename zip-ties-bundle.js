// Asset: zip_ties_bundle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Hex-packed 19-tie nylon cable-tie bundle with twin cinched straps, retail cardboard sleeve + decals, and pre-looped spare ties.
// Rig: static_diorama | Pivot: bottom-center | Align: auto-bottom

export const meta = {
  id: 'zip_ties_bundle',
  name: 'Zip Ties Bundle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['crafting', 'hardware', 'zip_ties', 'cable_ties', 'workshop', 'bundle', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of bundle sleeve for stacking small workshop tools or hardware',
    slot_1: 'Front accessory slot beside bundle for pairing loose fasteners or tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'workshop_mix',
      options: ['workshop_mix', 'tactical_black', 'safety_neon', 'natural_nylon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bundleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.40,
      max: 0.76,
      step: 0.04
    },
    hasPackagingSleeve: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSpareLoops: {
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
      label: 'Workshop Multi-Pack',
      values: { colorway: 'workshop_mix', accentColor: '', bundleLength: 0.56, hasPackagingSleeve: true, hasSpareLoops: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Loose Bundle',
      values: { colorway: 'natural_nylon', accentColor: '', bundleLength: 0.40, hasPackagingSleeve: false, hasSpareLoops: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy-Duty Safety Pack',
      values: { colorway: 'safety_neon', accentColor: '', bundleLength: 0.72, hasPackagingSleeve: true, hasSpareLoops: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'UV Tracer Tactical Pack',
      values: { colorway: 'tactical_black', accentColor: '#00E5FF', bundleLength: 0.56, hasPackagingSleeve: true, hasSpareLoops: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Unsleeved Field Bundle',
      values: { colorway: 'tactical_black', accentColor: '#FF9E2C', bundleLength: 0.64, hasPackagingSleeve: false, hasSpareLoops: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'duct_tape_roll',
    'electrical_wire_spool',
    'hardware_screw_organizer',
    'workshop_cable_cutter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['workshop_mix', 'tactical_black', 'safety_neon', 'natural_nylon'], 'workshop_mix');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bundleLength = clamp(options.bundleLength, 0.40, 0.76, 0.56);
  const hasPackagingSleeve = options.hasPackagingSleeve !== undefined ? Boolean(options.hasPackagingSleeve) : true;
  const hasSpareLoops = options.hasSpareLoops !== undefined ? Boolean(options.hasSpareLoops) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bundleLength, hasPackagingSleeve, hasSpareLoops, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    workshop_mix:  { primary: '#2E343D', secondary: '#2F6FD6', tertiary: '#E5A93B', cinch: '#C93B4B', sleeve: '#C49A6C', metal: '#B8C4D0', glow: '#00E5FF' },
    tactical_black:{ primary: '#272C34', secondary: '#3A424E', tertiary: '#525B68', cinch: '#3B8C5A', sleeve: '#3A414A', metal: '#8E99A8', glow: '#00E5FF' },
    safety_neon:   { primary: '#E88D2A', secondary: '#E6C83A', tertiary: '#3B8C5A', cinch: '#2E343D', sleeve: '#D9A74A', metal: '#B8C4D0', glow: '#FF9E2C' },
    natural_nylon: { primary: '#EFECE4', secondary: '#DCD7CA', tertiary: '#C8C2B2', cinch: '#2E343D', sleeve: '#B5895A', metal: '#D4A24C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.workshop_mix;
  const glowHex = resolveHex(accentColor, pal.glow);

  const pitch = 0.028 * S;
  const rCell = 0.0135 * S;
  const rOuter = 2.0 * pitch + rCell;
  const tieLen = bundleLength * S;
  const strapW = 0.017 * S;
  const strapT = 0.0085 * S;
  const headL = 0.032 * S;
  const headW = 0.022 * S;
  const headH = 0.020 * S;
  const tipL = 0.028 * S;
  const sleeveW = Math.min(0.165 * S, tieLen * 0.34);
  const sleeveHalf = rOuter + 0.014 * S;
  const sleeveTopY = sleeveHalf * 2.0;
  const bundleCenterY = sleeveHalf;
  const rCinch = rOuter + 0.0055 * S;
  const cinchOffsetX = hasPackagingSleeve ? (sleeveW * 0.5 + 0.038 * S) : (tieLen * 0.16);
  const rLoop1 = 0.064 * S;
  const rLoop2 = 0.048 * S;
  const loopStrapT = 0.010 * S;
  const bundleFootprintZ = hasPackagingSleeve ? sleeveHalf : (rOuter + 0.012 * S);

  const L = strictLayout({
    S, pitch, rCell, rOuter, tieLen, strapW, strapT, headL, headW, headH, tipL,
    sleeveW, sleeveHalf, sleeveTopY, bundleCenterY, rCinch, cinchOffsetX,
    rLoop1, rLoop2, loopStrapT, bundleFootprintZ
  });

  const matNylonA = makeMat('mat_zip_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matNylonB = makeMat('mat_zip_secondary', 'secondary_trim', {
    color: pal.secondary, roughness: 0.38, metalness: 0.05
  });
  const matNylonC = makeMat('mat_zip_tertiary', 'secondary_trim', {
    color: pal.tertiary, roughness: 0.40, metalness: 0.04
  });
  const matCinch = makeMat('mat_zip_cinch', 'cloth_accent', {
    color: pal.cinch, roughness: 0.36, metalness: 0.05
  });
  const matSleeve = makeMat('mat_zip_sleeve', 'wood_natural', {
    color: pal.sleeve, roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matMetal = makeMat('mat_zip_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_zip_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.workshop_mix;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_zip_primary) matByName.mat_zip_primary.color.set(p.primary);
    if (matByName.mat_zip_secondary) matByName.mat_zip_secondary.color.set(p.secondary);
    if (matByName.mat_zip_tertiary) matByName.mat_zip_tertiary.color.set(p.tertiary);
    if (matByName.mat_zip_cinch) matByName.mat_zip_cinch.color.set(p.cinch);
    if (matByName.mat_zip_sleeve) matByName.mat_zip_sleeve.color.set(p.sleeve);
    if (matByName.mat_zip_metal) matByName.mat_zip_metal.color.set(p.metal);
    if (matByName.mat_zip_glow) {
      matByName.mat_zip_glow.color.set(gHex);
      setDayEmissive(matByName.mat_zip_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_zip_glow, gHex, 1.35);
    }
  });

  // 19-tie hexagonal lattice (Ring 0: 1, Ring 1: 6, Ring 2: 12)
  const tieSlots = [{ dy: 0, dz: 0, ring: 0, ang: 0 }];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    tieSlots.push({ dy: Math.sin(a) * L.pitch, dz: Math.cos(a) * L.pitch, ring: 1, ang: a });
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const r = i % 2 === 0 ? (2.0 * L.pitch) : (Math.sqrt(3) * L.pitch);
    tieSlots.push({ dy: Math.sin(a) * r, dz: Math.cos(a) * r, ring: 2, ang: a });
  }

  const strapGeo = makeRoundedBox(L.tieLen - L.headL * 0.5, L.strapT, L.strapW, 0.0028 * S, 1, 2.3);
  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headL, L.headH, L.headW, 0.0042 * S, 1, 2.4));
  const tipGeo = makeRoundedBox(L.tipL, L.strapT * 0.72, L.strapW * 0.58, 0.0022 * S, 1, 2.2);

  const tieMats = [matNylonA, matNylonB, matNylonC];
  for (let i = 0; i < tieSlots.length; i++) {
    const slot = tieSlots[i];
    const matTie = slot.ring === 0 ? matNylonA : (slot.ring === 1 ? tieMats[i % 2] : tieMats[i % 3]);
    const staggerX = (rand() - 0.5) * 0.012 * S;
    const rollJitter = (rand() - 0.5) * 0.14;
    const cy = L.bundleCenterY + slot.dy;
    const cz = slot.dz;

    const strap = makeMesh(`zip_tie_strap_${i + 1}`, strapGeo, matTie);
    strap.position.set(staggerX + L.headL * 0.18, cy, cz);
    strap.rotation.x = slot.ang + rollJitter;
    animGroup.add(i === 0 ? markNamedPart(strap) : strap);

    const head = makeMesh(`zip_tie_head_${i + 1}`, headGeo, matTie);
    head.position.set(staggerX - L.tieLen * 0.5 + L.headL * 0.45, cy, cz);
    head.rotation.x = slot.ang + rollJitter;
    animGroup.add(i === 0 ? markNamedPart(head) : head);

    if (slot.ring === 2 && i % 2 === 0) {
      const tip = makeMesh(`zip_tie_tip_${i + 1}`, tipGeo, matTie);
      tip.position.set(staggerX + L.tieLen * 0.5 + L.tipL * 0.25, cy, cz);
      tip.rotation.x = slot.ang + rollJitter;
      animGroup.add(tip);
    }
  }
  strapGeo.dispose();
  headGeo.dispose();
  tipGeo.dispose();

  // Twin cinched binding ties wrapping the bundle perimeter
  const cinchRingPts = [];
  const cinchSegs = 20;
  for (let k = 0; k < cinchSegs; k++) {
    const a = (k / cinchSegs) * Math.PI * 2;
    cinchRingPts.push([0, L.bundleCenterY + Math.sin(a) * L.rCinch, Math.cos(a) * L.rCinch]);
  }
  const cinchStrapGeo = makeTaperedTube(cinchRingPts, 0.0068 * S, 24, 6, {
    closed: true, profile: 'strap', aspect: 0.48, normalHint: [1, 0, 0]
  });
  const cinchHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.026 * S, 0.0045 * S, 1, 2.4));
  const cinchStubGeo = makeRoundedBox(0.012 * S, 0.007 * S, 0.036 * S, 0.002 * S, 1, 2.2);
  const cinchGlowGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.2);

  for (const [ci, sx] of [[1, -1], [2, 1]]) {
    const cx = sx * L.cinchOffsetX;
    const cinchLoop = markNamedPart(makeMesh(`bundle_cinch_strap_${ci}`, cinchStrapGeo, matCinch));
    cinchLoop.position.set(cx, 0, 0);
    animGroup.add(cinchLoop);

    const headAng = 0.62;
    const hy = L.bundleCenterY + Math.sin(headAng) * (L.rCinch + 0.006 * S);
    const hz = Math.cos(headAng) * (L.rCinch + 0.006 * S);

    const cHead = makeMesh(`bundle_cinch_head_${ci}`, cinchHeadGeo, matCinch);
    cHead.position.set(cx, hy, hz);
    cHead.rotation.x = -headAng;
    animGroup.add(cHead);

    const cStub = makeMesh(`bundle_cinch_tail_${ci}`, cinchStubGeo, matCinch);
    cStub.position.set(cx, hy + 0.016 * S, hz + 0.018 * S);
    cStub.rotation.x = -0.78;
    animGroup.add(cStub);

    const cGlow = makeMesh(`bundle_cinch_tracer_${ci}`, cinchGlowGeo, matGlow, false);
    cGlow.position.set(cx, hy + 0.009 * S, hz + 0.010 * S);
    cGlow.rotation.x = -headAng;
    animGroup.add(cGlow);
  }
  cinchStrapGeo.dispose();
  cinchHeadGeo.dispose();
  cinchStubGeo.dispose();
  cinchGlowGeo.dispose();

  // Retail cardboard sleeve with hollow bundle bore, hang-tab, metal grommet & 512px labels
  if (hasPackagingSleeve) {
    const sh = L.sleeveHalf;
    const outerSq = [
      [-sh, -sh], [sh, -sh], [sh, sh], [-sh, sh]
    ];
    const holePts = [];
    const rHole = L.rOuter + 0.003 * S;
    for (let k = 0; k < 16; k++) {
      const a = -(k / 16) * Math.PI * 2;
      holePts.push([Math.cos(a) * rHole, Math.sin(a) * rHole]);
    }
    const sleeveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerSq, L.sleeveW, 0.006 * S, {
      axis: 'x', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 2, holes: [holePts]
    }));
    const sleeveMesh = markNamedPart(makeMesh('bundle_retail_sleeve', sleeveGeo, matSleeve));
    sleeveMesh.position.set(0, L.bundleCenterY, 0);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const tabW = L.sleeveW * 0.72;
    const tabH = 0.056 * S;
    const tabPts = [
      [-tabW * 0.5, 0], [tabW * 0.5, 0], [tabW * 0.42, tabH], [-tabW * 0.42, tabH]
    ];
    const slotW = tabW * 0.28;
    const slotH = 0.014 * S;
    const slotCy = tabH * 0.58;
    const slotHole = [
      [-slotW, slotCy - slotH * 0.5], [-slotW, slotCy + slotH * 0.5],
      [slotW, slotCy + slotH * 0.5], [slotW, slotCy - slotH * 0.5]
    ];
    const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabPts, 0.010 * S, 0.0025 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1, holes: [slotHole]
    }));
    const tabMesh = markNamedPart(makeMesh('bundle_hang_tab', tabGeo, matSleeve));
    tabMesh.position.set(0, L.sleeveTopY - 0.006 * S, 0);
    animGroup.add(tabMesh);
    tabGeo.dispose();

    // Brushed metal carabiner / grommet clip hooked through the hang-tab slot
    const rClip = 0.022 * S;
    const clipGeo = new THREE.TorusGeometry(rClip, 0.0045 * S, 8, 16);
    const clipMesh = markNamedPart(makeMesh('bundle_hang_clip', clipGeo, matMetal));
    clipMesh.rotation.y = Math.PI * 0.5;
    clipMesh.position.set(0, L.sleeveTopY + slotCy + rClip * 0.55, 0);
    animGroup.add(clipMesh);
    clipGeo.dispose();

    const sleeveGlowGeo = makeRoundedBox(L.sleeveW * 0.82, 0.010 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    const sleeveGlow = makeMesh('bundle_sleeve_glow_bar', sleeveGlowGeo, matGlow, false);
    sleeveGlow.position.set(0, L.bundleCenterY + L.sleeveHalf - 0.016 * S, L.sleeveHalf + 0.004 * S);
    animGroup.add(sleeveGlow);
    sleeveGlowGeo.dispose();

    const matFrontLabel = makeCanvasDecal('mat_zip_front_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E242C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E5A93B';
      ctx2d.fillRect(0, 0, w, 46);
      ctx2d.strokeStyle = '#E5A93B';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#1E242C';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('NYLON 66 · PRO', w * 0.5, 34, w - 36);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 48px sans-serif';
      ctx2d.fillText('ZIP TIES', w * 0.5, 118, w - 44);
      ctx2d.fillStyle = '#8FD3F4';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('50 LB TENSILE · UV', w * 0.5, 168, w - 44);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.fillRect(42, 192, w - 84, 10);
      ctx2d.fillStyle = '#B8C4D0';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('SELF-LOCKING PACK', w * 0.5, 232, w - 44);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.05 });

    mountSurfaceDecal('bundle_front_label', sleeveMesh, matFrontLabel, [L.sleeveW * 0.84, L.sleeveHalf * 1.48], {
      face: '+z',
      offsetUV: [0, -0.004 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const matBackLabel = makeCanvasDecal('mat_zip_back_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2EFE6';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2E343D';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#2E343D';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('SPEC: 4.8x300mm', 34, 62, w - 68);
      ctx2d.font = '22px sans-serif';
      ctx2d.fillText('TEMP: -40C TO +85C', 34, 100, w - 68);
      for (let b = 0; b < 24; b++) {
        const bw = (b % 3 === 0) ? 10 : 5;
        ctx2d.fillRect(40 + b * 18, 128, bw, 84);
      }
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.02 });

    mountSurfaceDecal('bundle_back_label', sleeveMesh, matBackLabel, [L.sleeveW * 0.82, L.sleeveHalf * 1.40], {
      face: '-z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Optional pre-looped ready-to-use zip ties resting on the floor in front of the bundle
  if (hasSpareLoops) {
    const spareSpecs = [
      { id: 1, cx: -0.115 * S, cz: L.bundleFootprintZ + L.rLoop1 + 0.022 * S, r: L.rLoop1, yaw: 0.42, mat: matNylonB },
      { id: 2, cx: 0.095 * S, cz: L.bundleFootprintZ + L.rLoop2 + 0.026 * S, r: L.rLoop2, yaw: -0.68, mat: matCinch }
    ];
    const loopHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.020 * S, 0.0038 * S, 1, 2.4));
    const loopTailGeo = makeRoundedBox(0.044 * S, 0.0065 * S, 0.012 * S, 0.002 * S, 1, 2.2);

    for (const sp of spareSpecs) {
      const pts = [];
      for (let k = 0; k < 20; k++) {
        const a = (k / 20) * Math.PI * 2;
        pts.push([Math.cos(a) * sp.r, L.loopStrapT * 0.65, Math.sin(a) * sp.r]);
      }
      const lGeo = makeTaperedTube(pts, 0.0062 * S, 24, 6, {
        closed: true, profile: 'strap', aspect: 0.52, normalHint: [0, 1, 0]
      });
      const lMesh = markNamedPart(makeMesh(`spare_zip_loop_${sp.id}`, lGeo, sp.mat));
      lMesh.position.set(sp.cx, 0, sp.cz);
      animGroup.add(lMesh);
      lGeo.dispose();

      const hx = sp.cx + Math.cos(sp.yaw) * (sp.r + 0.004 * S);
      const hz = sp.cz + Math.sin(sp.yaw) * (sp.r + 0.004 * S);
      const lh = makeMesh(`spare_zip_head_${sp.id}`, loopHeadGeo, sp.mat);
      lh.position.set(hx, 0.0085 * S, hz);
      lh.rotation.y = -sp.yaw;
      animGroup.add(lh);

      const tx = hx + Math.cos(sp.yaw + 0.35) * 0.024 * S;
      const tz = hz + Math.sin(sp.yaw + 0.35) * 0.024 * S;
      const lt = makeMesh(`spare_zip_tail_${sp.id}`, loopTailGeo, sp.mat);
      lt.position.set(tx, 0.006 * S, tz);
      lt.rotation.y = -(sp.yaw + 0.35);
      animGroup.add(lt);
    }
    loopHeadGeo.dispose();
    loopTailGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, hasPackagingSleeve ? L.sleeveTopY : (L.bundleCenterY + L.rOuter + 0.008 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.bundleCenterY, L.bundleFootprintZ + 0.02 * S], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_zip_ties_bundle',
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