// Asset: hostage_rescue_marker | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Tactical extraction & hostage rescue zone signifier with dark daylight-contrast emitter pad,
// counter-rotating MASK hologram rings, optional scan-beam funnel, and bobbing 3D rescue emblem.

export const meta = {
    id: 'hostage_rescue_marker',
    name: 'Hostage Rescue Marker',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_signifier', 'rotary_beacon', 'night_beacon'],
    sceneTags: ['vfx', 'signifier', 'marker', 'rescue', 'tactical', 'waypoint', 'extraction'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_cyan', options: ['rescue_cyan', 'evac_emerald', 'alert_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        pylonCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasScanBeam: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Tactical Rescue Beacon', values: { colorway: 'rescue_cyan', accentColor: '', radius: 1.0, pylonCount: 4, hasScanBeam: true, nightMode: false } },
        compact_min: { label: 'Compact Evac Pad', values: { colorway: 'evac_emerald', accentColor: '', radius: 0.75, pylonCount: 3, hasScanBeam: false, nightMode: false } },
        grand_max: { label: 'Grand Alert Extraction', values: { colorway: 'alert_amber', accentColor: '', radius: 1.35, pylonCount: 6, hasScanBeam: true, nightMode: false } },
        night_or_state: { label: 'Night Ops Rescue Surge', values: { colorway: 'rescue_cyan', accentColor: '#00E5FF', radius: 1.05, pylonCount: 4, hasScanBeam: true, nightMode: true } },
        alt_silhouette: { label: 'Perimeter Evac Ring', values: { colorway: 'evac_emerald', accentColor: '#2EE59D', radius: 1.2, pylonCount: 6, hasScanBeam: false, nightMode: false } }
    },
    relatedAssets: ['tactical_extraction_flare', 'objective_waypoint_beacon', 'medical_evac_pad', 'secure_zone_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_cyan', 'evac_emerald', 'alert_amber'], 'rescue_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasScanBeam = options.hasScanBeam !== undefined ? Boolean(options.hasScanBeam) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, pylonCount, hasScanBeam, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rescue_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#00A3FF', '#0B2447'],
            glow: '#00E5FF',
            armor: '#2F6FD6',
            metal: '#3A414A',
            trim: '#D4A24C'
        },
        evac_emerald: {
            ramp: ['#FFFFFF', '#A8FFDB', '#18C97E', '#0B3D28'],
            glow: '#2EE59D',
            armor: '#2E7D5B',
            metal: '#363F44',
            trim: '#D4A24C'
        },
        alert_amber: {
            ramp: ['#FFFFFF', '#FFE899', '#FF8C1A', '#5C2206'],
            glow: '#FF9E2C',
            armor: '#C85A17',
            metal: '#3D3A38',
            trim: '#E0B454'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rPad: radius * 1.04,
        rBezel: radius * 0.62,
        rHub: radius * 0.36,
        rInner: radius * 0.56,
        rOuter: radius * 0.94,
        padH: radius * 0.038,
        bezelH: radius * 0.028,
        hubH: radius * 0.048,
        beamH: radius * 1.38,
        emblemY: radius * 0.92,
        pylonCount,
        hasScanBeam
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texBeam = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matPad = makeMat('mat_rescue_pad', 'stone_mineral', {
        color: '#1A2029', roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'rubber'
    });
    const matMetalDark = makeMat('mat_rescue_metal', 'secondary_trim', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.85, microTexture: true, microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_rescue_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14
    });
    const matTrim = makeMat('mat_rescue_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRuneMask = makeMat('mat_rescue_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_rescue_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeamMask = makeMat('mat_rescue_beam_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBeam, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_rescue_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_rescue_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDecalPad = makeCanvasDecal('mat_rescue_pad_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#151B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        const armW = w * 0.12;
        const armL = w * 0.34;
        ctx.fillRect(cx - armW * 0.5, cy - armL * 0.5, armW, armL);
        ctx.fillRect(cx - armL * 0.5, cy - armW * 0.5, armL, armW);
        ctx.fillStyle = glowHex;
        ctx.font = `bold ${Math.round(w * 0.10)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESCUE', cx, cy + w * 0.27, w * 0.58);
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.1,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matDecalBadge = makeCanvasDecal('mat_rescue_badge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#141A24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(cx - w * 0.08, cy - h * 0.24, w * 0.16, h * 0.38);
        ctx.fillRect(cx - w * 0.22, cy - h * 0.13, w * 0.44, h * 0.16);
        ctx.fillStyle = glowHex;
        ctx.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EVAC', cx, cy + h * 0.28, w * 0.72);
    }, {
        size: 256, roughness: 0.32, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.90 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 0.90, nightUseAccent: true
    });

    const scrollRate = roleProfile.materialEffects ? roleProfile.materialEffects.scrollUV : [0, -1.3];
    const pulseRate = roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.5;
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.32, 0], pulseHz: pulseRate, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matBeamMask, { scrollUV: [0, scrollRate[1] || -1.3], pulseHz: pulseRate * 1.15, pulseAmpRange: [0.72, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rescue_armor) matByName.mat_rescue_armor.color.set(p.armor);
        if (matByName.mat_rescue_metal) matByName.mat_rescue_metal.color.set(p.metal);
        if (matByName.mat_rescue_trim) matByName.mat_rescue_trim.color.set(p.trim);
        for (const [mName, dInt, nInt] of [
            ['mat_rescue_rune_mask', 0.85, 1.65],
            ['mat_rescue_glyph_mask', 0.78, 1.55],
            ['mat_rescue_beam_mask', 0.68, 1.45],
            ['mat_rescue_core_solid', 0.95, 1.80],
            ['mat_rescue_halo_blend', 0.65, 1.35],
            ['mat_rescue_pad_decal', 0.35, 0.85],
            ['mat_rescue_badge_decal', 0.38, 0.90]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Grounded Dark-Backing Emitter Pad & Central Hub
    const padGeo = makeLatheProfile([
        [0, 0], [L.rPad, 0], [L.rPad, L.padH * 0.70], [L.rPad * 0.94, L.padH], [0, L.padH]
    ], 24);
    const padMesh = markNamedPart(makeMesh('rescue_backing_pad', padGeo, matPad));
    animGroup.add(padMesh);
    padGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [0, L.padH - 0.012 * L.R], [L.rBezel, L.padH - 0.012 * L.R],
        [L.rBezel, L.padH + L.bezelH * 0.72], [L.rBezel * 0.92, L.padH + L.bezelH],
        [L.rHub * 0.92, L.padH + L.bezelH], [L.rHub * 0.92, L.padH + 0.008 * L.R], [0, L.padH + 0.008 * L.R]
    ], 24);
    const bezelMesh = markNamedPart(makeMesh('rescue_bezel_collar', bezelGeo, matMetalDark));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, L.padH], [L.rHub, L.padH], [L.rHub, L.padH + L.hubH * 0.78], [L.rHub * 0.88, L.padH + L.hubH], [0, L.padH + L.hubH]
    ], 24);
    const hubMesh = markNamedPart(makeMesh('rescue_center_hub', hubGeo, matMetalDark));
    animGroup.add(hubMesh);
    hubGeo.dispose();

    mountSurfaceDecal('rescue_pad_decal', hubMesh, matDecalPad, [L.rHub * 1.56, L.rHub * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 2. Perimeter Tactical Emitter Pylons
    const pylonBaseGeo = makeRoundedBox(0.14 * L.R, 0.14 * L.R, 0.18 * L.R, 0.025 * L.R, 2, 2.3);
    const pylonHoodGeo = makeRoundedBox(0.11 * L.R, 0.08 * L.R, 0.13 * L.R, 0.020 * L.R, 2, 2.3);
    const pylonLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * L.R, 0)));

    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2 + Math.PI * 0.25;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const pRad = L.rPad * 0.86;
        const px = cosA * pRad;
        const pz = sinA * pRad;

        const pBase = makeMesh(`rescue_pylon_base_${i + 1}`, pylonBaseGeo, matMetalDark);
        pBase.position.set(px, L.padH + 0.055 * L.R, pz);
        pBase.rotation.y = Math.atan2(-px, -pz);
        animGroup.add(pBase);

        const pHood = makeMesh(`rescue_pylon_hood_${i + 1}`, pylonHoodGeo, matArmor);
        pHood.position.set(cosA * (pRad - 0.025 * L.R), L.padH + 0.125 * L.R, sinA * (pRad - 0.025 * L.R));
        pHood.rotation.set(0.32, Math.atan2(-px, -pz), 0);
        animGroup.add(pHood);

        const pLens = makeMesh(`rescue_pylon_lens_${i + 1}`, pylonLensGeo, matCoreSolid, false);
        pLens.position.set(cosA * (pRad - 0.068 * L.R), L.padH + 0.135 * L.R, sinA * (pRad - 0.068 * L.R));
        pLens.rotation.y = ang;
        animGroup.add(pLens);

        makeStrutBetween(
            `rescue_pylon_strut_${i + 1}`,
            [cosA * (pRad - 0.04 * L.R), L.padH + 0.065 * L.R, sinA * (pRad - 0.04 * L.R)],
            [cosA * (L.rBezel * 0.95), L.padH + L.bezelH * 0.55, sinA * (L.rBezel * 0.95)],
            [0.022 * L.R, 0.018 * L.R],
            matTrim,
            { embed: 0.018 * L.R, parent: animGroup }
        );
    }
    pylonBaseGeo.dispose();
    pylonHoodGeo.dispose();
    pylonLensGeo.dispose();

    // 3. Counter-Rotating Outer Zone Ring (MASK Cutout)
    const spinBase = roleProfile.idleMotion ? roleProfile.idleMotion.spinRpm : 14;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.padH + 0.012 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: Math.max(10, Math.round(spinBase * 0.8)), spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 0.74, L.rOuter, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('rescue_zone_ring_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    for (let a = 0; a < 4; a++) {
        const bracketGeo = makeShockwaveRingGeo(L.rOuter * 0.92, L.rOuter * 1.04, 0.075 * L.R, {
            arcDeg: 64, startDeg: a * 90 + 13, waveCount: 2, waveAmp: 0.012 * L.R
        });
        const bracketM = makeMesh(`rescue_perimeter_arc_${a + 1}`, bracketGeo, matGlyphMask, false);
        bracketM.position.y = 0.02 * L.R;
        bracketM.userData.allowFloat = true;
        ringOuterPivot.add(bracketM);
        bracketGeo.dispose();
    }

    // 4. Counter-Rotating Inner Hologram Collar & Optional Scan-Beam Funnel
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.22 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -Math.max(16, Math.round(spinBase * 1.3)), spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.8 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.78, L.rInner * 1.02, 0.11 * L.R, {
            arcDeg: 98, startDeg: a * 120, waveCount: 3, waveAmp: 0.015 * L.R
        });
        const arcM = makeMesh(`rescue_holo_band_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    if (L.hasScanBeam) {
        const beamGeo = makeErodedVortexGeo(0.24 * L.R, 0.64 * L.R, L.beamH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 0.85, waistPinch: 0.22
        });
        const beamMesh = markNamedPart(makeMesh('rescue_scan_beam', beamGeo, matBeamMask, false));
        beamMesh.position.y = -0.14 * L.R;
        beamMesh.userData.allowFloat = true;
        ringInnerPivot.add(beamMesh);
        beamGeo.dispose();

        for (let u = 0; u < 3; u++) {
            const upperArcGeo = makeShockwaveRingGeo(0.50 * L.R, 0.66 * L.R, 0.08 * L.R, {
                arcDeg: 88, startDeg: u * 120 + 30, waveCount: 2, waveAmp: 0.012 * L.R
            });
            const upperArc = makeMesh(`rescue_upper_collar_${u + 1}`, upperArcGeo, matGlyphMask, false);
            upperArc.position.y = L.beamH * 0.78;
            upperArc.userData.allowFloat = true;
            ringInnerPivot.add(upperArc);
            upperArcGeo.dispose();
        }
    }

    // 5. Bobbing 3D Tactical Rescue Emblem, Chevrons & Single Volumetric Core
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.emblemY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    const shieldPts = [
        [0, 0.25 * L.R],
        [-0.21 * L.R, 0.06 * L.R],
        [-0.17 * L.R, -0.17 * L.R],
        [0, -0.26 * L.R],
        [0.17 * L.R, -0.17 * L.R],
        [0.21 * L.R, 0.06 * L.R]
    ];
    const shieldFrameGeo = makeBeveledExtrude(shieldPts, 0.056 * L.R, 0.014 * L.R, { bevelSegments: 2 });
    const shieldFrame = markNamedPart(makeMesh('rescue_emblem_frame', shieldFrameGeo, matMetalDark));
    shieldFrame.userData.allowFloat = true;
    floatPivot.add(shieldFrame);
    shieldFrameGeo.dispose();

    const plateGeo = makeRoundedBox(0.24 * L.R, 0.28 * L.R, 0.070 * L.R, 0.018 * L.R, 2, 2.3);
    const emblemPlate = makeMesh('rescue_emblem_plate', plateGeo, matArmor);
    emblemPlate.position.y = -0.01 * L.R;
    emblemPlate.userData.allowFloat = true;
    floatPivot.add(emblemPlate);
    plateGeo.dispose();

    mountSurfaceDecal('rescue_badge_decal_f', emblemPlate, matDecalBadge, [0.20 * L.R, 0.23 * L.R], {
        face: '+z', surfaceOffset: 0.0045
    });
    mountSurfaceDecal('rescue_badge_decal_b', emblemPlate, matDecalBadge, [0.20 * L.R, 0.23 * L.R], {
        face: '-z', surfaceOffset: 0.0045
    });

    const chevPts = [
        [-0.20 * L.R, 0.075 * L.R],
        [0, -0.085 * L.R],
        [0.20 * L.R, 0.075 * L.R],
        [0.145 * L.R, 0.115 * L.R],
        [0, -0.010 * L.R],
        [-0.145 * L.R, 0.115 * L.R]
    ];
    const chevFrameGeo = makeBeveledExtrude(chevPts, 0.044 * L.R, 0.010 * L.R, { bevelSegments: 2 });
    const chevGlowGeo = makeBeveledExtrude(
        chevPts.map(([x, y]) => [x * 0.82, y * 0.82]),
        0.056 * L.R,
        0.006 * L.R,
        { bevelSegments: 2 }
    );

    const chevBot1 = makeMesh('rescue_chevron_lower_frame', chevFrameGeo, matMetalDark);
    chevBot1.position.y = -0.32 * L.R;
    chevBot1.userData.allowFloat = true;
    floatPivot.add(chevBot1);

    const chevBot1Glow = makeMesh('rescue_chevron_lower_glow', chevGlowGeo, matCoreSolid, false);
    chevBot1Glow.position.y = -0.32 * L.R;
    chevBot1Glow.userData.allowFloat = true;
    floatPivot.add(chevBot1Glow);

    const chevBot2 = makeMesh('rescue_chevron_tip_frame', chevFrameGeo, matTrim);
    chevBot2.position.y = -0.45 * L.R;
    chevBot2.scale.set(0.76, 0.76, 0.88);
    chevBot2.userData.allowFloat = true;
    floatPivot.add(chevBot2);
    chevFrameGeo.dispose();
    chevGlowGeo.dispose();

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(0.145 * L.R, 1));
    const corePair = makeVolumetricShellPair('rescue_beacon_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.group.position.set(0, 0.36 * L.R, 0);
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    orbGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.045 * L.R, 0)));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pip = makeMesh(`rescue_orbit_node_${m + 1}`, pipGeo, m % 2 === 0 ? matTrim : matCoreSolid, false);
        pip.position.set(Math.cos(ma) * 0.32 * L.R, (m % 2 === 0 ? 0.16 : -0.12) * L.R, Math.sin(ma) * 0.32 * L.R);
        pip.rotation.set(0.3, ma, 0.2);
        pip.userData.allowFloat = true;
        floatPivot.add(pip);
    }
    pipGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.emblemY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_rescue_marker_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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