// Asset: waypoint_beacon | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'waypoint_beacon',
    name: 'Waypoint Beacon',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_signifier', 'waypoint_marker', 'rotary_beacon', 'night_beacon'],
    sceneTags: ['waypoint', 'beacon', 'signifier', 'marker', 'vfx', 'quest', 'navigation'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nav_cyan', options: ['nav_cyan', 'quest_gold', 'objective_emerald', 'alert_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 0.95, min: 0.70, max: 1.25, step: 0.15 },
        beamHeight: { type: 'number', group: 'proportion', default: 2.20, min: 1.60, max: 2.80, step: 0.30 },
        pylonCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasSkyBeam: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Navigation Waypoint', values: { colorway: 'nav_cyan', accentColor: '', radius: 0.95, beamHeight: 2.20, pylonCount: 4, hasSkyBeam: true, nightMode: false } },
        compact_min: { label: 'Compact Field Marker', values: { colorway: 'objective_emerald', accentColor: '', radius: 0.70, beamHeight: 1.60, pylonCount: 3, hasSkyBeam: false, nightMode: false } },
        grand_max: { label: 'Grand Quest Spire', values: { colorway: 'quest_gold', accentColor: '', radius: 1.25, beamHeight: 2.80, pylonCount: 6, hasSkyBeam: true, nightMode: false } },
        night_or_state: { label: 'Night Beacon Pulse', values: { colorway: 'nav_cyan', accentColor: '#00E5FF', radius: 1.00, beamHeight: 2.35, pylonCount: 4, hasSkyBeam: true, nightMode: true } },
        alt_silhouette: { label: 'Alert Sector Marker', values: { colorway: 'alert_crimson', accentColor: '#FF3B6B', radius: 1.10, beamHeight: 1.90, pylonCount: 5, hasSkyBeam: false, nightMode: false } }
    },
    relatedAssets: ['quest_marker_exclamation', 'objective_compass_ring', 'fast_travel_portal_pad', 'area_boundary_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nav_cyan', 'quest_gold', 'objective_emerald', 'alert_crimson'], 'nav_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.70, 1.25, 0.95);
    const beamHeight = clamp(options.beamHeight, 1.60, 2.80, 2.20);
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasSkyBeam = options.hasSkyBeam !== undefined ? Boolean(options.hasSkyBeam) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, beamHeight, pylonCount, hasSkyBeam, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        nav_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#00A8FF', '#12264A'],
            glow: '#00E5FF', housing: '#3B4657', hardware: '#B8C4D0', plinth: '#1E242E'
        },
        quest_gold: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FF9E2C', housing: '#4A433B', hardware: '#D4A24C', plinth: '#23201C'
        },
        objective_emerald: {
            ramp: ['#FFFFFF', '#B2FFD6', '#22D67B', '#0B3D24'],
            glow: '#2EE88A', housing: '#344740', hardware: '#B8C4D0', plinth: '#1B2521'
        },
        alert_crimson: {
            ramp: ['#FFF0E6', '#FF7B89', '#E02447', '#3B0A14'],
            glow: '#FF3B6B', housing: '#45353B', hardware: '#D4A24C', plinth: '#241B1E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nav_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius * 0.92,
        rCap: radius * 0.76,
        rInner: radius * 0.56,
        rPylonOrbit: radius * 0.80,
        plinthH: 0.095 * radius,
        capH: 0.032 * radius,
        pylonH: 0.34 * radius,
        beamH: beamHeight,
        rBeamBot: radius * 0.22,
        rBeamTop: radius * 0.42,
        coreY: Math.max(0.72, beamHeight * 0.38),
        rCore: 0.18 * radius,
        chevronY: beamHeight * 0.72,
        rMoteOrbit: 0.34 * radius,
        pylonCount,
        hasSkyBeam
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texBeam = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matPlinth = makeMat('mat_beacon_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.05, microTexture: true, microKind: 'stone'
    });
    const matHousing = makeMat('mat_beacon_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.46, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
    });
    const matBezel = makeMat('mat_beacon_bezel', 'secondary_trim', {
        color: '#191E26', roughness: 0.36, metalness: 0.46, hdrMetalness: 0.78
    });
    const matHardware = makeMat('mat_beacon_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });

    const matRuneMask = makeMat('mat_beacon_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_beacon_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeamMask = makeMat('mat_beacon_beam_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBeam, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_beacon_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_beacon_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_beacon_compass_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.47;
        ctx.fillStyle = '#151A23';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            const isMajor = i % 6 === 0;
            const r0 = r * (isMajor ? 0.66 : 0.76);
            const r1 = r * 0.85;
            ctx.strokeStyle = isMajor ? '#FFFFFF' : glowHex;
            ctx.lineWidth = w * (isMajor ? 0.018 : 0.008);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(w * 0.095)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', cx, cy - r * 0.44, w * 0.16);
        ctx.fillText('S', cx, cy + r * 0.44, w * 0.16);
        ctx.fillText('E', cx + r * 0.44, cy, w * 0.16);
        ctx.fillText('W', cx - r * 0.44, cy, w * 0.16);

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.24);
        ctx.lineTo(cx + r * 0.16, cy);
        ctx.lineTo(cx, cy + r * 0.24);
        ctx.lineTo(cx - r * 0.16, cy);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.32, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, { scrollUV: [0.32, 0], pulseHz: roleProfile.materialEffects.pulseHz || 1.4, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matBeamMask, { scrollUV: [0, -1.35], pulseHz: 1.65, pulseAmpRange: [0.72, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nav_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beacon_plinth) matByName.mat_beacon_plinth.color.set(p.plinth);
        if (matByName.mat_beacon_housing) matByName.mat_beacon_housing.color.set(p.housing);
        if (matByName.mat_beacon_hardware) matByName.mat_beacon_hardware.color.set(p.hardware);
        for (const [mName, dInt, nInt] of [
            ['mat_beacon_rune_mask', 0.82, 1.60],
            ['mat_beacon_glyph_mask', 0.78, 1.55],
            ['mat_beacon_beam_mask', 0.72, 1.48],
            ['mat_beacon_core_solid', 0.95, 1.80],
            ['mat_beacon_halo_blend', 0.65, 1.35],
            ['mat_beacon_compass_decal', 0.35, 0.85]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Dark-Backing Ground Emitter Plinth & Compass Cap
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase * 0.99, L.plinthH * 0.35],
        [L.rBase * 0.90, L.plinthH * 0.85],
        [L.rBase * 0.84, L.plinthH],
        [0, L.plinthH]
    ], 28);
    const plinthBase = markNamedPart(makeMesh('beacon_plinth_base', plinthGeo, matPlinth));
    animGroup.add(plinthBase);
    plinthGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, L.plinthH - 0.008],
        [L.rCap, L.plinthH - 0.008],
        [L.rCap, L.plinthH + L.capH * 0.65],
        [L.rCap * 0.94, L.plinthH + L.capH],
        [0, L.plinthH + L.capH]
    ], 28);
    const plinthCap = markNamedPart(makeMesh('beacon_plinth_cap', capGeo, matBezel));
    animGroup.add(plinthCap);
    capGeo.dispose();

    const dialSize = L.rCap * 1.68;
    mountSurfaceDecal('beacon_compass_decal', plinthCap, matDialDecal, [dialSize, dialSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 2. Sculpted Emitter Pylons Embedded Around Plinth Rim
    const pylonProfile = [
        [-0.075 * L.rBase, 0],
        [0.085 * L.rBase, 0],
        [0.068 * L.rBase, L.pylonH * 0.72],
        [0.025 * L.rBase, L.pylonH],
        [-0.055 * L.rBase, L.pylonH * 0.88]
    ];
    const pylonBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pylonProfile, 0.11 * L.rBase, 0.012 * L.rBase, { axis: 'z', bevelSegments: 2 }));
    const pylonCollarGeo = makeRoundedBox(0.16 * L.rBase, 0.055 * L.rBase, 0.145 * L.rBase, 0.012 * L.rBase, 2, 2.3);
    const pylonLensGeo = makeRoundedBox(0.036 * L.rBase, 0.13 * L.rBase, 0.056 * L.rBase, 0.008 * L.rBase, 2, 2.3);

    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2 + Math.PI * 0.25;
        const pylonGrp = new THREE.Group();
        pylonGrp.name = `beacon_pylon_grp_${i + 1}`;
        pylonGrp.position.set(Math.cos(ang) * L.rPylonOrbit, L.plinthH * 0.70, Math.sin(ang) * L.rPylonOrbit);
        pylonGrp.rotation.y = -ang;

        const bodyM = makeMesh(`beacon_pylon_body_${i + 1}`, pylonBodyGeo, matHousing);
        bodyM.rotation.z = 0.22;
        pylonGrp.add(bodyM);

        const collarM = makeMesh(`beacon_pylon_collar_${i + 1}`, pylonCollarGeo, matHardware);
        collarM.position.set(0.01 * L.rBase, 0.04 * L.rBase, 0);
        pylonGrp.add(collarM);

        const lensM = makeMesh(`beacon_pylon_lens_${i + 1}`, pylonLensGeo, matCoreSolid, false);
        lensM.position.set(-0.072 * L.rBase, L.pylonH * 0.58, 0);
        lensM.rotation.z = 0.22;
        pylonGrp.add(lensM);

        animGroup.add(pylonGrp);
    }
    pylonBodyGeo.dispose();
    pylonCollarGeo.dispose();
    pylonLensGeo.dispose();

    // 3. Outer Ground Sector Rune Ring (MASK, Zero-Sort-Flicker)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.plinthH + L.capH + 0.024, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 1.15, L.rBase * 1.06, 0.07 * L.rBase, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3
        });
        const arcMesh = makeMesh(`beacon_outer_arc_${a + 1}`, arcGeo, matRuneMask, false);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    // 4. Mid-Air Counter-Rotating Holographic Reticle & Solid 3D Brackets
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.85 }
    }));
    const bracketProfile = [
        [-0.035 * L.rBase, -0.055 * L.rBase],
        [0.035 * L.rBase, -0.038 * L.rBase],
        [0.035 * L.rBase, 0.038 * L.rBase],
        [-0.035 * L.rBase, 0.055 * L.rBase]
    ];
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketProfile, 0.032 * L.rBase, 0.006 * L.rBase, { axis: 'z', bevelSegments: 2 }));
    for (let a = 0; a < 3; a++) {
        const startDeg = a * 120 + 15;
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.78, L.rInner * 1.02, 0.11 * L.rBase, {
            arcDeg: 92, startDeg, waveCount: 2
        });
        const arcMesh = makeMesh(`beacon_inner_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();

        const bAng = ((startDeg + 46) * Math.PI) / 180;
        const brk = makeMesh(`beacon_reticle_bracket_${a + 1}`, bracketGeo, matHardware);
        brk.position.set(Math.cos(bAng) * L.rInner * 0.98, 0, Math.sin(bAng) * L.rInner * 0.98);
        brk.rotation.y = -bAng;
        brk.userData.allowFloat = true;
        ringInnerPivot.add(brk);
    }
    bracketGeo.dispose();

    // 5. Optional Vertical Eroded Sky Beam (MASK Cutout)
    if (L.hasSkyBeam) {
        const beamGeo = makeErodedVortexGeo(L.rBeamBot, L.rBeamTop, L.beamH * 0.86, {
            radialSeg: 20, heightSeg: 8, twistTurns: 0.85, waistPinch: 0.72
        });
        const beamMesh = markNamedPart(makeMesh('beacon_sky_beam', beamGeo, matBeamMask, false));
        beamMesh.position.set(0, L.plinthH + L.capH + 0.015, 0);
        beamMesh.userData.allowFloat = true;
        ringOuterPivot.add(beamMesh);
        beamGeo.dispose();
    }

    // 6. Y-Bobbing Waypoint Core Crystal, Daylight Bezel & Iconic Chevron Marker
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: {
            spinRpm: 0, spinAxis: 'y',
            bobAmpMeters: roleProfile.idleMotion.bobAmpMeters || 0.06,
            bobHz: roleProfile.idleMotion.bobHz || 0.9
        }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const diamondGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    diamondGeo.scale(0.78, 1.55, 0.78);
    const corePair = makeVolumetricShellPair('beacon_core_crystal', diamondGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    diamondGeo.dispose();

    const bezelRingGeo = new THREE.TorusGeometry(L.rCore * 1.12, 0.024 * L.rBase, 10, 24);
    bezelRingGeo.rotateX(Math.PI * 0.5);
    const coreBezel = markNamedPart(makeMesh('beacon_core_bezel', bezelRingGeo, matBezel));
    coreBezel.userData.allowFloat = true;
    corePivot.add(coreBezel);
    bezelRingGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.045 * L.rBase, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`beacon_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.rMoteOrbit, (m % 2 === 0 ? 0.14 : -0.14) * L.rBase, Math.sin(ma) * L.rMoteOrbit);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // Downward-Pointing Iconic Waypoint Chevron (Dark Metallic Frame + Emissive Core)
    const chevFramePts = [
        [0, -0.22 * L.rBase],
        [0.24 * L.rBase, 0.10 * L.rBase],
        [0.14 * L.rBase, 0.18 * L.rBase],
        [0, 0.01 * L.rBase],
        [-0.14 * L.rBase, 0.18 * L.rBase],
        [-0.24 * L.rBase, 0.10 * L.rBase]
    ];
    const chevFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevFramePts, 0.075 * L.rBase, 0.012 * L.rBase, { axis: 'z', bevelSegments: 2 }));
    const chevFrame = markNamedPart(makeMesh('beacon_chevron_frame', chevFrameGeo, matBezel));
    chevFrame.position.set(0, L.chevronY - L.coreY, 0);
    chevFrame.userData.allowFloat = true;
    corePivot.add(chevFrame);
    chevFrameGeo.dispose();

    const chevCorePts = [
        [0, -0.16 * L.rBase],
        [0.18 * L.rBase, 0.09 * L.rBase],
        [0.12 * L.rBase, 0.13 * L.rBase],
        [0, -0.02 * L.rBase],
        [-0.12 * L.rBase, 0.13 * L.rBase],
        [-0.18 * L.rBase, 0.09 * L.rBase]
    ];
    const chevCoreGeo = makeBeveledExtrude(chevCorePts, 0.092 * L.rBase, 0.008 * L.rBase, { axis: 'z', bevelSegments: 2 });
    const chevCore = markNamedPart(makeMesh('beacon_chevron_core', chevCoreGeo, matCoreSolid, false));
    chevCore.position.set(0, L.chevronY - L.coreY, 0);
    chevCore.userData.allowFloat = true;
    corePivot.add(chevCore);
    chevCoreGeo.dispose();

    // 7. Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([plinthBase, plinthCap], { name: 'col_beacon_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_beacon_envelope', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });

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