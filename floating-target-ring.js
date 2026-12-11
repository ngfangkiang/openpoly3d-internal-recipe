// Asset: floating_target_ring | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (float_pivot -> ring_outer_pivot / ring_inner_pivot / core_pivot)
// VFX: glTF 2.0 Zero-Sort-Flicker MASK + single volumetric bullseye core + dark daylight bezel

export const meta = {
    id: 'floating_target_ring',
    name: 'Floating Target Ring',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['aerial_checkpoint', 'target_reticle', 'rotary_signifier', 'night_beacon'],
    sceneTags: ['target', 'ring', 'floating', 'signifier', 'checkpoint', 'reticle', 'scifi', 'arcade'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcade_crimson', options: ['arcade_crimson', 'cyber_cyan', 'solar_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        bracketCount: { type: 'number', group: 'structure', default: 4, min: 4, max: 8, step: 2 },
        hasStabilizerPods: { type: 'boolean', group: 'structure', default: true },
        hasCenterReticle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcade Target Ring', values: { colorway: 'arcade_crimson', accentColor: '', radius: 1.15, bracketCount: 4, hasStabilizerPods: true, hasCenterReticle: true, nightMode: false } },
        compact_min: { label: 'Compact Cyber Reticle', values: { colorway: 'cyber_cyan', accentColor: '', radius: 0.85, bracketCount: 4, hasStabilizerPods: false, hasCenterReticle: true, nightMode: false } },
        grand_max: { label: 'Grand Solar Gate Ring', values: { colorway: 'solar_gold', accentColor: '', radius: 1.45, bracketCount: 8, hasStabilizerPods: true, hasCenterReticle: true, nightMode: false } },
        night_or_state: { label: 'Night Lock-On Beacon', values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', radius: 1.15, bracketCount: 6, hasStabilizerPods: true, hasCenterReticle: true, nightMode: true } },
        alt_silhouette: { label: 'Open Checkpoint Ring', values: { colorway: 'solar_gold', accentColor: '#FF9E2C', radius: 1.30, bracketCount: 6, hasStabilizerPods: false, hasCenterReticle: false, nightMode: false } }
    },
    relatedAssets: ['aerial_boost_hoop', 'hologram_waypoint_beacon', 'drone_target_dummy', 'checkpoint_flag_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, registerMaterialEffect, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcade_crimson', 'cyber_cyan', 'solar_gold'], 'arcade_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.85, 1.45, 1.15);
    const bracketCount = clampInt(options.bracketCount, 4, 8, 4);
    const hasStabilizerPods = options.hasStabilizerPods !== undefined ? Boolean(options.hasStabilizerPods) : true;
    const hasCenterReticle = options.hasCenterReticle !== undefined ? Boolean(options.hasCenterReticle) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, bracketCount, hasStabilizerPods, hasCenterReticle, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arcade_crimson: {
            primary: '#D93848',
            hardware: '#D4A24C',
            bezel: '#222834',
            glow: '#FF4B5C',
            ramp: ['#FFFFFF', '#FFE299', '#FF4B5C', '#5C0B1B']
        },
        cyber_cyan: {
            primary: '#2389C9',
            hardware: '#B8C4D0',
            bezel: '#1D2430',
            glow: '#00E5FF',
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#141A46']
        },
        solar_gold: {
            primary: '#E09624',
            hardware: '#C8D2DC',
            bezel: '#26242B',
            glow: '#FF9E2C',
            ramp: ['#FFFFFF', '#FFF2A6', '#F29F29', '#5A3208']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcade_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = radius / 1.15;
    const L = strictLayout({
        S,
        rOuter: radius,
        rOuterIn: radius * 0.84,
        outerDepth: 0.19 * S,
        outerBevel: 0.026 * S,
        rInner: radius * 0.66,
        rInnerIn: radius * 0.59,
        innerDepth: 0.11 * S,
        innerBevel: 0.016 * S,
        rCore: 0.14 * S,
        clampW: 0.24 * S,
        clampH: 0.23 * S,
        clampD: 0.24 * S,
        rRivet: 0.024 * S,
        rPod: 0.11 * S,
        podLen: 0.30 * S,
        bracketCount,
        hasStabilizerPods,
        hasCenterReticle
    });

    const texBand = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texPulseFlip = makeVfxFlipbookTexture('shockwave_pulse', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBezel = makeMat('mat_ring_bezel', 'stone_mineral', {
        color: pal.bezel, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'panel_lines'
    });
    const matPrimary = makeMat('mat_ring_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.06, aoMode: 'warm'
    });
    const matHardware = makeMat('mat_ring_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTrimDark = makeMat('mat_ring_trim_dark', 'secondary_trim', {
        color: '#343C4A', roughness: 0.68, metalness: 0.14
    });
    const matBandMask = makeMat('mat_ring_band_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBand, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matFlipMask = makeMat('mat_ring_flip_mask', 'emissive_core', {
        color: '#FFFFFF', map: texPulseFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_ring_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_ring_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_ring_badge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#181E29';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(w * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TGT', cx, cy, w * 0.44);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.10 });

    registerMaterialEffect(matBandMask, {
        scrollUV: [0.42, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.5,
        pulseAmpRange: [0.78, 1.32]
    });
    registerMaterialEffect(matFlipMask, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 16,
        pulseHz: 1.6,
        pulseAmpRange: [0.80, 1.30]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcade_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ring_primary) matByName.mat_ring_primary.color.set(p.primary);
        if (matByName.mat_ring_hardware) matByName.mat_ring_hardware.color.set(p.hardware);
        if (matByName.mat_ring_bezel) matByName.mat_ring_bezel.color.set(p.bezel);
        for (const [mName, dInt, nInt] of [
            ['mat_ring_band_mask', 0.80, 1.55],
            ['mat_ring_flip_mask', 0.82, 1.60],
            ['mat_ring_core_solid', 0.92, 1.75],
            ['mat_ring_halo_blend', 0.62, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.85 }
    }));

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // 1. Primary Outer Dark-Backing Armored Ring (Daylight Contrast Frame)
    const hDO = L.outerDepth * 0.5;
    const bO = L.outerBevel;
    const outerBezelGeo = makeLatheProfile([
        [L.rOuterIn + bO, -hDO],
        [L.rOuter - bO, -hDO],
        [L.rOuter, -hDO + bO],
        [L.rOuter, hDO - bO],
        [L.rOuter - bO, hDO],
        [L.rOuterIn + bO, hDO],
        [L.rOuterIn, hDO - bO],
        [L.rOuterIn, -hDO + bO],
        [L.rOuterIn + bO, -hDO]
    ], lodSeg(32, 20));
    outerBezelGeo.rotateX(Math.PI * 0.5);
    const outerBezel = markNamedPart(makeMesh('target_outer_bezel', outerBezelGeo, matBezel));
    outerBezel.userData.allowFloat = true;
    ringOuterPivot.add(outerBezel);
    outerBezelGeo.dispose();

    // Accent hardware trim rings embedded on front & back rim edges
    const trimRingGeo = makeLatheProfile([
        [L.rOuterIn + 0.025 * L.S, -0.012 * L.S],
        [L.rOuter - 0.025 * L.S, -0.012 * L.S],
        [L.rOuter - 0.018 * L.S, 0.012 * L.S],
        [L.rOuterIn + 0.018 * L.S, 0.012 * L.S],
        [L.rOuterIn + 0.025 * L.S, -0.012 * L.S]
    ], lodSeg(32, 20));
    trimRingGeo.rotateX(Math.PI * 0.5);
    for (const [idx, sgn] of [1, -1].entries()) {
        const trimM = makeMesh(`outer_rim_trim_${idx === 0 ? 'front' : 'back'}`, trimRingGeo, matHardware);
        trimM.position.set(0, 0, sgn * (hDO + 0.004 * L.S));
        trimM.userData.allowFloat = true;
        ringOuterPivot.add(trimM);
    }
    trimRingGeo.dispose();

    // 2. Outer Segmented Armor Clamps, Stabilizer Fins & Rivets
    const clampGeo = makeRoundedBox(L.clampW, L.clampH, L.clampD, 0.036 * L.S, { segments: 3, smoothness: 2.35 });
    const finGeo = makeBeveledExtrude([
        [-0.045 * L.S, 0],
        [0.045 * L.S, 0],
        [0.024 * L.S, 0.16 * L.S],
        [-0.024 * L.S, 0.16 * L.S]
    ], 0.055 * L.S, 0.01 * L.S, { axis: 'z', bevelSegments: 2 });
    const rivetGeo = makeLatheProfile([
        [0, 0],
        [L.rRivet, 0],
        [L.rRivet, 0.012 * L.S],
        [L.rRivet * 0.65, 0.022 * L.S],
        [0, 0.024 * L.S]
    ], 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    const rClampCenter = (L.rOuter + L.rOuterIn) * 0.5 + 0.018 * L.S;
    for (let i = 0; i < L.bracketCount; i++) {
        const ang = (i / L.bracketCount) * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);

        const clampMesh = makeMesh(`outer_clamp_${i + 1}`, clampGeo, matPrimary);
        clampMesh.position.set(cosA * rClampCenter, sinA * rClampCenter, 0);
        clampMesh.rotation.set(0, 0, ang - Math.PI * 0.5);
        clampMesh.userData.allowFloat = true;
        ringOuterPivot.add(clampMesh);

        const finMesh = makeMesh(`outer_fin_${i + 1}`, finGeo, matHardware);
        finMesh.position.set(cosA * (rClampCenter + L.clampH * 0.42), sinA * (rClampCenter + L.clampH * 0.42), 0);
        finMesh.rotation.set(0, 0, ang - Math.PI * 0.5);
        finMesh.userData.allowFloat = true;
        ringOuterPivot.add(finMesh);

        for (const [sideIdx, zSgn] of [1, -1].entries()) {
            const riv = makeMesh(`clamp_rivet_${i + 1}_${sideIdx + 1}`, rivetGeo, matHardware);
            riv.position.set(cosA * rClampCenter, sinA * rClampCenter, zSgn * (L.clampD * 0.5 - 0.006 * L.S));
            if (zSgn < 0) riv.rotation.set(Math.PI, 0, 0);
            riv.userData.allowFloat = true;
            ringOuterPivot.add(riv);
        }

        // Mount circular TGT telemetry badge decals on top & bottom primary clamps
        if (i === 0 || i === L.bracketCount / 2) {
            for (const faceName of ['+z', '-z']) {
                const badge = mountSurfaceDecal(
                    `target_badge_${i + 1}_${faceName === '+z' ? 'f' : 'b'}`,
                    clampMesh,
                    matBadgeDecal,
                    [L.clampW * 0.58, L.clampW * 0.58],
                    { face: faceName, shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: ringOuterPivot }
                );
                if (badge) badge.userData.allowFloat = true;
            }
        }
    }
    clampGeo.dispose();
    finGeo.dispose();
    rivetGeo.dispose();

    // 3. Outer Sector-Split MASK Energy Arcs (Zero Z-Sort Flicker)
    for (let a = 0; a < 4; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rOuterIn * 0.90, L.rOuterIn * 1.02, 0.08 * L.S, {
            radialSeg: 14, ringSeg: 3, waveCount: 2, waveAmp: 0.012 * L.S, arcDeg: 74, startDeg: a * 90 + 8
        });
        arcGeo.rotateX(Math.PI * 0.5);
        const arcM = makeMesh(`outer_glow_band_${a + 1}`, arcGeo, matBandMask, false);
        arcM.userData.allowFloat = true;
        ringOuterPivot.add(arcM);
        arcGeo.dispose();
    }

    // 4. Four Cardinal Aiming Chevrons Pointing Inward
    const chevGeo = makeBeveledExtrude([
        [-0.085 * L.S, 0.06 * L.S],
        [0.085 * L.S, 0.06 * L.S],
        [0.055 * L.S, -0.02 * L.S],
        [0, -0.14 * L.S],
        [-0.055 * L.S, -0.02 * L.S]
    ], 0.08 * L.S, 0.012 * L.S, { axis: 'z', bevelSegments: 2 });
    const chevTipGeo = makeBeveledExtrude([
        [-0.036 * L.S, 0.015 * L.S],
        [0.036 * L.S, 0.015 * L.S],
        [0, -0.075 * L.S]
    ], 0.095 * L.S, 0.006 * L.S, { axis: 'z', bevelSegments: 1 });

    for (let c = 0; c < 4; c++) {
        const ang = c * (Math.PI * 0.5) + Math.PI * 0.25;
        const rChev = L.rOuterIn - 0.02 * L.S;
        const chev = makeMesh(`cardinal_chevron_${c + 1}`, chevGeo, matTrimDark);
        chev.position.set(Math.cos(ang) * rChev, Math.sin(ang) * rChev, 0);
        chev.rotation.set(0, 0, ang - Math.PI * 0.5);
        chev.userData.allowFloat = true;
        ringOuterPivot.add(chev);

        const tip = makeMesh(`chevron_tip_${c + 1}`, chevTipGeo, matCoreSolid, false);
        tip.position.set(Math.cos(ang) * (rChev - 0.065 * L.S), Math.sin(ang) * (rChev - 0.065 * L.S), 0);
        tip.rotation.set(0, 0, ang - Math.PI * 0.5);
        tip.userData.allowFloat = true;
        ringOuterPivot.add(tip);
    }
    chevGeo.dispose();
    chevTipGeo.dispose();

    // 5. Optional Outer Repulsor / Stabilizer Pods
    if (L.hasStabilizerPods) {
        const podBodyGeo = makeRoundedBox(L.rPod * 1.9, L.podLen, L.rPod * 1.7, 0.032 * L.S, { segments: 3, smoothness: 2.3 });
        const nozzleGeo = makeLatheProfile([
            [0, 0],
            [L.rPod * 0.52, 0],
            [L.rPod * 0.68, -0.055 * L.S],
            [L.rPod * 0.44, -0.055 * L.S],
            [0, -0.02 * L.S]
        ], 12);
        const thrusterGlowGeo = makeLatheProfile([
            [0, -0.025 * L.S],
            [L.rPod * 0.42, -0.025 * L.S],
            [L.rPod * 0.46, -0.062 * L.S],
            [0, -0.062 * L.S]
        ], 12);

        const podAnglesDeg = [32, 148, 212, 328];
        for (let p = 0; p < podAnglesDeg.length; p++) {
            const rad = (podAnglesDeg[p] * Math.PI) / 180;
            const rPodCenter = L.rOuter + 0.16 * L.S;
            const px = Math.cos(rad) * rPodCenter;
            const py = Math.sin(rad) * rPodCenter;

            const pod = makeMesh(`stabilizer_pod_${p + 1}`, podBodyGeo, matBezel);
            pod.position.set(px, py, 0);
            pod.rotation.set(0, 0, rad - Math.PI * 0.5);
            pod.userData.allowFloat = true;
            ringOuterPivot.add(pod);

            const noz = makeMesh(`stabilizer_nozzle_${p + 1}`, nozzleGeo, matHardware);
            noz.position.set(px, py, 0);
            noz.rotation.set(0, 0, rad + Math.PI * 0.5);
            noz.translateY(L.podLen * 0.46);
            noz.userData.allowFloat = true;
            ringOuterPivot.add(noz);

            const glow = makeMesh(`stabilizer_glow_${p + 1}`, thrusterGlowGeo, matCoreSolid, false);
            glow.position.copy(noz.position);
            glow.rotation.copy(noz.rotation);
            glow.userData.allowFloat = true;
            ringOuterPivot.add(glow);

            const strut = makeStrutBetween(
                `stabilizer_strut_${p + 1}`,
                [Math.cos(rad) * (L.rOuter - 0.03 * L.S), Math.sin(rad) * (L.rOuter - 0.03 * L.S), 0],
                [px, py, 0],
                [0.028 * L.S, 0.024 * L.S],
                matHardware,
                { embed: 0.02 * L.S, radialSeg: 8, parent: ringOuterPivot }
            );
            strut.userData.allowFloat = true;
        }
        podBodyGeo.dispose();
        nozzleGeo.dispose();
        thrusterGlowGeo.dispose();
    }

    // 6. Counter-Rotating Inner Holographic Track Ring + Flipbook Arcs + Emitter Prisms
    const hDI = L.innerDepth * 0.5;
    const bI = L.innerBevel;
    const innerBezelGeo = makeLatheProfile([
        [L.rInnerIn + bI, -hDI],
        [L.rInner - bI, -hDI],
        [L.rInner, -hDI + bI],
        [L.rInner, hDI - bI],
        [L.rInner - bI, hDI],
        [L.rInnerIn + bI, hDI],
        [L.rInnerIn, hDI - bI],
        [L.rInnerIn, -hDI + bI],
        [L.rInnerIn + bI, -hDI]
    ], lodSeg(28, 18));
    innerBezelGeo.rotateX(Math.PI * 0.5);
    const innerBezel = markNamedPart(makeMesh('target_inner_bezel', innerBezelGeo, matTrimDark));
    innerBezel.userData.allowFloat = true;
    ringInnerPivot.add(innerBezel);
    innerBezelGeo.dispose();

    for (let k = 0; k < 3; k++) {
        const flipArcGeo = makeShockwaveRingGeo(L.rInnerIn * 0.84, L.rInnerIn * 1.02, 0.065 * L.S, {
            radialSeg: 14, ringSeg: 3, waveCount: 3, waveAmp: 0.010 * L.S, arcDeg: 100, startDeg: k * 120 + 10
        });
        flipArcGeo.rotateX(Math.PI * 0.5);
        const flipArcM = makeMesh(`inner_holo_arc_${k + 1}`, flipArcGeo, matFlipMask, false);
        flipArcM.userData.allowFloat = true;
        ringInnerPivot.add(flipArcM);
        flipArcGeo.dispose();
    }

    const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * L.S, 0)));
    const rPrismOrbit = (L.rOuterIn + L.rInner) * 0.5;
    for (let e = 0; e < L.bracketCount; e++) {
        const ang = (e / L.bracketCount) * Math.PI * 2 + Math.PI / L.bracketCount;
        const prism = makeMesh(`emitter_prism_${e + 1}`, prismGeo, matBezel);
        prism.position.set(Math.cos(ang) * rPrismOrbit, Math.sin(ang) * rPrismOrbit, (e % 2 === 0 ? 0.025 : -0.025) * L.S);
        prism.rotation.set(0.35, 0.45, ang);
        prism.userData.allowFloat = true;
        ringInnerPivot.add(prism);
    }
    prismGeo.dispose();

    // 7. Central Bullseye Lock-On Core (Optional Structure Knob; max 1 BLEND halo shell)
    if (L.hasCenterReticle) {
        const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
        const bullseye = makeVolumetricShellPair('target_bullseye_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.70 });
        bullseye.coreMesh.userData.allowFloat = true;
        bullseye.haloMesh.userData.allowFloat = true;
        corePivot.add(bullseye.group);
        orbGeo.dispose();

        const crossGeo = makeBeveledExtrude([
            [-0.022 * L.S, 0],
            [0.022 * L.S, 0],
            [0.014 * L.S, 0.11 * L.S],
            [-0.014 * L.S, 0.11 * L.S]
        ], 0.036 * L.S, 0.006 * L.S, { axis: 'z', bevelSegments: 1 });
        for (let g = 0; g < 4; g++) {
            const ang = g * Math.PI * 0.5;
            const br = makeMesh(`core_crosshair_${g + 1}`, crossGeo, matPrimary);
            br.position.set(Math.cos(ang) * (L.rCore * 1.48), Math.sin(ang) * (L.rCore * 1.48), 0);
            br.rotation.set(0, 0, ang - Math.PI * 0.5);
            br.userData.allowFloat = true;
            corePivot.add(br);
        }
        crossGeo.dispose();
    } else {
        const diodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * L.S, 0));
        for (let d = 0; d < 4; d++) {
            const ang = d * Math.PI * 0.5;
            const diode = makeMesh(`inner_lock_diode_${d + 1}`, diodeGeo, matCoreSolid, false);
            diode.position.set(Math.cos(ang) * (L.rInnerIn - 0.02 * L.S), Math.sin(ang) * (L.rInnerIn - 0.02 * L.S), 0);
            diode.userData.allowFloat = true;
            ringInnerPivot.add(diode);
        }
        diodeGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('ring_center_pass', floatPivot, [0, 0, 0], [0, 0, 0], { accepts: ['projectile', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_target_ring_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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