// Asset: dual_layer_pop_filter | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Dual-layer studio acoustic pop filter with C-clamp/weighted base, articulated gooseneck, and dual-mesh ring frame.
// Rig: hinge_mechanism (swivel_pivot -> head_tilt_pivot, clamp_screw_pivot) | alignMode: bottom-only

export const meta = {
    id: 'dual_layer_pop_filter',
    name: 'Dual Layer Pop Filter',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['studio_acoustic_filter', 'articulated_gooseneck', 'desk_clamp'],
    sceneTags: ['pop_filter', 'microphone', 'creator_studio', 'podcast', 'audio', 'streaming', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_obsidian', options: ['studio_obsidian', 'broadcast_silver', 'warm_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        filterDiameter: { type: 'number', group: 'proportion', default: 0.16, min: 0.13, max: 0.20, step: 0.01 },
        gooseneckHeight: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.40, step: 0.02 },
        hasWeightedBase: { type: 'boolean', group: 'structure', default: true },
        tiltAngle: { type: 'number', group: 'state', default: 0, min: -30, max: 30, step: 10 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Obsidian Studio Hero', values: { colorway: 'studio_obsidian', accentColor: '', filterDiameter: 0.16, gooseneckHeight: 0.32, hasWeightedBase: true, tiltAngle: 0, nightMode: false } },
        compact_min: { label: 'Compact Boom Clamp', values: { colorway: 'broadcast_silver', accentColor: '', filterDiameter: 0.13, gooseneckHeight: 0.24, hasWeightedBase: false, tiltAngle: 0, nightMode: false } },
        grand_max: { label: 'Tall Broadcast Rig', values: { colorway: 'warm_walnut', accentColor: '', filterDiameter: 0.20, gooseneckHeight: 0.40, hasWeightedBase: true, tiltAngle: -10, nightMode: false } },
        night_or_state: { label: 'On-Air Night Session', values: { colorway: 'studio_obsidian', accentColor: '#FF3B6B', filterDiameter: 0.17, gooseneckHeight: 0.34, hasWeightedBase: true, tiltAngle: 10, nightMode: true } },
        alt_silhouette: { label: 'Wide Clamp Profile', values: { colorway: 'broadcast_silver', accentColor: '#00E5FF', filterDiameter: 0.18, gooseneckHeight: 0.28, hasWeightedBase: false, tiltAngle: -20, nightMode: false } }
    },
    relatedAssets: ['studio_condenser_mic', 'boom_arm_mic_stand', 'usb_audio_interface', 'studio_ring_light'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_obsidian', 'broadcast_silver', 'warm_walnut'], 'studio_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const filterDiameter = clamp(options.filterDiameter, 0.13, 0.20, 0.16);
    const gooseneckHeight = clamp(options.gooseneckHeight, 0.24, 0.40, 0.32);
    const hasWeightedBase = options.hasWeightedBase !== undefined ? Boolean(options.hasWeightedBase) : true;
    const tiltAngle = clamp(options.tiltAngle, -30, 30, 0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, filterDiameter, gooseneckHeight, hasWeightedBase, tiltAngle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        studio_obsidian: { housing: '#2B3038', trim: '#444C58', metal: '#8F9AA6', brass: '#D4A24C', mesh: '#1D2128', rubber: '#1F2329', glow: '#00E5FF' },
        broadcast_silver: { housing: '#C2CCD6', trim: '#525C68', metal: '#B8C4D0', brass: '#D4A24C', mesh: '#252A33', rubber: '#262B32', glow: '#2F6FD6' },
        warm_walnut: { housing: '#6E4726', trim: '#3B3530', metal: '#9AA4AE', brass: '#DFAD52', mesh: '#23201E', rubber: '#282422', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rOuter = filterDiameter * 0.5;
    const frameRim = clamp(filterDiameter * 0.105, 0.014, 0.022, 0.017);
    const rInner = rOuter - frameRim;
    const baseLift = hasWeightedBase ? 0.036 : 0.0;
    const clampH = 0.084;
    const clampTopY = baseLift + clampH;

    const L = strictLayout({
        rOuter, rInner, frameRim,
        frameDepth: 0.028,
        layerGap: 0.016,
        meshThick: 0.0028,
        baseLift,
        rPlinth: 0.076,
        plinthH: 0.026,
        clampW: 0.044,
        clampH,
        clampD: 0.070,
        jawThick: 0.017,
        clampTopY,
        neckBaseZ: -0.016,
        neckH: gooseneckHeight,
        neckFwdZ: 0.068,
        rNeck: 0.0095,
        yokeStemH: 0.028,
        tiltRad: THREE.MathUtils.degToRad(tiltAngle),
        smoothness: roleProfile.smoothness || 2.45
    });

    const matHousing = makeMat('mat_pop_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.44, metalness: 0.14,
        microKind: colorway === 'warm_walnut' ? 'wood' : 'panel_lines'
    });
    const matTrim = makeMat('mat_pop_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.18
    });
    const matMetal = makeMat('mat_pop_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_pop_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matMeshCloth = makeMat('mat_pop_mesh', 'cloth_accent', {
        color: pal.mesh, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_pop_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matLed = makeMat('mat_pop_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matFrontWeave = makeCanvasDecal('mat_pop_front_weave', (ctx, w, h) => {
        ctx.fillStyle = '#1C2026';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(210, 222, 235, 0.22)';
        ctx.lineWidth = 2;
        const step = 12;
        for (let x = 0; x <= w; x += step) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = 0; y <= h; y += step) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.1, w * 0.5, h * 0.5, w * 0.49);
        grad.addColorStop(0, 'rgba(255,255,255,0.06)');
        grad.addColorStop(1, 'rgba(0,0,0,0.45)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.42)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.86, metalness: 0.04 });

    const matRearWeave = makeCanvasDecal('mat_pop_rear_weave', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(180, 196, 212, 0.24)';
        const r = 4.2, dx = 14, dy = 12;
        for (let row = 0; row < h / dy + 1; row++) {
            const ox = (row % 2) * (dx * 0.5);
            for (let col = 0; col < w / dx + 1; col++) {
                ctx.beginPath();
                ctx.arc(col * dx + ox, row * dy, r, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.strokeStyle = 'rgba(184, 196, 208, 0.32)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.14 });

    const matSpecPlate = makeCanvasDecal('mat_pop_spec_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1B1F26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DUAL-MESH PRO', w * 0.5, h * 0.40, w - 32);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('ACOUSTIC SERIES II', w * 0.5, h * 0.68, w - 36);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pop_housing) matByName.mat_pop_housing.color.set(p.housing);
        if (matByName.mat_pop_trim) matByName.mat_pop_trim.color.set(p.trim);
        if (matByName.mat_pop_metal) matByName.mat_pop_metal.color.set(p.metal);
        if (matByName.mat_pop_brass) matByName.mat_pop_brass.color.set(p.brass);
        if (matByName.mat_pop_mesh) matByName.mat_pop_mesh.color.set(p.mesh);
        if (matByName.mat_pop_rubber) matByName.mat_pop_rubber.color.set(p.rubber);
        if (matByName.mat_pop_led) {
            matByName.mat_pop_led.color.set(g);
            setDayEmissive(matByName.mat_pop_led, g, 0.22);
            setNightEmissive(matByName.mat_pop_led, g, 1.55);
        }
    });

    const baseGroup = animGroup;
    const baseColliders = [];

    if (hasWeightedBase) {
        const plinthGeo = makeLatheProfile([
            [0, 0.004], [L.rPlinth, 0.004], [L.rPlinth, 0.015],
            [L.rPlinth * 0.90, L.plinthH], [L.rPlinth * 0.48, L.plinthH + 0.004], [0, L.plinthH + 0.004]
        ], 24);
        const plinthMesh = markNamedPart(makeMesh('weighted_desk_plinth', plinthGeo, matHousing));
        plinthGeo.dispose();

        const footRingGeo = makeLatheProfile([
            [0, 0], [L.rPlinth * 0.97, 0], [L.rPlinth * 0.97, 0.005], [0, 0.005]
        ], 24);
        const footRing = makeMesh('plinth_rubber_foot', footRingGeo, matRubber);
        footRingGeo.dispose();

        const riserGeo = makeLatheProfile([
            [0, L.plinthH - 0.004], [0.028, L.plinthH - 0.004], [0.025, L.baseLift + 0.008], [0, L.baseLift + 0.008]
        ], 16);
        const riserMesh = makeMesh('plinth_riser_collar', riserGeo, matBrass);
        riserGeo.dispose();

        const plinthBadge = makeMesh('plinth_front_badge', bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.007, 0.012, 0.002, 1, 2.5)), matBrass);
        plinthBadge.position.set(0, 0.013, L.rPlinth * 0.92);

        baseGroup.add(plinthMesh, footRing, riserMesh, plinthBadge);
        baseColliders.push(plinthMesh);
    }

    const clampFootPad = makeMesh('clamp_bottom_rubber_pad', makeRoundedBox(L.clampW * 0.92, 0.006, L.clampD * 0.90, 0.002, 1, 2.5), matRubber);
    clampFootPad.position.set(0, L.baseLift + 0.003, 0);

    const lowerJaw = markNamedPart(makeMesh('clamp_lower_jaw', bakeConvexEdgeHighlight(makeRoundedBox(L.clampW, L.jawThick, L.clampD, 0.005, 2, L.smoothness)), matHousing));
    lowerJaw.position.set(0, L.baseLift + 0.005 + L.jawThick * 0.5, 0);

    const rearSpine = markNamedPart(makeMesh('clamp_rear_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.clampW, L.clampH - 0.006, 0.022, 0.005, 2, L.smoothness)), matHousing));
    rearSpine.position.set(0, L.baseLift + 0.005 + (L.clampH - 0.006) * 0.5, -L.clampD * 0.5 + 0.011);

    const upperJaw = markNamedPart(makeMesh('clamp_upper_jaw', bakeConvexEdgeHighlight(makeRoundedBox(L.clampW, L.jawThick, L.clampD, 0.005, 2, L.smoothness)), matHousing));
    upperJaw.position.set(0, L.clampTopY - L.jawThick * 0.5, 0);

    const innerJawPad = makeMesh('clamp_inner_pad_bot', makeRoundedBox(L.clampW * 0.80, 0.005, L.clampD * 0.62, 0.002, 1, 2.5), matRubber);
    innerJawPad.position.set(0, L.baseLift + 0.005 + L.jawThick + 0.002, 0.010);

    const rearCableClip = makeMesh('clamp_rear_cable_clip', makeRoundedBox(0.014, 0.022, 0.014, 0.004, 1, 2.5), matTrim);
    rearCableClip.position.set(L.clampW * 0.28, L.baseLift + L.clampH * 0.34, -L.clampD * 0.5 - 0.005);

    baseGroup.add(clampFootPad, lowerJaw, rearSpine, upperJaw, innerJawPad, rearCableClip);
    baseColliders.push(lowerJaw, rearSpine, upperJaw);

    mountSurfaceDecal('clamp_rear_spec_decal', rearSpine, matSpecPlate, [L.clampW * 0.78, L.clampH * 0.32], {
        face: '-z', surfaceOffset: 0.0025, offsetUV: [0, 0.012], parent: baseGroup
    });

    const clampScrewPivot = markNamedPart(mountPivotAtLocal('clamp_screw_pivot', baseGroup, [0, L.clampTopY, 0.018], {
        role: 'clamp_screw', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const spindleGeo = makeLatheProfile([
        [0, -0.044], [0.0055, -0.044], [0.0055, 0.018], [0, 0.018]
    ], 12);
    const spindleMesh = makeMesh('clamp_screw_spindle', spindleGeo, matMetal);
    spindleGeo.dispose();

    const pressurePadGeo = makeLatheProfile([
        [0, -0.048], [0.012, -0.048], [0.012, -0.041], [0.007, -0.039], [0, -0.039]
    ], 14);
    const pressurePad = makeMesh('clamp_pressure_pad', pressurePadGeo, matRubber);
    pressurePadGeo.dispose();

    const thumbWheelGeo = makeLatheProfile([
        [0, 0.012], [0.014, 0.012], [0.017, 0.016], [0.017, 0.026], [0.013, 0.029], [0, 0.029]
    ], 16);
    const thumbWheel = markNamedPart(makeMesh('clamp_brass_thumbwheel', thumbWheelGeo, matBrass));
    thumbWheelGeo.dispose();
    clampScrewPivot.add(spindleMesh, pressurePad, thumbWheel);

    const collarGeo = makeLatheProfile([
        [0, -0.006], [0.017, -0.006], [0.017, 0.008], [0.014, 0.016], [0, 0.016]
    ], 16);
    const mountCollar = markNamedPart(makeMesh('gooseneck_mount_collar', collarGeo, matMetal));
    mountCollar.position.set(0, L.clampTopY, L.neckBaseZ);
    collarGeo.dispose();
    baseGroup.add(mountCollar);

    const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', baseGroup, [0, L.clampTopY + 0.014, L.neckBaseZ], {
        role: 'gooseneck_swivel', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const swivelOffset = makeOffsetGroup(swivelPivot, 'swivel_offset', { rot: [0, 0, 0] });

    const lowerBootGeo = makeLatheProfile([
        [0, -0.004], [0.0135, -0.004], [0.012, 0.016], [0.010, 0.028], [0, 0.028]
    ], 14);
    const lowerBoot = makeMesh('gooseneck_lower_boot', lowerBootGeo, matRubber);
    lowerBootGeo.dispose();
    swivelOffset.add(lowerBoot);

    const neckPts = [
        [0, -0.004, 0],
        [0, L.neckH * 0.22, -0.018],
        [0, L.neckH * 0.50, -0.026],
        [0, L.neckH * 0.78, 0.014],
        [0, L.neckH * 0.94, L.neckFwdZ * 0.80],
        [0, L.neckH, L.neckFwdZ]
    ];
    const neckTubeGeo = makeTaperedTube(neckPts, L.rNeck, 24, 12, { profile: 'round', capEnds: true });
    const neckMesh = markNamedPart(makeMesh('gooseneck_conduit', neckTubeGeo, matMetal));
    swivelOffset.add(neckMesh);

    const neckCurve = new THREE.CatmullRomCurve3(neckPts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
    const ribGeo = makeLatheProfile([
        [L.rNeck * 0.90, -0.0032], [L.rNeck * 1.18, -0.0022], [L.rNeck * 1.18, 0.0022], [L.rNeck * 0.90, 0.0032]
    ], 12);
    const upAxis = new THREE.Vector3(0, 1, 0);
    const ribCount = 8;
    for (let i = 0; i < ribCount; i++) {
        const u = 0.14 + (i / (ribCount - 1)) * 0.72;
        const pt = neckCurve.getPoint(u);
        const tan = neckCurve.getTangent(u).normalize();
        const rib = makeMesh(`gooseneck_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matTrim : matMetal);
        rib.position.copy(pt);
        rib.quaternion.setFromUnitVectors(upAxis, tan);
        swivelOffset.add(rib);
    }
    ribGeo.dispose();

    const upperBootGeo = makeLatheProfile([
        [0, -0.022], [0.010, -0.022], [0.0125, -0.004], [0.013, 0.004], [0, 0.004]
    ], 14);
    const upperBoot = makeMesh('gooseneck_upper_boot', upperBootGeo, matRubber);
    const endTan = neckCurve.getTangent(0.98).normalize();
    upperBoot.position.set(0, L.neckH, L.neckFwdZ);
    upperBoot.quaternion.setFromUnitVectors(upAxis, endTan);
    upperBootGeo.dispose();
    swivelOffset.add(upperBoot);

    const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', swivelOffset, [0, L.neckH, L.neckFwdZ], {
        role: 'filter_head_tilt', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-45, 45] }
    }));
    const headTiltOffset = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    const knuckleMesh = markNamedPart(makeMesh('head_yoke_knuckle', bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.026, 0.026, 0.006, 2, 2.4)), matHousing));
    const tensionKnobGeo = makeLatheProfile([
        [0, 0.012], [0.005, 0.012], [0.005, 0.018], [0.0105, 0.020], [0.0105, 0.028], [0.008, 0.030], [0, 0.030]
    ], 14);
    const tensionKnob = markNamedPart(makeMesh('head_tension_knob', tensionKnobGeo, matBrass));
    tensionKnob.rotation.z = -Math.PI * 0.5;
    tensionKnobGeo.dispose();

    const yokeStem = makeMesh('head_yoke_stem', makeRoundedBox(0.020, L.yokeStemH + 0.016, 0.020, 0.004, 1, 2.5), matMetal);
    yokeStem.position.set(0, (L.yokeStemH + 0.016) * 0.5, 0.004);
    headTiltOffset.add(knuckleMesh, tensionKnob, yokeStem);

    const ringCenterY = L.yokeStemH + L.rOuter - 0.006;
    const ringCenterZ = 0.006;
    const ringSegs = 32;
    const makeCirclePts = (radius, segs, cw = false) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (cw ? -1 : 1) * (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const outerPts = makeCirclePts(L.rOuter, ringSegs, false);
    const innerHolePts = makeCirclePts(L.rInner, ringSegs, true);
    const mainFrameGeo = makeBeveledExtrude(outerPts, L.frameDepth, 0.0032, {
        axis: 'z', holes: [innerHolePts], bevelSegments: 2
    });
    const mainFrame = markNamedPart(makeMesh('filter_outer_frame', mainFrameGeo, matHousing));
    mainFrame.position.set(0, ringCenterY, ringCenterZ);

    const bezelOuterPts = makeCirclePts(L.rOuter - 0.0035, ringSegs, false);
    const bezelInnerHolePts = makeCirclePts(L.rInner - 0.0015, ringSegs, true);
    const bezelGeo = makeBeveledExtrude(bezelOuterPts, 0.0055, 0.0015, {
        axis: 'z', holes: [bezelInnerHolePts], bevelSegments: 1
    });
    const frontBezel = markNamedPart(makeMesh('filter_front_bezel', bezelGeo, matTrim));
    frontBezel.position.set(0, ringCenterY, ringCenterZ + L.frameDepth * 0.5 + 0.0018);
    const rearBezel = markNamedPart(makeMesh('filter_rear_bezel', bezelGeo, matTrim));
    rearBezel.position.set(0, ringCenterY, ringCenterZ - L.frameDepth * 0.5 - 0.0018);
    bezelGeo.dispose();

    const spacerOuterPts = makeCirclePts(L.rOuter + 0.0015, ringSegs, false);
    const spacerInnerPts = makeCirclePts(L.rInner + 0.002, ringSegs, true);
    const spacerGeo = makeBeveledExtrude(spacerOuterPts, 0.006, 0.001, {
        axis: 'z', holes: [spacerInnerPts], bevelSegments: 1
    });
    const spacerRing = makeMesh('filter_airgap_spacer', spacerGeo, matBrass);
    spacerRing.position.set(0, ringCenterY, ringCenterZ);
    spacerGeo.dispose();

    const ledOuterPts = makeCirclePts(L.rOuter - 0.0055, ringSegs, false);
    const ledInnerPts = makeCirclePts(L.rOuter - 0.0092, ringSegs, true);
    const ledGeo = makeBeveledExtrude(ledOuterPts, 0.0035, 0.0006, {
        axis: 'z', holes: [ledInnerPts], bevelSegments: 1
    });
    const ledRing = markNamedPart(makeMesh('filter_status_led_ring', ledGeo, matLed, false));
    ledRing.position.set(0, ringCenterY, ringCenterZ + L.frameDepth * 0.5 + 0.0046);
    ledGeo.dispose();

    const meshDiscPts = makeCirclePts(L.rInner + 0.003, 28, false);
    const meshDiscGeo = makeBeveledExtrude(meshDiscPts, L.meshThick, 0.0004, { axis: 'z', bevelSegments: 1 });
    const frontMeshDisc = markNamedPart(makeMesh('filter_front_mesh_layer', meshDiscGeo, matMeshCloth));
    frontMeshDisc.position.set(0, ringCenterY, ringCenterZ + L.layerGap * 0.5);
    const rearMeshDisc = markNamedPart(makeMesh('filter_rear_mesh_layer', meshDiscGeo, matMeshCloth));
    rearMeshDisc.position.set(0, ringCenterY, ringCenterZ - L.layerGap * 0.5);
    meshDiscGeo.dispose();

    headTiltOffset.add(mainFrame, frontBezel, rearBezel, spacerRing, ledRing, frontMeshDisc, rearMeshDisc);

    const decalDiam = L.rInner * 1.82;
    mountSurfaceDecal('filter_front_weave_decal', frontMeshDisc, matFrontWeave, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0022, parent: headTiltOffset
    });
    mountSurfaceDecal('filter_rear_weave_decal', rearMeshDisc, matRearWeave, [decalDiam, decalDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0022, parent: headTiltOffset
    });

    const screwGeo = makeLatheProfile([
        [0, 0], [0.0038, 0], [0.0038, 0.0032], [0.0026, 0.0042], [0, 0.0042]
    ], 10);
    const pinGeo = makeLatheProfile([
        [0, -0.003], [0.0034, -0.003], [0.0034, 0.003], [0, 0.003]
    ], 10);
    const rBolt = (L.rOuter + L.rInner) * 0.5;
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const bx = Math.cos(ang) * rBolt;
        const by = ringCenterY + Math.sin(ang) * rBolt;
        const rearScrew = makeMesh(`filter_rear_screw_${i + 1}`, screwGeo, matBrass);
        rearScrew.position.set(bx, by, ringCenterZ - L.frameDepth * 0.5 - 0.0042);
        rearScrew.rotation.x = -Math.PI * 0.5;
        headTiltOffset.add(rearScrew);

        const px = Math.cos(ang) * (L.rOuter + 0.001);
        const py = ringCenterY + Math.sin(ang) * (L.rOuter + 0.001);
        const spacerPin = makeMesh(`filter_spacer_pin_${i + 1}`, pinGeo, matMetal);
        spacerPin.position.set(px, py, ringCenterZ);
        spacerPin.rotation.z = ang - Math.PI * 0.5;
        headTiltOffset.add(spacerPin);
    }
    screwGeo.dispose();
    pinGeo.dispose();

    const bottomTab = markNamedPart(makeMesh('filter_brand_tab', bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.015, L.frameDepth + 0.010, 0.0035, 2, 2.5)), matBrass));
    bottomTab.position.set(0, ringCenterY - L.rOuter + 0.005, ringCenterZ);

    const clipAng = THREE.MathUtils.degToRad(52);
    const studioClip = markNamedPart(makeMesh('filter_studio_clip_badge', bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.022, L.frameDepth + 0.012, 0.004, 2, 2.5)), matBrass));
    studioClip.position.set(Math.cos(clipAng) * (L.rOuter - 0.002), ringCenterY + Math.sin(clipAng) * (L.rOuter - 0.002), ringCenterZ);
    studioClip.rotation.z = clipAng - Math.PI * 0.5;

    headTiltOffset.add(bottomTab, studioClip);

    addSocket('tabletop_center', baseGroup, [0, L.clampTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('mount_point', headTiltOffset, [0, ringCenterY + L.rOuter + 0.004, ringCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseColliders, { name: 'col_pop_base_clamp', type: 'box', parentNode: baseGroup, layer: 'prop' });
    addAutoCollider([mainFrame, frontBezel, rearBezel], { name: 'col_pop_filter_head', type: 'box', parentNode: headTiltOffset, layer: 'prop' });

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