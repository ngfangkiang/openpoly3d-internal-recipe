// Asset: rts_flare_beacon | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Tactical RTS ground flare beacon with armored emitter, counter-rotating holographic reticle, and floating drop-zone chevron.

export const meta = {
    id: 'rts_flare_beacon',
    name: 'RTS Tactical Flare Beacon',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_beacon', 'tactical_signifier', 'night_beacon'],
    sceneTags: ['rts', 'flare', 'beacon', 'tactical', 'scifi', 'signifier', 'vfx', 'dropzone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'signal_crimson', options: ['signal_crimson', 'tactical_cyan', 'extraction_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.15 },
        finCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasSignalBeam: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crimson Strike Flare', values: { colorway: 'signal_crimson', accentColor: '', radius: 1.0, finCount: 3, hasSignalBeam: true, nightMode: false } },
        compact_min: { label: 'Compact Rally Marker', values: { colorway: 'extraction_amber', accentColor: '', radius: 0.75, finCount: 3, hasSignalBeam: false, nightMode: false } },
        grand_max: { label: 'Grand Orbital Beacon', values: { colorway: 'tactical_cyan', accentColor: '', radius: 1.30, finCount: 4, hasSignalBeam: true, nightMode: false } },
        night_or_state: { label: 'Night Drop-Zone Surge', values: { colorway: 'signal_crimson', accentColor: '#FF3B6B', radius: 1.05, finCount: 4, hasSignalBeam: true, nightMode: true } },
        alt_silhouette: { label: 'Quad-Fin Ground Beacon', values: { colorway: 'extraction_amber', accentColor: '#FF9E2C', radius: 1.15, finCount: 4, hasSignalBeam: false, nightMode: false } }
    },
    relatedAssets: ['rts_rally_flag_beacon', 'tactical_drop_pod', 'orbital_strike_reticle', 'radar_comms_relay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['signal_crimson', 'tactical_cyan', 'extraction_amber'], 'signal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.30, 1.0);
    const finCount = clampInt(options.finCount, 3, 4, 3);
    const hasSignalBeam = options.hasSignalBeam !== undefined ? Boolean(options.hasSignalBeam) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, finCount, hasSignalBeam, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        signal_crimson: {
            ramp: ['#FFFFFF', '#FFD199', '#FF3B5C', '#4D0916'],
            glow: '#FF3B6B',
            armor: '#363E4A',
            trim: '#566070'
        },
        tactical_cyan: {
            ramp: ['#FFFFFF', '#A3F7FF', '#00B8FF', '#0B2347'],
            glow: '#00E5FF',
            armor: '#2F3B4C',
            trim: '#52657A'
        },
        extraction_amber: {
            ramp: ['#FFFFFF', '#FFF0A6', '#FF9E2C', '#5C2C08'],
            glow: '#FF9E2C',
            armor: '#3F3C37',
            trim: '#665E52'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.signal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rOuter: radius * 0.94,
        rInner: radius * 0.54,
        rBacking: radius * 0.98,
        backingH: radius * 0.022,
        rCanister: radius * 0.24,
        canisterH: radius * 0.42,
        rNozzle: radius * 0.16,
        emitterTopY: radius * 0.46,
        coreY: radius * 0.88,
        chevronY: radius * 1.34,
        beamH: radius * 1.48,
        finCount,
        hasSignalBeam: hasSignalBeam ? 1 : 0
    });

    const texReticle = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texPlumeFlipbook = makeVfxFlipbookTexture('stylized_flame', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_beacon_backing', 'stone_mineral', {
        color: '#171C24', roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matArmor = makeMat('mat_beacon_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.48, microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_beacon_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.30, metalness: 0.56, microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_beacon_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58
    });
    const matOptic = makeMat('mat_beacon_optic', 'glass_clear', {
        color: '#1A2433', roughness: 0.10, metalness: 0.35
    });
    const matReticleMask = makeMat('mat_vfx_reticle_mask', 'emissive_core', {
        color: '#FFFFFF', map: texReticle, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeamMask = makeMat('mat_vfx_beam_mask', 'emissive_core', {
        color: '#FFFFFF', map: texPlumeFlipbook, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matStatusLed = makeMat('mat_beacon_status_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_beacon_stencil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#232933';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.setLineDash([w * 0.12, w * 0.08]);
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#E8EEF5';
        ctx.font = `bold ${Math.round(w * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DZ-01', cx, cy, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.46, metalness: 0.20 });

    const fxScroll = roleProfile.materialEffects ? roleProfile.materialEffects.scrollUV : [0.35, 0];
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.38, 0], pulseHz: 1.5, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matBeamMask, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects ? roleProfile.materialEffects.flipbookFps : 18,
        scrollUV: [0, fxScroll[1] < 0 ? fxScroll[1] : -1.15],
        pulseHz: 1.9,
        pulseAmpRange: [0.72, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.signal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beacon_armor) matByName.mat_beacon_armor.color.set(p.armor);
        if (matByName.mat_beacon_trim) matByName.mat_beacon_trim.color.set(p.trim);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_reticle_mask', 0.85, 1.65],
            ['mat_vfx_glyph_mask', 0.78, 1.55],
            ['mat_vfx_beam_mask', 0.80, 1.60],
            ['mat_vfx_core_solid', 0.95, 1.85],
            ['mat_vfx_halo_blend', 0.65, 1.35],
            ['mat_beacon_status_led', 0.90, 1.75]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking, L.backingH * 0.65],
        [L.rBacking * 0.96, L.backingH],
        [L.rInner * 0.42, L.backingH],
        [0, L.backingH * 0.82]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const canisterGeo = makeLatheProfile([
        [0, L.backingH * 0.5],
        [L.rCanister * 1.12, L.backingH * 0.5],
        [L.rCanister * 1.06, L.canisterH * 0.24],
        [L.rCanister * 0.92, L.canisterH * 0.36],
        [L.rCanister * 0.94, L.canisterH * 0.78],
        [L.rCanister * 0.82, L.canisterH],
        [0, L.canisterH]
    ], 16);
    const canisterMesh = markNamedPart(makeMesh('beacon_canister_body', canisterGeo, matArmor));
    animGroup.add(canisterMesh);
    canisterGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.canisterH - 0.015 * L.R],
        [L.rNozzle * 1.32, L.canisterH - 0.015 * L.R],
        [L.rNozzle * 1.28, L.emitterTopY - 0.012 * L.R],
        [L.rNozzle * 1.16, L.emitterTopY],
        [0, L.emitterTopY]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('beacon_emitter_collar', collarGeo, matTrim));
    animGroup.add(collarMesh);
    collarGeo.dispose();

    mountSurfaceDecal('beacon_top_stencil_decal', collarMesh, matStencilDecal, [L.rNozzle * 1.85, L.rNozzle * 1.85], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const opticGeo = makeLatheProfile([
        [0, L.emitterTopY - 0.008 * L.R],
        [L.rNozzle * 0.62, L.emitterTopY - 0.008 * L.R],
        [L.rNozzle * 0.52, L.emitterTopY + 0.028 * L.R],
        [0, L.emitterTopY + 0.036 * L.R]
    ], 16);
    const opticMesh = markNamedPart(makeMesh('beacon_optic_lens', opticGeo, matOptic));
    animGroup.add(opticMesh);
    opticGeo.dispose();

    const footGeo = makeRoundedBox(0.14 * L.R, 0.055 * L.R, 0.22 * L.R, 0.016 * L.R, { segments: 2, smoothness: 2.35 });
    const boltGeo = makeLatheProfile([[0, 0], [0.026 * L.R, 0], [0.026 * L.R, 0.022 * L.R], [0, 0.026 * L.R]], 8);
    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2 + Math.PI * 0.25;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const pTop = [cosA * L.rCanister * 0.84, L.canisterH * 0.72, sinA * L.rCanister * 0.84];
        const pBot = [cosA * L.rInner * 0.86, L.backingH + 0.02 * L.R, sinA * L.rInner * 0.86];
        makeStrutBetween(`beacon_leg_strut_${i + 1}`, pTop, pBot, [0.032 * L.R, 0.044 * L.R], matTrim, {
            embed: 0.022 * L.R, radialSeg: 8, parent: animGroup
        });

        const foot = makeMesh(`beacon_leg_foot_${i + 1}`, footGeo, matArmor);
        foot.position.set(cosA * L.rInner * 0.90, L.backingH + 0.018 * L.R, sinA * L.rInner * 0.90);
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);

        const bolt = makeMesh(`beacon_leg_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(cosA * L.rInner * 0.94, L.backingH + 0.040 * L.R, sinA * L.rInner * 0.94);
        animGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    const battGeo = makeRoundedBox(0.095 * L.R, 0.18 * L.R, 0.12 * L.R, 0.018 * L.R, { segments: 2, smoothness: 2.3 });
    const battMesh = markNamedPart(makeMesh('beacon_battery_pack', battGeo, matArmor));
    battMesh.position.set(L.rCanister * 0.92, L.canisterH * 0.52, -L.rCanister * 0.34);
    battMesh.rotation.y = 0.36;
    animGroup.add(battMesh);
    battGeo.dispose();

    const panelGeo = makeRecessedPanel(0.052 * L.R, 0.13 * L.R, 0.14 * L.R, 0.016 * L.R, 0.015 * L.R, 0.005 * L.R, { upAxis: '-x' });
    const panelMesh = markNamedPart(makeMesh('beacon_status_panel', panelGeo, matTrim));
    panelMesh.position.set(-L.rCanister * 0.93, L.canisterH * 0.58, 0);
    animGroup.add(panelMesh);
    panelGeo.dispose();

    const ledGeo = makeRoundedBox(0.022 * L.R, 0.032 * L.R, 0.068 * L.R, 0.006 * L.R, { segments: 2, smoothness: 2.2 });
    const ledMesh = makeMesh('beacon_status_led', ledGeo, matStatusLed, false);
    ledMesh.position.set(-L.rCanister * 0.96, L.canisterH * 0.58, 0);
    animGroup.add(ledMesh);
    ledGeo.dispose();

    const antGeo = makeTaperedTube([
        [L.rCanister * 0.88, L.canisterH * 0.68, -L.rCanister * 0.34],
        [L.rCanister * 1.06, L.canisterH * 1.15, -L.rCanister * 0.44],
        [L.rCanister * 1.14, L.canisterH * 1.62, -L.rCanister * 0.50]
    ], [0.018 * L.R, 0.012 * L.R, 0.008 * L.R], 10, 6);
    const antMesh = markNamedPart(makeMesh('beacon_comms_antenna', antGeo, matBrass));
    animGroup.add(antMesh);
    antGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.backingH + 0.012 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const reticleDiscGeo = new THREE.RingGeometry(L.rInner * 1.08, L.rOuter, 28);
    reticleDiscGeo.rotateX(-Math.PI * 0.5);
    const reticleDisc = makeMesh('vfx_ground_reticle_disc', reticleDiscGeo, matReticleMask, false);
    reticleDisc.userData.allowFloat = true;
    ringOuterPivot.add(reticleDisc);
    reticleDiscGeo.dispose();

    const outerSectorSpan = Math.floor(260 / L.finCount);
    for (let i = 0; i < L.finCount; i++) {
        const arcGeo = makeShockwaveRingGeo(L.rOuter * 0.84, L.rOuter * 0.99, 0.085 * L.R, {
            arcDeg: outerSectorSpan,
            startDeg: (360 / L.finCount) * i,
            waveCount: 2
        });
        const arcMesh = makeMesh(`vfx_outer_arc_${i + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.emitterTopY + 0.14 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -26, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.9 }
    }));
    for (let a = 0; a < 3; a++) {
        const innerArcGeo = makeShockwaveRingGeo(L.rInner * 0.62, L.rInner * 0.84, 0.095 * L.R, {
            arcDeg: 94,
            startDeg: a * 120,
            waveCount: 3
        });
        const innerArc = makeMesh(`vfx_inner_arc_${a + 1}`, innerArcGeo, matGlyphMask, false);
        innerArc.userData.allowFloat = true;
        ringInnerPivot.add(innerArc);
        innerArcGeo.dispose();
    }

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * L.R, 0)));
    for (let i = 0; i < L.finCount; i++) {
        const pa = (i / L.finCount) * Math.PI * 2;
        const pip = makeMesh(`vfx_tactical_pip_${i + 1}`, pipGeo, matArmor);
        pip.position.set(Math.cos(pa) * L.rInner * 0.96, (i % 2 === 0 ? 0.08 : -0.04) * L.R, Math.sin(pa) * L.rInner * 0.96);
        pip.rotation.set(0.22, pa, 0.18);
        pip.userData.allowFloat = true;
        ringInnerPivot.add(pip);
    }
    pipGeo.dispose();

    if (hasSignalBeam) {
        const plumeGeo = makeErodedVortexGeo(0.11 * L.R, 0.34 * L.R, L.beamH, {
            radialSeg: 18, heightSeg: 8, twistTurns: 1.15, waistPinch: 0.72
        });
        const plumeMesh = markNamedPart(makeMesh('vfx_flare_plume', plumeGeo, matBeamMask, false));
        plumeMesh.position.set(0, -0.06 * L.R, 0);
        plumeMesh.userData.allowFloat = true;
        ringInnerPivot.add(plumeMesh);
        plumeGeo.dispose();

        const spireGeo = makeErodedVortexGeo(0.055 * L.R, 0.13 * L.R, L.beamH * 0.92, {
            radialSeg: 12, heightSeg: 6, twistTurns: -0.75, waistPinch: 0.85
        });
        const spireMesh = makeMesh('vfx_scan_spire', spireGeo, matGlyphMask, false);
        spireMesh.position.set(0, -0.02 * L.R, 0);
        spireMesh.userData.allowFloat = true;
        ringInnerPivot.add(spireMesh);
        spireGeo.dispose();
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion ? roleProfile.idleMotion.spinRpm : 18,
            spinAxis: 'y',
            bobAmpMeters: roleProfile.idleMotion ? roleProfile.idleMotion.bobAmpMeters : 0.06,
            bobHz: roleProfile.idleMotion ? roleProfile.idleMotion.bobHz : 0.95
        }
    }));

    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.16 * L.R, 1));
    const coreShell = makeVolumetricShellPair('vfx_flare_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    floatPivot.add(coreShell.group);
    coreGeo.dispose();

    const chevOuterPts = [
        [0, -0.15 * L.R],
        [0.24 * L.R, 0.09 * L.R],
        [0.17 * L.R, 0.16 * L.R],
        [0, -0.01 * L.R],
        [-0.17 * L.R, 0.16 * L.R],
        [-0.24 * L.R, 0.09 * L.R]
    ];
    const chevBezelGeo = makeBeveledExtrude(chevOuterPts, 0.038 * L.R, 0.008 * L.R, { bevelSegments: 2 });
    const chevBezel = markNamedPart(makeMesh('beacon_chevron_bezel', chevBezelGeo, matArmor));
    chevBezel.position.set(0, L.chevronY - L.coreY, 0);
    chevBezel.userData.allowFloat = true;
    floatPivot.add(chevBezel);
    chevBezelGeo.dispose();

    const chevInnerPts = [
        [0, -0.115 * L.R],
        [0.195 * L.R, 0.085 * L.R],
        [0.155 * L.R, 0.125 * L.R],
        [0, -0.030 * L.R],
        [-0.155 * L.R, 0.125 * L.R],
        [-0.195 * L.R, 0.085 * L.R]
    ];
    const chevCoreGeo = makeBeveledExtrude(chevInnerPts, 0.052 * L.R, 0.006 * L.R, { bevelSegments: 2 });
    const chevCore = markNamedPart(makeMesh('beacon_chevron_core', chevCoreGeo, matCoreSolid, false));
    chevCore.position.set(0, L.chevronY - L.coreY, 0);
    chevCore.userData.allowFloat = true;
    floatPivot.add(chevCore);
    chevCoreGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.emitterTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider([backingMesh, canisterMesh, collarMesh], {
        name: 'col_beacon_base', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider(animGroup, {
        name: 'col_beacon_bounds', type: 'box', parentNode: animGroup, layer: 'prop'
    });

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