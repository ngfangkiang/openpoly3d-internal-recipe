// Asset: body_bag_zipped | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi heavy-duty zipped body bag with contoured loft shell,
// welded perimeter flange, metallic zipper hardware, 6 webbing carry handles, cinch straps, and forensic ID pocket.

export const meta = {
  id: 'body_bag_zipped',
  name: 'Zipped Body Bag',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'inspectable_prop', 'carryable_handles', 'customizable_colorway'],
  sceneTags: ['medical', 'forensic', 'emergency', 'bag', 'prop', 'inspection', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top chest surface for placing clipboards, evidence markers, or medical charts',
    tag_slot: 'Zipper pull attachment point for forensic ID tags or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forensic_matte',
      options: ['forensic_matte', 'clinical_white', 'rescue_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagLength: {
      type: 'number',
      group: 'proportion',
      default: 1.92,
      min: 1.55,
      max: 2.15,
      step: 0.05
    },
    hasCinchStraps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasIdTag: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forensic Matte Bag',
      values: { colorway: 'forensic_matte', accentColor: '', bagLength: 1.92, hasCinchStraps: true, hasIdTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinical Bag',
      values: { colorway: 'clinical_white', accentColor: '', bagLength: 1.55, hasCinchStraps: false, hasIdTag: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Rescue Containment',
      values: { colorway: 'rescue_orange', accentColor: '', bagLength: 2.15, hasCinchStraps: true, hasIdTag: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Scene Inspection',
      values: { colorway: 'forensic_matte', accentColor: '#00E5FF', bagLength: 1.95, hasCinchStraps: true, hasIdTag: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unstrapped Tagged Bag',
      values: { colorway: 'clinical_white', accentColor: '#FF9E2C', bagLength: 1.80, hasCinchStraps: false, hasIdTag: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'forensic_evidence_marker',
    'hospital_folding_stretcher',
    'medical_clipboard_chart',
    'hazard_containment_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLoftSurface, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forensic_matte', 'clinical_white', 'rescue_orange'], 'forensic_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagLength = clamp(options.bagLength, 1.55, 2.15, 1.92);
  const hasCinchStraps = options.hasCinchStraps !== undefined ? Boolean(options.hasCinchStraps) : true;
  const hasIdTag = options.hasIdTag !== undefined ? Boolean(options.hasIdTag) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagLength, hasCinchStraps, hasIdTag, nightMode, scale: scaleVal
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
    forensic_matte: { bag: '#2D323B', trim: '#1F232A', webbing: '#3B424E', buckle: '#22262E', metal: '#B8C4D0', tag: '#F2E8CF', accent: '#FF9E2C' },
    clinical_white: { bag: '#DDE4EC', trim: '#B7C3D0', webbing: '#4A5564', buckle: '#2E3540', metal: '#C6D1DC', tag: '#FFF6E5', accent: '#2F6FD6' },
    rescue_orange:  { bag: '#D95A2B', trim: '#A63E1B', webbing: '#2B3038', buckle: '#1E2228', metal: '#C2CDD8', tag: '#FFF6E5', accent: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forensic_matte;
  const beaconHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bagL = bagLength * S;
  const halfL = bagL * 0.5;
  const rSeam = 0.013 * S;
  const rZip = 0.012 * S;
  const rHandle = 0.011 * S;
  const rStrap = 0.009 * S;
  const L = strictLayout({
    S, bagL, halfL, rSeam, rZip, rHandle, rStrap,
    hasCinchStraps, hasIdTag,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBag = makeMat('mat_bag_vinyl', 'primary_surface', {
    color: pal.bag, roughness: 0.56, metalness: 0.04, microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matTrim = makeMat('mat_bag_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'leather', normalScale: 0.3
  });
  const matWebbing = makeMat('mat_bag_webbing', 'cloth_accent', {
    color: pal.webbing, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matBuckle = makeMat('mat_bag_buckle', 'secondary_trim', {
    color: pal.buckle, roughness: 0.42, metalness: 0.08
  });
  const matMetal = makeMat('mat_bag_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matTag = makeMat('mat_bag_tag', 'cloth_accent', {
    color: pal.tag, roughness: 0.64, metalness: 0.02
  });
  const matSleeve = makeMat('mat_bag_sleeve', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.30, depthWrite: false
  });
  const matBeacon = makeMat('mat_bag_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.16, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.14,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forensic_matte;
    const bHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_bag_vinyl) matByName.mat_bag_vinyl.color.set(p.bag);
    if (matByName.mat_bag_trim) matByName.mat_bag_trim.color.set(p.trim);
    if (matByName.mat_bag_webbing) matByName.mat_bag_webbing.color.set(p.webbing);
    if (matByName.mat_bag_buckle) matByName.mat_bag_buckle.color.set(p.buckle);
    if (matByName.mat_bag_metal) matByName.mat_bag_metal.color.set(p.metal);
    if (matByName.mat_bag_tag) matByName.mat_bag_tag.color.set(p.tag);
    if (matByName.mat_bag_beacon) {
      matByName.mat_bag_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_bag_beacon, bHex, 0.14);
      setNightEmissive(matByName.mat_bag_beacon, bHex, 1.35);
    }
  });

  const STATIONS = [
    [0.00, 0.155 * S, 0.018 * S],
    [0.06, 0.215 * S, 0.155 * S],
    [0.15, 0.195 * S, 0.125 * S],
    [0.30, 0.245 * S, 0.185 * S],
    [0.48, 0.295 * S, 0.228 * S],
    [0.66, 0.325 * S, 0.268 * S],
    [0.78, 0.335 * S, 0.248 * S],
    [0.85, 0.225 * S, 0.178 * S],
    [0.93, 0.215 * S, 0.238 * S],
    [1.00, 0.145 * S, 0.018 * S]
  ];

  const sampleBag = (tRaw) => {
    const t = Math.max(0, Math.min(1, tRaw));
    for (let i = 0; i < STATIONS.length - 1; i++) {
      const a = STATIONS[i];
      const b = STATIONS[i + 1];
      if (t >= a[0] && t <= b[0]) {
        const u = (t - a[0]) / Math.max(1e-5, b[0] - a[0]);
        const su = u * u * (3 - 2 * u);
        return {
          z: (t - 0.5) * L.bagL,
          halfW: a[1] + (b[1] - a[1]) * su,
          peakH: a[2] + (b[2] - a[2]) * su
        };
      }
    }
    const last = STATIONS[STATIONS.length - 1];
    return { z: L.halfL, halfW: last[1], peakH: last[2] };
  };

  const makeCrossProfile = (halfW, peakH) => {
    const pts = [];
    const seg = 16;
    for (let i = 0; i < seg; i++) {
      const ang = (i / seg) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const x = ca * halfW;
      const y = sa >= 0 ? Math.pow(sa, 0.88) * peakH : sa * 0.012 * S;
      pts.push([x, y]);
    }
    return pts;
  };

  const loftPath = STATIONS.map(([t]) => [0, 0, (t - 0.5) * L.bagL]);
  const loftStations = STATIONS.map(([t, hw, ph]) => ({
    t,
    profile: makeCrossProfile(hw, ph),
    scaleX: 1,
    scaleY: 1
  }));
  const bodyGeo = makeLoftSurface(loftPath, loftStations, {
    tubularSeg: 34,
    radialSeg: 16,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const bodyMesh = markNamedPart(makeMesh('bag_body_shell', bodyGeo, matBag));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const seamPts = [];
  const seamSamples = 20;
  for (let i = 0; i <= seamSamples; i++) {
    const t = i / seamSamples;
    const s = sampleBag(t);
    seamPts.push([s.halfW + 0.004 * S, 0.018 * S, s.z]);
  }
  for (let i = seamSamples; i >= 0; i--) {
    const t = i / seamSamples;
    const s = sampleBag(t);
    seamPts.push([-(s.halfW + 0.004 * S), 0.018 * S, s.z]);
  }
  const seamGeo = makeTaperedTube(seamPts, L.rSeam, 48, 8, { closed: true, profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] });
  const seamMesh = markNamedPart(makeMesh('bag_seam_flange', seamGeo, matTrim));
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const endReinforceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.032 * S, 0.055 * S, 0.009 * S, 2, L.smoothness));
  const headReinforce = makeMesh('bag_corner_reinforce_head', endReinforceGeo, matTrim);
  headReinforce.position.set(0, 0.018 * S, L.halfL - 0.018 * S);
  animGroup.add(headReinforce);
  const footReinforce = makeMesh('bag_corner_reinforce_foot', endReinforceGeo, matTrim);
  footReinforce.position.set(0, 0.018 * S, -L.halfL + 0.018 * S);
  animGroup.add(footReinforce);
  endReinforceGeo.dispose();

  const zipPts = [];
  const flapPtsL = [];
  const flapPtsR = [];
  for (let i = 0; i <= 18; i++) {
    const t = 0.07 + (i / 18) * 0.85;
    const s = sampleBag(t);
    zipPts.push([0, s.peakH + 0.004 * S, s.z]);
    flapPtsL.push([0.018 * S, s.peakH - 0.001 * S, s.z]);
    flapPtsR.push([-0.018 * S, s.peakH - 0.001 * S, s.z]);
  }
  const zipTrackGeo = makeTaperedTube(zipPts, L.rZip, 32, 8, { profile: 'd_trim', aspect: 0.65, normalHint: [0, 1, 0] });
  const zipTrack = markNamedPart(makeMesh('bag_zipper_track', zipTrackGeo, matMetal));
  animGroup.add(zipTrack);
  zipTrackGeo.dispose();

  const flapGeoL = makeTaperedTube(flapPtsL, 0.010 * S, 28, 6, { profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0] });
  const flapL = makeMesh('bag_zipper_flap_l', flapGeoL, matTrim);
  animGroup.add(flapL);
  flapGeoL.dispose();

  const flapGeoR = makeTaperedTube(flapPtsR, 0.010 * S, 28, 6, { profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0] });
  const flapR = makeMesh('bag_zipper_flap_r', flapGeoR, matTrim);
  animGroup.add(flapR);
  flapGeoR.dispose();

  const stopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.020 * S, 0.028 * S, 0.006 * S, 2, 2.5));
  const sStopHead = sampleBag(0.92);
  const stopHead = makeMesh('bag_zipper_stop_head', stopGeo, matMetal);
  stopHead.position.set(0, sStopHead.peakH + 0.006 * S, sStopHead.z);
  animGroup.add(stopHead);
  const sStopFoot = sampleBag(0.07);
  const stopFoot = makeMesh('bag_zipper_stop_foot', stopGeo, matMetal);
  stopFoot.position.set(0, sStopFoot.peakH + 0.006 * S, sStopFoot.z);
  animGroup.add(stopFoot);
  stopGeo.dispose();

  const sZip = sampleBag(0.73);
  const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.048 * S, 0.007 * S, 2, 2.5));
  const sliderMesh = markNamedPart(makeMesh('bag_zipper_slider', sliderGeo, matMetal));
  sliderMesh.position.set(0, sZip.peakH + 0.012 * S, sZip.z);
  animGroup.add(sliderMesh);
  sliderGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, 0], [0.014 * S, 0], [0.018 * S, 0.052 * S], [0, 0.062 * S], [-0.018 * S, 0.052 * S]],
    0.008 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const pullMesh = markNamedPart(makeMesh('bag_zipper_pull', pullGeo, matMetal));
  pullMesh.position.set(0, sZip.peakH + 0.020 * S, sZip.z - 0.012 * S);
  pullMesh.rotation.set(-0.22, Math.PI, 0);
  animGroup.add(pullMesh);
  pullGeo.dispose();

  const handleTs = [0.22, 0.50, 0.76];
  const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.046 * S, 0.20 * S, 0.007 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    handleTs.forEach((ht, idx) => {
      const sh = sampleBag(ht);
      const yMid = sh.peakH * 0.42;
      const xSurf = sx * (sh.halfW * 0.90);

      const patch = makeMesh(`bag_handle_patch_${side}_${idx + 1}`, patchGeo, matTrim);
      patch.position.set(xSurf, yMid, sh.z);
      patch.rotation.z = sx * 0.35;
      animGroup.add(patch);

      const spanZ = 0.072 * S;
      const outX = sx * (sh.halfW * 0.90 + 0.044 * S);
      const loopPts = [
        [xSurf - sx * 0.008 * S, yMid, sh.z - spanZ],
        [outX, yMid - 0.006 * S, sh.z - spanZ * 0.72],
        [outX + sx * 0.006 * S, yMid - 0.010 * S, sh.z],
        [outX, yMid - 0.006 * S, sh.z + spanZ * 0.72],
        [xSurf - sx * 0.008 * S, yMid, sh.z + spanZ]
      ];
      const loopGeo = makeTaperedTube(loopPts, L.rHandle, 16, 6, { profile: 'strap', aspect: 0.52, normalHint: [0, 1, 0] });
      const loopMesh = markNamedPart(makeMesh(`bag_handle_${side}_${idx + 1}`, loopGeo, matWebbing));
      animGroup.add(loopMesh);
      loopGeo.dispose();
    });
  }
  patchGeo.dispose();

  if (L.hasCinchStraps) {
    const strapTs = [0.32, 0.54, 0.72];
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.068 * S, 0.007 * S, 2, 2.6));
    const pinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.012 * S, 0.056 * S, 0.003 * S, 1, 2.5));
    strapTs.forEach((st, idx) => {
      const ss = sampleBag(st);
      const pts = [];
      const steps = 14;
      for (let i = 0; i <= steps; i++) {
        const ang = (i / steps) * Math.PI;
        const x = Math.cos(ang) * (ss.halfW + 0.006 * S);
        const y = Math.pow(Math.sin(ang), 0.88) * (ss.peakH + 0.012 * S) + 0.004 * S;
        pts.push([x, y, ss.z]);
      }
      const strapGeo = makeTaperedTube(pts, L.rStrap, 24, 6, { profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1] });
      const strapMesh = markNamedPart(makeMesh(`bag_cinch_strap_${idx + 1}`, strapGeo, matWebbing));
      animGroup.add(strapMesh);
      strapGeo.dispose();

      const bAng = 0.56;
      const bx = Math.cos(bAng) * (ss.halfW + 0.012 * S);
      const by = Math.pow(Math.sin(bAng), 0.88) * (ss.peakH + 0.014 * S) + 0.006 * S;
      const buckle = markNamedPart(makeMesh(`bag_strap_buckle_${idx + 1}`, buckleGeo, matBuckle));
      buckle.position.set(bx, by, ss.z);
      buckle.rotation.z = -0.62;
      animGroup.add(buckle);

      const pin = makeMesh(`bag_strap_pin_${idx + 1}`, pinGeo, matMetal);
      pin.position.set(bx + 0.008 * S, by + 0.008 * S, ss.z);
      pin.rotation.z = -0.62;
      animGroup.add(pin);
    });
    buckleGeo.dispose();
    pinGeo.dispose();
  }

  const sPocket = sampleBag(0.62);
  const pocketX = -0.135 * S;
  const pocketY = sPocket.peakH * 0.86;
  const pocketRotZ = 0.34;
  const pocketBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.014 * S, 0.195 * S, 0.005 * S, 2, 2.5));
  const pocketBase = markNamedPart(makeMesh('bag_pocket_base', pocketBaseGeo, matTrim));
  pocketBase.position.set(pocketX, pocketY, sPocket.z);
  pocketBase.rotation.set(0, 0, pocketRotZ);
  animGroup.add(pocketBase);
  pocketBaseGeo.dispose();

  const matCardDecal = makeCanvasDecal('mat_bag_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6F4EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#24303F';
    ctx2d.fillRect(10, 10, w - 20, 32);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CASE #409-B', 18, 33, w - 36);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(w - 42, 54, 24, 8);
    ctx2d.fillRect(w - 34, 46, 8, 24);
    ctx2d.fillStyle = '#4B5563';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(16, 56 + i * 16, w * 0.56 - (i % 2) * 24, 7);
    }
    ctx2d.fillStyle = '#111827';
    for (let i = 0; i < 16; i++) {
      const bw = (i % 3 === 0) ? 5 : 2;
      ctx2d.fillRect(16 + i * 10, h - 34, bw, 22);
    }
  }, { width: 256, height: 160, roughness: 0.58, metalness: 0.02, transparent: false });

  mountSurfaceDecal('bag_pocket_card_decal', pocketBase, matCardDecal, [0.118 * S, 0.168 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const sleeveGeo = makeRoundedBox(0.132 * S, 0.006 * S, 0.182 * S, 0.002 * S, 1, 2.5);
  const sleeveMesh = makeMesh('bag_pocket_window', sleeveGeo, matSleeve, false);
  sleeveMesh.position.set(pocketX - 0.004 * S, pocketY + 0.013 * S, sPocket.z);
  sleeveMesh.rotation.set(0, 0, pocketRotZ);
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.138 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const beaconMesh = markNamedPart(makeMesh('bag_beacon_strip', beaconGeo, matBeacon, false));
  beaconMesh.position.set(pocketX - 0.003 * S, pocketY + 0.010 * S, sPocket.z + 0.094 * S);
  beaconMesh.rotation.set(0, 0, pocketRotZ);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  if (L.hasIdTag) {
    const tagZ = sZip.z - 0.095 * S;
    const tagX = 0.085 * S;
    const sTag = sampleBag(0.68);
    const tagY = sTag.peakH * 0.94;
    const cord = makeStrutBetween(
      'bag_id_tag_cord',
      [0, sZip.peakH + 0.018 * S, sZip.z - 0.028 * S],
      [tagX - 0.025 * S, tagY + 0.006 * S, tagZ + 0.036 * S],
      0.0035 * S,
      matWebbing,
      { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
    );
    markNamedPart(cord);

    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.036 * S, -0.056 * S], [0.036 * S, -0.056 * S], [0.036 * S, 0.036 * S], [0.016 * S, 0.056 * S], [-0.016 * S, 0.056 * S], [-0.036 * S, 0.036 * S]],
      0.008 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const tagMesh = markNamedPart(makeMesh('bag_hanging_id_tag', tagGeo, matTag));
    tagMesh.position.set(tagX, tagY, tagZ);
    tagMesh.rotation.set(0.06, 0.28, -0.26);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const rGrommet = 0.007 * S;
    const grommet = makeMesh('bag_id_tag_grommet', new THREE.TorusGeometry(rGrommet, 0.0022 * S, 6, 12), matMetal);
    grommet.position.set(tagX - 0.009 * S, tagY + 0.006 * S, tagZ + 0.036 * S);
    grommet.rotation.set(Math.PI * 0.5, 0.28, -0.26);
    animGroup.add(grommet);
  }

  const sChest = sampleBag(0.64);
  addSocket('top_stack', animGroup, [0, sChest.peakH + 0.012 * S, sChest.z], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tag_slot', animGroup, [0, sZip.peakH + 0.022 * S, sZip.z], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_body_bag',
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